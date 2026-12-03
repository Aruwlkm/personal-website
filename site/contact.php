<?php
/**
 * contact.php — receives the contact form, validates it on the server
 * and saves the message to messages/messages.log (folder is closed to the web by .htaccess).
 *
 * Why save to a file and not e-mail? InfinityFree free hosting does not allow PHP mail().
 *
 * Security measures:
 *  - only POST is accepted
 *  - server-side validation (never trust browser validation alone)
 *  - honeypot field "website" catches simple bots
 *  - rate limit: one message per 60 seconds per browser session
 *  - control characters removed, line breaks flattened, output stored as JSON (no HTML is ever executed)
 *  - no secrets in this file
 */

declare(strict_types=1);

const MIN_INTERVAL = 60;          // seconds between two messages
const LOG_DIR = __DIR__ . '/messages';
const LOG_FILE = LOG_DIR . '/messages.log';
const MAX_LOG_BYTES = 1048576;    // 1 MB, protects hosting quota

session_start([
    'cookie_httponly' => true,
    'cookie_samesite' => 'Strict',
    'cookie_secure'   => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
]);

$isAjax = isset($_POST['ajax']) && $_POST['ajax'] === '1';
$lang = in_array($_POST['lang'] ?? '', ['kk', 'ru', 'en'], true) ? $_POST['lang'] : 'en';

/** Send the result as JSON (JavaScript) or redirect back (no JavaScript). */
function finish(bool $ok, string $code, array $fields = [], int $http = 200): void
{
    global $isAjax, $lang;
    if ($isAjax) {
        http_response_code($http);
        header('Content-Type: application/json; charset=utf-8');
        header('X-Content-Type-Options: nosniff');
        echo json_encode(['ok' => $ok, 'code' => $code, 'fields' => $fields]);
    } else {
        header('Location: contact.html?lang=' . $lang . '&status=' . urlencode($code) . '#form-title', true, 303);
    }
    exit;
}

/** Trim, remove control characters, cut to max length (multibyte safe). */
function clean(string $value, int $max): string
{
    $value = trim($value);
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value) ?? '';
    return mb_substr($value, 0, $max, 'UTF-8');
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    // Fix DEF-01: answer 405 directly (earlier version redirected to the form with HTTP 200).
    http_response_code(405);
    header('Allow: POST');
    header('Content-Type: text/plain; charset=utf-8');
    echo 'Method Not Allowed';
    exit;
}

// Honeypot: real people never fill this hidden field. Pretend success so bots learn nothing.
if (!empty($_POST['website'])) {
    finish(true, 'sent');
}

// Rate limit
$now = time();
if (isset($_SESSION['last_sent']) && ($now - (int) $_SESSION['last_sent']) < MIN_INTERVAL) {
    finish(false, 'wait', [], 429);
}

$name    = clean((string) ($_POST['name'] ?? ''), 60);
$email   = clean((string) ($_POST['email'] ?? ''), 120);
$message = clean((string) ($_POST['message'] ?? ''), 1000);

$invalid = [];
$nameLen = mb_strlen($name, 'UTF-8');
if ($nameLen < 2 || $nameLen > 60) {
    $invalid[] = 'name';
}
if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    $invalid[] = 'email';
}
$msgLen = mb_strlen($message, 'UTF-8');
if ($msgLen < 10 || $msgLen > 1000) {
    $invalid[] = 'message';
}
if ($invalid) {
    finish(false, 'invalid', $invalid, 422);
}

// Save
if (!is_dir(LOG_DIR) && !mkdir(LOG_DIR, 0750, true)) {
    finish(false, 'error', [], 500);
}
if (is_file(LOG_FILE) && filesize(LOG_FILE) > MAX_LOG_BYTES) {
    finish(false, 'error', [], 507);
}

$record = json_encode([
    'time'    => gmdate('c', $now),
    'lang'    => $lang,
    'name'    => $name,
    'email'   => $email,
    'message' => str_replace(["\r\n", "\r", "\n"], ' / ', $message),
], JSON_UNESCAPED_UNICODE) . PHP_EOL;

if (file_put_contents(LOG_FILE, $record, FILE_APPEND | LOCK_EX) === false) {
    finish(false, 'error', [], 500);
}

$_SESSION['last_sent'] = $now;
finish(true, 'sent');

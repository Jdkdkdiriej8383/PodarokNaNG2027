<?php
// ============================================
// PodarokNaNG2027 — Autonomous PHP Backend
// Replaces Firebase Realtime Database
// ============================================

// --- Админ-константы (изменить под себя!) ---
define('ADMIN_SECRET', 'change_this_secret_key_12345');
define('OWNER_TG_ID', 1965081517);

// --- Путь к файлу состояния (рядом с api.php) ---
$stateFile = __DIR__ . '/state.json';

// --- Структура по умолчанию ---
$defaultState = [
    'celebrateTrigger' => 0,
    'snowEnabled' => true,
    'marqueeText' => '',
    'bannedUsers' => [],
    'visitors' => [],
];

// --- Загрузка состояния с автоматическим созданием ---
function loadState(string $file, array $default): array {
    if (!file_exists($file)) {
        return $default;
    }
    $content = file_get_contents($file);
    if ($content === false) {
        return $default;
    }
    $data = json_decode($content, true);
    if (json_last_error() !== JSON_ERROR_NONE || !is_array($data)) {
        return $default;
    }
    // Дополняем отсутствующие ключи значениями по умолчанию
    return array_merge($default, $data);
}

// --- Сохранение состояния с блокировкой flock ---
function saveState(string $file, array $state): bool {
    $fp = fopen($file, 'c+');
    if ($fp === false) {
        return false;
    }
    if (!flock($fp, LOCK_EX)) {
        fclose($fp);
        return false;
    }
    ftruncate($fp, 0);
    rewind($fp);
    $written = fwrite($fp, json_encode($state, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
    fflush($fp);
    flock($fp, LOCK_UN);
    fclose($fp);
    return $written !== false;
}

// --- Текущее состояние ---
$state = loadState($stateFile, $defaultState);

// --- HTTP метод ---
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? '';

// --- Заголовки ---
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

// ============================================
// GET ./api.php?action=state
// ============================================
if ($method === 'GET' && $action === 'state') {
    echo json_encode([
        'celebrateTrigger' => $state['celebrateTrigger'] ?? 0,
        'snowEnabled' => $state['snowEnabled'] ?? true,
        'marqueeText' => $state['marqueeText'] ?? '',
        'bannedUsers' => $state['bannedUsers'] ?? [],
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// ============================================
// POST ./api.php?action=visit
// ============================================
if ($method === 'POST' && $action === 'visit') {
    $input = json_decode(file_get_contents('php://input'), true) ?? [];
    $visitorId = $input['id'] ?? 'v_anon';
    $ip = $input['ip'] ?? '?';
    $ua = substr($input['ua'] ?? $_SERVER['HTTP_USER_AGENT'] ?? '', 0, 120);
    $now = time() * 1000; // миллисекунды, как в JS

    $visitors = $state['visitors'] ?? [];
    if (!is_array($visitors)) {
        $visitors = [];
    }

    $visitors[$visitorId] = [
        'ip' => $ip,
        'ua' => $ua,
        'last' => $now,
    ];

    // Оставляем только 100 последних записей
    if (count($visitors) > 100) {
        $visitors = array_slice($visitors, -100, true);
    }

    $state['visitors'] = $visitors;
    saveState($stateFile, $state);

    echo json_encode(['ok' => true]);
    exit;
}

// ============================================
// POST ./api.php?action=admin
// ============================================
if ($method === 'POST' && $action === 'admin') {
    $input = json_decode(file_get_contents('php://input'), true) ?? [];
    $secret = $input['secret'] ?? '';
    $tgId = $input['tgId'] ?? null;
    $cmd = $input['cmd'] ?? null;

    // Проверка прав администратора
    $isAdmin = false;
    if ($secret === ADMIN_SECRET) {
        $isAdmin = true;
    }
    if ($tgId !== null && intval($tgId) === OWNER_TG_ID) {
        $isAdmin = true;
    }

    if (!$isAdmin) {
        http_response_code(403);
        echo json_encode(['error' => 'Forbidden']);
        exit;
    }

    $changed = false;

    // --- get_admin_data ---
    if ($cmd === 'get_admin_data') {
        echo json_encode([
            'celebrateTrigger' => $state['celebrateTrigger'] ?? 0,
            'snowEnabled' => $state['snowEnabled'] ?? true,
            'marqueeText' => $state['marqueeText'] ?? '',
            'bannedUsers' => $state['bannedUsers'] ?? [],
            'visitors' => $state['visitors'] ?? [],
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    // --- trigger_celebrate ---
    if ($cmd === 'trigger_celebrate') {
        $state['celebrateTrigger'] = time() * 1000;
        $changed = true;
    }

    // --- set_snow ---
    if ($cmd === 'set_snow') {
        $state['snowEnabled'] = (bool)($input['snow'] ?? true);
        $changed = true;
    }

    // --- set_marquee ---
    if ($cmd === 'set_marquee') {
        $state['marqueeText'] = (string)($input['marquee'] ?? '');
        $changed = true;
    }

    // --- ban_user ---
    if ($cmd === 'ban_user') {
        $target = $input['target'] ?? '';
        $type = $input['type'] ?? 'device';
        $bans = $state['bannedUsers'] ?? [];
        if (!is_array($bans)) {
            $bans = [];
        }
        if ($input['on'] ?? true) {
            $bans[$target] = ['by' => 'owner', 'at' => time()];
        } else {
            unset($bans[$target]);
        }
        $state['bannedUsers'] = array_values($bans);
        $changed = true;
    }

    // --- unban_user ---
    if ($cmd === 'unban_user') {
        $target = $input['target'] ?? '';
        $bans = $state['bannedUsers'] ?? [];
        if (!is_array($bans)) {
            $bans = [];
        }
        $bans = array_values(array_filter($bans, fn($b) => !is_array($b) || ($b['id'] ?? '') !== $target));
        $state['bannedUsers'] = $bans;
        $changed = true;
    }

    if ($changed) {
        saveState($stateFile, $state);
    }

    echo json_encode(['ok' => true]);
    exit;
}

// ============================================
// Неизвестный запрос
// ============================================
http_response_code(400);
echo json_encode(['error' => 'Unknown action']);

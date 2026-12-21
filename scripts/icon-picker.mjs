/**
 * Smart Material You icon picker for GitHub repositories.
 *
 * Selects the best-fitting icon from the 50 curated Material Symbols Rounded
 * icons stored in `data/repo-icons.json` by scoring repository metadata:
 *   - name (tokens, camelCase splits, and safe compound substrings)
 *   - GitHub topics
 *   - description (English & Russian keywords and multi-word phrases)
 *   - primary programming language (subtle fallback hint)
 *
 * To pin a repository to a specific icon manually, add it to OVERRIDES below.
 */

export const OVERRIDES = {
  // "repo-name": "icon_name",
};

/**
 * 50 curated themes mapped to Material Symbols Rounded icon keys.
 *
 * Fields:
 *   words:   exact token matches (Latin/Cyrillic, word-boundary safe)
 *   stems:   prefix matches for longer words (length >= 4 to avoid false positives)
 *   phrases: multi-word substring matches against normalized full text
 *   langs:   primaryLanguage hints (weak tie-breaker / fallback)
 *   bonus:   optional specificity nudge for closely related domains
 */
export const THEMES = [
  // ── Web, Browsers & Networking (7) ───────────────────────────────────────
  {
    icon: "language",
    words: ["browser", "web", "website", "webapp", "site", "page", "landing", "html", "css", "http", "https", "url", "dom", "frontend", "браузер", "сайт", "веб", "страница", "фронтенд"],
    stems: ["browser", "webpage", "website", "frontend", "браузер", "вебсайт"],
    phrases: ["web browser", "web app", "web page", "веб браузер", "веб-браузер", "веб приложение"],
    langs: ["html", "css"],
    bonus: 0.4,
  },
  {
    icon: "public",
    words: ["network", "networking", "internet", "dns", "cdn", "ipv4", "ipv6", "tcp", "udp", "socket", "ping", "traceroute", "whois", "сеть", "интернет", "сокет"],
    stems: ["network", "internet", "socket", "сетев"],
    phrases: ["network tool", "domain name", "ip lookup"],
    langs: [],
  },
  {
    icon: "captive_portal",
    words: ["proxy", "vpn", "tunnel", "tor", "socks", "socks5", "wireguard", "shadowsocks", "vless", "vmess", "trojan", "gateway", "прокси", "впн", "туннель", "обход"],
    stems: ["proxy", "tunnel", "wireguard", "shadowsocks", "прокси", "туннел"],
    phrases: ["reverse proxy", "web portal", "traffic routing", "port forward"],
    langs: [],
    bonus: 0.3,
  },
  {
    icon: "wifi",
    words: ["wifi", "wlan", "wireless", "esp8266", "hotspot", "beacon", "deauth", "wpa", "wpa2", "wpa3", "ble", "bluetooth", "zigbee", "mqtt", "iot", "вайфай", "беспровод"],
    stems: ["wireless", "bluetooth", "hotspot", "беспровод"],
    phrases: ["wi-fi", "access point", "iot device", "smart home", "умный дом"],
    langs: [],
    bonus: 0.3,
  },
  {
    icon: "router",
    words: ["router", "openwrt", "mikrotik", "switch", "vlan", "dhcp", "nat", "lan", "wan", "homelab", "firewall", "роутер", "маршрутиз", "шлюз"],
    stems: ["router", "openwrt", "mikrotik", "homelab", "маршрутиз"],
    phrases: ["home lab", "local network", "port scanner"],
    langs: [],
  },
  {
    icon: "hub",
    words: ["hub", "mesh", "p2p", "peer", "distributed", "cluster", "microservice", "microservices", "grpc", "federation", "broker", "kafka", "rabbitmq", "кластер", "распред"],
    stems: ["distribut", "microserv", "federat", "кластер"],
    phrases: ["mesh network", "peer to peer", "message broker", "event bus"],
    langs: [],
  },
  {
    icon: "cloud",
    words: ["cloud", "saas", "docker", "kubernetes", "k8s", "k3s", "helm", "terraform", "ansible", "vps", "aws", "gcp", "azure", "cloudflare", "hosting", "serverless", "deploy", "облако", "докер", "хостинг"],
    stems: ["docker", "kuber", "terra", "ansib", "cloud", "deploy", "server", "container", "контейнер"],
    phrases: ["docker compose", "cloud native", "ci/cd", "self hosted", "self-hosted", "reverse dns"],
    langs: ["dockerfile", "hcl", "nix"],
  },

  // ── Terminal, CLI, Shells & OS (6) ───────────────────────────────────────
  {
    icon: "terminal",
    words: ["cli", "term", "terminal", "shell", "bash", "zsh", "fish", "sh", "powershell", "pwsh", "console", "tty", "tui", "ncurses", "prompt", "tmux", "терминал", "консоль", "шелл"],
    stems: ["terminal", "console", "command", "ncurses", "терминал", "консол"],
    phrases: ["command line", "command-line", "terminal ui", "shell script", "командная строка"],
    langs: ["shell", "powershell", "batchfile"],
    bonus: 0.25,
  },
  {
    icon: "memory",
    words: ["os", "kernel", "bootloader", "uefi", "bios", "asm", "assembly", "nasm", "cpu", "gpu", "ram", "memory", "allocator", "baremetal", "linux", "distro", "iso", "arch", "nixos", "libc", "posix", "ядро", "ос", "память", "ассемблер"],
    stems: ["kernel", "bootload", "allocat", "assembl", "baremet", "operat", "distro", "компилятор", "дистрибутив"],
    phrases: ["os build", "operating system", "bare metal", "low level", "low-level", "linux distro", "system programming", "сборка ос", "операционная система"],
    langs: ["assembly", "c", "c++", "rust", "zig"],
  },
  {
    icon: "developer_board",
    words: ["mcu", "microcontroller", "arduino", "esp32", "stm32", "rp2040", "pico", "teensy", "avr", "arm", "fpga", "vhdl", "verilog", "pcb", "kicad", "gpio", "i2c", "spi", "uart", "firmware", "embedded", "hardware", "raspberry", "rpi", "плата", "прошивк", "микроконтроллер"],
    stems: ["microcontrol", "arduino", "embedded", "firmware", "hardware", "kicad", "микроконтрол", "прошив", "контроллер"],
    phrases: ["circuit board", "raspberry pi", "esp-idf", "micro python", "micropython", "printed circuit"],
    langs: ["arduino", "verilog", "vhdl", "c"],
    bonus: 0.45,
  },
  {
    icon: "computer",
    words: ["desktop", "gui", "app", "windows", "macos", "gtk", "qt", "electron", "tauri", "wayland", "x11", "hyprland", "sway", "wm", "de", "rice", "window", "десктоп", "окн"],
    stems: ["desktop", "electron", "hyprland", "wayland", "десктоп"],
    phrases: ["desktop app", "window manager", "linux desktop", "cross platform", "cross-platform"],
    langs: [],
  },
  {
    icon: "settings",
    words: ["config", "configs", "dotfiles", "dotfile", "setup", "install", "installer", "bootstrap", "env", "enviroment", "environment", "systemd", "manager", "settings", "prefs", "конфиг", "настройк", "установщ"],
    stems: ["config", "dotfile", "install", "setting", "конфиг", "настрой", "установ"],
    phrases: ["dot files", "system config", "setup script", "arch install"],
    langs: [],
  },
  {
    icon: "tune",
    words: ["tune", "tuner", "tweak", "tweaks", "optimize", "optimizer", "optimization", "perf", "performance", "benchmark", "bench", "profile", "profiler", "latency", "fast", "lightweight", "minimal", "ultra", "оптимиз", "бенчмарк", "тюнинг"],
    stems: ["optim", "bench", "profil", "tweak", "оптимиз", "бенчмарк", "производ"],
    phrases: ["pure performance", "ultra lightweight", "ultra-lightweight", "low memory", "speed test"],
    langs: [],
  },

  // ── Security, Pentesting & Privacy (5) ───────────────────────────────────
  {
    icon: "shield",
    words: ["security", "sec", "cybersec", "cybersecurity", "pentest", "pentesting", "infosec", "appsec", "opsec", "defend", "defense", "guard", "audit", "scanner", "scan", "vuln", "vulnerability", "nmap", "burp", "wireshark", "metasploit", "kali", "ctf", "osint", "безопасность", "пентест", "защита", "сканер", "аудит", "осинт"],
    stems: ["secur", "pentest", "infosec", "cybersec", "exploit", "vulnerab", "scanner", "пентест", "безопасн", "уязвим", "сканер"],
    phrases: ["penetration test", "penetration testing", "red team", "blue team", "bug bounty", "security tool", "тестирование на проникновение"],
    langs: [],
    bonus: 0.4,
  },
  {
    icon: "lock",
    words: ["crypto", "cryptography", "encrypt", "encryption", "decrypt", "aes", "rsa", "chacha", "hash", "sha256", "tls", "ssl", "auth", "oauth", "jwt", "totp", "2fa", "mfa", "password", "pass", "vault", "cipher", "шифр", "парол", "крипто", "сейф", "авт"],
    stems: ["crypt", "encrypt", "decrypt", "password", "cipher", "шифр", "крипт", "парол"],
    phrases: ["password manager", "end to end", "end-to-end", "zero knowledge", "two factor", "менеджер паролей"],
    langs: [],
    bonus: 0.35,
  },
  {
    icon: "key",
    words: ["key", "keys", "keygen", "ssh", "gpg", "pgp", "token", "jwt", "secret", "secrets", "license", "apikey", "keystore", "ключ", "токен", "секрет", "лиценз"],
    stems: ["keygen", "keystore", "token", "secret", "licens", "токен", "секрет"],
    phrases: ["ssh key", "api key", "license key", "secret manager"],
    langs: [],
  },
  {
    icon: "bug_report",
    words: ["bug", "bugs", "debug", "debugger", "gdb", "lldb", "fuzz", "fuzzer", "exploit", "poc", "cve", "payload", "reverse", "reversing", "ghidra", "radare2", "ida", "disasm", "patch", "crack", "баг", "отлад", "фаззер", "эксплоит", "реверс"],
    stems: ["debug", "fuzzer", "exploit", "revers", "disasm", "отлад", "фазз", "эксплоит", "реверс"],
    phrases: ["reverse engineering", "bug tracker", "binary analysis", "реверс инжиниринг"],
    langs: [],
    bonus: 0.25,
  },
  {
    icon: "visibility_off",
    words: ["privacy", "private", "anonymous", "anon", "stealth", "adblock", "adblocker", "tracker", "degoogle", "incognito", "ghost", "hidden", "mask", "obfuscator", "приват", "аноним", "скрыт", "трекинг"],
    stems: ["privac", "anonym", "stealth", "adblock", "obfuscat", "приват", "аноним", "обфуск"],
    phrases: ["zero tracking", "no tracking", "no telemetry", "anti track", "ad blocker", "без слежки"],
    langs: [],
    bonus: 0.2,
  },

  // ── AI, ML, Bots & Automation (6) ────────────────────────────────────────
  {
    icon: "auto_awesome",
    words: ["ai", "llm", "gpt", "chatgpt", "gemini", "claude", "openai", "ollama", "copilot", "assistant", "prompt", "rag", "agent", "agents", "genai", "diffusion", "whisper", "ии", "нейросет", "ассистент"],
    stems: ["openai", "ollama", "assist", "copilot", "generat", "нейросет", "ассистент", "генерац"],
    phrases: ["artificial intelligence", "large language", "ai assistant", "ai tool", "generative ai", "искусственный интеллект"],
    langs: [],
    bonus: 0.15,
  },
  {
    icon: "psychology",
    words: ["ml", "dl", "nn", "neural", "pytorch", "tensorflow", "keras", "sklearn", "numpy", "pandas", "model", "train", "training", "dataset", "nlp", "transformer", "bert", "cv", "classifier", "regression", "обучение", "датасет", "модел"],
    stems: ["neural", "tensor", "pytorch", "classif", "dataset", "predict", "обучен", "датасет"],
    phrases: ["machine learning", "deep learning", "neural network", "computer vision", "data science", "машинное обучение"],
    langs: ["jupyter notebook"],
    bonus: 0.35,
  },
  {
    icon: "smart_toy",
    words: ["bot", "bots", "tg", "telegram", "aiogram", "telebot", "pyrogram", "discord", "discordjs", "discordpy", "slack", "chatbot", "automation", "auto", "automate", "rpa", "scraper", "crawler", "spider", "бот", "телеграм", "дискорд", "автомат", "парсер", "скрапер"],
    stems: ["telebot", "aiogram", "pyrogram", "chatbot", "automat", "scraper", "crawler", "телеграм", "дискорд", "автомат", "парсер"],
    phrases: ["telegram bot", "discord bot", "chat bot", "auto reply", "web scraper", "телеграм бот", "дискорд бот"],
    langs: [],
    bonus: 0.2,
  },
  {
    icon: "rocket_launch",
    words: ["starter", "template", "boilerplate", "scaffold", "launcher", "release", "ship", "init", "create", "quickstart", "kickstart", "bootstrap", "лаунчер", "шаблон", "старт"],
    stems: ["launch", "starter", "templat", "boilerplat", "scaffold", "лаунчер", "шаблон"],
    phrases: ["getting started", "quick start", "project template", "game launcher"],
    langs: [],
  },
  {
    icon: "bolt",
    words: ["bolt", "flash", "instant", "speed", "turbo", "nitro", "hyper", "realtime", "stream", "async", "event", "trigger", "macro", "hotkey", "shortcut", "быстр", "молния", "макрос", "хоткей"],
    stems: ["realtime", "turbo", "hotkey", "shortcut", "макрос", "ускор"],
    phrases: ["real time", "real-time", "ultra fast", "ultra-fast", "hot key"],
    langs: [],
  },
  {
    icon: "precision_manufacturing",
    words: ["robot", "robotics", "ros", "ros2", "cnc", "gcode", "3dprint", "printer", "servo", "motor", "actuator", "drone", "uav", "pid", "control", "робот", "дрон", "чпу", "серво"],
    stems: ["robot", "actuator", "servo", "drone", "робот", "привод", "контрол"],
    phrases: ["3d printer", "flight controller", "pid controller", "motor control"],
    langs: [],
    bonus: 0.35,
  },

  // ── Content, News, Chat, Docs & Personal Sites (6) ───────────────────────
  {
    icon: "newspaper",
    words: ["news", "newsletter", "rss", "atom", "feed", "media", "press", "journal", "article", "articles", "blog", "post", "posts", "headline", "radio", "broadcast", "сми", "новост", "новости", "медиа", "газет", "пресса", "радио", "эфир", "редакц", "журнал", "пост", "статья"],
    stems: ["news", "journal", "article", "press", "broadcas", "новост", "газет", "журнал", "редакц", "медиа", "радио", "объявл"],
    phrases: [
      "средств массовой информации",
      "средства массовой информации",
      "news aggregator",
      "rss feed",
      "news tool",
      "mass media",
      "press release",
    ],
    langs: [],
    bonus: 0.55,
  },
  {
    icon: "badge",
    words: ["bio", "mybio", "portfolio", "resume", "cv", "profile", "about", "vcard", "linktree", "card", "cards", "readme", "homepage", "personal", "whoami", "био", "портфолио", "резюме", "профиль", "визитка", "сайт-визитка"],
    stems: ["portfol", "resum", "profil", "vcard", "whoami", "портфол", "резюм", "профил", "визитк"],
    phrases: ["personal website", "personal site", "profile readme", "about me", "link in bio", "личная страница", "сайт визитка"],
    langs: [],
    bonus: 0.5,
  },
  {
    icon: "forum",
    words: ["chat", "messenger", "forum", "comment", "comments", "mail", "email", "smtp", "imap", "irc", "matrix", "xmpp", "webhook", "notify", "notification", "social", "чат", "мессенджер", "форум", "почта", "уведомл"],
    stems: ["messeng", "notif", "forum", "coment", "comment", "мессендж", "уведомл", "сообщ"],
    phrases: ["chat app", "instant messaging", "push notification", "direct message"],
    langs: [],
  },
  {
    icon: "description",
    words: ["doc", "docs", "markdown", "md", "pdf", "latex", "tex", "note", "notes", "obsidian", "notion", "txt", "text", "yaml", "json", "toml", "csv", "xml", "converter", "parser", "док", "документ", "заметк", "текст", "конверт"],
    stems: ["markdown", "document", "converter", "замет", "документ", "конверт"],
    phrases: ["markdown editor", "note taking", "pdf generator", "text editor"],
    langs: ["tex", "markdown"],
  },
  {
    icon: "menu_book",
    words: ["book", "books", "wiki", "guide", "tutorial", "course", "awesome", "learn", "learning", "cheatsheet", "roadmap", "handbook", "manual", "reference", "study", "книга", "вики", "гайд", "учеб", "курс", "справоч", "шпаргалк"],
    stems: ["tutor", "guide", "cheatsheet", "roadmap", "handbook", "manual", "учеб", "справоч", "руковод"],
    phrases: ["awesome list", "cheat sheet", "knowledge base", "study guide", "how to", "база знаний"],
    langs: [],
  },
  {
    icon: "palette",
    words: ["theme", "themes", "palette", "color", "colors", "colour", "font", "fonts", "icon", "icons", "svg", "ui", "ux", "design", "style", "material", "monet", "catppuccin", "gruvbox", "nord", "tokyo", "тема", "темы", "цвет", "шрифт", "иконк", "дизайн", "стиль"],
    stems: ["theme", "palett", "material", "catppuc", "gruvbox", "дизайн", "палитр", "иконк", "шрифт"],
    phrases: ["material you", "material 3", "color scheme", "design system", "ui kit", "icon pack", "dark theme"],
    langs: ["css", "scss", "sass", "less"],
    bonus: 0.2,
  },

  // ── Media, Audio, Video & Graphics (5) ───────────────────────────────────
  {
    icon: "music_note",
    words: ["music", "audio", "sound", "mp3", "flac", "wav", "ogg", "midi", "synth", "synthesizer", "playlist", "player", "spotify", "lastfm", "bpm", "dsp", "музык", "аудио", "звук", "плеер", "трек", "песн"],
    stems: ["music", "audio", "synth", "playlist", "spotify", "музык", "аудио", "плеер"],
    phrases: ["music player", "audio player", "sound engine", "audio dsp", "музыкальный плеер"],
    langs: [],
    bonus: 0.35,
  },
  {
    icon: "graphic_eq",
    words: ["voice", "mic", "microphone", "tts", "stt", "speech", "podcast", "equalizer", "eq", "waveform", "spectrum", "visualizer", "sdr", "radio", "fm", "голос", "микроф", "эквалайз", "озвуч"],
    stems: ["voice", "microph", "speech", "equaliz", "visualiz", "голос", "озвуч", "эквалайз"],
    phrases: ["text to speech", "speech to text", "voice assistant", "audio visualizer", "software defined radio"],
    langs: [],
    bonus: 0.3,
  },
  {
    icon: "videocam",
    words: ["video", "mp4", "mkv", "ffmpeg", "stream", "streaming", "twitch", "youtube", "obs", "recorder", "codec", "hls", "webrtc", "subtitle", "видео", "стрим", "ютуб", "запись", "субтитр"],
    stems: ["video", "ffmpeg", "stream", "record", "subtitl", "видео", "стрим", "субтитр"],
    phrases: ["video player", "screen recorder", "live stream", "youtube downloader"],
    langs: [],
    bonus: 0.3,
  },
  {
    icon: "photo_camera",
    words: ["image", "img", "photo", "camera", "screenshot", "png", "jpg", "jpeg", "webp", "gif", "ocr", "opencv", "gallery", "wallpaper", "wallpapers", "фото", "картинк", "камера", "скриншот", "обои"],
    stems: ["image", "photo", "camera", "screenshot", "wallpap", "opencv", "скриншот", "камер", "изображ"],
    phrases: ["image processing", "computer vision", "photo editor", "screen capture"],
    langs: [],
    bonus: 0.3,
  },
  {
    icon: "brush",
    words: ["draw", "paint", "canvas", "shader", "shaders", "glsl", "hlsl", "opengl", "vulkan", "webgl", "webgpu", "threejs", "blender", "render", "renderer", "raytracer", "animation", "pixel", "art", "ascii", "рис", "шейдер", "рендер", "арт", "пиксел"],
    stems: ["shader", "render", "raytrac", "animat", "canvas", "blender", "шейдер", "рендер", "анимац"],
    phrases: ["pixel art", "ray tracer", "3d render", "creative coding", "ascii art"],
    langs: ["glsl", "hlsl", "wgsl"],
    bonus: 0.3,
  },

  // ── Gaming, Simulators & RP (3) ──────────────────────────────────────────
  {
    icon: "sports_esports",
    words: ["game", "games", "gaming", "gamedev", "engine", "unity", "unreal", "godot", "minecraft", "mc", "gta", "samp", "crmp", "arizona", "moonloader", "cleo", "mod", "mods", "roleplay", "rp", "fps", "rpg", "emulator", "retro", "steam", "игра", "игры", "игров", "мод", "самп", "майнкрафт", "эмулят"],
    stems: ["gamedev", "minecraft", "moonload", "roleplay", "emulat", "майнкрафт", "ролев", "эмулят"],
    phrases: ["sa-mp", "san andreas", "gta sa", "game engine", "game mod", "roleplay server", "role play", "рп проект", "roleplay проектов"],
    langs: ["gdscript", "hlsl"],
    bonus: 0.35,
  },
  {
    icon: "extension",
    words: ["plugin", "plugins", "addon", "addons", "extension", "extensions", "ext", "userscript", "tampermonkey", "hook", "middleware", "module", "script", "scripts", "lua", "luajit", "плагин", "аддон", "расширен", "скрипт", "модуль"],
    stems: ["plugin", "addon", "extens", "userscript", "middlew", "плагин", "аддон", "расширен", "скрипт"],
    phrases: ["browser extension", "chrome extension", "firefox addon", "lua script", "vscode extension", "user script"],
    langs: ["lua"],
  },
  {
    icon: "casino",
    words: ["random", "rng", "dice", "sim", "simulator", "simulation", "procedural", "noise", "perlin", "cellular", "automata", "chess", "tetris", "snake", "quiz", "trivia", "casino", "симулятор", "случайн", "шахмат", "викторин"],
    stems: ["simulat", "procedur", "automata", "симулят", "процедур", "рандом"],
    phrases: ["monte carlo", "game of life", "procedural generation", "board game"],
    langs: [],
  },

  // ── Data, Databases, Analytics & Storage (6) ─────────────────────────────
  {
    icon: "database",
    words: ["db", "database", "sql", "sqlite", "postgres", "postgresql", "mysql", "mariadb", "redis", "mongo", "mongodb", "clickhouse", "orm", "migration", "cache", "kv", "storage", "бд", "база", "субд", "кэш", "хранилищ"],
    stems: ["databas", "postgr", "sqlite", "mongodb", "clickhous", "migrat", "storag", "хранилищ"],
    phrases: ["key value", "key-value", "time series", "data base", "база данных", "баз данных"],
    langs: ["sql", "plpgsql"],
    bonus: 0.4,
  },
  {
    icon: "analytics",
    words: ["stats", "stat", "analytics", "metric", "metrics", "monitor", "monitoring", "telemetry", "dashboard", "chart", "charts", "graph", "grafana", "prometheus", "logs", "log", "logger", "report", "стат", "аналитик", "метрик", "монитор", "график", "лог"],
    stems: ["analyt", "metric", "monitor", "telemetr", "dashboar", "logger", "аналитик", "монитор", "статистик"],
    phrases: ["status page", "health check", "log viewer", "system monitor", "uptime monitor"],
    langs: [],
    bonus: 0.25,
  },
  {
    icon: "search",
    words: ["search", "find", "finder", "grep", "ripgrep", "index", "indexer", "lookup", "query", "crawler", "fuzzy", "fzf", "filter", "explore", "explorer", "поиск", "найти", "индекс", "фильтр"],
    stems: ["search", "finder", "index", "lookup", "explor", "поиск", "индекс"],
    phrases: ["search engine", "fuzzy finder", "file search", "code search"],
    langs: [],
  },
  {
    icon: "folder_zip",
    words: ["zip", "tar", "gz", "7z", "archive", "archiver", "compress", "compression", "backup", "file", "files", "filemanager", "bundle", "pack", "packer", "unzip", "assets", "архив", "бэкап", "файл", "сжатие", "резерв"],
    stems: ["archiv", "compress", "backup", "packer", "архив", "резерв", "файлов"],
    phrases: ["file manager", "backup tool", "asset bundle", "резервное копирование"],
    langs: [],
  },
  {
    icon: "api",
    words: ["api", "rest", "restful", "graphql", "sdk", "wrapper", "client", "backend", "endpoint", "openapi", "swagger", "fastapi", "express", "flask", "django", "axum", "actix", "апи", "бэкенд", "клиент", "обертк"],
    stems: ["graphql", "openapi", "swagger", "fastapi", "backend", "wrapper", "бэкенд", "обертк"],
    phrases: ["rest api", "api client", "api wrapper", "api server", "web server"],
    langs: ["go", "java", "kotlin", "c#"],
    bonus: 0.2,
  },
  {
    icon: "sync",
    words: ["sync", "mirror", "clone", "replicate", "replication", "diff", "merge", "git", "github", "gitlab", "actions", "workflow", "pipeline", "ci", "cd", "cron", "update", "updater", "синхрон", "зеркало", "обновлен", "пайплайн"],
    stems: ["replic", "mirror", "updater", "pipelin", "workflow", "синхрон", "обновл", "зеркал"],
    phrases: ["github actions", "auto update", "auto-update", "file sync", "continuous integration"],
    langs: ["yaml"],
  },

  // ── Dev Tools, Hardware, Electronics & Misc (6) ──────────────────────────
  {
    icon: "build",
    words: ["build", "builder", "cmake", "make", "makefile", "meson", "ninja", "bazel", "gradle", "maven", "cargo", "npm", "pnpm", "vite", "webpack", "compiler", "toolchain", "linter", "formatter", "сборка", "билдер", "компилятор", "тулчейн"],
    stems: ["builder", "compil", "toolch", "format", "linter", "сборк", "компил", "утилит"],
    phrases: ["build system", "build tool", "code generator", "static analysis"],
    langs: ["cmake", "makefile", "meson", "starlark"],
  },
  {
    icon: "science",
    words: ["lab", "labs", "experiment", "experiments", "experimental", "research", "prototype", "demo", "sandbox", "playground", "math", "physics", "calc", "calculator", "algo", "algorithm", "algorithms", "эксперимент", "лаб", "математ", "физик", "алгоритм", "прототип"],
    stems: ["experim", "research", "prototyp", "sandbox", "playgr", "calculat", "algorith", "эксперим", "прототип", "алгоритм", "матем"],
    phrases: ["proof of concept", "research project", "test suite", "data structures"],
    langs: ["matlab", "r", "julia"],
  },
  {
    icon: "electrical_services",
    words: ["electronics", "electronic", "circuit", "voltage", "current", "amp", "power", "battery", "bms", "charger", "led", "ws2812", "solder", "soldering", "oscilloscope", "multimeter", "schematic", "электроник", "схема", "питан", "батаре", "светодиод", "пайка"],
    stems: ["electron", "circuit", "batter", "charg", "solder", "schemat", "электрон", "батаре", "светодиод", "паяль"],
    phrases: ["power supply", "led strip", "battery pack", "electronic device", "блок питания"],
    langs: [],
    bonus: 0.4,
  },
  {
    icon: "satellite_alt",
    words: ["gps", "gnss", "lora", "lorawan", "rf", "radio", "antenna", "satellite", "sat", "space", "radar", "tracking", "geo", "map", "maps", "gis", "navigation", "спутник", "антенн", "радар", "карта", "трекер", "навигац"],
    stems: ["satellit", "antenn", "navigat", "track", "спутник", "антенн", "навигац", "геолокац"],
    phrases: ["gps tracker", "lora mesh", "satellite tracking", "live map"],
    langs: [],
    bonus: 0.35,
  },
  {
    icon: "timer",
    words: ["timer", "clock", "alarm", "pomodoro", "pomo", "todo", "task", "tasks", "schedule", "scheduler", "calendar", "planner", "countdown", "stopwatch", "reminder", "таймер", "часы", "будильн", "календар", "планиров", "задач", "напомин"],
    stems: ["schedul", "calend", "plann", "pomodor", "remind", "countdow", "stopwat", "планиров", "календар", "напомин", "таймер"],
    phrases: ["task manager", "task runner", "cron job", "time tracker", "to-do", "to do"],
    langs: [],
  },
  {
    icon: "code",
    words: ["code", "lib", "library", "framework", "core", "utils", "util", "helper", "helpers", "toolkit", "tools", "tool", "common", "std", "dev", "код", "библиотека", "фреймворк", "набор"],
    stems: ["librar", "framew", "toolkit", "helper", "библиотек", "фреймворк"],
    phrases: ["standard library", "utility library", "developer tools"],
    langs: ["python", "typescript", "javascript", "ruby", "php", "swift", "dart", "scala", "elixir", "haskell"],
  },
];

// Clean fallback icon per primary language when no theme keywords match at all
const LANG_FALLBACK = {
  rust: "memory",
  c: "memory",
  "c++": "memory",
  assembly: "memory",
  zig: "memory",
  arduino: "developer_board",
  verilog: "developer_board",
  vhdl: "developer_board",
  html: "language",
  css: "palette",
  scss: "palette",
  sass: "palette",
  javascript: "language",
  typescript: "language",
  vue: "language",
  svelte: "language",
  shell: "terminal",
  powershell: "terminal",
  batchfile: "terminal",
  lua: "extension",
  python: "code",
  go: "api",
  "c#": "code",
  java: "api",
  kotlin: "api",
  sql: "database",
  plpgsql: "database",
  dockerfile: "cloud",
  hcl: "cloud",
  nix: "cloud",
  cmake: "build",
  makefile: "build",
  meson: "build",
  markdown: "description",
  tex: "description",
  "jupyter notebook": "psychology",
  glsl: "brush",
  hlsl: "brush",
  wgsl: "brush",
  gdscript: "sports_esports",
  yaml: "settings",
  toml: "settings",
  json: "settings",
};

const normalize = (str) =>
  String(str ?? "")
    // split camelCase boundaries: "myBioApp" -> "my Bio App"
    .replace(/([a-zа-яё0-9])([A-ZА-ЯЁ])/g, "$1 $2")
    .toLowerCase()
    .replace(/ё/g, "е");

const tokenize = (str) =>
  normalize(str)
    .split(/[^a-zа-я0-9+#]+/i)
    .filter(Boolean);

const makeSet = (arr) => new Set((arr ?? []).map((s) => normalize(s).trim()));

// Short words that are safe ONLY as compound prefix/suffix (e.g. "mybio" -> "bio",
// "tgbot" -> "bot"), never arbitrary substrings inside unrelated words ("editor" != "tor").
const SAFE_COMPOUNDS = new Set([
  "bio", "bot", "vpn", "dns", "ssh", "cli", "gui", "api", "sql", "git",
  "web", "app", "doc", "news", "blog", "wiki", "mail", "chat", "todo", "note",
  "calc", "quiz", "game", "sync", "scan", "auth", "hash", "pass", "grep", "find",
  "pack", "crop", "dump", "wifi", "lora", "mqtt", "midi", "flac", "opus", "avif",
]);

const NEVER_COMPOUND = new Set([
  "ai", "os", "db", "ui", "ux", "rp", "rf", "io", "ml", "dl", "nn", "cv", "ci", "cd", "ip", "de", "wm",
  "tor", "file", "files", "stat", "log", "mod", "ext", "lib", "map", "lab", "cat", "key", "ram", "arm",
  "art", "dev", "env", "net", "sim", "hub", "bus", "sec", "bar", "tag", "tab", "box", "pro", "top", "set",
  "get", "gen", "run", "raw", "bit", "pod", "zip", "tar", "ssl", "tls", "nat", "lan", "wan", "sat", "geo",
  "img", "txt", "pdf", "rss", "xml", "csv", "svg", "css", "amp", "led", "bms", "pid", "ros", "cnc", "uav",
  "avr", "spi", "i2c", "mcu", "pcb", "soc", "fix", "old", "new", "all", "one", "out", "use", "end", "via",
]);

const scoreField = (tokens, rawText, theme, weight, allowCompound = false) => {
  let score = 0;
  let hits = 0;
  const wordSet = makeSet(theme.words);
  const matched = new Set();

  const add = (pts, key) => {
    if (matched.has(key)) return;
    matched.add(key);
    // Diminishing returns per extra hit in the same field prevent adjective
    // stuffing in a long description from beating an exact match in repo name.
    const mult = hits === 0 ? 1 : hits === 1 ? 0.55 : hits === 2 ? 0.25 : 0.1;
    score += weight * pts * mult;
    hits++;
  };

  for (const tok of tokens) {
    if (wordSet.has(tok)) {
      add(1.0, `w:${tok}`);
      continue;
    }

    // Prefix stem match for longer tokens
    if (tok.length >= 4 && theme.stems) {
      for (const stem of theme.stems) {
        const ns = normalize(stem);
        if (tok.startsWith(ns)) {
          add(0.75, `s:${ns}`);
          break;
        }
      }
    }

    // Safe compound-name match (prefix/suffix only, e.g. "mybio" -> "bio", "tgbot" -> "bot")
    if (allowCompound && tok.length >= 5) {
      for (const w of wordSet) {
        if (w.length < 3 || w.length >= tok.length) continue;
        if (NEVER_COMPOUND.has(w)) continue;
        if (SAFE_COMPOUNDS.has(w)) {
          if (tok.startsWith(w) || tok.endsWith(w)) add(0.7, `c:${w}`);
        } else if (w.length >= 5 && (tok.startsWith(w) || tok.endsWith(w))) {
          add(0.7, `c:${w}`);
        }
      }
    }
  }

  // Multi-word phrase matches carry strong semantic intent
  if (rawText && theme.phrases) {
    for (const phrase of theme.phrases) {
      const np = normalize(phrase);
      if (rawText.includes(np)) {
        add(1.35, `p:${np}`);
      }
    }
  }

  return score;
};

/**
 * Pick the best Material You icon key (from data/repo-icons.json) and return
 * both the chosen icon and diagnostic scoring details.
 */
export const pickRepoIconDetailed = (repo) => {
  const name = String(repo?.name ?? "");
  const nameKey = name.toLowerCase();
  if (OVERRIDES[nameKey]) {
    return { icon: OVERRIDES[nameKey], score: Infinity, reason: "override", top: [] };
  }

  const desc = String(repo?.description ?? "");
  const topics = Array.isArray(repo?.topics)
    ? repo.topics.map((t) => (typeof t === "string" ? t : t?.name ?? "")).filter(Boolean)
    : Array.isArray(repo?.repositoryTopics?.nodes)
      ? repo.repositoryTopics.nodes.map((n) => n?.topic?.name ?? "").filter(Boolean)
      : [];
  const lang = String(repo?.primaryLanguage?.name ?? repo?.language ?? "").toLowerCase();

  const nameTokens = tokenize(name);
  const topicTokens = tokenize(topics.join(" "));
  const descTokens = tokenize(desc);

  const nameText = normalize(name);
  const topicText = normalize(topics.join(" "));
  const descText = normalize(desc);

  const ranked = [];

  for (const theme of THEMES) {
    const sName = scoreField(nameTokens, nameText, theme, 8.0, true);
    const sTopics = scoreField(topicTokens, topicText, theme, 4.5, false);
    const sDesc = scoreField(descTokens, descText, theme, 3.0, false);
    const sLang = lang && theme.langs?.includes(lang) ? 1.0 : 0;

    let total = sName + sTopics + sDesc + sLang;
    // Apply specificity bonus only when there is an actual content/topic/name match
    if (sName + sTopics + sDesc > 0 && theme.bonus) {
      total += theme.bonus;
    }

    if (total > 0) {
      ranked.push({
        icon: theme.icon,
        score: Number(total.toFixed(2)),
        parts: {
          name: Number(sName.toFixed(2)),
          topics: Number(sTopics.toFixed(2)),
          desc: Number(sDesc.toFixed(2)),
          lang: sLang,
        },
      });
    }
  }

  ranked.sort((a, b) => b.score - a.score);

  if (ranked.length > 0 && ranked[0].score >= 1.5) {
    return {
      icon: ranked[0].icon,
      score: ranked[0].score,
      reason: "theme",
      top: ranked.slice(0, 3),
    };
  }

  if (lang && LANG_FALLBACK[lang]) {
    return {
      icon: LANG_FALLBACK[lang],
      score: 1.0,
      reason: "language",
      top: ranked.slice(0, 3),
    };
  }

  return { icon: "code", score: 0, reason: "fallback", top: ranked.slice(0, 3) };
};

export const pickRepoIcon = (repo) => pickRepoIconDetailed(repo).icon;

export const ICON_COUNT = THEMES.length;

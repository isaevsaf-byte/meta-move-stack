# Meta-Move Stack 2026

Инженерная схема стека технологий на 2026 год.

## Запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

## Скрипты

### Обновление статуса системы

Обновить данные о статусе системы (создает `public/system_status.json`):

```bash
npm run update-intel
# или напрямую:
python3 scripts/update_intelligence.py
```

### Создание скриншота

Создать скриншот схемы (требует запущенный dev сервер):

```bash
npm run screenshot
```

## Технологии

- Next.js 14
- React Flow
- TypeScript
- Dark Mode Design
- Python (для скриптов обновления данных)


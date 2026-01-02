import json
import os
from datetime import datetime

# Путь, куда сохраним данные (в папку public, чтобы сайт мог их читать)
OUTPUT_FILE = 'public/system_status.json'

def update_intelligence():
    # Имитация сбора данных о системе
    intel_data = {
        "last_updated": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "system_status": "OPERATIONAL",
        "defcon_level": 5,
        "active_nodes": [
            {"id": "brain", "name": "Cursor/Claude", "status": "ONLINE", "load": "OPTIMAL"},
            {"id": "core", "name": "Next.js", "status": "ONLINE", "version": "14.2"},
            {"id": "memory", "name": "Supabase", "status": "CONNECTED", "latency": "24ms"},
            {"id": "deploy", "name": "Vercel", "status": "LIVE", "region": "pdx1"}
        ]
    }

    # Создаем папку public, если её нет (хотя в Next.js она есть)
    os.makedirs(os.path.dirname(OUTPUT_FILE), exist_ok=True)

    # Записываем файл
    with open(OUTPUT_FILE, 'w') as f:
        json.dump(intel_data, f, indent=2)

    print(f"✅ [INTEL UPDATED] System status written to {OUTPUT_FILE}")
    print(f"🕒 Timestamp: {intel_data['last_updated']}")

if __name__ == "__main__":
    update_intelligence()


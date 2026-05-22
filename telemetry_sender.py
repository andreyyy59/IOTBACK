import asyncio
import random
from datetime import datetime
from pymongo import MongoClient

MONGODB_URI = "mongodb+srv://amorales96_db_user:Z3x7DWmahX6WlkWm@cluster0.dkv8tye.mongodb.net/?appName=Cluster0"
DATABASE_NAME = "nest"
COLLECTION_NAME = "teletubies"

device_id = "j24bf45ub3"

def send_telemetry_to_mongodb(data: list):
    client = MongoClient(MONGODB_URI)
    db = client[DATABASE_NAME]
    collection = db[COLLECTION_NAME]
    
    documents = []
    for item in data:
        doc = {
            "deviceId": device_id,
            "sensorId": f"{device_id}_{item['variable']}",
            "variable": item["variable"],
            "value": item["value"],
            "timestamp": datetime.utcnow(),
        }
        documents.append(doc)
    
    result = collection.insert_many(documents)
    client.close()
    return len(result.inserted_ids)

async def main():
    print(f"Iniciando envio de telemetria al dispositivo {device_id}...")
    
    while True:
        telemetry_data = [
            {"variable": "temperatureC", "value": round(random.uniform(18.0, 26.0), 2)},
            {"variable": "humidityPercent", "value": round(random.uniform(30.0, 55.0), 2)},
            {"variable": "currentA", "value": round(random.uniform(5.0, 15.0), 2)},
            {"variable": "voltageV", "value": round(random.uniform(215.0, 230.0), 2)},
            {"variable": "vibrationMmS", "value": round(random.uniform(0.0, 1.5), 2)},
            {"variable": "smokeLevelPercent", "value": round(random.uniform(0.0, 5.0), 2)},
        ]
        
        try:
            count = send_telemetry_to_mongodb(telemetry_data)
            print(f"[{datetime.now().isoformat()}] Enviados {count} registros de telemetria")
        except Exception as e:
            print(f"Error al enviar telemetria: {e}")
        
        await asyncio.sleep(25)

if __name__ == "__main__":
    asyncio.run(main())

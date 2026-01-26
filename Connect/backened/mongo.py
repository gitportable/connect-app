from pymongo import MongoClient
import json

MONGO_URI = "mongodb+srv://hrithikbcd23:Retardestshit12@cluster0.ezqmokg.mongodb.net/crud?retryWrites=true&w=majority&appName=Cluster0"

client = MongoClient(MONGO_URI)
db = client["testimpact"]

def insertcollection(input_text, output_text, persona="default"):
    collection = db["prompts"]
    data = {
        "input": str(input_text),
        "output": str(output_text),
        "persona": persona,
        "timestamp": {"$currentDate": True}  # Auto-add timestamp
    }
    result = collection.insert_one(data)
    return str(result.inserted_id)

def getdata(limit=50):  # Default limit to last 50 exchanges (adjustable)
    collection = db["prompts"]
    # Sort by timestamp descending, limit to N most recent
    data = collection.find().sort("timestamp", -1).limit(limit)
    
    result = []
    for doc in data:
        doc['_id'] = str(doc['_id'])  # Convert ObjectId to string
        result.append(doc)
    
    # Reverse to chronological order for history
    result.reverse()
    return json.dumps(result)

def get_full_history():
    """Fetch all conversation history in chronological order."""
    return json.loads(getdata())  # Returns list of dicts: [{'input': ..., 'output': ..., 'persona': ...}, ...]
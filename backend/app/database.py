from pymongo import MongoClient
from app.config import MONGO_URI

client = MongoClient(MONGO_URI)

db = client["repository_analyzer"]

repository_collection = db["repositories"]
file_collection = db["files"]
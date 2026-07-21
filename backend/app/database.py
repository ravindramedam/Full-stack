from pymongo import MongoClient

client = MongoClient(
    "mongodb+srv://Ravindra:Mongodb123@cluster0.lelc4rt.mongodb.net/?appName=Cluster0"
)

db = client["repository_analyzer"]

repository_collection = db["repositories"]
file_collection = db["files"]
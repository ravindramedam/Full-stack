from dotenv import load_dotenv
import os

load_dotenv()

API_VERSION = os.getenv("API_VERSION", "7.1")
MONGO_URI = os.getenv("MONGO_URI", "mongodb+srv://Ravindra:Mongodb123@cluster0.lelc4rt.mongodb.net/?appName=Cluster0")
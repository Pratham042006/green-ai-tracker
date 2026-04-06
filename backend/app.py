from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from tracker import run_ai_task

app = FastAPI()

# ✅ CORS (VERY IMPORTANT)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Test route
@app.get("/")
def home():
    return {"message": "Green AI Tracker API running"}

# ✅ MAIN ENDPOINT (frontend will call this)
@app.get("/track")
def track():
    result = run_ai_task()
    return result
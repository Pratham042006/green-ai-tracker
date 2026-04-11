from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from tracker import run_ai_task
from typing import Optional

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
def track(
    company_name: str = Query(...),
    llm_name: str = Query(...),
    user_id: Optional[str] = Query(None),
):
    result = run_ai_task(company_name=company_name, llm_name=llm_name, user_id=user_id)
    return result

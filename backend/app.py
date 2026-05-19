from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from tracker import run_ai_task, get_or_create_session
from typing import Optional
from pydantic import BaseModel

app = FastAPI()


class RunAIRequest(BaseModel):
    company_name: str
    llm_name: str
    user: str
    task: str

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


@app.post("/run-ai")
def run_ai(request: RunAIRequest):
    tracking_result = run_ai_task(
        company_name=request.company_name,
        llm_name=request.llm_name,
        user_id=request.user,
    )

    return {
        "user": request.user,
        "task": request.task,
        "message": "AI response generated successfully",
        "tracking": tracking_result,
    }


@app.get("/session")
def session_data(
    company_name: str = Query(...),
    llm_name: str = Query(...),
):
    session_key = f"{company_name}::{llm_name}"
    session = get_or_create_session(session_key)

    return {
        "company_name": company_name,
        "llm_name": llm_name,
        "total_emissions": session["total_emissions"],
        "users": session["user_emissions"],
        "results": session["runs"],
    }

# ✅ MARKETPLACE DATA ENDPOINT
@app.get("/marketplace/data")
def marketplace_data(
    company_name: str = Query(...),
    llm_name: str = Query(...),
):
    session_key = f"{company_name}::{llm_name}"
    session = get_or_create_session(session_key)
    
    total_emissions_kg = session["total_emissions"]
    total_credits = total_emissions_kg * 1000  # 1 gram = 1 credit, so multiply by 1000 to convert kg to grams
    
    # Build emission logs from user_emissions
    emission_logs = []
    for run in session["runs"]:
        credits = run["emissions_kg"] * 1000
        emission_logs.append({
            "user_id": run["user_id"],
            "timestamp": run["timestamp"],
            "emissions_kg": run["emissions_kg"],
            "credits": credits,
            "cost_inr": credits * 1.25,  # ₹1.25 per credit
            "tx_hash": run["tx_hash"],
        })
    
    return {
        "company_name": company_name,
        "llm_name": llm_name,
        "total_emissions_kg": total_emissions_kg,
        "total_credits": total_credits,
        "estimated_cost_inr": total_credits * 1.25,  # ₹1.25 per credit
        "emission_logs": emission_logs,
        "user_count": len(session["user_emissions"]),
        "user_emissions": session["user_emissions"],
    }

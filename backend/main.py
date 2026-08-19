import os
from typing import Any

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from google import genai
from google.genai import types

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")
MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash")

app = FastAPI(title="Mini AI Chatbot API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class HistoryMessage(BaseModel):
    role: str
    content: str = Field(min_length=1, max_length=10000)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=5000)
    history: list[HistoryMessage] = Field(default_factory=list)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/chat")
def chat(request: ChatRequest) -> dict[str, str]:
    if not API_KEY:
        raise HTTPException(
            status_code=500,
            detail="GEMINI_API_KEY is not configured. Add it to backend/.env.",
        )

    try:
        client = genai.Client(api_key=API_KEY)

        contents: list[types.Content] = []

        for item in request.history[-20:]:
            if item.role not in {"user", "assistant"}:
                continue

            role = "model" if item.role == "assistant" else "user"
            contents.append(
                types.Content(
                    role=role,
                    parts=[types.Part.from_text(text=item.content[:10000])],
                )
            )

        if not request.history or request.history[-1].content != request.message:
            contents.append(
                types.Content(
                    role="user",
                    parts=[types.Part.from_text(text=request.message)],
                )
            )

        response = client.models.generate_content(
            model=MODEL,
            contents=contents,
            config=types.GenerateContentConfig(
                system_instruction=(
                    "You are a helpful, friendly AI assistant. "
                    "Give clear and concise answers."
                ),
                temperature=0.7,
                max_output_tokens=800,
            ),
        )

        answer = response.text

        if not answer:
            raise HTTPException(
                status_code=502,
                detail="The AI returned an empty response.",
            )

        return {"response": answer.strip()}

    except HTTPException:
        raise
    except Exception as exc:
        print(f"AI request error: {exc}")
        raise HTTPException(
            status_code=502,
            detail="The AI service could not process your request. Check your Gemini API key and model, then try again.",
        ) from exc

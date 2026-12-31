from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import random 
import string

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

secretWord = ""

class guess(BaseModel):
    guess: str

@app.get("/word")
def getWord():
    global secretWord
    word = "".join(random.choices(string.ascii_lowercase, k=5))
    secretWord = word
    return {"message":"Word generated!"}

@app.post("/guess")
def guessWord(data: guess):
    guessInput = data.guess.strip().lower()
    match = secretWord == guessInput
    return {"guess": guessInput, "match":  match}

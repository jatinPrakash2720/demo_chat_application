from typing import Union
from dotenv import load_dotenv

load_dotenv()

from fastapi import FastAPI

app = FastAPI()


@app.get("/")
def read_root():
    return {"Hello": "World"}


@app.get("/items/{item_id}")
def read_item(item_id: int, q: Union[str, None] = None):
    return {"item_id": item_id, "q": q}

from typing import Dict, List
from langchain_openai import ChatOpenAI
from langchain_core.messages import AIMessage, HumanMessage, SystemMessage
from threading import Lock

# In-memory session/chat history storage
class ChatService:
    def __init__(self):
        self.model = ChatOpenAI(model="gpt-3.5-turbo")
        self.sessions: Dict[str, List] = {}
        self.lock = Lock()

    def get_or_create_history(self, session_id: str) -> List:
        with self.lock:
            if session_id not in self.sessions:
                # Add a default system prompt message on new session
                self.sessions[session_id] = [
                    SystemMessage(content="You are a helpful AI assistant.")
                ]
            return self.sessions[session_id]

    async def process_message(self, session_id: str, message: str) -> str:
        chat_history = self.get_or_create_history(session_id)
        chat_history.append(HumanMessage(content=message))
        result = await self.model.invoke(chat_history)
        response = result.content
        chat_history.append(AIMessage(content=response))
        return response

    async def get_history(self, session_id: str) -> List:
        return self.get_or_create_history(session_id)

    async def reset_history(self, session_id: str):
        with self.lock:
            if session_id in self.sessions:
                del self.sessions[session_id]

# Singleton instance for importing and use across modules
chat_service = ChatService()

# FastAPI endpoints
@app.post("/api/chat/start")
async def start_chat(session_id: str):
    return {"session_id": session_id}

@app.post("/api/chat/message")
async def send_message(session_id: str, message: str):
    response = await chat_service.process_message(session_id, message)
    print(f"Response: {response}")
    return {"session_id": session_id, "message": response}

@app.get("/api/chat/history")
async def get_history(session_id: str):
    return {"session_id": session_id, "history": await  chat_service.get_history(session_id)}
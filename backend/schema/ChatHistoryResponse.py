from typing import List
from pydantic import BaseModel
from .MessageResponse import MessageResponse

class ChatHistoryResponse(BaseModel):
    chat_history: List[MessageResponse]
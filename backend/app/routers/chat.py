import json

from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models import ChatMessage
from app.schemas import ChatMessageOut, ChatRequest, ChatResponse, LeaveFormData
from app.services.leave_service import get_employee_leaves
from app.services.llm_service import classify_intent, generate_faq_response, generate_follow_up

router = APIRouter(tags=["chat"])

GREETING_RESPONSES = [
    "Hello! I'm HR Buddy, your HR assistant. I can help you with:\n\n"
    "• **Company policies** (leave, benefits, holidays, etc.)\n"
    "• **Apply for leave**\n"
    "• **Check leave status**\n\n"
    "How can I help you today?"
]

THANKS_RESPONSE = (
    "You're welcome! Feel free to ask me anything else about "
    "HR policies, leave, benefits, or anything work-related."
)

OTHER_RESPONSE = (
    "I'm specifically designed to help with HR-related questions. "
    "I can assist with leave policies, benefits, holidays, work-from-home rules, and more. "
    "Could you ask me something HR-related?"
)


async def _get_recent_history(db: AsyncSession, user_id: int, limit: int = 10) -> list[dict]:
    """Fetch the last N messages for a user to provide conversation context."""
    result = await db.execute(
        select(ChatMessage)
        .where(ChatMessage.user_id == user_id)
        .order_by(ChatMessage.created_at.desc())
        .limit(limit)
    )
    rows = result.scalars().all()
    # Reverse so they're in chronological order
    rows.reverse()
    return [{"role": msg.role, "content": msg.content} for msg in rows]


@router.post("/chat", response_model=ChatResponse)
async def chat(req: ChatRequest, db: AsyncSession = Depends(get_db)):
    # Fetch conversation history BEFORE saving the new user message
    history = await _get_recent_history(db, req.user_id)

    # Save user message
    user_msg = ChatMessage(user_id=req.user_id, role="user", content=req.message)
    db.add(user_msg)
    await db.flush()

    # Stage 1: Intent classification with conversation context
    intent_result = await classify_intent(req.message, history=history)
    intent = intent_result.intent

    reply = ""
    leave_form = None

    if intent == "greeting":
        # Check if it's a "thank you" type message vs actual greeting
        lower = req.message.lower().strip()
        thank_words = ["thank", "thanks", "tq", "thx", "ty"]
        if any(w in lower for w in thank_words) and len(history) > 0:
            reply = THANKS_RESPONSE
        else:
            reply = GREETING_RESPONSES[0]

    elif intent == "faq":
        reply = await generate_faq_response(req.message, history=history)

    elif intent == "apply_leave":
        # Check if all fields are present
        has_all = all([
            intent_result.leave_type,
            intent_result.start_date,
            intent_result.end_date,
            intent_result.reason,
        ])
        if has_all:
            leave_form = LeaveFormData(
                leave_type=intent_result.leave_type,
                start_date=intent_result.start_date,
                end_date=intent_result.end_date,
                reason=intent_result.reason,
            )
            reply = (
                "I've prepared your leave application. "
                "Please review the details below and confirm."
            )
        else:
            reply = await generate_follow_up(intent_result)

    elif intent == "check_status":
        leaves = await get_employee_leaves(db, req.user_id)
        if not leaves:
            reply = "You don't have any leave applications on record."
        else:
            lines = ["Here are your recent leave applications:\n"]
            for lv in leaves[:5]:
                status_emoji = {"pending": "⏳", "approved": "✅", "rejected": "❌"}.get(
                    lv.status, "❓"
                )
                lines.append(
                    f"• **{lv.leave_type.title()} Leave** ({lv.start_date} to {lv.end_date}) "
                    f"— {status_emoji} {lv.status.title()}"
                )
                if lv.manager_comment:
                    lines.append(f"  _Manager comment: {lv.manager_comment}_")
            reply = "\n".join(lines)

    else:
        reply = OTHER_RESPONSE

    # Save assistant message
    meta_info = json.dumps({
        "intent": intent,
        "confidence": intent_result.confidence,
        "leave_form": leave_form.model_dump() if leave_form else None,
    })
    assistant_msg = ChatMessage(
        user_id=req.user_id, role="assistant", content=reply, meta_info=meta_info
    )
    db.add(assistant_msg)
    await db.commit()

    return ChatResponse(reply=reply, intent=intent, leave_form=leave_form)


@router.get("/chat/history", response_model=list[ChatMessageOut])
async def chat_history(user_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(ChatMessage)
        .where(ChatMessage.user_id == user_id)
        .order_by(ChatMessage.created_at.asc())
    )
    return result.scalars().all()

import json
import logging
from datetime import date

from groq import AsyncGroq

from app.config import settings
from app.prompts.system_prompts import (
    FOLLOW_UP_PROMPT,
    INTENT_CLASSIFICATION_PROMPT,
    get_faq_system_prompt,
)
from app.schemas import IntentResult

logger = logging.getLogger(__name__)

_client: AsyncGroq | None = None


def _get_client() -> AsyncGroq:
    global _client
    if _client is None:
        _client = AsyncGroq(api_key=settings.GROQ_API_KEY)
    return _client


def _build_history_messages(history: list[dict]) -> list[dict]:
    """Convert DB chat history into OpenAI-style message list."""
    messages = []
    for msg in history:
        messages.append({"role": msg["role"], "content": msg["content"]})
    return messages


async def classify_intent(
    user_message: str, history: list[dict] | None = None
) -> IntentResult:
    """Stage 1: Classify intent and extract entities, with conversation context."""
    client = _get_client()
    today = date.today().isoformat()
    system_prompt = INTENT_CLASSIFICATION_PROMPT.format(today=today)

    messages = [{"role": "system", "content": system_prompt}]

    # Add recent conversation history for context (last 6 turns)
    if history:
        for msg in history[-6:]:
            messages.append({"role": msg["role"], "content": msg["content"]})

    messages.append({"role": "user", "content": user_message})

    try:
        response = await client.chat.completions.create(
            model=settings.GROQ_MODEL,
            messages=messages,
            temperature=0.1,
            max_tokens=300,
            response_format={"type": "json_object"},
        )

        raw = response.choices[0].message.content
        data = json.loads(raw)
        return IntentResult(
            intent=data.get("intent", "other"),
            leave_type=data.get("leave_type"),
            start_date=data.get("start_date"),
            end_date=data.get("end_date"),
            reason=data.get("reason"),
            confidence=data.get("confidence", 0.0),
        )
    except Exception:
        logger.exception("Intent classification failed")
        return IntentResult(intent="other", confidence=0.0)


async def generate_faq_response(
    user_message: str, history: list[dict] | None = None
) -> str:
    """Stage 2: Answer an FAQ question using the HR knowledge base, with conversation context."""
    client = _get_client()
    system_prompt = get_faq_system_prompt()

    messages = [{"role": "system", "content": system_prompt}]

    # Add recent conversation history (last 6 turns)
    if history:
        for msg in history[-6:]:
            messages.append({"role": msg["role"], "content": msg["content"]})

    messages.append({"role": "user", "content": user_message})

    try:
        response = await client.chat.completions.create(
            model=settings.GROQ_MODEL,
            messages=messages,
            temperature=0.3,
            max_tokens=800,
        )
        return response.choices[0].message.content
    except Exception:
        logger.exception("FAQ response generation failed")
        return "I'm having trouble connecting right now. Please try again in a moment."


async def generate_follow_up(intent_result: IntentResult) -> str:
    """Generate a follow-up question for incomplete leave applications."""
    client = _get_client()

    provided = {}
    missing = []
    for field in ["leave_type", "start_date", "end_date", "reason"]:
        value = getattr(intent_result, field)
        if value:
            provided[field] = value
        else:
            missing.append(field)

    prompt = FOLLOW_UP_PROMPT.format(
        provided_info=json.dumps(provided, indent=2) if provided else "None",
        missing_fields=", ".join(missing),
    )

    try:
        response = await client.chat.completions.create(
            model=settings.GROQ_MODEL,
            messages=[
                {"role": "system", "content": prompt},
                {"role": "user", "content": "Please ask me for the missing information."},
            ],
            temperature=0.5,
            max_tokens=200,
        )
        return response.choices[0].message.content
    except Exception:
        logger.exception("Follow-up generation failed")
        missing_str = ", ".join(f.replace("_", " ") for f in missing)
        return f"I'd love to help with your leave request! Could you provide: {missing_str}?"

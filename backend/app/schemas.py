from __future__ import annotations

import datetime

from pydantic import BaseModel


# ── Users ──
class UserOut(BaseModel):
    id: int
    name: str
    email: str
    role: str
    manager_id: int | None = None

    model_config = {"from_attributes": True}


# ── Chat ──
class ChatRequest(BaseModel):
    user_id: int
    message: str


class ChatMessageOut(BaseModel):
    id: int
    user_id: int
    role: str
    content: str
    meta_info: str | None = None
    created_at: datetime.datetime

    model_config = {"from_attributes": True}


class IntentResult(BaseModel):
    intent: str  # faq | apply_leave | check_status | greeting | other
    leave_type: str | None = None
    start_date: str | None = None
    end_date: str | None = None
    reason: str | None = None
    confidence: float = 0.0


class ChatResponse(BaseModel):
    reply: str
    intent: str
    leave_form: LeaveFormData | None = None


class LeaveFormData(BaseModel):
    leave_type: str
    start_date: str
    end_date: str
    reason: str


# ── Leave ──
class LeaveApplyRequest(BaseModel):
    employee_id: int
    leave_type: str
    start_date: str
    end_date: str
    reason: str


class LeaveOut(BaseModel):
    id: int
    employee_id: int
    leave_type: str
    start_date: str
    end_date: str
    reason: str
    status: str
    manager_comment: str | None = None
    applied_at: datetime.datetime
    reviewed_at: datetime.datetime | None = None
    employee_name: str | None = None

    model_config = {"from_attributes": True}


class LeaveReviewRequest(BaseModel):
    leave_id: int
    action: str  # approve / reject
    comment: str | None = None

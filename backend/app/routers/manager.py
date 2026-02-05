from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.schemas import LeaveOut, LeaveReviewRequest
from app.services.leave_service import get_pending_for_manager, review_leave

router = APIRouter(tags=["manager"])


@router.get("/manager/pending")
async def pending_leaves(manager_id: int, db: AsyncSession = Depends(get_db)):
    return await get_pending_for_manager(db, manager_id)


@router.put("/manager/review", response_model=LeaveOut)
async def review(req: LeaveReviewRequest, db: AsyncSession = Depends(get_db)):
    if req.action not in ("approve", "reject"):
        raise HTTPException(status_code=400, detail="Action must be 'approve' or 'reject'")

    leave = await review_leave(db, req.leave_id, req.action, req.comment)
    if not leave:
        raise HTTPException(status_code=404, detail="Leave request not found")
    return leave

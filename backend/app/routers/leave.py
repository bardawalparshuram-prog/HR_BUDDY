from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.schemas import LeaveApplyRequest, LeaveOut
from app.services.leave_service import apply_leave, get_employee_leaves

router = APIRouter(tags=["leave"])


@router.post("/leave/apply", response_model=LeaveOut)
async def apply(req: LeaveApplyRequest, db: AsyncSession = Depends(get_db)):
    leave = await apply_leave(
        db,
        employee_id=req.employee_id,
        leave_type=req.leave_type,
        start_date=req.start_date,
        end_date=req.end_date,
        reason=req.reason,
    )
    return leave


@router.get("/leave/status", response_model=list[LeaveOut])
async def status(employee_id: int, db: AsyncSession = Depends(get_db)):
    return await get_employee_leaves(db, employee_id)

import datetime

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import LeaveRequest, User
from app.services.notification_service import (
    notify_employee_leave_reviewed,
    notify_manager_new_leave,
)


async def apply_leave(
    db: AsyncSession,
    employee_id: int,
    leave_type: str,
    start_date: str,
    end_date: str,
    reason: str,
) -> LeaveRequest:
    leave = LeaveRequest(
        employee_id=employee_id,
        leave_type=leave_type,
        start_date=start_date,
        end_date=end_date,
        reason=reason,
        status="pending",
    )
    db.add(leave)
    await db.commit()
    await db.refresh(leave)

    # Notify manager
    employee = await db.get(User, employee_id)
    if employee and employee.manager_id:
        manager = await db.get(User, employee.manager_id)
        if manager:
            await notify_manager_new_leave(
                employee.name, manager.email, leave_type, start_date, end_date
            )

    return leave


async def get_employee_leaves(db: AsyncSession, employee_id: int) -> list[LeaveRequest]:
    result = await db.execute(
        select(LeaveRequest)
        .where(LeaveRequest.employee_id == employee_id)
        .order_by(LeaveRequest.applied_at.desc())
    )
    return list(result.scalars().all())


async def get_pending_for_manager(db: AsyncSession, manager_id: int) -> list[dict]:
    result = await db.execute(
        select(LeaveRequest, User.name)
        .join(User, LeaveRequest.employee_id == User.id)
        .where(User.manager_id == manager_id, LeaveRequest.status == "pending")
        .order_by(LeaveRequest.applied_at.desc())
    )
    rows = result.all()
    leaves = []
    for leave, emp_name in rows:
        leaves.append({
            "id": leave.id,
            "employee_id": leave.employee_id,
            "employee_name": emp_name,
            "leave_type": leave.leave_type,
            "start_date": leave.start_date,
            "end_date": leave.end_date,
            "reason": leave.reason,
            "status": leave.status,
            "manager_comment": leave.manager_comment,
            "applied_at": leave.applied_at,
            "reviewed_at": leave.reviewed_at,
        })
    return leaves


async def review_leave(
    db: AsyncSession, leave_id: int, action: str, comment: str | None
) -> LeaveRequest | None:
    leave = await db.get(LeaveRequest, leave_id)
    if not leave:
        return None

    leave.status = "approved" if action == "approve" else "rejected"
    leave.manager_comment = comment
    leave.reviewed_at = datetime.datetime.now(datetime.UTC)
    await db.commit()
    await db.refresh(leave)

    # Notify employee
    employee = await db.get(User, leave.employee_id)
    if employee:
        await notify_employee_leave_reviewed(employee.email, leave.status, comment)

    return leave

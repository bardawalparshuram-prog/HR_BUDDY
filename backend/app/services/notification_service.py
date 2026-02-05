import logging

logger = logging.getLogger(__name__)


async def notify_manager_new_leave(
    employee_name: str, manager_email: str, leave_type: str, start_date: str, end_date: str
):
    """Mock email notification to manager about a new leave request."""
    logger.info(
        "[MOCK EMAIL] To: %s | Subject: New Leave Request from %s | "
        "Type: %s, Dates: %s to %s",
        manager_email,
        employee_name,
        leave_type,
        start_date,
        end_date,
    )


async def notify_employee_leave_reviewed(
    employee_email: str, status: str, manager_comment: str | None
):
    """Mock email notification to employee about leave decision."""
    logger.info(
        "[MOCK EMAIL] To: %s | Subject: Your Leave Has Been %s | Comment: %s",
        employee_email,
        status.title(),
        manager_comment or "No comment",
    )

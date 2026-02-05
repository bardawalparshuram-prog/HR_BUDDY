HR_KNOWLEDGE_BASE = {
    "leave_policy": {
        "casual_leave": {
            "total_days": 12,
            "description": "For personal matters, appointments, or short breaks.",
            "rules": [
                "Maximum 3 consecutive days at a time.",
                "Must apply at least 1 day in advance (except emergencies).",
                "Cannot be carried forward to the next year.",
                "Cannot be clubbed with earned leave.",
            ],
        },
        "sick_leave": {
            "total_days": 10,
            "description": "For illness, medical procedures, or health-related issues.",
            "rules": [
                "Medical certificate required for more than 2 consecutive days.",
                "Can be taken without prior notice in case of sudden illness.",
                "Cannot be carried forward to the next year.",
                "Unused sick leave is not encashable.",
            ],
        },
        "earned_leave": {
            "total_days": 15,
            "description": "Also called privilege leave. For planned vacations or personal time.",
            "rules": [
                "Must apply at least 7 days in advance.",
                "Maximum 5 days can be carried forward to the next year.",
                "Encashable up to 10 days at the end of the financial year.",
                "Minimum 3 consecutive days must be taken at once.",
            ],
        },
        "unpaid_leave": {
            "description": "Leave without pay when all paid leave is exhausted.",
            "rules": [
                "Requires manager approval.",
                "Salary will be deducted proportionally.",
                "Extended unpaid leave (>5 days) requires HR approval.",
                "Not available during probation period.",
            ],
        },
    },
    "holidays_2026": [
        {"date": "2026-01-01", "name": "New Year's Day"},
        {"date": "2026-01-26", "name": "Republic Day"},
        {"date": "2026-03-10", "name": "Maha Shivaratri"},
        {"date": "2026-03-31", "name": "Holi"},
        {"date": "2026-04-02", "name": "Good Friday"},
        {"date": "2026-04-14", "name": "Dr. Ambedkar Jayanti"},
        {"date": "2026-05-01", "name": "May Day"},
        {"date": "2026-06-26", "name": "Eid ul-Fitr (tentative)"},
        {"date": "2026-08-15", "name": "Independence Day"},
        {"date": "2026-08-26", "name": "Janmashtami"},
        {"date": "2026-09-02", "name": "Eid ul-Adha (tentative)"},
        {"date": "2026-10-02", "name": "Gandhi Jayanti"},
        {"date": "2026-10-21", "name": "Dussehra"},
        {"date": "2026-11-10", "name": "Diwali"},
        {"date": "2026-11-11", "name": "Diwali (Day 2)"},
        {"date": "2026-12-25", "name": "Christmas"},
    ],
    "benefits": {
        "health_insurance": {
            "coverage": "₹5,00,000 per annum",
            "covers": "Employee, spouse, and up to 2 children",
            "provider": "Star Health Insurance",
            "details": [
                "Cashless treatment at 5000+ network hospitals.",
                "Pre-existing diseases covered after 2-year waiting period.",
                "Free annual health check-up after 1 year of employment.",
            ],
        },
        "provident_fund": {
            "employee_contribution": "12% of basic salary",
            "employer_contribution": "12% of basic salary",
            "details": [
                "Managed under EPFO.",
                "Withdrawal allowed for home purchase, education, or medical emergencies after 5 years.",
            ],
        },
        "gratuity": "Applicable after 5 years of continuous service. Calculated as (15 × last drawn salary × years of service) / 26.",
        "meal_allowance": "₹2,000 per month (tax-exempt under ₹50/meal).",
        "transport_allowance": "₹1,600 per month.",
    },
    "onboarding_and_probation": {
        "probation_period": "6 months from date of joining.",
        "confirmation": "Based on performance review by reporting manager.",
        "notice_period_during_probation": "15 days from either side.",
        "notice_period_after_confirmation": "30 days (60 days for senior roles).",
        "onboarding_checklist": [
            "Submit ID proof, address proof, and educational certificates.",
            "Complete IT setup (laptop, email, Slack, VPN).",
            "Attend HR orientation session within the first week.",
            "Meet your buddy/mentor assigned by HR.",
            "Complete mandatory compliance training within 30 days.",
        ],
    },
    "work_from_home": {
        "policy": "Hybrid model — 3 days in office, 2 days work from home per week.",
        "wfh_days": "Wednesday and Friday are default WFH days.",
        "rules": [
            "Must be reachable on Slack and email during working hours.",
            "Video camera on for all meetings.",
            "Manager can request in-office presence for critical meetings.",
            "Fully remote work requires VP-level approval.",
        ],
    },
    "working_hours": {
        "standard_hours": "9:30 AM to 6:30 PM IST, Monday to Friday.",
        "flexible_timing": "Employees can start between 8:30 AM and 10:30 AM.",
        "overtime": "Not officially tracked; comp-off can be granted by managers for weekend work.",
        "breaks": "1 hour lunch break (1:00 PM–2:00 PM suggested).",
    },
    "dress_code": {
        "in_office": "Smart casual (no flip-flops, no shorts).",
        "client_meetings": "Business formal.",
        "friday": "Casual Friday — jeans and t-shirts allowed.",
        "wfh": "No dress code enforced.",
    },
}


def get_knowledge_base_text() -> str:
    """Flatten the knowledge base into a readable text block for LLM context."""
    lines: list[str] = []

    # Leave policy
    lines.append("## Leave Policy")
    for leave_type, info in HR_KNOWLEDGE_BASE["leave_policy"].items():
        name = leave_type.replace("_", " ").title()
        lines.append(f"\n### {name}")
        if isinstance(info, dict):
            if "total_days" in info:
                lines.append(f"- Total days per year: {info['total_days']}")
            lines.append(f"- Description: {info['description']}")
            for rule in info.get("rules", []):
                lines.append(f"  - {rule}")

    # Holidays
    lines.append("\n## Company Holidays 2026")
    for h in HR_KNOWLEDGE_BASE["holidays_2026"]:
        lines.append(f"- {h['date']}: {h['name']}")

    # Benefits
    lines.append("\n## Employee Benefits")
    for benefit, info in HR_KNOWLEDGE_BASE["benefits"].items():
        name = benefit.replace("_", " ").title()
        lines.append(f"\n### {name}")
        if isinstance(info, dict):
            for k, v in info.items():
                if isinstance(v, list):
                    lines.append(f"- {k.replace('_', ' ').title()}:")
                    for item in v:
                        lines.append(f"  - {item}")
                else:
                    lines.append(f"- {k.replace('_', ' ').title()}: {v}")
        else:
            lines.append(f"- {info}")

    # Onboarding
    lines.append("\n## Onboarding & Probation")
    onb = HR_KNOWLEDGE_BASE["onboarding_and_probation"]
    lines.append(f"- Probation Period: {onb['probation_period']}")
    lines.append(f"- Confirmation: {onb['confirmation']}")
    lines.append(f"- Notice Period (Probation): {onb['notice_period_during_probation']}")
    lines.append(f"- Notice Period (Confirmed): {onb['notice_period_after_confirmation']}")
    lines.append("- Onboarding Checklist:")
    for item in onb["onboarding_checklist"]:
        lines.append(f"  - {item}")

    # WFH
    lines.append("\n## Work From Home Policy")
    wfh = HR_KNOWLEDGE_BASE["work_from_home"]
    lines.append(f"- Policy: {wfh['policy']}")
    lines.append(f"- Default WFH Days: {wfh['wfh_days']}")
    for rule in wfh["rules"]:
        lines.append(f"  - {rule}")

    # Working hours
    lines.append("\n## Working Hours")
    wh = HR_KNOWLEDGE_BASE["working_hours"]
    for k, v in wh.items():
        lines.append(f"- {k.replace('_', ' ').title()}: {v}")

    # Dress code
    lines.append("\n## Dress Code")
    dc = HR_KNOWLEDGE_BASE["dress_code"]
    for k, v in dc.items():
        lines.append(f"- {k.replace('_', ' ').title()}: {v}")

    return "\n".join(lines)

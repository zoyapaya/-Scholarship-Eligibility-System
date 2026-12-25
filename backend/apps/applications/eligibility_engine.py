from datetime import date, datetime
from decimal import Decimal, InvalidOperation


# ---------- coercion helpers ----------

def _to_int(value):
    try:
        return int(value)
    except (TypeError, ValueError):
        return None


def _to_decimal(value):
    try:
        return Decimal(str(value))
    except (InvalidOperation, TypeError, ValueError):
        return None


def _to_date(value):
    if isinstance(value, datetime):
        return value.date()
    if isinstance(value, date):
        return value
    try:
        return datetime.fromisoformat(str(value)).date()
    except (TypeError, ValueError):
        return None


def _to_bool(value):
    if isinstance(value, bool):
        return value
    if isinstance(value, str):
        v = value.strip().lower()
        if v in ("true", "yes", "1", "y"):
            return True
        if v in ("false", "no", "0", "n"):
            return False
    if isinstance(value, (int, float)):
        return bool(value)
    return None


def _coerce(data_type, value):
    if value is None or value == "":
        return None
    if data_type == "INTEGER":
        return _to_int(value)
    if data_type == "DECIMAL":
        return _to_decimal(value)
    if data_type == "DATE":
        return _to_date(value)
    if data_type == "BOOLEAN":
        return _to_bool(value)
    return str(value)


def _compare(operator, actual, expected, data_type):
    if actual is None or expected is None:
        return False

    # Case-insensitive matching for text
    if data_type == "TEXT":
        actual = str(actual).strip().lower()
        expected = str(expected).strip().lower()

    if operator == "EQ":
        return actual == expected
    if operator == "NE":
        return actual != expected
    if operator == "GT":
        return actual > expected
    if operator == "GTE":
        return actual >= expected
    if operator == "LT":
        return actual < expected
    if operator == "LTE":
        return actual <= expected
    if operator == "CONTAINS":
        return str(expected) in str(actual)
    return False


# ---------- public API ----------

def evaluate_criterion(criterion, applicant_data):
    raw_actual = applicant_data.get(criterion.field_key)
    actual = _coerce(criterion.data_type, raw_actual)
    expected = _coerce(criterion.data_type, criterion.expected_value)

    if actual is None:
        passed = False
        reason = f"Missing or invalid value for '{criterion.label}'."
    else:
        passed = _compare(criterion.operator, actual, expected, criterion.data_type)
        reason = None if passed else f"'{criterion.label}' does not meet the requirement."

    return {
        "field_key": criterion.field_key,
        "label": criterion.label,
        "data_type": criterion.data_type,
        "operator": criterion.operator,
        "expected_value": criterion.expected_value,
        "actual_value": raw_actual,
        "is_mandatory": criterion.is_mandatory,
        "passed": passed,
        "reason": reason,
    }


def evaluate_application(application):
    """
    Returns a dict with:
      overall:  "ELIGIBLE" | "NOT_ELIGIBLE"
      results:  list of per-criterion results
      failed_mandatory_count: int
    """
    criteria = application.scholarship.eligibility_criteria.all()
    applicant_data = application.applicant_data or {}

    results = [evaluate_criterion(c, applicant_data) for c in criteria]
    failed_mandatory = [r for r in results if r["is_mandatory"] and not r["passed"]]

    overall = "ELIGIBLE" if not failed_mandatory else "NOT_ELIGIBLE"

    return {
        "overall": overall,
        "results": results,
        "failed_mandatory_count": len(failed_mandatory),
    }
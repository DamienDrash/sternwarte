"""Checks on answers of others. Whatever has another form than expected is an error and never becomes a figure."""


class UnexpectedAnswer(ValueError):
    pass


def _expect(value, kind: type, what: str):
    if not isinstance(value, kind) or (kind is int and isinstance(value, bool)):
        raise UnexpectedAnswer(f"expected {what}, got {type(value).__name__}")
    return value


def record(value) -> dict:
    return _expect(value, dict, "an object")


def records(value) -> list[dict]:
    return [record(v) for v in _expect(value, list, "a list")]


def text(value) -> str:
    return _expect(value, str, "a text")


def count(value) -> int:
    if _expect(value, int, "a number") < 0:
        raise UnexpectedAnswer("expected a count, got a negative number")
    return value

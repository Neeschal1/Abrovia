"""In-process API hit recorder for the admin analytics section.

Keeps a bounded ring of recent hits plus aggregate counters (per path, per
identity). Intentionally in-memory: zero schema/migration cost and no
per-request DB write on hot paths. Trades multi-worker merging for
simplicity — each worker reports its own view.
"""

from collections import Counter, deque
from threading import Lock
import time

MAX_RECENT = 2000

_lock = Lock()
_recent = deque(maxlen=MAX_RECENT)
_hits_by_path: Counter = Counter()
_hits_by_identity: Counter = Counter()
_started_at = time.time()

# Live presence: user_id -> {"ts": float, "path": str}. Refreshed on every
# authenticated API hit, so "live now" means "called the API within the
# window" with zero client changes.
_presence: dict = {}
PRESENCE_TTL_SECONDS = 5 * 60


def record_presence(user_id: str, path: str):
    with _lock:
        _presence[str(user_id)] = {"ts": time.time(), "path": path}


def presence_snapshot(window_seconds: int = 90):
    now = time.time()
    with _lock:
        live = {
            uid: info
            for uid, info in _presence.items()
            if now - info["ts"] <= window_seconds
        }
        # Prune stale entries so the map can't grow with one-time visitors.
        stale = [uid for uid, info in _presence.items() if now - info["ts"] > PRESENCE_TTL_SECONDS]
        for uid in stale:
            del _presence[uid]
    return live


def record_hit(method: str, path: str, status_code: int, identity: str, ip: str):
    entry = {
        "ts": time.time(),
        "method": method,
        "path": path,
        "status": status_code,
        "identity": identity,
        "ip": ip,
    }
    with _lock:
        _recent.append(entry)
        _hits_by_path[f"{method} {path}"] += 1
        _hits_by_identity[identity] += 1


def snapshot(top_n: int = 20, recent_n: int = 100):
    with _lock:
        by_path = _hits_by_path.most_common(top_n)
        by_identity = _hits_by_identity.most_common(top_n)
        recent = list(_recent)[-recent_n:][::-1]
        total = sum(_hits_by_path.values())
    return {
        "total": total,
        "since": _started_at,
        "by_url": [{"url": url, "hits": hits} for url, hits in by_path],
        "top_hitters": [{"who": who, "hits": hits} for who, hits in by_identity],
        "recent": recent,
    }

from dataclasses import dataclass, field
import time

@dataclass
class Heartbeat:
    last_video_id: str = ""
    last_seen_at: float = 0.0
    loop_count: int = 0
    def check(self, video_id: str, now: float | None = None, max_loop_seconds: int = 180) -> str:
        now = time.time() if now is None else now
        if video_id != self.last_video_id:
            self.last_video_id, self.last_seen_at, self.loop_count = video_id, now, 0
            return "new"
        self.loop_count += 1
        return "next" if now - self.last_seen_at >= max_loop_seconds else "watch"

def comment_style(topic: str, hook: str) -> str:
    return f"{hook}——这句是骨架。{topic}这事，越想越像生活里的小事。"

def proactive_gate(hour: int, unanswered: int, quiet_hours: int) -> bool:
    return 8 <= hour <= 23 and unanswered < 3 and quiet_hours >= 2

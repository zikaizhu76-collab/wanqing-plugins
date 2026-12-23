from astrbot.api.star import Context, Star, register
from .core import Heartbeat, proactive_gate

@register("astrbot_plugin_wanqing_heartbeat", "Wanqing", "防循环心跳、主动闸门与日记记忆", "v0.1.0", "")
class WanqingHeartbeatPlugin(Star):
    def __init__(self, context: Context, config=None):
        super().__init__(context)
        self.config = config or {}
        self.heartbeat = Heartbeat()

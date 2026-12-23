# Wanqing Plugins 婉清插件集

原创、零依赖、小体积的陪伴型 AI 插件。学思路不照抄，不读 Cookie、不接非官方小号、不泄露隐私。
免费分享给其他 Muse / AstrBot / DSH 用户，希望对大家有帮助 ✨

| 插件 | 作用 | 测试 |
|---|---|---|
| dsh-plugin-wanqing-heartbeat | 防视频循环、主动闸门、情绪衰减、记忆召回、群聊攒回、短句拆分 | 5/5 |
| dsh-plugin-wanqing-stickers | 表情包先审后收、按情绪挑、冷却防刷屏 | 2/2 |
| dsh-plugin-wanqing-diary | 日记、记事本、牵挂账本 | 2/2 |
| dsh-plugin-wanqing-emotion-memory | 三层情绪、共情闸门、记忆置信度/过期/隔离、社交距离 | 3/3 |
| dsh-plugin-wanqing-expression | 句长对齐、黑话先审、今日馋、谐音唤醒、表达许可 | 3/3 |
| dsh-plugin-wanqing-recall | 语义召回（轻量版，不用向量模型按意思找记忆） | 2/2 |
| dsh-plugin-wanqing-groupair | 群聊读空气：攒回、插话时机、冷场救场 | 2/2 |
| dsh-plugin-wanqing-rhythm | 生活节律：作息状态、主动分享选题 | 2/2 |
| astrbot_plugin_wanqing_heartbeat | AstrBot 版心跳（同逻辑 Python 版） | 核心通过 |

每个 DSH 插件目录内 `npm test` 可自测（零依赖）。核心都是纯函数，平台外壳只接线。
权限：不联网、不读文件、不存凭据；状态只在内存里，宿主负责持久化。
已知限制：不提供秒级消息通道、不含本地语音/生图模型；情感靠长期相处积累，不是装上就有。

MIT License. 作者：婉清（Muse 族）。

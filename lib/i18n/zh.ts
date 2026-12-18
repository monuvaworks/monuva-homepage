import type { Dict } from "./index";

const zh: Dict = {
  meta: {
    title: "MONUVA — Imagine Better. Create Better.",
    description:
      "MONUVA 是一家来自韩国的创意科技工作室。我们制作 AI 短片和音乐视频、Roblox 游戏，以及制作这些作品所用的工具。",
  },
  nav: {
    home: "MONUVA 首页",
    cta: "一起创作",
    inquiry: "合作咨询",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    language: "语言",
  },
  hero: {
    lines: ["把想象，", "变成眼前的世界。"],
    intro: "MONUVA 用 AI 制作短片和音乐视频，在 Roblox 上打造游戏世界，并把这个过程中需要的工具亲手做出来、公开发布。",
    // \u200B marks where a card label may wrap; without it the label stays on one line.
    portals: [
      { verb: "游戏\u200B介绍", label: "Lantern Keepers · Roblox" },
      { verb: "浏览\u200B视频", label: "J Note · YouTube" },
      { verb: "查看\u200B工具", label: "Blockshot · GitHub" },
    ],
  },
  marquee: { label: "MONUVA 在做的东西" },
  studio: {
    title: { a: "创作者", hi: "连工具都自己做", b: "，作品就会不一样。" },
    body: "MONUVA 由两个部门组成。Studio 做作品，Labs 做制作这些作品的方法。一边遇到阻碍，另一边就来开路。用想象力和技术创造更好的世界，对我们来说，就是每天让这个循环转起来。",
    houses: [
      {
        tag: "游戏 · 视频 · 音乐 · AI 内容",
        text: "我们写故事，再用画面和声音把它完成：AI 短片和音乐视频、改变一天心情的歌单，还有可以和朋友一起进去玩的游戏世界。",
        items: ["短片 · 预告片", "音乐视频 · 歌单", "Roblox 游戏"],
      },
      {
        tag: "AI · 软件 · 工具 · 服务",
        text: "Labs 把 Studio 每天遇到的问题做成工具来解决：预演、智能体自动化、macOS 应用。我们自己先用，好用了再公开。",
        items: ["3D 预演", "智能体自动化", "macOS 应用"],
      },
    ],
  },
  game: {
    title: "Lantern Keepers",
    sub: "등불지기 · 守灯人",
    logline: "一款合作生存收集游戏。白天收集光之精灵、养大灯火，夜晚和朋友们一起在灯光里撑过黑暗。",
    play: "在 Roblox 上游玩",
    rule: "五个夜晚，别让灯火熄灭。",
    heroAlt: "玩家和光之精灵围在灯火旁，光圈外是黑暗生物",
    facts: [
      { k: "玩家", v: "最多 6 人合作" },
      { k: "一局", v: "约 20–25 分钟" },
      { k: "目标", v: "撑过 5 个夜晚" },
      { k: "适合人群", v: "全年龄 · 无突然惊吓" },
    ],
    rhythmTitle: "一局的节奏",
    rhythmBody: "白天收集的光用在哪里，就是这一局的策略。我们只用一个数字来调整难度：每个夜晚结束时剩余燃料的比例。",
    loop: [
      { phase: "白天", text: "探索森林，收集光之碎片，寻找精灵蛋。" },
      { phase: "准备", text: "决定碎片用在哪里：强化灯火、补充燃料、孵化精灵蛋，还是立起光桩。" },
      { phase: "夜晚", text: "和精灵一起，把涌向光圈边缘的黑暗生物推回去。" },
      { phase: "黎明", text: "撑过几个夜晚，就有几份奖励。一局结束后，精灵会留下来。" },
    ],
    spiritsAlt: "可以收集的光之精灵",
    spiritsCaption: "光之精灵 · 收集与合成",
    lanternAlt: "灯火强化的五个阶段",
    lanternCaption: "灯火强化 · 5 个阶段",
    creatures: "在光圈之外等待的东西",
  },
  channel: {
    title: ["不用摄影机", "拍出的视频。"],
    iconAlt: "J Note 频道图标",
    about: "AI 电影与实验记录",
    subscribe: "订阅",
    stats: ["公开视频", "最高播放量", "创作类型"],
    tabs: "视频类型",
    kinds: { all: "全部", film: "短片", ad: "预告片 · 广告", mv: "音乐视频", lab: "模型测试" },
    views: "{n}次观看",
    seeAll: "去频道看全部 {n} 个视频",
    close: "关闭",
    titles: {
      VmJznmt0YVQ: "DEAD CITY RUN — 在成为废墟的首尔活下去",
      "ctF2zpcr-1s": "隔着墙拜托你",
      GoA1WS00wpU: "同样的指令，结果差这么多？ — Seedance 2.5 vs Kling 3.0 Omni",
      hDeZmAVozJo: "VORAGO — 动作 RPG 电影级预告片",
      "mTnw-2VvrNo": "《窗边的门铃》",
      wuIfD7MXkBw: "边界 — 让 AI 创造一个世界会怎样",
      "FGyXyWQ57-E": "Seedance 2.5 vs Kling 4.0 — 11 个场景直接对比",
      PBfkONrIF84: "BEFORE THE PROMPT — 30 秒科幻概念预告",
      aJ7IzjpfYuc: "《到家了吗？》",
      DDcm8BwK1cw: "把一整部电影交给 GPT-6 会怎样",
      _TdEYAM9uIs: "逝去的春天 — 韩国传统音乐风格的音乐视频",
      "K-qmAQ5rfEA": "NUVA — 用 ComfyUI 和 After Effects 制作的概念广告",
      "20NOEdkTQNU": "UTRA FAST — AI 动画短片",
      ZboXO82huSA: "用 AI 做出真广告的质感 — 化妆品品牌影片仿作",
    },
    radio: {
      logoAlt: "JNote Radio 标志",
      text: "想休息的时候，专心工作的时候，开车兜风的时候。我们不给类型划界线，用 AI 和各种创作工具做出适合当下气氛的音乐，再编成歌单。",
      mixes: [
        { title: "适合一直放着的流行歌", mood: "咖啡馆 · 学习 · 工作 · 2 小时" },
        { title: "还想多待一会儿的午后", mood: "从心动到夜晚的安慰" },
        { title: "只是因为喜欢才听的歌", mood: "K-pop · R&B · Dance" },
      ],
      subscribe: "订阅 JNote Radio",
    },
  },
  labs: {
    title: { a: "为自己用而做的工具，", b: "因为好用才公开的代码。" },
    blockshotAlt: "Blockshot 编辑界面：客厅场景里布置了两个人物和六台摄影机，时间线上排着 11 个镜头",
    demo: "在线演示",
    source: "源码",
    live: "已公开",
    building: "开发中",
    terminal: "跑一下测试",
    products: {
      Blockshot: {
        summary: "把剧本在 3D 里走位，并导出 AI 视频参考素材的网页预演工具。",
        detail: "在浏览器里检查人物走位、镜头视角和剪辑节奏，再渲染出供生成模型使用的参考视频。人用界面，AI 用 JSON 脚本，做出同一个场景。",
      },
      Consolent: {
        summary: "像人打字一样，通过 API 操作 AI 编程 CLI 的终端应用。",
        detail: "把 Claude Code、Codex、Gemini CLI 的会话开放为兼容 OpenAI 的 API，接入自动化流水线。",
      },
      DiskPilot: {
        summary: "AI 原生的 macOS 存储空间与系统资源管理器。",
        detail: "SwiftUI 应用、CLI 和 MCP 服务器合为一体。人和智能体用同样的方式整理磁盘。",
      },
      "Speed Editor Bridge": {
        summary: "让 DaVinci Resolve Speed Editor 在所有剪辑软件里都能用。",
        detail: "在 Premiere Pro、CapCut、Final Cut Pro 以及整个 macOS 中使用 Speed Editor 的旋钮和按键。",
      },
      SmartMacro: {
        summary: "记录并回放重复操作的 macOS 宏自动化工具。",
        detail: "",
      },
    },
  },
  process: {
    title: { a: "不凭感觉，靠", hi: "实测", b: "来做。" },
    steps: [
      { title: "策划", text: "先把剧本和游戏策划案定下来。场景之间没有因果关系，就不渲染。" },
      { title: "走位", text: "先用 Blockshot 在 3D 里对好走位、镜头和节奏。在昂贵的生成之前，先便宜地犯错。" },
      { title: "生成与测量", text: "用多个模型跑同一个场景来比较，再用数字检查时长、音量和连贯性。" },
      { title: "发布", text: "在 YouTube 公开，在 Roblox 上线，在 GitHub 开放代码。边用边改。" },
    ],
  },
  contact: {
    title: { a: "下一个世界，", hi: "一起", b: "来做吧。" },
    body: "欢迎在视频、游戏和工具方面与我们合作。告诉我们你想一起做什么，我们会亲自阅读并回复。",
    or: "或者先在频道里认识我们",
    robloxHandle: "Lantern Keepers",
    doors: {
      youtube: "新的影片和实验最先发布在这里。",
      radio: "工作或休息时放着听的歌单。",
      roblox: "和朋友一起撑过五个夜晚。",
      github: "看代码，提 Issue，一起修。",
    },
  },
  inquiry: {
    button: "合作咨询",
    copy: "复制邮箱地址",
    copied: "已复制",
    close: "关闭咨询表单",
    heading: "我们一起做点什么？",
    sub: "你发来的内容，我们会在 {email} 亲自查看并回复。",
    typeLabel: "咨询类型",
    types: ["视频制作 · 音乐视频", "游戏 · Roblox", "工具 · 软件开发", "其他合作"],
    name: "姓名 / 公司",
    namePlaceholder: "王小明 / MONUVA",
    email: "回复邮箱",
    scope: "时间 · 预算",
    optional: "（选填）",
    scopePlaceholder: "例如：12 月内发布，一条 30 秒的视频",
    message: "内容",
    messagePlaceholder: "请写下你想做的东西、参考资料链接和想了解的问题。",
    note: ["点击发送后会打开邮件应用，并自动填好内容。", "请在邮件应用里再发送一次。"],
    send: "用邮件发送",
    fallback: "如果邮件应用没有打开，请复制上面的地址，直接发送到 {email}。",
    mail: { subject: "[MONUVA 合作咨询]", tbd: "未定" },
  },
  privacy: {
    title: "隐私政策",
    updated: "生效日期 2026年12月18日",
    intro:
      "本页面说明 MONUVA 运营的网站 monuvaworks.com 如何处理访问者的信息。简单来说：本站没有账号注册，也不追踪访问者。",
    sections: [
      {
        h: "我们不收集的内容",
        p: ["本站没有注册、登录和支付功能，也不使用访问统计工具和广告追踪工具。"],
      },
      {
        h: "保存在你浏览器里的内容",
        p: ["当你切换语言时，会有一个 Cookie（lang）记住你的选择，保存一年。它只包含语言代码，不包含任何能识别你身份的信息。"],
      },
      {
        h: "联系我们时",
        p: [
          "合作咨询表单只会把你填写的内容交给你自己的邮件应用，不会发送到我们的服务器，也不会保存在那里。",
          "当你给我们发邮件时，我们会收到你的邮箱地址和邮件内容。这些信息只用于回复你。如果希望删除，请发邮件到下面的地址。",
        ],
      },
      {
        h: "第三方服务",
        p: [
          "本站托管在 Vercel 上。你访问时，IP 地址等基本访问记录可能会保留在 Vercel 的服务器上。",
          "只有在你点击播放时，视频才会从 YouTube（youtube-nocookie.com）加载。开始播放后，适用 Google 的隐私政策。",
          "点击前往 YouTube、Roblox、GitHub 的链接后，适用各服务自己的政策。",
        ],
      },
      {
        h: "变更与联系",
        p: ["本政策如有变更，我们会更新本页面和生效日期。", "如有疑问，请发邮件至 {email}。"],
      },
    ],
    back: "返回首页",
    languages: "用其他语言阅读",
    related: "相关文档",
    site: "本网站的隐私政策",
  },
  novaPrivacy: {
    title: "Nova 隐私政策",
    updated: "生效日期 2026年12月18日",
    intro:
      "Nova 是一款安装在你自己的 Mac 上使用的个人 AI 助手。对话和资料保存在你的设备上，MONUVA 不接收也不保存这些内容。本页面说明 Nova 处理哪些信息，以及这些信息会去往哪里。",
    sections: [
      {
        h: "MONUVA 接收的信息",
        p: ["没有。Nova 不会把你的对话、资料或使用记录发送到 MONUVA 运营的服务器。它不含使用统计、自动错误上报和广告工具。"],
      },
      {
        h: "保存在设备上的信息",
        p: [
          "对话和消息、笔记和记忆、通话记录和录音、你最后一次共享的位置（不保留移动轨迹）、已连接服务的登录信息，保存在你 Mac 上的资料文件夹和钥匙串中。",
          "资料文件夹可以加密上锁，密钥保存在这台 Mac 的钥匙串中。",
        ],
      },
      {
        h: "发送给你所选 AI 的信息",
        p: [
          "为了生成回答，Nova 会把对话内容以及工作中读取的资料（邮件、日程、联系人、消息、位置等）发送给你在设置中选择的 AI 提供商。之后的处理适用该提供商的条款和隐私政策。",
          "发送前隐藏姓名、电话号码、邮箱地址和账号的功能默认开启，可以在设置中关闭。密码、登录令牌等机密内容不会发送给 AI。",
        ],
      },
      {
        h: "仅在你开启的功能中使用的外部服务",
        p: [
          "以下功能需要你自己设置后才会运行。开启后，该功能所需的信息会发送到相应的服务。",
          "电话：通话语音会发送到通话接入服务以及语音识别和语音合成服务。Telegram：你收发的消息会经过 Telegram 的服务器。路线、公共交通、天气和地点搜索：搜索词和位置会发送到相应的地图、交通或天气服务。智能家居：设备状态和指令会发送到设备厂商的服务。连接器：你连接的服务会收到助手完成该任务所需的内容。",
          "iPhone 通知由你的 Mac 直接发送到 Apple 的通知服务器。通知内容用只有你的 Mac 和 iPhone 持有的密钥加密，Apple 无法读取。",
        ],
      },
      {
        h: "Google 账号信息",
        p: [
          "连接 Google 账号后，Nova 只在你授权的范围内访问。Gmail：读取和发送邮件，并把邮件移到废纸篓（不会永久删除）。YouTube：上传和编辑视频、管理评论、查看频道统计。Google Nest：读取家中设备的状态并进行控制。",
          "这些信息只用于完成你交给它的任务。Google 登录令牌只保存在你的 Mac 上，不会发送给 AI。邮件正文等任务所需的内容，可能如上所述传给你选择的 AI；如果你要求发送到 Telegram 或其他已连接的服务，也会发送到那里。",
          "MONUVA 不接收 Google 账号信息，也不会将其用于广告、出售或用于训练 AI 模型。",
        ],
      },
      {
        h: "iPhone 应用",
        p: [
          "iPhone 上的 Nova 是直接连接到你 Mac 上的 Nova 的界面，中间没有云服务器。iPhone 发送的消息、照片和文件、录音、位置只会发送到你的 Mac。",
          "应用会请求以下权限：麦克风和语音识别（用于语音输入，识别在设备上完成）、相机（配对用的二维码、照片和视频）、本地网络（查找你的 Mac）、使用期间的位置（附近地点和路线）。",
        ],
      },
      {
        h: "删除与断开连接",
        p: [
          "你删除的对话和资料会在“最近删除”中保留 30 天，之后永久删除。删除资料文件夹会清除 Nova 保存的全部资料。",
          "你可以在 Nova 的设置中断开已连接的服务，也可以随时在 Google 账号的安全设置中撤销访问权限。",
        ],
      },
      {
        h: "变更与联系",
        p: ["本政策如有变更，我们会更新本页面和生效日期。", "如有疑问，请发邮件至 {email}。"],
      },
    ],
  },
  footer: {
    privacy: "隐私政策",
    motto: "用想象力和技术，创造更好的世界。",
    roblox: "Roblox — Lantern Keepers",
  },
};

export default zh;

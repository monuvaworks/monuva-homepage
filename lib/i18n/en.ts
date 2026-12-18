import type { Dict } from "./index";

const en: Dict = {
  meta: {
    title: "MONUVA — Imagine Better. Create Better.",
    description:
      "MONUVA is a creative tech studio in Korea. We make AI short films and music videos, a Roblox game, and the tools we use to make them.",
  },
  nav: {
    home: "MONUVA home",
    cta: "Work with us",
    inquiry: "Start a collaboration",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
  },
  hero: {
    lines: ["Imagined worlds,", "made real."],
    intro:
      "MONUVA makes short films and music videos with AI, runs a game world on Roblox, and builds and releases the tools that work needs.",
    portals: [
      { verb: "The game", label: "Lantern Keepers · Roblox" },
      { verb: "The videos", label: "J Note · YouTube" },
      { verb: "The tools", label: "Blockshot · GitHub" },
    ],
  },
  marquee: { label: "What MONUVA makes" },
  studio: {
    title: { a: "When the makers build ", hi: "their own tools", b: ", the work changes." },
    body: "MONUVA works as two houses. Studio makes the work, and Labs makes the ways to make it. When one gets stuck, the other clears the path. For us, building a better world with imagination and technology means running that loop every day.",
    houses: [
      {
        tag: "Games · Video · Music · AI content",
        text: "We write the story and finish it in picture and sound: AI short films and music videos, playlists that change the mood of a day, and a game world to play in with friends.",
        items: ["Short films · Trailers", "Music videos · Playlists", "Roblox game"],
      },
      {
        tag: "AI · Software · Tools · Services",
        text: "Labs turns the problems Studio hits every day into tools: previz, agent automation, macOS apps. We use them first and release them once they hold up.",
        items: ["3D previz", "Agent automation", "macOS apps"],
      },
    ],
  },
  game: {
    title: "Lantern Keepers",
    sub: "등불지기",
    logline:
      "A co-op survival and collecting game. By day you gather light spirits to grow the lantern; by night you and your friends hold out against the dark inside its light.",
    play: "Play on Roblox",
    rule: "Keep the lantern lit for five nights.",
    heroAlt: "Players and light spirits gathered around the lantern, with dark creatures outside the light",
    facts: [
      { k: "Players", v: "Co-op, up to 6" },
      { k: "One run", v: "About 20–25 min" },
      { k: "Goal", v: "Survive 5 nights" },
      { k: "Audience", v: "All ages · No jump scares" },
    ],
    rhythmTitle: "The rhythm of a run",
    rhythmBody:
      "Where you spend the light you gathered by day is the strategy of the run. We tuned the difficulty around one number: the share of fuel left when each night ends.",
    loop: [
      { phase: "Day", text: "Explore the forest, collect light shards and look for spirit eggs." },
      { phase: "Prepare", text: "Choose where the shards go: a stronger lantern, fuel, hatching eggs or light stakes." },
      { phase: "Night", text: "Push back the dark creatures crowding the edge of the light, with your spirits beside you." },
      { phase: "Dawn", text: "Rewards for every night you held. Your spirits stay after the run ends." },
    ],
    spiritsAlt: "The light spirits you can collect",
    spiritsCaption: "Light spirits · Collect and fuse",
    lanternAlt: "The five stages of the lantern",
    lanternCaption: "Lantern upgrades · 5 stages",
    creatures: "What waits outside the light",
  },
  channel: {
    title: ["Videos shot", "without a camera."],
    iconAlt: "J Note channel icon",
    about: "AI films and experiment logs",
    subscribe: "Subscribe",
    stats: ["Videos", "Top views", "Genres"],
    tabs: "Video genres",
    kinds: { all: "All", film: "Short films", ad: "Trailers · Ads", mv: "Music videos", lab: "Model tests" },
    views: "{n} views",
    seeAll: "See all {n} videos on the channel",
    close: "Close",
    titles: {
      VmJznmt0YVQ: "DEAD CITY RUN — Survive the ruins of Seoul",
      "ctF2zpcr-1s": "A Favor Through the Wall",
      GoA1WS00wpU: "Same prompt, very different results — Seedance 2.5 vs Kling 3.0 Omni",
      hDeZmAVozJo: "VORAGO — Action RPG cinematic trailer",
      "mTnw-2VvrNo": "“The Doorbell by the Window”",
      wuIfD7MXkBw: "Boundary — I asked AI to build a world",
      "FGyXyWQ57-E": "Seedance 2.5 vs Kling 4.0 — 11 scenes compared side by side",
      PBfkONrIF84: "BEFORE THE PROMPT — A 30-second sci-fi concept teaser",
      aJ7IzjpfYuc: "“Did You Get Home Safe?”",
      DDcm8BwK1cw: "I handed GPT-6 an entire film",
      _TdEYAM9uIs: "A Spring Gone By — Music video with Korean traditional sound",
      "K-qmAQ5rfEA": "NUVA — A concept ad made with ComfyUI and After Effects",
      "20NOEdkTQNU": "UTRA FAST — AI animated short",
      ZboXO82huSA: "Like a real ad, with AI — Remaking a cosmetics brand film",
    },
    radio: {
      logoAlt: "JNote Radio logo",
      text: "For when you want to rest, focus on work or go for a drive. We don't draw lines between genres: we make music that fits the moment with AI and other creative tools, and put it together as playlists.",
      mixes: [
        { title: "Pop songs to just leave playing", mood: "Café · Study · Work · 2 hours" },
        { title: "An afternoon you want to stay in", mood: "From first flutters to late-night comfort" },
        { title: "Songs we play just because we like them", mood: "K-pop · R&B · Dance" },
      ],
      subscribe: "Subscribe to JNote Radio",
    },
  },
  labs: {
    title: { a: "Tools we built to use, ", b: "code we released because it held up." },
    blockshotAlt:
      "The Blockshot editor: a living-room set with two characters and six cameras, and eleven shots laid out on the timeline",
    demo: "Live demo",
    source: "Source",
    live: "Released",
    building: "In development",
    terminal: "run the tests",
    products: {
      Blockshot: {
        summary: "Web previz that blocks a script in 3D and renders reference footage for AI video.",
        detail:
          "Check character movement, lens angles and cut timing in the browser, then render reference video for generation models. People build a scene in the UI; AI builds the same scene with a JSON script.",
      },
      Consolent: {
        summary: "A terminal app that drives AI coding CLIs through an API, the way a person would type.",
        detail:
          "It opens Claude Code, Codex and Gemini CLI sessions as an OpenAI-compatible API, so they plug into automation pipelines.",
      },
      DiskPilot: {
        summary: "An AI-native storage and system resource manager for macOS.",
        detail: "A SwiftUI app, a CLI and an MCP server in one. People and agents clean up the disk the same way.",
      },
      "Speed Editor Bridge": {
        summary: "The DaVinci Resolve Speed Editor, in every editor.",
        detail: "Use the Speed Editor's jog dial and keys in Premiere Pro, CapCut, Final Cut Pro and across macOS.",
      },
      SmartMacro: {
        summary: "Macro automation for macOS that records repetitive work and plays it back.",
        detail: "",
      },
    },
  },
  process: {
    title: { a: "We build by ", hi: "measurement", b: ", not by feel." },
    steps: [
      {
        title: "Write",
        text: "We lock the script or game design first. If the scenes don't cause one another, we don't render.",
      },
      {
        title: "Block",
        text: "We set movement, lenses and timing in 3D with Blockshot first. Being wrong is cheap before generation gets expensive.",
      },
      {
        title: "Generate and measure",
        text: "We run several models on the same scene and compare them, then check length, loudness and continuity in numbers.",
      },
      {
        title: "Ship",
        text: "We publish on YouTube, release on Roblox and open the code on GitHub. We fix things as we use them.",
      },
    ],
  },
  contact: {
    title: { a: "Let's build the next world ", hi: "together", b: "." },
    body: "We welcome collaborations on video, games and tools. Tell us what you'd like to make together; we read every message and reply ourselves.",
    or: "Or meet us on our channels first",
    robloxHandle: "Lantern Keepers",
    doors: {
      youtube: "New films and experiments land here first.",
      radio: "Playlists to leave on while you work or rest.",
      roblox: "Hold out for five nights with your friends.",
      github: "Read the code, open an issue, fix it with us.",
    },
  },
  inquiry: {
    button: "Start a collaboration",
    copy: "Copy email address",
    copied: "Copied",
    close: "Close the inquiry form",
    heading: "What should we make together?",
    sub: "We read what you send at {email} and reply ourselves.",
    typeLabel: "Type of inquiry",
    types: ["Video · Music video", "Game · Roblox", "Tools · Software", "Other collaboration"],
    name: "Name / Company",
    namePlaceholder: "Jane Kim / MONUVA",
    email: "Reply-to email",
    scope: "Timeline · Budget",
    optional: "(optional)",
    scopePlaceholder: "e.g. release in December, one 30-second video",
    message: "Message",
    messagePlaceholder: "What you want to make, links to references, and any questions.",
    note: ["Send opens your mail app with the message filled in.", "Send it once more from the mail app."],
    send: "Send by email",
    fallback: "If your mail app didn't open, copy the address above and write to {email} directly.",
    mail: { subject: "[MONUVA collaboration]", tbd: "Not decided" },
  },
  privacy: {
    title: "Privacy Policy",
    updated: "Effective December 18, 2026",
    intro:
      "This page explains how monuvaworks.com, the website run by MONUVA, handles visitor information. In short: there are no accounts here, and we don't track visitors.",
    sections: [
      {
        h: "What we don't collect",
        p: ["This site has no sign-up, login or payments. It uses no analytics and no advertising trackers."],
      },
      {
        h: "What is stored in your browser",
        p: [
          "If you switch languages, one cookie (lang) remembers your choice for one year. It holds a language code only and nothing that identifies you.",
        ],
      },
      {
        h: "When you contact us",
        p: [
          "The collaboration form hands what you write to your own mail app. It is not sent to or stored on our servers.",
          "When you email us, we receive your address and what you wrote. We use it only to reply. If you want it deleted, write to the address below.",
        ],
      },
      {
        h: "Other services",
        p: [
          "This site is hosted on Vercel. Basic access records, such as your IP address, may be kept on Vercel's servers when you visit.",
          "Videos load from YouTube (youtube-nocookie.com) only when you press play. Once a video plays, Google's privacy policy applies.",
          "Links to YouTube, Roblox and GitHub take you to those services, and their own policies apply from there.",
        ],
      },
      {
        h: "Changes and contact",
        p: [
          "If this policy changes, we will update this page and its effective date.",
          "Questions can go to {email}.",
        ],
      },
    ],
    back: "Home",
    languages: "Read in another language",
    related: "Related",
    site: "Privacy policy for this website",
  },
  novaPrivacy: {
    title: "Nova Privacy Policy",
    updated: "Effective December 18, 2026",
    intro:
      "Nova is a personal AI assistant you install on your own Mac. Your conversations and data are stored on your devices, and MONUVA neither receives nor keeps them. This page explains what information Nova handles and where it goes.",
    sections: [
      {
        h: "What MONUVA receives",
        p: [
          "Nothing. Nova does not send your conversations, data or usage records to any server run by MONUVA. It contains no usage analytics, no automatic crash reporting and no advertising tools.",
        ],
      },
      {
        h: "What is stored on your device",
        p: [
          "Conversations and messages, notes and memory, call records and recordings, the last location you shared (no movement history is kept), and sign-in details for the services you connect are stored in Nova's data folder and the Keychain on your Mac.",
          "The data folder can be encrypted and locked, with the key kept in that Mac's Keychain.",
        ],
      },
      {
        h: "What goes to the AI you choose",
        p: [
          "To produce answers, Nova sends your conversation and the material it reads while working (mail, calendar, contacts, messages, location and so on) to the AI provider you pick in settings. From there, that provider's terms and privacy policy apply.",
          "A feature that masks names, phone numbers, email addresses and account numbers before sending is on by default and can be turned off in settings. Secrets such as passwords and sign-in tokens are not sent to the AI.",
        ],
      },
      {
        h: "Other services, only for features you turn on",
        p: [
          "The features below work only after you set them up. Once on, the information each one needs goes to that service.",
          "Phone calls: call audio goes to the call-connection service and to speech recognition and speech synthesis services. Telegram: the messages you exchange pass through Telegram's servers. Directions, transit, weather and place search: your query and location go to the relevant map, transit or weather service. Smart home: device status and commands go to the device maker's service. Connectors: the services you connect receive what the assistant needs to do the job you asked for.",
          "iPhone notifications are sent from your Mac straight to Apple's notification servers. Their content is encrypted with a key that only your Mac and iPhone hold, so Apple cannot read it.",
        ],
      },
      {
        h: "Google account data",
        p: [
          "If you connect a Google account, Nova accesses only what you authorize. Gmail: reads and sends mail and moves it to the trash (it never deletes permanently). YouTube: uploads and edits videos, manages comments and reads channel statistics. Google Nest: reads the status of your home devices and controls them.",
          "This data is used only to do the tasks you ask for. Google sign-in tokens are stored only on your Mac and are not sent to the AI. Content needed for a task, such as the text of an email, may be passed to the AI you chose as described above, and to Telegram or another connected service if you ask Nova to send it there.",
          "MONUVA does not receive Google account data, and does not use it for advertising, sell it, or use it to train AI models.",
        ],
      },
      {
        h: "The iPhone app",
        p: [
          "Nova on iPhone is a screen that connects directly to Nova on your Mac. There is no cloud server in between. The messages, photos and files, recordings and location your iPhone sends go only to your Mac.",
          "The app asks for these permissions: microphone and speech recognition (for dictation, recognized on the device), camera (the pairing QR code, photos and video), local network (to find your Mac), and location while in use (nearby places and directions).",
        ],
      },
      {
        h: "Deleting and disconnecting",
        p: [
          "Conversations and data you delete stay in Recently Deleted for 30 days and are then removed permanently. Deleting the data folder removes everything Nova has stored.",
          "You can disconnect a service in Nova's settings. You can also revoke Google access at any time in your Google account's security settings.",
        ],
      },
      {
        h: "Changes and contact",
        p: [
          "If this policy changes, we will update this page and its effective date.",
          "Questions can go to {email}.",
        ],
      },
    ],
  },
  footer: {
    privacy: "Privacy Policy",
    motto: "Building a better world with imagination and technology.",
    roblox: "Roblox — Lantern Keepers",
  },
};

export default en;

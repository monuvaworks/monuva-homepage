// Korean is the source language. The other dictionaries must match this shape (see Dict in ./index.ts).

const ko = {
  meta: {
    title: "MONUVA — Imagine Better. Create Better.",
    description:
      "상상력과 기술로 더 나은 세상을 만든다. MONUVA는 AI 단편영화와 뮤직비디오, Roblox 게임, 그리고 그것을 만드는 도구까지 직접 만드는 크리에이티브 테크 스튜디오입니다.",
  },
  nav: {
    home: "MONUVA 홈",
    cta: "함께 만들기",
    inquiry: "협업 문의하기",
    openMenu: "메뉴 열기",
    closeMenu: "메뉴 닫기",
    language: "언어",
  },
  hero: {
    lines: ["상상을", "눈앞의 세계로."],
    intro:
      "MONUVA는 AI로 단편영화와 뮤직비디오를 만들고, Roblox에 게임 세계를 열고, 그 과정에 필요한 도구를 직접 만들어 공개합니다.",
    portals: [
      { verb: "게임 소개", label: "등불지기 · Roblox" },
      { verb: "영상 둘러보기", label: "J Note · YouTube" },
      { verb: "도구 살펴보기", label: "Blockshot · GitHub" },
    ],
  },
  marquee: { label: "MONUVA가 만드는 것들" },
  studio: {
    title: { a: "만드는 사람이 ", hi: "도구까지", b: " 만들면, 결과물이 달라집니다." },
    body: "MONUVA는 두 개의 집으로 일합니다. Studio가 작품을 만들고, Labs가 그 작품을 만드는 방법을 만듭니다. 한쪽에서 막히면 다른 쪽이 길을 냅니다. 상상력과 기술로 더 나은 세상을 만든다는 말은, 우리에게는 이 순환을 매일 돌리는 일입니다.",
    houses: [
      {
        tag: "게임 · 영상 · 음악 · AI 콘텐츠",
        text: "이야기를 쓰고, 화면과 소리로 완성합니다. AI 단편영화와 뮤직비디오, 하루의 분위기를 바꾸는 플레이리스트, 그리고 친구와 함께 들어가 노는 게임 세계까지.",
        items: ["단편영화 · 트레일러", "뮤직비디오 · 플레이리스트", "Roblox 게임"],
      },
      {
        tag: "AI · 소프트웨어 · 도구 · 서비스",
        text: "Studio가 매일 부딪히는 문제를 도구로 풉니다. 프리비즈, 에이전트 자동화, macOS 앱. 우리가 먼저 쓰고, 쓸 만해지면 공개합니다.",
        items: ["3D 프리비즈", "에이전트 자동화", "macOS 앱"],
      },
    ],
  },
  game: {
    title: "등불지기",
    sub: "Lantern Keepers",
    logline: "낮에는 빛 정령을 모아 등불을 키우고, 밤에는 친구들과 등불 빛 안에서 어둠을 버티는 협동 생존 수집 게임.",
    play: "Roblox에서 플레이",
    rule: "등불을 5번의 밤 동안 꺼뜨리지 마라.",
    heroAlt: "등불 주위에 모인 플레이어들과 빛 정령, 바깥의 어둠 생물",
    facts: [
      { k: "플레이어", v: "최대 6명 협동" },
      { k: "한 판", v: "약 20–25분" },
      { k: "목표", v: "5번의 밤 생존" },
      { k: "대상", v: "전 연령 · 점프스케어 없음" },
    ],
    rhythmTitle: "한 판의 리듬",
    rhythmBody: "낮에 모은 빛을 어디에 쓸지가 그 판의 전략입니다. 밤이 끝날 때 남은 연료 비율 하나로 난이도를 맞췄습니다.",
    loop: [
      { phase: "낮", text: "숲을 탐험하며 빛 조각을 모으고 정령 알을 찾는다." },
      { phase: "준비", text: "조각을 등불 강화, 연료, 알 부화, 빛 말뚝 중 어디에 쓸지 고른다." },
      { phase: "밤", text: "빛 경계로 몰려드는 어둠 생물을 정령과 함께 밀어낸다." },
      { phase: "새벽", text: "버틴 밤만큼 보상. 정령은 판이 끝나도 남는다." },
    ],
    spiritsAlt: "수집할 수 있는 빛 정령들",
    spiritsCaption: "빛 정령 · 수집과 합성",
    lanternAlt: "등불 강화 5단계",
    lanternCaption: "등불 강화 · 5단계",
    creatures: "빛 바깥에서 기다리는 것들",
  },
  channel: {
    title: ["카메라 없이", "찍은 영상들."],
    iconAlt: "J Note 채널 아이콘",
    about: "AI 영화와 실험 기록",
    subscribe: "구독하기",
    stats: ["공개 영상", "최고 조회수", "제작 장르"],
    tabs: "영상 장르",
    kinds: { all: "전체", film: "단편영화", ad: "트레일러·광고", mv: "뮤직비디오", lab: "모델 실험" },
    views: "{n}회",
    seeAll: "채널에서 {n}편 전부 보기",
    close: "닫기",
    titles: {
      VmJznmt0YVQ: "DEAD CITY RUN — 폐허가 된 서울에서 살아남아라",
      "ctF2zpcr-1s": "벽 너머로 부탁해",
      GoA1WS00wpU: "똑같이 시켰는데 이렇게 다르다고? — Seedance 2.5 vs Kling 3.0 Omni",
      hDeZmAVozJo: "VORAGO — 액션 RPG 시네마틱 트레일러",
      "mTnw-2VvrNo": "『창가의 초인종』",
      wuIfD7MXkBw: "경계 — AI에게 세상을 만들어 달라고 했더니",
      "FGyXyWQ57-E": "Seedance 2.5 vs Kling 4.0 — 11개 장면 직접 비교",
      PBfkONrIF84: "BEFORE THE PROMPT — 30초 SF 콘셉트 예고편",
      aJ7IzjpfYuc: "『잘 들어갔어?』",
      DDcm8BwK1cw: "GPT-6한테 영화 한 편을 통째로 맡겼더니",
      _TdEYAM9uIs: "지나간 봄 — 국악 감성 뮤직비디오",
      "K-qmAQ5rfEA": "NUVA — ComfyUI와 After Effects로 만든 콘셉트 광고",
      "20NOEdkTQNU": "UTRA FAST — AI 애니메이션 단편",
      ZboXO82huSA: "AI로 진짜 광고처럼 — 화장품 브랜드 영상 모작",
    } as Record<string, string>,
    radio: {
      logoAlt: "JNote Radio 로고",
      text: "쉬고 싶을 때, 집중해서 작업할 때, 드라이브할 때. 장르에 선을 긋지 않고 그 순간의 분위기에 맞는 음악을 AI와 여러 창작 도구로 만들어 플레이리스트로 엮습니다.",
      mixes: [
        { title: "그냥 틀어 두기 좋은 팝송", mood: "카페 · 공부 · 작업 · 2시간" },
        { title: "조금 더 머물고 싶은 오후", mood: "설렘부터 밤의 위로까지" },
        { title: "그냥, 좋아서 듣는 노래", mood: "K-pop · R&B · Dance" },
      ],
      subscribe: "JNote Radio 구독하기",
    },
  },
  labs: {
    title: { a: "쓰려고 만든 도구, ", b: "쓸 만해서 공개한 코드." },
    blockshotAlt: "Blockshot 편집 화면 — 거실 세트에 인물 두 명과 카메라 여섯 대를 배치하고 11개 샷을 타임라인에 나눈 장면",
    demo: "라이브 데모",
    source: "소스",
    live: "공개",
    building: "개발 중",
    terminal: "테스트 돌려줘",
    products: {
      Blockshot: {
        summary: "대본을 3D로 블로킹하고, AI 영상의 레퍼런스를 뽑는 웹 프리비즈.",
        detail: "인물 동선 · 렌즈 화각 · 컷 타이밍을 브라우저에서 검토하고 생성 모델용 참조 영상을 렌더링합니다. 사람은 UI로, AI는 JSON 스크립트로 같은 장면을 만듭니다.",
      },
      Consolent: {
        summary: "AI 코딩 CLI를 사람이 타이핑하듯 API로 조작하는 터미널 앱.",
        detail: "Claude Code, Codex, Gemini CLI 세션을 OpenAI 호환 API로 열어 자동화 파이프라인에 연결합니다.",
      },
      DiskPilot: {
        summary: "AI 네이티브 macOS 저장공간 · 시스템 리소스 매니저.",
        detail: "SwiftUI 앱, CLI, MCP 서버를 한 몸으로. 사람도 에이전트도 같은 방식으로 디스크를 정리합니다.",
      },
      "Speed Editor Bridge": {
        summary: "DaVinci Resolve Speed Editor를 모든 편집기에서.",
        detail: "Premiere Pro, CapCut, Final Cut Pro와 macOS 전체에서 Speed Editor 조그 다이얼과 키를 씁니다.",
      },
      SmartMacro: {
        summary: "반복 작업을 기록하고 되돌려 주는 macOS 매크로 자동화.",
        detail: "",
      },
    } as Record<string, { summary: string; detail: string }>,
  },
  process: {
    title: { a: "감이 아니라 ", hi: "실측", b: "으로 만듭니다." },
    steps: [
      { title: "기획", text: "대본과 게임 기획서를 먼저 확정합니다. 장면이 서로의 원인이 되지 않으면 렌더하지 않습니다." },
      { title: "블로킹", text: "Blockshot으로 동선과 렌즈, 타이밍을 3D에서 먼저 맞춥니다. 비싼 생성 전에 싸게 틀립니다." },
      { title: "생성과 측정", text: "여러 모델을 같은 장면으로 돌려 비교하고, 길이·음량·연속성을 숫자로 검수합니다." },
      { title: "출시", text: "YouTube에 공개하고, Roblox에 배포하고, GitHub에 코드를 엽니다. 쓰면서 고칩니다." },
    ],
  },
  contact: {
    title: { a: "다음 세계는 ", hi: "같이", b: " 만들어요." },
    body: "영상·게임·도구 협업을 환영합니다. 함께 만들고 싶은 것을 알려 주시면 직접 읽고 답장드립니다.",
    or: "또는 채널에서 먼저 만나 보기",
    robloxHandle: "등불지기",
    doors: {
      youtube: "새 영화와 실험이 가장 먼저 올라옵니다.",
      radio: "작업할 때, 쉴 때 틀어 두는 플레이리스트.",
      roblox: "친구들과 다섯 번의 밤을 버텨 보세요.",
      github: "코드를 보고, 이슈를 열고, 같이 고쳐요.",
    },
  },
  inquiry: {
    button: "협업 문의하기",
    copy: "메일 주소 복사",
    copied: "복사했습니다",
    close: "문의 양식 닫기",
    heading: "어떤 걸 같이 만들까요?",
    sub: "보내 주신 내용은 {email}에서 직접 확인하고 답장드립니다.",
    typeLabel: "문의 유형",
    types: ["영상 제작 · 뮤직비디오", "게임 · Roblox", "도구 · 소프트웨어 개발", "기타 협업"],
    name: "이름 / 회사",
    namePlaceholder: "홍길동 / MONUVA",
    email: "회신 받을 메일",
    scope: "일정 · 예산",
    optional: "(선택)",
    scopePlaceholder: "예: 12월 중 공개, 30초 영상 1편",
    message: "내용",
    messagePlaceholder: "만들고 싶은 것, 참고 자료 링크, 궁금한 점을 적어 주세요.",
    note: ["보내기를 누르면 메일 앱이 열리고 내용이 채워집니다.", "메일 앱에서 한 번 더 전송해 주세요."],
    send: "메일로 보내기",
    fallback: "메일 앱이 열리지 않았다면 위 주소를 복사해 {email}로 직접 보내 주세요.",
    mail: { subject: "[MONUVA 협업 문의]", tbd: "미정" },
  },
  privacy: {
    title: "개인정보처리방침",
    updated: "시행일 2026년 12월 18일",
    intro:
      "이 문서는 MONUVA가 운영하는 웹사이트 monuvaworks.com이 방문자의 정보를 어떻게 다루는지 설명합니다. 요약하면, 이 사이트에는 회원가입이 없고 방문자를 추적하지 않습니다.",
    // {email} becomes a link to the contact address.
    sections: [
      {
        h: "수집하지 않는 것",
        p: ["이 사이트에는 회원가입, 로그인, 결제가 없습니다. 방문 분석 도구와 광고 추적 도구도 쓰지 않습니다."],
      },
      {
        h: "브라우저에 저장되는 것",
        p: [
          "언어를 직접 바꾸면, 선택한 언어를 기억하는 쿠키(lang) 하나가 1년 동안 저장됩니다. 이 쿠키에는 언어 코드만 들어 있고, 누구인지 알아볼 수 있는 정보는 없습니다.",
        ],
      },
      {
        h: "문의할 때",
        p: [
          "협업 문의 양식은 적으신 내용을 여러분의 메일 앱으로 넘길 뿐, 저희 서버로 보내거나 저장하지 않습니다.",
          "메일을 보내시면 저희는 메일 주소와 적어 주신 내용을 받습니다. 이 정보는 문의에 답하는 데만 씁니다. 삭제를 원하시면 아래 주소로 알려 주세요.",
        ],
      },
      {
        h: "외부 서비스",
        p: [
          "이 사이트는 Vercel에서 호스팅됩니다. 접속할 때 IP 주소 같은 기본 접속 기록이 Vercel 서버에 남을 수 있습니다.",
          "영상은 재생 버튼을 누를 때에만 YouTube(youtube-nocookie.com)에서 불러옵니다. 재생하면 Google의 개인정보처리방침이 적용됩니다.",
          "YouTube, Roblox, GitHub로 가는 링크를 누르면 그 뒤로는 각 서비스의 방침이 적용됩니다.",
        ],
      },
      {
        h: "변경과 문의",
        p: [
          "이 방침이 바뀌면 이 페이지를 고치고 시행일을 새로 적습니다.",
          "궁금한 점은 {email} 로 보내 주세요.",
        ],
      },
    ],
    back: "홈으로",
    languages: "다른 언어로 보기",
    related: "관련 문서",
    site: "이 웹사이트의 개인정보처리방침",
  },
  novaPrivacy: {
    title: "Nova 개인정보처리방침",
    updated: "시행일 2026년 12월 18일",
    intro:
      "Nova는 여러분의 Mac에 설치해 쓰는 개인 AI 비서입니다. 대화와 자료는 여러분의 기기에 저장되고, MONUVA는 그 내용을 받지도 보관하지도 않습니다. 이 문서는 Nova가 어떤 정보를 다루고, 그 정보가 어디로 가는지 설명합니다.",
    sections: [
      {
        h: "MONUVA가 받는 정보",
        p: [
          "없습니다. Nova는 MONUVA가 운영하는 서버로 대화, 자료, 사용 기록을 보내지 않습니다. 사용 분석, 오류 자동 보고, 광고 도구도 들어 있지 않습니다.",
        ],
      },
      {
        h: "기기에 저장되는 정보",
        p: [
          "대화와 메시지, 노트와 기억, 통화 기록과 녹음, 마지막으로 공유한 위치(이동 이력은 남기지 않습니다), 연결한 서비스의 로그인 정보가 여러분의 Mac에 있는 자료 폴더와 키체인에 저장됩니다.",
          "자료 폴더는 암호화해 잠글 수 있고, 열쇠는 그 Mac의 키체인에 보관됩니다.",
        ],
      },
      {
        h: "여러분이 고른 AI로 가는 정보",
        p: [
          "Nova는 답을 만들기 위해, 대화 내용과 일을 하며 읽은 자료(메일, 일정, 연락처, 메시지, 위치 등)를 여러분이 설정에서 고른 AI 제공자에게 보냅니다. 그 뒤의 처리에는 해당 제공자의 약관과 개인정보처리방침이 적용됩니다.",
          "보내기 전에 이름, 전화번호, 이메일, 계좌번호를 가리는 기능이 기본으로 켜져 있으며, 설정에서 끌 수 있습니다. 비밀번호와 로그인 토큰 같은 비밀값은 AI에 보내지 않습니다.",
        ],
      },
      {
        h: "켠 기능에서만 쓰는 외부 서비스",
        p: [
          "아래 기능은 여러분이 직접 설정해야 동작하며, 켜면 그 기능에 필요한 정보가 해당 서비스로 갑니다.",
          "전화: 통화 음성이 통화 연결 서비스와 음성 인식·음성 합성 서비스로 갑니다. 텔레그램: 주고받는 메시지가 텔레그램 서버를 거칩니다. 길찾기·대중교통·날씨·장소 검색: 검색어와 위치가 해당 지도·교통·날씨 서비스로 갑니다. 스마트홈: 기기 상태와 명령이 기기 제조사의 서비스로 갑니다. 커넥터: 여러분이 연결한 서비스에, 비서가 그 일을 하는 데 필요한 내용이 갑니다.",
          "아이폰 알림은 Mac에서 Apple의 알림 서버로 바로 보냅니다. 알림 내용은 여러분의 Mac과 아이폰만 가진 열쇠로 암호화되어 Apple은 내용을 볼 수 없습니다.",
        ],
      },
      {
        h: "Google 계정 정보",
        p: [
          "Google 계정을 연결하면 Nova는 여러분이 허락한 범위에서만 접근합니다. Gmail: 메일을 읽고, 보내고, 휴지통으로 옮깁니다(영구 삭제는 하지 않습니다). YouTube: 영상 업로드와 수정, 댓글 관리, 채널 통계 조회를 합니다. Google Nest: 집 안 기기의 상태를 읽고 제어합니다.",
          "이 정보는 여러분이 맡긴 일을 하는 데만 쓰입니다. Google 로그인 토큰은 여러분의 Mac에만 저장되고 AI에 보내지 않습니다. 메일 본문처럼 일에 필요한 내용은 위에서 설명한 대로 여러분이 고른 AI에 전달될 수 있고, 텔레그램이나 연결한 다른 서비스로 보내 달라고 하면 그곳으로도 갑니다.",
          "MONUVA는 Google 계정 정보를 받지 않으며, 광고에 쓰거나 팔거나 AI 학습에 쓰지 않습니다.",
        ],
      },
      {
        h: "아이폰 앱",
        p: [
          "아이폰의 Nova는 여러분의 Mac에 있는 Nova에 직접 연결되는 화면입니다. 중간에 클라우드 서버가 없습니다. 아이폰이 보내는 메시지, 사진과 파일, 녹음, 위치는 여러분의 Mac으로만 갑니다.",
          "앱은 다음 권한을 요청합니다. 마이크와 음성 인식(말로 입력할 때, 인식은 기기 안에서 합니다), 카메라(연결용 QR 코드와 사진·영상), 로컬 네트워크(Mac 찾기), 사용 중 위치(주변 장소와 길찾기).",
        ],
      },
      {
        h: "삭제와 연결 끊기",
        p: [
          "지운 대화와 자료는 최근 삭제함에 30일 동안 있다가 영구 삭제됩니다. 자료 폴더를 지우면 Nova가 저장한 자료가 모두 사라집니다.",
          "연결한 서비스는 Nova의 설정에서 끊을 수 있습니다. Google 접근 권한은 Google 계정의 보안 설정에서도 언제든 철회할 수 있습니다.",
        ],
      },
      {
        h: "변경과 문의",
        p: [
          "이 방침이 바뀌면 이 페이지를 고치고 시행일을 새로 적습니다.",
          "궁금한 점은 {email} 로 보내 주세요.",
        ],
      },
    ],
  },
  footer: {
    privacy: "개인정보처리방침",
    motto: "상상력과 기술로 더 나은 세상을 만든다.",
    roblox: "Roblox — 등불지기",
  },
};

export default ko;

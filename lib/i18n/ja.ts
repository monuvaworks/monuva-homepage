import type { Dict } from "./index";

const ja: Dict = {
  meta: {
    title: "MONUVA — Imagine Better. Create Better.",
    description:
      "MONUVAは韓国のクリエイティブテックスタジオです。AI短編映画とミュージックビデオ、Robloxのゲーム、そしてそれらを作るためのツールまで自分たちで作っています。",
  },
  nav: {
    home: "MONUVA ホーム",
    cta: "一緒に作る",
    inquiry: "コラボのご相談",
    openMenu: "メニューを開く",
    closeMenu: "メニューを閉じる",
    language: "言語",
  },
  hero: {
    lines: ["想像を、", "目の前の世界へ。"],
    intro:
      "MONUVAはAIで短編映画とミュージックビデオを作り、Robloxにゲームの世界を開き、その過程で必要になるツールを自分たちで作って公開しています。",
    // \u200B marks where a card label may wrap; without it the label stays on one line.
    portals: [
      { verb: "ゲーム\u200B紹介", label: "Lantern Keepers · Roblox" },
      { verb: "映像を\u200B見る", label: "J Note · YouTube" },
      { verb: "ツールを\u200B見る", label: "Blockshot · GitHub" },
    ],
  },
  marquee: { label: "MONUVAが作っているもの" },
  studio: {
    title: { a: "作り手が", hi: "ツールまで", b: "作ると、作品が変わります。" },
    body: "MONUVAは二つの家で動いています。Studioが作品を作り、Labsがその作品の作り方を作ります。片方が行き詰まると、もう片方が道を開きます。想像力と技術でより良い世界を作るという言葉は、私たちにとってこの循環を毎日回すことです。",
    houses: [
      {
        tag: "ゲーム · 映像 · 音楽 · AIコンテンツ",
        text: "物語を書き、映像と音で仕上げます。AI短編映画とミュージックビデオ、一日の気分を変えるプレイリスト、そして友だちと一緒に入って遊ぶゲームの世界まで。",
        items: ["短編映画 · トレーラー", "ミュージックビデオ · プレイリスト", "Robloxゲーム"],
      },
      {
        tag: "AI · ソフトウェア · ツール · サービス",
        text: "Studioが毎日ぶつかる問題をツールで解きます。プリビズ、エージェント自動化、macOSアプリ。まず自分たちで使い、使えるものになったら公開します。",
        items: ["3Dプリビズ", "エージェント自動化", "macOSアプリ"],
      },
    ],
  },
  game: {
    title: "Lantern Keepers",
    sub: "등불지기 · 灯火の番人",
    logline:
      "昼は光の精霊を集めて灯火を育て、夜は友だちと灯火の光の中で闇を耐え抜く、協力サバイバル収集ゲーム。",
    play: "Robloxでプレイ",
    rule: "五つの夜のあいだ、灯火を消すな。",
    heroAlt: "灯火のまわりに集まるプレイヤーと光の精霊、光の外にいる闇の生き物",
    facts: [
      { k: "プレイヤー", v: "最大6人で協力" },
      { k: "1プレイ", v: "約20〜25分" },
      { k: "目標", v: "五つの夜を生き延びる" },
      { k: "対象", v: "全年齢 · びっくり演出なし" },
    ],
    rhythmTitle: "1プレイのリズム",
    rhythmBody:
      "昼に集めた光をどこに使うかが、そのプレイの戦略です。難易度は、夜が終わったときに残っている燃料の割合ひとつで調整しました。",
    loop: [
      { phase: "昼", text: "森を探索して光のかけらを集め、精霊の卵を探す。" },
      { phase: "準備", text: "かけらを灯火の強化、燃料、卵のふ化、光の杭のどれに使うかを選ぶ。" },
      { phase: "夜", text: "光の境界に押し寄せる闇の生き物を、精霊と一緒に押し返す。" },
      { phase: "夜明け", text: "耐えた夜の数だけ報酬。精霊はプレイが終わっても残る。" },
    ],
    spiritsAlt: "集められる光の精霊たち",
    spiritsCaption: "光の精霊 · 収集と合成",
    lanternAlt: "灯火の強化 5段階",
    lanternCaption: "灯火の強化 · 5段階",
    creatures: "光の外で待っているものたち",
  },
  channel: {
    title: ["カメラなしで", "撮った映像たち。"],
    iconAlt: "J Note チャンネルアイコン",
    about: "AI映画と実験の記録",
    subscribe: "登録する",
    stats: ["公開動画", "最高再生数", "制作ジャンル"],
    tabs: "動画のジャンル",
    kinds: { all: "すべて", film: "短編映画", ad: "トレーラー · 広告", mv: "ミュージックビデオ", lab: "モデル検証" },
    views: "{n}回視聴",
    seeAll: "チャンネルで全{n}本を見る",
    close: "閉じる",
    titles: {
      VmJznmt0YVQ: "DEAD CITY RUN — 廃墟になったソウルで生き延びろ",
      "ctF2zpcr-1s": "壁の向こうにお願い",
      GoA1WS00wpU: "同じ指示なのにこんなに違う？ — Seedance 2.5 vs Kling 3.0 Omni",
      hDeZmAVozJo: "VORAGO — アクションRPG シネマティックトレーラー",
      "mTnw-2VvrNo": "『窓辺のチャイム』",
      wuIfD7MXkBw: "境界 — AIに世界を作ってと頼んでみたら",
      "FGyXyWQ57-E": "Seedance 2.5 vs Kling 4.0 — 11シーンを直接比較",
      PBfkONrIF84: "BEFORE THE PROMPT — 30秒のSFコンセプト予告編",
      aJ7IzjpfYuc: "『ちゃんと帰れた？』",
      DDcm8BwK1cw: "GPT-6に映画を一本まるごと任せてみたら",
      _TdEYAM9uIs: "過ぎ去った春 — 韓国伝統音楽の感性で作ったミュージックビデオ",
      "K-qmAQ5rfEA": "NUVA — ComfyUIとAfter Effectsで作ったコンセプト広告",
      "20NOEdkTQNU": "UTRA FAST — AIアニメーション短編",
      ZboXO82huSA: "AIで本物の広告のように — 化粧品ブランド映像の再現",
    },
    radio: {
      logoAlt: "JNote Radio ロゴ",
      text: "休みたいとき、集中して作業するとき、ドライブするとき。ジャンルに線を引かず、その瞬間の空気に合う音楽をAIとさまざまな制作ツールで作り、プレイリストにまとめています。",
      mixes: [
        { title: "ただ流しておきたいポップソング", mood: "カフェ · 勉強 · 作業 · 2時間" },
        { title: "もう少しいたい午後", mood: "ときめきから夜のなぐさめまで" },
        { title: "ただ、好きだから聴く歌", mood: "K-pop · R&B · Dance" },
      ],
      subscribe: "JNote Radioを登録する",
    },
  },
  labs: {
    title: { a: "使うために作ったツール、", b: "使えるから公開したコード。" },
    blockshotAlt:
      "Blockshotの編集画面 — リビングのセットに人物2人とカメラ6台を配置し、11ショットをタイムラインに並べたシーン",
    demo: "ライブデモ",
    source: "ソース",
    live: "公開中",
    building: "開発中",
    terminal: "テストを実行して",
    products: {
      Blockshot: {
        summary: "台本を3Dでブロッキングし、AI映像のリファレンスを書き出すWebプリビズ。",
        detail:
          "人物の動線、レンズの画角、カットのタイミングをブラウザで確認し、生成モデル用の参照映像をレンダリングします。人はUIで、AIはJSONスクリプトで同じシーンを作ります。",
      },
      Consolent: {
        summary: "AIコーディングCLIを、人が入力するようにAPIで操作するターミナルアプリ。",
        detail:
          "Claude Code、Codex、Gemini CLIのセッションをOpenAI互換APIとして開き、自動化パイプラインにつなぎます。",
      },
      DiskPilot: {
        summary: "AIネイティブなmacOSのストレージ · システムリソース管理ツール。",
        detail: "SwiftUIアプリ、CLI、MCPサーバーをひとつに。人もエージェントも同じ方法でディスクを整理します。",
      },
      "Speed Editor Bridge": {
        summary: "DaVinci Resolve Speed Editorを、すべての編集ソフトで。",
        detail: "Premiere Pro、CapCut、Final Cut Pro、そしてmacOS全体でSpeed Editorのジョグダイヤルとキーを使えます。",
      },
      SmartMacro: {
        summary: "繰り返し作業を記録して再生する、macOSのマクロ自動化。",
        detail: "",
      },
    },
  },
  process: {
    title: { a: "勘ではなく", hi: "実測", b: "で作ります。" },
    steps: [
      {
        title: "企画",
        text: "台本とゲームの企画書を先に確定します。シーン同士が原因と結果でつながらなければ、レンダリングしません。",
      },
      {
        title: "ブロッキング",
        text: "Blockshotで動線とレンズ、タイミングを先に3Dで合わせます。高価な生成の前に、安く間違えます。",
      },
      {
        title: "生成と測定",
        text: "複数のモデルを同じシーンで回して比べ、長さ・音量・連続性を数値で検収します。",
      },
      {
        title: "公開",
        text: "YouTubeに公開し、Robloxに配信し、GitHubにコードを開きます。使いながら直します。",
      },
    ],
  },
  contact: {
    title: { a: "次の世界は", hi: "一緒に", b: "作りましょう。" },
    body: "映像・ゲーム・ツールでのコラボレーションを歓迎します。一緒に作りたいものを教えてください。私たちが直接読んでお返事します。",
    or: "または、まずチャンネルで会いましょう",
    robloxHandle: "Lantern Keepers",
    doors: {
      youtube: "新しい映画と実験が最初に上がります。",
      radio: "作業するとき、休むときに流しておくプレイリスト。",
      roblox: "友だちと五つの夜を耐え抜いてみてください。",
      github: "コードを見て、Issueを開いて、一緒に直しましょう。",
    },
  },
  inquiry: {
    button: "コラボのご相談",
    copy: "メールアドレスをコピー",
    copied: "コピーしました",
    close: "お問い合わせフォームを閉じる",
    heading: "何を一緒に作りましょうか？",
    sub: "お送りいただいた内容は {email} で直接確認し、お返事します。",
    typeLabel: "ご相談の種類",
    types: ["映像制作 · ミュージックビデオ", "ゲーム · Roblox", "ツール · ソフトウェア開発", "その他のコラボ"],
    name: "お名前 / 会社名",
    namePlaceholder: "山田 太郎 / MONUVA",
    email: "返信先メール",
    scope: "スケジュール · 予算",
    optional: "(任意)",
    scopePlaceholder: "例: 12月中に公開、30秒の映像1本",
    message: "内容",
    messagePlaceholder: "作りたいもの、参考資料のリンク、気になる点をお書きください。",
    note: ["送信を押すとメールアプリが開き、内容が入力されます。", "メールアプリでもう一度送信してください。"],
    send: "メールで送る",
    fallback: "メールアプリが開かない場合は、上のアドレスをコピーして {email} へ直接お送りください。",
    mail: { subject: "[MONUVA コラボのご相談]", tbd: "未定" },
  },
  privacy: {
    title: "プライバシーポリシー",
    updated: "施行日 2026年12月18日",
    intro:
      "このページは、MONUVAが運営するウェブサイト monuvaworks.com が訪問者の情報をどう扱うかを説明します。要約すると、このサイトには会員登録がなく、訪問者を追跡しません。",
    sections: [
      {
        h: "収集しないもの",
        p: ["このサイトには会員登録、ログイン、決済がありません。アクセス解析ツールや広告トラッカーも使っていません。"],
      },
      {
        h: "ブラウザに保存されるもの",
        p: [
          "言語を切り替えると、選んだ言語を覚えるクッキー（lang）がひとつ、1年間保存されます。このクッキーに入るのは言語コードだけで、個人を特定できる情報は含まれません。",
        ],
      },
      {
        h: "お問い合わせのとき",
        p: [
          "コラボのご相談フォームは、入力内容をお使いのメールアプリに渡すだけで、私たちのサーバーには送信も保存もされません。",
          "メールをお送りいただくと、私たちはメールアドレスと本文を受け取ります。この情報はお返事のためだけに使います。削除をご希望の場合は、下記のアドレスまでご連絡ください。",
        ],
      },
      {
        h: "外部サービス",
        p: [
          "このサイトはVercelでホスティングしています。アクセス時に、IPアドレスなどの基本的なアクセス記録がVercelのサーバーに残ることがあります。",
          "動画は、再生ボタンを押したときにだけYouTube（youtube-nocookie.com）から読み込みます。再生するとGoogleのプライバシーポリシーが適用されます。",
          "YouTube、Roblox、GitHubへのリンクを開いた先では、それぞれのサービスのポリシーが適用されます。",
        ],
      },
      {
        h: "変更とお問い合わせ",
        p: [
          "このポリシーを変更するときは、このページを更新し、施行日を書き換えます。",
          "ご質問は {email} までお送りください。",
        ],
      },
    ],
    back: "ホームへ",
    languages: "ほかの言語で読む",
  },
  footer: {
    privacy: "プライバシーポリシー",
    motto: "想像力と技術で、より良い世界を作る。",
    roblox: "Roblox — Lantern Keepers",
  },
};

export default ja;

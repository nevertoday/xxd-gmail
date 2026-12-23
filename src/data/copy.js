// 这个站自己的话：名字、首页、页脚、搜索提示、提问卡片。换一个站照用骨架时整份重写（键不变）。
// 直接写英文，其他语言在 src/l10n/<语言>/copy.json。改完跑 node scripts/l10n.mjs export。
export const COPY = {
  brand: {
    name: "Gmail for beginners · unofficial",
    desc: "An unofficial beginner's guide to Gmail: create your own account, lock it properly, get back in when something goes wrong, and keep the inbox tidy.",
    searchPh: "Search tasks, terms, questions…",
    // {help} 换成官方帮助的链接，{date} 换成核对日期
    foot: "This is an unofficial site. It is not made, approved or supported by Google. Gmail and Google are trademarks of Google LLC. What it says was checked against Google's public help pages on {date}. If the two differ, {help} is right.",
    footHelp: "Google's own help",
  },
  // 官方资料：[名字, 说明]。键和 site.js 的 officials 一样，地址在那边
  officials: {
    help: ["Gmail Help", "Google's own answers about Gmail"],
    account: ["Google Account Help", "Sign-in, passwords, recovery, security"],
    security: ["Your account's security page", "Opens your own Google Account; you sign in there"],
    recovery: ["Account recovery", "Google's own form for getting back in"],
  },
  home: {
    h1: "Get your own Gmail, lock it, and always find your way back in",
    // 前半句、荧光笔那一句、后半句
    lead: ["Your Gmail password opens much more than your mail. ", "Set up the ways back in now, while you can still sign in", ". This site shows you how, one small step at a time."],
    cta: "Start with lesson 1", ctaMore: "I have a problem right now",
    note: "This is an unofficial site. It never asks you to sign in, and it never needs your password or a code.",
    painH: "Does this sound like you?",
    PAIN: [
      "You have a Gmail address because a phone or an app asked for one, and you never looked at its settings.",
      "You are not sure whether “Gmail” and “Google Account” are the same thing.",
      "You are about to change your phone or your number, and you wonder what will stop working.",
      "An email says your account will be closed today, and you can't tell if it is real.",
    ],
    painEnd: "You don't need to understand technology to fix this. You need about an hour, one time, and the right order.",
    lessonsH: "Three lessons, one account",
    lessonsP: "Do them in order. All three use the same account: you create it, you lock it, and then you test the lock.",
    lessonsLabel: "Three lessons", lessonDone: "Done", lessonsAllDone: "All three lessons are done. From here, look things up when you need them.",
    laterH: "When you need more",
    laterP: "The full guide explains every part in order. Each how-to solves one problem. The wiki explains one word at a time.",
    laterGuide: "Full guide", laterHowto: "How-to", laterWiki: "Wiki",
    fitH: "Is it for you?", yesH: "Yes, if", noH: "Not here, if",
    YES: [
      "you use Gmail only to read and send mail, and have never opened the security settings",
      "you want to create your first Gmail address",
      "you help a parent, a child or a friend with their account",
    ],
    NO: [
      "your address comes from a company or a school: an administrator sets the rules there, so ask them first",
      "you want to run a mailing list or send marketing mail",
      "you want someone to recover an account for you: only Google's own recovery page can do that",
    ],
    officialH: "Where the official pages are",
    officialP: "This site explains. Google decides. For the current rule, always go to the source:",
  },
  faq: { h: "FAQ", p: ["Short answers to the questions people ask most. Didn't find yours? ", "Ask me", ", or press ", " to search the whole site."] },
  // Wiki 条目里两个小标题
  wiki: { like: "Think of it like this", here: "In your account" },
  // 每页末尾：把问题说清楚的一段话，复制给信得过的人或者 AI 助手
  askHelp: {
    summary: "Stuck? Copy this and ask for help",
    lead: "Send this to someone you trust, or paste it to an AI assistant. It says which page you are on and what you have done. Never add a password, a code, or a backup code. Nobody who helps you needs them.",
    title: "Copy this message",
    checks: "When this page is done, each of these should be true:",
    prompt: "I'm following a beginner's guide to Gmail and I'm stuck. Please explain in plain words, one step at a time.\nThe page is \"{title}\": {url}\nWhat the page should get done: {tldr}\nFirst ask me what I see on my screen. Use Google's own help pages (support.google.com) for button names and rules. Don't ask me for passwords or codes, and don't send me to any paid recovery service.",
  },
  contact: {
    h: "Questions and suggestions",
    p: "Something here is unclear, out of date, or missing? Tell me. I can fix this site. I can't see, open or recover anyone's Google Account.",
    faq: ["Before asking, look at the ", "FAQ", ". Your answer may be there."],
    btnX: "Ask me on X", btnGh: "Ask on GitHub", x: "The author is on X",
    privacy: "Never post your password, codes, phone number or full email address. Cover them in screenshots too.",
  },
  // 分享大图上的字：标题第一行、划线的第二行、副标题
  og: { l1: "Get your own Gmail,", l2: "and keep it yours", sub: "Three lessons · 14 how-tos · plain words" },
};

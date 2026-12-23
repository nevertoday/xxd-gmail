// 正文里的图示（components/Fig.astro 画）。每张图一个 id，MDX 里写 <Fig id="…" />。自己画，不仿官方界面的截图，不用官方标志。
//   type：画法。compare 两条路对比；anatomy 一句话拆成几块；stack 分层；flow 几步流程；ladder 一级一级；
//         hub 一样东西连着好几样；mail 一封信，标出要看的地方
//   base：和语言无关的部分（图标、哪一步最要紧……）
//   en：文字，直接写英文；其他语言在 src/l10n/<语言>/figs.json，结构一样。
// 每种画法要哪些字段，看 Fig.astro 里对应的那一段。图里的字要短，一格一件事，不重复正文的整句。
export const FIGS = {
  "one-account": {
    type: "hub",
    base: { icon: "KeyRound", icons: ["Mail", "Folder", "Image", "Play", "MapPin", "Globe"] },
    en: {
      root: { t: "One Google Account", d: "one address, one password" },
      kids: ["Gmail", "Drive", "Photos", "YouTube", "Maps", "Sites where you use “Sign in with Google”"],
      cap: "One sign-in opens all of these. Protect the account, not only the mail.",
    },
  },
  "ways-in": {
    type: "stack",
    base: { icons: ["Mail", "Smartphone", "ShieldCheck", "Fingerprint", "FileText"], hi: 4 },
    en: {
      layers: [
        { t: "Recovery email", d: "Google can write to you somewhere else" },
        { t: "Recovery phone", d: "Google can send you a code" },
        { t: "2-Step Verification", d: "a stolen password is not enough" },
        { t: "Passkey", d: "sign in with your fingerprint, face or screen lock" },
        { t: "Backup codes on paper", d: "work even when the phone is gone" },
      ],
      cap: "Five things to set up once. When the phone is gone, the first and the last one are still in your hands.",
    },
  },
  "drill": {
    type: "flow",
    base: { icons: ["Laptop", "EyeOff", "FileText", "MailOpen"] },
    en: {
      steps: [
        { t: "Stay signed in", d: "your normal window is the safety net" },
        { t: "Open a private window", d: "it knows nothing about you" },
        { t: "Use a backup code", d: "the phone stays in a drawer" },
        { t: "See your inbox", d: "now you know the paper works" },
      ],
      cap: "Nothing is changed or removed in this exercise. You only test one way in.",
    },
  },
  "signup": {
    type: "flow",
    base: { icons: ["User", "AtSign", "Lock", "Smartphone", "MailCheck"], optional: [3] },
    en: {
      steps: [
        { t: "Type of account", d: "personal, child or business" },
        { t: "Address", d: "a new Gmail address, or one you have" },
        { t: "Password", d: "long, and used nowhere else" },
        { t: "Phone number", d: "often optional, sometimes required" },
        { t: "Done", d: "the inbox opens" },
      ],
      cap: "The order on your screen can differ. A phone check may appear at any time, to stop spammers.",
    },
  },
  "sorting": {
    type: "compare",
    base: { a: { icons: ["Mails", "Search"] }, b: { icons: ["Mails", "Filter", "Tag"] } },
    en: {
      a: { who: "Without a filter", steps: ["The bill arrives between forty newsletters", "You look for it, every month"], end: "You miss one" },
      b: { who: "With a filter", steps: ["The bill arrives", "Gmail checks your rule", "It gets the label Bills"], end: "One click shows all bills" },
      cap: "You make the rule once. Gmail applies it to the mail that comes after.",
    },
  },
  "two-countries": {
    type: "stack",
    base: { icons: ["Landmark", "Play"] },
    en: {
      layers: [
        { t: "Country of your Google Account", d: "which Google company serves you, and which terms apply" },
        { t: "Country of Google Play", d: "which apps and other content you find in the store" },
      ],
      cap: "Two different settings. Changing one is not a way to change the other.",
    },
  },
  "new-phone": {
    type: "flow",
    base: { icons: ["FileText", "Smartphone", "MailCheck", "LogOut"] },
    en: {
      steps: [
        { t: "Check your codes", d: "find the paper, or print a new set" },
        { t: "Set up the new phone", d: "sign in while the old one still works" },
        { t: "Test it", d: "sign in once with the new phone" },
        { t: "Let the old one go", d: "sign it out, then erase it" },
      ],
      cap: "The old phone goes last. Until the new one works, the old one is your key.",
    },
  },
  "later": {
    type: "stack",
    base: { icons: ["Download", "Clock", "Users"] },
    en: {
      layers: [
        { t: "A copy for you", d: "Google Takeout: download your mail and files" },
        { t: "A sign of life", d: "use the account at least once in two years" },
        { t: "A plan for others", d: "Inactive Account Manager: who is told, and who gets what" },
      ],
      cap: "Three separate things. Having one does not give you the others.",
    },
  },
  "close-doors": {
    type: "ladder",
    base: { icons: ["Lock", "Laptop", "UserRoundCheck", "Forward"] },
    en: {
      high: "first", low: "then",
      rungs: [
        { t: "Password", d: "change it" },
        { t: "Devices", d: "sign out what you don't know" },
        { t: "Recovery info", d: "is it still yours?" },
        { t: "Mail settings", d: "forwarding, filters, delegates" },
      ],
      cap: "A new password alone is not enough. Someone may have left a way back in for themselves.",
    },
  },
  "fake-mail": {
    type: "mail",
    base: {},
    en: {
      rows: [{ h: "From", t: "Google Security <support@example.com>", n: 1 }, { h: "Subject", t: "Your account closes in 24 hours", n: 2 }],
      body: [{ t: "Dear customer, we noticed a problem." }, { t: "Confirm your password here to keep your account.", n: 3 }, { t: "The button goes to: accounts-check.example.com", n: 4 }],
      keys: ["The name says Google, the address doesn't.", "It hurries you, so that you don't stop to think.", "It asks for your password. Google doesn't do that by email.", "The link goes somewhere else. On a computer, point at it without clicking to see where."],
      cap: "An invented example. Real ones can look much better than this.",
    },
  },
  "alias-parts": {
    type: "anatomy",
    base: {},
    en: {
      parts: [
        { text: "yourname", label: "your own username" },
        { text: "+shop", label: "a word you make up for this one shop" },
        { text: "@gmail.com", label: "stays the same" },
      ],
      cap: "Mail to this address arrives in your normal inbox. You don't have to set anything up first.",
    },
  },
  "to-or-bcc": {
    type: "compare",
    base: { a: { icons: ["Users", "Eye"] }, b: { icons: ["Users", "EyeOff"] } },
    en: {
      a: { who: "Twenty people in To", steps: ["Everyone gets the message", "Everyone sees all twenty addresses"], end: "You gave away other people's addresses" },
      b: { who: "Twenty people in Bcc", steps: ["Everyone gets the message", "Nobody sees the other names in Bcc"], end: "The list stays with you" },
      cap: "Same message, same people. Only the field is different.",
    },
  },
  "other-inbox": {
    type: "compare",
    base: { a: { icons: ["Mail", "Inbox"] }, b: { icons: ["Mail", "Forward"] } },
    en: {
      a: { who: "Gmail collects it (ends)", steps: ["Mail reaches your other address", "Gmail on the web goes and gets it"], end: "Stops in January 2027" },
      b: { who: "Your other provider forwards it", steps: ["Mail reaches your other address", "That provider sends a copy to Gmail"], end: "Keeps working" },
      cap: "The difference is who does the work. Forwarding is set up at the other provider, not in Gmail.",
    },
  },
};

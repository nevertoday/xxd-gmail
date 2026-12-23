// 各站通用的界面字：外壳、页面框架、组件。这里不写任何一个站的产品名和主题；这个站自己的话在 copy.js。
// 直接写英文，其他语言在 src/l10n/<语言>/ui.json，结构一样。改完跑 node scripts/l10n.mjs export。
// {名字} 是占位，由 fmt() 换成值，翻译时原样保留。gh 结尾的几句，只在 site.js 的 repoPublic 是 true 以后才用到。
export const UI = {
  site: {
    skip: "Skip to content", menu: "Open menu", search: "Search this site", searchEmpty: "Nothing found. Try another word", look: "Appearance", lang: "Language",
    repo: "This site on GitHub", authorX: "The author on X", more: "More: official help pages", moreDefault: "Default",
    // 顶栏菜单第一项：[名字, 说明]
    askX: ["The author on X", "Ask questions here"], askGh: ["This site", "Source code; file issues here"],
    navLabel: "Site navigation", start: "Start", home: "Home", lessons: "Three lessons", main: "Full guide", ref: "Reference", howto: "How-to guides",
    wiki: "Wiki", faq: "FAQ", toc: "On this page", section: "Section", colon: ": ",
    footX: "Questions or suggestions about this site: {x}.", footGh: "Source and feedback for this site are on {github}.",
    // 顶栏「外观」面板（UI Kit 的外观设置组）
    appearance: {
      group: "Appearance", theme: "Theme", light: "Light", dark: "Dark", system: "System",
      corners: "Rounded corners", cornersDesc: "Off keeps every corner square",
      accent: "Accent", accentDesc: "Used for buttons, selection and focus",
    },
    // 每页标题下面的小标签；{date} 是 2026-12-22 这样的日期，原样保留
    checked: "Checked against official pages on {date}",
    checkedTip: "Button names and rules can change after this date. If your screen shows something different, follow the official help page.",
  },
  lesson: { eyebrow: "Three lessons · lesson {n} of {total}", prog: "Progress: lesson {n} of {total}", nav: "Previous and next lesson", prev: "Previous", next: "Next", title: "Lesson {n}: {title}", tldr: "In one line" },
  guide: { head: "Step {n}: {title}", eyebrow: "Full guide · step {n} of {last}", prog: "Progress: step {n} of {last}", need: "You need: ", nav: "Previous and next step", prev: "Previous", next: "Next", tldr: "In one line" },
  howto: { name: "How-to", tldr: "In one line", for: "For: ", step: "Full guide step {n}: ", related: "Related articles", more: "More in “{group}”" },
  howtoIndex: { h: "How-to guides", p: "One task per article. Find the one that matches your situation and follow it." },
  // p：⌘K 前、⌘K 后
  notFound: { h: "Page not found", p: ["The link may be wrong, or the page has moved. Press ", " to search, or start again from here:"], home: "Home", lesson: "Lesson 1", howto: "How-to", faq: "FAQ" },
  wikiIndex: { h: "Wiki", p1: "Every term on this site, explained in plain words. Each one starts with a single sentence. Read on only if you want more.", p2: "You can also point at any word with a dotted underline to see a one-line explanation. Click it to come here." },
  wikiEntry: { list: "List", head: ["Name", "In plain words"], myths: "Common misunderstandings", try: "Try it: ", step: "Full guide step {n}: ", see: "Related: ", sep: ", " },
  callout: { ok: "You should see", warn: "Be careful", no: "Don't do this", tip: "Tip" },
  checkpoint: { title: "Before moving on, check", done: "All ticked. This page is done." },
  // 猜一猜：答对的那句后面接着显示解释
  quiz: { title: "Quick question", right: "Right. ", wrong: "Not quite. Try another." },
  copy: { title: "Copy this", copy: "Copy", titleSlots: "Change the dashed parts to your own words, then copy", slot: "Editable: put your own words here" },
  progress: { done: "Done", resume: "Pick up where you left off: {title}", next: "Up next: {title}", reset: "Clear my progress", resetSure: "Click again to clear it", resetDone: "Progress cleared." },
  tabs: { label: "Choose" },
  fig: { label: "Diagram", replay: "Replay" },
  // 每页末尾一行：{lead} {x 或 gh 链接}{faq[0]}{faq[1] 链接}{end}
  feedback: { lead: "Something on this page unclear, or different on your screen?", x: "Tell me on X", gh: "Bring it up on GitHub", faq: [", or check the ", "FAQ"], end: "." },
  // 根路径的语言还没翻好时的跳转页
  root: { title: "Going to the English version", p: "This site is only in English for now. ", a: "Open the English version" },
};

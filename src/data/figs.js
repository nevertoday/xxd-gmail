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
      cap: "Your Gmail address is also the name of your Google Account. One sign-in opens all of these.",
    },
  },
};

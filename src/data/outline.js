// 这个站有哪些页：三课、教程、How-to、术语。左侧导航、首页、上一步 / 下一步、目录、搜索、分享大图都从这里来。
// 直接写英文，其他语言在 src/l10n/<语言>/nav.json。slug 所有语言共用，定了就不改。
// 还没写好的先带 todo: true：整站哪里都不出现，也不进翻译检查以外的地方。写好再删掉。
// sum 是「做完这一页，读者能做到什么」，写的人要兑现它。

export const LESSONS = [
  { n: 1, slug: "1-your-account", minutes: "About 15 minutes", title: "Create your own account", sum: "You have your own Gmail address, and you know which account it belongs to." },
  { n: 2, slug: "2-lock-it", minutes: "About 10 minutes", title: "Lock it, and add ways back in", sum: "A stolen password is no longer enough to get in, and you have ways back in that don't need your phone." },
  { n: 3, slug: "3-lost-phone", minutes: "About 15 minutes", title: "Practise losing your phone", sum: "You have signed in once without your phone, and you have a short list for the day it really happens." },
];

export const STEPS = [
  { n: 0, slug: "0-what-it-holds", minutes: "About 6 minutes", title: "What your account holds", sum: "You can say what one Google Account opens, and why losing it is worse than losing your mail." },
  { n: 1, slug: "1-sign-up", minutes: "About 10 minutes", title: "Sign up, and the phone number check", sum: "You know what each question on the sign-up form is for, and what to do when a phone number is refused." },
  { n: 2, slug: "2-tidy-inbox", minutes: "About 20 minutes", title: "Tidy your inbox", sum: "Newsletters you don't read stop coming, and mail that matters gets its own label by itself." },
  { n: 3, slug: "3-security", minutes: "About 15 minutes", title: "Security settings, one by one", sum: "You have looked at each security setting once, and you know what it protects." },
  { n: 4, slug: "4-country", minutes: "About 8 minutes", title: "The country of your account", sum: "You can see which country your account belongs to, and you know how to ask for a change." },
  { n: 5, slug: "5-new-phone", minutes: "About 12 minutes", title: "Before you change your phone or number", sum: "You move to a new phone or number without losing your way in." },
  { n: 6, slug: "6-backup", minutes: "About 12 minutes", title: "Back up, and plan for later", sum: "You have your own copy of your mail, and you have decided who gets what if you stop using the account." },
];

// How-to：一篇只讲一件事，标题写读者想做的事。step 是它属于完整教程的哪一步。每组的 id 用来对上译文
export const HOWTO = [
  { id: "signin", group: "Getting in", items: [
    { slug: "phone-verify-fails", step: 1, title: "Get past a phone number that is refused", sum: "You know what the message means, and what you can do next." },
    { slug: "forgot-password", step: 3, title: "Get back in after forgetting your password", sum: "You fill in Google's recovery form in the way that gives you the best chance." },
    { slug: "lost-2sv-phone", step: 5, title: "Sign in when your phone is lost", sum: "You get in with another method, then shut the lost phone out." },
  ] },
  { id: "safety", group: "Keeping others out", items: [
    { slug: "hacked", step: 3, title: "Take back an account someone else got into", sum: "You close every way in that the other person may have left open." },
    { slug: "who-signed-in", step: 3, title: "See who has signed in to your account", sum: "You can tell your own devices from a stranger's, and sign a device out." },
    { slug: "third-party", step: 3, title: "Remove apps that can reach your account", sum: "Only the apps you still use have access." },
    { slug: "phishing", step: 3, title: "Spot a fake email", sum: "You check four things before you believe a message." },
    { slug: "bought-accounts", step: 1, title: "Why a bought account is not yours", sum: "You know what can go wrong with a bought account, and what to do if you already use one." },
  ] },
  { id: "address", group: "Your address", items: [
    { slug: "change-address", step: 1, title: "Change your @gmail.com address", sum: "You know if your account can do it, what changes, and what stays." },
    { slug: "alias", step: 2, title: "Use a different address for each sign-up", sum: "You can see who passed your address on, and filter that mail in one go." },
    { slug: "inactive", step: 6, title: "Keep an account you rarely use", sum: "The account counts as active, and Google can reach you if it doesn't." },
  ] },
  { id: "mail", group: "Everyday mail", items: [
    { slug: "hide-addresses", step: 2, title: "Email many people without showing their addresses", sum: "Everyone gets the message, and nobody sees who else got it." },
    { slug: "storage-full", step: 2, title: "Make room when storage is full", sum: "Mail arrives again, and you know what was taking the space." },
    { slug: "move-mail", step: 6, title: "Bring your old mail into Gmail", sum: "Your old messages are in Gmail, and new ones follow you." },
    { slug: "other-inbox", step: 2, title: "Keep reading another mailbox after January 2027", sum: "Mail from your other address keeps reaching you after Gmail stops collecting it." },
  ] },
];

// 正文里虚线标出的术语：悬停看一句话解释（Term 组件）。wiki 是对应的 Wiki 条目 slug，没有条目的可以不写
export const GLOSSARY = {
  "google-account": { label: "Google Account", tip: "The account you sign in to Google with. Gmail is one of the services inside it.", wiki: "google-account" },
  "recovery-email": { label: "recovery email", tip: "Another email address of yours. Google uses it to reach you when you can't sign in.", wiki: "recovery-email" },
  "recovery-phone": { label: "recovery phone", tip: "Your own mobile number. Google can send a code to it when you are locked out.", wiki: "recovery-phone" },
  "recovery-contact": { label: "recovery contact", tip: "A person you trust who can confirm that it is really you. They can't open your account.", wiki: "recovery-contact" },
  "two-step": { label: "2-Step Verification", tip: "After the password, Google asks for a second proof, such as a tap on your phone.", wiki: "two-step" },
  "passkey": { label: "passkey", tip: "A way to sign in with your fingerprint, your face or your screen lock instead of a password.", wiki: "passkey" },
  "backup-codes": { label: "backup codes", tip: "A set of one-time codes that you keep on paper. Each works once, without your phone.", wiki: "backup-codes" },
  "google-prompt": { label: "Google prompt", tip: "A message on your phone that asks if it is you signing in. You tap Yes or No.", wiki: "google-prompt" },
  "alternate-email": { label: "alternate email", tip: "Another address on the same account that you can also sign in with.", wiki: "alternate-email" },
  "label": { label: "label", tip: "A name you put on messages so that you can find them together. One message can have several.", wiki: "label" },
  "filter": { label: "filter", tip: "A rule that Gmail applies to new mail for you.", wiki: "filter" },
  "phishing": { label: "phishing", tip: "A message or page that pretends to be someone you trust, to steal your details.", wiki: "phishing" },
  "linked-app": { label: "linked app", tip: "An app or site from another company that is connected to your Google Account.", wiki: "linked-app" },
  "session": { label: "session", tip: "One period of being signed in, in one browser or app. One device can have several.", wiki: "session" },
};

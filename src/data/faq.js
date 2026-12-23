// 常见问题：每组 { id, title, items: [[问, 答], …] }。直接写英文，其他语言在 src/l10n/<语言>/faq.json。
// 组的 id 是锚点的一部分（/faq/#start-1），定了就不改。答案的行内格式见 src/lib/md.js
export const FAQ = [
  { id: "start", title: "Getting started", items: [
    ["Is this a Google site?", "No. It is an unofficial guide. Google doesn't make it, check it or support it. For anything about your own account, Google's help pages are the authority."],
    ["Did you try all this with a real account?", "No. The steps and the names of buttons come from Google's public help pages, read on the date you see at the end of each page. Your screen may look different. If it does, trust Google's page and tell me."],
    ["Is Gmail the same as a Google Account?", "No. The account is what you sign in to. Gmail is one of the services you use with it. When you create a Gmail address, you get both. More in [Google Account](/en/wiki/google-account/)."],
    ["Do I have to give a phone number?", "Sometimes. Google describes it as optional on the sign-up form, but it can ask for a phone check before you create an account or sign in. If your number is refused, read [Get past a phone number that is refused](/en/howto/phone-verify-fails/)."],
    ["Can I have more than one account?", "Yes. Google says that a personal and a work account, for example, are fine. What it forbids is using several accounts to get around its rules. Remember that each account needs its own lock, and that you have to use each one."],
  ] },
  { id: "address", title: "Address and country", items: [
    ["Can I change my @gmail.com address?", "Perhaps. Some accounts now have an option for it, others don't. The old address then stays on the account and still receives mail. The limits are in [Change your @gmail.com address](/en/howto/change-address/)."],
    ["Someone else gets my mail because their address has a dot. What can I do?", "That isn't what is happening. Dots don't count in Gmail addresses, so every version with dots belongs to you. If you get a stranger's mail, the sender made a mistake. Tell them, or report it as spam if it looks suspicious."],
    ["Can I use my old address again after deleting it?", "Not for a new account. Google doesn't let anyone register a name that was used and deleted, not even you. If you removed Gmail only a short time ago, you may still be able to get the address back in the same account."],
    ["I moved to another country. What do I have to change?", "First your phone number, if it changes. The country of your account can follow by itself, which may take about a year. The country of Google Play is a separate setting with its own rules. See [The country of your account](/en/guide/4-country/)."],
  ] },
  { id: "signin", title: "Signing in", items: [
    ["Can I call Google to get back into my account?", "No. Google says that you can't call it for help with signing in, and that it doesn't work with any service that offers this. Use the recovery page: [Get back in after forgetting your password](/en/howto/forgot-password/)."],
    ["Why does Google make me wait for days?", "Because it can't tell yet if you are the owner or a thief. During the wait it writes to the addresses and numbers on the account, so that the real owner can say no. The wait can be longer when 2-Step Verification is on."],
    ["Are codes by text message good enough?", "Much better than nothing. Google recommends its prompts over text messages, because phone numbers can be attacked. A passkey is stronger still. Have backup codes on paper in any case."],
    ["Google asks me to scan a QR code. Is that a trick?", "Not necessarily. In certain cases Google does this to check your phone number. Do it only on a page that you opened yourself. If the QR code came in an email or a letter, don't scan it."],
  ] },
  { id: "mail", title: "Mail", items: [
    ["Will Gmail stop showing my Yahoo or other mail?", "In a browser, yes: Gmail stops collecting mail from other providers in January 2027. The Gmail app on your phone can still show it. What you can do is in [Keep reading another mailbox after January 2027](/en/howto/other-inbox/)."],
    ["Can I take back a message that I sent?", "Only for a few seconds. **Undo** appears right after you send. In the settings you can make this up to 30 seconds. After that, nobody can call it back."],
    ["Why does mail from a sender still come after I unsubscribed?", "It can take a few days until the sender takes you off the list. Until then Gmail puts it in Spam. A sender can also have several lists. Look in **Manage subscriptions** to see them all."],
    ["Will Google delete my account if I don't use it?", "It may, after two years without any use. Reading one email while you are signed in is enough to count. See [Keep an account you rarely use](/en/howto/inactive/)."],
  ] },
];

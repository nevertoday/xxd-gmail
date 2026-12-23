// Wiki：一条讲一个词。直接写英文，其他语言在 src/l10n/<语言>/wiki.json。
// title 名字 · one 一句话 · like 打个比方 · here 在账号里怎么回事（几段）· list / listHead / listTitle 清单（可选）· myths 常见误区
// see 相关条目 · step 教程第几步 · howto 一篇 How-to 的 slug · todo 还没写好
// 行内格式见 src/lib/md.js：**屏幕上的字**、==全条最多一处荧光笔==、[站内链接](/en/…)。每句事实都要在 docs/SOURCES.md 找得到
/** 分组和顺序；条目的 group 写这里的英文名 */
export const WIKI_GROUPS = ["Your account", "Getting in and back in", "Staying safe", "Everyday mail"];

export const WIKI = [
  {
    slug: "google-account", group: "Your account", step: 0, see: ["gmail-address", "linked-app"],
    title: "Google Account",
    one: "A Google Account is what you sign in to. Gmail is one of the services you can open with it.",
    like: "Think of a building with one front door. The account is the key to that door. Gmail is one room inside. Lose the key, and you lose every room, not just one.",
    here: [
      "The same sign-in also opens YouTube, Google Play, Google Drive, Calendar and Photos. You see your account when you select your picture or initial at the top right of a Google page.",
      "You can also have a Google Account without Gmail. When you sign up, you may use an email address that you already have.",
    ],
    myths: [
      "“I only use Gmail, so I don't have a Google Account.” ==You need a Google Account to use Gmail.== If you have the one, you have the other.",
      "“If I delete the Gmail app, my account is gone.” The app is only one way to open your mail. The account stays.",
    ],
  },
  {
    slug: "gmail-address", group: "Your account", step: 1, howto: "change-address", see: ["alias", "alternate-email"],
    title: "Gmail address",
    one: "Your Gmail address ends in @gmail.com. People write to it, and you sign in with it.",
    like: "It is like the name on your letterbox. Letters reach you because of it. It isn't secret, and it isn't the key.",
    here: [
      "The part before the @ is your username. It can have 6 to 30 characters: letters, numbers and dots.",
      "Dots make no difference. `yourname@gmail.com` and `your.name@gmail.com` are one address, and nobody else can take the version with dots.",
    ],
    myths: [
      "“Someone has my address with a dot in it, so they get my mail.” No. All versions with dots are yours. If you get mail for a stranger, the sender mistyped.",
      "“An address can never be changed.” Google's help page now describes how to do it. But not every account has the option.",
      "“When I delete my address, I can take it again later.” Google doesn't give a deleted address to anyone as a new one.",
    ],
  },
  {
    slug: "alternate-email", group: "Your account", step: 1, howto: "change-address", see: ["recovery-email", "gmail-address"],
    title: "Alternate email",
    one: "An alternate email is another address on your account that you can also sign in with.",
    like: "It is a second name on the same letterbox. Both names lead to the same person.",
    here: [
      "If you change your @gmail.com address, the old one stays on the account as an alternate email. You still receive mail sent to it.",
      "You can also add an address from another provider. Go to `myaccount.google.com`, select **Personal info**, then **Email**.",
    ],
    listTitle: "Several addresses, several jobs",
    listHead: ["Address", "What it is for"],
    list: [
      ["Google Account email", "The main address. You sign in with it, and others see it"],
      ["Alternate email", "You can sign in with it too"],
      ["Recovery email", "Google writes there when you can't get in"],
      ["Contact email", "Google sends news about your account there, if you set one"],
    ],
    myths: ["“Alternate and recovery email are the same.” They do different jobs. Check that you have a recovery email, even if you have an alternate one."],
  },
  {
    slug: "account-country", group: "Your account", step: 4, see: ["google-account"],
    title: "Account country",
    one: "The country that Google links to your account. It decides which terms apply and which Google company serves you.",
    like: "It is like the law that a contract falls under. You notice it rarely, but it is written in there.",
    here: [
      "For a new account it is the place where you created it. After a year, Google goes by where you usually use its services.",
      "To see it, sign in and open Google's Terms of Service. The country version is near the top.",
    ],
    myths: [
      "“If I change it, I get other apps.” No. The store follows the Google Play country, which is a different setting.",
      "“One holiday changes it.” Google says that frequent travel doesn't generally affect it. After a move it can take about a year.",
    ],
  },
  {
    slug: "inactive-account", group: "Your account", step: 6, howto: "inactive", see: ["inactive-account-manager", "storage"],
    title: "Inactive account",
    one: "A personal Google Account that nobody has used for two years. Google may delete it with everything in it.",
    like: "Think of a locker at a station that nobody has opened for years. One day the staff clear it out.",
    here: [
      "Using it means being signed in and doing something: reading an email, watching a video, searching. One small thing is enough.",
      "Before it deletes anything, Google writes to the account and to its recovery email.",
    ],
    myths: [
      "“My phone is on every day, so all my accounts are active.” Google counts each account by itself.",
      "“Google deletes it on the exact day.” Google says that it reserves the right to do so. Don't count on extra time.",
    ],
  },
  {
    slug: "inactive-account-manager", group: "Your account", step: 6, see: ["inactive-account", "takeout"],
    title: "Inactive Account Manager",
    one: "A plan inside your account: whom Google should tell, and what they may download, if you stop using it.",
    like: "It is like leaving a sealed letter with someone you trust. It is opened only when the time comes.",
    here: [
      "You choose how long Google waits, and up to 10 people. For each one you decide which data they get, or that they only get a message.",
      "You find it at `myaccount.google.com/inactive`. You can change it or switch it off at any time.",
    ],
    myths: [
      "“The people I name can read my mail now.” They hear nothing until the plan starts.",
      "“My family will get in anyway.” Google never gives out passwords. Without a plan they have to send a request, and Google decides.",
    ],
  },
  {
    slug: "storage", group: "Your account", step: 2, howto: "storage-full", see: ["inactive-account", "takeout"],
    title: "Google storage",
    one: "The space that Gmail, Drive and Photos share. When it is full, mail stops too.",
    like: "Three people share one cupboard. If one fills it with boxes, the others can't put anything in.",
    here: [
      "Spam and Trash use space until they are emptied. On Android, phone backups and WhatsApp backups count as well.",
      "To see what uses the most, go to `one.google.com/storage/management`.",
    ],
    myths: [
      "“I deleted it, so the space is free.” Only after you empty Trash. Then the number can take 48 to 72 hours to change.",
      "“Files that others share with me use my space.” In Drive, a file counts only for its owner.",
    ],
  },
  {
    slug: "recovery-email", group: "Getting in and back in", step: 3, howto: "forgot-password", see: ["recovery-phone", "recovery-contact", "alternate-email"],
    title: "Recovery email",
    one: "Another email address of yours. Google uses it to help you back in and to warn you.",
    like: "It is like giving the building manager a second phone number, in case you don't answer the first.",
    here: [
      "Google can send a code there when you are locked out. It also sends a warning there when something looks wrong, or when your storage is almost full.",
      "Choose an address that you open regularly, and not the Gmail address itself.",
    ],
    myths: [
      "“I can add it when I need it.” You can't add it while you are locked out.",
      "“My old school address will do.” Only if you can still open it. Check once a year.",
    ],
  },
  {
    slug: "recovery-phone", group: "Getting in and back in", step: 5, howto: "lost-2sv-phone", see: ["recovery-email", "two-step"],
    title: "Recovery phone",
    one: "Your own mobile number. Google can send a code to it when you are locked out.",
    like: "It is the number the bank calls to ask: was that you?",
    here: [
      "Google advises a mobile phone that gets text messages, belongs only to you, and stays with you.",
      "After you change it, it can take up to 7 days before Google relies on the new number.",
    ],
    myths: [
      "“It's the same as the number for 2-Step Verification.” They are two settings. When your number changes, change both.",
      "“My new SIM is enough.” The account still has the old number until you change it.",
    ],
  },
  {
    slug: "recovery-contact", group: "Getting in and back in", step: 3, howto: "forgot-password", see: ["recovery-email", "backup-codes"],
    title: "Recovery contact",
    one: "A person you trust who can confirm to Google that it is really you.",
    like: "You have lost your key, and the neighbour tells the locksmith: yes, this person lives here. The neighbour never gets a key.",
    here: [
      "The person needs a Google Account. You invite them, and they have 7 days to accept. After that it takes another 7 days before they can help.",
      "When you are locked out, Google shows you a number. You tell it to the person, and they pick the same number on their own device. The number is valid for 15 minutes, so call them.",
    ],
    myths: [
      "“They can read my mail.” They get no access to your account.",
      "“They will see my security warnings.” They don't. Those go to your recovery email and phone.",
      "“Everyone can have one.” Work accounts, children's accounts and accounts in the Advanced Protection Program can't add any.",
    ],
  },
  {
    slug: "backup-codes", group: "Getting in and back in", step: 5, howto: "lost-2sv-phone", see: ["two-step", "recovery-contact"],
    title: "Backup codes",
    one: "A set of 10 codes for the second step. Each works once, and none of them needs your phone.",
    like: "They are spare keys in a sealed envelope. You hope you never need them, and you are glad that they exist.",
    here: [
      "You can have them only when 2-Step Verification is on. Print them, and keep them with your passport.",
      "To use one, select **Try another way** when Google asks for the second step.",
    ],
    myths: [
      "“A code replaces my password.” No. It is the second step. You still need the password.",
      "“I made a new set, so now I have twenty.” A new set cancels the old one.",
      "“Support asked me for one.” Google asks for a backup code only on the sign-in page. Anyone else is a thief.",
    ],
  },
  {
    slug: "two-step", group: "Getting in and back in", step: 3, see: ["google-prompt", "backup-codes", "passkey"],
    title: "2-Step Verification",
    one: "After the password, Google asks for a second proof that it is you.",
    like: "A cash machine wants your card and your PIN. One without the other is useless.",
    here: [
      "The second proof can be a tap on your phone, a code from an app, a code by text, a security key or a backup code.",
      "On a device that only you use, you can tick a box so that it doesn't ask every time.",
    ],
    myths: [
      "“It's too much trouble.” On your own devices you rarely notice it.",
      "“Now nobody can trick me.” A thief can still ask you for the code. Never read it out to anyone.",
      "“It asks for two passwords.” No. The second proof is something you have, not something you remember.",
    ],
  },
  {
    slug: "passkey", group: "Getting in and back in", step: 3, see: ["two-step", "google-prompt"],
    title: "Passkey",
    one: "A way to sign in by unlocking your own device, with your fingerprint, your face or your PIN.",
    like: "A password is a word that anyone can repeat. A passkey is a key in your pocket. Nobody can overhear it.",
    here: [
      "You create one per device, or keep one on a hardware security key. It counts as both steps, because you have the device and can unlock it.",
      "Your fingerprint or face stays on the device. Google doesn't get it.",
      "If you lose the device, sign in somewhere else and remove its passkey.",
    ],
    myths: [
      "“With a passkey I have no password any more.” Your password stays, and you can still use it.",
      "“I can set it up on the computer in the library.” Never on a shared device. Whoever can unlock it can open your account.",
    ],
  },
  {
    slug: "google-prompt", group: "Getting in and back in", step: 3, see: ["two-step", "session"],
    title: "Google prompt",
    one: "A message on your phone that asks if it is you signing in. You tap Yes or No.",
    like: "Someone rings at your door, and you look through the window before you open.",
    here: [
      "It appears on phones that are signed in to your account. It shows the device and the place of the person signing in.",
      "Google recommends it over codes by text, because it goes only to your signed-in devices.",
    ],
    myths: [
      "“I just tap Yes to make it go away.” That lets a stranger in. ==If you aren't signing in, tap No.==",
      "“It needs a phone signal.” It needs internet. Wi-Fi is enough.",
    ],
  },
  {
    slug: "phishing", group: "Staying safe", step: 3, howto: "phishing", see: ["google-prompt", "linked-app"],
    title: "Phishing",
    one: "A message or page that pretends to be someone you trust, so that you give away your password, code or money.",
    like: "A man in a uniform rings the bell and says that he has to read the meter. The uniform proves nothing.",
    here: [
      "Gmail moves many of these to Spam or shows a warning. It doesn't catch all of them.",
      "Google says that Gmail never asks for your password by email.",
    ],
    myths: [
      "“I would see that it's fake.” The good ones look perfect. Open the site yourself, then it doesn't matter.",
      "“It came from a friend, so it's safe.” The friend's account may be the one that was stolen.",
    ],
  },
  {
    slug: "linked-app", group: "Staying safe", step: 3, howto: "third-party", see: ["google-account", "session"],
    title: "Linked app",
    one: "An app or site from another company that is connected to your Google Account.",
    like: "You gave the cleaner a key. When the cleaner stops coming, you should ask for the key back.",
    here: [
      "Some links only let you sign in. Others let the app read or change things, such as your calendar or your mail.",
      "You see all of them at `myaccount.google.com/linkedapps`, and you can remove each one.",
    ],
    myths: [
      "“I deleted the app, so it has no access.” The permission stays until you remove it.",
      "“When I remove it, my data there is deleted.” It isn't. You have to ask that company.",
    ],
  },
  {
    slug: "session", group: "Staying safe", step: 3, howto: "who-signed-in", see: ["google-prompt", "linked-app"],
    title: "Session",
    one: "One period of being signed in, in one browser or app on one device.",
    like: "You may enter the same building by three doors on one day. The guard writes three lines, but it is still you.",
    here: [
      "In the list of your devices, one phone can appear several times. A new browser, a new app or a private window each starts a session.",
      "To shut a device out completely, sign out of every session with its name.",
    ],
    myths: [
      "“Three entries mean three strangers.” Usually they are three sessions of your own.",
      "“The time shows when somebody read my mail.” Not always. Apps connect by themselves in the background.",
    ],
  },
  {
    slug: "label", group: "Everyday mail", step: 2, see: ["filter"],
    title: "Label",
    one: "A name that you put on a message, so that you can find it with others like it.",
    like: "A folder is a box, and a sheet of paper can be in only one box. A label is a sticker, and a sheet can have three.",
    here: [
      "Click a label on the left, and you see everything that has it. Only you see your labels. The people you write to don't.",
    ],
    myths: [
      "“The message has a label, so I can delete it from the inbox.” Deleting removes it everywhere. To only clear it from the inbox, archive it.",
      "“More labels mean more order.” Three that you use are better than twenty that you forget.",
    ],
  },
  {
    slug: "filter", group: "Everyday mail", step: 2, howto: "alias", see: ["label", "alias"],
    title: "Filter",
    one: "A rule that Gmail applies to new mail: if it looks like this, do that.",
    like: "Someone sorts your post before you come home. Bills on the left, advertising in the bin.",
    here: [
      "A filter can add a label, archive, delete, star or forward. You make it on a computer.",
      "All your filters are in **Settings** under **Filters and Blocked Addresses**.",
    ],
    myths: [
      "“A filter can't do harm.” A forgotten one can hide important mail for years. After a break-in, look here first.",
      "“It also catches every reply.” A reply is filtered only if it matches the rule itself.",
    ],
  },
  {
    slug: "alias", group: "Everyday mail", step: 2, howto: "alias", see: ["gmail-address", "filter"],
    title: "Alias",
    one: "Another form of your address that also reaches you, for example with a plus sign and a word.",
    like: "Your friends call you by one name and your colleagues by another. Both names mean you, and you can tell who is calling.",
    here: [
      "Mail to `yourname+shop@gmail.com` arrives at `yourname@gmail.com`. You don't have to set anything up.",
    ],
    myths: [
      "“It hides my real address.” It doesn't. Everyone can see what is in front of the plus sign.",
    ],
  },
  {
    slug: "bcc", group: "Everyday mail", step: 2, howto: "hide-addresses", see: ["label"],
    title: "Bcc",
    one: "A field for people who should get a message without the others seeing their address.",
    like: "You put the same letter into twenty envelopes. Nobody finds a list of the other nineteen.",
    here: [
      "People in Bcc see who is in To and Cc. They don't see each other.",
      "If someone clicks “Reply all”, people in Bcc don't get that answer.",
    ],
    myths: [
      "“Cc is the polite way to write to many people.” In Cc, everybody sees every address.",
    ],
  },
  {
    slug: "pop-imap", group: "Everyday mail", step: 2, howto: "other-inbox", see: ["filter"],
    title: "POP and IMAP",
    one: "Two ways for a mail program to get mail from a provider. POP downloads copies. IMAP shows the same mailbox everywhere.",
    like: "POP brings you a photocopy of the post. IMAP gives you a window into the letterbox itself.",
    here: [
      "With IMAP, a message that you delete on the phone is gone on the computer too. With POP, such changes usually stay on one device.",
      "In January 2027 Gmail on the web stops using POP to collect mail from other providers. Other mail apps can still open your Gmail with POP or IMAP.",
    ],
    myths: [
      "“Gmail is ending POP completely.” Only the collecting from other mailboxes, in the browser. The Gmail app for Android can still do it.",
    ],
  },
  {
    slug: "takeout", group: "Everyday mail", step: 6, see: ["storage", "inactive-account-manager"],
    title: "Google Takeout",
    one: "Google's own page for downloading a copy of your data.",
    like: "You photocopy your papers and keep the copies at your sister's house. The originals stay where they are.",
    here: [
      "You choose the services, and Google sends you a link when the files are ready. The files are available for about 7 days.",
    ],
    myths: [
      "“An export deletes my data from Google.” It only makes a copy.",
      "“Saved to Google Drive is saved.” If you lose the account, you lose that copy too.",
    ],
  },
];

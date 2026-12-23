# 事实的出处

每句关于产品的事实都要能在这里找到依据，只收官方页面。写法见 `scripts/check-sources.mjs` 开头，`npm run check` 会查。

原文是 2026-12-22 用没有登录的 Chrome 打开官方页面读到的，逐句和当时存下来的页面文字比对过。官方帮助页会改，过期了先看网址里现在怎么说。

### S01 一个账号开很多服务
- 网址：https://support.google.com/mail/answer/56256
- 核对：2026-12-22
- 说法：Google 账号用来登录 Gmail 和 YouTube、Google Play、Drive、Photos 等服务；个人用选「For my personal use」；已登录别的账号先退出
- 原文：“A Google Account lets you sign in to Gmail and other Google services, such as YouTube, Google Play, Google Drive, and Photos.” “Before you create a new Google Account, sign out of your current account.”
- 用在：start/1-your-account、guide/0-what-it-holds、guide/1-sign-up、wiki/google-account、faq、home

### S02 Gmail 和 Google 账号是两样东西
- 网址：https://support.google.com/accounts/answer/27441
- 核对：2026-12-22
- 说法：Gmail 是 Google 账号能用的服务之一；也可以用别家邮箱注册 Google 账号
- 原文：“Your Gmail and Google Accounts are separate. A Gmail account is one of several Google services you can use and save data with if you have a Google Account.” “You don't need to have a Gmail address to create a Google Account.”
- 用在：start/1-your-account、guide/0-what-it-holds、wiki/google-account、faq、home

### S03 注册表单问什么
- 网址：https://support.google.com/accounts/answer/27441
- 核对：2026-12-22
- 说法：选用途、选建议的地址或自己起；资料要准确；电话在表单里写的是可选；以前登录过任何 Google 产品就已经有账号
- 原文：“By providing accurate info, you can help keep your account secure and make our services more useful.” “Optional: Add and verify a phone number for your account.” “If you signed in to any Google product before, such as Gmail, Maps, or YouTube, you already have a Google Account.”
- 用在：start/1-your-account、guide/1-sign-up、howto/phone-verify-fails、faq

### S04 有时必须验证手机
- 网址：https://support.google.com/accounts/answer/114129
- 核对：2026-12-22
- 说法：建账号或登录前有时要验证手机，为的是确认是真人、挡住垃圾；费用看自己的套餐，通常同普通短信或电话；选电话时可用座机
- 原文：“To help protect you and stop spammers, before you create an account or sign in, sometimes phone verification is required to confirm you're a real person.” “If you choose the call option, you can also use your home phone number.”
- 用在：start/1-your-account、guide/1-sign-up、howto/phone-verify-fails、faq

### S05 收不到验证码
- 网址：https://support.google.com/accounts/answer/114129
- 核对：2026-12-22
- 说法：人多的地方或运营商有问题时会晚到；等几分钟或改用电话
- 原文：“Wait for a few minutes or try the phone call option instead.”
- 用在：howto/phone-verify-fails

### S06 号码被拒
- 网址：https://support.google.com/accounts/answer/114129
- 核对：2026-12-22
- 说法：每个号码能开的账号数、能用来验证的次数都有上限，官方没写数目；建议换一个号码，可以是亲友的
- 原文：“To protect you from abuse, we limit the number of accounts each phone number can create. You can use a number from a friend, family member, or a different carrier.” “To protect you from abuse, we limit the number of times a phone number can be used for verification.”
- 用在：howto/phone-verify-fails、guide/1-sign-up

### S07 扫二维码验证
- 网址：https://support.google.com/accounts/answer/185839
- 核对：2026-12-22
- 说法：某些情况下 Google 要求用手机扫二维码验证号码
- 原文：“In certain cases, Google will require that you scan a QR code with your mobile device to verify.”
- 用在：guide/1-sign-up、howto/phone-verify-fails、faq

### S08 用户名的规矩
- 网址：https://support.google.com/mail/answer/9211434
- 核对：2026-12-22
- 说法：6 到 30 个字符；字母、数字、点；不能有连字符、下划线、加号、连续的点；不能以点开头或结尾
- 原文：“Choose a username 6–30 characters long.” “Usernames can begin or end with non-alphanumeric characters except periods (.).”
- 用在：start/1-your-account、guide/1-sign-up、wiki/gmail-address

### S09 名字被占用
- 网址：https://support.google.com/mail/answer/56256
- 核对：2026-12-22
- 说法：正在用、太像、以前用过又删掉、官方保留的名字都不能注册
- 原文：“The same as a username that someone used in the past and then deleted.”
- 用在：start/1-your-account、guide/1-sign-up、wiki/gmail-address、faq

### S10 点不算数
- 网址：https://support.google.com/mail/answer/7436150
- 核对：2026-12-22
- 说法：带不带点都是同一个地址；别人注册不了带点的版本；收到别人的信是对方写错了
- 原文：“If someone accidentally adds dots to your address when emailing you, you'll still get that email.” “Adding dots doesn't change your address, so dots aren't why you got someone else's mail.”
- 用在：start/1-your-account、howto/alias、howto/change-address、wiki/gmail-address、faq

### S11 年龄
- 网址：https://support.google.com/accounts/answer/1350409
- 核对：2026-12-22
- 说法：没有单列的国家是 13 岁，有些国家更高；更小的孩子由家长用 Family Link 建
- 原文：“For all countries not listed below, 13 is the minimum age to manage your own Google Account.” “For younger children, parents can help create and manage a Google Account with Family Link”
- 用在：start/1-your-account、guide/1-sign-up

### S12 好密码
- 网址：https://support.google.com/accounts/answer/32040
- 核对：2026-12-22
- 说法：至少 12 个字符；重要账号各用各的；写下来就放在锁着的地方；不能用以前用过的
- 原文：“Long passwords are stronger, so make your password at least 12 characters long.” “Make sure any written passwords are stored somewhere that’s secret or locked.”
- 用在：start/1-your-account、howto/forgot-password、howto/hacked

### S13 恢复信息要提前加
- 网址：https://support.google.com/accounts/answer/183723
- 核对：2026-12-22
- 说法：被锁在外面时加不了恢复信息；不是每个选项每个地区、账号、设备都有
- 原文：“You can’t add recovery info while you’re locked out of your account or in the account recovery process.” “Not all recovery options are available for all regions, accounts, or devices.”
- 用在：start/2-lock-it、guide/3-security、wiki/recovery-email、home

### S14 恢复手机
- 网址：https://support.google.com/accounts/answer/183723
- 核对：2026-12-22
- 说法：用能收短信、只属于自己、常带在身上的手机；改了最多 7 天生效；旧信息 7 天内仍可能收到验证码
- 原文：“Use a mobile phone that gets text messages, belongs only to you, and that you use regularly and keep with you.” “If you change your recovery info or other authentication factors, Google may send codes to your previous info for 7 days.”
- 用在：start/2-lock-it、guide/5-new-phone、howto/phone-verify-fails、howto/hacked、wiki/recovery-phone

### S15 恢复邮箱
- 网址：https://support.google.com/accounts/answer/183723
- 核对：2026-12-22
- 说法：用经常打开、又不是登录用的那个地址；也用来通知可疑活动和空间快满
- 原文：“Choose an email address you use regularly but not the one you use to sign in to your Google Account.” “To let you know if you're about to run out of storage space”
- 用在：start/2-lock-it、howto/forgot-password、wiki/recovery-email、wiki/alternate-email

### S16 新方法最多等 7 天
- 网址：https://support.google.com/accounts/answer/7684753
- 核对：2026-12-22
- 说法：新加或刚改的登录、恢复方式最多 7 天才生效；已有受信任的通行密钥或安全密钥时，可以在安全页点 Approve 加快
- 原文：“it may take up to 7 days for those changes to take effect.” “If you do not find the option to approve, you do not have a trusted passkey or security key.”
- 用在：start/2-lock-it、start/3-lost-phone、guide/1-sign-up、guide/5-new-phone、howto/forgot-password

### S17 恢复联系人
- 网址：https://support.google.com/accounts/answer/16590793
- 核对：2026-12-22
- 说法：信得过的人，要有 Google 账号；邀请 7 天内接受，接受后再过 7 天才能用；数字 15 分钟过期；对方从三个数里选对的；他们收不到你的安全提醒；工作账号、儿童账号、高级保护不能加
- 原文：“The request only lasts for 7 days.” “There’s another 7-day period before you can use them for account recovery.” “since the number will expire in 15 minutes.” “Google Accounts enrolled in the Advanced Protection Program and Google Workspace accounts can’t have recovery contacts.”
- 用在：start/2-lock-it、guide/3-security、wiki/recovery-contact

### S18 恢复联系人看不到账号
- 网址：https://blog.google/innovation-and-ai/technology/safety-security/recovery-contacts-verify-google-account/
- 核对：2026-12-22
- 说法：恢复联系人进不了你的账号，也看不到个人信息
- 原文：“your recovery contact will not have access to your account or any of your personal information.”
- 用在：start/2-lock-it、wiki/recovery-contact

### S19 两步验证
- 网址：https://support.google.com/accounts/answer/185839
- 核对：2026-12-22
- 说法：密码之外再要一道证明；在 Security & sign-in 里打开；自己常用的设备可以勾选不再询问
- 原文：“With 2-Step Verification, or two-factor authentication, you can add an extra layer of security to your account in case your password is stolen.” “Only check this box on devices you regularly use and don't share with anyone else.”
- 用在：start/2-lock-it、guide/3-security、wiki/two-step、howto/hacked、home

### S20 验证码不给任何人
- 网址：https://support.google.com/accounts/answer/185839
- 核对：2026-12-22
- 说法：Google 不会打电话来核对验证码；短信和电话验证码可能被针对电话号码的手法攻破
- 原文：“Never share your verification codes with anyone, as scammers may try to take over your account. You won't receive a call from Google to verify a code.” “verification codes sent by texts or calls can be vulnerable to phone number-based hacks.”
- 用在：start/2-lock-it、guide/3-security、wiki/two-step、faq

### S21 没有网络也能用的验证器
- 网址：https://support.google.com/accounts/answer/185839
- 核对：2026-12-22
- 说法：没有网络和手机信号时，可以用 Google Authenticator 一类的应用
- 原文：“When you don't have an internet connection or mobile service, you can set up Google Authenticator”
- 用在：start/2-lock-it

### S22 Google 提示
- 网址：https://support.google.com/accounts/answer/7026266
- 核对：2026-12-22
- 说法：在登录着账号的手机上点「是」或「否」；显示设备、位置、时间；比短信验证码更推荐；要联网
- 原文：“We recommend Google prompts instead of text message (SMS) verification codes” “Your phone is connected to the internet. You need Wi-Fi or cellular data turned on to get prompts.” “If you didn’t try to sign in to your account, tap No on the notification to secure your account.”
- 用在：start/2-lock-it、guide/3-security、guide/5-new-phone、wiki/google-prompt、faq

### S23 通行密钥
- 网址：https://support.google.com/accounts/answer/13548313
- 核对：2026-12-22
- 说法：用指纹、面孔或锁屏登录；算作两步都过；不删掉原来的密码；生物信息不给 Google；最多等 7 天才能用；多台设备各建一个
- 原文：“If you add a passkey to your Google Account, it doesn’t change or remove any authentication or recovery factors currently on your account.” “Your biometric data, used for fingerprint or face unlock, stays on your device and is never shared with Google.” “You may need to wait 7 days before a newly created passkey is available at sign-in.”
- 用在：start/2-lock-it、start/3-lost-phone、guide/3-security、guide/5-new-phone、wiki/passkey

### S24 别在共用设备上建通行密钥
- 网址：https://support.google.com/accounts/answer/13548313
- 核对：2026-12-22
- 说法：能解锁那台设备的人就能进你的账号，退出登录也一样；丢了设备要删掉上面的通行密钥
- 原文：“Even if you sign out of your Google Account, once you create a passkey, anyone who can unlock your device can access your Google Account.” “Remove the passkey on the lost or stolen device.”
- 用在：start/2-lock-it、wiki/passkey、howto/lost-2sv-phone

### S25 备用码
- 网址：https://support.google.com/accounts/answer/1187538
- 核对：2026-12-22
- 说法：一套 10 个，每个用一次；新的一套让旧的失效；登录时点 Try another way 再选 8 位备用码；Google 只在登录时要它；开了两步验证才有
- 原文：“You can get a new set of 10 backup codes whenever you want. When you create a new set of codes, the old set automatically becomes inactive.” “Google never asks for a backup code other than at sign in.” “Click Enter one of your 8-digit backup codes.” “like where you keep your passport or other important documents”
- 用在：start/2-lock-it、start/3-lost-phone、guide/3-security、guide/5-new-phone、howto/lost-2sv-phone、wiki/backup-codes、wiki/two-step

### S26 手机丢了怎么进去
- 网址：https://support.google.com/accounts/answer/185834
- 核对：2026-12-22
- 说法：可用：另一台登录着的手机、另一个号码、备用码、安全密钥、别的设备上的通行密钥、勾过不再询问的电脑；向运营商补卡；先退出丢的手机、改密码
- 原文：“Sign out of the lost or stolen phone” “If you lose your phone, you can ask your carrier to transfer your phone number to a new phone or SIM card.” “it can take 3-5 business days for Google to make sure it’s you.”
- 用在：start/3-lost-phone、howto/lost-2sv-phone、guide/5-new-phone、home

### S27 看设备和退出
- 网址：https://support.google.com/accounts/answer/3067630
- 核对：2026-12-22
- 说法：google.com/devices 列出现在和最近几周登录过的设备；一台设备可以有好几个会话；同名的都要退出；时间可能是后台同步
- 原文：“You'll see devices where you’re currently signed in to your Google Account or have been in the last few weeks.” “It’s normal to have multiple sessions on the same device.” “sign out of all the sessions with this device name.” “Automatic syncing that happens in the background between a service and Google”
- 用在：start/3-lost-phone、guide/3-security、guide/5-new-phone、howto/who-signed-in、howto/lost-2sv-phone、howto/hacked、wiki/session

### S28 Gmail 的登录记录
- 网址：https://support.google.com/mail/answer/45938
- 核对：2026-12-22
- 说法：电脑版右下角 Details；最近 10 个 IP 和大致位置；手机可能显示运营商的位置
- 原文：“You can see the last 10 IP addresses and approximate locations that accessed your Gmail account.” “In the bottom right, click Details.”
- 用在：howto/who-signed-in

### S29 安全检查
- 网址：https://support.google.com/accounts/answer/46526
- 核对：2026-12-22
- 说法：Security Checkup 给出针对自己账号的建议；蓝是提示、黄是重要、红是紧急、绿盾是没事；安全密钥最强，提示强过短信
- 原文：“Go to Security Checkup to get personalized security recommendations for your Google Account” “A green shield with a check mark means your account is healthy and no immediate action is needed.” “Security keys [/accounts/answer/6103523] (Most secure verification step)”
- 用在：guide/3-security、howto/hacked

### S30 可疑的登录方式会被停用
- 网址：https://support.google.com/accounts/answer/17137073
- 核对：2026-12-22
- 说法：可疑的登录方式会被限制，30 天没确认就删掉
- 原文：“If you take no action to verify the at-risk method, Google automatically removes it after 30 days.”
- 用在：guide/3-security

### S31 恢复账号
- 网址：https://support.google.com/accounts/answer/7682439
- 核对：2026-12-22
- 说法：猜错不会被赶出去，次数不限；不能打电话请 Google 帮忙登录；Google 不和任何代找回服务合作；忘了地址要用电话或恢复邮箱加姓名
- 原文：“Wrong guesses won’t kick you out of the account recovery process. There's no limit to the number of times you can attempt to recover your account.” “For your security, you can't call Google for help to sign into your account. We don’t work with any service that claims to provide account or password support.” “If you still can’t recover your account, you can create a new Google Account.”
- 用在：start/3-lost-phone、howto/forgot-password、faq、home

### S32 恢复时的窍门
- 网址：https://support.google.com/accounts/answer/7299973
- 核对：2026-12-22
- 说法：用平时的设备、浏览器、地点；能答的都答；旧密码越近越好；注意大小写
- 原文：“Use a computer, phone, or tablet where you frequently sign in” “Be in a location where you usually sign in, like at home or at work” “The more recent it was, the better.”
- 用在：howto/forgot-password、guide/1-sign-up

### S33 恢复请求要等
- 网址：https://support.google.com/accounts/answer/9412469
- 核对：2026-12-22
- 说法：可能等几小时到几天；开了两步验证可能更久；期间通知账号主人，可以拒绝
- 原文：“Account recovery requests can be delayed for a few hours or a number of days, depending on a variety of risk factors.” “you have time to deny the request and secure your account.”
- 用在：start/3-lost-phone、howto/forgot-password、howto/lost-2sv-phone、faq

### S34 改密码以后
- 网址：https://support.google.com/accounts/answer/41078
- 核对：2026-12-22
- 说法：除了少数设备和应用，其他地方都会退出
- 原文：“If you change or reset your password, you’ll be signed out everywhere except:”
- 用在：howto/forgot-password、howto/lost-2sv-phone

### S35 账号被盗
- 网址：https://support.google.com/accounts/answer/6294825
- 核对：2026-12-22
- 说法：先进去、查安全事件和设备、改密码（包括用同一个密码的别处）、联系银行、清恶意软件；看转发、过滤器、委托、自动回复、发件地址
- 原文：“On the "Recent security events" panel, select Review security events.” “remove any labels [/mail/answer/118708], filters [/mail/answer/6579], or forwarding rules [/mail/answer/10957] you didn’t set up.” “Mail delegation [/mail/answer/138350]: People with access to your Gmail” “That you use the same password you used for your Google Account”
- 用在：howto/hacked、guide/3-security、wiki/filter

### S36 被盗时先别删号
- 网址：https://support.google.com/accounts/answer/32046
- 核对：2026-12-22
- 说法：删号前先用安全检查看被动过什么；删号会失去邮件、文件、照片和买过的内容；删一个不影响另一个
- 原文：“Before you delete a hacked or compromised Google Account, consider using Security Checkup” “You’ll lose access to subscriptions and content you bought with that account on YouTube or Google Play”
- 用在：howto/hacked、guide/0-what-it-holds

### S37 别人设的转发
- 网址：https://support.google.com/mail/answer/10957
- 核对：2026-12-22
- 说法：没设过却看到转发提示，要马上改密码、关掉转发
- 原文：“If you see a forwarding notice, but never set it up on your account, follow these steps:” “Change your password immediately. Someone else might have access to your Gmail account.”
- 用在：howto/hacked

### S38 关联的应用
- 网址：https://support.google.com/accounts/answer/13533235
- 核对：2026-12-22
- 说法：linkedapps 页可看可删；删掉「Sign in with Google」后停止自动登录，不删你在那边的数据；可以举报应用
- 原文：“If you delete a link, Google stops automatic sign-in to the app. This doesn’t delete your data on the app.” “You can allow apps access to some of your Google Account data.” “At the bottom of the page, select Report this app.”
- 用在：guide/0-what-it-holds、guide/3-security、howto/third-party、howto/hacked、wiki/linked-app

### S39 Sign in with Google 分享什么
- 网址：https://support.google.com/accounts/answer/12849458
- 核对：2026-12-22
- 说法：分享姓名、邮箱、头像；用安全传输的代码，不用反复输用户名和密码
- 原文：“When you do so, you grant consent to share the name, email, and profile picture on your Google Account with the linked app.” “Sign in with Google uses a securely transmitted code based on your Google Account.”
- 用在：howto/third-party、wiki/linked-app、guide/0-what-it-holds、home

### S40 钓鱼
- 网址：https://support.google.com/mail/answer/8253
- 核对：2026-12-22
- 说法：点链接后被要求输密码就别输，直接打开网站；催得急、好得离谱都要小心；真假通知到 myaccount.google.com/notifications 看；电脑上把指针放在链接上看去向；举报在 Reply 旁边的 More
- 原文：“If you click a link and are asked to enter the password for your Gmail, your Google Account, or another service, don’t enter your information, go directly to the website you want to use.” “go directly to myaccount.google.com/notifications.” “Note: Gmail won’t ever ask you for personal information, like your password, over email.” “Click Report phishing.”
- 用在：howto/phishing、wiki/phishing、home

### S41 举报垃圾邮件
- 网址：https://support.google.com/mail/answer/1366858
- 核对：2026-12-22
- 说法：选中信点 Report spam；举报时 Google 会得到一份；清空垃圾箱点 Delete all spam messages now
- 原文：“When you report spam or move an email into Spam, Google receives a copy of the email” “At the top, click Delete all spam messages now.”
- 用在：howto/phishing、howto/storage-full、guide/2-tidy-inbox、faq

### S42 账号为什么被停用
- 网址：https://support.google.com/accounts/answer/40695
- 核对：2026-12-22
- 说法：没有明确许可不要用别人的账号；不要用程序造假账号，Google 会自动发现并停用；一人多个账号可以，但不能用来违反规定
- 原文：“Don't sign in to or use another person's account unless you have their explicit permission.” “Google automatically detects and disables accounts made for abuse.” “Many people have more than one Google Account, like a personal account and a work account. Uses like that are fine.”
- 用在：howto/bought-accounts、faq、guide/0-what-it-holds

### S43 服务不能转卖
- 网址：https://policies.google.com/terms
- 核对：2026-12-22
- 说法：不能出售 Google 服务或软件的任何部分；自己对账号负责
- 原文：“You may not copy, modify, distribute, sell, or lease any part of our services or software.” “You’re responsible for what you do with your Google Account, including taking reasonable steps to keep your Google Account secure”
- 用在：howto/bought-accounts

### S44 单位账号归管理员管
- 网址：https://policies.google.com/terms
- 核对：2026-12-22
- 说法：单位管理员可以给你账号，也可能能进入或停用它
- 原文：“That administrator might require you to follow additional rules and may be able to access or disable your Google Account.”
- 用在：guide/0-what-it-holds、home

### S45 改 @gmail.com 地址
- 网址：https://support.google.com/accounts/answer/19870
- 核对：2026-12-22
- 说法：以 gmail.com 结尾的地址有的能换成新的；没有这个选项就可能换不了；旧地址变成备用地址，两个都收信、都能登录；数据不变
- 原文：“If your Google Account email ends in gmail.com, you may be able to change it to another address that ends in @gmail.com.” “If you don't have this option, it might not be possible to change your Google Account email.” “You’ll receive emails to both your old and new addresses.”
- 用在：howto/change-address、guide/1-sign-up、wiki/gmail-address、wiki/alternate-email、faq

### S46 改地址的次数
- 网址：https://support.google.com/accounts/answer/19870
- 核对：2026-12-22
- 说法：12 个月内不能再建新的，一共三次、四个地址；随时能换回旧的；新地址删不掉；旧地址别人永远用不了
- 原文：“you can only create a new Google Account email that ends in @gmail.com once every 12 months and three times total.” “You can change back to your previous email address at any time” “You also can’t delete your new email address.” “No. It will remain as your alternate email and no one else can use it.”
- 用在：howto/change-address

### S47 改地址前要注意
- 网址：https://support.google.com/accounts/answer/16521710
- 核对：2026-12-22
- 说法：Sign in with Google 的网站可能认不出你；Chromebook 要先备份；远程桌面要重连；应用设置可能还原；付款方式可能要重加；多数问题几小时后消失
- 原文：“some linked apps may not recognize your new email or may not recognize that you are using the same account.” “Many of these issues will go away a few hours after the change.” “you’ll need to re-add your payment methods to Google Pay.”
- 用在：howto/change-address

### S48 几种地址各管什么
- 网址：https://support.google.com/accounts/answer/6316959
- 核对：2026-12-22
- 说法：主地址、恢复邮箱、联系邮箱、备用地址的用途；在 Personal info 的 Email 里
- 原文：“When there’s something important that you need to know about your Google Account or the products you use, like YouTube, Google notifies you at your contact email.” “You can add an email that isn’t a Gmail address to your account. You can use it to sign in, get your password back, and more.”
- 用在：wiki/alternate-email

### S49 删掉的 Gmail 地址
- 网址：https://support.google.com/accounts/answer/61177
- 核对：2026-12-22
- 说法：删掉后别人以后用不了；还在同一个账号里有机会恢复，信过久可能找不回
- 原文：“Your Gmail address can’t be used by anyone in the future.” “Even if you remove your Gmail address, you can get it back.”
- 用在：faq、howto/change-address、wiki/gmail-address

### S50 账号的国家
- 网址：https://policies.google.com/faq
- 核对：2026-12-22
- 说法：决定由哪家 Google 公司服务、适用哪个版本的条款和当地要求；新账号看在哪里创建，满一年看最近一年主要在哪里用；常旅行一般不影响；搬家约一年更新；VPN、边境、两地工作会造成不符；可以申请改
- 原文：“When you create a new account, we associate your account with a region based on where you created your Google Account.” “If you move to a new region, it can take about a year for the region you’re associated with to update.” “If you disagree with the region associated with your account, submit a request to change your region.”
- 用在：guide/4-country、wiki/account-country、faq

### S51 在条款里看国家
- 网址：https://policies.google.com/terms
- 核对：2026-12-22
- 说法：登录后打开条款，能看到账号对应的国家；没登录看到的是所在地的
- 原文：“If you have an account, you can sign in and view these terms to see the country associated with it.”
- 用在：guide/4-country、wiki/account-country

### S52 Google Play 的国家
- 网址：https://support.google.com/googleplay/answer/7431675
- 核对：2026-12-22
- 说法：决定商店里有什么；人要在当地、要有当地付款方式；两次更改至少隔 90 天；余额留在旧国家；家庭群组成员不能改
- 原文：“Your Google Play country or region determines what content you find in the store and in apps.” “To set up a new country or region, you must be in that location and have a payment method from the new country or region.” “You must also wait at least 90 days between each subsequent change to your Google Play country.” “If you’re a member of a Google Family group, you can’t change your Google Play country or region.”
- 用在：guide/4-country、wiki/account-country、faq

### S53 换号码
- 网址：https://support.google.com/accounts/answer/3463280
- 核对：2026-12-22
- 说法：改账号里的号码只影响一部分服务，两步验证等要另外改；新号码可能要一周才能用于验证
- 原文：“Changing the number in your Google Account only affects some Google services.” “It may take a week before you can use your new phone number to verify it's you for sensitive actions like changing your password.”
- 用在：guide/5-new-phone、wiki/recovery-phone

### S54 出门在外
- 网址：https://support.google.com/accounts/answer/7684753
- 核对：2026-12-22
- 说法：旅行前确认手机能收短信；提示要联网；在新地方登录可能多问一步；保持登录
- 原文：“When you sign in from a new place, Google might ask you to take an extra step to check that it’s you.” “Stay signed in to your recovery phone or Google apps while you travel.”
- 用在：guide/5-new-phone

### S55 两年不用
- 网址：https://support.google.com/accounts/answer/12418290
- 核对：2026-12-22
- 说法：个人账号两年没用，Google 保留删除权利；登录着读一封信就算用；按账号算不按设备算；会先通知账号和恢复邮箱；工作和学校账号不适用
- 原文：“Google reserves the right to delete an inactive Google Account and its activity and data if you are inactive across Google for at least two years.” “Google Account activity is demonstrated by account and not by device.” “Notifications to your recovery email, if any exists”
- 用在：howto/inactive、guide/6-backup、wiki/inactive-account、faq

### S56 不活跃的例外
- 网址：https://support.google.com/accounts/answer/12418290
- 核对：2026-12-22
- 说法：有进行中的 Google 订阅、有余额的礼品卡、买过数字内容、用 Family Link 管着孩子账号等算活跃
- 原文：“Your Google Account contains a gift card with a monetary balance.” “Your Google Account manages an active minor account with Family Link.”
- 用在：howto/inactive

### S57 删掉的账号
- 网址：https://support.google.com/accounts/answer/6236295
- 核对：2026-12-22
- 说法：删了不久也许能恢复，久了可能不行
- 原文：“If the account was deleted a while ago, you may not be able to recover it.”
- 用在：howto/inactive

### S58 Inactive Account Manager
- 网址：https://support.google.com/accounts/answer/3036546
- 核对：2026-12-22
- 说法：最多选 10 个人，可以给不同的人不同的数据；设置时对方不会收到通知；对方的手机号只用来确认下载的人；随时能改
- 原文：“You can select up to 10 people to receive this data, and choose to share all or only specific data types.” “they will not receive any notification during setup.” “We'll use the phone number for the sole purpose of ensuring that only the trusted contact can actually download your data.”
- 用在：guide/6-backup、wiki/inactive-account-manager

### S59 去世后的申请
- 网址：https://support.google.com/accounts/troubleshooter/6357590
- 核对：2026-12-22
- 说法：可以和直系亲属、代表一起关闭账号，某些情况给出部分数据；不给密码
- 原文：“we cannot share passwords or login details, and every request undergoes a strict and careful review before any action is taken.”
- 用在：guide/6-backup、wiki/inactive-account-manager

### S60 空间规则
- 网址：https://support.google.com/googleone/answer/9312312
- 核对：2026-12-22
- 说法：Gmail、Drive、Photos 共用；垃圾箱和已删除也算；Android 备份和 WhatsApp 备份也算；别人的文件只算在主人头上；超额两年内容可能被删，至少提前三个月通知；Inactive Account Manager 不覆盖这些规则
- 原文：“Gmail messages and attachments, which includes your Spam and Trash folders.” “never the recipient.” “We will contact you at least 3 months before content is eligible for deletion.” “The Inactive Account Manager settings don’t override our inactive and over quota policies.”
- 用在：howto/storage-full、howto/inactive、guide/6-backup、wiki/storage

### S61 空间满了
- 网址：https://support.google.com/drive/answer/6374270
- 核对：2026-12-22
- 说法：满了不能收发，来信退回给寄信人；先清空已删除和垃圾箱；搜索 has:attachment larger:10M；更新最多 48 到 72 小时；WhatsApp 先关 Include videos
- 原文：“Messages sent to you go back to the sender.” “To find emails with attachments larger than 10 megabytes, enter: has:attachment larger:10M” “If you delete a backup from Google but don’t change your settings, a new backup will automatically appear the next time your device backs up.”
- 用在：howto/storage-full、wiki/storage、guide/2-tidy-inbox

### S62 密送
- 网址：https://support.google.com/mail/answer/2819488
- 核对：2026-12-22
- 说法：放在 Bcc 的人互相看不见；放在 To 和 Cc 的人大家都看得见；回复全部时 Bcc 的人收不到
- 原文：“People you add in "Bcc" can't see the name or email address of anyone else you add in the "Bcc" field.” “If people reply all to a message, people in "Bcc" won't see the reply.”
- 用在：howto/hide-addresses、wiki/bcc

### S63 撤回
- 网址：https://support.google.com/mail/answer/2819488
- 核对：2026-12-22
- 说法：发出后短时间内能点 Undo；可选 5、10、20、30 秒
- 原文：“select a Send cancellation period of 5, 10, 20, or 30 seconds.”
- 用在：howto/hide-addresses、faq

### S64 发信上限
- 网址：https://support.google.com/mail/answer/22839
- 核对：2026-12-22
- 说法：每天能发多少有上限；人多用 Google Group
- 原文：“Gmail limits the number of emails you can send or get per day, and the number of people you can add as recipients.”
- 用在：howto/hide-addresses

### S65 不许群发广告
- 网址：https://support.google.com/mail/answer/16734397
- 核对：2026-12-22
- 说法：不能用 Gmail 发没人要的商业邮件；违反可能限制或终止使用
- 原文：“Don’t use Gmail to distribute spam or unsolicited commercial mail.” “including limiting or terminating a user’s access to Google products.”
- 用在：howto/hide-addresses

### S66 加号别名
- 网址：https://support.google.com/mail/answer/22370
- 核对：2026-12-22
- 说法：地址里加号和一个词，信照样到原来的收件箱；配合过滤器用
- 原文：“For example, messages sent to the following aliases will all go to janedoe@gmail.com:” “Use yourname+shopping@gmail.com to create an account with an online retailer.”
- 用在：howto/alias、wiki/alias

### S67 用别的地址发信
- 网址：https://support.google.com/mail/answer/22370
- 核对：2026-12-22
- 说法：设置的 Accounts and import 里 Send mail as 可以加自己的其他地址
- 原文：“If you own another email address, you can send mail as that address.” “In the "Send mail as" section, click Add another email address.”
- 用在：howto/alias、howto/move-mail

### S68 标签
- 网址：https://support.google.com/mail/answer/118708
- 核对：2026-12-22
- 说法：标签不是文件夹；只有自己看得见；删信会从所有标签里消失
- 原文：“Labels are different from folders. Only you can access your labels.” “When you delete an email, it’s removed from every label and your inbox.”
- 用在：guide/2-tidy-inbox、wiki/label

### S69 过滤器
- 网址：https://support.google.com/mail/answer/6579
- 核对：2026-12-22
- 说法：电脑上建；可加标签、归档、删除、加星、转发；从一封信建：Filter messages like these；回复要符合条件才会过滤
- 原文：“On your computer, you can manage your incoming mail using Gmail’s filters to send email to a label, or archive, delete, star, or automatically forward your mail.” “Click Filter messages like these.” “the reply will only be filtered if it meets the same search criteria.”
- 用在：guide/2-tidy-inbox、howto/alias、wiki/filter

### S70 退订和订阅管理
- 网址：https://support.google.com/mail/answer/15621070
- 核对：2026-12-22
- 说法：左侧 More 里 Manage subscriptions；退订可能要几天，期间来信进垃圾箱；拉黑不等于退订；有的要去对方网站
- 原文：“On the left, click More Manage subscriptions.” “It’s up to the sender to remove you from their mailing lists, which can take a few days. Until then, any new emails from them go directly to Spam.” “If you block a sender, it doesn't automatically unsubscribe you from their mailing list.”
- 用在：guide/2-tidy-inbox、faq

### S71 一个寄信人可能有几份名单
- 网址：https://support.google.com/mail/answer/15433283
- 核对：2026-12-22
- 说法：退订一封可能只退掉一份名单
- 原文：“it might only unsubscribe you from a single mailing list from the sender.”
- 用在：faq

### S72 拉黑
- 网址：https://support.google.com/mail/answer/8151
- 核对：2026-12-22
- 说法：拉黑后来信进垃圾箱
- 原文：“After you block a sender, all future emails from them go to Spam.”
- 用在：guide/2-tidy-inbox

### S73 网页版收别家信停用的时间
- 网址：https://support.google.com/mail/answer/17101213
- 核对：2026-12-22
- 说法：2027 年 1 月停 Gmailify 和网页版「Check mail from other accounts」（POP）；新设置已经关闭，原有的用到那时；页面最后更新 2026-12-16
- 原文：“In January 2027, we’re ending support for two features that allowed you to bring third-party emails into Gmail on the web:” “new Gmailify and POP setups are closed. Existing setups continue to work while you switch to another option.”
- 用在：howto/other-inbox、howto/move-mail、wiki/pop-imap、faq

### S74 不受影响的
- 网址：https://support.google.com/mail/answer/17101213
- 核对：2026-12-22
- 说法：Send as 保留；手机 Gmail 应用用 IMAP 照常（Android 还能用 POP），但 Gmailify 的功能不再有；别的邮件程序照常连 Gmail；已收进来的信留着；自动转发可用；在 Gmail 里的操作不会同步回去
- 原文：“After reviewing feedback from our customers, Gmail will no longer end support for the “Send as” feature for non-Gmail addresses.” “If you sync Gmail with another email app, such as Outlook, Apple Mail, or Thunderbird, nothing changes.” “Any messages you’ve already imported from a third-party account into Gmail will stay in your inbox.” “won’t sync back to your other email provider.”
- 用在：howto/other-inbox、howto/move-mail、wiki/pop-imap、faq

### S75 一次性导入还在
- 网址：https://support.google.com/mail/answer/16604719
- 核对：2026-12-22
- 说法：网页版仍可一次性导入邮件和联系人，不会持续同步
- 原文：“Yes. You can still import mail and contacts from third-party accounts on Gmail on the web. However, this is a one-time import, and messages do not sync continuously.”
- 用在：howto/other-inbox、howto/move-mail

### S76 导入旧邮件
- 网址：https://support.google.com/mail/answer/21289
- 核对：2026-12-22
- 说法：Accounts and import 里 Import mail and contacts；旧邮箱要开 POP；文件夹和标签不过来；电脑版加不了 Outlook；导入后还会转 30 天
- 原文：“You can import messages from another email account, but not any folders or labels.” “You can’t add an Outlook account to Gmail on your computer.” “After you import, Gmail forwards messages sent to your other account for 30 days.”
- 用在：howto/move-mail

### S77 自动转发
- 网址：https://support.google.com/mail/answer/10957
- 核对：2026-12-22
- 说法：在旧 Gmail 的 Forwarding and POP/IMAP 里加转发地址，要到新邮箱点验证链接；垃圾邮件不转；建议在收件箱留一份
- 原文：“We forward all new messages to the account, except for spam.” “It’s recommended you select Keep Gmail's copy in the Inbox.”
- 用在：howto/move-mail

### S78 在 Gmail 应用里加别的邮箱
- 网址：https://support.google.com/mail/answer/6078445
- 核对：2026-12-22
- 说法：点头像、Add another account；菜单里 All inboxes 看全部
- 原文：“Tap Add another account an email provider from the list.” “At the top left, tap Menu All inboxes.”
- 用在：howto/other-inbox、howto/move-mail

### S79 导出联系人
- 网址：https://support.google.com/contacts/answer/7199294
- 核对：2026-12-22
- 说法：在 Google Contacts 里选中后导出
- 原文：“To back up your contacts, select Google CSV.”
- 用在：howto/move-mail

### S80 下载自己的数据
- 网址：https://support.google.com/accounts/answer/3024190
- 核对：2026-12-22
- 说法：takeout.google.com；默认全选；可发下载链接；几分钟到几天；约 7 天过期；下载不等于删除；可每 2 个月导一次、为期一年；存到 Drive 占空间；archive_browser.html 看内容
- 原文：“If you download your Google data, it doesn’t delete it from Google’s servers.” “this process could take from a few minutes to a few days.” “Your archive expires in about 7 days.” “Automatically create an archive of your selected data every 2 months for one year.”
- 用在：guide/6-backup、wiki/takeout

### S81 商标
- 网址：https://about.google/brand-resource-center/trademark-list/
- 核对：2026-12-22
- 说法：Gmail 在 Google LLC 的商标清单里
- 原文：“Illustrative, non-exhaustive list of trademarks owned by Google LLC” “Gmail™ email service”
- 用在：home

## 其他官方入口

页面里提到、但要登录才看得到内容的地址。名字和用途来自上面的帮助页，没有登录进去看过。

- https://accounts.google.com/
- https://accounts.google.com/signin/recovery
- https://myaccount.google.com/
- https://myaccount.google.com/security
- https://takeout.google.com/
- https://one.google.com/storage/management

## 没核对到的

- 申请更改账号地区的表单（从 S50 那一页进去）要登录才显示。它问什么、多久答复，没有看到，正文里照实写了。
- 哪些账号有「Change Google Account email」这个选项，官方只说「可能没有」，没有给条件。
- 每个手机号能开几个账号、能验证几次，官方没有写数目。

window.CCNA_MODULES = window.CCNA_MODULES || [];
window.CCNA_MODULES.push({
  id: "m02",
  num: 2,
  group: 1,
  title: { en: "Basic Switch and End Device Configuration", zh: "交換器與終端的基本設定" },
  objective: { en: "Implement initial settings, including passwords, IP addressing, and default gateway parameters, on a switch and end devices.", zh: "在交換器和終端上實施初始設定，包括密碼、IP 定址和預設閘道。" },
  labs: [
    { id: "m02l1", en: "Console into a switch, set a hostname, an enable secret, a console password, and a MOTD banner. Save the configuration and reload to prove the hostname returns.", zh: "用 console 進入交換器，設定主機名稱、enable secret、console 密碼和 MOTD 橫幅。儲存設定後重新開機，證明主機名稱仍然在。" },
    { id: "m02l2", en: "Give SVI VLAN 1 an address, give two PCs addresses in the same network, and ping both ways.", zh: "給 VLAN 1 的 SVI 一個位址，給兩部電腦同一網絡的位址，然後雙向 ping。" }
  ],
  sections: [
    {
      id: "m02s01",
      title: { en: "Cisco IOS Access", zh: "進入 Cisco IOS" },
      objective: { en: "Explain how to access a Cisco IOS device for configuration purposes.", zh: "解釋如何進入 Cisco IOS 設備以便進行設定。" },
      diagram: "iosModes",
      caption: { en: "Console is local. SSH and Telnet arrive on VTY lines. AUX exists for a modem.", zh: "Console 是本地的。SSH 和 Telnet 由 VTY 線路進入。AUX 用於數據機。" },
      examTerms: [
        { en: "console", zh: "控制台" },
        { en: "VTY", zh: "虛擬終端" },
        { en: "SSH", zh: "安全外殼" },
        { en: "Telnet", zh: "Telnet" }
      ],
      blocks: [
        { type: "p", en: "Cisco routers and switches run IOS. You configure them from a command line. The way you reach that command line depends on whether you are sitting next to the device or coming across the network.", zh: "Cisco 路由器和交換器運行 IOS。你用命令行設定它們。你怎樣到達那個命令行，視乎你是坐在設備旁邊，還是從網絡遠端進來。" },
        { type: "ul", items: [
          { en: "Console uses a rollover cable or a USB console cable into the console port. It works even when the device has no IP address. Use it for first-time setup and for recovery.", zh: "Console 用反轉線或 USB console 線插入 console 埠。設備還沒有 IP 時也能用。第一次設定和搶救時用它。" },
          { en: "Virtual terminal lines, VTY, accept remote sessions. SSH on TCP 22 encrypts the session. Telnet on TCP 23 sends everything in clear text, including passwords.", zh: "虛擬終端線路 VTY 接受遠端連線。SSH 使用 TCP 22，會加密連線。Telnet 使用 TCP 23，包括密碼在內的內容都以明文傳送。" },
          { en: "AUX is an auxiliary port historically used with a modem for out-of-band access.", zh: "AUX 是輔助埠，傳統上配合數據機做頻外管理。" },
          { en: "A terminal program such as PuTTY talks to the console. Old serial settings are 9600 bits per second, 8 data bits, no parity, 1 stop bit, and no flow control.", zh: "PuTTY 這類終端程式用來連接 console。舊式串列設定是每秒 9600 位元、8 個數據位、無同位、1 個停止位、無流量控制。" }
        ]},
        { type: "callout", kind: "example", en: "The new switch in a shop has just been unboxed. It has no IP address, so Wi-Fi cannot reach it. You plug a console cable into the blue or USB console port and open a terminal. That is out-of-band access: it does not depend on the shop network.", zh: "店裡的新交換器剛拆箱，還沒有 IP，所以不能用網絡連它。你把 console 線插入藍色或 USB console 埠，再開啟終端程式。這是頻外管理：它不依賴店裡的網絡。" },
        { type: "callout", kind: "exam", en: "When a question says the password must not cross the network in clear text, choose SSH and reject Telnet.", zh: "題目說密碼不可以以明文穿過網絡時，選 SSH，不要選 Telnet。" }
      ],
      quiz: [
        { id: "m02s01q1", type: "mc", q: { en: "Which access method works before the switch has an IP address?", zh: "交換器還沒有 IP 位址時，哪一種進入方法仍然可用？" }, options: [
          { id: "a", en: "Console", zh: "Console" },
          { id: "b", en: "Telnet", zh: "Telnet" },
          { id: "c", en: "SSH", zh: "SSH" },
          { id: "d", en: "A web session to the switch IP", zh: "用瀏覽器開啟交換器 IP" }
        ], answer: "a", why: { en: "Console is a local cable. SSH, Telnet, and a browser all need network reachability and an address.", zh: "Console 是本地線。SSH、Telnet 和瀏覽器都需要網絡可達和一個位址。" } },
        { id: "m02s01q2", type: "mc", q: { en: "Which remote method encrypts the management session?", zh: "哪一種遠端方法會加密管理連線？" }, options: [
          { id: "a", en: "SSH", zh: "SSH" },
          { id: "b", en: "Telnet", zh: "Telnet" },
          { id: "c", en: "A banner", zh: "橫幅" },
          { id: "d", en: "A crossover cable between two PCs", zh: "兩部電腦之間的交叉線" }
        ], answer: "a", why: { en: "SSH encrypts. Telnet does not. A banner is only a message. A crossover cable is a medium, not a remote login method.", zh: "SSH 會加密。Telnet 不會。橫幅只是一則訊息。交叉線是媒介，不是遠端登入方法。" } },
        { id: "m02s01q3", type: "short", q: { en: "Which TCP port does SSH use?", zh: "SSH 使用哪一個 TCP 連接埠？" }, model: { en: "22", zh: "22" }, keywords: [["22"]], why: { en: "SSH is TCP 22. Telnet is TCP 23.", zh: "SSH 是 TCP 22。Telnet 是 TCP 23。" } }
      ]
    },
    {
      id: "m02s02",
      title: { en: "IOS Navigation", zh: "IOS 導覽" },
      objective: { en: "Explain how to navigate Cisco IOS to configure network devices.", zh: "解釋如何在 Cisco IOS 中移動，以便設定網絡設備。" },
      diagram: "iosModes",
      caption: { en: "enable, configure terminal, interface, and line move you deeper. exit steps back. end jumps to privileged EXEC.", zh: "enable、configure terminal、interface 和 line 會進入更深的模式。exit 退回上一層。end 直接回到特權 EXEC。" },
      examTerms: [
        { en: "user EXEC", zh: "使用者 EXEC" },
        { en: "privileged EXEC", zh: "特權 EXEC" },
        { en: "global configuration", zh: "全域設定" }
      ],
      blocks: [
        { type: "p", en: "IOS has modes. The prompt tells you where you are. You can only use the commands that belong to that mode.", zh: "IOS 有不同模式。提示符告訴你身在何處。你只能使用屬於該模式的指令。" },
        { type: "table", caption: { en: "Prompts", zh: "提示符" }, headers: [{ en: "Prompt", zh: "提示符" }, { en: "Mode", zh: "模式" }, { en: "How you got there", zh: "怎樣進入" }], rows: [
          ["Switch>", { en: "User EXEC", zh: "使用者 EXEC" }, { en: "Log in", zh: "登入" }],
          ["Switch#", { en: "Privileged EXEC", zh: "特權 EXEC" }, { en: "enable", zh: "enable" }],
          ["Switch(config)#", { en: "Global configuration", zh: "全域設定" }, { en: "configure terminal", zh: "configure terminal" }],
          ["Switch(config-if)#", { en: "Interface configuration", zh: "介面設定" }, { en: "interface vlan 1", zh: "interface vlan 1" }],
          ["Switch(config-line)#", { en: "Line configuration", zh: "線路設定" }, { en: "line console 0", zh: "line console 0" }]
        ]},
        { type: "ul", items: [
          { en: "User EXEC can do safe checks such as ping. It cannot show the full running configuration.", zh: "使用者 EXEC 可以做 ping 這類較安全的檢查。它不能顯示完整的執行中設定。" },
          { en: "Privileged EXEC can show the configuration, save it, and reload the device.", zh: "特權 EXEC 可以顯示設定、儲存設定，以及重新啟動設備。" },
          { en: "exit returns one level. end, or Ctrl+Z, returns to privileged EXEC from any configuration mode.", zh: "exit 退回一層。end 或 Ctrl+Z 從任何設定模式直接回到特權 EXEC。" },
          { en: "The question mark shows commands available in the current mode. Tab completes a unique keyword.", zh: "問號會顯示目前模式可用的指令。Tab 會補完唯一的關鍵字。" }
        ]},
        { type: "callout", kind: "example", en: "You type hostname at the Switch# prompt and IOS rejects it. Hostname belongs in global configuration. Type configure terminal first. The prompt becomes Switch(config)# and hostname is then legal.", zh: "你在 Switch# 輸入 hostname，IOS 會拒絕。hostname 屬於全域設定。先輸入 configure terminal。提示符變成 Switch(config)# 之後，hostname 才合法。" }
      ],
      quiz: [
        { id: "m02s02q1", type: "mc", q: { en: "Which prompt indicates global configuration mode?", zh: "哪一個提示符代表全域設定模式？" }, options: [
          { id: "a", en: "Switch>", zh: "Switch>" },
          { id: "b", en: "Switch#", zh: "Switch#" },
          { id: "c", en: "Switch(config)#", zh: "Switch(config)#" },
          { id: "d", en: "Switch(config-if)#", zh: "Switch(config-if)#" }
        ], answer: "c", why: { en: "(config)# is global. (config-if)# is an interface. > is user EXEC. # alone is privileged EXEC.", zh: "(config)# 是全域設定。(config-if)# 是介面。> 是使用者 EXEC。單獨的 # 是特權 EXEC。" } },
        { id: "m02s02q2", type: "mc", q: { en: "From interface configuration mode, which command returns directly to privileged EXEC?", zh: "在介面設定模式中，哪一條指令會直接回到特權 EXEC？" }, options: [
          { id: "a", en: "end", zh: "end" },
          { id: "b", en: "interface", zh: "interface" },
          { id: "c", en: "hostname", zh: "hostname" },
          { id: "d", en: "enable", zh: "enable" }
        ], answer: "a", why: { en: "end and Ctrl+Z jump to privileged EXEC. exit would only go back to global configuration.", zh: "end 和 Ctrl+Z 會跳到特權 EXEC。exit 只會退回全域設定。" } },
        { id: "m02s02q3", type: "short", q: { en: "Which command moves from user EXEC to privileged EXEC?", zh: "哪一條指令會由使用者 EXEC 進入特權 EXEC？" }, model: { en: "enable", zh: "enable" }, keywords: [["enable"]], why: { en: "The command is enable. disable returns to user EXEC.", zh: "指令是 enable。disable 會回到使用者 EXEC。" } }
      ]
    },
    {
      id: "m02s03",
      title: { en: "The Command Structure", zh: "指令結構" },
      objective: { en: "Describe the command structure of Cisco IOS software.", zh: "描述 Cisco IOS 軟件的指令結構。" },
      diagram: "cliFlow",
      caption: { en: "Help, shortcuts, and the difference between RAM and NVRAM.", zh: "說明、捷徑，以及 RAM 和 NVRAM 的分別。" },
      examTerms: [
        { en: "keyword", zh: "關鍵字" },
        { en: "argument", zh: "參數" },
        { en: "syntax", zh: "語法" },
        { en: "hotkey", zh: "快捷鍵" }
      ],
      blocks: [
        { type: "p", en: "An IOS command is a keyword plus any arguments the keyword needs. ping is a keyword. The IP address after it is an argument. IOS checks syntax before it runs the command.", zh: "一條 IOS 指令由關鍵字加上該關鍵字需要的參數組成。ping 是關鍵字。後面的 IP 位址是參數。IOS 在執行前會檢查語法。" },
        { type: "ul", items: [
          { en: "? lists commands. command ? lists what can come next. A caret (^) under an error message marks where IOS stopped understanding.", zh: "? 會列出指令。command ? 會列出下一個位置可以放什麼。錯誤訊息下方的 ^ 標出 IOS 在哪裡開始看不懂。" },
          { en: "You may shorten a keyword if the short form is unique in that mode. int g0/0/0 can mean interface GigabitEthernet0/0/0.", zh: "如果縮寫在該模式裡是唯一的，就可以縮短關鍵字。int g0/0/0 可以代表 interface GigabitEthernet0/0/0。" },
          { en: "Up arrow recalls the previous command. Ctrl+A goes to the start of the line. Ctrl+E goes to the end. Ctrl+Shift+6 stops a stuck ping or traceroute.", zh: "上箭咀叫回上一條指令。Ctrl+A 去到行首。Ctrl+E 去到行尾。Ctrl+Shift+6 可以停下卡住的 ping 或 traceroute。" },
          { en: "no in front of a command removes that setting. no hostname Server1 returns the default name.", zh: "指令前面加 no 會移除該設定。no hostname Server1 會回到預設名稱。" }
        ]},
        { type: "callout", kind: "example", en: "You type confg and IOS says it is ambiguous or invalid. Type con? and you may see configure and connect. Add enough letters to make it unique, or press Tab after configure.", zh: "你輸入 confg，IOS 會說它含糊或無效。輸入 con?，你可能看到 configure 和 connect。補足夠的字母讓它變得唯一，或在 configure 後按 Tab。" },
        { type: "callout", kind: "exam", en: "A keyword is defined by IOS. An argument is a value you supply, such as an address or a name.", zh: "關鍵字由 IOS 定義。參數是你提供的值，例如位址或名稱。" }
      ],
      quiz: [
        { id: "m02s03q1", type: "mc", q: { en: "In the command ping 192.168.1.1, what is 192.168.1.1?", zh: "在指令 ping 192.168.1.1 中，192.168.1.1 是什麼？" }, options: [
          { id: "a", en: "An argument", zh: "參數" },
          { id: "b", en: "A keyword only", zh: "只是關鍵字" },
          { id: "c", en: "A routing protocol", zh: "一種路由協定" },
          { id: "d", en: "An Ethernet FCS", zh: "乙太網 FCS" }
        ], answer: "a", why: { en: "ping is the keyword. The address is the argument you chose.", zh: "ping 是關鍵字。位址是你選擇的參數。" } },
        { id: "m02s03q2", type: "mc", q: { en: "Which keystroke combination stops a continuous ping?", zh: "哪一組按鍵可以停下連續的 ping？" }, options: [
          { id: "a", en: "Ctrl+Shift+6", zh: "Ctrl+Shift+6" },
          { id: "b", en: "Ctrl+A", zh: "Ctrl+A" },
          { id: "c", en: "Tab", zh: "Tab" },
          { id: "d", en: "The up arrow", zh: "上箭咀" }
        ], answer: "a", why: { en: "Ctrl+Shift+6 is the break sequence. Ctrl+A moves the cursor. Tab completes a word. The up arrow recalls history.", zh: "Ctrl+Shift+6 是中斷組合。Ctrl+A 移動游標。Tab 補完文字。上箭咀叫回歷史指令。" } },
        { id: "m02s03q3", type: "short", q: { en: "Which character do you type to display context-sensitive help?", zh: "輸入哪一個字元可以顯示隨上下文改變的說明？" }, model: { en: "?", zh: "?" }, keywords: [["?", "question mark", "問號"]], why: { en: "The question mark is IOS help. It changes according to the mode and the words already typed.", zh: "問號就是 IOS 的說明。它會按模式和你已經輸入的文字而改變。" } }
      ]
    },
    {
      id: "m02s04",
      title: { en: "Basic Device Configuration", zh: "設備基本設定" },
      objective: { en: "Configure a Cisco IOS device using the CLI.", zh: "使用 CLI 設定一部 Cisco IOS 設備。" },
      diagram: "iosModes",
      caption: { en: "Hostname, passwords, and the banner are global or line settings.", zh: "主機名稱、密碼和橫幅屬於全域或線路設定。" },
      examTerms: [
        { en: "hostname", zh: "主機名稱" },
        { en: "enable secret", zh: "enable secret" },
        { en: "banner MOTD", zh: "當日訊息橫幅" },
        { en: "service password-encryption", zh: "密碼加密服務" }
      ],
      blocks: [
        { type: "p", en: "A first configuration gives the device a name, protects privileged mode, protects the console and VTY lines, and shows a warning before login. Lab passwords such as cisco and class are for practice only.", zh: "第一次設定會給設備一個名稱，保護特權模式，保護 console 和 VTY 線路，並在登入前顯示警告。cisco 和 class 這類實驗密碼只可用於練習。" },
        { type: "cli", title: { en: "Basic switch hardening for a lab", zh: "實驗用的交換器基本加固" }, text: "enable\nconfigure terminal\nhostname S1\nenable secret class\nservice password-encryption\nbanner motd #Authorized access only.#\nline console 0\npassword cisco\nlogin\nlogging synchronous\nexec-timeout 5 0\nexit\nline vty 0 15\npassword cisco\nlogin\nexit" },
        { type: "ul", items: [
          { en: "enable secret stores a hash and overrides enable password if both exist. Use enable secret.", zh: "enable secret 會儲存雜湊。如果兩者都存在，它會覆蓋 enable password。請使用 enable secret。" },
          { en: "service password-encryption turns line passwords into weak type 7 text. It stops a casual glance. It is not strong encryption.", zh: "service password-encryption 會把線路密碼變成較弱的 type 7 文字。它防止被人隨眼看見，但不是強加密。" },
          { en: "The banner MOTD appears before login. The delimiter, # in the example, must not appear inside the message.", zh: "MOTD 橫幅在登入前出現。例子中的分隔符 # 不可以出現在訊息裡面。" },
          { en: "login on a line means a password is required. login local means use a local username database, which SSH needs.", zh: "線路上的 login 代表需要密碼。login local 代表使用本地用戶名稱資料庫，SSH 需要這個做法。" },
          { en: "exec-timeout 5 0 disconnects an idle session after 5 minutes and 0 seconds. exec-timeout 0 0 disables the timeout, which is a poor production choice.", zh: "exec-timeout 5 0 會在閒置 5 分 0 秒後斷開。exec-timeout 0 0 會關閉逾時，正式環境不應這樣做。" }
        ]},
        { type: "callout", kind: "example", en: "A shop switch named Sw1 tells the technician which device they are on. Without a hostname, every switch says Switch and a change can land on the wrong box.", zh: "一部名叫 Sw1 的店舖交換器，會告訴技術員自己在哪一部設備上。沒有主機名稱時，每部交換器都顯示 Switch，更改就可能落在錯誤的那一部。" },
        { type: "callout", kind: "warn", en: "Never reuse lab passwords on a real shop, school, or home router that faces the internet.", zh: "不要把實驗密碼用在真正面向互聯網的店舖、學校或家居路由器上。" }
      ],
      quiz: [
        { id: "m02s04q1", type: "mc", q: { en: "Which command protects privileged EXEC with a hashed password and is preferred over enable password?", zh: "哪一條指令會用雜湊密碼保護特權 EXEC，而且比 enable password 更應使用？" }, options: [
          { id: "a", en: "enable secret class", zh: "enable secret class" },
          { id: "b", en: "hostname S1", zh: "hostname S1" },
          { id: "c", en: "banner motd #Hi#", zh: "banner motd #Hi#" },
          { id: "d", en: "interface vlan 1", zh: "interface vlan 1" }
        ], answer: "a", why: { en: "enable secret is the hashed privileged password. hostname names the device. The banner is a message. interface vlan 1 enters the SVI.", zh: "enable secret 是經過雜湊的特權密碼。hostname 是設備名稱。橫幅是訊息。interface vlan 1 是進入 SVI。" } },
        { id: "m02s04q2", type: "mc", q: { en: "What does service password-encryption actually provide?", zh: "service password-encryption 實際上提供什麼？" }, options: [
          { id: "a", en: "Weak type 7 obfuscation of passwords that would otherwise be clear text", zh: "把原本明文的密碼做成較弱的 type 7 混淆" },
          { id: "b", en: "The strongest available protection, stronger than enable secret", zh: "目前最強的保護，比 enable secret 更強" },
          { id: "c", en: "Automatic SSH keys", zh: "自動產生 SSH 金鑰" },
          { id: "d", en: "A backup of the IOS image", zh: "IOS 映像檔的備份" }
        ], answer: "a", why: { en: "Type 7 is easily reversed. enable secret is the stronger protection for privileged mode.", zh: "Type 7 很容易被還原。特權模式較強的保護是 enable secret。" } },
        { id: "m02s04q3", type: "short", q: { en: "Which command sets the device name to S1?", zh: "哪一條指令會把設備名稱設為 S1？" }, model: { en: "hostname S1", zh: "hostname S1" }, keywords: [["hostname s1"]], why: { en: "The command is hostname followed by the name. It is used in global configuration.", zh: "指令是 hostname 後面加名稱。它在全域設定模式使用。" } }
      ]
    },
    {
      id: "m02s05",
      title: { en: "Save Configurations", zh: "儲存設定" },
      objective: { en: "Use IOS commands to save the running configuration.", zh: "使用 IOS 指令儲存執行中的設定。" },
      diagram: "cliFlow",
      caption: { en: "Running configuration lives in RAM. Startup configuration lives in NVRAM.", zh: "執行中設定放在 RAM。開機設定放在 NVRAM。" },
      examTerms: [
        { en: "running-config", zh: "執行中設定" },
        { en: "startup-config", zh: "開機設定" },
        { en: "NVRAM", zh: "NVRAM" },
        { en: "reload", zh: "重新載入" }
      ],
      blocks: [
        { type: "p", en: "The commands you just typed are in the running configuration in RAM. RAM forgets them when power is lost. Copy them to the startup configuration in NVRAM if they must survive a reload.", zh: "你剛剛輸入的指令在 RAM 的執行中設定裡。斷電後 RAM 會忘掉它們。如果它們要在重新開機後仍然存在，就要複製到 NVRAM 的開機設定。" },
        { type: "ul", items: [
          { en: "copy running-config startup-config is the command to learn. The older write memory does the same job.", zh: "要記住 copy running-config startup-config。較舊的 write memory 做同一件事。" },
          { en: "show running-config displays RAM. show startup-config displays NVRAM.", zh: "show running-config 顯示 RAM。show startup-config 顯示 NVRAM。" },
          { en: "reload restarts the device and loads the startup configuration.", zh: "reload 會重新啟動設備，並載入開機設定。" },
          { en: "erase startup-config deletes the saved configuration. After reload, the device starts like a new one. Use this only when you mean to wipe it.", zh: "erase startup-config 會刪除已儲存的設定。reload 之後，設備會像新機一樣啟動。只有你真的想清除時才使用。" },
          { en: "Flash stores the IOS image. ROM stores the bootstrap code. Do not confuse those with the configuration files.", zh: "Flash 存放 IOS 映像檔。ROM 存放開機程式。不要把它們和設定檔混淆。" }
        ]},
        { type: "callout", kind: "example", en: "You rename a switch during a lab and then trip the power strip. If you never copied running-config to startup-config, the name is gone and the switch says Switch again.", zh: "實驗時你改了交換器名稱，然後踢到電源排插。如果你沒有把 running-config 複製到 startup-config，名稱就消失，交換器又會顯示 Switch。" },
        { type: "callout", kind: "exam", en: "A change that works now but disappears after reload was made only in the running configuration.", zh: "一個現在有效、重新開機後消失的更改，代表它只存在於執行中設定。" }
      ],
      quiz: [
        { id: "m02s05q1", type: "mc", q: { en: "Where is the running configuration stored?", zh: "執行中設定存放在哪裡？" }, options: [
          { id: "a", en: "RAM", zh: "RAM" },
          { id: "b", en: "NVRAM", zh: "NVRAM" },
          { id: "c", en: "A paper label only", zh: "只在紙標籤上" },
          { id: "d", en: "The end user's browser", zh: "終端用戶的瀏覽器" }
        ], answer: "a", why: { en: "Running configuration is RAM. Startup configuration is NVRAM.", zh: "執行中設定在 RAM。開機設定在 NVRAM。" } },
        { id: "m02s05q2", type: "mc", q: { en: "Which command saves the active configuration so it is used at the next boot?", zh: "哪一條指令會儲存目前的設定，讓下次開機使用？" }, options: [
          { id: "a", en: "copy running-config startup-config", zh: "copy running-config startup-config" },
          { id: "b", en: "show ip interface brief", zh: "show ip interface brief" },
          { id: "c", en: "enable", zh: "enable" },
          { id: "d", en: "terminal no history", zh: "terminal no history" }
        ], answer: "a", why: { en: "copy running-config startup-config writes RAM to NVRAM. The other commands do not save the configuration.", zh: "copy running-config startup-config 會把 RAM 寫進 NVRAM。其他指令不會儲存設定。" } },
        { id: "m02s05q3", type: "short", q: { en: "Which show command displays the configuration that will be loaded after a reload?", zh: "哪一條 show 指令會顯示重新開機後將載入的設定？" }, model: { en: "show startup-config", zh: "show startup-config" }, keywords: [["show startup-config", "startup-config"]], why: { en: "startup-config is NVRAM. running-config is what is active right now.", zh: "startup-config 在 NVRAM。running-config 是現在正在使用的設定。" } }
      ]
    },
    {
      id: "m02s06",
      title: { en: "Ports and Addresses", zh: "連接埠與位址" },
      objective: { en: "Explain how devices communicate across network media.", zh: "解釋設備如何跨越網絡媒介通訊。" },
      diagram: "hostIp",
      caption: { en: "A switch forwards frames. Its own IP address is for management.", zh: "交換器轉發訊框。它自己的 IP 位址是用來管理的。" },
      examTerms: [
        { en: "SVI", zh: "交換虛擬介面" },
        { en: "physical interface", zh: "實體介面" },
        { en: "management address", zh: "管理位址" }
      ],
      blocks: [
        { type: "p", en: "A Layer 2 switch forwards frames using MAC addresses. It does not need an IP address to do that job. An IP address on a switch virtual interface lets you manage the switch remotely.", zh: "第二層交換器用 MAC 位址轉發訊框。做這件工作並不需要 IP 位址。交換虛擬介面上的 IP 位址，是讓你可以遠端管理交換器。" },
        { type: "ul", items: [
          { en: "Switch physical ports are usually ready to forward. They are not shut down by default.", zh: "交換器的實體連接埠通常已經可以轉發。它們預設不是關閉的。" },
          { en: "The virtual interface interface vlan 1 is a switch virtual interface, or SVI. It needs an IP address, a mask, and often no shutdown.", zh: "interface vlan 1 是交換虛擬介面，簡稱 SVI。它需要 IP 位址、遮罩，而且常常要 no shutdown。" },
          { en: "ip default-gateway on a Layer 2 switch tells the switch itself how to reach a remote manager. It does not become the gateway for the PCs.", zh: "第二層交換器上的 ip default-gateway 告訴交換器自己怎樣到達遠端管理員。它不會變成電腦的閘道。" },
          { en: "Each PC still needs its own IP address, mask, and default gateway. The gateway is the router, not the switch SVI, unless the switch is actually routing.", zh: "每部電腦仍然需要自己的 IP 位址、遮罩和預設閘道。閘道是路由器，不是交換器的 SVI，除非這部交換器真的在做路由。" }
        ]},
        { type: "callout", kind: "example", en: "The bookshop switch can forward sales traffic with no IP address at all. You still give VLAN 1 the address 192.168.10.2 so you can SSH to it from the counter PC. The PCs use 192.168.10.1, the router, as their gateway.", zh: "書店的交換器即使完全沒有 IP，也可以轉發銷售流量。你仍然給 VLAN 1 位址 192.168.10.2，以便從櫃檯電腦 SSH 進去。電腦的閘道是路由器 192.168.10.1。" },
        { type: "callout", kind: "exam", en: "If hosts can ping each other but you cannot SSH to the switch, check the SVI address and whether VLAN 1 is up. Their data traffic does not need that address.", zh: "如果主機可以互 ping，但你不能 SSH 到交換器，就檢查 SVI 位址以及 VLAN 1 是否啟動。它們的數據流量並不需要那個位址。" }
      ],
      quiz: [
        { id: "m02s06q1", type: "mc", q: { en: "Why would a Layer 2 switch be given an IP address?", zh: "為什麼要給第二層交換器一個 IP 位址？" }, options: [
          { id: "a", en: "So an administrator can manage it remotely", zh: "讓管理員可以遠端管理它" },
          { id: "b", en: "Because frames cannot be forwarded without an IP address", zh: "因為沒有 IP 位址就不能轉發訊框" },
          { id: "c", en: "To replace the default gateway on every PC", zh: "用來取代每部電腦的預設閘道" },
          { id: "d", en: "To assign the MAC addresses of the PCs", zh: "用來分配電腦的 MAC 位址" }
        ], answer: "a", why: { en: "Frame forwarding uses MAC addresses. The switch IP is for management. PCs keep their own gateway, which is the router.", zh: "轉發訊框使用 MAC 位址。交換器的 IP 用於管理。電腦仍然使用自己的閘道，也就是路由器。" } },
        { id: "m02s06q2", type: "mc", q: { en: "Which interface is an SVI on a switch?", zh: "交換器上哪一個介面是 SVI？" }, options: [
          { id: "a", en: "interface vlan 1", zh: "interface vlan 1" },
          { id: "b", en: "line console 0", zh: "line console 0" },
          { id: "c", en: "line vty 0 15", zh: "line vty 0 15" },
          { id: "d", en: "enable secret", zh: "enable secret" }
        ], answer: "a", why: { en: "interface vlan 1 is a virtual Layer 3 interface for the VLAN. Console and VTY are lines. enable secret is a password command.", zh: "interface vlan 1 是這個 VLAN 的虛擬第三層介面。Console 和 VTY 是線路。enable secret 是密碼指令。" } },
        { id: "m02s06q3", type: "short", q: { en: "What command, used on a Layer 2 switch, gives the switch a gateway for its own management traffic?", zh: "在第二層交換器上，哪一條指令會給交換器自己的管理流量一個閘道？" }, model: { en: "ip default-gateway 192.168.10.1", zh: "ip default-gateway 192.168.10.1" }, keywords: [["ip default-gateway"]], why: { en: "The command is ip default-gateway followed by the router address. It is not ip route on a pure Layer 2 switch.", zh: "指令是 ip default-gateway 後面加路由器位址。純第二層交換器不用 ip route。" } }
      ]
    },
    {
      id: "m02s07",
      title: { en: "Configure IP Addressing", zh: "設定 IP 定址" },
      objective: { en: "Configure a host device with an IP address.", zh: "為主機設定 IP 位址。" },
      diagram: "hostIp",
      caption: { en: "PC, switch SVI, and router interface must agree on the network.", zh: "電腦、交換器 SVI 和路由器介面必須屬於同一個網絡。" },
      examTerms: [
        { en: "subnet mask", zh: "子網絡遮罩" },
        { en: "default gateway", zh: "預設閘道" },
        { en: "DHCP", zh: "DHCP" },
        { en: "static address", zh: "靜態位址" }
      ],
      blocks: [
        { type: "p", en: "A host needs three IPv4 settings to talk beyond its own NIC: an address, a subnet mask, and a default gateway. It can learn them automatically from DHCP or you can type them.", zh: "一部主機要和自己的網卡以外的世界通訊，需要三項 IPv4 設定：位址、子網絡遮罩和預設閘道。它可以由 DHCP 自動取得，也可以由你人手輸入。" },
        { type: "cli", title: { en: "Switch SVI", zh: "交換器 SVI" }, text: "interface vlan 1\nip address 192.168.10.2 255.255.255.0\nno shutdown\nexit\nip default-gateway 192.168.10.1" },
        { type: "ul", items: [
          { en: "On a Windows PC, ipconfig /all shows the address, mask, gateway, and DNS servers.", zh: "在 Windows 電腦上，ipconfig /all 會顯示位址、遮罩、閘道和 DNS 伺服器。" },
          { en: "In Packet Tracer, open the PC Desktop tab, then IP Configuration. Static means you type the values. DHCP means the server provides them.", zh: "在 Packet Tracer 打開電腦的 Desktop，再選 IP Configuration。Static 是人手輸入。DHCP 是由伺服器提供。" },
          { en: "Two hosts in the same LAN must have different addresses and the same mask. 192.168.10.10/24 and 192.168.10.11/24 can talk locally.", zh: "同一個區域網的兩部主機必須有不同位址和相同遮罩。192.168.10.10/24 和 192.168.10.11/24 可以在本地通訊。" },
          { en: "The default gateway must be an address in the same network as the host. For 192.168.10.10/24, 192.168.10.1 is a possible gateway. 192.168.20.1 is not.", zh: "預設閘道必須和主機在同一個網絡。對 192.168.10.10/24 來說，192.168.10.1 可以是閘道。192.168.20.1 不是。" }
        ]},
        { type: "callout", kind: "example", en: "The counter PC is 192.168.10.10, mask 255.255.255.0, gateway 192.168.10.1. The card reader is 192.168.10.11 with the same mask and gateway. They can ping each other even if the internet is down, because that ping stays on the LAN.", zh: "櫃檯電腦是 192.168.10.10，遮罩 255.255.255.0，閘道 192.168.10.1。讀卡機是 192.168.10.11，遮罩和閘道相同。即使互聯網中斷，它們仍可互 ping，因為這個 ping 留在區域網內。" }
      ],
      quiz: [
        { id: "m02s07q1", type: "mc", q: { en: "A PC is 192.168.10.10 255.255.255.0. Which default gateway is in the same network?", zh: "一部電腦是 192.168.10.10 255.255.255.0。哪一個預設閘道和它在同一個網絡？" }, options: [
          { id: "a", en: "192.168.10.1", zh: "192.168.10.1" },
          { id: "b", en: "192.168.11.1", zh: "192.168.11.1" },
          { id: "c", en: "10.0.0.1", zh: "10.0.0.1" },
          { id: "d", en: "172.16.10.1", zh: "172.16.10.1" }
        ], answer: "a", why: { en: "With mask 255.255.255.0, the first three octets must match. Only 192.168.10.1 is in 192.168.10.0/24.", zh: "遮罩是 255.255.255.0 時，前三個位元組必須相同。只有 192.168.10.1 在 192.168.10.0/24 裡面。" } },
        { id: "m02s07q2", type: "mc", q: { en: "Which Windows command shows the mask and default gateway?", zh: "哪一條 Windows 指令會顯示遮罩和預設閘道？" }, options: [
          { id: "a", en: "ipconfig /all", zh: "ipconfig /all" },
          { id: "b", en: "hostname S1", zh: "hostname S1" },
          { id: "c", en: "copy running-config startup-config", zh: "copy running-config startup-config" },
          { id: "d", en: "enable secret class", zh: "enable secret class" }
        ], answer: "a", why: { en: "ipconfig /all is the host command. The others are IOS configuration commands.", zh: "ipconfig /all 是主機指令。其他是 IOS 設定指令。" } },
        { id: "m02s07q3", type: "short", q: { en: "Name the three IPv4 values a host needs for remote communication.", zh: "說出主機要和遠端通訊時需要的三項 IPv4 資料。" }, model: { en: "IP address, subnet mask, and default gateway.", zh: "IP 位址、子網絡遮罩和預設閘道。" }, keywords: [["address", "位址"], ["mask", "遮罩"], ["gateway", "閘道"]], why: { en: "All three are required. DNS is also useful for names, but the addressing trio is address, mask, and gateway.", zh: "三項都需要。DNS 對名稱也有用，但定址的三項是位址、遮罩和閘道。" } }
      ]
    },
    {
      id: "m02s08",
      title: { en: "Verify Connectivity", zh: "驗證連通" },
      objective: { en: "Verify connectivity between two end devices.", zh: "驗證兩部終端之間的連通。" },
      diagram: "icmp",
      caption: { en: "Test yourself, your NIC, your gateway, then a remote address.", zh: "先測自己、再測網卡、再測閘道，然後才測遠端位址。" },
      examTerms: [
        { en: "ping", zh: "ping" },
        { en: "link light", zh: "連線燈" },
        { en: "ICMP", zh: "ICMP" }
      ],
      blocks: [
        { type: "p", en: "Verification means you prove each piece before blaming the whole network. Look at the link light, check the address, ping the local host, ping the gateway, then ping a remote address.", zh: "驗證是指你先證明每一部分，再判斷整個網絡。先看連線燈，檢查位址，ping 本地主機，ping 閘道，然後才 ping 遠端位址。" },
        { type: "ol", items: [
          { en: "Link lights on the PC and the switch mean the cable and ports are electrically or optically up.", zh: "電腦和交換器上的連線燈，代表線和連接埠在電氣或光學上已經起來。" },
          { en: "ipconfig confirms the address, mask, and gateway you think you configured.", zh: "ipconfig 用來確認位址、遮罩和閘道是否和你以為的設定一樣。" },
          { en: "ping to another host in the same network tests the LAN. It does not require the default gateway to be correct.", zh: "ping 同一網絡的另一部主機是在測試區域網。這不要求預設閘道正確。" },
          { en: "ping to the gateway tests the path to the router.", zh: "ping 閘道是在測試去到路由器的路徑。" },
          { en: "ping to a remote IP tests routing beyond the gateway. A failure only at this step points past the local LAN.", zh: "ping 遠端 IP 是在測試閘道以外的路由。只有這一步失敗，問題就在本地區域網之外。" }
        ]},
        { type: "callout", kind: "example", en: "The card reader cannot open the bank page. It can ping the till beside it. It cannot ping 192.168.10.1. The LAN works. The path to the router does not. Check the gateway address and the router interface.", zh: "讀卡機打不開銀行頁面。它可以 ping 旁邊的收銀機，但不能 ping 192.168.10.1。區域網是正常的。去到路由器的路徑不正常。檢查閘道位址和路由器介面。" },
        { type: "callout", kind: "lab", en: "On the switch, show ip interface brief should show VLAN 1 as up/up with the address you configured. administratively down means you still need no shutdown.", zh: "在交換器上，show ip interface brief 應顯示 VLAN 1 是 up/up，並且有你設定的位址。administratively down 代表你還需要 no shutdown。" }
      ],
      quiz: [
        { id: "m02s08q1", type: "mc", q: { en: "Two PCs on the same switch can ping each other, but neither can ping the router. Which statement is supported?", zh: "同一部交換器上的兩部電腦可以互 ping，但都不能 ping 路由器。哪一項判斷有依據？" }, options: [
          { id: "a", en: "The local LAN between the PCs works, and the path to the router needs checking", zh: "兩部電腦之間的本地區域網正常，去路由器的路徑需要檢查" },
          { id: "b", en: "Both PC network stacks are completely broken", zh: "兩部電腦的網絡堆疊完全壞了" },
          { id: "c", en: "The switch cannot forward any frames", zh: "交換器完全不能轉發訊框" },
          { id: "d", en: "DNS is the only possible fault", zh: "唯一可能的故障是 DNS" }
        ], answer: "a", why: { en: "A successful local ping shows the PCs and the switch can forward frames. The failed gateway ping moves the search to the router address, cable, or interface.", zh: "本地 ping 成功，代表電腦和交換器可以轉發訊框。閘道 ping 失敗，就把查找範圍移到路由器位址、線路或介面。" } },
        { id: "m02s08q2", type: "mc", q: { en: "show ip interface brief lists an SVI as administratively down. What is missing?", zh: "show ip interface brief 顯示一個 SVI 是 administratively down。缺少了什麼？" }, options: [
          { id: "a", en: "no shutdown on that interface", zh: "在該介面執行 no shutdown" },
          { id: "b", en: "A longer hostname", zh: "一個更長的主機名稱" },
          { id: "c", en: "Telnet instead of SSH", zh: "用 Telnet 取代 SSH" },
          { id: "d", en: "A bus topology", zh: "匯流排拓撲" }
        ], answer: "a", why: { en: "administratively down means the interface was left shutdown. no shutdown brings it up.", zh: "administratively down 代表介面仍是 shutdown。no shutdown 會把它開啟。" } },
        { id: "m02s08q3", type: "long", q: { en: "PC1 can ping PC2 on the same LAN. PC1 cannot ping 8.8.8.8. PC1 also cannot ping its default gateway. Describe the next two checks and what each result would mean.", zh: "PC1 可以 ping 同一區域網的 PC2。PC1 不能 ping 8.8.8.8，也不能 ping 自己的預設閘道。描述接下來的兩項檢查，以及每種結果代表什麼。" }, model: { en: "Check ipconfig and confirm the gateway is an address in PC1's own subnet. Then check that the router interface for that LAN is up and has that gateway address. If the gateway IP on the PC is outside the subnet, fix the PC. If the gateway IP is correct but does not answer, check the router cable, address, and no shutdown.", zh: "先用 ipconfig 確認閘道位址位於 PC1 自己的子網絡。再檢查路由器對應這個區域網的介面是否啟動，以及是否使用這個閘道位址。如果電腦上的閘道不在同一子網絡，就改電腦。如果閘道位址正確但沒有回應，就檢查路由器的線、位址和 no shutdown。" }, points: [
          { en: "Checks the PC gateway against the subnet.", zh: "檢查電腦的閘道是否在同一子網絡。" },
          { en: "Checks the router interface address and status.", zh: "檢查路由器介面的位址和狀態。" },
          { en: "Explains how the two results point to different faults.", zh: "解釋兩種結果會指向不同的故障。" }
        ], why: { en: "Local success plus gateway failure keeps the fault between the PCs and the router. Do not start by reinstalling applications.", zh: "本地成功加上閘道失敗，故障就在電腦和路由器之間。不要一開始就重裝應用程式。" } }
      ]
    }
  ]
});

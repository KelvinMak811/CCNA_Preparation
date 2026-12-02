window.CCNA_MODULES = window.CCNA_MODULES || [];
window.CCNA_MODULES.push({
  id: "m16",
  num: 16,
  group: 6,
  title: { en: "Network Security Fundamentals", zh: "網絡安全基礎" },
  objective: { en: "Configure switches and routers with device hardening features.", zh: "用設備加固功能設定交換器和路由器。" },
  labs: [
    { id: "m16l1", en: "Harden a switch: enable secret, SSH only, banner, exec-timeout, and shutdown of unused ports. Try Telnet and confirm it fails.", zh: "加固一部交換器：enable secret、只允許 SSH、橫幅、exec-timeout，以及關閉未使用的埠。嘗試 Telnet 並確認它失敗。" }
  ],
  sections: [
    {
      id: "m16s01",
      title: { en: "Security Threats and Vulnerabilities", zh: "安全威脅與漏洞" },
      objective: { en: "Explain why basic security measures are necessary on network devices.", zh: "解釋為什麼網絡設備需要基本安全措施。" },
      diagram: "security",
      caption: { en: "A threat exploits a vulnerability. Reduce both.", zh: "威脅利用漏洞。兩邊都要減少。" },
      examTerms: [{ en: "threat", zh: "威脅" }, { en: "vulnerability", zh: "漏洞" }, { en: "risk", zh: "風險" }, { en: "exploit", zh: "利用" }],
      blocks: [
        { type: "ul", items: [
          { en: "A vulnerability is a weakness: an open Telnet port, a default password, or an unpatched system.", zh: "漏洞是弱點：一個開放的 Telnet 埠、一個預設密碼，或一個未修補的系統。" },
          { en: "A threat is a possible danger: malware, a thief, or a fire. An exploit is the method that uses the weakness.", zh: "威脅是可能的危險：惡意軟件、盜竊或火災。利用是使用該弱點的方法。" },
          { en: "Risk is the chance that a threat will exploit a vulnerability and cause harm.", zh: "風險是威脅利用漏洞並造成傷害的機會。" },
          { en: "Physical security matters. A router in an unlocked corridor can be factory-reset by anyone who can reach the console.", zh: "實體安全很重要。走廊裡沒有上鎖的路由器，任何能碰到 console 的人都可以把它回復原廠。" },
          { en: "CIA: confidentiality, integrity, and availability. Encryption supports confidentiality. Hashes and change control support integrity. Redundancy and backups support availability.", zh: "CIA：保密性、完整性和可用性。加密支援保密性。雜湊和變更管制支援完整性。冗餘和備份支援可用性。" }
        ]},
        { type: "callout", kind: "example", en: "The bookshop router password is still cisco. That is a vulnerability. A customer who joins guest Wi-Fi and tries that password is a threat. Changing the password and separating the guest LAN reduces the risk.", zh: "書店路由器的密碼仍然是 cisco。這是漏洞。一個加入訪客 Wi-Fi 並嘗試該密碼的顧客是威脅。更改密碼並分開訪客區域網可以降低風險。" }
      ],
      quiz: [
        { id: "m16s01q1", type: "mc", q: { en: "An unchanged default password is best described as what?", zh: "一個沒有更改的預設密碼最好描述為什麼？" }, options: [
          { id: "a", en: "A vulnerability", zh: "漏洞" }, { id: "b", en: "A routing protocol", zh: "一種路由協定" }, { id: "c", en: "A fiber core", zh: "光纖纖芯" }, { id: "d", en: "An IPv6 hextet", zh: "一個 IPv6 hextet" }
        ], answer: "a", why: { en: "A weakness an attacker can use is a vulnerability. The attacker is the threat.", zh: "攻擊者可以利用的弱點是漏洞。攻擊者是威脅。" } },
        { id: "m16s01q2", type: "mc", q: { en: "Which security goal is about keeping data private?", zh: "哪一個安全目標是關於保持數據私密？" }, options: [
          { id: "a", en: "Confidentiality", zh: "保密性" }, { id: "b", en: "Throughput", zh: "吞吐量" }, { id: "c", en: "Attenuation", zh: "衰減" }, { id: "d", en: "Cut-through forwarding", zh: "快速轉發" }
        ], answer: "a", why: { en: "Confidentiality is privacy. Integrity is correctness. Availability is being reachable.", zh: "保密性是私密。完整性是正確。可用性是可以到達。" } },
        { id: "m16s01q3", type: "short", q: { en: "Name the three letters of the CIA triad and their words.", zh: "說出 CIA 三項的英文。" }, model: { en: "Confidentiality, integrity, and availability.", zh: "Confidentiality、integrity 和 availability，即保密性、完整性和可用性。" }, keywords: [["confidential", "保密"], ["integrity", "完整"], ["availability", "可用"]], why: { en: "These three goals organize almost every security answer in this module.", zh: "這三個目標組織了這一課題幾乎所有安全答案。" } }
      ]
    },
    {
      id: "m16s02",
      title: { en: "Network Attacks", zh: "網絡攻擊" },
      objective: { en: "Identify security vulnerabilities and common attacks.", zh: "辨認安全漏洞和常見攻擊。" },
      diagram: "security",
      caption: { en: "Attacks may target people, software, or the network path.", zh: "攻擊可以針對人、軟件或網絡路徑。" },
      examTerms: [{ en: "phishing", zh: "釣魚" }, { en: "DoS", zh: "阻斷服務" }, { en: "DDoS", zh: "分散式阻斷服務" }, { en: "spoofing", zh: "欺騙" }],
      blocks: [
        { type: "ul", items: [
          { en: "Malware includes viruses that need a host file, worms that spread by themselves, and Trojan horses that pretend to be useful.", zh: "惡意軟件包括需要宿主檔案的病毒、會自己擴散的蠕蟲，以及假裝有用的木馬。" },
          { en: "Phishing tricks a person, often by a fake message. Spear phishing is aimed at one chosen person.", zh: "釣魚欺騙一個人，通常用假訊息。魚叉式釣魚針對一個選定的人。" },
          { en: "A denial-of-service attack, DoS, tries to exhaust a service. DDoS does it from many sources.", zh: "阻斷服務攻擊 DoS 試圖耗盡一個服務。DDoS 從很多來源同時進行。" },
          { en: "Spoofing forges a source address. A man-in-the-middle attack sits on the path and can read or change traffic.", zh: "欺騙會偽造來源位址。中間人攻擊坐在路徑上，可以讀取或更改流量。" },
          { en: "Password attacks guess or reuse stolen passwords. Reconnaissance scans a network before a larger attack.", zh: "密碼攻擊猜測或重用被盜的密碼。偵察會在更大的攻擊之前掃描網絡。" },
          { en: "ARP spoofing answers an ARP request with the wrong MAC so traffic is redirected on the LAN.", zh: "ARP 欺騙用錯誤的 MAC 回答 ARP 請求，使區域網上的流量被導向別處。" }
        ]},
        { type: "callout", kind: "example", en: "A message says your Octopus or bank account will close unless you open a link today. The network is fine. The attack is phishing, and the vulnerability is a person in a hurry.", zh: "一則訊息說你的八達通或銀行帳戶今天不打開連結就會關閉。網絡是正常的。攻擊是釣魚，漏洞是一個趕時間的人。" }
      ],
      quiz: [
        { id: "m16s02q1", type: "mc", q: { en: "Which attack floods a service from many computers?", zh: "哪一種攻擊從很多電腦淹沒一個服務？" }, options: [
          { id: "a", en: "DDoS", zh: "DDoS" }, { id: "b", en: "A straight-through cable", zh: "直連線" }, { id: "c", en: "SLAAC", zh: "SLAAC" }, { id: "d", en: "Store-and-forward", zh: "儲存轉發" }
        ], answer: "a", why: { en: "Distributed denial of service uses many sources. A single-source flood is DoS.", zh: "分散式阻斷服務使用很多來源。單一來源的淹沒是 DoS。" } },
        { id: "m16s02q2", type: "mc", q: { en: "Which malware spreads across a network by itself?", zh: "哪一種惡意軟件會自己在網絡上擴散？" }, options: [
          { id: "a", en: "Worm", zh: "蠕蟲" }, { id: "b", en: "A banner", zh: "橫幅" }, { id: "c", en: "A /64 prefix", zh: "一個 /64 前綴" }, { id: "d", en: "An IMAP mailbox", zh: "一個 IMAP 郵箱" }
        ], answer: "a", why: { en: "A worm self-propagates. A virus needs a host file and usually a user action. A Trojan disguises itself.", zh: "蠕蟲會自我傳播。病毒需要宿主檔案，通常也需要用戶動作。木馬會偽裝自己。" } },
        { id: "m16s02q3", type: "short", q: { en: "What attack forges an address to pretend to be someone else?", zh: "哪一種攻擊會偽造位址來假裝是別人？" }, model: { en: "Spoofing.", zh: "欺騙，spoofing。" }, keywords: [["spoof", "欺騙"]], why: { en: "IP spoofing and MAC spoofing both forge a source identity.", zh: "IP 欺騙和 MAC 欺騙都會偽造來源身份。" } }
      ]
    },
    {
      id: "m16s03",
      title: { en: "Network Attack Mitigation", zh: "緩解網絡攻擊" },
      objective: { en: "Identify general techniques to mitigate security attacks.", zh: "辨認緩解安全攻擊的一般技術。" },
      diagram: "security",
      caption: { en: "No single control is enough. Use several layers.", zh: "沒有單一控制是足夠的。要使用多層。" },
      examTerms: [{ en: "mitigation", zh: "緩解" }, { en: "firewall", zh: "防火牆" }, { en: "patch", zh: "修補" }, { en: "backup", zh: "備份" }],
      blocks: [
        { type: "ul", items: [
          { en: "Keep systems updated so known vulnerabilities are patched.", zh: "保持系統更新，讓已知漏洞被修補。" },
          { en: "Use a firewall to allow only required traffic. A host firewall and a network firewall are both useful.", zh: "使用防火牆，只允許需要的流量。主機防火牆和網絡防火牆都有用。" },
          { en: "Use strong, unique passwords and multi-factor authentication where it is available.", zh: "使用強而獨特的密碼，並在可用的地方使用多因素驗證。" },
          { en: "Encrypt sensitive data in transit with HTTPS, SSH, or a VPN. Do not use Telnet or plain FTP for secrets.", zh: "用 HTTPS、SSH 或 VPN 加密傳輸中的敏感數據。不要用 Telnet 或普通 FTP 傳秘密。" },
          { en: "Back up important data and test the restore. A backup you have never restored is only a hope.", zh: "備份重要數據並測試還原。一個從未還原過的備份只是一個希望。" },
          { en: "Train people to recognize phishing. Technology does not read every message for them.", zh: "訓練人們辨認釣魚。技術不會替他們讀懂每一則訊息。" },
          { en: "Disable unused services and ports so there is less to attack.", zh: "關閉未使用的服務和連接埠，減少可以被攻擊的地方。" }
        ]},
        { type: "callout", kind: "example", en: "The bookshop uses WPA2 on Wi-Fi, a separate guest subnet, SSH instead of Telnet, automatic updates on the till PC, and a weekly backup of sales files. None of these alone is the whole defense.", zh: "書店在 Wi-Fi 使用 WPA2、獨立的訪客子網絡、用 SSH 取代 Telnet、收銀電腦自動更新，以及每週備份銷售檔案。這些沒有一項單獨構成全部防禦。" }
      ],
      quiz: [
        { id: "m16s03q1", type: "mc", q: { en: "Which control most directly reduces the chance that a known software bug can be exploited?", zh: "哪一種控制最直接降低已知軟件錯誤被利用的機會？" }, options: [
          { id: "a", en: "Installing updates and patches", zh: "安裝更新和修補" },
          { id: "b", en: "Using a longer hostname", zh: "使用更長的主機名稱" },
          { id: "c", en: "Changing the Ethernet preamble", zh: "更改乙太網前導碼" },
          { id: "d", en: "Adding more hubs", zh: "增加更多集線器" }
        ], answer: "a", why: { en: "Patches close known vulnerabilities. Hostnames, preambles, and hubs do not fix software bugs.", zh: "修補關閉已知漏洞。主機名稱、前導碼和集線器不會修復軟件錯誤。" } },
        { id: "m16s03q2", type: "mc", q: { en: "Why keep a tested backup?", zh: "為什麼要保留一個測試過的備份？" }, options: [
          { id: "a", en: "It supports availability after ransomware or a failed device", zh: "它在勒索軟件或設備故障後支援可用性" },
          { id: "b", en: "It replaces the need for passwords", zh: "它取代了對密碼的需要" },
          { id: "c", en: "It assigns IPv6 prefixes", zh: "它分配 IPv6 前綴" },
          { id: "d", en: "It forwards frames faster than a switch", zh: "它比交換器更快地轉發訊框" }
        ], answer: "a", why: { en: "A backup lets you recover data and service. It does not authenticate users or route packets.", zh: "備份讓你可以恢復數據和服務。它不會驗證用戶，也不會路由封包。" } },
        { id: "m16s03q3", type: "short", q: { en: "Name one encrypted replacement for Telnet.", zh: "說出一個可以取代 Telnet 的加密方法。" }, model: { en: "SSH.", zh: "SSH。" }, keywords: [["ssh"]], why: { en: "SSH encrypts remote command-line access. Telnet does not.", zh: "SSH 加密遠端命令行存取。Telnet 不會。" } }
      ]
    },
    {
      id: "m16s04",
      title: { en: "Device Security", zh: "設備安全" },
      objective: { en: "Configure network devices with hardening features to mitigate threats.", zh: "設定網絡設備的加固功能以緩解威脅。" },
      diagram: "cliFlow",
      caption: { en: "Passwords, SSH, timeouts, and unused ports are the basic hardening set.", zh: "密碼、SSH、逾時和未使用的埠是基本加固組合。" },
      examTerms: [{ en: "hardening", zh: "加固" }, { en: "exec-timeout", zh: "exec-timeout" }, { en: "login block-for", zh: "login block-for" }],
      blocks: [
        { type: "cli", title: { en: "A practical hardening set", zh: "一套實用的加固設定" }, text: "enable secret class\nservice password-encryption\nbanner motd #Authorized access only.#\nlogin block-for 120 attempts 3 within 60\nline console 0\nexec-timeout 5 0\nlogin local\nline vty 0 4\nexec-timeout 5 0\ntransport input ssh\nlogin local\ninterface range FastEthernet0/2 - 24\nshutdown" },
        { type: "ul", items: [
          { en: "enable secret protects privileged mode with a hash. service password-encryption only hides line passwords with weak type 7.", zh: "enable secret 用雜湊保護特權模式。service password-encryption 只用較弱的 type 7 隱藏線路密碼。" },
          { en: "login block-for 120 attempts 3 within 60 waits 120 seconds after 3 failed logins inside 60 seconds.", zh: "login block-for 120 attempts 3 within 60 會在 60 秒內失敗 3 次後，等候 120 秒。" },
          { en: "exec-timeout 5 0 disconnects an idle session after 5 minutes. On VTY and console, this limits an abandoned login.", zh: "exec-timeout 5 0 會在閒置 5 分鐘後斷開。在 VTY 和 console 上，這限制被留下的登入。" },
          { en: "Shut down unused switch ports so a stranger cannot plug in and join the VLAN.", zh: "關閉未使用的交換器連接埠，陌生人就不能插上並加入 VLAN。" },
          { en: "Use SSH, a banner that says access is authorized only, and a local username. The banner is not encryption. It is a warning.", zh: "使用 SSH、一則只允許授權存取的橫幅，以及本地用戶名稱。橫幅不是加密。它是警告。" },
          { en: "Port security, which limits MAC addresses on a port, is developed further in the next course. Shutdown of unused ports is the step to master now.", zh: "連接埠安全會限制一個埠上的 MAC 位址，下一科會再深入。現在要掌握的是關閉未使用的埠。" }
        ]},
        { type: "callout", kind: "warn", en: "Do not lock yourself out. Configure SSH and test it before you remove the console password or reload a remote device.", zh: "不要把自己鎖在外面。在移除 console 密碼或重新啟動遠端設備之前，先設定 SSH 並測試它。" }
      ],
      quiz: [
        { id: "m16s04q1", type: "mc", q: { en: "Which command set limits remote command-line access to encrypted sessions?", zh: "哪一組指令把遠端命令行存取限制為加密會話？" }, options: [
          { id: "a", en: "transport input ssh and login local", zh: "transport input ssh 和 login local" },
          { id: "b", en: "transport input telnet and no password", zh: "transport input telnet 和不設密碼" },
          { id: "c", en: "description Secure", zh: "description Secure" },
          { id: "d", en: "speed 10", zh: "speed 10" }
        ], answer: "a", why: { en: "transport input ssh refuses Telnet. login local uses the local user database.", zh: "transport input ssh 拒絕 Telnet。login local 使用本地用戶資料庫。" } },
        { id: "m16s04q2", type: "mc", q: { en: "Why shut down unused switch ports?", zh: "為什麼要關閉未使用的交換器連接埠？" }, options: [
          { id: "a", en: "So an unknown device cannot join the network by plugging in", zh: "讓不明設備不能靠插線加入網絡" },
          { id: "b", en: "To increase the IPv4 TTL", zh: "為了增加 IPv4 TTL" },
          { id: "c", en: "To create a /64 automatically", zh: "為了自動建立 /64" },
          { id: "d", en: "To enable Telnet", zh: "為了啟用 Telnet" }
        ], answer: "a", why: { en: "An open port is an invitation. Shutdown is a basic physical and data-link control.", zh: "一個開著的埠是邀請。Shutdown 是基本的實體和資料鏈路控制。" } },
        { id: "m16s04q3", type: "short", q: { en: "What does exec-timeout 5 0 do?", zh: "exec-timeout 5 0 做什麼？" }, model: { en: "It disconnects the session after 5 minutes and 0 seconds of inactivity.", zh: "它會在閒置 5 分 0 秒後斷開會話。" }, keywords: [["5", "五"], ["idle", "閒置", "inactiv", "斷"]], why: { en: "The two numbers are minutes and seconds. 0 0 would mean never time out.", zh: "兩個數字是分鐘和秒。0 0 代表永不逾時。" } }
      ]
    }
  ]
});

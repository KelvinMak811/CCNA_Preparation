(function () {
  const T = window.CCNA_TEACH = window.CCNA_TEACH || {};
  const step = (en, zh, bodyEn, bodyZh) => ({ title: { en, zh }, body: { en: bodyEn, zh: bodyZh } });

  T.m01s01 = [
    step("Start from one meal", "由一頓飯開始",
      "You tap a food app. The phone is a host: it creates a message. The home Wi-Fi, the router, the ISP, and the restaurant system form a path. A network is any group of hosts that can exchange data. The internet is not one cable. It is a worldwide collection of networks joined together.",
      "你在外賣程式按一下。手機是主機，它產生一則訊息。家居 Wi-Fi、路由器、互聯網供應商和餐廳系統組成一條路徑。網絡就是一組可以交換數據的主機。互聯網不是一條線，而是全球很多網絡接在一起。"),
    step("What the user sees", "用戶看見的和網絡做的",
      "You see a button and a map. The network's job is only to deliver the data to the right host. If the phone is fine but the order never arrives, the failure is on the path, not in the screen.",
      "你看見的是按鈕和地圖。網絡的工作只是把數據送到正確的主機。手機沒壞而訂單沒有到達，故障在路徑上，不在螢幕上。"),
    step("The exam sentence", "考試要的那一句",
      "When a question asks what the internet is, choose a worldwide collection of interconnected networks. One cafe Wi-Fi is only a LAN, one small piece of that collection.",
      "題目問互聯網是什麼，就選「全球互相連接的網絡的集合」。一間咖啡店的 Wi-Fi 只是區域網，是這個集合裡的一小塊。")
  ];

  T.m01s02 = [
    step("Three boxes", "三個箱子",
      "Every network drawing has three kinds of things. End devices create or use data: a till, a phone, a printer, a camera, a server. Intermediary devices move that data: switch, router, access point, firewall. Media carry the bits: copper, fiber, or radio.",
      "每張網絡圖都有三類東西。終端設備產生或使用數據：收銀機、手機、打印機、鏡頭、伺服器。中介設備搬運數據：交換器、路由器、接入點、防火牆。媒介運載位元：銅纜、光纖或無線電波。"),
    step("Client and server are roles", "客戶端和伺服器是角色",
      "A client asks. A server answers. The same PC can be a client when it opens a web page and a server when it shares a file. Do not treat the words as two permanent kinds of hardware.",
      "客戶端提出要求，伺服器作出回應。同一部電腦開網頁時是客戶端，分享檔案時可以是伺服器。不要把它們看成兩種永遠固定的硬件。"),
    step("Switch, router, access point", "交換器、路由器、接入點",
      "A switch joins devices on one local network and forwards Ethernet frames. A router joins different networks and forwards IP packets. An access point lets Wi-Fi clients reach the wired network. A firewall decides which traffic may pass.",
      "交換器連接同一個本地網絡，轉發乙太網訊框。路由器連接不同網絡，轉發 IP 封包。接入點讓 Wi-Fi 客戶端接到有線網絡。防火牆決定哪些流量可以通過。"),
    step("Walk the bookshop", "走一遍書店",
      "In a Mong Kok bookshop the till and the card reader are end devices. The switch under the counter is an intermediary. The cable is the medium. The router is the intermediary that can reach the bank.",
      "旺角書店的收銀機和讀卡機是終端。櫃檯下的交換器是中介設備。線是媒介。路由器是能夠到達銀行的中介設備。")
  ];

  T.m01s03 = [
    step("A map, not the room", "圖不是房間本身",
      "A topology is how devices and links are arranged. A diagram uses simple icons so another person can see the plan without opening the cabinet. Physical topology is where the cables sit. Logical topology is how the data actually flows. Wi-Fi can look like a star around an access point while the radio channel is shared like a bus.",
      "拓撲是設備和連線怎樣排列。網絡圖用簡單圖示，讓另一個人不用打開機櫃也看得懂。實體拓撲是線放在哪裡。邏輯拓撲是數據實際怎樣走。Wi-Fi 看起來像圍著接入點的星型，無線頻道其實像一條共享的匯流排。"),
    step("What fails", "壞了會影響誰",
      "In a star, every PC cable goes to one switch. Unplug your cable and only you go offline. If the switch itself dies, the whole room stops. A full mesh links every router to every other router. The link count is n(n−1)/2, so four routers need 6 links and five need 10. A partial mesh duplicates only the important paths.",
      "星型是每條電腦線都回到一部交換器。拔掉你的線，只有你離線。交換器本身壞了，整間房就停。全網狀是每部路由器都和其他每一部相連。線路數是 n(n−1)/2，所以四部要 6 條，五部要 10 條。部分網狀只為重要路徑做備用。"),
    step("Older drawings", "舊式圖",
      "Bus and ring still appear in questions. One break in a simple bus or ring can split the network. Modern LANs are almost always a star of switches because a cable fault stays local.",
      "匯流排和環型仍然會出現在題目裡。簡單的匯流排或環型只要斷一處，網絡就可能被切開。現代區域網幾乎都是交換器組成的星型，因為一條線的故障會留在本地。")
  ];

  T.m01s04 = [
    step("Name the network by distance", "用距離來命名",
      "A PAN is around one person, such as a phone and Bluetooth earbuds. A LAN is one home, classroom, or shop, and you usually own the equipment. A WLAN is a LAN that uses radio. It does not become a WAN just because there is no cable. A MAN covers a city or a large campus. A WAN joins distant sites, often over a link you rent.",
      "個人區域網在一個人周圍，例如手機和藍牙耳機。區域網是一個家、課室或店舖，設備通常是你自己的。無線區域網是用無線電的區域網，沒有線不會自動變成廣域網。都會網絡覆蓋一個城市或大型校園。廣域網連接相距很遠的據點，線路很多時是租來的。"),
    step("Three words that sound alike", "三個容易混的詞",
      "An intranet is a private network using internet-style tools, such as a school portal. An extranet lets partners in. The internet is the public collection. Your classroom Wi-Fi is a WLAN and a LAN. The school's path to the public internet crosses the ISP's WAN.",
      "內聯網是使用互聯網式工具的私人網絡，例如學校入口網站。外聯網讓合作夥伴進入。互聯網是公開的那個集合。課室 Wi-Fi 既是無線區域網，也是區域網。學校接到公共互聯網的路徑，會經過供應商的廣域網。")
  ];

  T.m01s05 = [
    step("You do not dial the world", "你不會自己撥到全世界",
      "A home or a school connects to an Internet Service Provider. That ISP connects to other ISPs. The chain is how a LAN reaches the internet. The box on your wall is the door from your LAN into the provider.",
      "家居或學校先連到互聯網服務供應商。這家供應商再連到其他供應商。區域網就是這樣到達互聯網。牆上那部裝置，是你家區域網進入供應商的門。"),
    step("How the last mile is built", "最後一哩怎樣建成",
      "DSL uses telephone copper, and distance from the exchange matters. Cable uses TV coax and may share a neighborhood segment. Fiber is the fast always-on choice in many Hong Kong homes. Cellular is radio through a mobile network. Satellite reaches places with no ground cable, but the signal travels a long way, so delay is high. A leased line is a dedicated circuit reserved for one customer, often between two business sites.",
      "DSL 用電話銅線，距離機樓會影響表現。同軸寬頻用有線電視的同軸纜，同一區的用戶可能共享一段線路。光纖是很多香港家居的高速常開選擇。流動網絡用無線電。衛星能到達沒有地面線路的地方，但訊號路程遠，延遲高。專線是留給一個客戶的專用電路，通常連接兩個企業據點。"),
    step("Broadband", "寬頻",
      "Broadband means an always-on high-speed connection, compared with old dial-up that tied up the phone line. The exam cares more about the medium and who the link is reserved for than about a brand name.",
      "寬頻是相對舊式撥號的長期在線高速連接，舊式撥號會佔用電話線。考試更關心媒介，以及線路是不是留給一個客戶，而不是牌子名稱。")
  ];

  T.m01s06 = [
    step("Four requirements, four different jobs", "四項要求，四件不同的事",
      "A reliable network survives failure, can grow, can favor important traffic, and can protect data. These are fault tolerance, scalability, quality of service, and security. A question will describe one situation and ask you to name one of the four.",
      "可靠的網絡要承受故障、可以擴充、可以讓重要流量優先，以及可以保護數據。它們是容錯、可擴展性、服務品質和安全性。題目會描述一種情況，要你說出四項中的一項。"),
    step("Match the story", "把故事對上名稱",
      "Two links between buildings, and traffic moves to the spare when one is cut: that is fault tolerance, built from redundancy. Adding a new MTR station without renumbering the whole railway is scalability. Voice going ahead of a photo backup on a crowded link is QoS. Locks, encryption, and access control are security.",
      "兩棟樓之間有兩條線，一條被剪斷時流量改走備用：這是容錯，靠冗餘建成。新增一個港鐵站而不用把整個鐵路重新編號，是可擴展性。擠迫的線路上，語音比相片備份先走，是服務品質。上鎖、加密和存取控制是安全性。"),
    step("Security has three parts", "安全有三部分",
      "Confidentiality means only the right people can read it. Integrity means nobody quietly changes it. Availability means the service is there when needed. Together they are the CIA triad. A spare path is not QoS, and a priority queue is not fault tolerance.",
      "保密性是只有對的人可以讀。完整性是沒有人悄悄改動它。可用性是需要時服務仍然在。三者合稱 CIA。備用路徑不是服務品質，優先佇列也不是容錯。")
  ];

  T.m01s07 = [
    step("Four trends in one evening class", "一堂晚課裡的四個趨勢",
      "A student brings a personal laptop. That is BYOD, bring your own device. The class edits one shared file. That is collaboration. The camera is video, which needs bandwidth and hates delay and jitter. Jitter means the delay keeps changing. If the file lives at a cloud provider, the classroom switch is only the first hop.",
      "學生帶自己的手提電腦來，這是 BYOD，自攜裝置。全班編輯同一份檔案，這是協作。鏡頭是視像，它需要頻寬，而且怕延遲和抖動。抖動是延遲不停變化。如果檔案放在雲端供應商，課室交換器只是第一跳。"),
    step("Three clouds", "三種雲",
      "Public cloud is shared infrastructure you rent. Private cloud belongs to one organization. Hybrid cloud uses both. Powerline networking can also carry data over the electrical wiring inside a home, and smart-home sensors add still more hosts.",
      "公共雲是你租用的共享基建。私有雲屬於一個機構。混合雲兩者都用。電力線網絡也可以在家居電線上傳數據，智能家居感應器會再增加更多主機。")
  ];

  T.m01s08 = [
    step("Threat and vulnerability", "威脅和漏洞",
      "A threat can cause harm. A vulnerability is the weakness that lets it succeed. A Wi-Fi password of 12345678 is a vulnerability. A person who tries to use it is the threat. A home and a bank face the same kinds of problems at different sizes.",
      "威脅是可能造成傷害的事物。漏洞是讓它得逞的弱點。Wi-Fi 密碼設成 12345678 是漏洞。試圖利用它的人是威脅。家居和銀行會遇到同一類問題，只是規模不同。"),
    step("Four names", "四個名稱",
      "A virus hides in a file and spreads when someone runs or shares that file. A worm spreads across the network by itself. A Trojan looks useful and hides a harmful action. Phishing pretends to be a bank or a school and asks you to tap a link. The network can be healthy while the person is still fooled.",
      "病毒藏在檔案裡，有人執行或分享那個檔案時才傳播。蠕蟲會自己在網絡上擴散。木馬看起來有用，裡面藏著有害行為。釣魚假裝是銀行或學校，叫你按下連結。網絡可以很正常，人仍然會被騙。"),
    step("The basic defenses", "基本對策",
      "Use strong authentication, a firewall, current software, encryption when data must stay private, and backups. Security has to cover the infrastructure, the data, and the people. Module 16 will configure the devices. Here, learn the names.",
      "使用強的身份驗證、防火牆、最新軟件、需要保密時加密，以及備份。安全要覆蓋基建、數據和人。課題 16 才會設定設備。這一課先把名稱學穩。")
  ];

  T.m01s09 = [
    step("What this course is for", "這門課準備你做什麼",
      "This is the first of three courses on the path toward associate-level networking work and, after the whole path, the CCNA exam. The certificate is one piece of evidence. Employers also want lab skill, clear notes, and the habit of saving a configuration only after you have tested it.",
      "這是三科中的第一科，用來準備助理級的網絡工作；完成整個路徑後，也可以準備 CCNA 考試。證書只是其中一項證明。僱主還會看實驗能力、清楚的記錄，以及測試之後才儲存設定的習慣。"),
    step("Roles you can name", "你可以說出的崗位",
      "Help desk learns the symptom and keeps the user working. A network administrator configures devices and documents addresses. Security roles look for misuse. Cloud and data-center roles run the same ideas at a larger scale. A correct change that nobody wrote down will be undone by the next person.",
      "技術支援要看懂徵狀，並讓用戶可以繼續工作。網絡管理員設定設備並記錄位址。安全崗位尋找濫用。雲端和數據中心把同樣的概念放到更大的規模。一個正確但沒有寫下來的更改，下一個接手的人可能會把它還原。")
  ];

  T.m02s01 = [
    step("Three ways in", "三種進入方法",
      "A new switch has no IP address, so you cannot SSH to it yet. You use a console cable from a PC to the console port. After the device has an address and SSH is prepared, you can manage it across the network. Telnet also reaches the CLI, but it sends the password in clear text, so this course treats SSH as the remote method.",
      "一部新交換器還沒有 IP 位址，所以你還不能 SSH 進去。你用 Console 線從電腦接到 Console 埠。設備有了位址而且 SSH 準備好之後，就可以隔著網絡管理它。Telnet 也能進入命令列，但密碼是明文，所以這門課把 SSH 當作遠端方法。"),
    step("What you see", "你會看見什麼",
      "The console works before any IP configuration. Out-of-band means the management path is separate from user traffic. In-band means management shares the network with users, which is SSH or Telnet. AUX is an older dial-up management port you may see named in a question.",
      "Console 在任何 IP 設定之前就能用。帶外是指管理路徑和用戶流量分開。帶內是指管理和用戶共用網絡，也就是 SSH 或 Telnet。AUX 是舊式撥號管理埠，題目裡可能會出現這個名稱。")
  ];

  T.m02s02 = [
    step("The prompts are the map", "提示符就是地圖",
      "User EXEC ends with > and can look but not change. Privileged EXEC ends with # and can show more and save. configure terminal enters global configuration, shown as (config)#. interface ... enters (config-if)#. exit goes back one level. end or Ctrl-Z returns to privileged EXEC.",
      "用戶 EXEC 以 > 結尾，可以看但不可以改。特權 EXEC 以 # 結尾，可以看更多並儲存。configure terminal 進入全域設定，顯示 (config)#。interface ... 進入 (config-if)#。exit 退回上一層。end 或 Ctrl-Z 回到特權 EXEC。"),
    step("A short walk", "走一小段",
      "From Switch> type enable, then configure terminal, then interface vlan 1. You are now configuring one interface. exit returns to (config)#. end returns to Switch#. If a question shows Router(config-if)#, you are in interface configuration, not user EXEC.",
      "在 Switch> 輸入 enable，再 configure terminal，再 interface vlan 1。你現在正在設定一個介面。exit 回到 (config)#。end 回到 Switch#。如果題目顯示 Router(config-if)#，你在介面設定，不是用戶 EXEC。")
  ];

  T.m02s03 = [
    step("Help is built in", "幫助就在機器裡",
      "A question mark shows the commands allowed at that prompt. Tab completes a unique keyword. An abbreviated command works when it is still unique, so conf t can mean configure terminal. A percent error usually means the mode is wrong or the word is incomplete.",
      "問號會顯示這個提示符允許的指令。Tab 會補完一個唯一的關鍵字。縮寫在仍然唯一時可以使用，所以 conf t 可以代表 configure terminal。百分比開頭的錯誤通常是模式不對，或詞還沒有寫完整。"),
    step("no and do", "no 和 do",
      "Putting no in front of a command removes it. From configuration mode, do lets you run a privileged show command without leaving, for example do show ip interface brief.",
      "在指令前面加 no 就是移除它。在設定模式裡，do 讓你不用離開就可以執行特權的 show 指令，例如 do show ip interface brief。")
  ];

  T.m02s04 = [
    step("Name, secret, banner, lines", "名稱、密碼、橫幅、線路",
      "hostname S1 changes the prompt and is required before an SSH key. enable secret class protects privileged EXEC with a strong hash. enable password is the weaker old command. service password-encryption hides leftover clear-text passwords with type 7, which is easy to reverse, so it is not a substitute for enable secret.",
      "hostname S1 會改變提示符，而且產生 SSH 金鑰之前需要它。enable secret class 用較強的雜湊保護特權 EXEC。enable password 是較弱的舊指令。service password-encryption 用 type 7 隱藏仍然是明文的密碼，type 7 很容易被還原，所以它不能代替 enable secret。"),
    step("Where the password is asked", "密碼在哪裡被問",
      "line console 0 then password and login protects the console. line vty 0 15 does the same for remote sessions. A banner motd is a legal notice shown before login. Never put the password in the banner. logging synchronous keeps device messages from cutting through the line you are typing.",
      "line console 0 然後 password 和 login，用來保護 Console。line vty 0 15 為遠端會話做同樣的事。banner motd 是登入前的法律通知。千萬不要把密碼寫進橫幅。logging synchronous 讓設備訊息不會插進你正在輸入的那一行。")
  ];

  T.m02s05 = [
    step("Two files", "兩份檔案",
      "running-config is the active configuration in RAM. Change something and it is in running-config immediately. startup-config is in NVRAM and is what the device loads after power returns. RAM is lost on reload. NVRAM is not.",
      "running-config 是 RAM 裡正在生效的設定。你一改，它就立刻在 running-config 裡。startup-config 在 NVRAM，是恢復供電後設備載入的那一份。重新載入會失去 RAM，不會失去 NVRAM。"),
    step("The copy that students forget", "學生最常忘記的複製",
      "copy running-config startup-config saves the work. show running-config and show startup-config let you compare them. erase startup-config clears the saved file. A lab that worked today and is blank tomorrow was almost always never copied.",
      "copy running-config startup-config 才是把工作儲存下來。show running-config 和 show startup-config 用來比較兩份。erase startup-config 會清除已儲存的檔案。今天成功、明天變空白的實驗，幾乎都是沒有複製。")
  ];

  T.m02s06 = [
    step("Names on the PC", "電腦上的名稱",
      "A host needs an IPv4 address, a subnet mask, and, if it will leave its own network, a default gateway. The gateway must be an address inside the same subnet. The mask tells the host which part is the network. DNS is separate: it turns a name into an address, and a wrong DNS server can make the web fail even when ping to a numeric address works.",
      "主機需要 IPv4 位址、子網絡遮罩；如果要離開自己的網絡，還需要預設閘道。閘道必須是同一子網絡裡的位址。遮罩告訴主機哪一部分是網絡。DNS 是另一件事：它把名稱變成位址。DNS 伺服器錯了，網頁會失敗，但 ping 一個數字位址仍然可以成功。"),
    step("Switch virtual interface", "交換器的虛擬介面",
      "A Layer 2 switch forwards frames without an IP address. To manage the switch itself you give an address to interface vlan 1, the SVI. ip default-gateway on the switch is for the switch, not for the PCs. The PCs still need their own gateway.",
      "第二層交換器轉發訊框時不需要 IP 位址。要管理交換器本身，就把位址設在 interface vlan 1，也就是 SVI。交換器上的 ip default-gateway 是給交換器自己的，不是給電腦的。電腦仍然要有自己的閘道。")
  ];

  T.m02s07 = [
    step("Type the address, then open it", "先輸入位址，再把它打開",
      "On a switch, interface vlan 1, then ip address 192.168.10.2 255.255.255.0, then no shutdown. A new SVI is often administratively down until no shutdown. Then, still in global configuration, ip default-gateway 192.168.10.1 if the manager is on another network.",
      "在交換器上進入 interface vlan 1，然後 ip address 192.168.10.2 255.255.255.0，再 no shutdown。新的 SVI 常常是 administratively down，直到你輸入 no shutdown。然後仍在全域設定，如果管理員在另一個網絡，就加上 ip default-gateway 192.168.10.1。"),
    step("On the PC", "在電腦上",
      "Set the address, mask, and gateway in the same subnet as the SVI if they share the LAN. 192.168.10.10 with mask 255.255.255.0 and gateway 192.168.10.1 matches a switch at 192.168.10.2. A gateway of 10.0.0.1 would be outside this subnet, so remote traffic would have nowhere valid to go.",
      "如果電腦和 SVI 在同一個區域網，位址、遮罩和閘道都要在同一子網絡。192.168.10.10、遮罩 255.255.255.0、閘道 192.168.10.1，可以配合 192.168.10.2 的交換器。閘道設成 10.0.0.1 就在這個子網絡之外，遠端流量沒有有效的去處。")
  ];

  T.m02s08 = [
    step("Look before you celebrate", "先看，再慶祝",
      "show ip interface brief gives one line per interface: address, status, and protocol. up/up means the interface can pass traffic. administratively down means shutdown is still configured. down/down often means no cable or no signal.",
      "show ip interface brief 每一個介面一行：位址、狀態和協定。up/up 代表介面可以通過流量。administratively down 代表 shutdown 仍在。down/down 很多時是沒有線或沒有訊號。"),
    step("Then test the path", "然後測試路徑",
      "From the PC, ping the switch SVI, then the gateway, then a far address. ipconfig /all shows what the PC actually has. A successful local ping and a failed remote ping usually means the gateway setting or the router, not the switch cable.",
      "在電腦上先 ping 交換器 SVI，再 ping 閘道，然後 ping 一個遠端位址。ipconfig /all 顯示電腦實際有什麼。本地 ping 成功而遠端 ping 失敗，通常是閘道設定或路由器的問題，不是交換器那條線。")
  ];

  T.m03s01 = [
    step("Why rules exist", "為什麼要有規則",
      "Two people can talk only if they share a language, a turn to speak, and a way to know the message arrived. Networks need the same agreements: the format of the message, how large it may be, when to send, and what to do if it is lost.",
      "兩個人要有共同語言、輪流說話的方式，以及知道訊息已經到達，才能交談。網絡需要同樣的協議：訊息的格式、可以有多大、何時發送，以及遺失了怎麼辦。"),
    step("The rule is the protocol", "規則就是協定",
      "A protocol is that agreed rule. Without it, a phone and a server would send bits the other side cannot interpret. The exam is not asking you to recite a law. It is asking which rule solves which problem: addressing, reliability, or flow control.",
      "協定就是那套同意了的規則。沒有它，手機和伺服器會送出對方無法理解的位元。考試不是要你背一條法律，而是問哪一條規則解決哪一個問題：定址、可靠性，還是流量控制。")
  ];

  T.m03s02 = [
    step("One job each", "每個協定一件工作",
      "IP addresses a packet and moves it between networks. Ethernet addresses a frame on one link. TCP adds reliability and ports. UDP adds ports without the reliability machinery. HTTP asks for a web page. DNS turns a name into an address. None of them does every job.",
      "IP 為封包定址，並在網絡之間搬運它。乙太網為一條鏈路上的訊框定址。TCP 加上可靠性和連接埠。UDP 加上連接埠，但沒有那套可靠性機制。HTTP 索取網頁。DNS 把名稱變成位址。沒有一個協定包辦所有工作。"),
    step("Message timing", "訊息的時間",
      "Access method decides who may send on a shared medium. Flow control stops a fast sender from overwhelming a slow receiver. Response timeout decides how long to wait before giving up. These are protocol jobs, not cable colors.",
      "存取方法決定誰可以在共享媒介上發送。流量控制防止快速的發送端淹沒慢速的接收端。回應逾時決定等多久才放棄。這些是協定的工作，不是線的顏色。")
  ];

  T.m03s03 = [
    step("A stack, not a pile", "是一疊，不是一堆",
      "A protocol suite is a family that works together. TCP/IP is the suite of the internet: HTTP and DNS at the top, TCP or UDP, then IP, then Ethernet or Wi-Fi at the bottom. You do not choose one protocol for a web page. The page uses several at once.",
      "協定套件是一起工作的一族。TCP/IP 是互聯網的套件：上面是 HTTP 和 DNS，然後是 TCP 或 UDP，再是 IP，底部是乙太網或 Wi-Fi。你不會為一個網頁只選一個協定。一個網頁會同時使用好幾個。"),
    step("Lower layers carry higher ones", "較低層運載較高層",
      "HTTP does not know about copper or fiber. It hands data to TCP. TCP hands a segment to IP. IP hands a packet to Ethernet. Each lower protocol carries the message of the one above it. That is why a broken cable stops a perfectly configured web browser.",
      "HTTP 不知道銅纜或光纖。它把數據交給 TCP。TCP 把數據段交給 IP。IP 把封包交給乙太網。每一個較低的協定運載上面那個的訊息。所以一條壞線會令一個設定正確的瀏覽器停下來。")
  ];

  T.m03s04 = [
    step("Who writes the rules", "誰寫這些規則",
      "IEEE publishes 802 standards. 802.3 is Ethernet. 802.11 is Wi-Fi. The IETF publishes Internet RFCs, including TCP, IP, HTTP, and DNS. ISO published the OSI reference model. TIA/EIA cabling standards include the T568A and T568B pinouts.",
      "IEEE 發布 802 標準。802.3 是乙太網。802.11 是 Wi-Fi。IETF 發布互聯網 RFC，包括 TCP、IP、HTTP 和 DNS。ISO 發布了 OSI 參考模型。TIA/EIA 的布線標準包括 T568A 和 T568B 線序。"),
    step("Do not mix them", "不要混在一起",
      "A question that says 802.3 wants IEEE. A question about the OSI model wants ISO. A question about an internet protocol specification wants the IETF. An ISP is a company that sells access, not the author of these standards.",
      "題目說 802.3，答案是 IEEE。題目說 OSI 模型，答案是 ISO。題目說一份互聯網協定規範，答案是 IETF。互聯網供應商是賣接入的公司，不是這些標準的作者。")
  ];

  T.m03s05 = [
    step("Two maps of the same journey", "同一段旅程的兩張地圖",
      "OSI has seven layers: application, presentation, session, transport, network, data link, physical. TCP/IP folds the top three into one application layer and is the model people implement. Use OSI when a question numbers the layers. Use TCP/IP when you are describing the real internet stack.",
      "OSI 有七層：應用、表示、會話、傳輸、網絡、數據鏈路、實體。TCP/IP 把最上面三層收成一個應用層，這是人們真正實施的模型。題目用層號時用 OSI。描述真實的互聯網協議疊時用 TCP/IP。"),
    step("What each OSI layer is for", "每一層 OSI 負責什麼",
      "Layer 7 is the application the user touches. Layer 6 formatting and Layer 5 dialog are often invisible inside that application. Layer 4, transport, chooses TCP or UDP and uses ports. Layer 3, network, is IP and routing. Layer 2, data link, is the frame and the MAC address. Layer 1, physical, is bits on copper, fiber, or radio.",
      "第 7 層是用戶接觸的應用。第 6 層的格式和第 5 層的對話，很多時藏在那個應用裡面。第 4 層傳輸選擇 TCP 或 UDP，並使用連接埠。第 3 層網絡是 IP 和路由。第 2 層數據鏈路是訊框和 MAC 位址。第 1 層實體是銅纜、光纖或無線電上的位元。"),
    step("PDUs", "PDU 的名稱",
      "The name changes as the message moves down. Application data becomes a TCP segment or a UDP datagram, then an IP packet, then a frame, then bits. Learn the names with the layers. A frame is not a Layer 3 PDU.",
      "訊息向下走時，名稱會改變。應用數據變成 TCP 數據段或 UDP 數據報，然後是 IP 封包，然後是訊框，然後是位元。把名稱和層一起記。訊框不是第 3 層的 PDU。")
  ];

  T.m03s06 = [
    step("Wrapping, then unwrapping", "包起來，再拆開",
      "Encapsulation means each lower layer adds a header, and Ethernet also adds a trailer. The sender wraps from the top down. The receiver removes headers from the bottom up. That reverse step is de-encapsulation. The web server does not read the copper waveform. Each device peels only the layer it needs.",
      "封裝是指每一個較低層加上標頭，乙太網還會加標尾。發送端由上向下包。接收端由下向上拆。相反的那一步叫解封裝。網頁伺服器不會去讀銅線上的波形。每部設備只剝開自己需要的那一層。"),
    step("What a router peels", "路由器剝開什麼",
      "A router removes the frame, reads the IP packet, chooses the next hop, and builds a new frame. The destination IP stays the same across that hop when there is no address translation. The frame's MAC addresses change because they belong to this link only.",
      "路由器拆掉訊框，讀取 IP 封包，選擇下一跳，再建立一個新訊框。沒有位址轉換時，這一跳的目的 IP 保持不變。訊框的 MAC 位址會改變，因為它們只屬於這一條鏈路。")
  ];

  T.m03s07 = [
    step("Two addresses, two questions", "兩個位址，兩個問題",
      "The IP address answers which network and which host in the end. The MAC address answers which device is next on this link. A host sending to a remote web server keeps the server's IP in the packet and uses the gateway's MAC in the frame.",
      "IP 位址回答最終是哪個網絡、哪部主機。MAC 位址回答這一條鏈路上的下一部設備是誰。主機發給遠端網頁伺服器時，封包裡保持伺服器的 IP，訊框裡使用閘道的 MAC。"),
    step("Same link or another network", "同一條鏈路，還是另一個網絡",
      "If the destination IP is in the host's own subnet, the host asks for that device's MAC. If it is outside, the host asks for the default gateway's MAC. Getting this choice wrong is the most common reason a local ping works and the internet does not.",
      "如果目的 IP 在主機自己的子網絡，主機就詢問那部設備的 MAC。如果在外面，主機就詢問預設閘道的 MAC。這個選擇錯了，是本地 ping 成功而互聯網失敗最常見的原因。")
  ];

  T.m04s01 = [
    step("Bits, not frames", "是位元，不是訊框",
      "The physical layer turns a frame into bits and puts those bits onto copper, fiber, or radio. It also receives bits and hands them up. It does not decide the MAC address or the IP address. Those are higher layers. If there is no link light, you are still at this layer.",
      "實體層把訊框變成位元，放到銅纜、光纖或無線電上。它也接收位元並向上交出。它不決定 MAC 位址或 IP 位址，那些是較高層的事。如果沒有連線燈，你仍然在這一層。"),
    step("Standards you can point at", "你可以指出的標準",
      "Physical standards describe connectors, cables, encoding, and signaling. A straight-through cable and a fiber connector are physical. TCP port 443 is not. When a question mentions volts, light, radio, pinouts, or bandwidth of a cable, stay at Layer 1.",
      "實體標準描述接頭、線纜、編碼和訊號。直通線和光纖接頭是實體的。TCP 連接埠 443 不是。題目提到電壓、光、無線電、針腳或線纜頻寬時，就留在第 1 層。")
  ];

  T.m04s02 = [
    step("Three properties", "三個特性",
      "Bandwidth is the capacity of the medium, often in megabits or gigabits per second. Throughput is what you actually get, and it is lower because of overhead and congestion. Goodput is the useful application data, excluding headers and retransmissions. Latency is delay. Jitter is delay that keeps changing.",
      "頻寬是媒介的容量，通常以每秒兆位元或吉位元計算。吞吐量是你實際得到的，因為開銷和擁塞會更低。有效吞吐量是有用的應用數據，不包括標頭和重傳。延遲是等待時間。抖動是不斷變化的延遲。"),
    step("Distance and noise", "距離和雜訊",
      "Copper suffers attenuation, the signal getting weaker, and electromagnetic interference. Fiber carries light and ignores electrical noise, so it reaches farther. Wireless shares the air, so walls, distance, and other radios reduce throughput. The exam may ask which impairment matches which medium.",
      "銅纜會衰減，訊號變弱，也會受到電磁干擾。光纖運載光，不受電雜訊影響，所以可以更遠。無線要共享空氣，牆壁、距離和其他無線電都會降低吞吐量。考試可能問哪一種損害對上哪一種媒介。")
  ];

  T.m04s03 = [
    step("Copper comes in three familiar forms", "銅纜有三種常見形態",
      "UTP is the twisted-pair cable with an RJ-45 plug in offices and homes. STP adds shielding. Coaxial cable is the round cable used by older cable-TV and cable-internet plants. All of them carry electrical signals, so they can pick up interference and they have a distance limit.",
      "UTP 是辦公室和家居裡用 RJ-45 插頭的雙絞線。STP 加了屏蔽。同軸纜是舊式有線電視和同軸寬頻用的圓線。它們都運載電訊號，所以會拾取干擾，也有距離限制。"),
    step("Why the pairs are twisted", "為什麼線對要絞在一起",
      "Twisting a pair makes the interference on the two wires more similar, so the receiver can cancel it. Untwist as little as possible when you crimp a plug. Category 5e and Category 6 are the grades you will see for Gigabit Ethernet. Copper Ethernet is commonly limited to about 100 metres.",
      "把一對線絞在一起，會令兩條線上的干擾更接近，接收端就可以把它抵消。壓接插頭時盡量少解開絞合。5e 類和 6 類是你會見到的吉位乙太網等級。銅纜乙太網通常限制在大約 100 米。")
  ];

  T.m04s04 = [
    step("The color order is the cable", "顏色次序就是這條線",
      "T568B, the usual pinout in this course, is white-orange, orange, white-green, blue, white-blue, green, white-brown, brown. Both ends the same makes a straight-through cable. Swapping the orange and green pairs at one end makes a crossover.",
      "這門課常用的 T568B 線序是白橙、橙、白綠、藍、白藍、綠、白棕、棕。兩端相同就是直通線。一端把橙對和綠對對調，就是交叉線。"),
    step("Which cable, when Auto-MDIX is off", "Auto-MDIX 關閉時用哪一種線",
      "Unlike devices use straight-through: PC to switch, switch to router. Like devices use crossover: switch to switch, PC to PC. Auto-MDIX lets a port adapt, so a straight-through cable often works either way. If the question says Auto-MDIX is off, return to the unlike-or-like rule.",
      "不同設備用直通線：電腦到交換器、交換器到路由器。相同設備用交叉線：交換器到交換器、電腦到電腦。Auto-MDIX 讓埠可以自動適應，所以直通線往往兩種都能用。如果題目說 Auto-MDIX 關閉，就回到「不同用直通、相同用交叉」。")
  ];

  T.m04s05 = [
    step("Light instead of electricity", "用光代替電",
      "Fiber carries pulses of light. Single-mode fiber uses a laser and a very thin core for long distances. Multimode fiber uses LED or VCSEL and a wider core for shorter runs inside a building. Fiber does not carry electrical interference.",
      "光纖運載光脈衝。單模光纖用激光和很幼的纖芯，適合長距離。多模光纖用 LED 或 VCSEL 和較寬的纖芯，適合建築物內部的短距離。光纖不會帶上電干擾。"),
    step("Do not look into it", "不要望進去",
      "A live fiber can injure an eye even when the light looks dim. Check the link light or use a proper optical meter. Never look into a connector to see if it is working.",
      "正在工作的光纖即使看起來暗，也可以傷害眼睛。看連線燈，或使用正規的光功率計。不要為了檢查它是否工作而望進接頭。")
  ];

  T.m04s06 = [
    step("A shared room, not a private wire", "共享的房間，不是私人的線",
      "Wireless uses radio. 802.11 is Wi-Fi. Coverage, interference, and the number of users all change the throughput. A wall or a microwave can matter as much as the advertised speed.",
      "無線使用無線電。802.11 是 Wi-Fi。覆蓋、干擾和用戶數量都會改變吞吐量。一堵牆或一部微波爐，可以和標稱速度一樣重要。"),
    step("How Wi-Fi avoids collisions", "Wi-Fi 怎樣避免碰撞",
      "Half-duplex Ethernet uses CSMA/CD: listen, send, and detect a collision. Wi-Fi cannot reliably hear every collision, so it uses CSMA/CA: listen, and try to avoid transmitting at the same time. A wireless LAN is still a LAN.",
      "半雙工乙太網使用 CSMA/CD：先聽、再發送、並偵測碰撞。Wi-Fi 不能可靠地聽見每一次碰撞，所以使用 CSMA/CA：先聽，並盡量避免同時發送。無線區域網仍然是區域網。")
  ];
})();

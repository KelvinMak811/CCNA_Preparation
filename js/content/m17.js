window.CCNA_MODULES = window.CCNA_MODULES || [];
window.CCNA_MODULES.push({
  id: "m17",
  num: 17,
  group: 6,
  title: { en: "Build a Small Network", zh: "建立小型網絡" },
  objective: { en: "Implement a network design for a small network and troubleshoot it.", zh: "實施小型網絡設計並進行故障排除。" },
  labs: [
    { id: "m17l1", en: "Build the bookshop: staff /27 and guest /28, router, switch, SSH, and pings both ways. Compare your result with the capstone section.", zh: "建立書店：員工 /27 和訪客 /28、路由器、交換器、SSH，以及雙向 ping。把結果和總結實驗對照。" },
    { id: "m17l2", en: "Break one thing on purpose, such as a wrong gateway, and practice the troubleshooting order before you fix it.", zh: "故意弄壞一項，例如錯誤的閘道，先按排錯次序練習，再把它修好。" }
  ],
  sections: [
    {
      id: "m17s01",
      title: { en: "Devices in a Small Network", zh: "小型網絡的設備" },
      objective: { en: "Identify the devices used in a small network.", zh: "辨認小型網絡使用的設備。" },
      diagram: "devices",
      caption: { en: "A small network still has end devices, a switch, a router, and an access point.", zh: "小型網絡仍然有終端、交換器、路由器和接入點。" },
      examTerms: [{ en: "small network", zh: "小型網絡" }, { en: "router", zh: "路由器" }, { en: "switch", zh: "交換器" }],
      blocks: [
        { type: "ul", items: [
          { en: "End devices include PCs, phones, printers, and IP cameras. They need addresses and, for remote networks, a gateway.", zh: "終端包括電腦、電話、打印機和網絡鏡頭。它們需要位址；如果要去遠端網絡，還需要閘道。" },
          { en: "A Layer 2 switch connects the wired devices and separates collision domains.", zh: "第二層交換器連接有線設備，並分隔碰撞域。" },
          { en: "A router connects the LANs to each other and to the ISP. It is the default gateway.", zh: "路由器把區域網互相連接，並連到互聯網供應商。它是預設閘道。" },
          { en: "An access point adds Wi-Fi. A firewall, which may be inside the router, filters traffic.", zh: "接入點加入 Wi-Fi。防火牆可能在路由器裡面，用來過濾流量。" },
          { en: "Cost, ports, speed, and expandability decide which model you buy. Document the choice.", zh: "成本、埠數、速度和擴充性決定你買哪一型。把選擇記錄下來。" }
        ]},
        { type: "callout", kind: "example", en: "The bookshop needs a router with two LAN interfaces, one 24-port switch, an access point for guests, two till PCs, and a card reader. That is a complete small network, not a toy version of a real one.", zh: "書店需要一部有兩個區域網介面的路由器、一部 24 埠交換器、一個給訪客的接入點、兩部收銀電腦和一部讀卡機。這是一個完整的小型網絡，不是真實網絡的玩具版。" }
      ],
      quiz: [
        { id: "m17s01q1", type: "mc", q: { en: "Which device should be the default gateway of a small LAN?", zh: "哪一種設備應作為小型區域網的預設閘道？" }, options: [
          { id: "a", en: "The router interface on that LAN", zh: "該區域網上的路由器介面" },
          { id: "b", en: "Any unused MAC address", zh: "任何未使用的 MAC 位址" },
          { id: "c", en: "The FTP server's TCP port 21", zh: "FTP 伺服器的 TCP 埠 21" },
          { id: "d", en: "The console port", zh: "Console 埠" }
        ], answer: "a", why: { en: "The gateway is the router address on the same subnet. The console port is for management, not for user traffic.", zh: "閘道是同一子網絡上的路由器位址。Console 埠用於管理，不是用戶流量。" } },
        { id: "m17s01q2", type: "mc", q: { en: "What is the main job of the access point in a small shop?", zh: "小型店舖裡接入點的主要工作是什麼？" }, options: [
          { id: "a", en: "Connect wireless clients to the wired network", zh: "把無線客戶端接到有線網絡" },
          { id: "b", en: "Replace the need for IP addresses", zh: "取代對 IP 位址的需要" },
          { id: "c", en: "Store the startup configuration of the ISP", zh: "存放互聯網供應商的開機設定" },
          { id: "d", en: "Calculate binary place values", zh: "計算二進位權值" }
        ], answer: "a", why: { en: "An access point bridges Wi-Fi and Ethernet. Addressing is still required.", zh: "接入點連接 Wi-Fi 和乙太網。定址仍然需要。" } },
        { id: "m17s01q3", type: "short", q: { en: "Name three device roles in a small network.", zh: "說出小型網絡中的三個設備角色。" }, model: { en: "End devices, a switch, and a router. An access point is a common fourth.", zh: "終端、交換器和路由器。接入點是常見的第四個。" }, keywords: [["router", "路由器"], ["switch", "交換器"]], why: { en: "A design without a router cannot leave the LAN. A design without a switch or equivalent cannot connect several wired hosts easily.", zh: "沒有路由器的設計不能離開區域網。沒有交換器或同等設備的設計不容易連接多部有線主機。" } }
      ]
    },
    {
      id: "m17s02",
      title: { en: "Small Network Applications and Protocols", zh: "小型網絡的應用與協定" },
      objective: { en: "Identify the protocols and applications used in a small network.", zh: "辨認小型網絡使用的協定和應用程式。" },
      diagram: "protocols",
      caption: { en: "DHCP, DNS, web, and file sharing are the everyday services.", zh: "DHCP、DNS、網頁和檔案分享是日常服務。" },
      examTerms: [{ en: "DHCP", zh: "DHCP" }, { en: "DNS", zh: "DNS" }, { en: "HTTPS", zh: "HTTPS" }],
      blocks: [
        { type: "ul", items: [
          { en: "Users need IP settings, name resolution, web access, email, and sometimes file sharing. Those map to DHCP, DNS, HTTPS, SMTP or IMAP, and SMB.", zh: "用戶需要 IP 設定、名稱解析、網頁、電郵，有時還需要檔案分享。它們對應 DHCP、DNS、HTTPS、SMTP 或 IMAP，以及 SMB。" },
          { en: "Real-time apps such as voice and video need enough bandwidth and low delay. QoS matters when the WAN link is small.", zh: "語音和視像這類即時應用需要足夠頻寬和低延遲。當廣域網線路很小時，服務品質就重要。" },
          { en: "Management protocols should be SSH, not Telnet. SNMP may appear for monitoring; use a secure version if you enable it.", zh: "管理協定應使用 SSH，而不是 Telnet。SNMP 可能用於監控；如果啟用，就使用安全版本。" },
          { en: "Write down which server provides DHCP and DNS so a failure has an owner.", zh: "寫下哪一部伺服器提供 DHCP 和 DNS，故障時才知道找誰。" }
        ]},
        { type: "callout", kind: "example", en: "The tills use a cloud POS page over HTTPS. They get addresses by DHCP from the router. DNS is the ISP resolver. Guest phones use the same pattern on a different subnet and must not reach the till server.", zh: "收銀機經 HTTPS 使用雲端銷售頁面。它們從路由器以 DHCP 取得位址。DNS 是互聯網供應商的解析器。訪客手機在另一個子網絡使用相同模式，而且不可以到達收銀伺服器。" }
      ],
      quiz: [
        { id: "m17s02q1", type: "mc", q: { en: "Which pair gives a host an address and then resolves a website name?", zh: "哪一對服務先給主機位址，再解析網站名稱？" }, options: [
          { id: "a", en: "DHCP then DNS", zh: "先 DHCP，再 DNS" },
          { id: "b", en: "FTP then TFTP", zh: "先 FTP，再 TFTP" },
          { id: "c", en: "ARP then FCS", zh: "先 ARP，再 FCS" },
          { id: "d", en: "SMTP then POP only, with no addressing", zh: "只有 SMTP 然後 POP，完全不定址" }
        ], answer: "a", why: { en: "DHCP provides the address settings. DNS resolves the name the application asks for.", zh: "DHCP 提供位址設定。DNS 解析應用程式要求的名稱。" } },
        { id: "m17s02q2", type: "mc", q: { en: "Which management protocol should a small network use for the router CLI?", zh: "小型網絡應使用哪一種管理協定進入路由器 CLI？" }, options: [
          { id: "a", en: "SSH", zh: "SSH" }, { id: "b", en: "Telnet", zh: "Telnet" }, { id: "c", en: "TFTP with a clear-text password across the internet", zh: "用明文密碼經互聯網的 TFTP" }, { id: "d", en: "HTTP with no password", zh: "沒有密碼的 HTTP" }
        ], answer: "a", why: { en: "SSH encrypts the session. Telnet and open management pages expose passwords.", zh: "SSH 加密會話。Telnet 和開放的管理頁面會暴露密碼。" } },
        { id: "m17s02q3", type: "short", q: { en: "Which application protocol encrypts a normal web page?", zh: "哪一個應用協定會加密一般網頁？" }, model: { en: "HTTPS.", zh: "HTTPS。" }, keywords: [["https"]], why: { en: "HTTPS is HTTP protected by TLS, normally on TCP 443.", zh: "HTTPS 是由 TLS 保護的 HTTP，通常在 TCP 443。" } }
      ]
    },
    {
      id: "m17s03",
      title: { en: "Scale to Larger Networks", zh: "擴展到更大的網絡" },
      objective: { en: "Explain how a small network is the basis of larger networks.", zh: "解釋小型網絡如何成為更大網絡的基礎。" },
      diagram: "lanWan",
      caption: { en: "The same building blocks repeat: access, distribution, and a path to the outside.", zh: "相同的組件會重複：接入、匯聚，以及一條向外的路徑。" },
      examTerms: [{ en: "scalable", zh: "可擴展" }, { en: "hierarchical", zh: "分層" }, { en: "redundancy", zh: "冗餘" }],
      blocks: [
        { type: "ul", items: [
          { en: "A small network that is documented and subnetted can grow. A flat network with random addresses cannot.", zh: "一個有記錄、已經劃分子網絡的小型網絡可以成長。一個位址隨亂的扁平網絡不能。" },
          { en: "Hierarchical design separates access switches, where users connect, from distribution and core devices that forward between areas.", zh: "分層設計把用戶連接的接入交換器，和在區域之間轉發的匯聚及核心設備分開。" },
          { en: "Redundant links and devices add fault tolerance. They must be planned so they do not create a loop without a control protocol.", zh: "冗餘線路和設備增加容錯。它們必須被計劃，避免在沒有控制協定時形成迴圈。" },
          { en: "The protocols stay familiar: Ethernet, IP, TCP, UDP, DNS, and DHCP. The scale and the security rules change.", zh: "協定仍然熟悉：乙太網、IP、TCP、UDP、DNS 和 DHCP。改變的是規模和安全規則。" }
        ]},
        { type: "callout", kind: "example", en: "One bookshop is a router and a switch. Ten shops use the same LAN design in each shop and add a WAN. The addressing plan you practiced is what keeps the ten shops from overlapping.", zh: "一間書店是一部路由器和一部交換器。十間店在每間店使用相同的區域網設計，再加一條廣域網。你練習過的定址計劃，就是讓十間店不會重疊的原因。" }
      ],
      quiz: [
        { id: "m17s03q1", type: "mc", q: { en: "What makes a small design able to grow?", zh: "什麼讓一個小型設計能夠成長？" }, options: [
          { id: "a", en: "Planned subnets and documentation", zh: "已計劃的子網絡和文件記錄" },
          { id: "b", en: "Using the same IP address on every PC", zh: "每部電腦使用同一個 IP 位址" },
          { id: "c", en: "Replacing the router with a hub", zh: "用集線器取代路由器" },
          { id: "d", en: "Disabling all passwords", zh: "關閉所有密碼" }
        ], answer: "a", why: { en: "Structure and records scale. Duplicate addresses and hubs do not.", zh: "結構和記錄可以擴展。重複位址和集線器不能。" } },
        { id: "m17s03q2", type: "mc", q: { en: "Where do user devices usually connect in a hierarchical LAN?", zh: "在分層區域網中，用戶設備通常連接在哪裡？" }, options: [
          { id: "a", en: "The access layer", zh: "接入層" }, { id: "b", en: "Only the internet core of another company", zh: "只連接另一家公司的互聯網核心" }, { id: "c", en: "ROM", zh: "ROM" }, { id: "d", en: "The FCS trailer", zh: "FCS 標尾" }
        ], answer: "a", why: { en: "Access is where end devices plug in. Distribution and core aggregate traffic.", zh: "接入層是終端插入的地方。匯聚層和核心層匯集流量。" } },
        { id: "m17s03q3", type: "short", q: { en: "What word describes extra links that keep a network working after one failure?", zh: "哪一個詞描述在一次故障後仍讓網絡運作的額外線路？" }, model: { en: "Redundancy, which provides fault tolerance.", zh: "冗餘，它提供容錯。" }, keywords: [["redundan", "冗餘", "fault", "容錯"]], why: { en: "Redundancy is the spare. Fault tolerance is the result.", zh: "冗餘是備用。容錯是結果。" } }
      ]
    },
    {
      id: "m17s04",
      title: { en: "Verify Connectivity", zh: "驗證連通" },
      objective: { en: "Use ping and traceroute output to verify connectivity and compare performance.", zh: "使用 ping 和 traceroute 的輸出驗證連通並比較性能。" },
      diagram: "icmp",
      caption: { en: "Round-trip time and the hop where replies stop both tell a story.", zh: "往返時間，以及回覆在哪一跳停止，都會說明問題。" },
      examTerms: [{ en: "round-trip time", zh: "往返時間" }, { en: "packet loss", zh: "封包遺失" }],
      blocks: [
        { type: "ul", items: [
          { en: "A successful ping shows the destination answered. The time is the round trip. Large variation is jitter.", zh: "成功的 ping 表示目的地有回答。時間是往返時間。很大的變化就是抖動。" },
          { en: "Packet loss appears as missed replies. Some loss on a WAN may be congestion. Total loss needs the step-by-step tests.", zh: "封包遺失表現為缺少回覆。廣域網上的少量遺失可能是擁塞。完全遺失就需要逐步測試。" },
          { en: "Traceroute shows each responding router. The last responding hop is near the failure, or it is where ICMP started being filtered.", zh: "Traceroute 顯示每一個有回應的路由器。最後一個有回應的跳接近故障點，或者是 ICMP 開始被過濾的地方。" },
          { en: "Compare a working PC with a broken one before you change the network. Differences in IP, mask, gateway, and DNS are often the whole fault.", zh: "在更改網絡之前，先比較一部正常的電腦和一部故障的電腦。IP、遮罩、閘道和 DNS 的差異常常就是全部故障。" }
        ]},
        { type: "callout", kind: "example", en: "Staff pings average 2 ms to the gateway and 20 ms to the ISP. Guest pings to the gateway time out. The ISP is not the first problem. The guest gateway or VLAN is.", zh: "員工 ping 閘道平均 2 毫秒，ping 互聯網供應商 20 毫秒。訪客 ping 閘道逾時。互聯網供應商不是第一個問題。訪客的閘道或 VLAN 才是。" }
      ],
      quiz: [
        { id: "m17s04q1", type: "mc", q: { en: "Ping shows 0 percent loss and a steady 15 ms. What does that support?", zh: "Ping 顯示 0% 遺失，並且穩定在 15 毫秒。這支持什麼？" }, options: [
          { id: "a", en: "The destination is answering and the delay is stable", zh: "目的地有回答，而且延遲穩定" },
          { id: "b", en: "DNS is definitely broken", zh: "DNS 一定壞了" },
          { id: "c", en: "The fiber is single-mode only because of the number 15", zh: "因為數字 15，光纖一定是單模" },
          { id: "d", en: "The switch has no MAC table", zh: "交換器沒有 MAC 表" }
        ], answer: "a", why: { en: "Zero loss and a steady time mean this path answers. It does not by itself prove that a name resolves.", zh: "零遺失和穩定時間代表這條路徑有回應。它本身不能證明名稱可以解析。" } },
        { id: "m17s04q2", type: "mc", q: { en: "Traceroute stops receiving replies after hop 3. What is a careful conclusion?", zh: "Traceroute 在第 3 跳之後收不到回覆。一個謹慎的結論是什麼？" }, options: [
          { id: "a", en: "The problem is at or beyond hop 3, or ICMP is filtered there", zh: "問題在第 3 跳或更後，或者那裡過濾了 ICMP" },
          { id: "b", en: "The local NIC is certainly unplugged", zh: "本地網卡一定被拔掉" },
          { id: "c", en: "IPv4 has been replaced by MAC addresses", zh: "IPv4 已經被 MAC 位址取代" },
          { id: "d", en: "The banner is too long", zh: "橫幅太長" }
        ], answer: "a", why: { en: "The last responding hop narrows the search. Filtering can look like a failure, so check more than one kind of traffic.", zh: "最後一個有回應的跳縮小了搜索範圍。過濾看起來也可以像故障，所以要檢查多於一種流量。" } },
        { id: "m17s04q3", type: "short", q: { en: "What does a star or request timed out in ping mean?", zh: "Ping 裡的星號或 request timed out 代表什麼？" }, model: { en: "No reply was received before the wait ended.", zh: "在等候結束前沒有收到回覆。" }, keywords: [["no reply", "沒有", "逾時", "timed out", "沒收到"]], why: { en: "It means silence, not a specific broken cable. Use the other tests to locate the silence.", zh: "它代表沒有回應，不是某一條特定的壞線。用其他測試找出沉默的位置。" } }
      ]
    },
    {
      id: "m17s05",
      title: { en: "Host and IOS Commands", zh: "主機與 IOS 指令" },
      objective: { en: "Use host and IOS commands to learn about the devices in a network.", zh: "使用主機和 IOS 指令了解網絡中的設備。" },
      diagram: "cliFlow",
      caption: { en: "Collect facts before you change the configuration.", zh: "在更改設定之前先收集事實。" },
      examTerms: [{ en: "show ip interface brief", zh: "show ip interface brief" }, { en: "ipconfig /all", zh: "ipconfig /all" }, { en: "show mac address-table", zh: "show mac address-table" }],
      blocks: [
        { type: "table", caption: { en: "Commands that answer a question", zh: "能回答問題的指令" }, headers: [{ en: "Question", zh: "問題" }, { en: "Command", zh: "指令" }], rows: [
          [{ en: "What address does this PC have?", zh: "這部電腦有什麼位址？" }, { en: "ipconfig /all", zh: "ipconfig /all" }],
          [{ en: "Is the router interface up?", zh: "路由器介面起來了嗎？" }, { en: "show ip interface brief", zh: "show ip interface brief" }],
          [{ en: "What networks does the router know?", zh: "路由器知道哪些網絡？" }, { en: "show ip route", zh: "show ip route" }],
          [{ en: "Which MAC is on which switch port?", zh: "哪個 MAC 在哪個交換器埠？" }, { en: "show mac address-table", zh: "show mac address-table" }],
          [{ en: "What IP maps to which MAC on this host?", zh: "這部主機上哪個 IP 對應哪個 MAC？" }, { en: "arp -a", zh: "arp -a" }],
          [{ en: "Which conversations are open?", zh: "哪些對話是開著的？" }, { en: "netstat -an", zh: "netstat -an" }],
          [{ en: "Does this name resolve?", zh: "這個名稱能解析嗎？" }, { en: "nslookup", zh: "nslookup" }]
        ]},
        { type: "callout", kind: "lab", en: "When a lab fails, paste the output of show ip interface brief and ipconfig into your notes before you change anything. The mistake is usually visible there.", zh: "當實驗失敗時，在更改任何東西之前，把 show ip interface brief 和 ipconfig 的輸出貼到筆記。錯誤通常已經在那裡看得見。" }
      ],
      quiz: [
        { id: "m17s05q1", type: "mc", q: { en: "Which command shows whether a router interface is administratively down?", zh: "哪一條指令顯示路由器介面是否 administratively down？" }, options: [
          { id: "a", en: "show ip interface brief", zh: "show ip interface brief" },
          { id: "b", en: "banner motd", zh: "banner motd" },
          { id: "c", en: "T568B", zh: "T568B" },
          { id: "d", en: "A hex nibble", zh: "一個十六進位半位元組" }
        ], answer: "a", why: { en: "The Status column shows administratively down, down, or up.", zh: "Status 欄會顯示 administratively down、down 或 up。" } },
        { id: "m17s05q2", type: "mc", q: { en: "Which host command shows the MAC addresses learned by ARP?", zh: "哪一條主機指令顯示 ARP 學到的 MAC 位址？" }, options: [
          { id: "a", en: "arp -a", zh: "arp -a" }, { id: "b", en: "hostname S1", zh: "hostname S1" }, { id: "c", en: "enable", zh: "enable" }, { id: "d", en: "copy running-config startup-config", zh: "copy running-config startup-config" }
        ], answer: "a", why: { en: "arp -a is the PC command. The others are IOS configuration commands.", zh: "arp -a 是電腦指令。其他是 IOS 設定指令。" } },
        { id: "m17s05q3", type: "short", q: { en: "Which IOS command shows the routing table?", zh: "哪一條 IOS 指令顯示路由表？" }, model: { en: "show ip route", zh: "show ip route" }, keywords: [["show ip route"]], why: { en: "Connected, local, static, and default routes appear there.", zh: "直連、本地、靜態和預設路由都會在那裡出現。" } }
      ]
    },
    {
      id: "m17s06",
      title: { en: "Troubleshooting Methodologies", zh: "故障排除方法" },
      objective: { en: "Describe common network troubleshooting methodologies.", zh: "描述常見的網絡故障排除方法。" },
      diagram: "trouble",
      caption: { en: "Divide and conquer often starts at the network layer with ping.", zh: "分而治之常常從網絡層的 ping 開始。" },
      examTerms: [{ en: "top-down", zh: "由上而下" }, { en: "bottom-up", zh: "由下而上" }, { en: "divide and conquer", zh: "分而治之" }],
      blocks: [
        { type: "ul", items: [
          { en: "Top-down starts at the application and moves toward the cable. Use it when the complaint sounds like one app, such as email only.", zh: "由上而下從應用程式開始，再走向線纜。當投訴聽起來只是一個應用，例如只有電郵時，用這個方法。" },
          { en: "Bottom-up starts at the cable, link lights, and physical layer. Use it when many apps fail and you suspect the connection.", zh: "由下而上從線纜、連線燈和實體層開始。當很多應用都失敗，而你懷疑連接時，用這個方法。" },
          { en: "Divide and conquer starts in the middle, often with ping. If the gateway answers, look upward. If it does not, look downward.", zh: "分而治之從中間開始，通常用 ping。如果閘道有回應，就向上找。如果沒有，就向下找。" },
          { en: "Follow the path of the traffic. Compare a working device with a failed one. Substitute a known-good cable or port.", zh: "沿著流量的路徑走。比較正常設備和故障設備。換一條已知良好的線或一個已知良好的埠。" },
          { en: "Guessing without a command output wastes the lab. Write the symptom, the test, and the result.", zh: "沒有指令輸出就猜測，會浪費實驗時間。寫下徵狀、測試和結果。" }
        ]},
        { type: "callout", kind: "exam", en: "The question will describe a symptom and ask which method fits. One application failing suggests top-down. No link light suggests bottom-up. Ping as the first test suggests divide and conquer.", zh: "題目會描述徵狀並問哪種方法適合。只有一個應用失敗，傾向由上而下。沒有連線燈，傾向由下而上。第一次測試就是 ping，傾向分而治之。" }
      ],
      quiz: [
        { id: "m17s06q1", type: "mc", q: { en: "Only the email application fails, and web browsing works. Which method fits first?", zh: "只有電郵應用失敗，網頁瀏覽正常。哪一種方法最適合先用？" }, options: [
          { id: "a", en: "Top-down", zh: "由上而下" },
          { id: "b", en: "Replace every cable before any test", zh: "在任何測試前更換每一條線" },
          { id: "c", en: "Erase the startup configuration", zh: "清除開機設定" },
          { id: "d", en: "Change the MAC OUI", zh: "更改 MAC 的 OUI" }
        ], answer: "a", why: { en: "One working application proves the lower layers are mostly fine. Start with the email settings and server.", zh: "一個仍然可用的應用證明下層大致正常。從電郵設定和伺服器開始。" } },
        { id: "m17s06q2", type: "mc", q: { en: "There is no link light and every application fails. Where should you start?", zh: "沒有連線燈，而且每個應用都失敗。應從哪裡開始？" }, options: [
          { id: "a", en: "Bottom-up, at the physical link", zh: "由下而上，從實體連線開始" },
          { id: "b", en: "The email header format", zh: "電郵標頭格式" },
          { id: "c", en: "The IPv6 documentation prefix only", zh: "只看 IPv6 文件前綴" },
          { id: "d", en: "The banner text", zh: "橫幅文字" }
        ], answer: "a", why: { en: "No link light is physical. Higher-layer theories can wait until the port is up.", zh: "沒有連線燈是實體問題。更高層的理論可以等埠起來之後再說。" } },
        { id: "m17s06q3", type: "short", q: { en: "Name the method that starts testing at the network layer.", zh: "說出從網絡層開始測試的方法。" }, model: { en: "Divide and conquer.", zh: "分而治之。" }, keywords: [["divide", "分而治之", "divide-and-conquer"]], why: { en: "Ping is the middle of the stack. The result tells you whether to move up or down.", zh: "Ping 在協議疊的中間。結果告訴你應向上還是向下。" } }
      ]
    },
    {
      id: "m17s07",
      title: { en: "Troubleshooting Scenarios", zh: "故障情景" },
      objective: { en: "Troubleshoot issues with devices in the network.", zh: "排除網絡設備的問題。" },
      diagram: "trouble",
      caption: { en: "Match the symptom to the layer before you change random settings.", zh: "在隨機更改設定之前，先把徵狀對上正確的層。" },
      examTerms: [{ en: "APIPA", zh: "APIPA" }, { en: "duplex mismatch", zh: "雙工不匹配" }, { en: "wrong gateway", zh: "錯誤閘道" }],
      blocks: [
        { type: "ul", items: [
          { en: "169.254.x.x means the PC did not get DHCP. Check the DHCP server, the VLAN, and whether the client is set to DHCP.", zh: "169.254.x.x 代表電腦沒有取得 DHCP。檢查 DHCP 伺服器、VLAN，以及客戶端是否設為 DHCP。" },
          { en: "Local ping works and remote ping fails: check the gateway address and the router interface.", zh: "本地 ping 成功而遠端 ping 失敗：檢查閘道位址和路由器介面。" },
          { en: "IP ping works and name ping fails: check DNS.", zh: "IP ping 成功而名稱 ping 失敗：檢查 DNS。" },
          { en: "Link light is on, speed is poor, and there are CRC errors or collisions: suspect a duplex mismatch.", zh: "連線燈亮著、速度很差，而且有 CRC 錯誤或碰撞：懷疑雙工不匹配。" },
          { en: "One switch port never learns a MAC: check the cable, the PC NIC, and whether the port is shutdown or in the wrong VLAN.", zh: "一個交換器埠永遠學不到 MAC：檢查線、電腦網卡，以及該埠是否 shutdown 或在錯誤的 VLAN。" },
          { en: "Two hosts with the same IP cause intermittent reachability. Find the duplicate and renumber one.", zh: "兩部主機使用同一個 IP 會造成時好時壞。找出重複的位址並改掉其中一個。" }
        ]},
        { type: "callout", kind: "example", en: "Monday morning the card reader cannot reach the bank. It can ping the till. ipconfig shows gateway 192.168.50.33, but this device is on the staff /27, whose gateway is .1. Someone copied the guest settings. The fix is the staff gateway, not a new router.", zh: "星期一早上讀卡機到不了銀行。它可以 ping 收銀機。ipconfig 顯示閘道 192.168.50.33，但這部設備在員工 /27，閘道應是 .1。有人抄了訪客設定。修正的是員工閘道，不是換一部新路由器。" }
      ],
      quiz: [
        { id: "m17s07q1", type: "mc", q: { en: "A PC has address 169.254.8.9 and cannot reach the gateway. What is the likely cause?", zh: "一部電腦的位址是 169.254.8.9，而且到不了閘道。最可能的原因是什麼？" }, options: [
          { id: "a", en: "It did not receive a DHCP lease", zh: "它沒有收到 DHCP 租約" },
          { id: "b", en: "The address is a valid public web server", zh: "這個位址是一部有效的公共網頁伺服器" },
          { id: "c", en: "HTTPS is using the wrong font", zh: "HTTPS 使用了錯誤的字體" },
          { id: "d", en: "The FCS is a routing protocol", zh: "FCS 是一種路由協定" }
        ], answer: "a", why: { en: "169.254.0.0/16 is link-local addressing used when DHCP fails.", zh: "169.254.0.0/16 是 DHCP 失敗時使用的鏈路本地位址。" } },
        { id: "m17s07q2", type: "mc", q: { en: "Two PCs ping each other. Neither can ping any other network. Both use gateway 10.0.0.1 while their addresses are 192.168.1.10/24 and 192.168.1.11/24. What is wrong?", zh: "兩部電腦可以互 ping。它們都不能 ping 其他網絡。它們的位址是 192.168.1.10/24 和 192.168.1.11/24，但閘道都是 10.0.0.1。哪裡錯了？" }, options: [
          { id: "a", en: "The gateway is not in their subnet", zh: "閘道不在它們的子網絡" },
          { id: "b", en: "The switch cannot forward any frames", zh: "交換器完全不能轉發訊框" },
          { id: "c", en: "Unicast is illegal", zh: "單播是不合法的" },
          { id: "d", en: "IPv6 requires this gateway", zh: "IPv6 要求這個閘道" }
        ], answer: "a", why: { en: "Local pings prove the switch path. 10.0.0.1 is not inside 192.168.1.0/24, so remote traffic has nowhere valid to go.", zh: "本地 ping 證明交換器路徑正常。10.0.0.1 不在 192.168.1.0/24 裡，所以遠端流量沒有有效的去處。" } },
        { id: "m17s07q3", type: "long", q: { en: "A PC can ping 8.8.8.8 but cannot open http://example.com. Give the likely fault and two commands you would run.", zh: "一部電腦可以 ping 8.8.8.8，但不能打開 http://example.com。說出可能的故障，以及你會執行的兩條指令。" }, model: { en: "Name resolution is the likely fault because a public IP answers. Run nslookup example.com and ipconfig /all to see the DNS server. Also try ping example.com to compare it with the numeric ping.", zh: "可能的故障是名稱解析，因為一個公共 IP 有回應。執行 nslookup example.com 和 ipconfig /all 查看 DNS 伺服器。也可以 ping example.com，和數字 ping 比較。" }, points: [
          { en: "Identifies DNS or name resolution.", zh: "指出 DNS 或名稱解析。" },
          { en: "Includes nslookup or an equivalent DNS test.", zh: "包含 nslookup 或同等的 DNS 測試。" },
          { en: "Checks the DNS server setting.", zh: "檢查 DNS 伺服器設定。" }
        ], why: { en: "Numeric success plus name failure is the classic DNS symptom.", zh: "數字成功而名稱失敗，是典型的 DNS 徵狀。" } }
      ]
    },
    {
      id: "m17s08",
      title: { en: "Capstone: The Bookshop Network", zh: "總結：書店網絡" },
      objective: { en: "Build and verify a small two-LAN network with addressing, gateway, and SSH.", zh: "建立並驗證一個有定址、閘道和 SSH 的雙區域網小型網絡。" },
      diagram: "router",
      caption: { en: "Staff and guest are different subnets on one router.", zh: "員工和訪客是同一部路由器上的不同子網絡。" },
      examTerms: [{ en: "address plan", zh: "定址計劃" }, { en: "verification", zh: "驗證" }],
      blocks: [
        { type: "p", en: "This original lab is the shape of the course final skills: one router, one switch, two groups of users, documented addresses, and proof that it works. It is not a copy of a Packet Tracer assessment file.", zh: "這個原創實驗的形狀和課程期末技能相同：一部路由器、一部交換器、兩組用戶、寫下來的位址，以及證明它能工作。它不是某個 Packet Tracer 評估檔的副本。" },
        { type: "table", caption: { en: "Address plan for 192.168.50.0/24", zh: "192.168.50.0/24 的定址計劃" }, headers: [{ en: "Name", zh: "名稱" }, { en: "Network", zh: "網絡" }, { en: "Gateway", zh: "閘道" }, { en: "Broadcast", zh: "廣播" }], rows: [
          [{ en: "Staff", zh: "員工" }, "192.168.50.0/27", "192.168.50.1", "192.168.50.31"],
          [{ en: "Guest", zh: "訪客" }, "192.168.50.32/28", "192.168.50.33", "192.168.50.47"]
        ]},
        { type: "ul", items: [
          { en: "Put a staff PC at 192.168.50.10/27, gateway .1. Put a guest PC at 192.168.50.40/28, gateway .33.", zh: "員工電腦設為 192.168.50.10/27，閘道 .1。訪客電腦設為 192.168.50.40/28，閘道 .33。" },
          { en: "The switch SVI can be 192.168.50.2/27 with ip default-gateway 192.168.50.1 so you can manage it from the staff LAN.", zh: "交換器 SVI 可以是 192.168.50.2/27，ip default-gateway 192.168.50.1，以便從員工區域網管理它。" },
          { en: "Router interfaces need no shutdown. SSH needs a domain name, a key, a user, and transport input ssh.", zh: "路由器介面需要 no shutdown。SSH 需要網域名稱、金鑰、用戶和 transport input ssh。" },
          { en: "Verify: staff PC pings its gateway, the switch, the guest PC, and the guest gateway. Repeat from the guest PC.", zh: "驗證：員工電腦 ping 自己的閘道、交換器、訪客電腦和訪客閘道。再從訪客電腦重複。" }
        ]},
        { type: "cli", title: { en: "Router interfaces for the plan", zh: "這個計劃的路由器介面" }, text: "interface GigabitEthernet0/0/0\ndescription Staff\nip address 192.168.50.1 255.255.255.224\nno shutdown\ninterface GigabitEthernet0/0/1\ndescription Guest\nip address 192.168.50.33 255.255.255.240\nno shutdown" },
        { type: "callout", kind: "lab", en: "If staff can ping .1 but not .33, the guest interface is down or the cable is in the wrong router port. If they can ping .33 but not the guest PC, check the guest PC address and the switch port.", zh: "如果員工可以 ping .1 但不能 ping .33，訪客介面沒有啟動，或線插錯了路由器埠。如果可以 ping .33 但不能 ping 訪客電腦，就檢查訪客電腦的位址和交換器埠。" }
      ],
      quiz: [
        { id: "m17s08q1", type: "mc", q: { en: "Which mask matches the staff /27?", zh: "哪一個遮罩符合員工的 /27？" }, options: [
          { id: "a", en: "255.255.255.224", zh: "255.255.255.224" },
          { id: "b", en: "255.255.255.240", zh: "255.255.255.240" },
          { id: "c", en: "255.255.255.192", zh: "255.255.255.192" },
          { id: "d", en: "255.255.0.0", zh: "255.255.0.0" }
        ], answer: "a", why: { en: "/27 is 224. /28 is 240. /26 is 192. The guest LAN is the /28.", zh: "/27 是 224。/28 是 240。/26 是 192。訪客區域網才是 /28。" } },
        { id: "m17s08q2", type: "mc", q: { en: "Which gateway must the guest PC 192.168.50.40/28 use?", zh: "訪客電腦 192.168.50.40/28 必須使用哪一個閘道？" }, options: [
          { id: "a", en: "192.168.50.33", zh: "192.168.50.33" },
          { id: "b", en: "192.168.50.1", zh: "192.168.50.1" },
          { id: "c", en: "192.168.50.47", zh: "192.168.50.47" },
          { id: "d", en: "192.168.50.32", zh: "192.168.50.32" }
        ], answer: "a", why: { en: ".33 is the first usable address of 192.168.50.32/28. .32 is the network and .47 is the broadcast. .1 is the staff gateway.", zh: ".33 是 192.168.50.32/28 的第一個可用位址。.32 是網絡，.47 是廣播。.1 是員工閘道。" } },
        { id: "m17s08q3", type: "long", q: { en: "List the checks you would perform, in order, to prove the bookshop network works after configuration.", zh: "按次序列出你在設定完成後，會用來證明書店網絡正常的檢查。" }, model: { en: "Check both router interfaces are up/up with the planned addresses. Check the staff and guest PCs have the correct address, mask, and gateway. Ping the local gateway from each PC. Ping across from staff to guest. Ping the switch SVI from the staff LAN. Confirm SSH works and Telnet does not.", zh: "檢查兩個路由器介面都是 up/up，而且位址符合計劃。檢查員工和訪客電腦的位址、遮罩和閘道正確。每部電腦 ping 自己的閘道。從員工 ping 到訪客。從員工區域網 ping 交換器 SVI。確認 SSH 可用而 Telnet 不可用。" }, points: [
          { en: "Checks interface status and addresses.", zh: "檢查介面狀態和位址。" },
          { en: "Checks PC addressing.", zh: "檢查電腦定址。" },
          { en: "Includes a local ping and a cross-LAN ping.", zh: "包含本地 ping 和跨區域網 ping。" },
          { en: "Includes a management check such as SSH or the switch SVI.", zh: "包含 SSH 或交換器 SVI 這類管理檢查。" }
        ], why: { en: "A build is not finished when the commands have been typed. It is finished when the tests match the plan.", zh: "實驗不是在指令輸入完就結束。當測試結果和計劃相符時，它才結束。" } }
      ]
    }
  ]
});

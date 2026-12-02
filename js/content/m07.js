window.CCNA_MODULES = window.CCNA_MODULES || [];
window.CCNA_MODULES.push({
  id: "m07",
  num: 7,
  group: 2,
  title: { en: "Ethernet Switching", zh: "乙太網交換" },
  objective: { en: "Explain how Ethernet operates in a switched network.", zh: "解釋乙太網在交換網絡中如何運作。" },
  labs: [
    { id: "m07l1", en: "Ping between two PCs and then run show mac address-table on the switch. Confirm each PC MAC is learned on the port where that PC is plugged in.", zh: "讓兩部電腦互 ping，然後在交換器執行 show mac address-table。確認每部電腦的 MAC 學在它所插入的連接埠上。" }
  ],
  sections: [
    {
      id: "m07s01",
      title: { en: "Ethernet Frame", zh: "乙太網訊框" },
      objective: { en: "Explain how the Ethernet sublayers are related to the frame fields.", zh: "解釋乙太網子層和訊框欄位的關係。" },
      diagram: "frame",
      caption: { en: "Ethernet II uses a Type field. 0x0800 means IPv4 is inside.", zh: "Ethernet II 使用 Type 欄位。0x0800 代表裡面是 IPv4。" },
      examTerms: [{ en: "Ethernet II", zh: "Ethernet II" }, { en: "EtherType", zh: "EtherType" }, { en: "preamble", zh: "前導碼" }],
      blocks: [
        { type: "p", en: "Ethernet has a MAC sublayer that builds the frame and an LLC function that helps identify the upper protocol. The Ethernet II frame used on modern networks has a Type field for that job.", zh: "乙太網有一個組訊框的 MAC 子層，以及幫助辨認上層協定的 LLC 功能。現代網絡使用的 Ethernet II 訊框用 Type 欄位做這件事。" },
        { type: "ul", items: [
          { en: "Preamble and start frame delimiter help the receiver lock onto the incoming bits. They are not the addresses.", zh: "前導碼和起始訊框分隔符幫助接收端鎖定進來的位元。它們不是位址。" },
          { en: "Destination MAC comes before source MAC. Both are 6 bytes.", zh: "目的 MAC 在來源 MAC 之前。兩者都是 6 位元組。" },
          { en: "EtherType 0x0800 means IPv4. 0x86DD means IPv6. 0x0806 means ARP.", zh: "EtherType 0x0800 代表 IPv4。0x86DD 代表 IPv6。0x0806 代表 ARP。" },
          { en: "The data field is 46 to 1500 bytes. If the packet is shorter, padding is added. The usual maximum is called the MTU of 1500 bytes for the IP packet.", zh: "數據欄位是 46 到 1500 位元組。封包太短時會加上填充。IP 封包常見的最大值稱為 MTU，是 1500 位元組。" },
          { en: "FCS is 4 bytes. A minimum Ethernet frame, excluding preamble, is 64 bytes.", zh: "FCS 是 4 位元組。不計前導碼，最小的乙太網訊框是 64 位元組。" }
        ]},
        { type: "callout", kind: "exam", en: "If the Type field is 0x0800, the next header you expect is IPv4, not a second Ethernet header.", zh: "如果 Type 是 0x0800，下一個你預期的標頭是 IPv4，不是另一個乙太網標頭。" }
      ],
      quiz: [
        { id: "m07s01q1", type: "mc", q: { en: "Which EtherType indicates IPv4?", zh: "哪一個 EtherType 代表 IPv4？" }, options: [
          { id: "a", en: "0x0800", zh: "0x0800" }, { id: "b", en: "0x86DD", zh: "0x86DD" }, { id: "c", en: "22", zh: "22" }, { id: "d", en: "255.255.255.0", zh: "255.255.255.0" }
        ], answer: "a", why: { en: "0x0800 is IPv4. 0x86DD is IPv6. 22 is the SSH port. 255.255.255.0 is a mask.", zh: "0x0800 是 IPv4。0x86DD 是 IPv6。22 是 SSH 連接埠。255.255.255.0 是遮罩。" } },
        { id: "m07s01q2", type: "mc", q: { en: "How long is an Ethernet MAC address?", zh: "乙太網 MAC 位址有多長？" }, options: [
          { id: "a", en: "48 bits, or 6 bytes", zh: "48 位元，即 6 位元組" }, { id: "b", en: "32 bits, like an IPv4 address", zh: "32 位元，和 IPv4 位址一樣" }, { id: "c", en: "128 bits, like an IPv6 address", zh: "128 位元，和 IPv6 位址一樣" }, { id: "d", en: "4 bits, one nibble", zh: "4 位元，一個半位元組" }
        ], answer: "a", why: { en: "A MAC address is 48 bits. IPv4 is 32 bits. IPv6 is 128 bits.", zh: "MAC 位址是 48 位元。IPv4 是 32 位元。IPv6 是 128 位元。" } },
        { id: "m07s01q3", type: "short", q: { en: "Which field comes first in the Ethernet header: destination MAC or source MAC?", zh: "乙太網標頭中，目的 MAC 和來源 MAC 哪一個在前？" }, model: { en: "Destination MAC comes first.", zh: "目的 MAC 在前。" }, keywords: [["destination", "目的"]], why: { en: "The receiver can start filtering on the destination before it has read the source.", zh: "接收端可以先按目的位址過濾，然後才讀來源。" } }
      ]
    },
    {
      id: "m07s02",
      title: { en: "Ethernet MAC Address", zh: "乙太網 MAC 位址" },
      objective: { en: "Describe the Ethernet MAC address.", zh: "描述乙太網 MAC 位址。" },
      diagram: "macTable",
      caption: { en: "A MAC address identifies a NIC. The first half identifies the maker.", zh: "MAC 位址識別一張網卡。前半部分識別製造商。" },
      examTerms: [{ en: "OUI", zh: "組織唯一識別碼" }, { en: "unicast MAC", zh: "單播 MAC" }, { en: "broadcast MAC", zh: "廣播 MAC" }],
      blocks: [
        { type: "ul", items: [
          { en: "A MAC address is burned into a NIC, or assigned by software for a virtual machine. It is a Layer 2 address.", zh: "MAC 位址燒錄在網卡上，或由軟件分配給虛擬機器。它是第 2 層位址。" },
          { en: "The first 24 bits are the organizationally unique identifier, OUI, which identifies the manufacturer. The last 24 bits are assigned by that manufacturer.", zh: "前 24 位元是組織唯一識別碼 OUI，用來識別製造商。後 24 位元由該製造商分配。" },
          { en: "The least significant bit of the first octet is the I/G bit. 0 means unicast. 1 means multicast or broadcast. In hex, an odd first octet is group traffic.", zh: "第一個位元組最低的位元是 I/G 位。0 是單播。1 是多播或廣播。用十六進位看，第一個位元組是奇數就是群組流量。" },
          { en: "The broadcast MAC is FF:FF:FF:FF:FF:FF. Every NIC on the LAN processes it.", zh: "廣播 MAC 是 FF:FF:FF:FF:FF:FF。區域網上的每張網卡都會處理它。" },
          { en: "IPv4 multicast often maps to MAC addresses that start with 01:00:5E.", zh: "IPv4 多播常常對應以 01:00:5E 開頭的 MAC 位址。" }
        ]},
        { type: "callout", kind: "example", en: "Two USB Ethernet adapters can look identical and still have different MAC addresses. The switch uses that difference to keep their traffic apart.", zh: "兩個 USB 網卡看起來可以完全一樣，MAC 位址仍然不同。交換器就靠這個分別把它們的流量分開。" },
        { type: "callout", kind: "exam", en: "IP is logical and can change when a host moves to a new network. The MAC identifies the NIC on the local link and does not route across the internet by itself.", zh: "IP 是邏輯的，主機換到新網絡時可以改變。MAC 識別本地鏈路上的網卡，它本身不會跨越互聯網被路由。" }
      ],
      quiz: [
        { id: "m07s02q1", type: "mc", q: { en: "What is the Ethernet broadcast address?", zh: "乙太網廣播位址是什麼？" }, options: [
          { id: "a", en: "FF:FF:FF:FF:FF:FF", zh: "FF:FF:FF:FF:FF:FF" },
          { id: "b", en: "192.168.1.255", zh: "192.168.1.255" },
          { id: "c", en: "0.0.0.0", zh: "0.0.0.0" },
          { id: "d", en: "127.0.0.1", zh: "127.0.0.1" }
        ], answer: "a", why: { en: "FF:FF:FF:FF:FF:FF is the MAC broadcast. 192.168.1.255 is an IPv4 broadcast for one subnet, which is a different layer.", zh: "FF:FF:FF:FF:FF:FF 是 MAC 廣播。192.168.1.255 是某個子網絡的 IPv4 廣播，屬於另一層。" } },
        { id: "m07s02q2", type: "mc", q: { en: "What do the first 24 bits of a MAC address usually identify?", zh: "MAC 位址的前 24 位元通常識別什麼？" }, options: [
          { id: "a", en: "The manufacturer, the OUI", zh: "製造商，即 OUI" },
          { id: "b", en: "The default gateway", zh: "預設閘道" },
          { id: "c", en: "The TCP source port", zh: "TCP 來源埠" },
          { id: "d", en: "The IOS version", zh: "IOS 版本" }
        ], answer: "a", why: { en: "The OUI is the vendor portion. The remaining 24 bits are the vendor's unique assignment for that NIC.", zh: "OUI 是廠商部分。其餘 24 位元是廠商給該網卡的唯一編號。" } },
        { id: "m07s02q3", type: "short", q: { en: "How many bits are in a MAC address?", zh: "一個 MAC 位址有多少個位元？" }, model: { en: "48", zh: "48" }, keywords: [["48"]], why: { en: "48 bits is 12 hex digits, or 6 bytes.", zh: "48 位元就是 12 個十六進位數字，或 6 位元組。" } }
      ]
    },
    {
      id: "m07s03",
      title: { en: "The MAC Address Table", zh: "MAC 位址表" },
      objective: { en: "Explain how a switch builds its MAC address table and forwards frames.", zh: "解釋交換器如何建立 MAC 位址表並轉發訊框。" },
      diagram: "macTable",
      caption: { en: "Learn the source. Forward or flood the destination.", zh: "學習來源。按目的轉發或泛洪。" },
      examTerms: [{ en: "MAC address table", zh: "MAC 位址表" }, { en: "flood", zh: "泛洪" }, { en: "filter", zh: "過濾" }, { en: "aging", zh: "老化" }],
      blocks: [
        { type: "p", en: "A switch is faster and safer than a hub because it learns. It records the source MAC of every incoming frame together with the port that frame arrived on.", zh: "交換器比集線器更快也更安全，因為它會學習。它把每個進來的訊框的來源 MAC，連同該訊框進入的連接埠一起記下。" },
        { type: "ol", items: [
          { en: "Learn: look at the source MAC and the ingress port. Refresh the entry. The default aging time on many Cisco switches is 300 seconds.", zh: "學習：看來源 MAC 和進入的連接埠。刷新該項目。很多 Cisco 交換器的預設老化時間是 300 秒。" },
          { en: "If the destination is a known unicast on a different port, forward it out only that port.", zh: "如果目的是已知單播，而且在另一個連接埠，就只從該連接埠轉發。" },
          { en: "If the destination is an unknown unicast, flood it out every port except the one it came in on.", zh: "如果目的是未知單播，就向除了進來的連接埠以外的所有連接埠泛洪。" },
          { en: "If the destination MAC is already learned on the same port the frame arrived on, filter it. Do not send it back out.", zh: "如果目的 MAC 已經學在訊框進來的同一個連接埠，就過濾它。不要再送出去。" },
          { en: "Broadcast and many multicast frames are flooded.", zh: "廣播和很多多播訊框會被泛洪。" }
        ]},
        { type: "callout", kind: "example", en: "PC1 sends its first frame. The switch does not yet know PC2, so it floods. PC2 answers. Now the switch knows both ports and the next frames go only where they belong. Other PCs stop hearing that conversation.", zh: "PC1 送出第一個訊框。交換器還不認識 PC2，所以泛洪。PC2 回答。現在交換器認識兩個連接埠，之後的訊框只去該去的地方。其他電腦就不會再聽到這段對話。" },
        { type: "callout", kind: "exam", en: "The switch learns from the source address, never from the destination. If you say it learns the destination, the question is already wrong.", zh: "交換器從來源位址學習，不會從目的位址學習。如果你說它學習目的位址，這題就已經錯了。" }
      ],
      quiz: [
        { id: "m07s03q1", type: "mc", q: { en: "How does a switch learn a MAC address?", zh: "交換器怎樣學習一個 MAC 位址？" }, options: [
          { id: "a", en: "It reads the source MAC and the port the frame arrived on", zh: "它讀取來源 MAC 和訊框進入的連接埠" },
          { id: "b", en: "It reads only the destination IP", zh: "它只讀取目的 IP" },
          { id: "c", en: "It copies the startup configuration from the PC", zh: "它從電腦複製開機設定" },
          { id: "d", en: "It asks DNS", zh: "它詢問 DNS" }
        ], answer: "a", why: { en: "Source MAC plus ingress port builds the table. The destination is used for the forwarding decision.", zh: "來源 MAC 加進入的連接埠用來建立位址表。目的位址用來做轉發決定。" } },
        { id: "m07s03q2", type: "mc", q: { en: "A unicast destination is not in the MAC address table. What does the switch do?", zh: "一個單播目的不在 MAC 位址表裡。交換器會怎樣做？" }, options: [
          { id: "a", en: "Flood the frame out all ports except the ingress port", zh: "向除進入埠以外的所有連接埠泛洪" },
          { id: "b", en: "Drop it immediately as a security policy", zh: "立刻把它當作安全政策丟棄" },
          { id: "c", en: "Send it only to the default gateway", zh: "只把它送給預設閘道" },
          { id: "d", en: "Convert it to an IPv6 packet", zh: "把它轉成 IPv6 封包" }
        ], answer: "a", why: { en: "Unknown unicast is flooded so the real destination can answer and be learned. It is not dropped by default.", zh: "未知單播會被泛洪，讓真正的目的可以回答並被學習。預設不會丟棄。" } },
        { id: "m07s03q3", type: "long", q: { en: "PC-A on port 1 sends a frame to PC-B. The switch already knows PC-A on port 1 and does not know PC-B. Describe what the switch records and where it sends the frame.", zh: "連接埠 1 上的 PC-A 向 PC-B 發送訊框。交換器已經知道 PC-A 在連接埠 1，但不知道 PC-B。描述交換器會記錄什麼，以及把訊框送到哪裡。" }, model: { en: "The switch refreshes PC-A on port 1 from the source MAC. Because PC-B is an unknown unicast, it floods the frame out every other port. It does not learn PC-B until a frame arrives with PC-B as the source.", zh: "交換器根據來源 MAC 刷新 PC-A 在連接埠 1。因為 PC-B 是未知單播，它會向其他每一個連接埠泛洪。直到有一個以來源為 PC-B 的訊框進來，它才會學習 PC-B。" }, points: [
          { en: "Says learning uses the source MAC.", zh: "說明學習使用來源 MAC。" },
          { en: "Says the unknown destination is flooded, not only dropped.", zh: "說明未知目的會被泛洪，而不是只被丟棄。" },
          { en: "Says the flood does not go back out port 1.", zh: "說明泛洪不會送回連接埠 1。" }
        ], why: { en: "Separate the learn step from the forward step. They use different address fields.", zh: "把學習步驟和轉發步驟分開。它們使用不同的位址欄位。" } }
      ]
    },
    {
      id: "m07s04",
      title: { en: "Switch Speeds and Forwarding Methods", zh: "交換器速度與轉發方法" },
      objective: { en: "Describe switch forwarding methods and port settings available on Layer 2 switch ports.", zh: "描述第二層交換器連接埠的轉發方法和埠設定。" },
      diagram: "macTable",
      caption: { en: "Store-and-forward checks the whole frame. Cut-through starts after the destination MAC.", zh: "儲存轉發會檢查整個訊框。快速轉發在讀到目的 MAC 後就開始。" },
      examTerms: [{ en: "store-and-forward", zh: "儲存轉發" }, { en: "cut-through", zh: "快速轉發" }, { en: "duplex", zh: "雙工" }, { en: "Auto-MDIX", zh: "Auto-MDIX" }],
      blocks: [
        { type: "ul", items: [
          { en: "Store-and-forward receives the entire frame, checks the FCS, and then forwards it. A bad frame is dropped. This method is required when ingress and egress speeds differ, because the frame must be buffered.", zh: "儲存轉發先收完整個訊框，檢查 FCS，然後才轉發。壞訊框會被丟棄。當進入和離開的速度不同時必須使用這個方法，因為訊框要先緩衝。" },
          { en: "Cut-through starts forwarding after it has read the destination MAC. Latency is lower. A bad FCS may be forwarded because the trailer has not been seen yet.", zh: "快速轉發在讀到目的 MAC 後就開始轉發。延遲較低。因為還沒看到標尾，FCS 錯誤的訊框也可能被轉發。" },
          { en: "Fragment-free is a form of cut-through that waits for the first 64 bytes so most collision fragments are filtered.", zh: "Fragment-free 是快速轉發的一種，它會等首 64 位元組，從而過濾大部分碰撞碎片。" },
          { en: "Port settings include speed and duplex. Auto-negotiation lets the two ends pick the best common values. A duplex mismatch causes late collisions, CRC errors, and a link that seems up but is slow.", zh: "連接埠設定包括速度和雙工。自動協商讓兩端選擇共同的最佳值。雙工不匹配會造成晚期碰撞、CRC 錯誤，以及看起來已連接但很慢的線路。" },
          { en: "Auto-MDIX automatically adjusts for straight-through or crossover. mdix auto is the related interface command on many Cisco switches.", zh: "Auto-MDIX 會自動配合直連線或交叉線。很多 Cisco 交換器的相關介面指令是 mdix auto。" },
          { en: "Each switch port is its own collision domain. All ports in the same VLAN are one broadcast domain until a router or Layer 3 device splits them.", zh: "每個交換器連接埠是自己的碰撞域。同一個 VLAN 的所有連接埠屬於一個廣播域，直到路由器或第三層設備把它們分開。" }
        ]},
        { type: "callout", kind: "example", en: "One end of a link is forced to 100 Mbps full duplex and the other end autonegotiates to half duplex. The link light is on, but copies of a large file crawl and the switch counts collisions. Set both ends the same way.", zh: "線路一端被強制為 100 Mbps 全雙工，另一端自動協商成半雙工。連線燈是亮的，但大型檔案複製很慢，交換器還會計算碰撞。把兩端設成同一種方式。" }
      ],
      quiz: [
        { id: "m07s04q1", type: "mc", q: { en: "Which forwarding method checks the FCS before sending the frame?", zh: "哪一種轉發方法會在送出訊框前檢查 FCS？" }, options: [
          { id: "a", en: "Store-and-forward", zh: "儲存轉發" }, { id: "b", en: "Cut-through", zh: "快速轉發" }, { id: "c", en: "A banner MOTD", zh: "MOTD 橫幅" }, { id: "d", en: "Telnet", zh: "Telnet" }
        ], answer: "a", why: { en: "Store-and-forward buffers the whole frame and checks the FCS. Cut-through begins before the FCS arrives.", zh: "儲存轉發會緩衝整個訊框並檢查 FCS。快速轉發在 FCS 到達前就開始。" } },
        { id: "m07s04q2", type: "mc", q: { en: "What does a duplex mismatch often cause?", zh: "雙工不匹配常常造成什麼？" }, options: [
          { id: "a", en: "Slow performance and collisions or CRC errors", zh: "性能變慢，以及碰撞或 CRC 錯誤" },
          { id: "b", en: "A new IPv6 network automatically", zh: "自動出現一個新的 IPv6 網絡" },
          { id: "c", en: "Deletion of the MAC address", zh: "刪除 MAC 位址" },
          { id: "d", en: "Conversion of TCP into UDP", zh: "把 TCP 轉成 UDP" }
        ], answer: "a", why: { en: "One side sends whenever it wants while the other side still thinks the medium is shared. Errors and poor throughput follow.", zh: "一端隨時發送，另一端仍然以為媒介是共享的。接著就會出現錯誤和很差的吞吐量。" } },
        { id: "m07s04q3", type: "short", q: { en: "How many collision domains does a 24-port switch create when each port connects one device?", zh: "一部 24 埠交換器，每個埠接一部設備時，會產生多少個碰撞域？" }, model: { en: "24", zh: "24" }, keywords: [["24"]], why: { en: "Each switch port is a separate collision domain. A hub would have been one collision domain for all ports.", zh: "每個交換器連接埠是一個獨立的碰撞域。集線器則是所有埠共用一個碰撞域。" } }
      ]
    }
  ]
});

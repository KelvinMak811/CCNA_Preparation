window.CCNA_MODULES = window.CCNA_MODULES || [];
window.CCNA_MODULES.push({
  id: "m11",
  num: 11,
  group: 4,
  title: { en: "IPv4 Addressing", zh: "IPv4 定址" },
  objective: { en: "Calculate an IPv4 subnetting scheme to segment a network.", zh: "計算 IPv4 子網絡方案來劃分網絡。" },
  labs: [
    { id: "m11l1", en: "Use the subnet calculator on 192.168.10.77/26 and write the network, first host, last host, and broadcast by hand before you look.", zh: "先在紙上計算 192.168.10.77/26 的網絡、第一個主機、最後一個主機和廣播，再用子網絡計算機核對。" },
    { id: "m11l2", en: "In the VLSM tool, allocate Staff 50, Guest 20, CCTV 10, and WAN 2 from 192.168.10.0/24. Then type the plan into Packet Tracer.", zh: "在 VLSM 工具把 192.168.10.0/24 分給員工 50、訪客 20、閉路電視 10 和廣域網 2。然後把計劃輸入 Packet Tracer。" }
  ],
  sections: [
    {
      id: "m11s01",
      title: { en: "IPv4 Address Structure", zh: "IPv4 位址結構" },
      objective: { en: "Describe the network portion, the host portion, and the subnet mask.", zh: "描述網絡部分、主機部分和子網絡遮罩。" },
      diagram: "subnet",
      caption: { en: "The mask decides which bits are the network and which bits are the host.", zh: "遮罩決定哪些位元是網絡，哪些位元是主機。" },
      examTerms: [{ en: "prefix length", zh: "前綴長度" }, { en: "subnet mask", zh: "子網絡遮罩" }, { en: "octet", zh: "位元組" }],
      blocks: [
        { type: "p", en: "An IPv4 address is 32 bits, written as four decimal octets from 0 to 255. The subnet mask, or prefix length, marks how many of those bits identify the network.", zh: "IPv4 位址有 32 位元，寫成四個 0 到 255 的十進位位元組。子網絡遮罩或前綴長度標出其中多少個位元用來識別網絡。" },
        { type: "ul", items: [
          { en: "A mask bit of 1 is a network bit. A mask bit of 0 is a host bit. /24 means the first 24 bits are network bits, written 255.255.255.0.", zh: "遮罩位元 1 是網絡位元。遮罩位元 0 是主機位元。/24 代表前 24 位元是網絡位元，寫成 255.255.255.0。" },
          { en: "AND the address with the mask to get the network address. Host bits of the network address are all 0.", zh: "把位址和遮罩做 AND 就得到網絡位址。網絡位址的主機位元全是 0。" },
          { en: "The broadcast address has all host bits set to 1. It addresses every host in that subnet.", zh: "廣播位址的主機位元全是 1。它用來稱呼該子網絡的每一部主機。" },
          { en: "Usable hosts are the addresses between the network and the broadcast. The usual count is 2 to the power of host bits, minus 2.", zh: "可用主機是網絡位址和廣播位址之間的位址。一般數量是 2 的主機位元次方再減 2。" },
          { en: "/24 has 8 host bits and 254 usable hosts. /26 has 6 host bits and 62 usable hosts.", zh: "/24 有 8 個主機位元和 254 個可用主機。/26 有 6 個主機位元和 62 個可用主機。" }
        ]},
        { type: "callout", kind: "example", en: "192.168.1.10 with mask 255.255.255.0 is network 192.168.1.0, usable .1 through .254, and broadcast .255. The same address with /26 is in network 192.168.1.0 still, because 10 is between 0 and 63.", zh: "192.168.1.10 配遮罩 255.255.255.0 的網絡是 192.168.1.0，可用 .1 到 .254，廣播是 .255。同一個位址如果是 /26，網絡仍然是 192.168.1.0，因為 10 位於 0 和 63 之間。" }
      ],
      quiz: [
        { id: "m11s01q1", type: "mc", q: { en: "How many usable hosts are in a /24 network?", zh: "一個 /24 網絡有多少個可用主機？" }, options: [
          { id: "a", en: "254", zh: "254" }, { id: "b", en: "256", zh: "256" }, { id: "c", en: "255", zh: "255" }, { id: "d", en: "24", zh: "24" }
        ], answer: "a", why: { en: "2^8 is 256 addresses. Remove the network and broadcast addresses and 254 remain.", zh: "2 的 8 次方是 256 個位址。除去網絡位址和廣播位址，剩下 254 個。" } },
        { id: "m11s01q2", type: "mc", q: { en: "What is the dotted-decimal mask for /26?", zh: "/26 的點分十進位遮罩是什麼？" }, options: [
          { id: "a", en: "255.255.255.192", zh: "255.255.255.192" },
          { id: "b", en: "255.255.255.128", zh: "255.255.255.128" },
          { id: "c", en: "255.255.255.224", zh: "255.255.255.224" },
          { id: "d", en: "255.255.255.240", zh: "255.255.255.240" }
        ], answer: "a", why: { en: "/25 is 128, /26 is 192, /27 is 224, /28 is 240. 192 in binary is 11000000.", zh: "/25 是 128，/26 是 192，/27 是 224，/28 是 240。192 的二進位是 11000000。" } },
        { id: "m11s01q3", type: "short", q: { en: "How do you calculate the network address from an IP and a mask?", zh: "怎樣由 IP 和遮罩計算網絡位址？" }, model: { en: "AND the IP address with the subnet mask.", zh: "把 IP 位址和子網絡遮罩做 AND。" }, keywords: [["and", "與", "遮罩"]], why: { en: "Host bits become 0. That result is the network address.", zh: "主機位元變成 0。這個結果就是網絡位址。" } }
      ]
    },
    {
      id: "m11s02",
      title: { en: "IPv4 Unicast, Broadcast, and Multicast", zh: "IPv4 單播、廣播與多播" },
      objective: { en: "Compare unicast, broadcast, and multicast IPv4 addresses.", zh: "比較 IPv4 單播、廣播和多播位址。" },
      diagram: "subnet",
      caption: { en: "Unicast is one host. Broadcast is every host in the subnet. Multicast is a group.", zh: "單播是一部主機。廣播是子網絡裡的每一部主機。多播是一組。" },
      examTerms: [{ en: "unicast", zh: "單播" }, { en: "broadcast", zh: "廣播" }, { en: "multicast", zh: "多播" }],
      blocks: [
        { type: "ul", items: [
          { en: "Unicast is one-to-one. A normal host address such as 192.168.1.10 is unicast.", zh: "單播是一對一。192.168.1.10 這類普通主機位址是單播。" },
          { en: "Directed broadcast is the broadcast address of a subnet, such as 192.168.1.255 for 192.168.1.0/24. It targets every host in that subnet.", zh: "定向廣播是一個子網絡的廣播位址，例如 192.168.1.0/24 的 192.168.1.255。它的目標是該子網絡的每一部主機。" },
          { en: "Limited broadcast is 255.255.255.255. It stays on the local network and is used by a host that does not yet know its own network, such as a DHCP discover.", zh: "有限廣播是 255.255.255.255。它留在本地網絡，用於還不知道自己網絡的主機，例如 DHCP 發現。" },
          { en: "Multicast is 224.0.0.0 to 239.255.255.255, which is 224.0.0.0/4. One packet can reach a group that asked to listen.", zh: "多播是 224.0.0.0 到 239.255.255.255，即 224.0.0.0/4。一個封包可以到達一組已經要求接收的主機。" },
          { en: "The network address and the broadcast address must not be assigned to a host.", zh: "網絡位址和廣播位址不可以分配給主機。" }
        ]},
        { type: "callout", kind: "example", en: "A teacher sending a worksheet to one student is unicast. A bell that rings in every classroom on that floor is a broadcast. A message that only the computers which joined the software-update group receive is multicast.", zh: "老師把工作紙發給一個學生是單播。這一層每個課室都響起的鈴聲是廣播。只有加入了軟件更新群組的電腦才收到的訊息是多播。" }
      ],
      quiz: [
        { id: "m11s02q1", type: "mc", q: { en: "Which address is the directed broadcast for 192.168.1.0/24?", zh: "哪一個是 192.168.1.0/24 的定向廣播？" }, options: [
          { id: "a", en: "192.168.1.255", zh: "192.168.1.255" }, { id: "b", en: "192.168.1.0", zh: "192.168.1.0" }, { id: "c", en: "224.0.0.1", zh: "224.0.0.1" }, { id: "d", en: "192.168.1.1", zh: "192.168.1.1" }
        ], answer: "a", why: { en: ".0 is the network. .255 is the broadcast. .1 is a usable host. 224.0.0.1 is multicast.", zh: ".0 是網絡。.255 是廣播。.1 是可用主機。224.0.0.1 是多播。" } },
        { id: "m11s02q2", type: "mc", q: { en: "Which range is IPv4 multicast?", zh: "哪一個範圍是 IPv4 多播？" }, options: [
          { id: "a", en: "224.0.0.0 to 239.255.255.255", zh: "224.0.0.0 到 239.255.255.255" },
          { id: "b", en: "192.168.0.0 to 192.168.255.255", zh: "192.168.0.0 到 192.168.255.255" },
          { id: "c", en: "10.0.0.0 to 10.255.255.255", zh: "10.0.0.0 到 10.255.255.255" },
          { id: "d", en: "127.0.0.0 to 127.255.255.255", zh: "127.0.0.0 到 127.255.255.255" }
        ], answer: "a", why: { en: "224.0.0.0/4 is multicast. 192.168 and 10 are private unicast. 127 is loopback.", zh: "224.0.0.0/4 是多播。192.168 和 10 是私有單播。127 是迴路。" } },
        { id: "m11s02q3", type: "short", q: { en: "What is the limited broadcast address?", zh: "有限廣播位址是什麼？" }, model: { en: "255.255.255.255", zh: "255.255.255.255" }, keywords: [["255.255.255.255"]], why: { en: "Limited broadcast stays on the local link. A directed broadcast is the broadcast of one subnet.", zh: "有限廣播留在本地鏈路。定向廣播是某一個子網絡的廣播。" } }
      ]
    },
    {
      id: "m11s03",
      title: { en: "Types of IPv4 Addresses", zh: "IPv4 位址類型" },
      objective: { en: "Explain public, private, and special-use IPv4 addresses.", zh: "解釋公共、私有和特殊用途的 IPv4 位址。" },
      diagram: "subnet",
      caption: { en: "Private addresses are reused in many homes. NAT lets them share a public address.", zh: "私有位址在很多家居重複使用。NAT 讓它們共享一個公共位址。" },
      examTerms: [{ en: "private address", zh: "私有位址" }, { en: "public address", zh: "公共位址" }, { en: "NAT", zh: "NAT" }, { en: "loopback", zh: "迴路" }],
      blocks: [
        { type: "table", caption: { en: "Addresses you must recognize", zh: "必須認得的位址" }, headers: [{ en: "Range", zh: "範圍" }, { en: "Use", zh: "用途" }], rows: [
          ["10.0.0.0/8", { en: "Private", zh: "私有" }],
          ["172.16.0.0/12", { en: "Private, 172.16.0.0 through 172.31.255.255", zh: "私有，由 172.16.0.0 到 172.31.255.255" }],
          ["192.168.0.0/16", { en: "Private", zh: "私有" }],
          ["127.0.0.0/8", { en: "Loopback, the host talks to itself", zh: "迴路，主機和自己通訊" }],
          ["169.254.0.0/16", { en: "Link-local, APIPA when DHCP fails", zh: "鏈路本地，DHCP 失敗時的 APIPA" }],
          ["224.0.0.0/4", { en: "Multicast", zh: "多播" }],
          [{ en: "Everything else that is assigned", zh: "其餘已分配的位址" }, { en: "Public, routable on the internet", zh: "公共，可在互聯網路由" }]
        ]},
        { type: "ul", items: [
          { en: "Private addresses can be used on many LANs at once because routers on the public internet do not forward them.", zh: "私有位址可以同時在很多區域網使用，因為公共互聯網上的路由器不會轉發它們。" },
          { en: "Network Address Translation, NAT, lets many private hosts share one or a few public addresses. Home routers do this.", zh: "網絡位址轉換 NAT 讓很多私有主機共享一個或少數公共位址。家居路由器就是這樣做。" },
          { en: "Class A, B, and C are historical: A is 0-127 with default /8, B is 128-191 with /16, C is 192-223 with /24. Modern networks use classless prefix lengths. Class D is multicast and Class E is experimental.", zh: "A、B、C 類是歷史分類：A 類是 0-127，預設 /8；B 類是 128-191，預設 /16；C 類是 192-223，預設 /24。現代網絡使用無類前綴。D 類是多播，E 類是實驗用途。" },
          { en: "172.31.5.4 is private. 172.32.5.4 is public. The private block stops at 172.31.", zh: "172.31.5.4 是私有。172.32.5.4 是公共。私有範圍停在 172.31。" }
        ]},
        { type: "callout", kind: "example", en: "Almost every Hong Kong home uses 192.168.something. Your neighbor can use the same numbers. The ISP gives the home router one public address, and NAT keeps the two homes apart on the internet.", zh: "幾乎每個香港家居都使用 192.168 開頭的位址。鄰居可以使用相同的數字。互聯網供應商給家居路由器一個公共位址，NAT 讓兩家人在互聯網上仍然分開。" },
        { type: "callout", kind: "exam", en: "169.254.x.x on a PC usually means DHCP failed. It is not a correctly planned static address.", zh: "電腦出現 169.254.x.x 通常代表 DHCP 失敗。它不是一個正確規劃的靜態位址。" }
      ],
      quiz: [
        { id: "m11s03q1", type: "mc", q: { en: "Which address is private?", zh: "哪一個位址是私有的？" }, options: [
          { id: "a", en: "172.16.8.1", zh: "172.16.8.1" }, { id: "b", en: "172.32.8.1", zh: "172.32.8.1" }, { id: "c", en: "8.8.8.8", zh: "8.8.8.8" }, { id: "d", en: "1.1.1.1", zh: "1.1.1.1" }
        ], answer: "a", why: { en: "172.16.0.0 through 172.31.255.255 is private. 172.32 is outside that block and is public.", zh: "172.16.0.0 到 172.31.255.255 是私有。172.32 在這個範圍之外，是公共位址。" } },
        { id: "m11s03q2", type: "mc", q: { en: "A Windows PC shows 169.254.20.15. What does that usually mean?", zh: "一部 Windows 電腦顯示 169.254.20.15。這通常代表什麼？" }, options: [
          { id: "a", en: "DHCP failed and the PC assigned itself a link-local address", zh: "DHCP 失敗，電腦給自己一個鏈路本地位址" },
          { id: "b", en: "The address is a public internet address ready for a server", zh: "這個位址是準備給伺服器使用的公共互聯網位址" },
          { id: "c", en: "The address is the loopback test", zh: "這個位址是迴路測試" },
          { id: "d", en: "The address is an IPv6 multicast address", zh: "這個位址是 IPv6 多播位址" }
        ], answer: "a", why: { en: "169.254.0.0/16 is APIPA or IPv4 link-local. Loopback is 127.0.0.1.", zh: "169.254.0.0/16 是 APIPA 或 IPv4 鏈路本地。迴路是 127.0.0.1。" } },
        { id: "m11s03q3", type: "short", q: { en: "Name the three private IPv4 blocks.", zh: "說出三個私有 IPv4 範圍。" }, model: { en: "10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16.", zh: "10.0.0.0/8、172.16.0.0/12 和 192.168.0.0/16。" }, keywords: [["10.0.0.0"], ["172.16"], ["192.168"]], why: { en: "All three are private. 172.16.0.0/12 is the one students most often shorten incorrectly to only 172.16/16.", zh: "三個都是私有。172.16.0.0/12 是學生最常錯誤地縮成只有 172.16/16 的一個。" } }
      ]
    },
    {
      id: "m11s04",
      title: { en: "Network Segmentation", zh: "網絡劃分" },
      objective: { en: "Explain how subnetting segments a network to enable better communication.", zh: "解釋子網絡劃分如何分割網絡並改善通訊。" },
      diagram: "subnet",
      caption: { en: "Subnetting creates smaller broadcast domains and separates groups of users.", zh: "劃分子網絡會產生較小的廣播域，並把不同用戶群分開。" },
      examTerms: [{ en: "subnet", zh: "子網絡" }, { en: "broadcast domain", zh: "廣播域" }, { en: "borrowed bits", zh: "借來的位元" }],
      blocks: [
        { type: "ul", items: [
          { en: "A large single LAN means every broadcast, including ARP, is heard by every host. That wastes bandwidth and spreads problems.", zh: "一個很大的單一區域網代表每個廣播，包括 ARP，都會被每部主機聽到。這浪費頻寬，也讓問題擴散。" },
          { en: "Subnetting borrows host bits and turns them into extra network bits. Each subnet is a separate broadcast domain when a router sits between them.", zh: "劃分子網絡會借用主機位元，把它們變成額外的網絡位元。當路由器放在中間時，每個子網絡是一個獨立的廣播域。" },
          { en: "A switch separates collision domains. A router separates broadcast domains.", zh: "交換器分隔碰撞域。路由器分隔廣播域。" },
          { en: "Smaller subnets also match security groups: staff, guests, and cameras should not share one flat network.", zh: "較小的子網絡也配合安全分組：員工、訪客和鏡頭不應共用一個扁平網絡。" },
          { en: "The cost is planning. You must calculate network, gateway, usable range, and broadcast for every subnet.", zh: "代價是需要計劃。你必須為每個子網絡計算網絡、閘道、可用範圍和廣播。" }
        ]},
        { type: "callout", kind: "example", en: "A school that puts students and the finance office in one 192.168.0.0/16 network lets a noisy student broadcast reach the finance PCs. Two subnets and a router, or a Layer 3 device, keep those broadcasts apart.", zh: "如果學校把學生和財務處放在同一個 192.168.0.0/16，一個吵鬧的學生廣播就會到達財務電腦。兩個子網絡加一部路由器或第三層設備，可以把這些廣播分開。" }
      ],
      quiz: [
        { id: "m11s04q1", type: "mc", q: { en: "Which device separates broadcast domains?", zh: "哪一種設備分隔廣播域？" }, options: [
          { id: "a", en: "Router", zh: "路由器" }, { id: "b", en: "Hub", zh: "集線器" }, { id: "c", en: "A straight-through cable by itself", zh: "單獨一條直連線" }, { id: "d", en: "An FCS field", zh: "FCS 欄位" }
        ], answer: "a", why: { en: "Routers do not forward broadcasts. A hub repeats everything. A switch separates collision domains, and VLANs plus routing separate broadcasts.", zh: "路由器不轉發廣播。集線器會重複所有東西。交換器分隔碰撞域；VLAN 加上路由才分隔廣播。" } },
        { id: "m11s04q2", type: "mc", q: { en: "What do borrowed bits become?", zh: "借來的位元會變成什麼？" }, options: [
          { id: "a", en: "Additional network bits that create subnets", zh: "用來產生子網絡的額外網絡位元" },
          { id: "b", en: "MAC addresses", zh: "MAC 位址" },
          { id: "c", en: "TCP ports", zh: "TCP 連接埠" },
          { id: "d", en: "Fiber cores", zh: "光纖纖芯" }
        ], answer: "a", why: { en: "Borrowing host bits increases the prefix length and creates more, smaller networks.", zh: "借用主機位元會增加前綴長度，並產生更多、更小的網絡。" } },
        { id: "m11s04q3", type: "short", q: { en: "Why is a single huge broadcast domain a problem?", zh: "為什麼一個巨大的廣播域是問題？" }, model: { en: "Every host hears every broadcast, which wastes bandwidth and spreads faults.", zh: "每部主機都會聽到每個廣播，這浪費頻寬，也讓故障擴散。" }, keywords: [["broadcast", "廣播"], ["waste", "浪費", "所有", "every"]], why: { en: "ARP and other broadcasts grow with the number of hosts. Segmentation keeps them local.", zh: "ARP 和其他廣播會隨著主機數量增加。劃分網絡把它們留在本地。" } }
      ]
    },
    {
      id: "m11s05",
      title: { en: "Subnet an IPv4 Network", zh: "劃分 IPv4 /24 網絡" },
      objective: { en: "Calculate IPv4 subnets for a /24 prefix.", zh: "計算 /24 前綴的 IPv4 子網絡。" },
      diagram: "subnet",
      caption: { en: "/26 creates four blocks of 64 addresses inside a /24.", zh: "/26 在一個 /24 裡產生四個 64 位址的區段。" },
      examTerms: [{ en: "block size", zh: "區段大小" }, { en: "interesting octet", zh: "關鍵位元組" }, { en: "magic number", zh: "魔術數字" }],
      blocks: [
        { type: "p", en: "For prefixes /25 through /30, the interesting octet is the fourth. The block size is 256 minus the mask value in that octet. Network numbers increase by the block size.", zh: "對於 /25 到 /30，關鍵位元組是第四個。區段大小是 256 減去該位元組的遮罩值。網絡編號按區段大小遞增。" },
        { type: "table", caption: { en: "Fourth-octet masks", zh: "第四個位元組的遮罩" }, headers: [{ en: "Prefix", zh: "前綴" }, { en: "Mask", zh: "遮罩" }, { en: "Block", zh: "區段" }, { en: "Usable", zh: "可用" }], rows: [
          ["/25", "128", "128", "126"],
          ["/26", "192", "64", "62"],
          ["/27", "224", "32", "30"],
          ["/28", "240", "16", "14"],
          ["/29", "248", "8", "6"],
          ["/30", "252", "4", "2"]
        ]},
        { type: "ul", items: [
          { en: "192.168.10.0/24 subnetted to /26 gives 192.168.10.0, .64, .128, and .192.", zh: "192.168.10.0/24 劃成 /26，得到 192.168.10.0、.64、.128 和 .192。" },
          { en: "For 192.168.10.77/26, the block is 64. 64 is the network at or below 77. Broadcast is the next network minus 1, which is 127. Usable hosts are .65 through .126.", zh: "192.168.10.77/26 的區段是 64。不大於 77 的網絡是 64。廣播是下一個網絡減 1，即 127。可用主機是 .65 到 .126。" },
          { en: "The first usable address is normally the gateway, but that is a convention, not a protocol rule.", zh: "第一個可用位址通常用作閘道，但這是習慣，不是協定規定。" },
          { en: "Number of subnets created from a /24 is 2 to the power of borrowed bits. /26 borrows 2 bits, so there are 4 subnets.", zh: "由 /24 產生的子網絡數量是 2 的借用位元次方。/26 借用 2 個位元，所以有 4 個子網絡。" }
        ]},
        { type: "callout", kind: "lab", en: "Practice this exact example until it is automatic: address 192.168.10.77, prefix /26, network .64, first .65, last .126, broadcast .127.", zh: "把這個例子練到自動：位址 192.168.10.77，前綴 /26，網絡 .64，第一個 .65，最後一個 .126，廣播 .127。" }
      ],
      quiz: [
        { id: "m11s05q1", type: "mc", q: { en: "What is the network address of 192.168.10.77/26?", zh: "192.168.10.77/26 的網絡位址是什麼？" }, options: [
          { id: "a", en: "192.168.10.64", zh: "192.168.10.64" },
          { id: "b", en: "192.168.10.77", zh: "192.168.10.77" },
          { id: "c", en: "192.168.10.128", zh: "192.168.10.128" },
          { id: "d", en: "192.168.10.0", zh: "192.168.10.0" }
        ], answer: "a", why: { en: "Block size is 64. 77 falls in the block that starts at 64 and ends at 127.", zh: "區段大小是 64。77 落在由 64 開始、到 127 結束的區段。" } },
        { id: "m11s05q2", type: "mc", q: { en: "What is the broadcast address of 192.168.10.77/26?", zh: "192.168.10.77/26 的廣播位址是什麼？" }, options: [
          { id: "a", en: "192.168.10.127", zh: "192.168.10.127" },
          { id: "b", en: "192.168.10.255", zh: "192.168.10.255" },
          { id: "c", en: "192.168.10.64", zh: "192.168.10.64" },
          { id: "d", en: "192.168.10.78", zh: "192.168.10.78" }
        ], answer: "a", why: { en: "The next block starts at 128. Broadcast is 127.", zh: "下一個區段由 128 開始。廣播是 127。" } },
        { id: "m11s05q3", type: "short", q: { en: "How many usable hosts are in a /27 subnet?", zh: "一個 /27 子網絡有多少個可用主機？" }, model: { en: "30", zh: "30" }, keywords: [["30"]], why: { en: "A /27 has 5 host bits. 2^5 − 2 = 30.", zh: "/27 有 5 個主機位元。2 的 5 次方減 2 等於 30。" } },
        { id: "m11s05q4", type: "long", q: { en: "Calculate network, first host, last host, and broadcast for 172.16.20.100/28. Show the block size.", zh: "計算 172.16.20.100/28 的網絡、第一個主機、最後一個主機和廣播。寫出區段大小。" }, model: { en: "The /28 mask in the fourth octet is 240. Block size is 256−240=16. 100 is in the block starting at 96. Network 172.16.20.96, first host .97, last host .110, broadcast .111.", zh: "/28 在第四個位元組的遮罩是 240。區段大小是 256−240=16。100 位於由 96 開始的區段。網絡是 172.16.20.96，第一個主機 .97，最後一個主機 .110，廣播 .111。" }, points: [
          { en: "States block size 16.", zh: "寫出區段大小 16。" },
          { en: "Network is 172.16.20.96.", zh: "網絡是 172.16.20.96。" },
          { en: "Usable range is .97 to .110.", zh: "可用範圍是 .97 到 .110。" },
          { en: "Broadcast is .111.", zh: "廣播是 .111。" }
        ], why: { en: "96, 112 are the boundaries. 100 sits between them, so the network is 96 and the broadcast is 111.", zh: "96 和 112 是邊界。100 在它們之間，所以網絡是 96，廣播是 111。" } }
      ]
    },
    {
      id: "m11s06",
      title: { en: "Subnet a /16 and a /8 Prefix", zh: "劃分 /16 和 /8" },
      objective: { en: "Calculate IPv4 subnets for a /16 and a /8 prefix.", zh: "計算 /16 和 /8 前綴的 IPv4 子網絡。" },
      diagram: "subnet",
      caption: { en: "When the interesting octet is the third, the block size moves there.", zh: "當關鍵位元組是第三個時，區段大小就在那裡計算。" },
      examTerms: [{ en: "/16", zh: "/16" }, { en: "/8", zh: "/8" }, { en: "third octet", zh: "第三個位元組" }],
      blocks: [
        { type: "p", en: "The method does not change. Only the interesting octet changes. For /9 through /16, look at the second octet. For /17 through /24, look at the third. For /25 through /32, look at the fourth.", zh: "方法沒有改變。改變的只是關鍵位元組。/9 到 /16 看第二個位元組。/17 到 /24 看第三個。/25 到 /32 看第四個。" },
        { type: "ul", items: [
          { en: "172.16.5.10/20: prefix /20 means third-octet mask 240 and block 16. The third octet 5 falls in block 0. Network 172.16.0.0, broadcast 172.16.15.255.", zh: "172.16.5.10/20：前綴 /20 代表第三個位元組遮罩 240，區段 16。第三個位元組 5 落在區段 0。網絡是 172.16.0.0，廣播是 172.16.15.255。" },
          { en: "Need subnets of about 1000 hosts from 172.16.0.0/16. 2^10 − 2 = 1022, so 10 host bits and prefix /22. Third-octet block is 4. Subnets are 172.16.0.0/22, 172.16.4.0/22, 172.16.8.0/22, and so on.", zh: "要從 172.16.0.0/16 分出大約 1000 部主機的子網絡。2 的 10 次方減 2 等於 1022，所以要 10 個主機位元，前綴是 /22。第三個位元組的區段是 4。子網絡是 172.16.0.0/22、172.16.4.0/22、172.16.8.0/22，如此類推。" },
          { en: "10.20.30.40/8 has network 10.0.0.0 and broadcast 10.255.255.255. Subnetting it to /16 creates 256 networks: 10.0.0.0/16, 10.1.0.0/16, up to 10.255.0.0/16.", zh: "10.20.30.40/8 的網絡是 10.0.0.0，廣播是 10.255.255.255。把它劃成 /16 會產生 256 個網絡：10.0.0.0/16、10.1.0.0/16，直到 10.255.0.0/16。" },
          { en: "Borrowed bits from /8 to /16 are 8, and 2^8 = 256 subnets.", zh: "由 /8 到 /16 借用了 8 個位元，2 的 8 次方等於 256 個子網絡。" }
        ]},
        { type: "callout", kind: "exam", en: "Write the interesting octet first. Students lose marks when they apply a fourth-octet block size to a /20.", zh: "先寫出關鍵位元組。學生把第四個位元組的區段大小用在 /20 上就會失分。" }
      ],
      quiz: [
        { id: "m11s06q1", type: "mc", q: { en: "What is the network address of 172.16.5.10/20?", zh: "172.16.5.10/20 的網絡位址是什麼？" }, options: [
          { id: "a", en: "172.16.0.0", zh: "172.16.0.0" },
          { id: "b", en: "172.16.5.0", zh: "172.16.5.0" },
          { id: "c", en: "172.16.16.0", zh: "172.16.16.0" },
          { id: "d", en: "172.16.5.10", zh: "172.16.5.10" }
        ], answer: "a", why: { en: "Block size in the third octet is 16. Octet 5 is inside 0 to 15, so the network is 172.16.0.0.", zh: "第三個位元組的區段大小是 16。位元組 5 在 0 到 15 之內，所以網絡是 172.16.0.0。" } },
        { id: "m11s06q2", type: "mc", q: { en: "How many /16 subnets can you make from a /8?", zh: "一個 /8 可以分成多少個 /16 子網絡？" }, options: [
          { id: "a", en: "256", zh: "256" }, { id: "b", en: "16", zh: "16" }, { id: "c", en: "8", zh: "8" }, { id: "d", en: "2", zh: "2" }
        ], answer: "a", why: { en: "You borrow 8 bits. 2^8 = 256.", zh: "你借用 8 個位元。2 的 8 次方等於 256。" } },
        { id: "m11s06q3", type: "short", q: { en: "Which prefix gives about 1000 usable hosts: /22, /24, or /30?", zh: "哪一個前綴大約提供 1000 個可用主機：/22、/24 還是 /30？" }, model: { en: "/22, because 2^10 − 2 = 1022.", zh: "/22，因為 2 的 10 次方減 2 等於 1022。" }, keywords: [["/22", "22"]], why: { en: "/24 has 254 hosts. /30 has 2. /22 has 1022.", zh: "/24 有 254 部主機。/30 有 2 部。/22 有 1022 部。" } }
      ]
    },
    {
      id: "m11s07",
      title: { en: "Subnet to Meet Requirements", zh: "按需求劃分子網絡" },
      objective: { en: "Given requirements, implement an IPv4 addressing scheme.", zh: "按給定需求實施 IPv4 定址方案。" },
      diagram: "vlsm",
      caption: { en: "Choose the smallest normal subnet that still holds the required hosts.", zh: "選擇仍然容納所需主機的最小一般子網絡。" },
      examTerms: [{ en: "host requirement", zh: "主機需求" }, { en: "subnet requirement", zh: "子網絡需求" }],
      blocks: [
        { type: "ol", items: [
          { en: "If the limit is the number of hosts, find the smallest h where 2^h − 2 is at least the requirement. Prefix = 32 − h.", zh: "如果限制是主機數量，找出最小的 h，使 2 的 h 次方減 2 不少於需求。前綴 = 32 − h。" },
          { en: "50 hosts need h = 6 because 62 is enough and 30 is not. Prefix /26.", zh: "50 部主機需要 h = 6，因為 62 足夠而 30 不足。前綴是 /26。" },
          { en: "If the limit is the number of subnets, borrow enough bits that 2^borrowed is at least that number. Four subnets need 2 borrowed bits.", zh: "如果限制是子網絡數量，借用足夠的位元，使 2 的借用次方不少於該數量。四個子網絡需要借用 2 個位元。" },
          { en: "Always check both limits. A scheme that creates enough subnets but too few hosts fails the question.", zh: "兩個限制都要檢查。一個方案如果子網絡數量足夠但主機太少，這題就失敗。" },
          { en: "Write network, prefix, mask, gateway, usable range, and broadcast before you configure anything.", zh: "在設定任何東西之前，先寫下網絡、前綴、遮罩、閘道、可用範圍和廣播。" }
        ]},
        { type: "callout", kind: "example", en: "A shop needs 4 LANs of 30 hosts from 192.168.1.0/24. 30 hosts need /27, which also creates 8 possible subnets from a /24, so 4 LANs fit. Networks can be .0/27, .32/27, .64/27, and .96/27.", zh: "一間店需要從 192.168.1.0/24 分出 4 個各有 30 部主機的區域網。30 部主機需要 /27，而 /24 劃成 /27 可以產生 8 個子網絡，所以 4 個區域網放得下。網絡可以是 .0/27、.32/27、.64/27 和 .96/27。" }
      ],
      quiz: [
        { id: "m11s07q1", type: "mc", q: { en: "Which prefix is the smallest that supports 50 hosts?", zh: "哪一個前綴是仍然支援 50 部主機的最小子網絡？" }, options: [
          { id: "a", en: "/26", zh: "/26" }, { id: "b", en: "/27", zh: "/27" }, { id: "c", en: "/28", zh: "/28" }, { id: "d", en: "/30", zh: "/30" }
        ], answer: "a", why: { en: "/27 has 30 usable hosts, which is not enough. /26 has 62.", zh: "/27 只有 30 個可用主機，不足夠。/26 有 62 個。" } },
        { id: "m11s07q2", type: "mc", q: { en: "You must create at least 6 subnets from a /24 and each subnet needs 10 hosts. Which prefix works?", zh: "你要從一個 /24 分出至少 6 個子網絡，每個需要 10 部主機。哪一個前綴可以？" }, options: [
          { id: "a", en: "/27", zh: "/27" }, { id: "b", en: "/25", zh: "/25" }, { id: "c", en: "/30", zh: "/30" }, { id: "d", en: "/16", zh: "/16" }
        ], answer: "a", why: { en: "/27 borrows 3 bits and creates 8 subnets with 30 hosts. /25 creates only 2 subnets. /30 has only 2 hosts. /16 is larger than the original /24.", zh: "/27 借用 3 個位元，產生 8 個各有 30 部主機的子網絡。/25 只產生 2 個。/30 只有 2 部主機。/16 比原來的 /24 更大。" } },
        { id: "m11s07q3", type: "short", q: { en: "How many host bits do you need for 20 usable hosts?", zh: "20 個可用主機需要多少個主機位元？" }, model: { en: "5 host bits, because 30 usable hosts fit and 14 do not. The prefix is /27.", zh: "5 個主機位元，因為 30 個可用主機足夠，14 個不足。前綴是 /27。" }, keywords: [["5"]], why: { en: "2^4 − 2 = 14, too small. 2^5 − 2 = 30, enough.", zh: "2 的 4 次方減 2 等於 14，太小。2 的 5 次方減 2 等於 30，足夠。" } }
      ]
    },
    {
      id: "m11s08",
      title: { en: "Variable Length Subnet Masking", zh: "可變長度子網絡遮罩" },
      objective: { en: "Explain how VLSM creates a flexible addressing scheme.", zh: "解釋 VLSM 如何建立靈活的定址方案。" },
      diagram: "vlsm",
      caption: { en: "Give the largest LAN the biggest block, then fit the rest into the gaps.", zh: "先把最大的區段給最大的區域網，再把其餘的放進剩下的空間。" },
      examTerms: [{ en: "VLSM", zh: "可變長度子網絡遮罩" }, { en: "classless", zh: "無類" }],
      blocks: [
        { type: "p", en: "Fixed subnetting gives every subnet the same size. VLSM lets each subnet have its own prefix. You waste fewer addresses when one LAN needs 50 hosts and a WAN link needs only 2.", zh: "固定劃分讓每個子網絡一樣大。VLSM 讓每個子網絡有自己的前綴。當一個區域網需要 50 部主機，而一條廣域網只需要 2 部時，浪費的位址會少很多。" },
        { type: "ol", items: [
          { en: "Sort requirements from the largest number of hosts to the smallest.", zh: "把需求由主機數最多排到最少。" },
          { en: "Give each one the smallest normal subnet that fits. Do not use /31 in this course's basic method. A point-to-point link uses /30, which has 2 usable addresses.", zh: "每個需求都給予能夠容納它的最小一般子網絡。這門課的基本方法不用 /31。點對點線路使用 /30，它有 2 個可用位址。" },
          { en: "Place the next subnet on the next free boundary. Do not overlap.", zh: "下一個子網絡放在下一個空閒邊界。不可以重疊。" },
          { en: "Worked example from 192.168.10.0/24: 50 hosts get 192.168.10.0/26, 20 hosts get 192.168.10.64/27, 10 hosts get 192.168.10.96/28, and 2 hosts get 192.168.10.112/30.", zh: "由 192.168.10.0/24 開始的例子：50 部主機得到 192.168.10.0/26，20 部得到 192.168.10.64/27，10 部得到 192.168.10.96/28，2 部得到 192.168.10.112/30。" }
        ]},
        { type: "callout", kind: "warn", en: "If you assign the /30 first, it may land inside the space the large LAN needed, or force the large LAN to a boundary it cannot use. Always sort large to small.", zh: "如果你先分配 /30，它可能佔用大區域網需要的空間，或迫使大區域網落在用不了的邊界。永遠由大到小排序。" }
      ],
      quiz: [
        { id: "m11s08q1", type: "mc", q: { en: "In VLSM, which subnet should you allocate first?", zh: "在 VLSM 中，應先分配哪一個子網絡？" }, options: [
          { id: "a", en: "The one that needs the most hosts", zh: "需要最多主機的那個" },
          { id: "b", en: "The /30 WAN, always", zh: "永遠先分配 /30 廣域網" },
          { id: "c", en: "The alphabetically first name", zh: "名稱字母最前的那個" },
          { id: "d", en: "The broadcast address", zh: "廣播位址" }
        ], answer: "a", why: { en: "Largest first keeps the big blocks aligned. A tiny subnet placed first can fragment the space.", zh: "先分配最大的，可以讓大區段對齊。先放一個很小的子網絡可能把空間切碎。" } },
        { id: "m11s08q2", type: "mc", q: { en: "Which prefix is the classroom choice for a point-to-point link that needs 2 usable addresses?", zh: "一條需要 2 個可用位址的點對點線路，課堂上應選哪一個前綴？" }, options: [
          { id: "a", en: "/30", zh: "/30" }, { id: "b", en: "/24", zh: "/24" }, { id: "c", en: "/16", zh: "/16" }, { id: "d", en: "/8", zh: "/8" }
        ], answer: "a", why: { en: "/30 has exactly 2 usable addresses. /31 also has two addresses in modern practice, but the basic ITN method uses /30.", zh: "/30 剛好有 2 個可用位址。現代做法的 /31 也有兩個位址，但 ITN 的基本方法使用 /30。" } },
        { id: "m11s08q3", type: "short", q: { en: "From 192.168.10.0/24, what network and prefix does a 50-host LAN receive if it is allocated first?", zh: "從 192.168.10.0/24 開始，如果先分配一個 50 主機的區域網，它得到什麼網絡和前綴？" }, model: { en: "192.168.10.0/26", zh: "192.168.10.0/26" }, keywords: [["192.168.10.0/26", "192.168.10.0", "/26"]], why: { en: "50 hosts need /26. The first block starts at .0.", zh: "50 部主機需要 /26。第一個區段由 .0 開始。" } }
      ]
    },
    {
      id: "m11s09",
      title: { en: "Structured Design", zh: "有結構的設計" },
      objective: { en: "Implement a VLSM addressing scheme.", zh: "實施一個 VLSM 定址方案。" },
      diagram: "vlsm",
      caption: { en: "Document every subnet before you touch a device.", zh: "在接觸設備之前，先把每個子網絡寫下來。" },
      examTerms: [{ en: "address plan", zh: "定址計劃" }, { en: "gateway", zh: "閘道" }, { en: "documentation", zh: "文件記錄" }],
      blocks: [
        { type: "p", en: "A structured design is a written plan: name, required hosts, network, prefix, mask, gateway, usable range, and broadcast. Configure only after the ranges do not overlap and every requirement fits.", zh: "有結構的設計是一份寫下來的計劃：名稱、所需主機、網絡、前綴、遮罩、閘道、可用範圍和廣播。只有在範圍不重疊、每個需求都放得下之後，才開始設定。" },
        { type: "ul", items: [
          { en: "Use a pattern. Put the router at the first usable address in every LAN so technicians can guess the gateway.", zh: "使用一個模式。每個區域網都把路由器放在第一個可用位址，技術員就能估計閘道。" },
          { en: "Leave a little growth when the instruction allows it. If it says exactly 30 hosts and the only fitting subnet has 30, say that there is no spare.", zh: "如果題目允許，就留一點增長空間。如果題目剛好要 30 部主機，而唯一合適的子網絡也是 30，就要說明沒有剩餘。" },
          { en: "Assign user LANs, then device-management networks, then WAN links. WAN links are small and easy to forget.", zh: "先分配用戶區域網，然後是設備管理網絡，最後是廣域網線路。廣域網線路很小，容易被忘記。" },
          { en: "Keep the plan with the Packet Tracer file. The next lab will ask for the same numbers.", zh: "把計劃和 Packet Tracer 檔案放在一起。下一個實驗會問到相同的數字。" }
        ]},
        { type: "callout", kind: "example", en: "For the bookshop, staff need 30 hosts and guests need 14 from 192.168.50.0/24. Staff get 192.168.50.0/27, gateway .1. Guests get 192.168.50.32/28, gateway .33. Write those two lines on paper and the router configuration becomes copying, not guessing.", zh: "書店的員工需要 30 部主機，訪客需要 14 部，範圍是 192.168.50.0/24。員工得到 192.168.50.0/27，閘道 .1。訪客得到 192.168.50.32/28，閘道 .33。把這兩行寫在紙上，路由器設定就變成抄寫，而不是猜測。" }
      ],
      quiz: [
        { id: "m11s09q1", type: "mc", q: { en: "Which check proves a VLSM plan is safe to configure?", zh: "哪一項檢查證明一個 VLSM 計劃可以安全地拿去設定？" }, options: [
          { id: "a", en: "Ranges do not overlap and each subnet is large enough", zh: "範圍不重疊，而且每個子網絡都足夠大" },
          { id: "b", en: "Every subnet uses the same /30", zh: "每個子網絡都使用同一個 /30" },
          { id: "c", en: "The broadcast address is assigned to a PC", zh: "廣播位址分配給一部電腦" },
          { id: "d", en: "All gateways are 127.0.0.1", zh: "所有閘道都是 127.0.0.1" }
        ], answer: "a", why: { en: "No overlap and enough hosts are the two conditions. Broadcast addresses and 127.0.0.1 are not host or gateway addresses.", zh: "不重疊和主機足夠是兩個條件。廣播位址和 127.0.0.1 都不能當作主機或閘道。" } },
        { id: "m11s09q2", type: "mc", q: { en: "Staff use 192.168.50.0/27. Which address is a sensible router gateway?", zh: "員工使用 192.168.50.0/27。哪一個位址適合作為路由器閘道？" }, options: [
          { id: "a", en: "192.168.50.1", zh: "192.168.50.1" },
          { id: "b", en: "192.168.50.0", zh: "192.168.50.0" },
          { id: "c", en: "192.168.50.31", zh: "192.168.50.31" },
          { id: "d", en: "192.168.50.32", zh: "192.168.50.32" }
        ], answer: "a", why: { en: ".0 is the network, .31 is the broadcast, and .32 is the next subnet. .1 is the first usable address.", zh: ".0 是網絡，.31 是廣播，.32 是下一個子網絡。.1 是第一個可用位址。" } },
        { id: "m11s09q3", type: "long", q: { en: "Design a VLSM plan for 192.168.50.0/24. Staff need 30 hosts. Guests need 14 hosts. Give network, prefix, gateway, and broadcast for each.", zh: "為 192.168.50.0/24 設計 VLSM。員工需要 30 部主機，訪客需要 14 部。分別寫出網絡、前綴、閘道和廣播。" }, model: { en: "Staff is larger, so it comes first: 192.168.50.0/27, gateway 192.168.50.1, broadcast 192.168.50.31. Guests: 192.168.50.32/28, gateway 192.168.50.33, broadcast 192.168.50.47.", zh: "員工較大，所以先分配：192.168.50.0/27，閘道 192.168.50.1，廣播 192.168.50.31。訪客：192.168.50.32/28，閘道 192.168.50.33，廣播 192.168.50.47。" }, points: [
          { en: "Staff is /27 at 192.168.50.0.", zh: "員工是 192.168.50.0/27。" },
          { en: "Guest is /28 at 192.168.50.32.", zh: "訪客是 192.168.50.32/28。" },
          { en: "Gateways are the first usable addresses.", zh: "閘道是第一個可用位址。" },
          { en: "Broadcasts are .31 and .47.", zh: "廣播是 .31 和 .47。" }
        ], why: { en: "30 hosts need /27. 14 hosts need /28. Place the /27 first so the /28 starts at the next boundary, which is .32.", zh: "30 部主機需要 /27。14 部需要 /28。先放 /27，/28 就從下一個邊界 .32 開始。" } }
      ]
    }
  ]
});

window.CCNA_MODULES = window.CCNA_MODULES || [];
window.CCNA_MODULES.push({
  id: "m12",
  num: 12,
  group: 4,
  title: { en: "IPv6 Addressing", zh: "IPv6 定址" },
  objective: { en: "Implement an IPv6 addressing scheme.", zh: "實施 IPv6 定址方案。" },
  labs: [
    { id: "m12l1", en: "Configure a router interface with 2001:db8:acad:1::1/64 and a PC with 2001:db8:acad:1::10/64 and that gateway. Ping the gateway.", zh: "把路由器介面設為 2001:db8:acad:1::1/64，電腦設為 2001:db8:acad:1::10/64，閘道指向路由器。Ping 閘道。" }
  ],
  sections: [
    {
      id: "m12s01",
      title: { en: "IPv4 Issues", zh: "IPv4 的問題" },
      objective: { en: "Explain the need for IPv6 addressing.", zh: "解釋為什麼需要 IPv6 定址。" },
      diagram: "ipv6",
      caption: { en: "IPv6 has a much larger address space than IPv4.", zh: "IPv6 的位址空間比 IPv4 大得多。" },
      examTerms: [{ en: "address exhaustion", zh: "位址耗盡" }, { en: "NAT", zh: "NAT" }, { en: "IoT", zh: "物聯網" }],
      blocks: [
        { type: "ul", items: [
          { en: "IPv4 has about 4.3 billion addresses. Many are reserved, and the public pool is exhausted at the global registries.", zh: "IPv4 大約有 43 億個位址。其中很多被保留，全球註冊機構的公共池已經耗盡。" },
          { en: "NAT extended IPv4 by hiding many private hosts behind one public address. NAT makes some applications harder and hides end-to-end identity.", zh: "NAT 讓很多私有主機藏在一個公共位址後面，從而延長了 IPv4 的壽命。NAT 令部分應用更困難，也隱藏了端到端身份。" },
          { en: "Phones, sensors, and other IoT devices increase demand faster than IPv4 can comfortably supply.", zh: "手機、感應器和其他物聯網設備的需求增長，快過 IPv4 可以從容供應的速度。" },
          { en: "IPv6 uses 128 bits. The space is large enough that a normal LAN uses a /64 and still has an enormous number of host bits.", zh: "IPv6 使用 128 位元。空間大到一個普通區域網使用 /64，仍然有非常多的主機位元。" }
        ]},
        { type: "callout", kind: "example", en: "A family of phones, a TV, and a rice-cooker's network module should not all need clever NAT tricks forever. IPv6 gives them global addresses when the ISP provides a prefix.", zh: "一家的手機、電視和煮飯煲的網絡模組，不應永遠依賴巧妙的 NAT。當互聯網供應商提供前綴時，IPv6 可以給它們全球位址。" }
      ],
      quiz: [
        { id: "m12s01q1", type: "mc", q: { en: "How many bits are in an IPv6 address?", zh: "一個 IPv6 位址有多少個位元？" }, options: [
          { id: "a", en: "128", zh: "128" }, { id: "b", en: "32", zh: "32" }, { id: "c", en: "48", zh: "48" }, { id: "d", en: "64", zh: "64" }
        ], answer: "a", why: { en: "IPv6 is 128 bits. IPv4 is 32. A MAC address is 48. A common interface prefix is 64.", zh: "IPv6 是 128 位元。IPv4 是 32。MAC 位址是 48。常見的介面前綴是 64。" } },
        { id: "m12s01q2", type: "mc", q: { en: "What problem of IPv4 does the huge IPv6 space remove the pressure from?", zh: "IPv6 的巨大空間減輕了 IPv4 的哪一個壓力？" }, options: [
          { id: "a", en: "Public address exhaustion", zh: "公共位址耗盡" },
          { id: "b", en: "The need for Ethernet", zh: "對乙太網的需要" },
          { id: "c", en: "The need for a default gateway on a remote network", zh: "遠端網絡對預設閘道的需要" },
          { id: "d", en: "Duplex mismatch", zh: "雙工不匹配" }
        ], answer: "a", why: { en: "IPv6 addresses the shortage of public IPv4 addresses. It does not remove Ethernet, gateways, or cabling problems.", zh: "IPv6 針對的是公共 IPv4 位址不足。它不會取消乙太網、閘道或布線問題。" } },
        { id: "m12s01q3", type: "short", q: { en: "What temporary IPv4 technique lets many private hosts share a public address?", zh: "哪一種暫時的 IPv4 技術讓很多私有主機共享一個公共位址？" }, model: { en: "NAT, Network Address Translation.", zh: "NAT，網絡位址轉換。" }, keywords: [["nat", "網絡位址轉換", "位址轉換"]], why: { en: "NAT conserves public IPv4 addresses. IPv6 reduces the need to hide every host.", zh: "NAT 節省公共 IPv4 位址。IPv6 減少把每部主機都藏起來的需要。" } }
      ]
    },
    {
      id: "m12s02",
      title: { en: "IPv6 Address Representation", zh: "IPv6 位址表示法" },
      objective: { en: "Explain how IPv6 addresses are represented.", zh: "解釋 IPv6 位址怎樣表示。" },
      diagram: "ipv6",
      caption: { en: "Omit leading zeros, then compress one run of zero groups with ::", zh: "先省略前導零，再用 :: 壓縮其中一段連續的零組。" },
      examTerms: [{ en: "hextet", zh: "十六位元組" }, { en: "leading zeros", zh: "前導零" }, { en: "double colon", zh: "雙冒號" }],
      blocks: [
        { type: "ul", items: [
          { en: "An IPv6 address is eight groups, called hextets, of four hex digits, separated by colons.", zh: "一個 IPv6 位址有八組四位十六進位數字，稱為 hextet，用冒號分開。" },
          { en: "Omit leading zeros in a hextet. 0DB8 can be written DB8. 0000 can be written 0.", zh: "省略一個 hextet 裡的前導零。0DB8 可以寫成 DB8。0000 可以寫成 0。" },
          { en: "Replace one contiguous run of all-zero hextets with ::. You may do this only once. Otherwise the address would be ambiguous.", zh: "把一段連續的全零 hextet 換成 ::。這只能做一次。否則位址會有歧義。" },
          { en: "2001:0DB8:0000:0000:0000:0000:0000:0001 becomes 2001:DB8::1.", zh: "2001:0DB8:0000:0000:0000:0000:0000:0001 變成 2001:DB8::1。" },
          { en: "Prefix length uses slash notation, such as /64. A /64 leaves 64 bits for the interface ID.", zh: "前綴長度使用斜線寫法，例如 /64。/64 留下 64 個位元給介面識別碼。" }
        ]},
        { type: "callout", kind: "exam", en: "2001:db8:0:0:1::2 is illegal if you also needed a second ::. Only one double colon is allowed.", zh: "如果還需要第二個 ::，2001:db8:0:0:1::2 這種寫法就不能再壓縮另一段。雙冒號只可以出現一次。" }
      ],
      quiz: [
        { id: "m12s02q1", type: "mc", q: { en: "Which address is a correct compression of 2001:0DB8:0000:0000:0000:0000:0000:0001?", zh: "哪一個是 2001:0DB8:0000:0000:0000:0000:0000:0001 的正確壓縮？" }, options: [
          { id: "a", en: "2001:DB8::1", zh: "2001:DB8::1" },
          { id: "b", en: "2001::DB8::1", zh: "2001::DB8::1" },
          { id: "c", en: "2001:DB8:1", zh: "2001:DB8:1" },
          { id: "d", en: "2001:0DB8::1::", zh: "2001:0DB8::1::" }
        ], answer: "a", why: { en: "Leading zeros are removed and the single run of zero hextets becomes one ::. Two double colons are illegal.", zh: "前導零被刪去，一段連續的零 hextet 變成一個 ::。兩個雙冒號是不合法的。" } },
        { id: "m12s02q2", type: "mc", q: { en: "How many times may :: appear in one IPv6 address?", zh: "在一個 IPv6 位址中，:: 可以出現多少次？" }, options: [
          { id: "a", en: "Once", zh: "一次" }, { id: "b", en: "Twice", zh: "兩次" }, { id: "c", en: "Eight times", zh: "八次" }, { id: "d", en: "As many times as there are zeros", zh: "有多少個零就可以多少次" }
        ], answer: "a", why: { en: "One :: can be expanded because the total must be eight hextets. Two would be ambiguous.", zh: "一個 :: 可以還原，因為總數必須是八個 hextet。兩個就會有歧義。" } },
        { id: "m12s02q3", type: "short", q: { en: "How many hextets are in a full IPv6 address?", zh: "一個完整的 IPv6 位址有多少個 hextet？" }, model: { en: "8", zh: "8" }, keywords: [["8", "八"]], why: { en: "Eight groups of 16 bits make 128 bits.", zh: "八組 16 位元組成 128 位元。" } }
      ]
    },
    {
      id: "m12s03",
      title: { en: "IPv6 Address Types", zh: "IPv6 位址類型" },
      objective: { en: "Compare types of IPv6 addresses.", zh: "比較 IPv6 位址的類型。" },
      diagram: "ipv6",
      caption: { en: "Global, link-local, unique local, multicast, and loopback have different prefixes.", zh: "全球、鏈路本地、唯一本地、多播和迴路有不同的前綴。" },
      examTerms: [{ en: "global unicast", zh: "全球單播" }, { en: "link-local", zh: "鏈路本地" }, { en: "unique local", zh: "唯一本地" }],
      blocks: [
        { type: "ul", items: [
          { en: "Global unicast addresses, GUA, are for the public internet and currently start with 2000::/3. A common documentation prefix is 2001:db8::/32.", zh: "全球單播位址 GUA 用於公共互聯網，目前由 2000::/3 開始。常見的文件用前綴是 2001:db8::/32。" },
          { en: "Link-local addresses start with fe80::/10. Every IPv6 interface has one. They are used on one link for neighbor discovery and routing protocols, and they are not routed on the internet.", zh: "鏈路本地位址由 fe80::/10 開始。每個 IPv6 介面都有一個。它們用於同一條鏈路上的鄰居發現和路由協定，不會在互聯網上被路由。" },
          { en: "Unique local addresses, fc00::/7, are roughly the private addresses of IPv6. Practically you will see fd00::/8.", zh: "唯一本地位址 fc00::/7 大約是 IPv6 的私有位址。實際常見的是 fd00::/8。" },
          { en: "Multicast starts with ff00::/8. IPv6 does not use broadcast. Loopback is ::1. Unspecified is ::.", zh: "多播由 ff00::/8 開始。IPv6 不使用廣播。迴路是 ::1。未指定位址是 ::。" },
          { en: "A host can have several IPv6 addresses on one interface at the same time: link-local plus one or more global addresses.", zh: "一部主機的一個介面可以同時有多個 IPv6 位址：鏈路本地再加上一個或多個全球位址。" }
        ]},
        { type: "callout", kind: "exam", en: "fe80 is link-local. 2001:db8 is documentation global. ff02 is link-local multicast. ::1 is loopback.", zh: "fe80 是鏈路本地。2001:db8 是文件用的全球位址。ff02 是鏈路本地多播。::1 是迴路。" }
      ],
      quiz: [
        { id: "m12s03q1", type: "mc", q: { en: "Which prefix identifies an IPv6 link-local address?", zh: "哪一個前綴識別 IPv6 鏈路本地位址？" }, options: [
          { id: "a", en: "fe80::/10", zh: "fe80::/10" }, { id: "b", en: "2000::/3", zh: "2000::/3" }, { id: "c", en: "::1", zh: "::1" }, { id: "d", en: "192.168.0.0/16", zh: "192.168.0.0/16" }
        ], answer: "a", why: { en: "fe80::/10 is link-local. 2000::/3 is global unicast. ::1 is loopback.", zh: "fe80::/10 是鏈路本地。2000::/3 是全球單播。::1 是迴路。" } },
        { id: "m12s03q2", type: "mc", q: { en: "What replaces broadcast in IPv6?", zh: "IPv6 用什麼取代廣播？" }, options: [
          { id: "a", en: "Multicast", zh: "多播" }, { id: "b", en: "A return to ARP broadcasts", zh: "回到 ARP 廣播" }, { id: "c", en: "Telnet", zh: "Telnet" }, { id: "d", en: "Class E IPv4", zh: "IPv4 E 類" }
        ], answer: "a", why: { en: "IPv6 uses multicast groups instead of a broadcast to every node.", zh: "IPv6 使用多播群組，而不是向每個節點廣播。" } },
        { id: "m12s03q3", type: "short", q: { en: "What is the IPv6 loopback address?", zh: "IPv6 迴路位址是什麼？" }, model: { en: "::1", zh: "::1" }, keywords: [["::1"]], why: { en: "::1 is the IPv6 equivalent of 127.0.0.1.", zh: "::1 相當於 IPv6 的 127.0.0.1。" } }
      ]
    },
    {
      id: "m12s04",
      title: { en: "GUA and LLA Static Configuration", zh: "靜態設定全球單播和鏈路本地" },
      objective: { en: "Explain how to configure static global unicast and link-local IPv6 addresses.", zh: "解釋如何靜態設定全球單播和鏈路本地 IPv6 位址。" },
      diagram: "ipv6",
      caption: { en: "A /64 global address and a link-local address can exist on the same interface.", zh: "一個 /64 全球位址和一個鏈路本地位址可以同時在同一個介面。" },
      examTerms: [{ en: "ipv6 address", zh: "ipv6 address" }, { en: "link-local", zh: "link-local" }, { en: "ipv6 unicast-routing", zh: "ipv6 unicast-routing" }],
      blocks: [
        { type: "cli", title: { en: "Router IPv6", zh: "路由器 IPv6" }, text: "ipv6 unicast-routing\ninterface GigabitEthernet0/0/0\nipv6 address 2001:db8:acad:1::1/64\nipv6 address fe80::1 link-local\nno shutdown" },
        { type: "ul", items: [
          { en: "ipv6 unicast-routing lets the router forward IPv6 and send router advertisements. Without it, the router is only a host for IPv6.", zh: "ipv6 unicast-routing 讓路由器轉發 IPv6 並發送路由器通告。沒有它，路由器對 IPv6 來說只是一部主機。" },
          { en: "A static global address uses ipv6 address address/prefix. /64 is the normal LAN prefix.", zh: "靜態全球位址使用 ipv6 address 位址/前綴。/64 是一般的區域網前綴。" },
          { en: "You can set a short link-local address with the link-local keyword. It must be in fe80::/10.", zh: "可以用 link-local 關鍵字設定一個短的鏈路本地位址。它必須在 fe80::/10 之內。" },
          { en: "A PC static configuration needs the global address, the /64 prefix, and the gateway. The gateway is often the router's link-local or global address on that LAN.", zh: "電腦的靜態設定需要全球位址、/64 前綴和閘道。閘道通常是路由器在該區域網的鏈路本地或全球位址。" },
          { en: "show ipv6 interface brief verifies the addresses and whether the interface is up.", zh: "show ipv6 interface brief 用來驗證位址以及介面是否啟動。" }
        ]},
        { type: "callout", kind: "example", en: "Using fe80::1 as the router link-local address makes the gateway easy to type on every PC in the lab. The global address 2001:db8:acad:1::1/64 is what identifies the network.", zh: "把路由器的鏈路本地位址設成 fe80::1，實驗時每部電腦都容易輸入閘道。全球位址 2001:db8:acad:1::1/64 才是用來識別網絡的。" }
      ],
      quiz: [
        { id: "m12s04q1", type: "mc", q: { en: "Which command enables an IOS router to forward IPv6 packets?", zh: "哪一條指令讓 IOS 路由器轉發 IPv6 封包？" }, options: [
          { id: "a", en: "ipv6 unicast-routing", zh: "ipv6 unicast-routing" },
          { id: "b", en: "hostname R1", zh: "hostname R1" },
          { id: "c", en: "banner motd #Hi#", zh: "banner motd #Hi#" },
          { id: "d", en: "transport input telnet", zh: "transport input telnet" }
        ], answer: "a", why: { en: "ipv6 unicast-routing turns on IPv6 forwarding. Interface addresses alone do not make it a router.", zh: "ipv6 unicast-routing 開啟 IPv6 轉發。只有介面位址並不會使它成為路由器。" } },
        { id: "m12s04q2", type: "mc", q: { en: "Which command assigns a global address?", zh: "哪一條指令會分配全球位址？" }, options: [
          { id: "a", en: "ipv6 address 2001:db8:acad:1::1/64", zh: "ipv6 address 2001:db8:acad:1::1/64" },
          { id: "b", en: "ip address 2001:db8:acad:1::1/64", zh: "ip address 2001:db8:acad:1::1/64" },
          { id: "c", en: "mac-address 2001", zh: "mac-address 2001" },
          { id: "d", en: "description IPv6", zh: "description IPv6" }
        ], answer: "a", why: { en: "The IPv6 command is ipv6 address. The older ip address command is for IPv4 only.", zh: "IPv6 的指令是 ipv6 address。舊的 ip address 只用於 IPv4。" } },
        { id: "m12s04q3", type: "short", q: { en: "What keyword configures an address as link-local?", zh: "哪一個關鍵字把位址設定為鏈路本地？" }, model: { en: "link-local", zh: "link-local" }, keywords: [["link-local"]], why: { en: "The full form is ipv6 address fe80::1 link-local.", zh: "完整形式是 ipv6 address fe80::1 link-local。" } }
      ]
    },
    {
      id: "m12s05",
      title: { en: "Dynamic Addressing for IPv6 GUAs", zh: "全球單播的動態定址" },
      objective: { en: "Explain how to configure global unicast addresses dynamically.", zh: "解釋如何動態設定全球單播位址。" },
      diagram: "ipv6",
      caption: { en: "SLAAC learns the prefix from an RA and builds the interface ID itself.", zh: "SLAAC 從 RA 學習前綴，並自己建立介面識別碼。" },
      examTerms: [{ en: "SLAAC", zh: "SLAAC" }, { en: "stateless DHCPv6", zh: "無狀態 DHCPv6" }, { en: "stateful DHCPv6", zh: "有狀態 DHCPv6" }],
      blocks: [
        { type: "ul", items: [
          { en: "SLAAC means the host learns the prefix from a Router Advertisement and creates its own interface ID. No DHCP server tracks the address.", zh: "SLAAC 是指主機從路由器通告學習前綴，並自己建立介面識別碼。沒有 DHCP 伺服器記錄這個位址。" },
          { en: "The RA A flag, autonomous, tells the host it may use SLAAC. The M flag, managed, tells it to use stateful DHCPv6 for the address. The O flag, other, tells it to get extra information such as DNS from stateless DHCPv6.", zh: "RA 的 A 旗標 autonomous 告訴主機可以使用 SLAAC。M 旗標 managed 告訴它用有狀態 DHCPv6 取得位址。O 旗標 other 告訴它用無狀態 DHCPv6 取得 DNS 這類額外資料。" },
          { en: "Method 1 is SLAAC only. Method 2 is SLAAC plus stateless DHCPv6 for DNS. Method 3 is stateful DHCPv6 for the address and other options.", zh: "方法一是只用 SLAAC。方法二是 SLAAC 加無狀態 DHCPv6 來取得 DNS。方法三是有狀態 DHCPv6 提供位址和其他選項。" },
          { en: "The interface command ipv6 address autoconfig lets a router interface use SLAAC. ipv6 address dhcp uses DHCPv6.", zh: "介面指令 ipv6 address autoconfig 讓路由器介面使用 SLAAC。ipv6 address dhcp 使用 DHCPv6。" },
          { en: "EUI-64 builds a 64-bit interface ID from a MAC address by inserting FFFE in the middle and flipping the U/L bit. Modern hosts often use a random temporary interface ID for privacy instead.", zh: "EUI-64 從 MAC 位址建立 64 位元介面識別碼：在中間插入 FFFE，並翻轉 U/L 位。現代主機為了私隱，常常改用隨機的臨時介面識別碼。" }
        ]},
        { type: "callout", kind: "example", en: "MAC 00:1A:2B:3C:4D:5E becomes interface ID 021A:2BFF:FE3C:4D5E. The first octet 00 becomes 02 because the U/L bit is flipped. If the prefix is 2001:db8:acad:1::/64, one possible address is 2001:db8:acad:1:021A:2BFF:FE3C:4D5E.", zh: "MAC 00:1A:2B:3C:4D:5E 變成介面識別碼 021A:2BFF:FE3C:4D5E。第一個位元組 00 變成 02，因為 U/L 位被翻轉。如果前綴是 2001:db8:acad:1::/64，一個可能的位址是 2001:db8:acad:1:021A:2BFF:FE3C:4D5E。" }
      ],
      quiz: [
        { id: "m12s05q1", type: "mc", q: { en: "Which RA flag tells a host to create its own address from the advertised prefix?", zh: "哪一個 RA 旗標告訴主機用通告的前綴自己建立位址？" }, options: [
          { id: "a", en: "A, autonomous", zh: "A，autonomous" }, { id: "b", en: "Only the Ethernet FCS", zh: "只有乙太網 FCS" }, { id: "c", en: "Telnet", zh: "Telnet" }, { id: "d", en: "The IPv4 TTL", zh: "IPv4 的 TTL" }
        ], answer: "a", why: { en: "The A flag permits SLAAC. The M flag points to stateful DHCPv6. The O flag points to other configuration such as DNS.", zh: "A 旗標允許 SLAAC。M 旗標指向有狀態 DHCPv6。O 旗標指向 DNS 這類其他設定。" } },
        { id: "m12s05q2", type: "mc", q: { en: "What is inserted in the middle of a MAC address to form an EUI-64 interface ID?", zh: "要把什麼插進 MAC 位址中間，才能形成 EUI-64 介面識別碼？" }, options: [
          { id: "a", en: "FFFE", zh: "FFFE" }, { id: "b", en: "FFFF", zh: "FFFF" }, { id: "c", en: "0000 only, with no bit flip", zh: "只有 0000，而且不翻轉位元" }, { id: "d", en: "8080", zh: "8080" }
        ], answer: "a", why: { en: "Insert FFFE and flip the universal/local bit in the first octet.", zh: "插入 FFFE，並翻轉第一個位元組的 universal/local 位。" } },
        { id: "m12s05q3", type: "short", q: { en: "What does SLAAC stand for?", zh: "SLAAC 的全寫是什麼？" }, model: { en: "Stateless Address Autoconfiguration.", zh: "Stateless Address Autoconfiguration，無狀態位址自動設定。" }, keywords: [["stateless address", "無狀態"]], why: { en: "Stateless means no server remembers the lease. The host builds the address from the RA.", zh: "無狀態是指沒有伺服器記住租約。主機根據 RA 建立位址。" } }
      ]
    },
    {
      id: "m12s06",
      title: { en: "Dynamic Addressing for IPv6 LLAs", zh: "鏈路本地的動態定址" },
      objective: { en: "Explain how link-local addresses are created dynamically.", zh: "解釋鏈路本地位址如何動態建立。" },
      diagram: "ipv6",
      caption: { en: "An interface creates fe80:: on its own, then checks that it is unique.", zh: "介面自己建立 fe80::，然後檢查它是不是唯一的。" },
      examTerms: [{ en: "DAD", zh: "重複位址偵測" }, { en: "fe80", zh: "fe80" }],
      blocks: [
        { type: "ul", items: [
          { en: "Every IPv6 interface automatically creates a link-local address, even before it has a global address.", zh: "每個 IPv6 介面都會自動建立鏈路本地位址，即使它還沒有全球位址。" },
          { en: "The prefix is fe80::/10, normally written in the fe80::/64 range on Ethernet.", zh: "前綴是 fe80::/10，在乙太網上通常寫成 fe80::/64 的範圍。" },
          { en: "The interface ID may come from EUI-64 or from a random value.", zh: "介面識別碼可以來自 EUI-64 或隨機值。" },
          { en: "Duplicate Address Detection sends a Neighbor Solicitation for that address. If a Neighbor Advertisement comes back, the address is not used.", zh: "重複位址偵測會為該位址發送鄰居請求。如果收到鄰居通告，就不使用這個位址。" },
          { en: "Routers use link-local addresses as next hops in IPv6 routing. You will see fe80:: addresses in show ipv6 route.", zh: "路由器使用鏈路本地位址作為 IPv6 路由的下一跳。你會在 show ipv6 route 看到 fe80:: 位址。" }
        ]},
        { type: "callout", kind: "example", en: "A PC that cannot reach the internet may still have a working fe80:: address. That proves IPv6 is alive on the NIC even when no global prefix has been advertised.", zh: "一部到不了互聯網的電腦仍然可能有可用的 fe80:: 位址。這證明即使沒有全球前綴通告，網卡上的 IPv6 仍然是活的。" }
      ],
      quiz: [
        { id: "m12s06q1", type: "mc", q: { en: "When is a link-local address created?", zh: "鏈路本地位址在什麼時候建立？" }, options: [
          { id: "a", en: "Automatically on an IPv6-enabled interface", zh: "在啟用了 IPv6 的介面上自動建立" },
          { id: "b", en: "Only after a public IPv4 address is bought", zh: "只有在購買公共 IPv4 位址之後" },
          { id: "c", en: "Only by Telnet", zh: "只能靠 Telnet" },
          { id: "d", en: "Never on a router", zh: "路由器上永遠不會" }
        ], answer: "a", why: { en: "Link-local addressing is automatic. Global addressing may be static, SLAAC, or DHCPv6.", zh: "鏈路本地定址是自動的。全球定址可以是靜態、SLAAC 或 DHCPv6。" } },
        { id: "m12s06q2", type: "mc", q: { en: "What does DAD use to check that a link-local address is unique?", zh: "DAD 用什麼檢查鏈路本地位址是否唯一？" }, options: [
          { id: "a", en: "Neighbor Solicitation", zh: "鄰居請求" }, { id: "b", en: "SMTP", zh: "SMTP" }, { id: "c", en: "A T568A cable", zh: "一條 T568A 線" }, { id: "d", en: "TTL of 0", zh: "TTL 為 0" }
        ], answer: "a", why: { en: "Duplicate Address Detection sends NS. An NA from another host means the address is already taken.", zh: "重複位址偵測發送 NS。如果另一部主機回 NA，就代表位址已被使用。" } },
        { id: "m12s06q3", type: "short", q: { en: "What prefix do IPv6 link-local addresses use?", zh: "IPv6 鏈路本地位址使用什麼前綴？" }, model: { en: "fe80::/10", zh: "fe80::/10" }, keywords: [["fe80"]], why: { en: "fe80::/10 is the link-local range. You will usually see addresses beginning with fe80.", zh: "fe80::/10 是鏈路本地範圍。你通常會看到以 fe80 開頭的位址。" } }
      ]
    },
    {
      id: "m12s07",
      title: { en: "IPv6 Multicast Addresses", zh: "IPv6 多播位址" },
      objective: { en: "Identify IPv6 multicast addresses.", zh: "辨認 IPv6 多播位址。" },
      diagram: "ipv6",
      caption: { en: "Well-known multicast addresses replace broadcasts.", zh: "公認多播位址用來取代廣播。" },
      examTerms: [{ en: "ff02::1", zh: "ff02::1" }, { en: "ff02::2", zh: "ff02::2" }, { en: "solicited-node", zh: "被請求節點" }],
      blocks: [
        { type: "ul", items: [
          { en: "ff02::1 is all IPv6 nodes on the link.", zh: "ff02::1 是鏈路上的所有 IPv6 節點。" },
          { en: "ff02::2 is all IPv6 routers on the link. Router Solicitations go there.", zh: "ff02::2 是鏈路上的所有 IPv6 路由器。路由器請求會送到那裡。" },
          { en: "A solicited-node multicast address is ff02::1:ff plus the last 24 bits of the unicast address. Neighbor Solicitation uses it so only likely owners listen.", zh: "被請求節點多播位址是 ff02::1:ff 加上單播位址的最後 24 位元。鄰居請求使用它，讓只有可能的擁有者才聆聽。" },
          { en: "ff00::/8 is the whole multicast range. ff02 means link-local scope.", zh: "ff00::/8 是整個多播範圍。ff02 代表鏈路本地範圍。" },
          { en: "There is no IPv6 broadcast address equivalent to 255.255.255.255.", zh: "IPv6 沒有相當於 255.255.255.255 的廣播位址。" }
        ]},
        { type: "callout", kind: "example", en: "For 2001:db8::12:3456, the last 24 bits are 12:3456, so the solicited-node address is ff02::1:ff12:3456. Only nodes with that ending need to pay attention.", zh: "對於 2001:db8::12:3456，最後 24 位元是 12:3456，所以被請求節點位址是 ff02::1:ff12:3456。只有結尾相同的節點才需要理會。" }
      ],
      quiz: [
        { id: "m12s07q1", type: "mc", q: { en: "Which address means all IPv6 routers on the local link?", zh: "哪一個位址代表本地鏈路上的所有 IPv6 路由器？" }, options: [
          { id: "a", en: "ff02::2", zh: "ff02::2" }, { id: "b", en: "ff02::1", zh: "ff02::1" }, { id: "c", en: "::1", zh: "::1" }, { id: "d", en: "fe80::1", zh: "fe80::1" }
        ], answer: "a", why: { en: "ff02::2 is all routers. ff02::1 is all nodes. ::1 is loopback. fe80::1 is one link-local unicast.", zh: "ff02::2 是所有路由器。ff02::1 是所有節點。::1 是迴路。fe80::1 是一個鏈路本地單播。" } },
        { id: "m12s07q2", type: "mc", q: { en: "Solicited-node multicast addresses begin with what?", zh: "被請求節點多播位址以什麼開始？" }, options: [
          { id: "a", en: "ff02::1:ff", zh: "ff02::1:ff" }, { id: "b", en: "2001:db8", zh: "2001:db8" }, { id: "c", en: "192.168", zh: "192.168" }, { id: "d", en: "0x0800", zh: "0x0800" }
        ], answer: "a", why: { en: "ff02::1:ff plus the last 24 bits of the target address.", zh: "ff02::1:ff 加上目標位址的最後 24 位元。" } },
        { id: "m12s07q3", type: "short", q: { en: "Does IPv6 use broadcast? Answer yes or no.", zh: "IPv6 使用廣播嗎？回答是或否。" }, model: { en: "No. IPv6 uses multicast.", zh: "否。IPv6 使用多播。" }, keywords: [["no", "否", "不"], ["multicast", "多播"]], why: { en: "There is no IPv6 broadcast. All-nodes multicast covers the old need to reach everyone on the link.", zh: "IPv6 沒有廣播。所有節點多播覆蓋了以往要聯絡鏈路上每個人的需要。" } }
      ]
    },
    {
      id: "m12s08",
      title: { en: "Subnet an IPv6 Network", zh: "劃分 IPv6 網絡" },
      objective: { en: "Implement a subnetted IPv6 addressing scheme.", zh: "實施一個已劃分的 IPv6 定址方案。" },
      diagram: "ipv6",
      caption: { en: "With a /64 on every LAN, subnetting changes the bits before the interface ID.", zh: "每個區域網都用 /64 時，劃分子網絡是改變介面識別碼之前的位元。" },
      examTerms: [{ en: "/64", zh: "/64" }, { en: "subnet ID", zh: "子網絡識別碼" }],
      blocks: [
        { type: "p", en: "A common design receives a /56 or /48 from the provider and breaks it into many /64 LANs. You do not calculate host counts the IPv4 way, because each /64 already has far more interface IDs than a LAN needs.", zh: "常見設計是從供應商取得 /56 或 /48，再把它分成很多 /64 區域網。你不用像 IPv4 那樣計算主機數量，因為每個 /64 的介面識別碼已經遠多於一個區域網的需要。" },
        { type: "ul", items: [
          { en: "The first part is the global routing prefix from the provider. The next bits are the subnet ID. The last 64 bits are the interface ID.", zh: "第一部分是供應商給的全球路由前綴。接著的位元是子網絡識別碼。最後 64 位元是介面識別碼。" },
          { en: "2001:db8:acad::/48 can become 2001:db8:acad:1::/64 for staff and 2001:db8:acad:2::/64 for guests. The hex digit after acad is the subnet.", zh: "2001:db8:acad::/48 可以變成員工的 2001:db8:acad:1::/64 和訪客的 2001:db8:acad:2::/64。acad 後面的十六進位數字就是子網絡。" },
          { en: "A /56 gives 8 bits of subnet space, which is 256 possible /64 networks.", zh: "/56 提供 8 個位元的子網絡空間，即 256 個可能的 /64 網絡。" },
          { en: "Keep one /64 per VLAN or LAN. Do not use a longer prefix on a user LAN if you want SLAAC, because SLAAC expects a /64.", zh: "每個 VLAN 或區域網保留一個 /64。如果想使用 SLAAC，用戶區域網不要用更長的前綴，因為 SLAAC 預期 /64。" },
          { en: "Document the subnet number in the address so a technician can see which LAN it is.", zh: "把子網絡編號寫進位址，讓技術員看得出它屬於哪個區域網。" }
        ]},
        { type: "callout", kind: "example", en: "The bookshop receives 2001:db8:50::/56. Staff is 2001:db8:50:1::/64 with router 2001:db8:50:1::1. Guests are 2001:db8:50:2::/64 with router 2001:db8:50:2::1. The plan is readable without a host-count formula.", zh: "書店得到 2001:db8:50::/56。員工是 2001:db8:50:1::/64，路由器是 2001:db8:50:1::1。訪客是 2001:db8:50:2::/64，路由器是 2001:db8:50:2::1。這份計劃不用主機數量公式也能讀懂。" }
      ],
      quiz: [
        { id: "m12s08q1", type: "mc", q: { en: "What prefix length should a normal IPv6 user LAN use so SLAAC works?", zh: "為了讓 SLAAC 工作，一般 IPv6 用戶區域網應使用什麼前綴長度？" }, options: [
          { id: "a", en: "/64", zh: "/64" }, { id: "b", en: "/128 on the whole LAN", zh: "整個區域網用 /128" }, { id: "c", en: "/30", zh: "/30" }, { id: "d", en: "/8", zh: "/8" }
        ], answer: "a", why: { en: "SLAAC builds a 64-bit interface ID, so the prefix advertised to hosts is /64.", zh: "SLAAC 建立 64 位元的介面識別碼，所以向主機通告的前綴是 /64。" } },
        { id: "m12s08q2", type: "mc", q: { en: "How many /64 subnets are available in a /56?", zh: "一個 /56 裡有多少個 /64 子網絡？" }, options: [
          { id: "a", en: "256", zh: "256" }, { id: "b", en: "2", zh: "2" }, { id: "c", en: "16", zh: "16" }, { id: "d", en: "4", zh: "4" }
        ], answer: "a", why: { en: "64 − 56 = 8 subnet bits. 2^8 = 256.", zh: "64 減 56 等於 8 個子網絡位元。2 的 8 次方等於 256。" } },
        { id: "m12s08q3", type: "short", q: { en: "If the prefix is 2001:db8:acad::/48, write a /64 for subnet 1.", zh: "如果前綴是 2001:db8:acad::/48，寫出子網絡 1 的 /64。" }, model: { en: "2001:db8:acad:1::/64", zh: "2001:db8:acad:1::/64" }, keywords: [["2001:db8:acad:1::/64"]], why: { en: "The subnet ID occupies the next hextet. Subnet 1 is written as 1 before the double colon.", zh: "子網絡識別碼佔用下一個 hextet。子網絡 1 寫在雙冒號前面。" } }
      ]
    }
  ]
});

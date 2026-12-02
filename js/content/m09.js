window.CCNA_MODULES = window.CCNA_MODULES || [];
window.CCNA_MODULES.push({
  id: "m09",
  num: 9,
  group: 3,
  title: { en: "Address Resolution", zh: "位址解析" },
  objective: { en: "Explain how ARP and Neighbor Discovery enable communication on a local link.", zh: "解釋 ARP 和鄰居發現如何讓本地鏈路可以通訊。" },
  labs: [
    { id: "m09l1", en: "From a PC, ping the default gateway, then run arp -a. Find the gateway IP next to a MAC address.", zh: "在電腦 ping 預設閘道，然後執行 arp -a。找出閘道 IP 旁邊的 MAC 位址。" }
  ],
  sections: [
    {
      id: "m09s01",
      title: { en: "MAC and IP", zh: "MAC 與 IP" },
      objective: { en: "Compare the roles of the MAC address and the IP address.", zh: "比較 MAC 位址和 IP 位址的角色。" },
      diagram: "addresses",
      caption: { en: "IP chooses the destination host. MAC delivers the frame on the current link.", zh: "IP 選擇目的主機。MAC 在目前這一段鏈路上送出訊框。" },
      examTerms: [{ en: "logical address", zh: "邏輯位址" }, { en: "physical address", zh: "實體位址" }, { en: "same network", zh: "同一網絡" }],
      blocks: [
        { type: "ul", items: [
          { en: "An IP address is logical. It identifies a network and a host, and it can be changed when the host moves.", zh: "IP 位址是邏輯的。它識別網絡和主機，主機移動時可以更改。" },
          { en: "A MAC address is the address of a NIC on a local link. Ethernet switches forward frames with it.", zh: "MAC 位址是網卡在本地鏈路上的位址。乙太網交換器用它轉發訊框。" },
          { en: "A packet keeps source and destination IP end to end, ignoring NAT for now. The frame's MAC addresses change at every router.", zh: "先不談 NAT，封包的來源和目的 IP 端到端保持不變。訊框的 MAC 位址在每部路由器都會改變。" },
          { en: "On the same network, the destination MAC is the destination host. On a different network, the destination MAC is the gateway, and the destination IP is still the far host.", zh: "在同一網絡，目的 MAC 是目的主機。在不同網絡，目的 MAC 是閘道，目的 IP 仍然是遠端主機。" },
          { en: "Address resolution is the process of finding the MAC that belongs to a known local IP.", zh: "位址解析是找出一個已知本地 IP 所對應的 MAC。" }
        ]},
        { type: "callout", kind: "example", en: "You know a friend's flat number in your building, which is like the IP address. You still need to know which door on this floor to knock, which is like the MAC address. The lift lobby changes on every floor, just as the MAC changes on every hop.", zh: "你知道朋友在這棟樓的單位號碼，這像 IP 位址。你仍然要知道這一層該敲哪一道門，這像 MAC 位址。每一層的大堂都不同，就像每一跳的 MAC 都會改變。" }
      ],
      quiz: [
        { id: "m09s01q1", type: "mc", q: { en: "Which address changes at each router hop?", zh: "哪一種位址在每一個路由器跳都會改變？" }, options: [
          { id: "a", en: "The frame's MAC addresses", zh: "訊框的 MAC 位址" },
          { id: "b", en: "The packet destination IP, always", zh: "封包的目的 IP，永遠會改" },
          { id: "c", en: "The TCP destination port of a web request, always", zh: "網頁請求的 TCP 目的埠，永遠會改" },
          { id: "d", en: "The EtherType of IPv4, always", zh: "IPv4 的 EtherType，永遠會改" }
        ], answer: "a", why: { en: "Each link has its own frame. The IP packet is the content that continues. NAT is the later exception for IP addresses.", zh: "每一段鏈路有自己的訊框。IP 封包是繼續前進的內容。NAT 是後來才會改變 IP 位址的例外。" } },
        { id: "m09s01q2", type: "mc", q: { en: "On a remote transfer, which statement is correct?", zh: "在遠端傳輸中，哪一句是正確的？" }, options: [
          { id: "a", en: "Destination IP is the far host, and destination MAC is the gateway", zh: "目的 IP 是遠端主機，目的 MAC 是閘道" },
          { id: "b", en: "Destination IP and destination MAC are both the gateway", zh: "目的 IP 和目的 MAC 都是閘道" },
          { id: "c", en: "Neither address is needed if the switch has an SVI", zh: "如果交換器有 SVI，兩種位址都不需要" },
          { id: "d", en: "The source MAC is the far host", zh: "來源 MAC 是遠端主機" }
        ], answer: "a", why: { en: "The packet points at the real destination. The frame only needs to reach the next hop, which is the gateway.", zh: "封包指向真正的目的地。訊框只需要到達下一跳，也就是閘道。" } },
        { id: "m09s01q3", type: "short", q: { en: "What process finds the MAC address for a known local IPv4 address?", zh: "哪一個過程會為一個已知的本地 IPv4 位址找出 MAC 位址？" }, model: { en: "ARP, Address Resolution Protocol.", zh: "ARP，位址解析協定。" }, keywords: [["arp", "位址解析"]], why: { en: "ARP resolves IPv4 to MAC on a local link. IPv6 uses Neighbor Discovery instead.", zh: "ARP 在本地鏈路上把 IPv4 解析成 MAC。IPv6 則使用鄰居發現。" } }
      ]
    },
    {
      id: "m09s02",
      title: { en: "ARP", zh: "ARP" },
      objective: { en: "Describe the purpose of ARP.", zh: "描述 ARP 的目的。" },
      diagram: "arp",
      caption: { en: "The request is a broadcast. The reply is a unicast.", zh: "請求是廣播。回覆是單播。" },
      examTerms: [{ en: "ARP request", zh: "ARP 請求" }, { en: "ARP reply", zh: "ARP 回覆" }, { en: "ARP cache", zh: "ARP 快取" }],
      blocks: [
        { type: "ol", items: [
          { en: "The host looks in its ARP cache. A recent entry can be reused.", zh: "主機先看自己的 ARP 快取。最近的項目可以重用。" },
          { en: "If there is no entry, it sends an ARP request: Who has this IP? The frame destination is the broadcast MAC FF:FF:FF:FF:FF:FF.", zh: "如果沒有項目，它就發送 ARP 請求：誰擁有這個 IP？訊框目的是廣播 MAC FF:FF:FF:FF:FF:FF。" },
          { en: "Every host on the LAN receives the request. Only the owner of that IP answers.", zh: "區域網上的每部主機都收到請求。只有該 IP 的擁有者會回答。" },
          { en: "The ARP reply is unicast back to the requester and contains the matching MAC address.", zh: "ARP 回覆以單播回到請求者，並包含對應的 MAC 位址。" },
          { en: "Both hosts can update their ARP caches. On Windows, arp -a displays the cache. On a router, show arp or show ip arp does.", zh: "兩邊的主機都可以更新 ARP 快取。Windows 用 arp -a 顯示快取。路由器用 show arp 或 show ip arp。" }
        ]},
        { type: "ul", items: [
          { en: "ARP only works inside one broadcast domain. A router does not forward an ARP request to another network.", zh: "ARP 只在一個廣播域內工作。路由器不會把 ARP 請求轉發到另一個網絡。" },
          { en: "To reach a remote IP, the host ARPs for the gateway IP, not for the remote IP.", zh: "要到達遠端 IP，主機是向閘道 IP 做 ARP，不是向遠端 IP 做 ARP。" },
          { en: "A large number of ARP broadcasts wastes LAN capacity. That is one reason to keep broadcast domains reasonable.", zh: "大量 ARP 廣播會浪費區域網容量。這是廣播域不宜過大的原因之一。" }
        ]},
        { type: "callout", kind: "example", en: "The till has never talked to the card reader today. The first packet waits while the till broadcasts Who has 192.168.10.11? The card reader replies with its MAC. The till stores it and then sends the real frame.", zh: "收銀機今天還沒有和讀卡機通訊。第一個封包要先等收銀機廣播：誰是 192.168.10.11？讀卡機用自己的 MAC 回答。收銀機把它記下，然後才送出真正的訊框。" },
        { type: "callout", kind: "warn", en: "ARP has no strong built-in authentication. A dishonest host can reply with the wrong MAC. That is ARP spoofing, covered again with security.", zh: "ARP 沒有強大的內建身份驗證。一部不誠實的主機可以回答錯誤的 MAC。這是 ARP 欺騙，安全課題會再提到。" }
      ],
      quiz: [
        { id: "m09s02q1", type: "mc", q: { en: "What is the destination MAC of an ARP request?", zh: "ARP 請求的目的 MAC 是什麼？" }, options: [
          { id: "a", en: "FF:FF:FF:FF:FF:FF", zh: "FF:FF:FF:FF:FF:FF" },
          { id: "b", en: "The unicast MAC of the target, which is already known", zh: "目標已經知道的單播 MAC" },
          { id: "c", en: "127.0.0.1", zh: "127.0.0.1" },
          { id: "d", en: "The IPv6 all-routers address", zh: "IPv6 所有路由器位址" }
        ], answer: "a", why: { en: "The sender does not know the MAC yet, so the request is broadcast. The reply is unicast.", zh: "發送者還不知道 MAC，所以請求是廣播。回覆是單播。" } },
        { id: "m09s02q2", type: "mc", q: { en: "A PC sends a packet to a host on a different network. Which IP address does it place in the ARP request?", zh: "一部電腦向另一個網絡的主機發送封包。它會在 ARP 請求中放入哪一個 IP 位址？" }, options: [
          { id: "a", en: "The default gateway", zh: "預設閘道" },
          { id: "b", en: "The remote host", zh: "遠端主機" },
          { id: "c", en: "255.255.255.255 as the IP it is trying to resolve, always", zh: "永遠把 255.255.255.255 當作要解析的 IP" },
          { id: "d", en: "The switch VLAN MAC table size", zh: "交換器 VLAN MAC 表的大小" }
        ], answer: "a", why: { en: "The remote host is not on this broadcast domain. The next hop is the gateway, so ARP asks for the gateway MAC.", zh: "遠端主機不在這個廣播域。下一跳是閘道，所以 ARP 詢問閘道的 MAC。" } },
        { id: "m09s02q3", type: "short", q: { en: "Which Windows command shows the ARP cache?", zh: "哪一條 Windows 指令會顯示 ARP 快取？" }, model: { en: "arp -a", zh: "arp -a" }, keywords: [["arp -a", "arp -a"]], why: { en: "arp -a lists known IP-to-MAC mappings on the PC.", zh: "arp -a 會列出電腦上已知的 IP 對 MAC 對應。" } }
      ]
    },
    {
      id: "m09s03",
      title: { en: "Neighbor Discovery", zh: "鄰居發現" },
      objective: { en: "Describe the operation of IPv6 Neighbor Discovery.", zh: "描述 IPv6 鄰居發現的運作。" },
      diagram: "arp",
      caption: { en: "IPv6 uses NS and NA instead of ARP, and RS and RA to learn routers.", zh: "IPv6 用 NS 和 NA 代替 ARP，並用 RS 和 RA 學習路由器。" },
      examTerms: [{ en: "Neighbor Solicitation", zh: "鄰居請求" }, { en: "Neighbor Advertisement", zh: "鄰居通告" }, { en: "Router Advertisement", zh: "路由器通告" }],
      blocks: [
        { type: "p", en: "IPv6 does not use ARP. Neighbor Discovery, which is part of ICMPv6, replaces it and also helps hosts find routers and prefixes.", zh: "IPv6 不使用 ARP。鄰居發現屬於 ICMPv6，它取代 ARP，也幫助主機尋找路由器和前綴。" },
        { type: "ul", items: [
          { en: "Neighbor Solicitation, NS, asks for the MAC address of a neighbor. Neighbor Advertisement, NA, answers.", zh: "鄰居請求 NS 詢問鄰居的 MAC 位址。鄰居通告 NA 回答。" },
          { en: "NS is sent to a solicited-node multicast address, not to an Ethernet broadcast. That address is ff02::1:ff followed by the last 24 bits of the target IPv6 address.", zh: "NS 送到一個被請求節點多播位址，而不是乙太網廣播。這個位址是 ff02::1:ff 加上目標 IPv6 位址的最後 24 位元。" },
          { en: "Router Solicitation, RS, asks whether any routers are present. Router Advertisement, RA, tells hosts about prefixes, the default router, and flags for address configuration.", zh: "路由器請求 RS 詢問有沒有路由器。路由器通告 RA 告訴主機前綴、預設路由器，以及位址設定的旗標。" },
          { en: "Duplicate Address Detection uses NS before a host decides an address is safe to use.", zh: "主機在決定一個位址可以使用之前，會用 NS 做重複位址偵測。" },
          { en: "All-nodes multicast is ff02::1. All-routers multicast is ff02::2.", zh: "所有節點多播是 ff02::1。所有路由器多播是 ff02::2。" }
        ]},
        { type: "callout", kind: "exam", en: "Do not answer ARP for an IPv6 question. The pair is NS and NA. The router pair is RS and RA.", zh: "IPv6 的題目不要答 ARP。對應的一對是 NS 和 NA。路由器的一對是 RS 和 RA。" },
        { type: "callout", kind: "example", en: "A new laptop joins an IPv6 Wi-Fi network. It builds a link-local address, checks that nobody else has it, sends RS, and learns the network prefix from the RA. Only then can it talk to the internet with a global address.", zh: "一部新手提電腦加入 IPv6 Wi-Fi。它先建立鏈路本地位址，檢查沒有其他人使用，發送 RS，再從 RA 學習網絡前綴。之後它才能用全球位址連接互聯網。" }
      ],
      quiz: [
        { id: "m09s03q1", type: "mc", q: { en: "Which message replaces an ARP request in IPv6?", zh: "哪一種訊息在 IPv6 中取代 ARP 請求？" }, options: [
          { id: "a", en: "Neighbor Solicitation", zh: "鄰居請求 Neighbor Solicitation" },
          { id: "b", en: "A T568B cable", zh: "一條 T568B 線" },
          { id: "c", en: "enable secret", zh: "enable secret" },
          { id: "d", en: "Telnet", zh: "Telnet" }
        ], answer: "a", why: { en: "NS asks for the neighbor. NA answers. RS and RA are about routers and prefixes.", zh: "NS 詢問鄰居。NA 回答。RS 和 RA 是關於路由器和前綴的。" } },
        { id: "m09s03q2", type: "mc", q: { en: "What is the all-routers multicast address?", zh: "所有路由器的多播位址是什麼？" }, options: [
          { id: "a", en: "ff02::2", zh: "ff02::2" }, { id: "b", en: "192.168.0.1", zh: "192.168.0.1" }, { id: "c", en: "FF:FF:FF:FF:FF:FF only", zh: "只是 FF:FF:FF:FF:FF:FF" }, { id: "d", en: "10.0.0.0/8", zh: "10.0.0.0/8" }
        ], answer: "a", why: { en: "ff02::2 is all routers. ff02::1 is all nodes. The Ethernet broadcast MAC is an IPv4-era Layer 2 broadcast.", zh: "ff02::2 是所有路由器。ff02::1 是所有節點。乙太網廣播 MAC 是 IPv4 時代的第 2 層廣播。" } },
        { id: "m09s03q3", type: "short", q: { en: "Which two ND messages let a host learn a prefix from a router? Give the abbreviations.", zh: "哪兩個鄰居發現訊息讓主機從路由器學習前綴？寫出縮寫。" }, model: { en: "RS and RA.", zh: "RS 和 RA。" }, keywords: [["rs"], ["ra"]], why: { en: "Router Solicitation asks. Router Advertisement provides the prefix and flags.", zh: "路由器請求負責詢問。路由器通告提供前綴和旗標。" } }
      ]
    }
  ]
});

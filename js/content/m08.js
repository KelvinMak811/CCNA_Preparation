window.CCNA_MODULES = window.CCNA_MODULES || [];
window.CCNA_MODULES.push({
  id: "m08",
  num: 8,
  group: 3,
  title: { en: "Network Layer", zh: "網絡層" },
  objective: { en: "Explain how routers use network layer protocols and services to enable end-to-end connectivity.", zh: "解釋路由器如何使用網絡層協定和服務實現端到端連通。" },
  labs: [
    { id: "m08l1", en: "On a router with two LANs, run show ip route and identify the connected networks and the local host routes.", zh: "在一部連接兩個區域網的路由器上執行 show ip route，指出直連網絡和本地主機路由。" }
  ],
  sections: [
    {
      id: "m08s01",
      title: { en: "Network Layer Characteristics", zh: "網絡層特性" },
      objective: { en: "Explain how the network layer uses IP protocols for communication.", zh: "解釋網絡層如何使用 IP 協定進行通訊。" },
      diagram: "ipv4header",
      caption: { en: "IP delivers packets from the original source to the final destination.", zh: "IP 把封包由最初的來源送到最終的目的。" },
      examTerms: [{ en: "connectionless", zh: "無連接" }, { en: "best effort", zh: "盡力而為" }, { en: "media independent", zh: "與媒介無關" }],
      blocks: [
        { type: "p", en: "The network layer moves packets from the source host to the destination host across one or many networks. Routers are the devices that make the per-hop choice.", zh: "網絡層把封包由來源主機送到目的主機，中間可以經過一個或多個網絡。路由器負責每一跳的選擇。" },
        { type: "ul", items: [
          { en: "IP is connectionless. It does not call the destination and set up a session before sending. TCP may do that at the layer above.", zh: "IP 是無連接的。它不會在發送前先打電話給目的地建立會話。TCP 可以在上面一層做這件事。" },
          { en: "IP is best effort. It does not retransmit and it does not promise order. Reliability, when needed, is TCP's job.", zh: "IP 是盡力而為。它不重傳，也不保證順序。如果需要可靠性，那是 TCP 的工作。" },
          { en: "IP is media independent. The same packet can cross Ethernet, fiber WAN, and wireless. The frame changes. The IP addresses stay the end-to-end addresses.", zh: "IP 與媒介無關。同一個封包可以經過乙太網、光纖廣域網和無線。訊框會改變。IP 位址仍然是端到端的位址。" },
          { en: "A router de-encapsulates far enough to read the destination IP, chooses an exit interface, and encapsulates a new frame for the next link.", zh: "路由器會解封裝到可以讀取目的 IP，選擇一個離開的介面，然後為下一段鏈路封裝一個新訊框。" }
        ]},
        { type: "callout", kind: "example", en: "A photo sent from a phone on Wi-Fi to a relative overseas keeps the same source and destination IP while it crosses your home router, the ISP, and several other routers. Each router throws away the old frame and builds a new one.", zh: "一張相片由 Wi-Fi 上的手機送到海外的親人，來源和目的 IP 保持不變，同時經過家居路由器、互聯網供應商和多部其他路由器。每部路由器都會丟掉舊訊框，再做一個新的。" }
      ],
      quiz: [
        { id: "m08s01q1", type: "mc", q: { en: "Which phrase describes basic IP delivery?", zh: "哪一句描述基本的 IP 傳送？" }, options: [
          { id: "a", en: "Connectionless and best effort", zh: "無連接而且盡力而為" },
          { id: "b", en: "Always encrypted and always acknowledged", zh: "永遠加密而且永遠確認" },
          { id: "c", en: "A Layer 2 FCS repair service", zh: "一種第 2 層 FCS 修復服務" },
          { id: "d", en: "A console-only protocol", zh: "一種只能用 console 的協定" }
        ], answer: "a", why: { en: "IP sends packets without a prior handshake and without its own retransmission. TCP adds those services when an application needs them.", zh: "IP 發送封包前不會先交握，自己也不重傳。當應用程式需要時，TCP 才加上這些服務。" } },
        { id: "m08s01q2", type: "mc", q: { en: "What stays the same as a packet crosses several routers, assuming no NAT?", zh: "在沒有 NAT 的情況下，封包經過多部路由器時，什麼保持不變？" }, options: [
          { id: "a", en: "The source and destination IP addresses", zh: "來源和目的 IP 位址" },
          { id: "b", en: "The source and destination MAC addresses", zh: "來源和目的 MAC 位址" },
          { id: "c", en: "The Ethernet FCS", zh: "乙太網 FCS" },
          { id: "d", en: "The ingress switch port number", zh: "進入的交換器連接埠編號" }
        ], answer: "a", why: { en: "MAC addresses and the FCS are rebuilt on every link. The IP addresses identify the original source and the final destination.", zh: "MAC 位址和 FCS 在每一段鏈路都會重建。IP 位址識別最初的來源和最終的目的。" } },
        { id: "m08s01q3", type: "short", q: { en: "Which device forwards packets between different IP networks?", zh: "哪一種設備在不同 IP 網絡之間轉發封包？" }, model: { en: "A router.", zh: "路由器。" }, keywords: [["router", "路由器"]], why: { en: "A switch forwards frames inside a LAN. A router forwards packets between networks.", zh: "交換器在區域網內轉發訊框。路由器在網絡之間轉發封包。" } }
      ]
    },
    {
      id: "m08s02",
      title: { en: "IPv4 Packet", zh: "IPv4 封包" },
      objective: { en: "Explain the role of the major header fields in the IPv4 packet.", zh: "解釋 IPv4 封包主要標頭欄位的作用。" },
      diagram: "ipv4header",
      caption: { en: "TTL stops a packet from looping forever. Protocol says what is inside.", zh: "TTL 阻止封包永遠迴圈。Protocol 說明裡面是什麼。" },
      examTerms: [{ en: "TTL", zh: "存活時間" }, { en: "protocol field", zh: "協定欄位" }, { en: "header checksum", zh: "標頭校驗" }],
      blocks: [
        { type: "ul", items: [
          { en: "Version is 4 for IPv4. Time to Live, TTL, is decreased by 1 at every router. At 0 the packet is dropped and the router may send an ICMP Time Exceeded message.", zh: "IPv4 的版本是 4。存活時間 TTL 每經過一部路由器就減 1。到 0 時封包被丟棄，路由器可能送出 ICMP Time Exceeded。" },
          { en: "The Protocol field identifies the payload. 6 is TCP, 17 is UDP, and 1 is ICMP.", zh: "Protocol 欄位識別裝載內容。6 是 TCP，17 是 UDP，1 是 ICMP。" },
          { en: "Source and destination IPv4 addresses are 32 bits each.", zh: "來源和目的 IPv4 位址各有 32 位元。" },
          { en: "The header checksum protects the IPv4 header. IPv6 removes this field.", zh: "標頭校驗保護 IPv4 標頭。IPv6 取消了這個欄位。" },
          { en: "If a packet is larger than the next link's MTU, an IPv4 router may fragment it, unless the Don't Fragment bit is set.", zh: "如果封包大於下一段鏈路的 MTU，IPv4 路由器可以把它分片，除非設定了不要分片。" },
          { en: "Differentiated services bits can mark traffic for QoS.", zh: "Differentiated services 位元可以為服務品質標記流量。" }
        ]},
        { type: "callout", kind: "exam", en: "TTL is not the same as a TCP timeout. TTL counts router hops. Traceroute works by sending packets with TTL 1, then 2, then 3, and listening for Time Exceeded.", zh: "TTL 不是 TCP 的逾時。TTL 計算路由器跳數。Traceroute 先送 TTL 為 1 的封包，然後 2、3，並聆聽 Time Exceeded。" }
      ],
      quiz: [
        { id: "m08s02q1", type: "mc", q: { en: "What does a router do when it decrements the TTL to zero?", zh: "當路由器把 TTL 減到 0 時會怎樣？" }, options: [
          { id: "a", en: "It drops the packet", zh: "它丟棄封包" },
          { id: "b", en: "It converts the packet into a MAC address", zh: "它把封包轉成 MAC 位址" },
          { id: "c", en: "It saves the packet in NVRAM", zh: "它把封包存進 NVRAM" },
          { id: "d", en: "It increases the TTL to 255 and continues", zh: "它把 TTL 加到 255 然後繼續" }
        ], answer: "a", why: { en: "A TTL of zero means the packet has looped or traveled too far. The router discards it.", zh: "TTL 為 0 代表封包已經迴圈或走得太遠。路由器會丟棄它。" } },
        { id: "m08s02q2", type: "mc", q: { en: "Which protocol number means TCP?", zh: "哪一個協定編號代表 TCP？" }, options: [
          { id: "a", en: "6", zh: "6" }, { id: "b", en: "17", zh: "17" }, { id: "c", en: "1", zh: "1" }, { id: "d", en: "80", zh: "80" }
        ], answer: "a", why: { en: "6 is TCP, 17 is UDP, 1 is ICMP. 80 is the HTTP port, not the IP protocol number.", zh: "6 是 TCP，17 是 UDP，1 是 ICMP。80 是 HTTP 連接埠，不是 IP 協定編號。" } },
        { id: "m08s02q3", type: "short", q: { en: "What does TTL stand for?", zh: "TTL 的全寫是什麼？" }, model: { en: "Time to Live.", zh: "Time to Live，存活時間。" }, keywords: [["time to live", "存活時間"]], why: { en: "Each router reduces TTL by one. This limits how long a packet may circulate.", zh: "每部路由器把 TTL 減一。這限制封包可以循環多久。" } }
      ]
    },
    {
      id: "m08s03",
      title: { en: "IPv6 Packet", zh: "IPv6 封包" },
      objective: { en: "Explain the role of the major header fields in the IPv6 packet.", zh: "解釋 IPv6 封包主要標頭欄位的作用。" },
      diagram: "ipv4header",
      caption: { en: "IPv6 uses Hop Limit instead of TTL and removes the header checksum.", zh: "IPv6 用 Hop Limit 代替 TTL，並取消標頭校驗。" },
      examTerms: [{ en: "Hop Limit", zh: "Hop Limit" }, { en: "Next Header", zh: "Next Header" }, { en: "Traffic Class", zh: "Traffic Class" }],
      blocks: [
        { type: "ul", items: [
          { en: "The IPv6 header is simpler and a fixed 40 bytes. Source and destination addresses are 128 bits.", zh: "IPv6 標頭更簡單，固定是 40 位元組。來源和目的位址是 128 位元。" },
          { en: "Hop Limit works like TTL. Routers decrease it, and the packet is dropped at zero.", zh: "Hop Limit 的作用像 TTL。路由器把它減少，到 0 就丟棄封包。" },
          { en: "Next Header identifies the next header, such as TCP, UDP, ICMPv6, or an extension header.", zh: "Next Header 識別下一個標頭，例如 TCP、UDP、ICMPv6 或一個擴展標頭。" },
          { en: "There is no header checksum. Link-layer FCS and upper-layer checksums cover errors. This saves work on every router.", zh: "沒有標頭校驗。鏈路層 FCS 和上層校驗負責錯誤。這減少每部路由器的工作。" },
          { en: "Routers do not fragment IPv6 packets. The source host is responsible for a suitable packet size, often using Path MTU Discovery.", zh: "路由器不分片 IPv6 封包。來源主機要負責合適的封包大小，通常使用 Path MTU Discovery。" },
          { en: "Traffic Class supports QoS marking. Flow Label can mark a flow that should be treated the same way.", zh: "Traffic Class 支援服務品質標記。Flow Label 可以標記一組應被同樣處理的流量。" }
        ]},
        { type: "callout", kind: "exam", en: "If a question says the router fragments the packet in the middle of the path, that behavior matches IPv4, not IPv6.", zh: "如果題目說路由器在路徑中途把封包分片，這個行為符合 IPv4，不符合 IPv6。" }
      ],
      quiz: [
        { id: "m08s03q1", type: "mc", q: { en: "Which IPv6 field replaces TTL?", zh: "哪一個 IPv6 欄位取代 TTL？" }, options: [
          { id: "a", en: "Hop Limit", zh: "Hop Limit" }, { id: "b", en: "FCS", zh: "FCS" }, { id: "c", en: "OUI", zh: "OUI" }, { id: "d", en: "MOTD", zh: "MOTD" }
        ], answer: "a", why: { en: "Hop Limit counts remaining hops. FCS is Ethernet. OUI is part of a MAC address.", zh: "Hop Limit 計算剩餘跳數。FCS 屬於乙太網。OUI 是 MAC 位址的一部分。" } },
        { id: "m08s03q2", type: "mc", q: { en: "Who fragments an IPv6 packet when it is too large for a link?", zh: "當 IPv6 封包對一條鏈路太大時，由誰負責分片？" }, options: [
          { id: "a", en: "The source host", zh: "來源主機" },
          { id: "b", en: "Every router automatically, as in normal IPv4 behavior", zh: "每部路由器都自動分片，就像一般 IPv4" },
          { id: "c", en: "The switch MAC address table", zh: "交換器的 MAC 位址表" },
          { id: "d", en: "The banner", zh: "橫幅" }
        ], answer: "a", why: { en: "IPv6 routers do not fragment packets in transit. The source handles packet size.", zh: "IPv6 路由器不會在轉送途中分片。封包大小由來源處理。" } },
        { id: "m08s03q3", type: "short", q: { en: "How many bytes is the main IPv6 header?", zh: "IPv6 主要標頭有多少個位元組？" }, model: { en: "40 bytes.", zh: "40 位元組。" }, keywords: [["40"]], why: { en: "The base IPv6 header is a fixed 40 bytes. Extension headers come after it when needed.", zh: "IPv6 基本標頭固定是 40 位元組。需要時，擴展標頭放在它後面。" } }
      ]
    },
    {
      id: "m08s04",
      title: { en: "How a Host Routes", zh: "主機如何選擇路徑" },
      objective: { en: "Explain how hosts use routing decisions to direct packets.", zh: "解釋主機如何做路由決定來引導封包。" },
      diagram: "hostRoute",
      caption: { en: "Same network: send to the destination. Different network: send to the gateway.", zh: "同一網絡：送給目的主機。不同網絡：送給閘道。" },
      examTerms: [{ en: "default gateway", zh: "預設閘道" }, { en: "local route", zh: "本地路由" }, { en: "AND operation", zh: "AND 運算" }],
      blocks: [
        { type: "p", en: "A host does not know the whole internet. It knows its own address, its mask, and usually one default gateway. It uses the mask to decide whether the destination is local.", zh: "一部主機不知道整個互聯網。它知道自己的位址、遮罩，以及通常一個預設閘道。它用遮罩判斷目的地是不是本地。" },
        { type: "ol", items: [
          { en: "AND the host's own IP with its mask. That is the host's network.", zh: "把主機自己的 IP 和它的遮罩做 AND。這就是主機所在的網絡。" },
          { en: "AND the destination IP with the same mask.", zh: "用同一個遮罩和目的 IP 做 AND。" },
          { en: "If the results match, the destination is local. ARP for the destination IP and use that MAC.", zh: "如果結果相同，目的地就是本地。向目的 IP 做 ARP，並使用那個 MAC。" },
          { en: "If they differ, the destination is remote. ARP for the default gateway and put the gateway's MAC on the frame. Leave the packet's destination IP unchanged.", zh: "如果結果不同，目的地就是遠端。向預設閘道做 ARP，把閘道的 MAC 放在訊框上。封包的目的 IP 保持不變。" },
          { en: "If no gateway is configured, a remote destination cannot be reached even if the local LAN works.", zh: "如果沒有設定閘道，即使本地區域網正常，也到不了遠端目的地。" }
        ]},
        { type: "callout", kind: "example", en: "PC 192.168.1.10/24 sends to 192.168.1.20. Both AND results are 192.168.1.0, so the frame goes directly to .20. The same PC sends to 8.8.8.8. The AND results differ, so the frame goes to the gateway 192.168.1.1 while the packet still says destination 8.8.8.8.", zh: "電腦 192.168.1.10/24 發送給 192.168.1.20。兩次 AND 的結果都是 192.168.1.0，所以訊框直接給 .20。同一部電腦發送給 8.8.8.8。AND 結果不同，所以訊框送給閘道 192.168.1.1，但封包的目的仍然寫 8.8.8.8。" }
      ],
      quiz: [
        { id: "m08s04q1", type: "mc", q: { en: "A host 10.1.1.10/24 sends to 10.1.2.10. Which MAC address goes on the frame?", zh: "主機 10.1.1.10/24 發送給 10.1.2.10。訊框上應放哪一個 MAC 位址？" }, options: [
          { id: "a", en: "The default gateway's MAC", zh: "預設閘道的 MAC" },
          { id: "b", en: "The destination host's MAC, because the first octet matches", zh: "目的主機的 MAC，因為第一個位元組相同" },
          { id: "c", en: "The broadcast MAC only if the gateway is correct", zh: "只有閘道正確時才用廣播 MAC" },
          { id: "d", en: "The switch SVI MAC as the packet destination IP", zh: "把交換器 SVI 的 MAC 寫成封包目的 IP" }
        ], answer: "a", why: { en: "Mask /24 means 10.1.1.0 and 10.1.2.0 are different networks. The frame goes to the gateway. The packet destination stays 10.1.2.10.", zh: "遮罩 /24 代表 10.1.1.0 和 10.1.2.0 是不同網絡。訊框送給閘道。封包目的仍然是 10.1.2.10。" } },
        { id: "m08s04q2", type: "mc", q: { en: "Two hosts are 172.16.5.4/24 and 172.16.5.9/24. How is the frame addressed?", zh: "兩部主機是 172.16.5.4/24 和 172.16.5.9/24。訊框怎樣定址？" }, options: [
          { id: "a", en: "Directly to the destination host MAC", zh: "直接使用目的主機的 MAC" },
          { id: "b", en: "Always to a public DNS server", zh: "永遠送給公共 DNS 伺服器" },
          { id: "c", en: "To the IPv6 loopback", zh: "送給 IPv6 迴路位址" },
          { id: "d", en: "It cannot be sent because the addresses are private", zh: "因為位址是私有的，所以不能發送" }
        ], answer: "a", why: { en: "The /24 network 172.16.5.0 matches, so delivery is local. Private addresses are valid on a LAN.", zh: "/24 網絡 172.16.5.0 相同，所以是本地傳送。私有位址在區域網內是有效的。" } },
        { id: "m08s04q3", type: "short", q: { en: "When a host sends to a remote network, does the packet destination IP change to the gateway?", zh: "主機發送給遠端網絡時，封包的目的 IP 會不會改成閘道？" }, model: { en: "No. The frame destination MAC becomes the gateway. The packet destination IP stays the real destination.", zh: "不會。訊框的目的 MAC 變成閘道。封包的目的 IP 仍然是真正的目的地。" }, keywords: [["no", "不會", "不變"], ["mac", "閘道"]], why: { en: "This is the most common mix-up in the course. Frame MAC changes. Packet IP does not.", zh: "這是這門課最常見的混淆。訊框 MAC 會改。封包 IP 不會。" } }
      ]
    },
    {
      id: "m08s05",
      title: { en: "Router Routing Tables", zh: "路由器的路由表" },
      objective: { en: "Explain the function of fields in a routing table.", zh: "解釋路由表欄位的功能。" },
      diagram: "hostRoute",
      caption: { en: "The router chooses the longest matching prefix, then forwards out that interface.", zh: "路由器選擇最長的相符前綴，然後從該介面轉發。" },
      examTerms: [{ en: "routing table", zh: "路由表" }, { en: "directly connected", zh: "直連" }, { en: "longest match", zh: "最長匹配" }, { en: "default route", zh: "預設路由" }],
      blocks: [
        { type: "ul", items: [
          { en: "A routing table lists known networks, how they were learned, the exit interface, and the next hop if one is needed.", zh: "路由表列出已知網絡、它們怎樣被學習、離開的介面，以及需要時的下一跳。" },
          { en: "A connected route, code C, appears when an interface is up and has an IP address. A local route, code L, is the host route for the router's own interface address.", zh: "當介面啟動並有 IP 位址時，會出現直連路由，代碼 C。本地路由代碼 L 是路由器自己介面位址的主機路由。" },
          { en: "A static route, code S, is typed by an administrator. A default route is 0.0.0.0/0 and matches anything left over.", zh: "靜態路由代碼 S 由管理員輸入。預設路由是 0.0.0.0/0，用來匹配其餘所有目的地。" },
          { en: "When several routes match, the router uses the longest prefix match. A /25 match beats a /24 match, which beats a default route.", zh: "當多條路由都匹配時，路由器使用最長前綴匹配。/25 優於 /24，/24 優於預設路由。" },
          { en: "If nothing matches, the packet is dropped. A home router avoids that by having a default route to the ISP.", zh: "如果沒有任何匹配，封包會被丟棄。家居路由器靠一條通往互聯網供應商的預設路由來避免這種情況。" },
          { en: "This course introduces the table. Dynamic routing protocols such as OSPF are studied more deeply in the next courses.", zh: "這門課介紹路由表。OSPF 這類動態路由協定會在後面的課程更深入學習。" }
        ]},
        { type: "callout", kind: "example", en: "A router has 192.168.10.0/24 on G0/0/0 and a default route toward the ISP. A packet for 192.168.10.25 uses the connected route. A packet for a public web server uses the default route.", zh: "路由器的 G0/0/0 有 192.168.10.0/24，另外有一條通往互聯網供應商的預設路由。去 192.168.10.25 的封包使用直連路由。去公共網頁伺服器的封包使用預設路由。" }
      ],
      quiz: [
        { id: "m08s05q1", type: "mc", q: { en: "Which route code is a directly connected network?", zh: "哪一個路由代碼代表直連網絡？" }, options: [
          { id: "a", en: "C", zh: "C" }, { id: "b", en: "L only, never C", zh: "只有 L，永遠不是 C" }, { id: "c", en: "The FCS", zh: "FCS" }, { id: "d", en: "A MAC OUI", zh: "MAC 的 OUI" }
        ], answer: "a", why: { en: "C means connected. L means the local address of the router interface itself.", zh: "C 代表直連。L 代表路由器介面自己的本地位址。" } },
        { id: "m08s05q2", type: "mc", q: { en: "A packet matches both a /24 route and a /27 route. Which one is used?", zh: "一個封包同時匹配 /24 和 /27 路由。會使用哪一條？" }, options: [
          { id: "a", en: "The /27 route, because it is the longest match", zh: "/27 路由，因為它是最長匹配" },
          { id: "b", en: "Always the default route", zh: "永遠使用預設路由" },
          { id: "c", en: "The route with the lowest MAC address", zh: "MAC 位址最小的路由" },
          { id: "d", en: "Neither; the packet is always fragmented", zh: "兩者都不用；封包一定會被分片" }
        ], answer: "a", why: { en: "Longest prefix match wins. /27 is more specific than /24.", zh: "最長前綴匹配勝出。/27 比 /24 更具體。" } },
        { id: "m08s05q3", type: "short", q: { en: "What is the IPv4 destination of a default route?", zh: "IPv4 預設路由的目的網絡是什麼？" }, model: { en: "0.0.0.0/0", zh: "0.0.0.0/0" }, keywords: [["0.0.0.0/0", "0.0.0.0"]], why: { en: "0.0.0.0/0 matches every address, and it loses to any more specific route.", zh: "0.0.0.0/0 匹配所有位址，但任何更具體的路由都會勝過它。" } }
      ]
    }
  ]
});

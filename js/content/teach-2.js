(function () {
  const T = window.CCNA_TEACH = window.CCNA_TEACH || {};
  const step = (en, zh, bodyEn, bodyZh) => ({ title: { en, zh }, body: { en: bodyEn, zh: bodyZh } });

  T.m05s01 = [
    step("Why binary appears", "為什麼會出現二進位",
      "A link is on or off, so the machine counts with two digits. IPv4 addresses, masks, and MAC pieces are easier once you can turn a decimal byte into eight bits. The place values from the left are 128, 64, 32, 16, 8, 4, 2, 1.",
      "線路只有開或關，所以機器用兩個數字來數。只要你能把一個十進位位元組變成八個位元，IPv4 位址、遮罩和 MAC 的片段就會容易。從左到右的權值是 128、64、32、16、8、4、2、1。"),
    step("Work 172", "算一次 172",
      "172 is bigger than 128, so the first bit is 1 and 44 remains. 44 is bigger than 32, so that bit is 1 and 12 remains. 12 is 8 plus 4. The bits are 10101100. Check: 128+32+8+4 = 172. 192 is 11000000. 255 is 11111111.",
      "172 大於 128，所以第一位是 1，剩下 44。44 大於 32，所以該位是 1，剩下 12。12 是 8 加 4。位元是 10101100。核對：128+32+8+4 = 172。192 是 11000000。255 是 11111111。"),
    step("The mask is the same skill", "遮罩用的是同一項技能",
      "A /26 mask ends in 192 because the last octet uses the 128 and 64 places: 11000000. A /27 ends in 224, which is 128+64+32. A /28 ends in 240. You will use these exact numbers in every subnetting question.",
      "/26 的遮罩以 192 結尾，因為最後一個八位元組用了 128 和 64：11000000。/27 以 224 結尾，即 128+64+32。/28 以 240 結尾。每一道子網絡題都會用到這些數字。")
  ];

  T.m05s02 = [
    step("Four bits become one symbol", "四個位元變成一個符號",
      "A nibble is four bits, and one hexadecimal digit holds exactly one nibble. 0 to 9 stay the same. 10 is A, 11 is B, 12 is C, 13 is D, 14 is E, and 15 is F. Two hex digits are one byte.",
      "半位元組是四個位元，一個十六進位數字剛好放下一個半位元組。0 到 9 保持不變。10 是 A，11 是 B，12 是 C，13 是 D，14 是 E，15 是 F。兩個十六進位數字是一個位元組。"),
    step("192.168 becomes C0A8", "192.168 變成 C0A8",
      "192 is 11000000, which is C and 0, so C0. 168 is 10101000, which is A and 8, so A8. IPv6 and MAC addresses are written this way because 48 or 128 bits would be unreadable in binary. 255 is FF.",
      "192 是 11000000，即 C 和 0，所以是 C0。168 是 10101000，即 A 和 8，所以是 A8。IPv6 和 MAC 位址用這種寫法，因為 48 或 128 個位元如果用二進位會無法閱讀。255 是 FF。")
  ];

  T.m06s01 = [
    step("One hop, one frame", "一跳，一個訊框",
      "The data-link layer prepares a packet to cross one link. It puts the packet into a frame, names the next device with a MAC address, and notices damaged frames. It does not choose the path across the whole internet. That is the network layer.",
      "數據鏈路層準備讓一個封包跨過一條鏈路。它把封包放進訊框，用 MAC 位址指出下一部設備，並發現損壞的訊框。它不選擇穿越整個互聯網的路徑。那是網絡層的工作。"),
    step("Two sublayers you may be asked to name", "可能會問你的兩個子層",
      "LLC talks to the network layer above. MAC controls access to the medium and builds the frame address. On a quiet switched full-duplex link there is no fight for the cable. On a shared half-duplex link, or on Wi-Fi, an access method is required.",
      "LLC 和上面的網絡層對話。MAC 控制對媒介的存取，並建立訊框位址。在安靜的全雙工交換鏈路上，沒有人搶線。在共享的半雙工鏈路或 Wi-Fi 上，就需要存取方法。")
  ];

  T.m06s02 = [
    step("Physical picture, logical behavior", "實體的圖，邏輯的行為",
      "A star of cables into a switch is the physical topology. If that switch hub were a hub, or if the link were half duplex, the logical behavior can still be a shared bus where collisions are possible. Full-duplex switched Ethernet gives each side its own send and receive path, so CSMA/CD is not needed.",
      "線纜呈星型接到交換器，是實體拓撲。如果那是集線器，或鏈路是半雙工，邏輯行為仍然可以是可能發生碰撞的共享匯流排。全雙工交換乙太網讓每一邊都有自己的發送和接收路徑，所以不需要 CSMA/CD。"),
    step("The two access methods", "兩種存取方法",
      "Half-duplex Ethernet uses CSMA/CD: listen, send, detect a collision, back off, and try again. Wi-Fi uses CSMA/CA because a station cannot reliably hear every collision. Point-to-point links, such as one router interface to one ISP, do not share the medium at all.",
      "半雙工乙太網使用 CSMA/CD：先聽、發送、偵測碰撞、退後、再試。Wi-Fi 使用 CSMA/CA，因為一個站不能可靠地聽見每一次碰撞。點對點線路，例如一個路由器介面接一個供應商，根本不共享媒介。")
  ];

  T.m06s03 = [
    step("Header, data, trailer", "標頭、數據、標尾",
      "A frame has a header that names the source and destination on this link, a payload that carries the packet, and a trailer. Ethernet's trailer is the FCS. The receiver recalculates it. If the values differ, the frame is dropped. The physical layer only moved the bits. This layer decides whether the bits still make a valid frame.",
      "訊框有標頭，標出這一條鏈路上的來源和目的；有承載封包的數據；還有標尾。乙太網的標尾是 FCS。接收端會重新計算。如果數值不同，訊框就被丟棄。實體層只搬走位元。這一層決定這些位元是否仍然是一個有效的訊框。"),
    step("The address is local", "這個位址是本地的",
      "The MAC addresses in the frame identify the devices on this link, not the final server across the city. The next lesson shows the exact Ethernet fields. Here, remember that a frame is hop by hop and a packet is end to end.",
      "訊框裡的 MAC 位址識別這一條鏈路上的設備，不是城市另一邊的最終伺服器。下一課會看到乙太網的確實欄位。這一課要記住：訊框是逐跳的，封包是端到端的。")
  ];

  T.m07s01 = [
    step("The fields in order", "按次序的欄位",
      "An Ethernet frame carries a destination MAC, a source MAC, a type field, the data, and the FCS. The type, or EtherType, says what is inside: 0x0800 is IPv4, 0x0806 is ARP, and 0x86DD is IPv6. The preamble helps the receiver lock onto the signal. The FCS is the error check.",
      "一個乙太網訊框帶有目的 MAC、來源 MAC、類型欄位、數據和 FCS。類型，也就是 EtherType，說明裡面是什麼：0x0800 是 IPv4，0x0806 是 ARP，0x86DD 是 IPv6。前導碼幫助接收端鎖定訊號。FCS 是錯誤檢查。"),
    step("What the switch uses", "交換器用哪一部分",
      "The switch learns from the source MAC and forwards using the destination MAC. It does not need to understand the IP packet inside. A bad FCS is discarded. The minimum and maximum frame sizes exist so a collision fragment is not treated as a real frame.",
      "交換器從來源 MAC 學習，用目的 MAC 轉發。它不需要理解裡面的 IP 封包。錯誤的 FCS 會被丟棄。訊框有最小和最大長度，這樣碰撞碎片就不會被當成真正的訊框。")
  ];

  T.m07s02 = [
    step("48 bits, written in hex", "48 個位元，用十六進位書寫",
      "A MAC address is 48 bits, shown as six pairs such as 00:1A:2B:3C:4D:5E. The first 24 bits are the OUI, which identifies the manufacturer. The last 24 bits identify the interface. IP addresses are assigned by a plan. MAC addresses are burned in or generated by the device.",
      "MAC 位址有 48 個位元，寫成六組，例如 00:1A:2B:3C:4D:5E。首 24 位元是 OUI，用來識別製造商。後 24 位元識別介面。IP 位址按計劃分配。MAC 位址是燒錄或由設備產生的。"),
    step("Unicast, broadcast, multicast", "單播、廣播、多播",
      "A unicast MAC names one interface. The broadcast MAC is FF:FF:FF:FF:FF:FF, and a switch floods it. A multicast MAC names a group. IPv4 multicast and IPv6 multicast each have a way to form a matching MAC. The exam first wants you to know that broadcast reaches everyone on the LAN.",
      "單播 MAC 指向一個介面。廣播 MAC 是 FF:FF:FF:FF:FF:FF，交換器會把它泛洪。多播 MAC 指向一組。IPv4 多播和 IPv6 多播各有方法組成對應的 MAC。考試首先要你知道，廣播會到達區域網上的每一個。")
  ];

  T.m07s03 = [
    step("Learn, then decide", "先學習，再決定",
      "When a frame arrives, the switch records the source MAC against the ingress port and refreshes the timer. It then looks up the destination. A known unicast goes out only that port. An unknown unicast is flooded out every port except the one it came in on. The switch does not learn the destination until a frame arrives with that MAC as the source.",
      "訊框到達時，交換器把來源 MAC 記在進來的連接埠上，並刷新計時。然後它查找目的。已知單播只從那個連接埠出去。未知單播向除了進來的連接埠以外的所有連接埠泛洪。直到有一個以來源為該 MAC 的訊框進來，交換器才會學習目的地。"),
    step("A two-PC story", "兩部電腦的故事",
      "PC-A on port 1 sends to PC-B, and the switch already knows PC-A but not PC-B. It refreshes port 1 and floods the frame. PC-B replies. Now the switch learns PC-B's port, and the next frame can be filtered to that port only. Broadcasts are always flooded. Entries age out if the device stays silent.",
      "連接埠 1 上的 PC-A 發給 PC-B，交換器已經知道 PC-A，但不知道 PC-B。它刷新連接埠 1，並泛洪訊框。PC-B 回覆。現在交換器學到 PC-B 的連接埠，下一個訊框就可以只過濾到那個埠。廣播永遠泛洪。設備一直沉默，記錄就會老化消失。")
  ];

  T.m07s04 = [
    step("Two ways to forward", "兩種轉發方式",
      "Store-and-forward receives the whole frame and checks the FCS before sending, so a damaged frame is not spread. Cut-through starts forwarding after the destination address, which is faster and cannot check the FCS first. Fragment-free waits for the first 64 bytes so most collision fragments are filtered.",
      "儲存轉發先收完整個訊框並檢查 FCS，然後才發送，所以損壞的訊框不會被擴散。快速轉發在目的位址到了之後就開始轉發，較快，但不能先檢查 FCS。Fragment-free 會等首 64 位元組，從而過濾大部分碰撞碎片。"),
    step("Speed and duplex", "速度和雙工",
      "A port has a speed and a duplex. Full duplex sends and receives at the same time. Half duplex cannot. A duplex mismatch can leave the link light on while CRC errors and late collisions destroy performance. Auto-MDIX fixes the cable pinout. It does not fix a duplex mismatch.",
      "一個連接埠有速度和雙工。全雙工可以同時發送和接收。半雙工不可以。雙工不匹配時連線燈可以仍然亮著，但 CRC 錯誤和晚期碰撞會毀掉性能。Auto-MDIX 修正的是線序。它不會修正雙工不匹配。")
  ];

  T.m08s01 = [
    step("End to end", "端到端",
      "The network layer gives each host an address that still makes sense after many hops, and it chooses a path. IP is connectionless and best effort. It does not retransmit and it does not set up a session. TCP, above it, adds those services when they are needed.",
      "網絡層給每部主機一個經過很多跳仍然有意義的位址，並選擇路徑。IP 是無連接、盡力而為的。它不重傳，也不建立會話。上面的 TCP 在需要時才加上這些服務。"),
    step("Four jobs to remember", "要記住的四項工作",
      "Addressing names the source and destination networks. Encapsulation puts the segment into a packet. Routing chooses the next hop. De-encapsulation at the end hands the segment upward. A router does the middle two on every packet.",
      "定址標出來源和目的網絡。封裝把數據段放進封包。路由選擇下一跳。最後的解封裝把數據段向上交出。路由器對每一個封包做中間那兩項。")
  ];

  T.m08s02 = [
    step("The fields that change the story", "會改變故事的欄位",
      "An IPv4 header includes the source and destination addresses, the TTL, and a protocol number. TTL starts at a value such as 64 and each router subtracts one. At zero the packet is dropped, so a loop cannot last forever. Protocol 6 means TCP, 17 means UDP, and 1 means ICMP.",
      "IPv4 標頭包括來源和目的位址、TTL 和協定號碼。TTL 從例如 64 開始，每部路由器減一。到了 0，封包被丟棄，迴圈就不能永遠持續。協定 6 是 TCP，17 是 UDP，1 是 ICMP。"),
    step("Why the header exists", "標頭為什麼存在",
      "The header is what the router reads. The data behind it is for the destination host. Fragmentation fields exist because a packet may be too big for the next link. You do not calculate them in this course. You do need TTL, the addresses, and the protocol number.",
      "路由器讀的是標頭。後面的數據是給目的主機的。分段欄位存在，是因為封包可能對下一條鏈路來說太大。這門課不用你計算它們。你需要的是 TTL、位址和協定號碼。")
  ];

  T.m08s03 = [
    step("A simpler header", "一個更簡單的標頭",
      "The IPv6 header is a fixed 40 bytes. It has source and destination addresses, a hop limit instead of TTL, and a next-header field instead of the IPv4 protocol number. There is no checksum in the IPv6 header. Routers do less work per packet.",
      "IPv6 標頭固定是 40 位元組。它有來源和目的位址，用 hop limit 代替 TTL，用 next header 代替 IPv4 的協定號碼。IPv6 標頭沒有校驗和。路由器對每個封包做的工作更少。"),
    step("Extension headers", "擴展標頭",
      "Extra jobs are placed in extension headers, pointed to by next header, instead of making every packet carry every option. The addresses are 128 bits. The forwarding idea is the same as IPv4: read the destination, find the longest match, send it on.",
      "額外的工作放在擴展標頭裡，由 next header 指出，而不是讓每個封包都帶上每一個選項。位址有 128 位元。轉發的概念和 IPv4 相同：讀目的地、找最長匹配、送出去。")
  ];

  T.m08s04 = [
    step("The host makes the first decision", "主機做第一個決定",
      "The host compares the destination IP with its own address and mask. Same subnet: the next device is the destination itself, so the frame uses that MAC. Different subnet: the next device is the default gateway, so the frame uses the gateway's MAC. The packet's destination IP does not become the gateway.",
      "主機用自己的位址和遮罩比較目的 IP。同一子網絡：下一部設備就是目的地本身，訊框使用它的 MAC。不同子網絡：下一部設備是預設閘道，訊框使用閘道的 MAC。封包的目的 IP 不會變成閘道。"),
    step("A wrong gateway", "錯誤的閘道",
      "If the gateway address is outside the host's subnet, the host cannot place it in a frame. Local pings still work because they never need the gateway. Remote pings fail. That single test separates a switch problem from a gateway problem.",
      "如果閘道位址在主機的子網絡之外，主機就無法把它放進訊框。本地 ping 仍然成功，因為它們不需要閘道。遠端 ping 失敗。這一個測試就把交換器問題和閘道問題分開。")
  ];

  T.m08s05 = [
    step("How to read show ip route", "怎樣讀 show ip route",
      "A connected route, code C, appears when an interface is up and has an address. A local route, code L, is the host route for the router's own interface address. A static route, code S, was typed by an administrator. The default route is 0.0.0.0/0.",
      "介面啟動並有位址時，會出現直連路由，代碼 C。本地路由代碼 L 是路由器自己介面位址的主機路由。靜態路由代碼 S 由管理員輸入。預設路由是 0.0.0.0/0。"),
    step("Longest match", "最長匹配",
      "If 192.168.10.25 matches both a connected /24 and a default route, the /24 wins because it is more specific. The default route is only for what remains. If nothing matches, the router drops the packet. A home router avoids that by pointing a default route at the ISP.",
      "如果 192.168.10.25 同時匹配一條直連 /24 和一條預設路由，/24 勝出，因為它更具體。預設路由只處理剩下的。如果沒有任何匹配，路由器就丟棄封包。家居路由器靠一條指向供應商的預設路由來避免這種情況。")
  ];

  T.m09s01 = [
    step("Keep the two questions separate", "把兩個問題分開",
      "IP answers where the packet is going in the end. MAC answers who receives the frame on this link. Both are needed at the same time. A remote packet keeps the server's IP and is framed to the gateway's MAC. At the next router, the IP stays and a new frame is built.",
      "IP 回答封包最終要去哪裡。MAC 回答這一條鏈路上誰接收訊框。兩者同時需要。一個遠端封包保持伺服器的 IP，訊框則發往閘道的 MAC。到了下一部路由器，IP 保持不變，並建立一個新訊框。"),
    step("Why ARP exists", "為什麼需要 ARP",
      "The host knows the next-hop IP from its own routing decision, but Ethernet will not send a frame without a MAC. Something on the link must answer the question: which MAC belongs to this IP? IPv4 uses ARP. IPv6 uses Neighbor Discovery.",
      "主機從自己的路由決定知道下一跳 IP，但乙太網沒有 MAC 就不會發送訊框。鏈路上必須有東西回答：這個 IP 屬於哪個 MAC？IPv4 使用 ARP。IPv6 使用鄰居發現。")
  ];

  T.m09s02 = [
    step("The request and the reply", "請求和回覆",
      "An ARP request is a broadcast: who has 192.168.50.1? Every device on the LAN hears it. The owner replies with a unicast containing its MAC. The sender stores that pair in the ARP cache so it does not ask every time. arp -a on a PC shows the cache.",
      "ARP 請求是一個廣播：誰有 192.168.50.1？區域網上的每部設備都聽得見。擁有者用單播回覆，裡面有它的 MAC。發送端把這對位址放進 ARP 快取，就不用每次都問。電腦上的 arp -a 顯示這個快取。"),
    step("What ARP is not", "ARP 不是什麼",
      "ARP does not leave the local link. A router does not forward the broadcast. ARP does not change the destination IP of the user's packet. It only fills in the frame. If the cache has a wrong MAC, the frame goes to the wrong device until the entry ages out.",
      "ARP 不會離開本地鏈路。路由器不會轉發這個廣播。ARP 不會更改用戶封包的目的 IP。它只填上訊框。如果快取裡的 MAC 是錯的，訊框會去錯設備，直到記錄老化。")
  ];

  T.m09s03 = [
    step("The IPv6 replacement", "IPv6 的替代",
      "IPv6 does not use ARP. Neighbor Solicitation asks who owns an address. Neighbor Advertisement answers. These messages use multicast, not the Ethernet broadcast. Router Solicitation asks if any router is present. Router Advertisement tells hosts the prefix, the default router, and the flags used for address configuration.",
      "IPv6 不使用 ARP。鄰居請求詢問誰擁有一個位址。鄰居通告作出回答。這些訊息使用多播，不是乙太網廣播。路由器請求詢問有沒有路由器。路由器通告告訴主機前綴、預設路由器，以及用來設定位址的旗標。"),
    step("Addresses you will see", "你會見到的位址",
      "All routers on the link are ff02::2. All nodes are ff02::1. A host uses these groups to find a router and to check that its new address is not already in use. That check is Duplicate Address Detection.",
      "鏈路上的所有路由器是 ff02::2。所有節點是 ff02::1。主機用這些群組尋找路由器，並檢查自己的新位址有沒有被佔用。這個檢查叫重複位址偵測。")
  ];
})();

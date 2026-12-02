window.CCNA_EXAMS = [
  {
    id: "cp1",
    after: "m03",
    minutes: 25,
    title: { en: "Checkpoint 1 · Connectivity and Communications", zh: "階段測驗 1 · 連接與通訊" },
    intro: { en: "Modules 1 to 3. Answer every question, then submit. The timer starts when you begin.", zh: "課題 1 至 3。答完全部題目再交卷。計時在你開始後才計算。" },
    questions: [
      { id: "cp1q1", type: "mc", q: { en: "Which description matches the internet?", zh: "哪一項描述符合互聯網？" }, options: [
        { id: "a", en: "A worldwide collection of interconnected networks", zh: "全球互相連接的網絡的集合" },
        { id: "b", en: "One cafe's Wi-Fi and nothing beyond the shop door", zh: "只是一間咖啡店的 Wi-Fi，出了店門就沒有了" },
        { id: "c", en: "A single Ethernet cable between two PCs", zh: "兩部電腦之間的一條乙太網線" },
        { id: "d", en: "The MAC address table inside one switch", zh: "一部交換器裡面的 MAC 位址表" }
      ], answer: "a", why: { en: "A LAN is local. The internet is many networks joined together.", zh: "區域網是本地的。互聯網是很多網絡連接在一起。" } },
      { id: "cp1q2", type: "mc", q: { en: "A clinic adds a second WAN link so one failure does not stop the clinic. Which requirement is that?", zh: "一間診所加了第二條廣域網線路，讓一次故障不會令診所停擺。這是哪一項要求？" }, options: [
        { id: "a", en: "Fault tolerance", zh: "容錯" },
        { id: "b", en: "A longer banner message", zh: "更長的橫幅訊息" },
        { id: "c", en: "Hexadecimal place value", zh: "十六進位權值" },
        { id: "d", en: "The console port pinout", zh: "Console 埠的針腳" }
      ], answer: "a", why: { en: "A spare path is redundancy, and the result is fault tolerance. QoS is about priority, not a spare link.", zh: "備用路徑是冗餘，結果就是容錯。服務品質講的是優先次序，不是備用線路。" } },
      { id: "cp1q3", type: "mc", q: { en: "Which topology lets every PC keep working when one PC cable fails, but stops the LAN when the central device fails?", zh: "哪一種拓撲在一條電腦線故障時，其他電腦仍可工作，但中央設備故障時整個區域網會停？" }, options: [
        { id: "a", en: "Star", zh: "星型" },
        { id: "b", en: "A single bus with no switch", zh: "沒有交換器的單一匯流排" },
        { id: "c", en: "A ring where each break stops every station", zh: "任何一處斷開都會令所有站停下來的環型" },
        { id: "d", en: "Two PCs joined by one crossover cable only", zh: "只有兩部電腦用一條交叉線相連" }
      ], answer: "a", why: { en: "In a star, a host cable affects that host. The central switch is the shared point of failure.", zh: "星型裡，一條主機線只影響那部主機。中央交換器是共同的故障點。" } },
      { id: "cp1q4", type: "mc", q: { en: "You see the prompt Router(config)#. Which mode is this?", zh: "你看到提示符 Router(config)#。這是哪一種模式？" }, options: [
        { id: "a", en: "Global configuration", zh: "全域設定模式" },
        { id: "b", en: "User EXEC", zh: "用戶 EXEC" },
        { id: "c", en: "ROM monitor only", zh: "只是 ROM monitor" },
        { id: "d", en: "A host command prompt such as C:\\>", zh: "像 C:\\> 的主機命令提示" }
      ], answer: "a", why: { en: "(config)# is global configuration. User EXEC ends with > and has no configuration changes.", zh: "(config)# 是全域設定。用戶 EXEC 以 > 結尾，不能更改設定。" } },
      { id: "cp1q5", type: "mc", q: { en: "Where is the running configuration stored?", zh: "執行中設定存放在哪裡？" }, options: [
        { id: "a", en: "RAM", zh: "RAM" },
        { id: "b", en: "A paper label on the fiber port", zh: "光纖埠上的紙標籤" },
        { id: "c", en: "The destination MAC of every frame", zh: "每個訊框的目的 MAC" },
        { id: "d", en: "TCP port 80", zh: "TCP 連接埠 80" }
      ], answer: "a", why: { en: "running-config is in RAM and is lost on reload unless you copy it to startup-config in NVRAM.", zh: "running-config 在 RAM，重新載入後會失去，除非把它複製到 NVRAM 的 startup-config。" } },
      { id: "cp1q6", type: "mc", q: { en: "Which organization publishes the Ethernet 802.3 standard?", zh: "哪一個組織發布乙太網 802.3 標準？" }, options: [
        { id: "a", en: "IEEE", zh: "IEEE" },
        { id: "b", en: "A single home router vendor acting alone", zh: "單獨一家家居路由器廠商" },
        { id: "c", en: "NVRAM", zh: "NVRAM" },
        { id: "d", en: "The ping command", zh: "ping 指令" }
      ], answer: "a", why: { en: "IEEE 802.3 is Ethernet and IEEE 802.11 is Wi-Fi. The IETF publishes internet RFCs. ISO is linked with OSI.", zh: "IEEE 802.3 是乙太網，IEEE 802.11 是 Wi-Fi。IETF 發布互聯網 RFC。ISO 和 OSI 相關。" } },
      { id: "cp1q7", type: "mc", q: { en: "At which OSI layer does IP work, and what is the PDU name?", zh: "IP 在 OSI 哪一層工作，該層的 PDU 叫什麼？" }, options: [
        { id: "a", en: "Network layer, packet", zh: "網絡層，封包" },
        { id: "b", en: "Physical layer, frame", zh: "實體層，訊框" },
        { id: "c", en: "Application layer, bits", zh: "應用層，位元" },
        { id: "d", en: "Data link layer, segment", zh: "數據鏈路層，數據段" }
      ], answer: "a", why: { en: "IP addresses and routes packets at Layer 3. A frame is Layer 2. A TCP segment is Layer 4.", zh: "IP 在第 3 層定址和路由封包。訊框是第 2 層。TCP 數據段是第 4 層。" } },
      { id: "cp1q8", type: "mc", q: { en: "A sending host adds a TCP header, then an IP header, then an Ethernet header. What is this process called?", zh: "發送主機先加 TCP 標頭，再加 IP 標頭，再加乙太網標頭。這個過程叫什麼？" }, options: [
        { id: "a", en: "Encapsulation", zh: "封裝" },
        { id: "b", en: "Subnetting a /16 into one /8", zh: "把一個 /16 劃成一個 /8" },
        { id: "c", en: "Looking into a live fiber port", zh: "望進正在工作的光纖埠" },
        { id: "d", en: "Copying NVRAM into the MAC table", zh: "把 NVRAM 複製進 MAC 表" }
      ], answer: "a", why: { en: "Each lower layer wraps the PDU from above. The receiver removes headers in the reverse order, which is de-encapsulation.", zh: "每一個較低層把上面的 PDU 包起來。接收端以相反次序移除標頭，那就是解封裝。" } },
      { id: "cp1q9", type: "short", q: { en: "Which command copies the running configuration to the startup configuration?", zh: "哪一條指令把執行中設定複製到開機設定？" }, model: { en: "copy running-config startup-config", zh: "copy running-config startup-config" }, keywords: [["copy running-config startup-config", "copy run start", "write memory"]], why: { en: "Without this copy, a reload returns the device to the previous startup configuration.", zh: "沒有這次複製，重新載入後設備會回到之前的開機設定。" } },
      { id: "cp1q10", type: "long", q: { en: "A student can ping another PC on the same switch, then opens a web page on the internet. Name the PDU at the transport, network, and data-link layers, and say which address changes when the packet crosses a router.", zh: "一位學生可以 ping 同一部交換器上的另一部電腦，然後打開互聯網上的網頁。說出傳輸層、網絡層和數據鏈路層的 PDU 名稱，並說明封包經過路由器時，哪一種位址會改變。" }, model: { en: "Transport uses a segment for TCP. Network uses a packet. Data link uses a frame. The destination IP stays the same across hops when there is no NAT. The frame's destination MAC is rewritten to the next hop at each router.", zh: "傳輸層的 TCP 使用數據段。網絡層使用封包。數據鏈路層使用訊框。沒有 NAT 時，目的 IP 在每一跳保持不變。每一部路由器都會把訊框的目的 MAC 改寫成下一跳。" }, points: [
        { en: "Names segment, packet, and frame.", zh: "說出數據段、封包和訊框。" },
        { en: "Says the destination IP stays the same across the routed hop.", zh: "說明經過路由的一跳時，目的 IP 保持不變。" },
        { en: "Says the frame destination MAC changes at the router.", zh: "說明訊框的目的 MAC 在路由器上會改變。" }
      ], why: { en: "IP is end to end. MAC is hop by hop. That split is the heart of Modules 3, 8, and 9.", zh: "IP 是端到端。MAC 是逐跳。這個分別是課題 3、8 和 9 的核心。" } }
    ]
  },
  {
    id: "cp2",
    after: "m07",
    minutes: 25,
    title: { en: "Checkpoint 2 · Ethernet Concepts", zh: "階段測驗 2 · 乙太網絡概念" },
    intro: { en: "Modules 4 to 7: media, numbers, frames, and switching.", zh: "課題 4 至 7：媒介、數制、訊框和交換。" },
    questions: [
      { id: "cp2q1", type: "mc", q: { en: "Which pinout is white-orange, orange, white-green, blue, white-blue, green, white-brown, brown?", zh: "白橙、橙、白綠、藍、白藍、綠、白棕、棕是哪一種線序？" }, options: [
        { id: "a", en: "T568B", zh: "T568B" },
        { id: "b", en: "An IPv6 documentation prefix", zh: "一個 IPv6 文件前綴" },
        { id: "c", en: "A TCP three-way handshake", zh: "TCP 三向交握" },
        { id: "d", en: "The OSI application layer", zh: "OSI 應用層" }
      ], answer: "a", why: { en: "That order is T568B. Both ends the same makes a straight-through cable.", zh: "這個次序是 T568B。兩端相同就是直通線。" } },
      { id: "cp2q2", type: "mc", q: { en: "A PC connects to a switch and a switch connects to a router. Auto-MDIX is off. Which cable type is appropriate for both links?", zh: "一部電腦連接交換器，交換器再連接路由器。Auto-MDIX 已關閉。兩條線路都適合用哪一種線？" }, options: [
        { id: "a", en: "Straight-through, because the devices are unlike", zh: "直通線，因為設備類型不同" },
        { id: "b", en: "A fiber patch cord on an RJ-45 socket", zh: "把光纖跳線插進 RJ-45 插座" },
        { id: "c", en: "A console cable used as the only user-data path", zh: "用 Console 線作為唯一的用戶數據路徑" },
        { id: "d", en: "No cable, because unlike devices use radio only", zh: "不用線，因為不同設備只能用無線電" }
      ], answer: "a", why: { en: "Unlike devices use straight-through when Auto-MDIX is not helping. Like devices use a crossover.", zh: "Auto-MDIX 沒有幫忙時，不同設備用直通線。相同設備用交叉線。" } },
      { id: "cp2q3", type: "mc", q: { en: "What is the safe way to check a live fiber link?", zh: "檢查正在工作的光纖連線，安全的做法是什麼？" }, options: [
        { id: "a", en: "Use the link light or a proper optical meter, and do not look into the port", zh: "看連線燈或使用正規光功率計，不要望進埠口" },
        { id: "b", en: "Look directly into the connector to see the color of the light", zh: "直接望進接頭，看光的顏色" },
        { id: "c", en: "Convert the light to a MAC address with ping", zh: "用 ping 把光轉換成 MAC 位址" },
        { id: "d", en: "Replace the fiber with a crossover copper cable while looking into it", zh: "一邊望進光纖，一邊把它換成銅交叉線" }
      ], answer: "a", why: { en: "Laser or LED light can injure an eye even when the beam looks dim.", zh: "激光或 LED 光即使看起來暗，也可以傷害眼睛。" } },
      { id: "cp2q4", type: "mc", q: { en: "What is the 8-bit binary form of decimal 172?", zh: "十進位 172 的 8 位二進位是什麼？" }, options: [
        { id: "a", en: "10101100", zh: "10101100" },
        { id: "b", en: "10101010", zh: "10101010" },
        { id: "c", en: "11000000", zh: "11000000" },
        { id: "d", en: "11111111", zh: "11111111" }
      ], answer: "a", why: { en: "128 + 32 + 8 + 4 = 172, so bits 10101100. 192 is 11000000. 170 is 10101010.", zh: "128 + 32 + 8 + 4 = 172，所以是 10101100。192 是 11000000。170 是 10101010。" } },
      { id: "cp2q5", type: "mc", q: { en: "Which field lets the receiver detect a damaged Ethernet frame?", zh: "哪一個欄位讓接收端發現損壞的乙太網訊框？" }, options: [
        { id: "a", en: "FCS", zh: "FCS" },
        { id: "b", en: "The default gateway", zh: "預設閘道" },
        { id: "c", en: "TCP port 443", zh: "TCP 連接埠 443" },
        { id: "d", en: "NVRAM", zh: "NVRAM" }
      ], answer: "a", why: { en: "The frame check sequence is the trailer used for error detection. A bad FCS means the frame is discarded.", zh: "訊框檢查序列是用來偵錯的標尾。FCS 錯誤的訊框會被丟棄。" } },
      { id: "cp2q6", type: "mc", q: { en: "A switch receives a frame from PC-A on port 1. PC-B's MAC is not in the table. What does the switch do?", zh: "交換器在連接埠 1 收到來自 PC-A 的訊框。PC-B 的 MAC 不在表中。交換器會怎樣做？" }, options: [
        { id: "a", en: "Learn or refresh PC-A on port 1, then flood the unknown unicast out the other ports", zh: "在連接埠 1 學習或刷新 PC-A，然後把未知單播向其他連接埠泛洪" },
        { id: "b", en: "Drop the frame because the destination is missing", zh: "因為缺少目的地而丟棄訊框" },
        { id: "c", en: "Change the destination IP to the switch SVI", zh: "把目的 IP 改成交換器的 SVI" },
        { id: "d", en: "Send it back out port 1 only", zh: "只從連接埠 1 送回去" }
      ], answer: "a", why: { en: "The source MAC is learned. An unknown unicast is flooded everywhere except the ingress port.", zh: "來源 MAC 會被學習。未知單播會向除了進來的連接埠以外的所有連接埠泛洪。" } },
      { id: "cp2q7", type: "mc", q: { en: "Which forwarding method receives the whole frame and checks the FCS before sending it?", zh: "哪一種轉發方式會先收完整個訊框並檢查 FCS，然後才送出？" }, options: [
        { id: "a", en: "Store-and-forward", zh: "儲存轉發" },
        { id: "b", en: "Cut-through, which starts forwarding before the FCS arrives", zh: "快速轉發，它在 FCS 到達前就開始轉發" },
        { id: "c", en: "DHCP Discover", zh: "DHCP Discover" },
        { id: "d", en: "SLAAC", zh: "SLAAC" }
      ], answer: "a", why: { en: "Store-and-forward buffers the frame and can drop a bad FCS. Cut-through is faster and cannot check the FCS first.", zh: "儲存轉發會暫存訊框，並可以丟棄錯誤的 FCS。快速轉發較快，不能先檢查 FCS。" } },
      { id: "cp2q8", type: "mc", q: { en: "Which statement about a MAC address is correct?", zh: "關於 MAC 位址，哪一句是正確的？" }, options: [
        { id: "a", en: "It is 48 bits, and the first 24 bits are the OUI", zh: "它有 48 位元，首 24 位元是 OUI" },
        { id: "b", en: "It is 32 bits and is assigned by DHCP only", zh: "它有 32 位元，而且只能由 DHCP 分配" },
        { id: "c", en: "It changes to 0.0.0.0/0 when the packet is routed", zh: "封包被路由時，它會變成 0.0.0.0/0" },
        { id: "d", en: "It is the same value as the IPv6 loopback", zh: "它和 IPv6 迴環位址的值相同" }
      ], answer: "a", why: { en: "A MAC address is 48 bits. The OUI identifies the manufacturer. IP addresses are a separate layer.", zh: "MAC 位址有 48 位元。OUI 識別製造商。IP 位址屬於另一層。" } },
      { id: "cp2q9", type: "short", q: { en: "Write decimal 192 as two hexadecimal digits.", zh: "把十進位 192 寫成兩位十六進位。" }, model: { en: "C0", zh: "C0" }, keywords: [["c0"]], why: { en: "192 is 11000000, which is hex C0. 168 is A8, so 192.168 starts with C0A8.", zh: "192 是 11000000，即十六進位 C0。168 是 A8，所以 192.168 以 C0A8 開頭。" } },
      { id: "cp2q10", type: "long", q: { en: "Half-duplex Ethernet and Wi-Fi both share a medium. Name the access method used by each, and say what a duplex mismatch can look like on a switch port that still has a link light.", zh: "半雙工乙太網和 Wi-Fi 都會共享媒介。分別說出它們的存取方法，並說明在連線燈仍然亮著時，雙工不匹配看起來會是怎樣。" }, model: { en: "Half-duplex Ethernet uses CSMA/CD. Wi-Fi uses CSMA/CA. A duplex mismatch can leave the link up while causing CRC errors, late collisions, and poor throughput.", zh: "半雙工乙太網使用 CSMA/CD。Wi-Fi 使用 CSMA/CA。雙工不匹配時連線可以仍然是起來的，但會出現 CRC 錯誤、晚期碰撞和很差的吞吐量。" }, points: [
        { en: "Names CSMA/CD for half-duplex Ethernet.", zh: "說出半雙工乙太網使用 CSMA/CD。" },
        { en: "Names CSMA/CA for Wi-Fi.", zh: "說出 Wi-Fi 使用 CSMA/CA。" },
        { en: "Describes errors or poor speed while the link stays up.", zh: "描述連線仍然起來，但有錯誤或速度很差。" }
      ], why: { en: "Full-duplex switched Ethernet does not need CSMA/CD. A lit port only proves the physical link, not a healthy duplex.", zh: "全雙工交換乙太網不需要 CSMA/CD。亮著的連接埠只證明實體連線，不證明雙工正常。" } }
    ]
  },
  {
    id: "cp3",
    after: "m10",
    minutes: 25,
    title: { en: "Checkpoint 3 · Communicating Between Networks", zh: "階段測驗 3 · 網絡之間的通訊" },
    intro: { en: "Modules 8 to 10: packets, ARP, and the first router configuration.", zh: "課題 8 至 10：封包、ARP，以及第一次路由器設定。" },
    questions: [
      { id: "cp3q1", type: "mc", q: { en: "A host sends a packet to a remote web server. What happens to the addresses?", zh: "一部主機向遠端網頁伺服器發送封包。位址會發生什麼事？" }, options: [
        { id: "a", en: "The packet keeps the server's IP, and the frame uses the default gateway's MAC", zh: "封包保持伺服器的 IP，訊框使用預設閘道的 MAC" },
        { id: "b", en: "The packet destination IP is replaced by the gateway IP", zh: "封包的目的 IP 被換成閘道 IP" },
        { id: "c", en: "The frame destination MAC stays the server's MAC on every hop", zh: "每一跳的訊框目的 MAC 都保持為伺服器的 MAC" },
        { id: "d", en: "Both IP and MAC are removed before the first router", zh: "在第一部路由器之前，IP 和 MAC 都會被移除" }
      ], answer: "a", why: { en: "The host ARPs for the gateway because the destination is remote. Routers later rewrite the frame, not the original destination IP.", zh: "因為目的地是遠端，主機會向閘道做 ARP。路由器其後改寫的是訊框，不是原來的目的 IP。" } },
      { id: "cp3q2", type: "mc", q: { en: "Which route does a router prefer when 192.168.10.25 matches a connected /24 and also a default route?", zh: "192.168.10.25 同時匹配一條直連 /24 和一條預設路由時，路由器會選擇哪一條？" }, options: [
        { id: "a", en: "The connected /24, because it is the longest match", zh: "直連 /24，因為它是最長匹配" },
        { id: "b", en: "Always the default route", zh: "永遠選擇預設路由" },
        { id: "c", en: "The route with the highest MAC address", zh: "MAC 位址最大的路由" },
        { id: "d", en: "Neither; the packet is flooded as an unknown unicast", zh: "兩條都不用；封包會當作未知單播來泛洪" }
      ], answer: "a", why: { en: "Longest prefix match wins. 0.0.0.0/0 is only used when no more specific route matches.", zh: "最長前綴匹配勝出。只有沒有更具體的路由時，才使用 0.0.0.0/0。" } },
      { id: "cp3q3", type: "mc", q: { en: "What is true of an ARP request on Ethernet?", zh: "關於乙太網上的 ARP 請求，哪一句是對的？" }, options: [
        { id: "a", en: "It is a broadcast that asks which MAC owns a known IPv4 address", zh: "它是一個廣播，詢問哪個 MAC 擁有一個已知的 IPv4 位址" },
        { id: "b", en: "It is an IPv6 multicast to ff02::2", zh: "它是發往 ff02::2 的 IPv6 多播" },
        { id: "c", en: "It changes the destination IP of the user's packet", zh: "它會更改用戶封包的目的 IP" },
        { id: "d", en: "It is stored in NVRAM as the startup configuration", zh: "它會當作開機設定存放在 NVRAM" }
      ], answer: "a", why: { en: "ARP resolves IPv4 to MAC on the local link. IPv6 uses Neighbor Discovery instead of ARP.", zh: "ARP 在本地鏈路上把 IPv4 解析成 MAC。IPv6 使用鄰居發現，而不是 ARP。" } },
      { id: "cp3q4", type: "mc", q: { en: "A new router interface has an IP address but show ip interface brief says administratively down. What is missing?", zh: "一個新的路由器介面已有 IP 位址，但 show ip interface brief 顯示 administratively down。缺少了什麼？" }, options: [
        { id: "a", en: "no shutdown", zh: "no shutdown" },
        { id: "b", en: "A MAC address typed by the administrator", zh: "由管理員輸入的 MAC 位址" },
        { id: "c", en: "T568A on a serial clock", zh: "在串列時脈上使用 T568A" },
        { id: "d", en: "An IPv6 loopback of ::1 on every LAN", zh: "在每個區域網使用 IPv6 迴環 ::1" }
      ], answer: "a", why: { en: "Router interfaces are shutdown by default. An IP address alone does not open them.", zh: "路由器介面預設是 shutdown。只有 IP 位址不會把它們打開。" } },
      { id: "cp3q5", type: "mc", q: { en: "Why does a Layer 2 switch need ip default-gateway?", zh: "第二層交換器為什麼需要 ip default-gateway？" }, options: [
        { id: "a", en: "So the switch itself can reach a remote manager", zh: "讓交換器自己可以到達遠端的管理員" },
        { id: "b", en: "So every PC automatically receives that gateway", zh: "讓每部電腦自動收到這個閘道" },
        { id: "c", en: "So the switch rewrites destination IP addresses", zh: "讓交換器改寫目的 IP 位址" },
        { id: "d", en: "So FCS checking can be disabled", zh: "讓 FCS 檢查可以被關閉" }
      ], answer: "a", why: { en: "The command is for the switch's own management traffic. PCs still need their own gateway setting.", zh: "這條指令用於交換器自己的管理流量。電腦仍然需要自己的閘道設定。" } },
      { id: "cp3q6", type: "mc", q: { en: "Which set of addresses can a staff PC use on network 192.168.50.0/27 if the router is .1?", zh: "如果路由器是 .1，員工電腦在網絡 192.168.50.0/27 上可以使用哪一組位址？" }, options: [
        { id: "a", en: "192.168.50.10, mask 255.255.255.224, gateway 192.168.50.1", zh: "192.168.50.10，遮罩 255.255.255.224，閘道 192.168.50.1" },
        { id: "b", en: "192.168.50.10, mask 255.255.255.224, gateway 192.168.50.33", zh: "192.168.50.10，遮罩 255.255.255.224，閘道 192.168.50.33" },
        { id: "c", en: "192.168.50.31, mask 255.255.255.224, gateway 192.168.50.1", zh: "192.168.50.31，遮罩 255.255.255.224，閘道 192.168.50.1" },
        { id: "d", en: "192.168.50.0, mask 255.255.255.0, gateway 192.168.50.255", zh: "192.168.50.0，遮罩 255.255.255.0，閘道 192.168.50.255" }
      ], answer: "a", why: { en: ".10 is a usable host. .0 is the network, .31 is the broadcast, and .33 is on the guest subnet.", zh: ".10 是可用主機。.0 是網絡，.31 是廣播，.33 在訪客子網絡。" } },
      { id: "cp3q7", type: "mc", q: { en: "Which code in show ip route marks a network configured on an up interface?", zh: "show ip route 裡，哪一個代碼代表一個已在啟動介面上設定的網絡？" }, options: [
        { id: "a", en: "C", zh: "C" },
        { id: "b", en: "The letter in the banner motd", zh: "banner motd 裡的字母" },
        { id: "c", en: "FCS", zh: "FCS" },
        { id: "d", en: "OUI", zh: "OUI" }
      ], answer: "a", why: { en: "C is connected. L is the router's own interface address. S is static. The default route is 0.0.0.0/0.", zh: "C 是直連。L 是路由器自己的介面位址。S 是靜態。預設路由是 0.0.0.0/0。" } },
      { id: "cp3q8", type: "mc", q: { en: "Which IPv6 process replaces ARP for address resolution on the link?", zh: "哪一個 IPv6 過程在鏈路上取代 ARP 來做位址解析？" }, options: [
        { id: "a", en: "Neighbor Discovery", zh: "鄰居發現" },
        { id: "b", en: "T568B", zh: "T568B" },
        { id: "c", en: "Store-and-forward", zh: "儲存轉發" },
        { id: "d", en: "A limited IPv4 broadcast to 255.255.255.255", zh: "發往 255.255.255.255 的 IPv4 有限廣播" }
      ], answer: "a", why: { en: "Neighbor Solicitation and Neighbor Advertisement resolve IPv6 addresses. Router Advertisements tell hosts about the prefix.", zh: "鄰居請求和鄰居通告用來解析 IPv6 位址。路由器通告告訴主機前綴。" } },
      { id: "cp3q9", type: "short", q: { en: "What is the IPv4 destination and prefix of a default route?", zh: "IPv4 預設路由的目的網絡和前綴是什麼？" }, model: { en: "0.0.0.0/0", zh: "0.0.0.0/0" }, keywords: [["0.0.0.0/0", "0.0.0.0"]], why: { en: "It matches every destination and loses to any longer prefix.", zh: "它匹配每一個目的地，但任何更長的前綴都會勝過它。" } },
      { id: "cp3q10", type: "long", q: { en: "List the IOS items required before a router accepts SSH, and say why Telnet is a poor substitute on a shop network.", zh: "列出路由器接受 SSH 之前需要的 IOS 項目，並說明為什麼在店舖網絡用 Telnet 代替是不好的。" }, model: { en: "The router needs a hostname, an IP domain name, an RSA key, a local username, login local on the VTY lines, and transport input ssh. Telnet sends the password in clear text, so anyone on the path can read it.", zh: "路由器需要主機名稱、IP 網域名稱、RSA 金鑰、本地用戶名稱、VTY 線上的 login local，以及 transport input ssh。Telnet 以明文傳送密碼，路徑上的人可以讀到它。" }, points: [
        { en: "Includes a domain name and crypto key.", zh: "包含網域名稱和加密金鑰。" },
        { en: "Includes a username and VTY login.", zh: "包含用戶名稱和 VTY 登入。" },
        { en: "Restricts transport to SSH.", zh: "把傳輸限制為 SSH。" },
        { en: "Says Telnet is clear text.", zh: "說明 Telnet 是明文。" }
      ], why: { en: "SSH cannot start until the router has a key, and the key needs a hostname and domain name.", zh: "路由器有金鑰之後 SSH 才能開始，而金鑰需要主機名稱和網域名稱。" } }
    ]
  },
  {
    id: "cp4",
    after: "m13",
    minutes: 30,
    title: { en: "Checkpoint 4 · IP Addressing", zh: "階段測驗 4 · IP 定址" },
    intro: { en: "Modules 11 to 13. Several items need a subnet calculation. Show the working in short answers.", zh: "課題 11 至 13。有幾題需要計算子網絡。短答請寫出步驟。" },
    questions: [
      { id: "cp4q1", type: "mc", q: { en: "Which address is a private IPv4 host address?", zh: "哪一個是私有 IPv4 主機位址？" }, options: [
        { id: "a", en: "172.16.5.10", zh: "172.16.5.10" },
        { id: "b", en: "172.32.5.10", zh: "172.32.5.10" },
        { id: "c", en: "8.8.8.8", zh: "8.8.8.8" },
        { id: "d", en: "192.0.2.10 is not in 192.168.0.0/16", zh: "192.0.2.10 不在 192.168.0.0/16" }
      ], answer: "a", why: { en: "Private ranges are 10.0.0.0/8, 172.16.0.0/12 through 172.31.255.255, and 192.168.0.0/16. 172.32 is public.", zh: "私有範圍是 10.0.0.0/8、172.16.0.0/12 至 172.31.255.255，以及 192.168.0.0/16。172.32 是公共位址。" } },
      { id: "cp4q2", type: "mc", q: { en: "A PC shows 169.254.8.9 and 255.255.0.0. What happened?", zh: "一部電腦顯示 169.254.8.9 和 255.255.0.0。發生了什麼事？" }, options: [
        { id: "a", en: "DHCP failed, so the host used a link-local address", zh: "DHCP 失敗，所以主機使用了鏈路本地位址" },
        { id: "b", en: "The address is the public address of the ISP router", zh: "這個位址是互聯網供應商路由器的公共位址" },
        { id: "c", en: "This is the IPv6 documentation prefix", zh: "這是 IPv6 文件前綴" },
        { id: "d", en: "The host is the limited broadcast destination", zh: "這部主機是有限廣播的目的地" }
      ], answer: "a", why: { en: "169.254.0.0/16 is APIPA. It means the host did not get a lease. It is not a routable plan.", zh: "169.254.0.0/16 是 APIPA。它代表主機沒有取得租約。它不是一個可路由的計劃。" } },
      { id: "cp4q3", type: "mc", q: { en: "Host 192.168.10.77/26 belongs to which network, and what is the broadcast?", zh: "主機 192.168.10.77/26 屬於哪個網絡，廣播位址是什麼？" }, options: [
        { id: "a", en: "Network 192.168.10.64, broadcast 192.168.10.127", zh: "網絡 192.168.10.64，廣播 192.168.10.127" },
        { id: "b", en: "Network 192.168.10.77, broadcast 192.168.10.78", zh: "網絡 192.168.10.77，廣播 192.168.10.78" },
        { id: "c", en: "Network 192.168.10.0, broadcast 192.168.10.255", zh: "網絡 192.168.10.0，廣播 192.168.10.255" },
        { id: "d", en: "Network 192.168.10.128, broadcast 192.168.10.191", zh: "網絡 192.168.10.128，廣播 192.168.10.191" }
      ], answer: "a", why: { en: "/26 has a block of 64. 64 is the network at or below 77, and 127 is the next block minus 1.", zh: "/26 的區塊是 64。64 是不大於 77 的網絡，127 是下一個區塊減 1。" } },
      { id: "cp4q4", type: "mc", q: { en: "How many usable hosts does a classic /27 have?", zh: "傳統計法下，一個 /27 有多少個可用主機？" }, options: [
        { id: "a", en: "30", zh: "30" },
        { id: "b", en: "32", zh: "32" },
        { id: "c", en: "14", zh: "14" },
        { id: "d", en: "254", zh: "254" }
      ], answer: "a", why: { en: "A /27 has 5 host bits. 2^5 − 2 = 30. The other two addresses are the network and the broadcast.", zh: "/27 有 5 個主機位。2^5 − 2 = 30。另外兩個位址是網絡和廣播。" } },
      { id: "cp4q5", type: "mc", q: { en: "You need four LANs from 172.16.20.0/24, in order, for 50, 20, 10, and 2 hosts. Which block should be allocated first?", zh: "你要從 172.16.20.0/24 按次序劃出四個區域網，主機需求是 50、20、10 和 2。應先分配哪一塊？" }, options: [
        { id: "a", en: "The 50-host LAN, using a /26", zh: "50 部主機的區域網，使用 /26" },
        { id: "b", en: "The 2-host LAN, using a /30, so the large LAN can use the leftovers", zh: "2 部主機的區域網，使用 /30，讓大的區域網用剩下的碎片" },
        { id: "c", en: "Four equal /24 networks inside the original /24", zh: "在原來的 /24 裡面劃出四個相等的 /24" },
        { id: "d", en: "One /8 for the 2-host link", zh: "為 2 部主機的線路使用一個 /8" }
      ], answer: "a", why: { en: "VLSM allocates the largest requirement first. 50 hosts need a /26, which has 62 usable addresses.", zh: "VLSM 先分配最大的需求。50 部主機需要 /26，它有 62 個可用位址。" } },
      { id: "cp4q6", type: "mc", q: { en: "Which IPv6 address is a link-local address?", zh: "哪一個 IPv6 位址是鏈路本地位址？" }, options: [
        { id: "a", en: "fe80::1", zh: "fe80::1" },
        { id: "b", en: "2001:db8::1", zh: "2001:db8::1" },
        { id: "c", en: "192.168.1.1", zh: "192.168.1.1" },
        { id: "d", en: "255.255.255.255", zh: "255.255.255.255" }
      ], answer: "a", why: { en: "fe80::/10 is link-local. 2000::/3 is global unicast. 2001:db8::/32 is documentation space, not link-local.", zh: "fe80::/10 是鏈路本地。2000::/3 是全球單播。2001:db8::/32 是文件用空間，不是鏈路本地。" } },
      { id: "cp4q7", type: "mc", q: { en: "Which compressed form is valid for 2001:0db8:0000:0000:0000:0000:0000:0001?", zh: "2001:0db8:0000:0000:0000:0000:0000:0001 的哪一種壓縮是有效的？" }, options: [
        { id: "a", en: "2001:db8::1", zh: "2001:db8::1" },
        { id: "b", en: "2001::db8::1", zh: "2001::db8::1" },
        { id: "c", en: "2001:db8:::1", zh: "2001:db8:::1" },
        { id: "d", en: "::2001:db8:1::", zh: "::2001:db8:1::" }
      ], answer: "a", why: { en: "Leading zeros can be removed, and one run of zero groups can become ::. The double colon may appear only once.", zh: "可以去掉前導零，連續的零組可以變成 ::。雙冒號只可以出現一次。" } },
      { id: "cp4q8", type: "mc", q: { en: "Ping to 192.168.50.1 works. Ping to 8.8.8.8 says destination unreachable from the gateway. Traceroute stops at the gateway. What is the best first conclusion?", zh: "Ping 192.168.50.1 成功。Ping 8.8.8.8 時閘道回覆目的地不可達。Traceroute 停在閘道。最好的第一個結論是什麼？" }, options: [
        { id: "a", en: "The host reaches its gateway, and the router has no working route beyond it", zh: "主機可以到達閘道，而路由器沒有再向前的可用路由" },
        { id: "b", en: "The PC cable is unplugged", zh: "電腦的線被拔掉了" },
        { id: "c", en: "The MAC address is 32 bits", zh: "MAC 位址有 32 位元" },
        { id: "d", en: "DNS has already been proven guilty", zh: "已經證明是 DNS 的問題" }
      ], answer: "a", why: { en: "A numeric ping never uses DNS. Reaching the gateway and failing beyond it points at the route or the next interface.", zh: "數字 ping 不會使用 DNS。可以到達閘道但再向前就失敗，問題在路由或下一個介面。" } },
      { id: "cp4q9", type: "mc", q: { en: "SLAAC expects which prefix length on the LAN, and which message carries that prefix?", zh: "SLAAC 在區域網上期望哪一種前綴長度，哪個訊息會帶著該前綴？" }, options: [
        { id: "a", en: "/64, carried in a Router Advertisement", zh: "/64，由路由器通告帶著" },
        { id: "b", en: "/30, carried in an ARP request", zh: "/30，由 ARP 請求帶著" },
        { id: "c", en: "/8, carried in the FCS", zh: "/8，由 FCS 帶著" },
        { id: "d", en: "/128 on every host, with no router message", zh: "每部主機都是 /128，而且沒有路由器訊息" }
      ], answer: "a", why: { en: "SLAAC builds a 64-bit interface ID under the advertised /64. The Router Advertisement is the signal.", zh: "SLAAC 在通告的 /64 下面建立 64 位元的介面識別碼。信號是路由器通告。" } },
      { id: "cp4q10", type: "short", q: { en: "For 172.16.20.100/28, write the network address and the broadcast address.", zh: "對於 172.16.20.100/28，寫出網絡位址和廣播位址。" }, model: { en: "Network 172.16.20.96, broadcast 172.16.20.111.", zh: "網絡 172.16.20.96，廣播 172.16.20.111。" }, keywords: [["172.16.20.96"], ["172.16.20.111"]], why: { en: "/28 has a block of 16. 96 is the block containing 100, and 111 is the last address before 112.", zh: "/28 的區塊是 16。96 是包含 100 的區塊，111 是 112 之前的最後一個位址。" } },
      { id: "cp4q11", type: "short", q: { en: "Which ICMP types are IPv4 echo request and echo reply?", zh: "IPv4 echo request 和 echo reply 的 ICMP 類型是什麼？" }, model: { en: "Echo request is 8 and echo reply is 0.", zh: "Echo request 是 8，echo reply 是 0。" }, keywords: [["8"], ["0"]], why: { en: "Ping sends type 8 and expects type 0. IPv6 uses 128 and 129.", zh: "Ping 發送類型 8，並期望類型 0。IPv6 使用 128 和 129。" } },
      { id: "cp4q12", type: "long", q: { en: "A bookshop has 192.168.50.0/24. Staff needs 30 usable addresses and guest needs 14. Give each network, prefix, gateway, and broadcast if the router uses the first usable address and staff is allocated first.", zh: "一間書店有 192.168.50.0/24。員工需要 30 個可用位址，訪客需要 14 個。如果路由器使用第一個可用位址，而且先分配員工，請給出每個網絡、前綴、閘道和廣播。" }, model: { en: "Staff is 192.168.50.0/27, gateway 192.168.50.1, broadcast 192.168.50.31. Guest is 192.168.50.32/28, gateway 192.168.50.33, broadcast 192.168.50.47.", zh: "員工是 192.168.50.0/27，閘道 192.168.50.1，廣播 192.168.50.31。訪客是 192.168.50.32/28，閘道 192.168.50.33，廣播 192.168.50.47。" }, points: [
        { en: "Gives staff 192.168.50.0/27 with gateway .1 and broadcast .31.", zh: "給出員工 192.168.50.0/27，閘道 .1，廣播 .31。" },
        { en: "Gives guest 192.168.50.32/28 with gateway .33 and broadcast .47.", zh: "給出訪客 192.168.50.32/28，閘道 .33，廣播 .47。" },
        { en: "Allocates the larger staff block first so the networks do not overlap.", zh: "先分配較大的員工區塊，讓兩個網絡不會重疊。" }
      ], why: { en: "30 hosts need 5 host bits, a /27. 14 hosts need 4 host bits, a /28. Largest first keeps the plan aligned.", zh: "30 部主機需要 5 個主機位，即 /27。14 部主機需要 4 個主機位，即 /28。先分配較大的一塊，計劃才會對齊。" } }
    ]
  },
  {
    id: "cp5",
    after: "m15",
    minutes: 25,
    title: { en: "Checkpoint 5 · Network Application Communications", zh: "階段測驗 5 · 網絡應用通訊" },
    intro: { en: "Modules 14 and 15: TCP, UDP, ports, and everyday services.", zh: "課題 14 和 15：TCP、UDP、連接埠和日常服務。" },
    questions: [
      { id: "cp5q1", type: "mc", q: { en: "Which pair is the TCP three-way handshake?", zh: "哪一組是 TCP 三向交握？" }, options: [
        { id: "a", en: "SYN, SYN-ACK, ACK", zh: "SYN、SYN-ACK、ACK" },
        { id: "b", en: "Discover, Offer, Request, only", zh: "只有 Discover、Offer、Request" },
        { id: "c", en: "Preamble, FCS, OUI", zh: "前導碼、FCS、OUI" },
        { id: "d", en: "RA, NS, ARP", zh: "RA、NS、ARP" }
      ], answer: "a", why: { en: "The client synchronizes, the server answers and synchronizes, and the client acknowledges. UDP has no handshake.", zh: "客戶端同步，伺服器回答並同步，客戶端再確認。UDP 沒有交握。" } },
      { id: "cp5q2", type: "mc", q: { en: "Which protocol and port does a normal encrypted web page use?", zh: "一般的加密網頁使用哪一種協定和連接埠？" }, options: [
        { id: "a", en: "HTTPS, TCP 443", zh: "HTTPS，TCP 443" },
        { id: "b", en: "HTTP, UDP 443", zh: "HTTP，UDP 443" },
        { id: "c", en: "Telnet, TCP 23", zh: "Telnet，TCP 23" },
        { id: "d", en: "TFTP, TCP 69", zh: "TFTP，TCP 69" }
      ], answer: "a", why: { en: "HTTPS is HTTP inside TLS and uses TCP 443. Plain HTTP is TCP 80. TFTP is UDP 69.", zh: "HTTPS 是放在 TLS 裡的 HTTP，使用 TCP 443。明文 HTTP 是 TCP 80。TFTP 是 UDP 69。" } },
      { id: "cp5q3", type: "mc", q: { en: "A voice call needs low delay and can accept a lost sample. Which transport fits the classroom comparison?", zh: "語音通話需要低延遲，並且可以接受失去一個樣本。課堂比較裡，哪一種傳輸較適合？" }, options: [
        { id: "a", en: "UDP, because it does not wait to retransmit", zh: "UDP，因為它不會等候重傳" },
        { id: "b", en: "TCP, because every sample must be resent in order", zh: "TCP，因為每個樣本都必須按序重傳" },
        { id: "c", en: "ICMP, because voice is an echo request", zh: "ICMP，因為語音是一種 echo request" },
        { id: "d", en: "ARP, because voice is a MAC broadcast", zh: "ARP，因為語音是一種 MAC 廣播" }
      ], answer: "a", why: { en: "UDP has little overhead and no retransmission delay. TCP is the better choice when every byte must arrive.", zh: "UDP 開銷少，也沒有重傳延遲。當每一個位元組都必須到達時，TCP 更適合。" } },
      { id: "cp5q4", type: "mc", q: { en: "Which ports do DHCP servers and clients use?", zh: "DHCP 伺服器和客戶端使用哪些連接埠？" }, options: [
        { id: "a", en: "UDP 67 for the server and UDP 68 for the client", zh: "伺服器 UDP 67，客戶端 UDP 68" },
        { id: "b", en: "TCP 20 and TCP 21", zh: "TCP 20 和 TCP 21" },
        { id: "c", en: "TCP 443 only", zh: "只有 TCP 443" },
        { id: "d", en: "ICMP types 67 and 68", zh: "ICMP 類型 67 和 68" }
      ], answer: "a", why: { en: "DHCP is UDP. The server listens on 67 and the client uses 68. FTP uses TCP 20 and 21.", zh: "DHCP 是 UDP。伺服器在 67 聆聽，客戶端使用 68。FTP 使用 TCP 20 和 21。" } },
      { id: "cp5q5", type: "mc", q: { en: "What does the TCP window provide?", zh: "TCP 窗口提供什麼？" }, options: [
        { id: "a", en: "Flow control, so the sender does not overrun the receiver", zh: "流量控制，讓發送端不會超出接收端的能力" },
        { id: "b", en: "The Ethernet FCS", zh: "乙太網 FCS" },
        { id: "c", en: "A replacement for the IP address", zh: "IP 位址的替代品" },
        { id: "d", en: "The fiber connector type", zh: "光纖接頭類型" }
      ], answer: "a", why: { en: "The window says how much data may be sent before an acknowledgment. It is flow control, not a MAC feature.", zh: "窗口說明在確認之前可以發送多少數據。它是流量控制，不是 MAC 的功能。" } },
      { id: "cp5q6", type: "mc", q: { en: "Which statement about email protocols is correct?", zh: "關於電郵協定，哪一句是正確的？" }, options: [
        { id: "a", en: "SMTP sends mail. POP3 or IMAP retrieves it. IMAP can leave mail on the server.", zh: "SMTP 用來寄信。POP3 或 IMAP 用來取信。IMAP 可以把郵件留在伺服器。" },
        { id: "b", en: "DNS sends mail and FTP retrieves it", zh: "DNS 用來寄信，FTP 用來取信" },
        { id: "c", en: "ARP is the only email protocol", zh: "ARP 是唯一的電郵協定" },
        { id: "d", en: "Telnet on port 443 encrypts every mailbox", zh: "連接埠 443 上的 Telnet 會加密每一個郵箱" }
      ], answer: "a", why: { en: "SMTP is the sending path, usually TCP 25. POP3 is TCP 110 and IMAP is TCP 143 in the basic classroom ports.", zh: "SMTP 是發送路徑，通常是 TCP 25。課堂上的基本連接埠是 POP3 TCP 110 和 IMAP TCP 143。" } },
      { id: "cp5q7", type: "mc", q: { en: "A name ping fails and a numeric ping to the same server succeeds. Which service should you test next?", zh: "名稱 ping 失敗，但 ping 同一部伺服器的數字位址成功。下一步應測試哪一項服務？" }, options: [
        { id: "a", en: "DNS", zh: "DNS" },
        { id: "b", en: "The fiber eye test", zh: "用眼睛檢查光纖" },
        { id: "c", en: "The T568B color of a working link", zh: "一條正常線路的 T568B 顏色" },
        { id: "d", en: "The IPv4 version field, because the server is unreachable", zh: "IPv4 版本欄位，因為伺服器不可達" }
      ], answer: "a", why: { en: "The numeric success proves the path. The name failure points at resolution. nslookup and the configured DNS server are the next checks.", zh: "數字成功證明路徑是通的。名稱失敗指向解析。下一步是 nslookup 和已設定的 DNS 伺服器。" } },
      { id: "cp5q8", type: "mc", q: { en: "Which file service is connectionless and has almost no authentication in its basic form?", zh: "哪一種檔案服務是無連接的，而且基本形式幾乎沒有認證？" }, options: [
        { id: "a", en: "TFTP", zh: "TFTP" },
        { id: "b", en: "HTTPS", zh: "HTTPS" },
        { id: "c", en: "SSH", zh: "SSH" },
        { id: "d", en: "IMAP", zh: "IMAP" }
      ], answer: "a", why: { en: "TFTP uses UDP 69 and is a simple transfer tool. Do not expose it on an untrusted network.", zh: "TFTP 使用 UDP 69，是一個簡單的傳輸工具。不要在不受信任的網絡上暴露它。" } },
      { id: "cp5q9", type: "short", q: { en: "Which IP protocol numbers identify TCP, UDP, and ICMP?", zh: "TCP、UDP 和 ICMP 的 IP 協定號碼是什麼？" }, model: { en: "TCP is 6, UDP is 17, and ICMP is 1.", zh: "TCP 是 6，UDP 是 17，ICMP 是 1。" }, keywords: [["6"], ["17"], ["1"]], why: { en: "The IP protocol field tells the receiver which transport or control protocol is inside.", zh: "IP 的協定欄位告訴接收端裡面是哪一種傳輸或控制協定。" } },
      { id: "cp5q10", type: "long", q: { en: "A till must load a web page, resolve its name, and renew its address. Name the protocols and ports, and say which of them use TCP.", zh: "一部收銀機要載入網頁、解析名稱，並更新自己的位址。說出協定和連接埠，並說明哪些使用 TCP。" }, model: { en: "The page uses HTTPS on TCP 443, or HTTP on TCP 80 if it is not encrypted. The name uses DNS, normally UDP 53. The address renewal uses DHCP on UDP 67 and 68. TCP is the web session. DNS queries and DHCP are UDP.", zh: "網頁使用 TCP 443 的 HTTPS；如果沒有加密，就是 TCP 80 的 HTTP。名稱使用 DNS，通常是 UDP 53。位址更新使用 UDP 67 和 68 的 DHCP。TCP 是網頁會話。DNS 查詢和 DHCP 是 UDP。" }, points: [
        { en: "Names HTTPS or HTTP with the matching TCP port.", zh: "說出 HTTPS 或 HTTP，以及對應的 TCP 連接埠。" },
        { en: "Names DNS, normally UDP 53.", zh: "說出 DNS，通常是 UDP 53。" },
        { en: "Names DHCP on UDP 67 and 68.", zh: "說出 DHCP 使用 UDP 67 和 68。" }
      ], why: { en: "One user action uses several protocols. The port and transport are how a firewall and a troubleshooter tell them apart.", zh: "一個用戶動作會使用多種協定。連接埠和傳輸方式讓防火牆和排錯的人把它們分開。" } }
    ]
  },
  {
    id: "cp6",
    after: "m17",
    minutes: 25,
    title: { en: "Checkpoint 6 · Building and Securing a Small Network", zh: "階段測驗 6 · 建立並保護小型網絡" },
    intro: { en: "Modules 16 and 17, including the bookshop plan. This is the last checkpoint before the practice final.", zh: "課題 16 和 17，包括書店計劃。這是模擬期末之前的最後一個階段測驗。" },
    questions: [
      { id: "cp6q1", type: "mc", q: { en: "Which threat tries to use up a link or a device so real users cannot connect?", zh: "哪一種威脅試圖耗盡一條線路或一部設備，讓真正的用戶不能連接？" }, options: [
        { id: "a", en: "Denial of service", zh: "阻斷服務" },
        { id: "b", en: "A documented address plan", zh: "一份寫好的定址計劃" },
        { id: "c", en: "Store-and-forward", zh: "儲存轉發" },
        { id: "d", en: "A straight-through cable", zh: "一條直通線" }
      ], answer: "a", why: { en: "DoS attacks availability. Confidentiality attacks expose data. Integrity attacks change data quietly.", zh: "阻斷服務攻擊的是可用性。保密性攻擊會暴露數據。完整性攻擊會悄悄更改數據。" } },
      { id: "cp6q2", type: "mc", q: { en: "Which VTY setting disconnects an idle remote session after five minutes?", zh: "哪一項 VTY 設定會在五分鐘閒置後斷開遠端會話？" }, options: [
        { id: "a", en: "exec-timeout 5 0", zh: "exec-timeout 5 0" },
        { id: "b", en: "ip address 5.0.0.0 255.0.0.0", zh: "ip address 5.0.0.0 255.0.0.0" },
        { id: "c", en: "banner motd #5#", zh: "banner motd #5#" },
        { id: "d", en: "A /5 prefix on the LAN", zh: "區域網上的 /5 前綴" }
      ], answer: "a", why: { en: "exec-timeout minutes seconds ends an idle EXEC session. 5 0 means five minutes and zero seconds.", zh: "exec-timeout 的單位是分鐘和秒，用來結束閒置的 EXEC 會話。5 0 代表五分鐘零秒。" } },
      { id: "cp6q3", type: "mc", q: { en: "Only email fails, and web browsing from the same PC works. Which method fits first?", zh: "只有電郵失敗，同一部電腦的網頁瀏覽正常。應先用哪一種方法？" }, options: [
        { id: "a", en: "Top-down", zh: "由上而下" },
        { id: "b", en: "Replace the building fiber before reading any settings", zh: "在讀取任何設定之前先更換大廈的光纖" },
        { id: "c", en: "Erase the startup configuration", zh: "清除開機設定" },
        { id: "d", en: "Change every host to 169.254.0.1", zh: "把每部主機改成 169.254.0.1" }
      ], answer: "a", why: { en: "A working application shows that the lower layers are mostly healthy. Start with the email application and server.", zh: "一個仍然可用的應用顯示較低層大致正常。從電郵應用和伺服器開始。" } },
      { id: "cp6q4", type: "mc", q: { en: "There is no link light and every application fails. Where do you start?", zh: "沒有連線燈，而且每個應用都失敗。應從哪裡開始？" }, options: [
        { id: "a", en: "Bottom-up, at the cable, port, and physical layer", zh: "由下而上，從線纜、連接埠和實體層開始" },
        { id: "b", en: "The email subject line", zh: "電郵主旨" },
        { id: "c", en: "The hexadecimal color of the banner", zh: "橫幅的十六進位顏色" },
        { id: "d", en: "A new IPv6 documentation prefix only", zh: "只換一個新的 IPv6 文件前綴" }
      ], answer: "a", why: { en: "No link light is physical. Higher-layer theories wait until the interface is up.", zh: "沒有連線燈是實體問題。較高層的推測要等介面起來。" } },
      { id: "cp6q5", type: "mc", q: { en: "Which command shows whether router interfaces are up and which addresses they have?", zh: "哪一條指令顯示路由器介面是否起來，以及它們有哪些位址？" }, options: [
        { id: "a", en: "show ip interface brief", zh: "show ip interface brief" },
        { id: "b", en: "arp -a on the router ROM", zh: "在路由器 ROM 上執行 arp -a" },
        { id: "c", en: "T568B ?", zh: "T568B ?" },
        { id: "d", en: "ping with no address and no output", zh: "不帶位址、也沒有輸出的 ping" }
      ], answer: "a", why: { en: "The brief table shows IP address, status, and protocol. It is the first IOS check when a gateway ping fails.", zh: "這張簡表顯示 IP 位址、狀態和協定。閘道 ping 失敗時，它是第一個 IOS 檢查。" } },
      { id: "cp6q6", type: "mc", q: { en: "Guest PC 192.168.50.40/28 should use which gateway?", zh: "訪客電腦 192.168.50.40/28 應使用哪一個閘道？" }, options: [
        { id: "a", en: "192.168.50.33", zh: "192.168.50.33" },
        { id: "b", en: "192.168.50.1", zh: "192.168.50.1" },
        { id: "c", en: "192.168.50.32", zh: "192.168.50.32" },
        { id: "d", en: "192.168.50.47", zh: "192.168.50.47" }
      ], answer: "a", why: { en: ".32/28 runs from .32 to .47. .32 is the network, .47 is the broadcast, and .33 is the first usable address.", zh: ".32/28 的範圍是 .32 至 .47。.32 是網絡，.47 是廣播，.33 是第一個可用位址。" } },
      { id: "cp6q7", type: "mc", q: { en: "Two PCs ping each other. Neither can ping another network. Their addresses are 192.168.1.10/24 and 192.168.1.11/24, and both gateways are 10.0.0.1. What is wrong?", zh: "兩部電腦可以互 ping，但都不能 ping 其他網絡。位址是 192.168.1.10/24 和 192.168.1.11/24，閘道都是 10.0.0.1。哪裡錯了？" }, options: [
        { id: "a", en: "The gateway is not in their subnet", zh: "閘道不在它們的子網絡" },
        { id: "b", en: "The switch cannot forward any local frame", zh: "交換器不能轉發任何本地訊框" },
        { id: "c", en: "Unicast is disabled by T568B", zh: "T568B 關閉了單播" },
        { id: "d", en: "IPv6 requires the gateway to be 10.0.0.1", zh: "IPv6 要求閘道必須是 10.0.0.1" }
      ], answer: "a", why: { en: "Local pings prove the switch. 10.0.0.1 is outside 192.168.1.0/24, so remote traffic has no valid next hop.", zh: "本地 ping 證明交換器正常。10.0.0.1 在 192.168.1.0/24 之外，所以遠端流量沒有有效的下一跳。" } },
      { id: "cp6q8", type: "mc", q: { en: "Which action reduces the chance that an unused switch port is used by a visitor?", zh: "哪一個做法可以減少訪客使用閒置交換器埠的機會？" }, options: [
        { id: "a", en: "Administratively shut down unused ports", zh: "把未使用的連接埠設為 administratively shutdown" },
        { id: "b", en: "Publish the enable password in the banner", zh: "把 enable 密碼印在橫幅上" },
        { id: "c", en: "Enable Telnet on every line", zh: "在每一條線上啟用 Telnet" },
        { id: "d", en: "Give every port the same IP address", zh: "給每個連接埠同一個 IP 位址" }
      ], answer: "a", why: { en: "A shutdown port does not pass frames. SSH, a real password, and a banner that does not reveal secrets belong in the same hardening pass.", zh: "shutdown 的連接埠不會轉發訊框。SSH、真正的密碼，以及不洩露秘密的橫幅，屬於同一次加固。" } },
      { id: "cp6q9", type: "short", q: { en: "Which host command shows the PC address, mask, gateway, and DNS server?", zh: "哪一條主機指令會顯示電腦的位址、遮罩、閘道和 DNS 伺服器？" }, model: { en: "ipconfig /all", zh: "ipconfig /all" }, keywords: [["ipconfig /all", "ipconfig"]], why: { en: "On Windows, ipconfig /all is the first host fact to collect. Linux often uses ip address and resolvectl.", zh: "在 Windows 上，ipconfig /all 是第一個要收集的主機事實。Linux 常用 ip address 和 resolvectl。" } },
      { id: "cp6q10", type: "long", q: { en: "After building the bookshop, staff can ping 192.168.50.1 but cannot ping 192.168.50.33 or the guest PC. Give two likely causes and the IOS command that distinguishes an interface that is still shutdown.", zh: "書店建好之後，員工可以 ping 192.168.50.1，但不能 ping 192.168.50.33 或訪客電腦。給出兩個可能原因，以及能分辨介面是否仍然 shutdown 的 IOS 指令。" }, model: { en: "The guest router interface may still be shutdown, or the cable may be in the wrong router port. show ip interface brief shows administratively down when shutdown is still configured. If .33 answers but the guest PC does not, check the PC address and the switch port next.", zh: "訪客的路由器介面可能仍然 shutdown，或者線插錯了路由器埠。如果 shutdown 仍在，show ip interface brief 會顯示 administratively down。如果 .33 有回應而訪客電腦沒有，下一步就檢查電腦位址和交換器埠。" }, points: [
        { en: "Mentions a down guest interface or a cable in the wrong port.", zh: "提到訪客介面沒有起來，或線插錯埠。" },
        { en: "Names show ip interface brief.", zh: "說出 show ip interface brief。" },
        { en: "Separates a router-interface fault from a guest-PC fault.", zh: "把路由器介面故障和訪客電腦故障分開。" }
      ], why: { en: "Ping the near gateway, then the far gateway, then the far host. Each success moves the fault one step farther away.", zh: "先 ping 近端閘道，再 ping 遠端閘道，然後 ping 遠端主機。每成功一次，故障就遠一步。" } }
    ]
  },
  {
    id: "final",
    minutes: 50,
    title: { en: "Practice Final", zh: "模擬期末測驗" },
    intro: { en: "A mixed paper across all 17 modules. It is original practice, not a copy of the NetAcad final. Submit before you reveal the answers.", zh: "涵蓋全部 17 個課題的混合試卷。這是原創練習，不是 NetAcad 期末試的副本。先交卷，再看答案。" },
    questions: [
      { id: "finalq1", type: "mc", q: { en: "Which device breaks up broadcast domains?", zh: "哪一種設備會分隔廣播域？" }, options: [
        { id: "a", en: "A router", zh: "路由器" },
        { id: "b", en: "A hub", zh: "集線器" },
        { id: "c", en: "A patch cable by itself", zh: "單獨一條跳線" },
        { id: "d", en: "The FCS trailer", zh: "FCS 標尾" }
      ], answer: "a", why: { en: "Routers do not forward a LAN broadcast. A switch forwards a broadcast out the other ports in the same VLAN.", zh: "路由器不會轉發區域網廣播。交換器會把廣播送到同一個 VLAN 的其他連接埠。" } },
      { id: "finalq2", type: "mc", q: { en: "Voice on a crowded MTR-station Wi-Fi needs priority over a photo backup. Which requirement is that?", zh: "在擠迫的港鐵站 Wi-Fi 上，語音需要比相片備份更優先。這是哪一項要求？" }, options: [
        { id: "a", en: "QoS", zh: "服務品質" },
        { id: "b", en: "A larger OUI", zh: "更大的 OUI" },
        { id: "c", en: "More preamble bytes only", zh: "只增加前導碼位元組" },
        { id: "d", en: "APIPA", zh: "APIPA" }
      ], answer: "a", why: { en: "QoS gives delay-sensitive traffic priority. Fault tolerance would be a second path.", zh: "服務品質讓對延遲敏感的流量有優先權。容錯則是另一條路徑。" } },
      { id: "finalq3", type: "mc", q: { en: "Which memory keeps the startup configuration after the power is removed?", zh: "哪一種記憶體在斷電後仍保留開機設定？" }, options: [
        { id: "a", en: "NVRAM", zh: "NVRAM" },
        { id: "b", en: "The running configuration's RAM, with no copy", zh: "沒有複製過的執行中設定 RAM" },
        { id: "c", en: "The MAC address table", zh: "MAC 位址表" },
        { id: "d", en: "A TCP window", zh: "TCP 窗口" }
      ], answer: "a", why: { en: "startup-config is in NVRAM. RAM and the MAC table do not survive a reload.", zh: "startup-config 在 NVRAM。RAM 和 MAC 表在重新載入後不會保留。" } },
      { id: "finalq4", type: "mc", q: { en: "Which layer turns the frame into bits on the cable, fiber, or radio?", zh: "哪一層把訊框變成線纜、光纖或無線電上的位元？" }, options: [
        { id: "a", en: "Physical", zh: "實體層" },
        { id: "b", en: "Transport", zh: "傳輸層" },
        { id: "c", en: "Session", zh: "會話層" },
        { id: "d", en: "Application, because bits are a file format", zh: "應用層，因為位元是一種檔案格式" }
      ], answer: "a", why: { en: "The physical layer moves bits. The data-link layer builds the frame that those bits carry.", zh: "實體層傳送位元。數據鏈路層建立這些位元所運載的訊框。" } },
      { id: "finalq5", type: "mc", q: { en: "What is the hexadecimal byte for decimal 255?", zh: "十進位 255 的十六進位位元組是什麼？" }, options: [
        { id: "a", en: "FF", zh: "FF" },
        { id: "b", en: "F0", zh: "F0" },
        { id: "c", en: "A8", zh: "A8" },
        { id: "d", en: "C0", zh: "C0" }
      ], answer: "a", why: { en: "255 is eight 1 bits, which is F and F. 192 is C0 and 168 is A8.", zh: "255 是八個 1，即 F 和 F。192 是 C0，168 是 A8。" } },
      { id: "finalq6", type: "mc", q: { en: "A switch already knows the destination MAC. Which ports receive the unicast frame?", zh: "交換器已經知道目的 MAC。哪些連接埠會收到這個單播訊框？" }, options: [
        { id: "a", en: "Only the port listed for that MAC", zh: "只有該 MAC 所記錄的那個連接埠" },
        { id: "b", en: "Every port, including the ingress port", zh: "每一個連接埠，包括進來的那個" },
        { id: "c", en: "Only the router console", zh: "只有路由器的 Console" },
        { id: "d", en: "No port, because known destinations are dropped", zh: "沒有連接埠，因為已知目的地會被丟棄" }
      ], answer: "a", why: { en: "A known unicast is filtered to one port. Flooding is for unknown unicasts, broadcasts, and unknown multicasts.", zh: "已知單播會被過濾到一個連接埠。泛洪用於未知單播、廣播和未知多播。" } },
      { id: "finalq7", type: "mc", q: { en: "Which field in an IPv4 header stops a packet from circling forever?", zh: "IPv4 標頭裡，哪一個欄位防止封包永遠繞圈？" }, options: [
        { id: "a", en: "TTL", zh: "TTL" },
        { id: "b", en: "The Ethernet preamble", zh: "乙太網前導碼" },
        { id: "c", en: "The SMTP subject", zh: "SMTP 主旨" },
        { id: "d", en: "The OUI", zh: "OUI" }
      ], answer: "a", why: { en: "Each router decreases the TTL. At zero the packet is dropped and ICMP time exceeded may be sent. IPv6 uses the hop limit.", zh: "每部路由器都會把 TTL 減一。到了 0，封包會被丟棄，並可能發送 ICMP time exceeded。IPv6 使用 hop limit。" } },
      { id: "finalq8", type: "mc", q: { en: "Which mask matches prefix /28?", zh: "哪一個遮罩符合前綴 /28？" }, options: [
        { id: "a", en: "255.255.255.240", zh: "255.255.255.240" },
        { id: "b", en: "255.255.255.224", zh: "255.255.255.224" },
        { id: "c", en: "255.255.255.192", zh: "255.255.255.192" },
        { id: "d", en: "255.255.255.248", zh: "255.255.255.248" }
      ], answer: "a", why: { en: "/28 borrows 4 bits in the last octet: 128+64+32+16 = 240. /27 is 224, /26 is 192, and /29 is 248.", zh: "/28 在最後一個八位元組借了 4 位：128+64+32+16 = 240。/27 是 224，/26 是 192，/29 是 248。" } },
      { id: "finalq9", type: "mc", q: { en: "Which address can be configured on a host in 172.16.5.10/20's network?", zh: "在 172.16.5.10/20 所屬的網絡中，哪一個位址可以設在主機上？" }, options: [
        { id: "a", en: "172.16.5.10 itself, because the network is 172.16.0.0 and the broadcast is 172.16.15.255", zh: "172.16.5.10 本身可以，因為網絡是 172.16.0.0，廣播是 172.16.15.255" },
        { id: "b", en: "172.16.0.0", zh: "172.16.0.0" },
        { id: "c", en: "172.16.15.255", zh: "172.16.15.255" },
        { id: "d", en: "172.16.16.1, on the same /20", zh: "172.16.16.1，而且它在同一個 /20" }
      ], answer: "a", why: { en: "/20 has a block of 16 in the third octet. 172.16.0.0 through 172.16.15.255 is one network. .0.0 and .15.255 are not hosts.", zh: "/20 在第三個八位元組的區塊是 16。172.16.0.0 至 172.16.15.255 是一個網絡。.0.0 和 .15.255 不是主機。" } },
      { id: "finalq10", type: "mc", q: { en: "MAC 00:1A:2B:3C:4D:5E is used for EUI-64. Which interface ID is correct?", zh: "MAC 00:1A:2B:3C:4D:5E 用來做 EUI-64。哪一個介面識別碼是正確的？" }, options: [
        { id: "a", en: "021A:2BFF:FE3C:4D5E", zh: "021A:2BFF:FE3C:4D5E" },
        { id: "b", en: "001A:2BFF:FE3C:4D5E", zh: "001A:2BFF:FE3C:4D5E" },
        { id: "c", en: "021A:2B3C:4D5E:0000", zh: "021A:2B3C:4D5E:0000" },
        { id: "d", en: "FFFE:001A:2B3C:4D5E", zh: "FFFE:001A:2B3C:4D5E" }
      ], answer: "a", why: { en: "Split the MAC, insert FFFE in the middle, and flip the U/L bit. 00 becomes 02.", zh: "把 MAC 分開，中間插入 FFFE，並翻轉 U/L 位。00 會變成 02。" } },
      { id: "finalq11", type: "mc", q: { en: "Which IPv6 address means all routers on the local link?", zh: "哪一個 IPv6 位址代表本地鏈路上的所有路由器？" }, options: [
        { id: "a", en: "ff02::2", zh: "ff02::2" },
        { id: "b", en: "ff02::1 is all nodes, not only routers", zh: "ff02::1 是所有節點，不只是路由器" },
        { id: "c", en: "::1", zh: "::1" },
        { id: "d", en: "2001:db8::2", zh: "2001:db8::2" }
      ], answer: "a", why: { en: "ff02::2 is all-routers. ff02::1 is all-nodes. ::1 is the host's own loopback.", zh: "ff02::2 是所有路由器。ff02::1 是所有節點。::1 是主機自己的迴環。" } },
      { id: "finalq12", type: "mc", q: { en: "Windows says request timed out. Cisco shows a star. What do they share?", zh: "Windows 顯示 request timed out。Cisco 顯示一個星號。它們的共同意思是什麼？" }, options: [
        { id: "a", en: "No reply arrived before the wait ended", zh: "在等候結束前沒有回覆到達" },
        { id: "b", en: "The destination sent a perfect HTTP page", zh: "目的地發送了一個完美的 HTTP 頁面" },
        { id: "c", en: "The FCS was verified and forwarded", zh: "FCS 已核對並已轉發" },
        { id: "d", en: "The startup configuration was saved", zh: "開機設定已儲存" }
      ], answer: "a", why: { en: "Silence is not a specific broken cable. Test the local host, the gateway, and the far side.", zh: "沒有回應並不是某一條特定的壞線。要測試本地主機、閘道和遠端。" } },
      { id: "finalq13", type: "mc", q: { en: "Which port does SSH use?", zh: "SSH 使用哪一個連接埠？" }, options: [
        { id: "a", en: "TCP 22", zh: "TCP 22" },
        { id: "b", en: "TCP 23", zh: "TCP 23" },
        { id: "c", en: "UDP 69", zh: "UDP 69" },
        { id: "d", en: "UDP 53", zh: "UDP 53" }
      ], answer: "a", why: { en: "SSH is TCP 22. Telnet is TCP 23. TFTP is UDP 69. DNS queries normally use UDP 53.", zh: "SSH 是 TCP 22。Telnet 是 TCP 23。TFTP 是 UDP 69。DNS 查詢通常使用 UDP 53。" } },
      { id: "finalq14", type: "mc", q: { en: "Which statement about enable secret and service password-encryption is correct?", zh: "關於 enable secret 和 service password-encryption，哪一句是正確的？" }, options: [
        { id: "a", en: "Prefer enable secret. service password-encryption hides passwords with a weak type 7 method.", zh: "應優先使用 enable secret。service password-encryption 用較弱的 type 7 方法隱藏密碼。" },
        { id: "b", en: "Type 7 is stronger than enable secret, so the secret is unnecessary", zh: "Type 7 比 enable secret 更強，所以 secret 沒有必要" },
        { id: "c", en: "A banner is a password hash", zh: "橫幅就是密碼雜湊" },
        { id: "d", en: "Telnet becomes encrypted when the banner is long", zh: "橫幅夠長時，Telnet 就會被加密" }
      ], answer: "a", why: { en: "enable secret stores a stronger hash. Type 7 is easily reversed and is only better than a completely visible password.", zh: "enable secret 存放較強的雜湊。Type 7 很容易被還原，它只比完全可見的密碼好一點。" } },
      { id: "finalq15", type: "mc", q: { en: "Ping the gateway succeeds. Ping 8.8.8.8 succeeds. The browser cannot open http://example.com. What is the likely fault?", zh: "Ping 閘道成功。Ping 8.8.8.8 成功。瀏覽器打不開 http://example.com。最可能的故障是什麼？" }, options: [
        { id: "a", en: "Name resolution", zh: "名稱解析" },
        { id: "b", en: "The LAN cable is unplugged", zh: "區域網線被拔掉" },
        { id: "c", en: "The router has no default route", zh: "路由器沒有預設路由" },
        { id: "d", en: "The switch is flooding every frame back to the sender", zh: "交換器把每個訊框都泛洪回發送者" }
      ], answer: "a", why: { en: "A public address answers, so routing works. The name is the part that has not been proven. Check DNS.", zh: "一個公共位址有回應，所以路由是通的。尚未證明的是名稱。要檢查 DNS。" } },
      { id: "finalq16", type: "mc", q: { en: "Which troubleshooting start is divide and conquer?", zh: "哪一種開始方式是分而治之？" }, options: [
        { id: "a", en: "Ping the gateway first, then move up or down from the result", zh: "先 ping 閘道，再按結果向上或向下" },
        { id: "b", en: "Always open the email headers before checking the link light", zh: "在檢查連線燈之前，永遠先打開電郵標頭" },
        { id: "c", en: "Always replace the fiber before any command", zh: "在任何指令之前永遠先更換光纖" },
        { id: "d", en: "Change the addressing plan at random", zh: "隨機更改定址計劃" }
      ], answer: "a", why: { en: "The network layer is the middle. Success means look at the application or the far side. Failure means look at the host, link, or gateway.", zh: "網絡層在中間。成功就查看應用或遠端。失敗就查看主機、線路或閘道。" } },
      { id: "finalq17", type: "short", q: { en: "Write the staff mask for a /27 and the number of usable hosts.", zh: "寫出 /27 的員工遮罩，以及可用主機數。" }, model: { en: "255.255.255.224, with 30 usable hosts.", zh: "255.255.255.224，有 30 個可用主機。" }, keywords: [["255.255.255.224", "224"], ["30"]], why: { en: "Three bits of the last octet make 224. Five host bits make 32 addresses, and 30 remain after the network and broadcast.", zh: "最後一個八位元組的三位是 224。五個主機位有 32 個位址，減去網絡和廣播後剩下 30 個。" } },
      { id: "finalq18", type: "short", q: { en: "Which EtherType values mean IPv4, ARP, and IPv6?", zh: "哪些 EtherType 值代表 IPv4、ARP 和 IPv6？" }, model: { en: "IPv4 is 0x0800, ARP is 0x0806, and IPv6 is 0x86DD.", zh: "IPv4 是 0x0800，ARP 是 0x0806，IPv6 是 0x86DD。" }, keywords: [["0800"], ["0806"], ["86dd"]], why: { en: "The type field tells Ethernet what the payload is. The exam often shows the hex values.", zh: "類型欄位告訴乙太網承載的是什麼。考試經常出現這些十六進位值。" } },
      { id: "finalq19", type: "short", q: { en: "A /56 is given to a site that subnets into /64 LANs. How many /64 networks is that?", zh: "一個站點得到 /56，再劃成 /64 的區域網。一共有多少個 /64？" }, model: { en: "256, because 64 − 56 = 8 and 2^8 = 256.", zh: "256，因為 64 − 56 = 8，而 2^8 = 256。" }, keywords: [["256"]], why: { en: "Each extra subnet bit doubles the count. Eight bits is one hexadecimal group and 256 LANs.", zh: "每多一個子網絡位，數量就加倍。八個位是一個十六進位組，即 256 個區域網。" } },
      { id: "finalq20", type: "long", q: { en: "A guest phone can join Wi-Fi and receive 192.168.50.40/28 with gateway 192.168.50.33. It must not reach the till at 192.168.50.10. Explain the addressing reason it is on a different network, and name two security actions from this course that still belong on the router and switch.", zh: "一部訪客手機可以連接 Wi-Fi，並取得 192.168.50.40/28，閘道是 192.168.50.33。它不應到達 192.168.50.10 的收銀機。解釋定址上它為什麼在另一個網絡，並說出這個課程裡仍然應該做在路由器和交換器上的兩個安全動作。" }, model: { en: "192.168.50.40/28 is in 192.168.50.32/28, while 192.168.50.10 is in the staff 192.168.50.0/27. They meet only through the router, so a filter can drop guest-to-staff traffic. Also use SSH instead of Telnet, and shut down unused switch ports.", zh: "192.168.50.40/28 在 192.168.50.32/28，而 192.168.50.10 在員工的 192.168.50.0/27。它們只能經路由器相遇，所以過濾規則可以丟棄訪客到員工的流量。另外要用 SSH 而不是 Telnet，並關閉未使用的交換器埠。" }, points: [
        { en: "Places the phone and the till in different subnets.", zh: "把手機和收銀機放在不同的子網絡。" },
        { en: "Says the router is the point where traffic between them can be controlled.", zh: "說明路由器是兩者之間流量可以被控制的位置。" },
        { en: "Names two hardening actions such as SSH and unused-port shutdown.", zh: "說出兩個加固動作，例如 SSH 和關閉未使用的連接埠。" }
      ], why: { en: "Different subnets create the boundary. Security still needs configuration; the boundary alone does not encrypt management or close empty ports.", zh: "不同的子網絡建立了邊界。安全仍然需要設定；單靠邊界不會加密管理流量，也不會關閉空置的連接埠。" } },
      { id: "finalq21", type: "long", q: { en: "Put these troubleshooting checks in a sensible order for a PC that cannot open any website: link light, IP settings, ping the gateway, ping a public IP, and nslookup. Say what you conclude if the public IP works and nslookup fails.", zh: "一部電腦打不開任何網站。把這些檢查排成一個合理次序：連線燈、IP 設定、ping 閘道、ping 一個公共 IP，以及 nslookup。如果公共 IP 成功而 nslookup 失敗，你的結論是什麼？" }, model: { en: "Check the link light, then ipconfig, then ping the gateway, then ping a public IP, then nslookup. If the public IP works and nslookup fails, routing is fine and DNS is the fault.", zh: "先看連線燈，再看 ipconfig，然後 ping 閘道，再 ping 一個公共 IP，最後 nslookup。如果公共 IP 成功而 nslookup 失敗，路由是正常的，故障在 DNS。" }, points: [
        { en: "Starts from the link or the address before the far tests.", zh: "在遠端測試之前，先檢查連線或位址。" },
        { en: "Tests the gateway before a public address.", zh: "在公共位址之前先測試閘道。" },
        { en: "Concludes that DNS is at fault when only the name lookup fails.", zh: "當只有名稱查詢失敗時，結論是 DNS 故障。" }
      ], why: { en: "The order stops you from blaming the ISP for a dark port or a wrong gateway.", zh: "這個次序可以避免你把一個沒有亮燈的埠或一個錯誤的閘道，錯怪成互聯網供應商的問題。" } },
      { id: "finalq22", type: "mc", q: { en: "Which command on a switch shows the port learned for a PC's MAC address?", zh: "交換器上哪一條指令顯示一部電腦的 MAC 位址是在哪個連接埠學到的？" }, options: [
        { id: "a", en: "show mac address-table", zh: "show mac address-table" },
        { id: "b", en: "show ip route", zh: "show ip route" },
        { id: "c", en: "banner motd", zh: "banner motd" },
        { id: "d", en: "ipconfig /all on the switch fan", zh: "在交換器風扇上執行 ipconfig /all" }
      ], answer: "a", why: { en: "The MAC address table maps source MACs to ports. show ip route is the router table. ipconfig is a host command.", zh: "MAC 位址表把來源 MAC 對應到連接埠。show ip route 是路由器的表。ipconfig 是主機指令。" } },
      { id: "finalq23", type: "mc", q: { en: "A full mesh of 6 routers needs how many links?", zh: "6 部路由器的全網狀需要多少條線路？" }, options: [
        { id: "a", en: "15", zh: "15" },
        { id: "b", en: "6", zh: "6" },
        { id: "c", en: "12", zh: "12" },
        { id: "d", en: "36", zh: "36" }
      ], answer: "a", why: { en: "Full mesh links = n(n − 1) / 2. 6 × 5 / 2 = 15. That cost is why small LANs use a star.", zh: "全網狀線路數 = n(n − 1) / 2。6 × 5 / 2 = 15。成本就是小型區域網使用星型的原因。" } },
      { id: "finalq24", type: "mc", q: { en: "Which address is the IPv6 loopback?", zh: "哪一個是 IPv6 迴環位址？" }, options: [
        { id: "a", en: "::1", zh: "::1" },
        { id: "b", en: "127.0.0.1", zh: "127.0.0.1" },
        { id: "c", en: "fe80::1 is link-local, not the loopback", zh: "fe80::1 是鏈路本地，不是迴環" },
        { id: "d", en: "ff02::1", zh: "ff02::1" }
      ], answer: "a", why: { en: "::1 tests the local IPv6 stack. 127.0.0.1 is the IPv4 loopback. fe80::1 is a link-local address.", zh: "::1 用來測試本地 IPv6 協議疊。127.0.0.1 是 IPv4 迴環。fe80::1 是鏈路本地位址。" } }
    ]
  }
];

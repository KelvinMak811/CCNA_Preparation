(function () {
  const L = window.CCNA_LECTURE = window.CCNA_LECTURE || {};
  const put = (id, en, zh, yue) => { L[id] = { en, zh, yue }; };

  put("m05s01", [
    "Every IPv4 address is four numbers, and every one of those numbers is eight bits. The bit weights, from the left, are 128, 64, 32, 16, 8, 4, 2, 1. A bit that is on adds its weight. A bit that is off adds nothing. 172 is 128 plus 32 plus 8 plus 4, so the bits are 10101100. Do that sum on paper until you stop counting on your fingers.",
    "The same weights explain a mask. 255 means every bit is on: 128+64+32+16+8+4+2+1. The last-octet masks you will meet in every subnet question are 128 for /25, 192 for /26, 224 for /27, 240 for /28, 248 for /29, and 252 for /30. 192 is 128+64. 224 is 128+64+32. 240 is 128+64+32+16. If you can build those six numbers, you can read a mask.",
    "The network address is the IP with the host bits forced off. That is a bitwise AND with the mask. You do not need a calculator for the easy cases. 192.168.10.77 with mask 255.255.255.192: the first three octets stay, and 77 AND 192 lands in the block that starts at 64. The next lesson on hex, and the whole of Module 11, sit on this one skill.",
    "Exam habit: write the eight weights at the top of the scrap paper before you read the first question. Convert 172 once. Convert 192, 224, and 240 once. After that, subnetting is placement, not a new kind of arithmetic."
  ], [
    "每個 IPv4 位址有四個數字，每個數字都是八個位元。由左至右的位元權值是 128、64、32、16、8、4、2、1。開着的位元加上它的權值。關着的位元加零。172 是 128 加 32 加 8 加 4，所以位元是 10101100。在紙上做這道加法，做到不用數手指為止。",
    "同一組權值解釋遮罩。255 代表每個位元都開着：128+64+32+16+8+4+2+1。子網絡題裡最後一個八位元組的遮罩是：/25 是 128，/26 是 192，/27 是 224，/28 是 240，/29 是 248，/30 是 252。192 是 128+64。224 是 128+64+32。240 是 128+64+32+16。你造得出這六個數，就讀得懂遮罩。",
    "網絡位址是把主機位元強制關掉之後的 IP。那就是和遮罩做逐位 AND。簡單的題不用計算機。192.168.10.77 配遮罩 255.255.255.192：前三個八位元組不變，77 和 192 做 AND 之後落在由 64 開始的那一塊。十六進制那一節，以及整個課題 11，都站在這一個技巧上。",
    "考試習慣：未看第一題之前，先在草稿纸頂寫下八個權值。轉換 172 一次。轉換 192、224、240 一次。之後子網絡只是擺位置，不是一種新的算術。"
  ], [
    "每個 IPv4 address 有四個數字，每個數字都係八個 bit。由左邊數，個權值係 128、64、32、16、8、4、2、1。開住嘅 bit 就加佢個權值。關住嘅就加零。172 係 128 加 32 加 8 加 4，所以個 bit 係 10101100。喺紙上面做呢條加法，做到唔使數手指為止。",
    "同一組權值解釋 mask 遮罩。255 即係每個 bit 都開：128+64+32+16+8+4+2+1。子網絡題最後一個 octet 嘅遮罩係：/25 係 128，/26 係 192，/27 係 224，/28 係 240，/29 係 248，/30 係 252。192 係 128+64。224 係 128+64+32。240 係 128+64+32+16。你砌得出呢六個數，就睇得明個 mask。",
    "Network address 網絡位址，就係將 host bit 強制關掉之後嗰個 IP。即係同 mask 做逐位 AND。簡單題唔使計數機。192.168.10.77 配 mask 255.255.255.192：頭三個 octet 唔變，77 同 192 做 AND 之後會落喺由 64 開始嗰一橛。十六進制嗰節，同埋成個課題 11，都係企喺呢一個技巧上面。",
    "考試習慣：未睇第一題之前，先喺草紙頂寫低八個權值。轉 172 一次。轉 192、224、240 一次。之後 subnetting 只係擺位，唔係一種新算術。"
  ]);

  put("m05s02", [
    "Hexadecimal is binary written in groups of four, so you stop writing long strings of ones and zeros. One hex digit is one nibble, four bits. The digits run 0 to 9 and then A, B, C, D, E, F. A is 10, C is 12, F is 15. Two hex digits are one byte, the same size as one octet of an IPv4 address.",
    "Split the byte in half and convert each half. 192 is 128+64, so the bits are 11000000. The left nibble is 1100, which is 12, which is C. The right nibble is 0000, which is 0. So 192 is C0. 168 is 10101000, which is A and 8, so A8. 255 is 11111111, which is F and F, so FF. 192.168 in hex is C0.A8, often written C0A8 when you are looking at a MAC or a compact address.",
    "You will see hex in three exam places. MAC addresses are twelve hex digits. IPv6 addresses are hex. EtherType values such as 0x0800 are hex. You do not convert a whole IPv6 address by hand on every question. You do need to recognise that C0 is 192 and that F is fifteen, not sixteen.",
    "Practice the six mask numbers in hex as well, once: 128 is 80, 192 is C0, 224 is E0, 240 is F0, 248 is F8, 252 is FC, 255 is FF. If those look familiar, both number systems are under control."
  ], [
    "十六進制是把二進位每四個位元寫成一個符號，免得你寫一長串的一和零。一個十六進位數字是一個 nibble，四個位元。數字由 0 到 9，然後是 A、B、C、D、E、F。A 是 10，C 是 12，F 是 15。兩個十六進位數字是一個位元組，和 IPv4 的一個八位元組一樣大。",
    "把位元組一分為二，再各自轉換。192 是 128+64，位元是 11000000。左半是 1100，即 12，即 C。右半是 0000，即 0。所以 192 是 C0。168 是 10101000，即 A 和 8，所以 A8。255 是 11111111，即 F 和 F，所以 FF。192.168 的十六進制是 C0.A8，看 MAC 或緊湊位址時常常寫成 C0A8。",
    "考試有三處會見到十六進制。MAC 位址是十二個十六進位數字。IPv6 位址是十六進制。EtherType 例如 0x0800 也是十六進制。你不必每題都把整條 IPv6 用手轉完。你要認得 C0 是 192，以及 F 是十五，不是十六。",
    "把六個遮罩數字也用十六進制練一次：128 是 80，192 是 C0，224 是 E0，240 是 F0，248 是 F8，252 是 FC，255 是 FF。這些看起來面熟，兩套數制就到手了。"
  ], [
    "Hexadecimal 十六進制，就係將 binary 每四個 bit 寫成一個符號，免得你寫一長串 1 同 0。一個 hex 數字係一個 nibble，四個 bit。數字由 0 到 9，跟住係 A、B、C、D、E、F。A 係 10，C 係 12，F 係 15。兩個 hex 數字係一個 byte，同 IPv4 一個 octet 一樣大。",
    "將個 byte 一分為二，再各自轉。192 係 128+64，bit 係 11000000。左半係 1100，即係 12，即係 C。右半係 0000，即係 0。所以 192 係 C0。168 係 10101000，即係 A 同 8，所以 A8。255 係 11111111，即係 F 同 F，所以 FF。192.168 嘅 hex 係 C0.A8，睇 MAC 或者縮短地址嗰陣成日寫 C0A8。",
    "考試有三處會見到 hex。MAC address 係十二個 hex 數字。IPv6 address 係 hex。EtherType 好似 0x0800 都係 hex。你唔使每題將成條 IPv6 用手轉完。你要認得 C0 係 192，同埋 F 係十五，唔係十六。",
    "六個 mask 數字都用 hex 練一次：128 係 80，192 係 C0，224 係 E0，240 係 F0，248 係 F8，252 係 FC，255 係 FF。呢啲睇落面熟，兩套數制就到手。"
  ]);

  put("m06s01", [
    "The data link layer has one link as its whole world. It takes a packet from the network layer and prepares it to cross this cable, this fiber, or this radio. On the other end it checks the frame and hands the packet upward. It does not choose a route across the city. That is the router’s job, one layer up.",
    "People split the layer into two sublayers so the jobs stay separate. LLC, the logical link control, is the conversation with the network layer. It helps identify what kind of packet is inside, which is why you later see an EtherType. MAC, the media access control, puts on the local addresses and follows the rule for who may transmit on this medium.",
    "Three services show up in questions. Framing puts a start and an end on the bits so the receiver knows where the message is. Addressing says which NIC on this link should read it. Error detection uses the FCS trailer. Detection is not correction. A bad frame is dropped. The upper layer, if it is TCP, may send it again. Ethernet itself does not repair the payload.",
    "Say it in one breath. Layer 2 is node to node on one hop. Layer 3 is network to network. If the question is about a MAC address, a frame, or a collision on a cable, you are here."
  ], [
    "資料鏈路層的整個世界就是一條鏈路。它從網絡層取一個封包，準備好跨過這條銅纜、這條光纖或這段無線電。另一端它檢查訊框，再把封包向上交。它不選擇跨過整個城市的路徑。那是上面一層、路由器的工作。",
    "人們把這一層分成兩個子層，好讓工作分開。LLC，邏輯鏈路控制，是和網絡層的對話。它幫助辨認裡面是哪一種封包，所以你稍後會見到 EtherType。MAC，媒體存取控制，加上本地位址，並遵守這一種媒介上誰可以發送的規則。",
    "題目裡常出現三項服務。成框是為位元加上開始和結束，讓接收端知道訊息在哪裡。定址是說這一條鏈路上哪一張網卡應該讀它。錯誤偵測使用 FCS 標尾。偵測不是糾正。壞訊框會被丟棄。上面如果是 TCP，可能會再送一次。乙太網本身不修理載荷。",
    "用一口氣講完。第 2 層是一跳之內、節點到節點。第 3 層是網絡到網絡。題目提到 MAC 位址、訊框，或線上的碰撞，你就在這一層。"
  ], [
    "Data link layer 資料鏈路層，成個世界就係一條 link。佢由網絡層攞一個 packet，預備好跨過呢條銅線、呢條光纖，或者呢段無線電。另一邊佢檢查個 frame，再將個 packet 交上去。佢唔揀跨成個城市嘅路。嗰個係上面一層、router 嘅工作。",
    "人將呢一層分成兩個 sublayer，等份工分開。LLC，logical link control 邏輯鏈路控制，係同網絡層傾偈。佢幫手認裡面係邊種 packet，所以你遲啲會見到 EtherType。MAC，media access control 媒體存取控制，加上本地 address，並且跟呢種媒介上面邊個可以傳嘅規則。",
    "題目成日出三樣服務。Framing 成框，係為啲 bit 加開始同結束，等收嘅一方知道個訊息喺邊。Addressing 定址，係話呢一條線上邊張網卡應該讀佢。Error detection 錯誤偵測用 FCS 標尾。偵測唔係修正。壞 frame 會被掉。上面如果係 TCP，可能會再送一次。Ethernet 本身唔會整好個 payload。",
    "用一口氣講完。第 2 層係一跳之內、節點到節點。第 3 層係網絡到網絡。題目提到 MAC address、frame，或者線上嘅碰撞，你就喺呢一層。"
  ]);

  put("m06s02", [
    "A topology is the shape of the connections. Physical topology is the cables you can point at. Logical topology is the path the frames actually take, which is not always the same drawing. Early Ethernet looked like a star in the ceiling and still behaved like a shared bus. Today a switched star is usually a star in both senses.",
    "The shapes have exam names. A point-to-point link joins two devices. A star joins many devices to one central switch. A bus is one shared cable. A ring passes a token or a frame around a circle. A full mesh joins every device to every other device. The number of links in a full mesh of n devices is n times n minus 1, divided by 2. Four devices need six links. Do not answer n times n.",
    "The access method follows the shape. On a shared half-duplex segment, CSMA/CD listens, sends, and if it detects a collision it backs off and tries again. Wi-Fi uses CSMA/CA and tries to avoid the collision because it cannot hear every one. A full-duplex switch port gives each direction its own path, so CSMA/CD is not the method there.",
    "When the question shows a picture, name the physical shape first, then ask whether the medium is shared. Shared medium means an access method. A private full-duplex link does not take turns."
  ], [
    "拓撲是連接的形狀。實體拓撲是你指得到的線。邏輯拓撲是訊框真正走的路，兩張圖不一定相同。早期乙太網天花上看起來像星形，行為卻仍像一條共享匯流排。今天的交換星形，通常兩種意思都是星形。",
    "這些形狀有考試名稱。點對點連接兩部設備。星形把很多設備接到一部中央交換器。匯流排是一條共享的線。環形把訊框或令牌沿着圓圈傳遞。全網狀把每部設備接到其他每一部。n 部設備的全網狀連線數是 n 乘以 n 減 1，再除以 2。四部設備要六條線。不要答 n 乘 n。",
    "存取方法跟形狀走。共享的半雙工段使用 CSMA/CD：先聽、再發送，如果偵測到碰撞就退後再試。Wi-Fi 使用 CSMA/CA，盡量避開碰撞，因為它聽不到每一次。全雙工的交換器埠讓每個方向有自己的路徑，所以那裡不是用 CSMA/CD。",
    "題目給圖時，先說實體形狀，再問媒介是不是共享。共享媒介就有存取方法。一條私家的全雙工鏈路不用輪流。"
  ], [
    "Topology 拓撲就係接法嘅形狀。Physical topology 實體拓撲係你指得到嘅線。Logical topology 邏輯拓撲係 frame 真正行嘅路，兩張圖唔一定一樣。早期 Ethernet 天花上面睇落似星形，行為仲係好似一條共享 bus。今日嘅交換星形，通常兩種意思都係星形。",
    "呢啲形狀有考試名。Point-to-point 點對點接兩部機。Star 星形將好多部機接到一部中央 switch。Bus 匯流排係一條共享線。Ring 環形係將 frame 或者 token 沿住個圈傳。Full mesh 全網狀係每部機都接到其他每一部。n 部機嘅全網狀線數係 n 乘 n 減 1，再除以 2。四部機要六條線。唔好答 n 乘 n。",
    "存取方法跟形狀走。共享半雙工用 CSMA/CD：先聽、再傳，如果偵測到碰撞就退後再試。Wi-Fi 用 CSMA/CA，盡量避開碰撞，因為佢聽唔到每一次。全雙工 switch port 每個方向有自己條路，所以嗰度唔係用 CSMA/CD。",
    "題目畀圖，先講實體形狀，再問個媒介係咪共享。共享媒介先至有 access method。一條私家全雙工線唔使輪流。"
  ]);

  put("m06s03", [
    "A frame has three parts you can always name. The header comes first and carries the addresses and the type. The payload is the packet you are carrying, and the data link layer does not need to understand it. The trailer comes last. On Ethernet the trailer is the FCS, a checksum the receiver recomputes. If the numbers disagree, the frame is dropped.",
    "The header is rebuilt at every hop. The source MAC is the device sending on this link. The destination MAC is the device that should receive on this link. After a router, both of those addresses are different, because the next link is a different conversation. The payload, the IP packet, keeps the same destination IP when there is no address translation.",
    "Different media can use different frame formats. That is allowed. The router’s job is to peel one format off and put the next format on. A switch on one Ethernet LAN does not rewrite the frame just because it forwarded it. It reads the destination MAC and chooses a port.",
    "If a question asks what detects a damaged frame, say the FCS. If it asks what a switch uses to choose a port, say the destination MAC in the header. If it asks what stays the same across a router with no NAT, say the destination IP inside the payload."
  ], [
    "訊框有三部分，你永遠說得出名字。標頭在前，帶着位址和類型。載荷是你正在運的封包，資料鏈路層不必看懂它。標尾在最後。乙太網上標尾是 FCS，接收端會重算這個校驗。數字對不上，訊框就被丟棄。",
    "標頭在每一跳都會重建。來源 MAC 是這一條鏈路上正在發送的設備。目的 MAC 是這一條鏈路上應該接收的設備。經過路由器之後，這兩個位址都不同，因為下一條鏈路是另一段對話。載荷，也就是 IP 封包，在沒有位址轉換時保持同一個目的 IP。",
    "不同媒介可以用不同的訊框格式。這是允許的。路由器的工作就是拆掉一種格式，加上下一種格式。同一個乙太網區域網裡的交換器，不會因為轉發了訊框就改寫它。它讀目的 MAC，然後選一個埠。",
    "題目問什麼偵測損壞的訊框，答 FCS。問交換器用什麼選埠，答標頭裡的目的 MAC。問沒有 NAT 時什麼跨過路由器仍然不變，答載荷裡的目的 IP。"
  ], [
    "一個 frame 有三部分，你永遠講得出名。Header 標頭喺前面，帶住 address 同類型。Payload 載荷係你運緊嘅 packet，資料鏈路層唔使睇得明佢。Trailer 標尾喺最後。Ethernet 嘅標尾係 FCS，收嘅一方會重算呢個校驗。數字對唔上，個 frame 就會被掉。",
    "Header 每一跳都會重新起過。Source MAC 係呢一條線上正喺度傳嘅設備。Destination MAC 係呢一條線上應該收嘅設備。過咗 router 之後，呢兩個 address 都唔同，因為下一條線係另一段對話。Payload，即係個 IP packet，冇做地址轉換嘅時候，目的 IP 保持不變。",
    "唔同媒介可以用唔同嘅 frame 格式。呢個係准嘅。Router 嘅工作就係拆走一種格式，加上下一種。同一個 Ethernet LAN 入面嘅 switch，唔會因為轉發咗個 frame 就改寫佢。佢讀目的 MAC，然後揀一個 port。",
    "題目問咩偵測到壞 frame，答 FCS。問 switch 用咩揀 port，答 header 入面嘅目的 MAC。問冇 NAT 嘅時候咩樣跨過 router 都唔變，答 payload 入面嘅目的 IP。"
  ]);

  put("m07s01", [
    "An Ethernet frame, the part you are asked to label, starts with the destination MAC, then the source MAC, then the Type field, then the data, then the FCS. The preamble and the start-of-frame delimiter help the NIC find the beginning. They are not the fields you use to answer an addressing question.",
    "The Type field is the EtherType. It tells the receiver which network protocol sits inside. 0x0800 means IPv4. 0x86DD means IPv6. 0x0806 means ARP. Learn those three until you can write them without looking. A frame carrying IPv4 is not identified by port 80. Port 80 is inside TCP, two layers up.",
    "The data field carries the packet, typically from 46 bytes up to 1500 bytes of payload in ordinary Ethernet, and the whole frame on the wire has a minimum and a maximum so a receiver can tell a fragment from a real frame. You will not be asked to design a new frame. You will be asked which field holds the MAC, and which value means IPv6.",
    "Put the five exam fields in order on a card: destination MAC, source MAC, EtherType, data, FCS. Then write 0800, 86DD, and 0806 beside EtherType."
  ], [
    "考試要你標示的乙太網訊框，由目的 MAC 開始，然後是來源 MAC，然後是 Type 欄，然後是數據，然後是 FCS。前導碼和訊框起始定界符幫助網卡找到開頭。它們不是你用來答定址題的欄位。",
    "Type 欄就是 EtherType。它告訴接收端裡面是哪一種網絡協定。0x0800 是 IPv4。0x86DD 是 IPv6。0x0806 是 ARP。這三個練到不用看也能寫。運載 IPv4 的訊框不是靠埠 80 來辨認。埠 80 在 TCP 裡面，上面兩層。",
    "數據欄運載封包。普通乙太網的載荷通常由 46 位元組到 1500 位元組，線上的整個訊框也有最小和最大長度，接收端才分得出碎片和真正的訊框。你不會被要求設計一種新訊框。你會被問哪個欄放 MAC，以及哪個數值代表 IPv6。",
    "在卡片上按次序寫五個考試欄位：目的 MAC、來源 MAC、EtherType、數據、FCS。然後在 EtherType 旁邊寫 0800、86DD、0806。"
  ], [
    "考試要你標嘅 Ethernet frame，由目的 MAC 開始，跟住係來源 MAC，跟住係 Type 欄，跟住係 data，跟住係 FCS。Preamble 前導碼同 start-of-frame delimiter 係幫網卡搵到開頭。佢哋唔係你用來答定址題嘅欄。",
    "Type 欄就係 EtherType。佢話畀收嘅一方知裡面係邊種網絡協定。0x0800 係 IPv4。0x86DD 係 IPv6。0x0806 係 ARP。呢三個練到唔使望都寫到。載 IPv4 嘅 frame 唔係靠 port 80 認。Port 80 喺 TCP 入面，上面兩層。",
    "Data 欄載個 packet。普通 Ethernet 嘅 payload 通常由 46 byte 到 1500 byte，線上成個 frame 都有最短同最長，收嘅一方先分得出碎片同真正嘅 frame。你唔會被要求設計一種新 frame。你會被問邊個欄放 MAC，同埋邊個數係 IPv6。",
    "喺卡紙上面按次序寫五個考試欄：目的 MAC、來源 MAC、EtherType、data、FCS。跟住喺 EtherType 隔離寫 0800、86DD、0806。"
  ]);

  put("m07s02", [
    "A MAC address is 48 bits, written as twelve hexadecimal digits, often in pairs. The first 24 bits are the OUI, the organisationally unique identifier that identifies the manufacturer. The last 24 bits are assigned by that manufacturer so the whole address should be unique on the LAN. A burned-in address comes from the factory. A locally administered address is one an administrator or a virtual machine set by hand.",
    "Look at the least significant bit of the first octet to separate unicast from multicast. If that bit is 0, the address is unicast, one NIC. If that bit is 1, it is multicast, a group. The all-ones address, FF:FF:FF:FF:FF:FF, is the broadcast. Every NIC on the LAN must process a broadcast frame. That is why a broadcast storm hurts everyone on the segment.",
    "The next bit of that first octet, the U/L bit, says whether the address is universally unique or locally administered. You need this bit again when you build an IPv6 interface ID with EUI-64, because that method flips it. For Ethernet questions, the bit students mix up is the unicast-or-multicast bit, not the manufacturer name.",
    "Write one example until it is boring. 00:1A:2B:3C:4D:5E is unicast, because the first octet 00 ends in a zero bit. FF:FF:FF:FF:FF:FF is broadcast. A switch forwards the first toward one port once it has learned it. It floods the second out of every port except the one it arrived on."
  ], [
    "MAC 位址是 48 個位元，寫成十二個十六進位數字，通常兩個一組。前 24 個位元是 OUI，用來識別廠商。後 24 個位元由廠商分配，所以整個位址在區域網上應該是唯一的。燒錄位址來自工廠。本地管理位址是管理員或虛擬機器親手設定的。",
    "看第一個八位元組最低的那一個位元，就可以分開單播和多播。那個位元是 0，就是單播，一張網卡。那個位元是 1，就是多播，一組。全是 1 的位址 FF:FF:FF:FF:FF:FF 是廣播。區域網上每張網卡都要處理廣播訊框。所以廣播風暴會傷害這一段上的每一個人。",
    "第一個八位元組的下一個位元，U/L 位元，說明位址是全球唯一還是本地管理。用 EUI-64 做 IPv6 介面識別碼時你會再見到它，因為那個方法會把它翻轉。乙太網題目裡學生搞混的是單播或多播那個位元，不是廠商名字。",
    "寫一個例子寫到覺得悶。00:1A:2B:3C:4D:5E 是單播，因為第一個八位元組 00 的最低位元是 0。FF:FF:FF:FF:FF:FF 是廣播。交換器學會第一個之後，只朝一個埠轉發。第二個會從除了進來的埠以外的每個埠湧出去。"
  ], [
    "MAC address 係 48 個 bit，寫成十二個 hex 數字，通常兩個一組。頭 24 個 bit 係 OUI，用來認廠。尾 24 個 bit 由廠分配，所以成個 address 喺 LAN 上面應該係唯一。Burned-in address 係出廠燒低嘅。Locally administered address 係管理員或者虛擬機親手設嘅。",
    "睇第一個 octet 最低嗰個 bit，就可以分開 unicast 同 multicast。嗰個 bit 係 0，就係 unicast，一張網卡。嗰個 bit 係 1，就係 multicast，一組。全部係 1 嘅地址 FF:FF:FF:FF:FF:FF 係 broadcast 廣播。LAN 上面每張網卡都要處理廣播 frame。所以 broadcast storm 會整傷呢一段上面每一個人。",
    "第一個 octet 隔離嗰個 bit，叫 U/L bit，話你知個 address 係全球唯一定係本地管理。你用 EUI-64 砌 IPv6 interface ID 嗰陣會再見到佢，因為嗰個方法會將佢反轉。Ethernet 題目學生搞亂嘅係 unicast 定 multicast 嗰個 bit，唔係廠商個名。",
    "寫一個例子寫到悶。00:1A:2B:3C:4D:5E 係 unicast，因為第一個 octet 00 最低個 bit 係 0。FF:FF:FF:FF:FF:FF 係 broadcast。Switch 學識第一個之後，只朝一個 port 轉。第二個會由除咗入嚟嗰個 port 之外，每個 port 湧出去。"
  ]);

  put("m07s03", [
    "A switch does not ask a router where to send a frame. It keeps a MAC address table, a list of source MAC addresses and the port where each one was seen. The table is learned, not typed in. Every time a frame arrives, the switch looks at the source MAC and records that MAC on the arrival port. That is the whole learning rule.",
    "Forwarding uses the destination MAC, and there are three outcomes. If the destination is a known unicast, the frame goes out of that one port only. If the destination is unknown, the switch floods the frame out of every port except the one it came in on. It does not send the frame back out of the ingress port. Broadcasts and unknown unicasts are both flooded. That flood is how a quiet PC still receives an ARP request.",
    "Entries age out. If a laptop moves to another port, the next frame it sends teaches the new port. Until that happens, the switch may still aim at the old port. This is why a moved PC sometimes needs to speak once before other machines can find it again.",
    "Say the two directions separately, because exam answers swap them. Learn from the source. Forward by the destination. Unknown unicast is flooded, not dropped, and never back out of the port it arrived on."
  ], [
    "交換器不會問路由器訊框該送到哪裡。它保存一張 MAC 位址表，列出來源 MAC 和看見它的埠。這張表是學來的，不是人手打進去的。每次訊框到達，交換器看來源 MAC，把那個 MAC 記在進來的埠上。這就是整條學習規則。",
    "轉發用的是目的 MAC，有三種結果。目的地是已知單播，訊框只從那一個埠出去。目的地未知，交換器把訊框從除了進來的埠以外的每個埠湧出。它不會把訊框從進來的埠再送出去。廣播和未知單播都會被湧出。這個湧出就是為什麼一部安靜的電腦仍然收得到 ARP 請求。",
    "表項會老化。手提電腦搬到另一個埠，它下一個送出的訊框會教交換器新的埠。在那之前，交換器可能仍然指向舊埠。所以搬了位的電腦有時要先說一句，其他機器才再找得到它。",
    "兩個方向分開講，因為考試答案會把它們對調。向來源學習。按目的地轉發。未知單播是湧出，不是丟棄，也永不從進來的埠再送出去。"
  ], [
    "Switch 唔會問 router 個 frame 應該送去邊。佢保存一張 MAC address table，列出 source MAC 同見到佢嗰個 port。呢張表係學返嚟，唔係人手打入去。每次 frame 到達，switch 睇 source MAC，將嗰個 MAC 記喺入嚟嗰個 port。呢條就係成條學習規則。",
    "轉發用嘅係目的 MAC，有三種結果。目的地係已知 unicast，個 frame 只由嗰一個 port 出。目的地未知，switch 將個 frame 由除咗入嚟嗰個 port 之外每個 port 湧出。佢唔會將個 frame 由入嚟嗰個 port 再送出去。Broadcast 同未知 unicast 都會被湧出。呢下湧出就係點解一部靜靜地嘅電腦都收得到 ARP request。",
    "表項會老化。部 laptop 搬去另一個 port，佢下一個送出嘅 frame 會教 switch 個新 port。喺嗰陣之前，switch 可能仍然指住舊 port。所以搬咗位嘅電腦有時要先講一句，其他機先至再搵到佢。",
    "兩個方向分開講，因為考試答案會將佢哋對調。向 source 學習。按 destination 轉發。未知 unicast 係湧出，唔係掉棄，亦都永遠唔會由入嚟嗰個 port 再送出去。"
  ]);

  put("m07s04", [
    "A switch can forward in more than one way, and the difference is how much of the frame it reads before it starts sending. Store-and-forward reads the entire frame, checks the FCS, and only then forwards it. A bad frame is dropped here and does not waste the next link. This is the method you should name when the question says the switch checks for errors.",
    "Cut-through starts forwarding as soon as it has the destination MAC. Latency is lower. A damaged frame may already be leaving. Fragment-free waits for the first 64 bytes, enough to catch the most common collision fragment, and then forwards. Fast-forward is the cut-through idea under another name. If the question wants the lowest latency, say cut-through. If it wants error checking, say store-and-forward.",
    "Speed and duplex are negotiated, or they are set by hand. Both sides should agree. A duplex mismatch can leave the link light on. One side sends whenever it likes. The other side is still using CSMA/CD and sees late collisions and CRC errors. The user says the network is randomly slow. Auto-MDIX does not fix this. Auto-MDIX only swaps the pairs so a straight-through cable can connect like devices. Duplex is a separate setting.",
    "When you troubleshoot a slow switch port, look at speed, duplex, and error counters before you change IP addresses. A layer 1 mismatch looks like a layer 3 mystery only if you skip the counters."
  ], [
    "交換器可以用不止一種方法轉發，分別在於它讀了多少個訊框才開始送。儲存轉發讀完整個訊框，檢查 FCS，然後才轉發。壞訊框在這裡被丟棄，不會浪費下一條鏈路。題目說交換器檢查錯誤，你就要說這個方法。",
    "直通在讀到目的 MAC 之後就開始轉發。延遲更低。損壞的訊框可能已經在離開。無碎片轉發先等首 64 個位元組，足夠抓住最常見的碰撞碎片，然後才轉發。快速轉發是直通的另一個名字。題目要最低延遲，答直通。題目要檢查錯誤，答儲存轉發。",
    "速度和雙工可以自動協商，也可以人手設定。兩邊應該一致。雙工不匹配時連線燈仍然可以亮着。一邊想送就送。另一邊仍在用 CSMA/CD，於是見到晚期碰撞和 CRC 錯誤。用戶說網絡時快時慢。Auto-MDIX 修不了這個。它只對調線對，讓直通線可以連接相同設備。雙工是另一個設定。",
    "你排錯一個慢的交換器埠時，先看速度、雙工和錯誤計數，再改 IP 位址。如果你跳過計數器，第 1 層的不匹配會看起來像第 3 層的謎。"
  ], [
    "Switch 可以用不止一種方法轉發，分別喺佢讀咗幾多個 frame 先開始送。Store-and-forward 儲存轉發係讀完成個 frame，檢查 FCS，先至轉。壞 frame 喺呢度被掉，唔會浪費下一條線。題目話 switch 檢查錯誤，你就要講呢個方法。",
    "Cut-through 直通係讀到目的 MAC 就開始轉。延遲更低。壞 frame 可能已經喺度離開。Fragment-free 無碎片轉發係先等頭 64 個 byte，足夠捉住最常見嘅碰撞碎片，先至轉。Fast-forward 係直通嘅另一個名。題目要最低延遲，答 cut-through。題目要檢查錯誤，答 store-and-forward。",
    "速度同雙工可以自動協商，亦可以人手設。兩邊應該一致。雙工唔夾嘅時候連線燈可以仍然着。一邊想傳就傳。另一邊仲用緊 CSMA/CD，於是見到 late collision 同 CRC error。用戶話個網時快時慢。Auto-MDIX 修唔到呢樣。佢只係調線對，等直通線可以駁相同設備。雙工係另一個設定。",
    "你排錯一個慢嘅 switch port，先睇速度、雙工同錯誤計數，再改 IP address。你如果跳過啲計數器，第 1 層唔夾會睇落好似第 3 層嘅謎。"
  ]);

  put("m08s01", [
    "The network layer gives every host an address that still makes sense after the frame has been thrown away. IP is that address. A router reads it and chooses the next network. A switch never needed this layer to move a frame inside one LAN. The moment the destination is on another network, you are here.",
    "IP is connectionless and best-effort. Connectionless means the packet does not book a path before it leaves. Each packet is routed on its own. Best-effort means IP does not promise delivery, order, or a retry. If you need those promises, TCP adds them one layer up. Do not say the router guarantees the web page. The router forwards. The transport layer, or the application, notices a loss.",
    "Four jobs are enough for the questions. Addressing names the source and destination networks and hosts. Encapsulation takes a segment and adds an IP header, making a packet. Routing chooses the next hop. Decapsulation removes that header when the packet arrives. The router also decrements the hop count so a packet cannot circle forever.",
    "Keep the device with the layer. Switch: frame, MAC, one LAN. Router: packet, IP, between networks. Host: both, because it builds the packet and the frame."
  ], [
    "網絡層給每部主機一個位址，訊框被扔掉之後這個位址仍然有意義。IP 就是這個位址。路由器讀它，選擇下一個網絡。交換器在一個區域網裡搬運訊框，本來就不需要這一層。目的地在另一個網絡的那一刻，你就在這裡。",
    "IP 是無連接而且盡力而為。無連接是說封包離開前不先預訂一條路徑。每個封包各自被路由。盡力而為是說 IP 不承諾送達、次序或重試。如果你需要這些承諾，TCP 在上面一層加上它們。不要說路由器保證網頁一定到。路由器轉發。傳輸層或應用程式才會察覺遺失。",
    "四項工作就夠答題。定址說出來源和目的網絡與主機。封裝取一個數據段，加上 IP 標頭，變成封包。路由選擇下一跳。解封裝在封包到達時拆掉那個標頭。路由器也會把跳數減一，封包就不會永遠打圈。",
    "把設備和層放在一起。交換器：訊框、MAC、一個區域網。路由器：封包、IP、網絡之間。主機：兩者都有，因為它同時建立封包和訊框。"
  ], [
    "網絡層畀每部主機一個 address，個 frame 被掉咗之後呢個 address 仍然有意思。IP 就係呢個 address。Router 讀佢，揀下一個網絡。Switch 喺一個 LAN 裡面搬 frame，本來就唔使呢一層。目的地喺另一個網絡嗰一下，你就喺呢度。",
    "IP 係 connectionless 無連接，而且 best-effort 盡力而為。無連接即係個 packet 離開之前唔會先訂一條路。每個 packet 各自被路由。盡力而為即係 IP 唔承諾送到、次序，或者重試。你如果需要呢啲承諾，TCP 喺上面一層加上佢哋。唔好話 router 保證個網頁一定到。Router 係轉發。傳輸層或者個 app 先至會察覺唔見咗。",
    "四項工作就夠答題。定址講來源同目的網絡同主機。封裝攞一個 segment，加個 IP header，變成 packet。路由揀下一跳。解封裝係 packet 到咗就拆走個 header。Router 亦都會將跳數減一，個 packet 就唔會永遠打圈。",
    "將設備同層放埋一齊。Switch：frame、MAC、一個 LAN。Router：packet、IP、網絡之間。Host：兩個都有，因為佢同時起 packet 同 frame。"
  ]);

  put("m08s02", [
    "An IPv4 header is the label on the packet. The fields the exam actually uses are smaller than the whole diagram. Version is 4. The source and destination addresses are the reason the header exists. Time to Live, the TTL, is a hop counter. The Protocol field says what is inside: 6 means TCP, 17 means UDP, 1 means ICMP. The header checksum covers the header only, not the data.",
    "TTL is the field that stops a loop. Every router subtracts at least one. When a router sees 0, it drops the packet and can send an ICMP Time Exceeded message back to the source. Traceroute works by sending packets with TTL 1, then 2, then 3, and listening for those messages. If you say traceroute reads the routing table of every router in the world, you have the tool backwards.",
    "Other fields matter when the packet is too big. Identification, flags, and fragment offset let a router split a packet. The total length says how big this packet is. You rarely calculate them by hand. You do need to know that fragmentation is an IPv4 header job, and that the Protocol number is not a TCP port. Port 80 and protocol 6 can both be true for the same web packet. They live in different headers.",
    "Write a five-line label: version 4, source IP, destination IP, TTL, protocol 6 or 17 or 1. That label answers most IPv4 header questions."
  ], [
    "IPv4 標頭是封包上的標籤。考試真正用到的欄位比整張圖少。版本是 4。來源和目的位址是標頭存在的原因。存活時間 TTL 是一個跳數計數器。協定欄說明裡面是什麼：6 是 TCP，17 是 UDP，1 是 ICMP。標頭校驗只覆蓋標頭，不覆蓋數據。",
    "TTL 是阻止迴圈的欄位。每部路由器至少減 1。路由器見到 0，就丟棄封包，並且可以向來源送一個 ICMP 逾時訊息。Traceroute 的做法是先送 TTL 為 1 的封包，然後 2，然後 3，並聽那些訊息。如果你說 traceroute 會讀世界上每部路由器的路由表，你把這個工具理解反了。",
    "封包太大時，其他欄位才重要。識別碼、旗標和片段偏移讓路由器拆開封包。總長度說明這個封包有多大。你很少用手計算它們。你要知道分片是 IPv4 標頭的工作，以及協定號碼不是 TCP 埠。同一個網頁封包可以同時是埠 80 和協定 6。它們住在不同的標頭。",
    "寫一張五行標籤：版本 4、來源 IP、目的 IP、TTL、協定 6 或 17 或 1。這張標籤答得了大部分 IPv4 標頭題。"
  ], [
    "IPv4 header 係個 packet 上面張標籤。考試真正用到嘅欄，少過成張圖。Version 係 4。來源同目的 address 係個 header 存在嘅原因。TTL，time to live，係一個跳數計數器。Protocol 欄話你知裡面係咩：6 係 TCP，17 係 UDP，1 係 ICMP。Header checksum 只覆蓋個 header，唔覆蓋 data。",
    "TTL 係阻止打圈嘅欄。每部 router 至少減 1。Router 見到 0，就掉個 packet，並且可以向來源送一個 ICMP time exceeded。Traceroute 嘅做法係先送 TTL 等於 1 嘅 packet，跟住 2，跟住 3，然後聽嗰啲訊息。你如果話 traceroute 會讀世界上每部 router 嘅路由表，你將呢個工具理解反咗。",
    "Packet 太大嗰陣，其他欄先至緊要。Identification、flags、fragment offset 等 router 拆開個 packet。Total length 話呢個 packet 有幾大。你好少用手計佢哋。你要知道分片係 IPv4 header 嘅工作，同埋 protocol number 唔係 TCP port。同一個網頁 packet 可以同時係 port 80 同 protocol 6。佢哋住喺唔同嘅 header。",
    "寫一張五行標籤：version 4、來源 IP、目的 IP、TTL、protocol 6 或者 17 或者 1。呢張標籤答到大部分 IPv4 header 題。"
  ]);

  put("m08s03", [
    "An IPv6 header is a fixed 40 bytes. That fixed size is the design point. Routers do not hunt through optional fields in the main header. Version is 6. Traffic Class and Flow Label support quality and a flow. Payload Length says how much follows the header. Next Header says what comes next, the same job as the IPv4 Protocol field. Hop Limit is the TTL. Then come the 128-bit source and destination.",
    "There is no header checksum in IPv6. Link layers already check the frame, and dropping the checksum keeps the router’s work smaller. Do not invent a checksum field because you remember IPv4. Fragmentation is also not a router’s everyday job. The source is expected to learn the path size and fragment itself, using an extension header if it must.",
    "Next Header can point at TCP, UDP, ICMPv6, or an extension header. Extension headers are chained. You will not parse a hex dump. You will say that Hop Limit stops loops, Next Header identifies the passenger, and the addresses are 128 bits.",
    "Compare the two headers in one sentence. IPv4 has a variable header, a checksum, and a Protocol field. IPv6 has a 40-byte header, no checksum, a Next Header field, and a Hop Limit."
  ], [
    "IPv6 標頭固定是 40 個位元組。這個固定長度就是設計重點。路由器不用在主標頭裡尋找可選欄位。版本是 6。Traffic Class 和 Flow Label 支援服務品質和一條流。Payload Length 說明標頭後面有多少。Next Header 說明接下來是什麼，和 IPv4 的協定欄同一份工作。Hop Limit 就是 TTL。然後是 128 位元的來源和目的。",
    "IPv6 沒有標頭校驗。鏈路層已經檢查訊框，拿掉校驗可以減少路由器的工作。不要因為記得 IPv4 就發明一個校驗欄。分片也不是路由器的日常工作。來源應該先知道路徑能承載的大小，必要時用延伸標頭自己分片。",
    "Next Header 可以指向 TCP、UDP、ICMPv6，或一個延伸標頭。延伸標頭可以串起來。你不會去解析一堆十六進位。你會說 Hop Limit 阻止迴圈，Next Header 辨認乘客，位址是 128 位元。",
    "用一句比較兩個標頭。IPv4 的標頭長度可變，有校驗，有協定欄。IPv6 是 40 位元組標頭，沒有校驗，有 Next Header，有 Hop Limit。"
  ], [
    "IPv6 header 固定係 40 個 byte。呢個固定長度就係設計重點。Router 唔使喺主 header 入面搵可選欄。Version 係 6。Traffic Class 同 Flow Label 支援服務品質同一條 flow。Payload Length 話 header 後面有幾多。Next Header 話跟住係咩，同 IPv4 嘅 Protocol 欄同一份工。Hop Limit 就係 TTL。跟住係 128 bit 嘅來源同目的。",
    "IPv6 冇 header checksum。鏈路層已經檢查個 frame，拿走校驗可以減少 router 嘅工作。唔好因為記得 IPv4 就發明一個校驗欄。分片亦都唔係 router 嘅日常工作。來源應該先知道條路承載到幾大，有需要先用 extension header 自己分片。",
    "Next Header 可以指向 TCP、UDP、ICMPv6，或者一個 extension header。Extension header 可以串埋。你唔會去解析一堆 hex。你會講 Hop Limit 阻止打圈，Next Header 認個乘客，address 係 128 bit。",
    "用一句比較兩個 header。IPv4 個 header 長度可變，有 checksum，有 Protocol 欄。IPv6 係 40 byte header，冇 checksum，有 Next Header，有 Hop Limit。"
  ]);

  put("m08s04", [
    "Before a host transmits, it makes a routing decision of its own. It looks at the destination IP and its own mask. Same subnet means the destination is on-link. The next hop is the destination itself, so the frame will use the destination’s MAC. A different subnet means the host sends the frame to its default gateway. The packet’s destination IP stays the server. Only the frame’s MAC changes.",
    "The host can only use a gateway that sits in its own subnet. 192.168.1.10 with mask 255.255.255.0 cannot use 10.0.0.1 as a gateway, because 10.0.0.1 is not on-link. The host would need a MAC for an address it cannot reach in one frame. That is the wrong-gateway fault you will meet again in the bookshop and in the troubleshooting module.",
    "A host has a small routing table even when nobody configured static routes. One entry says its own subnet is connected. One entry, 0.0.0.0/0 or ::/0, points at the default gateway. If the gateway entry is missing, local pings still work and everything outside fails.",
    "Order the tests the way the host thinks. Can I reach my own address? Can I reach another host in my subnet? Can I reach my gateway? Can I reach a numeric address beyond the gateway? A name comes last, because a name needs DNS after the path already works."
  ], [
    "主機發送之前，自己先做一個路由決定。它看目的 IP 和自己的遮罩。同一個子網絡，目的地就在鏈路上。下一跳就是目的地本身，訊框會用目的地的 MAC。不同的子網絡，主機把訊框送到預設閘道。封包的目的 IP 仍然是伺服器。變的只是訊框的 MAC。",
    "主機只能使用坐在自己子網絡裡的閘道。192.168.1.10 配遮罩 255.255.255.0，不能用 10.0.0.1 做閘道，因為 10.0.0.1 不在鏈路上。主機需要一個它無法放進一個訊框的位址的 MAC。這就是你在書店和排錯課題會再遇到的錯誤閘道。",
    "就算沒有人設定靜態路由，主機也有一張小路由表。一項說自己的子網絡是直連。一項 0.0.0.0/0 或 ::/0 指向預設閘道。閘道那一項不見了，本地 ping 仍然成功，外面的一切都失敗。",
    "按主機的想法排列測試。我到不到自己的位址？我到不到同一個子網絡的另一部主機？我到不到閘道？我到不到閘道以外的一個數字位址？名稱留到最後，因為路徑通了之後才輪到 DNS。"
  ], [
    "部主機傳嘢之前，自己先做一個路由決定。佢睇目的 IP 同自己個 mask。同一個 subnet，目的地就喺條 link 上。下一跳就係目的地本身，個 frame 會用目的地個 MAC。唔同 subnet，部主機將個 frame 送去 default gateway。個 packet 嘅目的 IP 仍然係部 server。變嘅只係個 frame 嘅 MAC。",
    "部主機只可以用坐喺自己 subnet 入面嘅閘道。192.168.1.10 配 mask 255.255.255.0，唔可以用 10.0.0.1 做閘道，因為 10.0.0.1 唔喺條 link 上。部主機需要一個佢放唔入一個 frame 嘅 address 嘅 MAC。呢個就係你喺書店同排錯課題會再遇到嘅錯閘道。",
    "就算冇人設靜態路由，部主機都有一張細路由表。一項話自己個 subnet 係直連。一項 0.0.0.0/0 或者 ::/0 指向預設閘道。閘道嗰一項唔見咗，本地 ping 仍然得，外面全部失敗。",
    "按部主機嘅想法排測試。我到唔到自己個 address？我到唔到同一個 subnet 另一部主機？我到唔到閘道？我到唔到閘道外面一個數字 address？個名留到最後，因為條路通咗先至輪到 DNS。"
  ]);

  put("m08s05", [
    "A router’s routing table is the list it trusts when a packet arrives. You display it with show ip route. A connected route, marked C, appears when an interface has an address and is up. A local route, marked L, is the router’s own address, a /32. A static route, marked S, is one you typed. A default route is the static route to 0.0.0.0/0. Later courses add OSPF and other codes. In this course, C, L, and S are the ones you must read.",
    "When several routes match, the longest prefix wins. A packet to 192.168.10.77 matches 192.168.10.0/24 and also matches 0.0.0.0/0. The /24 is longer, so it wins. Longest match is not the same as the lowest administrative distance. Administrative distance chooses between two sources that offer the same prefix. Longest match chooses between different prefixes. If the question shows two different lengths, say longest match.",
    "A connected network disappears when the interface goes down. The router will not keep advertising a LAN it can no longer reach. A static default route points outside: ip route 0.0.0.0 0.0.0.0 and then the next hop. That command is the router’s gateway. It is not the command you type on a PC, and it is not ip default-gateway on a layer 2 switch.",
    "Read a table from the most specific line to the least specific. Connected and local tell you what this router is. The default tells you where everything else goes. If there is no match at all, the packet is dropped."
  ], [
    "路由器的路由表是封包到達時它信任的清單。你用 show ip route 顯示它。介面有位址而且是 up，就出現一條直連路由，標記是 C。本地路由標記是 L，是路由器自己的位址，一條 /32。靜態路由標記是 S，是你打進去的。預設路由是通往 0.0.0.0/0 的靜態路由。後面的課程才加 OSPF 和其他代碼。這一課你必須讀得懂 C、L 和 S。",
    "幾條路由都匹配時，最長的前綴勝出。去 192.168.10.77 的封包同時匹配 192.168.10.0/24 和 0.0.0.0/0。/24 更長，所以它勝出。最長匹配和管理距離不是同一件事。管理距離是在兩個來源提供同一個前綴時做選擇。最長匹配是在不同前綴之間做選擇。題目給出兩個不同長度，就答最長匹配。",
    "介面 down 了，直連網絡會消失。路由器不會繼續宣稱一個它已經到不了的區域網。靜態預設路由指向外面：ip route 0.0.0.0 0.0.0.0，然後是下一跳。這條指令是路由器的閘道。它不是你在電腦上打的指令，也不是第二層交換器上的 ip default-gateway。",
    "由表中最具體的一行讀到最不具體的一行。直連和本地告訴你這部路由器是誰。預設路由告訴你其他一切去哪裡。完全沒有匹配，封包就被丟棄。"
  ], [
    "Router 張 routing table 係 packet 到咗佢信嘅清單。你用 show ip route 顯示佢。個介面有 address 而且係 up，就出現一條直連路由，標記係 C。本地路由標記係 L，係部 router 自己個 address，一條 /32。靜態路由標記係 S，係你打入去嘅。預設路由係去 0.0.0.0/0 嘅靜態路由。後面嘅課程先至加 OSPF 同其他代碼。呢一課你一定要睇得明 C、L 同 S。",
    "幾條路由都中，最長嘅 prefix 贏。去 192.168.10.77 嘅 packet 同時中 192.168.10.0/24 同 0.0.0.0/0。/24 更長，所以佢贏。Longest match 最長匹配同 administrative distance 管理距離唔係同一件事。管理距離係兩個來源提供同一個 prefix 嗰陣先揀。最長匹配係喺唔同 prefix 之間揀。題目畀兩個唔同長度，就答最長匹配。",
    "個介面 down 咗，直連網絡會消失。Router 唔會繼續話自己到得到一個佢已經去唔到嘅 LAN。靜態預設路由指向外面：ip route 0.0.0.0 0.0.0.0，跟住係下一跳。呢條指令係部 router 嘅閘道。佢唔係你喺電腦打嘅指令，亦都唔係第 2 層 switch 上面嘅 ip default-gateway。",
    "由張表最具體嗰行讀到最唔具體嗰行。直連同本地話你知呢部 router 係邊個。預設路由話你知其他嘢去邊。完全冇匹配，個 packet 就會被掉。"
  ]);

  put("m09s01", [
    "A packet needs an IP address to cross networks. A frame needs a MAC address to cross one link. Neither address replaces the other. The destination IP is the final host. The destination MAC is only the next device on this cable. Students who treat them as two names for the same thing cannot explain a router.",
    "Walk a packet from a staff PC to a server on the internet. The PC builds a packet with its own IP as the source and the server’s IP as the destination. The server is not in the staff subnet, so the frame uses the router’s MAC as the destination. The router throws that frame away, reads the same destination IP, and builds a new frame for the next link. Without NAT, the destination IP is still the server. The MAC addresses are new.",
    "On the way back, the server does the same thing in reverse. Its packet uses the staff PC’s IP as the destination, or the public address if NAT is in the path. Each hop still has its own MAC pair. If you capture on the server’s LAN, you will not see the staff PC’s MAC. You will see the last router’s MAC.",
    "Two sentences close the topic. IP identifies the ends. MAC identifies the current hop. Same subnet: resolve the destination. Other subnet: resolve the gateway."
  ], [
    "封包需要 IP 位址才能跨過網絡。訊框需要 MAC 位址才能跨過一條鏈路。兩個位址不能互相取代。目的 IP 是最終的主機。目的 MAC 只是這條線上的下一部設備。把它們當成同一個東西的兩個名字，就解釋不了路由器。",
    "由一部員工電腦走到互聯網上的伺服器。電腦建立封包，來源是自己的 IP，目的是伺服器的 IP。伺服器不在員工子網絡，所以訊框用路由器的 MAC 做目的。路由器扔掉那個訊框，讀同一個目的 IP，為下一條鏈路建立新訊框。沒有 NAT 時，目的 IP 仍然是伺服器。MAC 位址是新的。",
    "回來的時候，伺服器做相反的事。它的封包用員工電腦的 IP 做目的，如果路徑上有 NAT，就用那個公共位址。每一跳仍然有自己的一對 MAC。你在伺服器的區域網抓包，不會看見員工電腦的 MAC。你會看見最後一部路由器的 MAC。",
    "兩句講完。IP 識別兩端。MAC 識別現在這一跳。同一個子網絡：解析目的地。其他子網絡：解析閘道。"
  ], [
    "Packet 要有 IP address 先至跨得到網絡。Frame 要有 MAC address 先至跨得到一條線。兩個 address 唔可以互相取代。目的 IP 係最終嗰部主機。目的 MAC 只係呢條線上嘅下一部機。你將佢哋當成同一樣嘢嘅兩個名，就解釋唔到 router。",
    "由一部員工電腦行去互聯網上嘅 server。部電腦起個 packet，來源係自己個 IP，目的係 server 個 IP。Server 唔喺員工 subnet，所以個 frame 用 router 個 MAC 做目的。Router 掉咗個 frame，讀同一個目的 IP，為下一條線起一個新 frame。冇 NAT 嘅時候，目的 IP 仍然係部 server。MAC address 係新嘅。",
    "返嚟嗰陣，server 做相反嘅事。佢個 packet 用員工電腦個 IP 做目的；如果條路有 NAT，就用嗰個公共 address。每一跳仍然有自己一對 MAC。你喺 server 個 LAN 抓包，唔會見到員工電腦個 MAC。你會見到最後一部 router 個 MAC。",
    "兩句講完。IP 認兩端。MAC 認而家呢一跳。同一個 subnet：解析目的地。其他 subnet：解析閘道。"
  ]);

  put("m09s02", [
    "ARP answers one question: which MAC belongs to this IPv4 address on my LAN? The host looks in its ARP cache first. If the address is missing, it sends an ARP request. The request is a broadcast. The destination MAC is FF:FF:FF:FF:FF:FF, so every host on the LAN hears it. The request says: who has this IP? The owner answers with an ARP reply, and that reply is unicast, back to the asker.",
    "The cache is why the second packet is faster to build. On a PC you look at it with arp -a. Entries time out. A PC that just changed its NIC, or a router that just moved, may be remembered wrongly until the entry ages out or a new reply arrives. You are not expected to clear a cache as the first step of every fault. You are expected to know the command and what it shows.",
    "ARP does not cross a router. A router does not forward a broadcast ARP request onto the next network. That is why the host never ARPs for a remote server. It ARPs for the gateway, the only next device it can reach in one broadcast domain. If two PCs on the same switch can ping each other, ARP between them works. If neither can leave the LAN, look at the gateway, not at ARP as a global directory.",
    "The EtherType is 0x0806. The request is broadcast. The reply is unicast. The table is the ARP cache. The boundary is the local link."
  ], [
    "ARP 回答一個問題：我這個區域網上，哪一個 MAC 屬於這個 IPv4 位址？主機先看自己的 ARP 快取。沒有這個位址，它就送一個 ARP 請求。請求是廣播。目的 MAC 是 FF:FF:FF:FF:FF:FF，所以區域網上每部主機都聽得見。請求說：誰擁有這個 IP？擁有者用 ARP 回覆回答，而回覆是單播，回到發問的人。",
    "有了快取，第二個封包才建得更快。在電腦上用 arp -a 查看。表項會逾時。剛換了網卡的電腦，或剛搬了位的路由器，在表項老化或新回覆到達之前，可能被記錯。你不用把清除快取當成每個故障的第一步。你要知道這條指令和它顯示什麼。",
    "ARP 不跨越路由器。路由器不會把廣播的 ARP 請求轉到下一個網絡。所以主機永遠不會向遠端伺服器做 ARP。它向閘道做 ARP，因為閘道是它在一個廣播域裡到得了的下一部設備。同一部交換器上的兩部電腦可以互 ping，它們之間的 ARP 就是通的。如果兩部都離不開區域網，看閘道，不要把 ARP 當成全球目錄。",
    "EtherType 是 0x0806。請求是廣播。回覆是單播。那張表是 ARP 快取。邊界是本地鏈路。"
  ], [
    "ARP 答一個問題：我呢個 LAN 上面，邊個 MAC 屬於呢個 IPv4 address？部主機先睇自己個 ARP cache。冇呢個 address，佢就送一個 ARP request。Request 係廣播。目的 MAC 係 FF:FF:FF:FF:FF:FF，所以 LAN 上面每部主機都聽得見。個 request 話：邊個有呢個 IP？個主人用 ARP reply 答，而個 reply 係 unicast，返去問嘅人。",
    "有咗 cache，第二個 packet 先至起得更快。喺電腦用 arp -a 睇。表項會逾時。剛換咗網卡嘅電腦，或者剛搬咗位嘅 router，喺表項老化或者新 reply 到之前，可能被記錯。你唔使將清 cache 當成每個故障嘅第一步。你要知道呢條指令同佢顯示咩。",
    "ARP 唔跨 router。Router 唔會將廣播嘅 ARP request 轉去下一個網絡。所以部主機永遠唔會向遠端 server 做 ARP。佢向閘道做 ARP，因為閘道先至係佢喺一個廣播域到得到嘅下一部機。同一部 switch 上兩部電腦 ping 到對方，佢哋之間嘅 ARP 就係通嘅。如果兩部都離唔開個 LAN，睇閘道，唔好將 ARP 當成全球目錄。",
    "EtherType 係 0x0806。Request 係廣播。Reply 係單播。嗰張表係 ARP cache。邊界係本地嗰條 link。"
  ]);

  put("m09s03", [
    "IPv6 does not use ARP, and it does not use broadcast. Neighbor Discovery, built on ICMPv6, does the local jobs. A host that needs a neighbor’s MAC sends a Neighbor Solicitation. The neighbor answers with a Neighbor Advertisement. The solicitation goes to a solicited-node multicast address, not to every device on the LAN. That is the design reason IPv6 dropped broadcast.",
    "Routers are found the same way. A host sends a Router Solicitation. Routers answer with a Router Advertisement. The advertisement can carry the prefix, the flags for address configuration, and the router’s link-local address, which often becomes the host’s default gateway. All-nodes multicast is ff02::1. All-routers multicast is ff02::2. A router joins the second. Every IPv6 host joins the first.",
    "Duplicate Address Detection uses a Neighbor Solicitation too. Before a host keeps an address, it asks whether anyone else already has it. Silence means the address is free. This matters for SLAAC, because the host invented part of the address itself.",
    "Four names are enough. NS and NA replace the ARP request and reply. RS and RA find the router and the prefix. ff02::1 is everyone on the link. ff02::2 is the routers. There is no IPv6 broadcast address to memorize."
  ], [
    "IPv6 不用 ARP，也不用廣播。鄰居發現建在 ICMPv6 上，負責本地的工作。主機需要鄰居的 MAC 時，送出鄰居請求 NS。鄰居用鄰居通告 NA 回答。請求送到一個被請求節點的多播位址，不是送到區域網上的每一部設備。這就是 IPv6 放棄廣播的設計原因。",
    "找路由器也是同一套方法。主機送出路由器請求 RS。路由器用路由器通告 RA 回答。通告可以帶着前綴、位址設定的旗標，以及路由器的鏈路本地位址，那個位址常常變成主機的預設閘道。所有節點多播是 ff02::1。所有路由器多播是 ff02::2。路由器加入第二個。每部 IPv6 主機加入第一個。",
    "重複位址偵測也使用鄰居請求。主機保留一個位址之前，先問有沒有人已經擁有它。沒有回應代表位址可用。這對 SLAAC 很重要，因為主機自己發明了位址的一部分。",
    "四個名字就夠。NS 和 NA 取代 ARP 請求和回覆。RS 和 RA 尋找路由器和前綴。ff02::1 是鏈路上的每一個節點。ff02::2 是路由器。沒有一個 IPv6 廣播位址需要背。"
  ], [
    "IPv6 唔用 ARP，亦都唔用 broadcast。Neighbor Discovery 鄰居發現建喺 ICMPv6 上面，負責本地嘅工作。部主機需要隔離部機個 MAC，就送 Neighbor Solicitation，NS。隔離用 Neighbor Advertisement，NA，嚟答。個請求送到一個 solicited-node multicast address，唔係送到 LAN 上面每一部機。呢個就係 IPv6 放棄廣播嘅設計原因。",
    "搵 router 都係同一套。部主機送 Router Solicitation，RS。Router 用 Router Advertisement，RA，嚟答。個通告可以帶住 prefix、設地址嘅旗，同埋部 router 嘅 link-local address。嗰個 address 成日變成部主機嘅 default gateway。所有節點 multicast 係 ff02::1。所有 router multicast 係 ff02::2。Router 會加入第二個。每部 IPv6 主機加入第一個。",
    "Duplicate Address Detection 重複地址偵測都係用 NS。部主機保留一個 address 之前，先問有冇人已經有佢。冇回應即係個 address 可以用。呢樣對 SLAAC 好緊要，因為部主機自己發明咗地址一部分。",
    "四個名就夠。NS 同 NA 取代 ARP request 同 reply。RS 同 RA 搵 router 同 prefix。ff02::1 係條 link 上面每一個節點。ff02::2 係啲 router。冇一個 IPv6 廣播地址要你背。"
  ]);
})();

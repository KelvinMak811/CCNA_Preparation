(function () {
  const L = window.CCNA_LECTURE = window.CCNA_LECTURE || {};
  const put = (id, en, zh, yue) => { L[id] = { en, zh, yue }; };

  put("m01s01", [
    "Start with something you already do. You tap a food app on a Sunday. That phone is a host: any device that sends or receives data. The order is just data. It leaves the phone, crosses the home Wi-Fi, the home router, your ISP, and arrives at the restaurant system. Those hosts, linked so they can exchange data, are a network.",
    "You only see the app. The network's job is not to look pretty. Its job is to deliver the data to the right host. If the phone is fine and the order never arrives, the failure is on the path. Restarting the app does not repair a broken link.",
    "The internet is not one giant cable and it is not the Wi-Fi in one cafe. The exam sentence is: a worldwide collection of interconnected networks. The cafe is one LAN, one local piece. Your home is another. The ISP joins those pieces to other networks.",
    "Remember the words with the story. Host: the phone, the till, the camera, the server. Network: hosts that can exchange data. Internet: many networks joined together. When the question says worldwide collection, choose the internet, not a single shop Wi-Fi."
  ], [
    "由一件你已經會做的事講起。星期日你在外賣程式按一下。那部手機是主機：任何會發送或接收數據的設備都是主機。訂單只是數據。它離開手機，經過家居 Wi-Fi、家居路由器、互聯網供應商，到達餐廳系統。這些可以互相交換數據的主機，就是一個網絡。",
    "你看見的只是應用程式。網絡的工作不是好看。它的工作是把數據送到正確的主機。手機沒壞、訂單卻到不了，故障在路徑上。重新開啟應用程式，修不好一條斷了的路。",
    "互聯網不是一條巨大的線，也不是一間咖啡店的 Wi-Fi。考試要的那一句是：全球互相連接的網絡的集合。咖啡店是一個區域網，只是本地的一塊。你家是另一塊。互聯網供應商把這些塊接到其他網絡。",
    "用這個故事記住用詞。主機：手機、收銀機、鏡頭、伺服器。網絡：可以交換數據的主機。互聯網：很多網絡接在一起。題目說全世界的集合，就選互聯網，不要選一間店的 Wi-Fi。"
  ], [
    "好，我哋由一件你日日都做嘅事講起。星期日你喺屋企用手機叫外賣，撳個掣。部手機就係一部 host，主機，即係任何會傳或者收資料嘅機。張訂單其實只係一堆 data。佢由手機走，經過屋企 Wi-Fi、部 router、你嘅互聯網供應商，先至到餐廳個系統。呢班機可以互相傳資料，咁就叫做一個 network，網絡。",
    "你眼前見到嘅係個 app。個 app 靚唔靚，唔關網絡事。網絡嘅工作淨係將啲資料送到正確嗰部機。所以如果你部手機冇壞，訂單又唔見咗，你要懷疑條路，唔好以為 restart 個 app 就搞得掂。",
    "互聯網唔係一條好大嘅神仙線，亦都唔係茶餐廳入面個 Wi-Fi。考試最鍾意呢句：a worldwide collection of interconnected networks，即係全世界好多網絡接埋一齊。茶餐廳係一個 LAN，區域網，只係本地一小塊。你屋企係另一塊。ISP，即係互聯網供應商，先至將呢啲塊接去其他網絡。",
    "你記住三個字就得。Host 係手機、收銀機、鏡頭、server。Network 係一班可以傳資料嘅主機。Internet 係好多網絡接埋。題目一講 worldwide、全世界，就揀互聯網，千祈唔好揀一間舖嘅 Wi-Fi。"
  ]);

  put("m01s02", [
    "Every network drawing has only three kinds of things, and the exam will mix up their jobs if you let it. End devices create or use the data: a PC, a phone, a printer, a camera, a till. Intermediary devices move that data between hosts. Media are the paths the bits travel on: copper, fiber, or radio.",
    "Client and server are roles, not two species of computer. The client asks. The server answers. The same PC is a client when you open a web page and can be a server when a classmate copies a file from it. Do not tick a picture of a tower PC and assume it can only be a server.",
    "Learn the intermediaries by what they forward. A switch connects devices on one local network and forwards Ethernet frames. A router connects different networks and forwards IP packets. An access point lets Wi-Fi clients reach the wired side. A firewall decides which traffic may pass.",
    "Walk a Mong Kok bookshop once. The till and the card reader are end devices. The little switch under the counter is an intermediary. The cable between them is the medium. The shop router is the intermediary that can reach the bank. If a question asks who creates the data, it is the till, not the switch."
  ], [
    "每張網絡圖其實只有三類東西，考試會故意把牠們的工作調亂。終端設備產生或使用數據：電腦、手機、打印機、鏡頭、收銀機。中介設備在主機之間搬運數據。媒介是位元走的路：銅纜、光纖或無線電波。",
    "客戶端和伺服器是角色，不是兩種生物。客戶端提出要求，伺服器回答。同一部電腦開網頁時是客戶端，同學來抄檔案時它可以是伺服器。不要看見一部直立電腦就假設它只能做伺服器。",
    "用「牠轉發什麼」來記中介設備。交換器連接同一個本地網絡，轉發乙太網訊框。路由器連接不同網絡，轉發 IP 封包。接入點讓 Wi-Fi 客戶端接到有線那邊。防火牆決定哪些流量可以通過。",
    "走一遍旺角書店。收銀機和讀卡機是終端。櫃檯下的小交換器是中介設備。中間那條線是媒介。書店的路由器是能夠到達銀行的中介設備。題目問誰產生數據，答案是收銀機，不是交換器。"
  ], [
    "每一張網絡圖，其實淨係得三類嘢。考試就係想你將佢哋嘅工作調亂。終端設備係產生或者用緊啲資料嘅：電腦、手機、打印機、鏡頭、收銀機。中介設備係喺主機同主機之間搬資料。媒介就係啲 bit 行嘅路：銅線、光纖，或者無線電波。",
    "Client 同 server 係角色，唔係兩種機。Client 係開口要求嗰個，server 係答你嗰個。同一部電腦，你開網頁嗰陣係 client；同學過嚟抄檔，佢又可以做 server。唔好見到一部大機箱就當佢永遠只可以做伺服器。",
    "中介設備你要記佢轉發咩。Switch 交換器連接同一個本地網絡，轉發 Ethernet frame 訊框。Router 路由器連接唔同網絡，轉發 IP packet 封包。Access point 係畀 Wi-Fi 嘅機接到有線嗰邊。Firewall 防火牆決定邊啲流量過得。",
    "我哋行一次旺角書店。收銀機同讀卡機係終端。櫃檯底下部 switch 係中介。中間條線係媒介。舖頭部 router 先至係去到銀行嗰個中介。題目問邊個產生資料，答收銀機，唔好答 switch。"
  ]);

  put("m01s03", [
    "A topology is how the devices and links are arranged. A diagram is a picture of that arrangement, drawn with simple icons so another person can understand the cabinet without opening it. Physical topology is where the cables actually sit. Logical topology is how the data flows, and the two are not always the same.",
    "Wi-Fi is the classic trick. The drawing looks like a star around the access point, one line to each phone. On the air, those phones share one radio channel, so the logical behavior is closer to a bus. When a question says the drawing and the data path disagree, physical is the drawing and logical is the path.",
    "In a star, every PC cable goes back to one switch. Pull your cable and only you drop off. If the switch dies, the whole room stops. That is why offices use a star: a bad PC cable stays local. A full mesh links every router to every other router. Count the links with n times n minus 1, divided by 2. Four routers need 6 links. Five need 10. Twenty would mean you counted every link from both ends.",
    "Bus and ring still appear in old questions. One break can split a simple bus or ring. A partial mesh keeps spare paths only where they matter, so it costs less than a full mesh and still survives some failures. For a normal office, choose the star, and name the central switch as the remaining single point of failure."
  ], [
    "拓撲是設備和連線怎樣排列。網絡圖用簡單圖示把這個排列畫出來，讓另一個人不用打開機櫃也看得懂。實體拓撲是線實際放在哪裡。邏輯拓撲是數據怎樣流動。這兩樣不一定相同。",
    "Wi-Fi 是最經典的陷阱。圖上看起來像圍著接入點的星型，每部手機一條線。在空氣裡，那些手機共享一個無線頻道，所以邏輯上更像匯流排。題目說圖和數據路徑不一致時，實體是圖，邏輯是路徑。",
    "星型是每條電腦線都回到一部交換器。拔掉你的線，只有你離線。交換器壞了，整間房就停。辦公室用星型，就是因為一條壞線留在本地。全網狀是每部路由器都和其他每一部相連。線路數是 n 乘 n 減 1，再除以 2。四部要 6 條。五部要 10 條。如果答 20，就是把每條線從兩端各數了一次。",
    "匯流排和環型仍然會出現在舊題。簡單的匯流排或環型斷一處，網絡就可能被切開。部分網狀只在重要的地方做備用，所以比全網狀便宜，仍然可以承受一些故障。一般辦公室選星型，並且要說出中央交換器仍是那個單一故障點。"
  ], [
    "Topology 拓撲，即係啲機同啲線點樣擺。網絡圖就係用簡單符號畫出嚟，等第二個人唔使打開櫃都明。Physical topology 實體拓撲係線真正放喺邊。Logical topology 邏輯拓撲係資料實際點行。兩樣可以唔同，呢個係重點。",
    "Wi-Fi 最會玩你。張圖睇落似圍住個 access point 嘅星型，每部手機一條線。但係喺空氣入面，啲手機係共享一個無線頻道，所以邏輯上近乎一條 bus 匯流排。題目話張圖同資料行嘅路唔同，圖係實體，路係邏輯。",
    "星型就係每條電腦線都返去同一部 switch。你拔咗自己條線，淨係你斷線。部 switch 死咗，成間房停晒。辦公室用星型，就係因為一條爛線只影響一個人。Full mesh 全網狀係每部 router 都連晒其他每一部。條數係 n 乘 n 減 1 再除 2。四部 router 要 6 條線，五部要 10 條。你答 20 即係每條線數咗兩次。",
    "Bus 同 ring 舊題仲會見到。簡單匯流排或者環型，斷一處就可能將個網切開。Partial mesh 部分網狀只喺緊要嘅位做備用，平過全網狀，又可以頂一啲故障。一般辦公室就揀星型，而且要講得出：中央部 switch 仍然係成間房嘅單一故障點。"
  ]);

  put("m01s04", [
    "Networks are named by how far they reach and who owns the equipment. A PAN is around one person: your phone and a pair of Bluetooth earbuds. A LAN is one home, one classroom, or one shop, and you usually own the switch. A WLAN is a LAN that uses radio. No cable does not make it a WAN. A MAN covers a city or a large campus. A WAN joins distant sites, and you often rent that link.",
    "Three more words sit next to these and students swap them. An intranet is a private network that uses the same kind of tools as the internet, such as a school portal that only students can open. An extranet lets partners in, for example a supplier checking stock. The internet is the public collection.",
    "Put the HKIT classroom on the list. The Wi-Fi in the room is a WLAN and also a LAN. The earbuds of the person next to you are a PAN. The school's path out to the public internet crosses a WAN that the ISP owns. A company line from Hong Kong to London is a WAN. The office at each end is still a LAN.",
    "The exam pairs a distance with a name. One person: PAN. One room or one shop: LAN. Radio in that room: WLAN. A city: MAN. Another country: WAN. If the question only says there is no cable, do not upgrade it to a WAN."
  ], [
    "網絡按覆蓋範圍和誰擁有設備來命名。個人區域網在一個人周圍，例如手機和藍牙耳機。區域網是一個家、一間課室或一間店，交換器通常是你自己的。無線區域網是用無線電的區域網。沒有線不會把它變成廣域網。都會網絡覆蓋一個城市或大型校園。廣域網連接相距很遠的據點，那條線很多時是租來的。",
    "旁邊還有三個詞，學生常常對調。內聯網是使用互聯網式工具的私人網絡，例如只有學生開得到的學校入口網站。外聯網讓合作夥伴進來，例如供應商查看存貨。互聯網是公開的那個集合。",
    "把香港資訊科技學院的課室放進清單。課室 Wi-Fi 是無線區域網，也是區域網。旁邊那個人的耳機是個人區域網。學校接到公共互聯網的路，會經過供應商擁有的廣域網。一間公司由香港到倫敦的線路是廣域網。兩邊辦公室內部仍然是區域網。",
    "考試會把距離配上名稱。一個人：個人區域網。一個房間或一間店：區域網。那個房間裡的無線電：無線區域網。一個城市：都會網絡。另一個國家：廣域網。題目只說沒有線，不要把它升格成廣域網。"
  ], [
    "網絡個名，係睇佢覆蓋幾遠，同邊個擁有啲設備。PAN 個人區域網就係一個人周圍，例如你部手機連對藍牙耳機。LAN 區域網係一個家、一間課室或者一間舖，部 switch 通常係你自己嘅。WLAN 無線區域網係用無線電嘅區域網。冇線唔代表佢變咗 WAN。MAN 都會網絡大約一個城市或者一個大校園。WAN 廣域網係連接好遠嘅據點，條線好多時係租返嚟。",
    "隔離仲有三個詞，好多人調轉。Intranet 內聯網係私人網絡，但係用互聯網嗰套工具，例如只有學生入到嘅學校網頁。Extranet 外聯網係畀合作夥伴入，例如供應商睇存貨。Internet 先至係公開嗰個。",
    "用香港資訊科技學院間課室做例子。課室 Wi-Fi 係 WLAN，亦都係 LAN。隔離嗰個嘅耳機係 PAN。學校出到公共互聯網，要行 ISP 擁有嘅 WAN。一間公司由香港拉條線去倫敦，嗰條係 WAN。兩邊辦公室入面仍然係 LAN。",
    "考試就係將距離配名。一個人係 PAN。一間房或者一間舖係 LAN。間房入面用無線電就係 WLAN。一個城市係 MAN。另一個國家係 WAN。題目淨係話冇線，唔好自動升呢做 WAN。"
  ]);

  put("m01s05", [
    "Your home does not have a private wire to every website. It connects to an Internet Service Provider, the ISP. That ISP connects to other ISPs. The box on your wall is the door from your LAN into the provider. Without that door, the phones in the home can still talk to each other and cannot open a public page.",
    "The last mile is built in several ways, and the exam asks for the medium. DSL uses telephone copper, and the distance to the exchange changes the speed. Cable uses the round coax of cable TV, and neighbors may share a segment. Fiber is the fast always-on service many Hong Kong homes already have, from providers such as HKBN or PCCW. Cellular is 4G or 5G radio. Satellite reaches places with no ground cable, but the signal goes up to orbit and back, so the delay is high. A leased line is a dedicated circuit reserved for one customer, usually between two business sites.",
    "Broadband means always on and high speed, compared with old dial-up that occupied the phone line while you were online. A leased line is yours alone. A cable segment in a building may be shared, so a busy evening can slow everyone on that segment.",
    "When you read a question, ask two things: what is the medium, and is the link reserved for one customer? Fiber, copper, coax, and radio are media. A leased line is the reserved business circuit. Bluetooth between a phone and earbuds is not an ISP connection."
  ], [
    "你家沒有一條私家線接到每一個網站。它先連到互聯網服務供應商，ISP。這家供應商再連到其他供應商。牆上那部裝置，是你家區域網進入供應商的門。沒有這道門，家裡的手機仍然可以互相談話，但打不開公共網頁。",
    "最後一哩有幾種做法，考試會問媒介。DSL 用電話銅線，距離機樓會影響速度。同軸寬頻用有線電視那種圓線，鄰居可能共享一段。光纖是很多香港家居已經有的高速常開服務，例如 HKBN 或電訊盈科。流動網絡是 4G 或 5G 的無線電。衛星能去到沒有地面線路的地方，但訊號要上到軌道再回來，所以延遲高。專線是留給一個客戶的專用電路，通常連接兩個企業據點。",
    "寬頻是相對舊式撥號的長期在線高速連接。舊式撥號上網時會佔用電話線。專線是你一個人的。大廈裡的一段同軸纜可能是共享的，所以晚上忙碌時，同一段上的人都會變慢。",
    "讀題時問兩件事：媒介是什麼，這條線是不是留給一個客戶。光纖、銅線、同軸纜和無線電是媒介。專線是留給企業的專用電路。手機和耳機之間的藍牙不是 ISP 連接。"
  ], [
    "你屋企冇一條私家線直駁去每一個網站。你係先駁去 ISP，互聯網服務供應商。佢再駁去其他 ISP。牆上嗰部機，就係你個 LAN 出供應商嘅門。冇呢道門，屋企啲手機仍然可以互相談，但係開唔到外面個網頁。",
    "最後一哩有幾種砌法，考試問媒介。DSL 用電話銅線，離機樓遠唔遠會影響速度。Cable 同軸寬頻用有線電視嗰種圓線，鄰居可能共享一段。光纖就係好多香港屋企已經有嘅高速常開服務，好似 HKBN 或者電訊盈科。Cellular 係 4G、5G 無線電。衛星去到冇地面線嘅地方，但訊號要上到軌道再落返嚟，所以 delay 延遲高。Leased line 專線係留給一個客戶嘅專用電路，通常駁兩個公司據點。",
    "Broadband 寬頻，係相對舊式撥號。舊式撥號上網會佔住條電話線。而家寬頻係開住、又快。專線係你一個人用。大廈入面一段同軸纜可能大家一齊用，所以夜晚忙，同一段嘅人都會慢。",
    "睇題問兩樣。媒介係咩？條線係咪淨係留給一個客？光纖、銅線、同軸、無線電都係媒介。專線先至係留給公司嘅專用電路。手機連耳機個藍牙，唔係 ISP 連接。"
  ]);

  put("m01s06", [
    "A reliable network has four different jobs, and a question will describe one situation and ask for one name. Fault tolerance means the network keeps going after something breaks, usually because a spare path exists. That spare is called redundancy. Scalability means you can add users and sites without throwing the design away. Quality of service, QoS, means important traffic goes first when the link is busy. Security means you protect the data and the access.",
    "Match the story, not the mood. Two links between buildings, and traffic moves to the other when one is cut: fault tolerance. Adding a new MTR station without renumbering the whole railway: scalability. Voice going ahead of a photo backup on a crowded station Wi-Fi: QoS. A spare path is not QoS. A priority queue is not fault tolerance.",
    "Security itself has three parts, the CIA triad. Confidentiality: only the right people can read it. Integrity: nobody quietly changes it. Availability: the service is there when you need it. CIA here is not an organization. A clinic that adds 40 devices needs scalability. Video calls need QoS. A second WAN link is fault tolerance. Patient records still need confidentiality and integrity.",
    "Say the four names out loud until the pairing is automatic. Redundant path, fault tolerance. Smooth growth, scalability. Priority, QoS. Locks and encryption, security."
  ], [
    "可靠的網絡有四件不同的工作。題目會描述一種情況，要你說出一個名稱。容錯是壞了一樣東西之後網絡仍然運作，通常因為有備用路徑。這份備用叫冗餘。可擴展性是可以加人、加據點，而不用把設計扔掉。服務品質 QoS 是線路忙碌時，重要的流量先走。安全性是保護數據和存取。",
    "對上故事，不要對上感覺。兩棟樓之間有兩條線，一條被剪斷就改走另一條：容錯。新增一個港鐵站而不用把整個鐵路重新編號：可擴展性。擠迫的車站 Wi-Fi 上，語音比相片備份先走：服務品質。備用路徑不是服務品質。優先佇列不是容錯。",
    "安全自己還有三部分，叫 CIA。保密性：只有對的人可以讀。完整性：沒有人悄悄改。可用性：需要的時候服務還在。這裡的 CIA 不是一個機構。診所要加 40 部設備，需要可擴展性。視像通話需要服務品質。第二條廣域網線路是容錯。病人紀錄仍然需要保密性和完整性。",
    "把四個名稱說到能自動配對。備用路徑是容錯。順利增長是可擴展性。優先次序是服務品質。上鎖和加密是安全性。"
  ], [
    "一個可靠嘅網絡要做四件唔同嘅事。題目會講一個情況，要你講一個名。Fault tolerance 容錯，即係壞咗一樣嘢，個網仍然行到，通常因為有條備用路。呢份備用叫 redundancy 冗餘。Scalability 可擴展性，即係可以加人、加多個站，唔使將個設計掉咗重做。QoS，quality of service 服務品質，即係條線忙嘅時候，緊要嘅流量行先。Security 安全性，就係保護資料同埋邊個入到。",
    "你要對故事，唔好對感覺。兩棟樓兩條線，一條剪斷就走第二條：容錯。港鐵加一個新站，唔使將成條鐵路重新編號：可擴展性。車站 Wi-Fi 逼到爆，語音比備份相先行：QoS。備用路徑唔係 QoS。排優先次序唔係容錯。",
    "安全自己仲有三樣，叫 CIA。Confidentiality 保密性，只係啱嘅人睇到。Integrity 完整性，冇人靜雞雞改你啲數。Availability 可用性，你需要嗰陣服務仲喺度。呢度嘅 CIA 唔係一個機構。診所下個月加 40 部機，要可擴展性。視像通話要 QoS。第二條 WAN 線係容錯。病人資料仍然要保密同完整。",
    "四個名練到自動出口。有備用路，就係容錯。可以慢慢大，就係可擴展性。邊樣先行，就係 QoS。上鎖同加密，就係安全。"
  ]);

  put("m01s07", [
    "Four trends show up in one evening class. The student brings a personal laptop. That is BYOD, bring your own device. It is convenient, and it also means the school now has a device it does not fully control. The class edits one shared file. That is collaboration, and it needs a login, shared storage, and a connection that stays up. A short outage stops the whole class.",
    "The camera is video. Video wants bandwidth, and it hates delay and jitter. Delay is how long a packet takes. Jitter is when that delay keeps changing. A voice call on a crowded link needs QoS more than a photo backup does. If the file is stored at a cloud provider, the classroom switch is only the first hop of a much longer path.",
    "Cloud computing means you rent the computers and the disks instead of keeping them in a cupboard. Public cloud is shared infrastructure. Private cloud belongs to one organization. Hybrid cloud uses both: some data stays in the school's own cloud, and some work runs at a public provider. Powerline networking can also carry data over the electrical wiring inside a home, and smart-home sensors add still more hosts.",
    "The question is usually a definition. BYOD is bring your own device. Hybrid is both clouds. Jitter is uneven delay, not the delay itself."
  ], [
    "四個趨勢可以出現在同一堂晚課。學生帶自己的手提電腦，這是 BYOD，自攜裝置。它方便，也代表學校多了一部自己不能完全控制的設備。全班編輯同一份檔案，這是協作。協作需要登入、共享儲存，以及一條不斷線的連接。短時間中斷就會停下整堂課。",
    "鏡頭是視像。視像要頻寬，而且怕延遲和抖動。延遲是一個封包要走多久。抖動是這個時間不停改變。擠迫的線路上，語音比相片備份更需要服務品質。如果檔案放在雲端供應商，課室交換器只是一條很長路徑的第一跳。",
    "雲端運算是租用電腦和磁碟，而不是放在自己的櫃裡。公共雲是共享基建。私有雲屬於一個機構。混合雲兩者都用：有些資料留在學校自己的雲，有些工作放到公共供應商。電力線網絡也可以在家居電線上傳數據。智能家居感應器會再增加更多主機。",
    "題目通常是定義。BYOD 是自攜裝置。混合雲是兩種雲一起用。抖動是不穩定的延遲，不是延遲本身。"
  ], [
    "四個趨勢可以同一堂晚課出現。同學帶自己部 laptop 返嚟，呢個就係 BYOD，bring your own device，自攜裝置。方便係方便，但係學校多咗一部自己控制唔晒嘅機。全班改同一份檔，呢個係 collaboration 協作。協作要有登入、有共享儲存，條線仲要唔好斷。斷幾分鐘，成堂課停晒。",
    "開鏡頭就係 video 視像。視像食頻寬，又怕 delay 延遲，更怕 jitter 抖動。Delay 係一個封包要行幾耐。Jitter 係呢段時間不停變，一時快一時慢。條線逼嘅時候，語音比起備份相更需要 QoS。如果份檔放喺雲端供應商，課室部 switch 只係一條好長路嘅第一跳。",
    "Cloud computing 雲端運算，即係你租電腦同硬碟，唔係自己擺喺櫃入面。Public cloud 公共雲係大家一齊用嘅基建。Private cloud 私有雲係一個機構自己嘅。Hybrid cloud 混合雲係兩個都用：有啲資料留喺學校自己個雲，有啲工作放去公共供應商。電力線網絡仲可以喺屋企電線上傳資料。智能家居啲感應器會再加多一堆 host。",
    "題目多數係定義。BYOD 就係自己帶機。Hybrid 就係兩種雲一齊用。Jitter 係延遲唔穩定，唔係延遲本身。"
  ]);

  put("m01s08", [
    "A threat is something that can hurt you. A vulnerability is the weakness that lets it succeed. A Wi-Fi password of 12345678 is a vulnerability. The person who tries that password is the threat. A home and a bank meet the same kinds of problems. The bank is only bigger.",
    "Learn four names before Module 16 makes them into configuration. A virus hides in a file and spreads when someone runs or shares that file. A worm spreads across the network by itself. It does not wait for you to open anything. A Trojan looks useful, a game or a tool, and hides a harmful action inside. Phishing pretends to be a bank, a school, or a delivery company and asks you to tap a link. The network can be perfectly healthy while the person is still fooled.",
    "The basic defenses are not exotic. Use a real password and authentication. Put a firewall at the door. Install updates, because old software is a vulnerability. Encrypt what must stay private. Keep backups so a deleted till file is not the end of the day. Security has to cover the infrastructure, the data, and the people. A firewall does not read every message for you.",
    "If the question says the malware spreads alone, say worm. If it hides in a file you open, say virus. If it looks helpful, say Trojan. If it pretends to be an organization, say phishing. A weakness in the software is a vulnerability, not a topology."
  ], [
    "威脅是可能傷害你的事物。漏洞是讓它得逞的弱點。Wi-Fi 密碼設成 12345678 是漏洞。嘗試這個密碼的人是威脅。家居和銀行會遇到同一類問題，銀行只是更大。",
    "在課題 16 把它們變成設定之前，先記住四個名稱。病毒藏在檔案裡，有人執行或分享那個檔案才傳播。蠕蟲會自己在網絡上擴散，不用等你打開任何東西。木馬看起來有用，像遊戲或工具，裡面藏著有害行為。釣魚假裝是銀行、學校或快遞公司，叫你按下連結。網絡可以完全正常，人仍然會被騙。",
    "基本對策並不神秘。用真正的密碼和身份驗證。門口放防火牆。安裝更新，因為舊軟件就是漏洞。需要保密的東西要加密。做備份，這樣收銀檔案被刪也不會結束一天。安全要覆蓋基建、數據和人。防火牆不會替你看懂每一則訊息。",
    "題目說惡意軟件自己擴散，答蠕蟲。藏在你打開的檔案裡，答病毒。看起來有用，答木馬。假裝是一個機構，答釣魚。軟件裡的弱點是漏洞，不是拓撲。"
  ], [
    "Threat 威脅，係可能整傷你嘅嘢。Vulnerability 漏洞，係俾佢得手嘅弱點。Wi-Fi 密碼設成 12345678，呢個係漏洞。試緊呢個密碼嘅人，先至係威脅。屋企同銀行會遇到同一類問題，銀行只係大啲。",
    "課題 16 先至會將呢啲變成設定。而家先記四個名。Virus 病毒藏喺檔案入面，你執行或者傳個檔先至散。Worm 蠕蟲會自己喺網絡度爬，唔使等你打開任何嘢。Trojan 木馬睇落有用，好似個遊戲或者工具，入面藏住有害動作。Phishing 釣魚就係扮銀行、學校或者快遞，叫你撳條 link。個網可以完全正常，人一樣會中招。",
    "基本防禦唔係好高深。用真正嘅密碼同身份驗證。門口放個 firewall。裝更新，因為舊軟件就係漏洞。要保密嘅嘢就加密。做備份，收銀檔被刪都唔使一日白做。安全要顧基建、資料，同埋人。防火牆唔會幫你讀晒每一條訊息。",
    "題目話惡意軟件自己散，答 worm。藏喺你打開嘅檔，答 virus。睇落好有用，答 Trojan。扮一個機構，答 phishing。軟件入面個弱點叫 vulnerability 漏洞，唔係拓撲。"
  ]);

  put("m01s09", [
    "This course is the first of three. Together they prepare you for associate-level networking work, and after the whole path, for the CCNA exam. The certificate is one piece of evidence. An employer also wants to see that you can build a small network, write the addresses down, and test before you save.",
    "The job names are straightforward. Help desk listens to the symptom and keeps the user working. A network administrator configures the devices and documents the plan. Security roles look for misuse and close the easy doors. Cloud and data-center roles run the same ideas at a larger scale. You do not need to pick a final job today.",
    "The habit that matters in every role is writing things down. A correct change that nobody recorded will be undone by the next person, who thinks the device is broken. Speak clearly about what you tested. The live class is in English, so learn the idea in Cantonese and then say the same idea with the English term.",
    "CCNA here is a certification, not a kind of cable. The work starts with this module's words: host, LAN, fault tolerance, and the difference between a threat and a vulnerability."
  ], [
    "這門課是三科中的第一科。合起來是為助理級的網絡工作做準備；完成整個路徑之後，也可以準備 CCNA 考試。證書只是一項證明。僱主還想看見你能建立一個小型網絡、把位址寫下來，以及測試之後才儲存。",
    "崗位名稱很直接。技術支援聽徵狀，讓用戶可以繼續工作。網絡管理員設定設備，並把計劃記錄下來。安全崗位尋找濫用，並關上容易的門。雲端和數據中心把同一套概念放到更大的規模。你今天不用選定最終工作。",
    "每個崗位都需要的習慣是寫下來。一個正確但沒有人記錄的更改，下一個人會以為設備壞了，然後把它還原。清楚說明你測試了什麼。課堂用英文，所以先用廣東話明白，再用英文術語把同一件事說出來。",
    "這裡的 CCNA 是一個認證，不是一種線。工作由這一課的詞開始：主機、區域網、容錯，以及威脅和漏洞的分別。"
  ], [
    "呢科係三科入面第一科。三科加埋，係準備你做助理級網絡工作；成條路行完，亦都可以去考 CCNA。張證書只係一項證明。老細仲想見到你識砌一個細網絡、將個 address 寫低，而且試完先至 save。",
    "職位個名好直接。Help desk 技術支援係聽徵狀，令用戶做得到嘢。Network administrator 網絡管理員係設定啲機，同埋將個計劃寫低。Security 安全崗位係搵人亂用，閂埋啲容易嘅門。雲端同數據中心係將同一套概念放到更大。你今日唔使決定做邊行。",
    "邊個崗位都要一個習慣：寫低。一個改動係啱嘅，但係冇人記低，下一個接手嘅人會以為部機壞咗，然後將佢改返轉頭。你要講得清自己試過咩。堂係用英文上，所以你用廣東話明白咗，就要識得用英文術語講返同一件事。",
    "呢度嘅 CCNA 係一個認證，唔係一種線。工作由呢課幾個字開始：host、LAN、容錯，同埋威脅同漏洞有咩分別。"
  ]);

  put("m02s01", [
    "A brand-new switch has no IP address, so you cannot SSH to it. SSH needs an address and a key that do not exist yet. You connect a console cable from the PC to the console port. That works before any IP configuration. This path is out-of-band: management does not share the cable with user traffic.",
    "After the switch has an address and you have prepared SSH, you can manage it across the network. That is in-band, because management now shares the network with users. Telnet is also in-band, and it sends the password in clear text. Anyone who can see the packets can read it. This course treats SSH as the remote method.",
    "You may see the word AUX in a question. It is an older management port, often for a modem. You do not need it for the bookshop. You do need to know that console works with no IP, and SSH does not.",
    "If the question says the device is new and has no address, choose the console cable. If it says the password must not be readable on the network, choose SSH, not Telnet."
  ], [
    "一部全新的交換器沒有 IP 位址，所以你不能 SSH 進去。SSH 需要一個還沒有的位址和金鑰。你用 Console 線從電腦接到 Console 埠。這在任何 IP 設定之前就能用。這條路是帶外的：管理不和用戶流量共用一條線。",
    "交換器有了位址，而且你準備好 SSH 之後，就可以隔著網絡管理它。這是帶內，因為管理和用戶現在共用網絡。Telnet 也是帶內，而且密碼是明文。看得到封包的人就讀得到密碼。這門課把 SSH 當作遠端方法。",
    "題目可能出現 AUX。它是舊式管理埠，很多時接數據機。書店用不到它。你要知道的是：Console 不用 IP 也能用，SSH 不能。",
    "題目說設備是新的、還沒有位址，就選 Console 線。題目說密碼不能在網絡上被讀到，就選 SSH，不要選 Telnet。"
  ], [
    "一部全新 switch 係冇 IP address 嘅，所以你 SSH 唔入。SSH 要有 address 同把 key，而家兩樣都未有。你要用條 console 線，由電腦駁去部機個 console port。呢條線喺任何 IP 設定之前就用到。呢條路叫 out-of-band，帶外，即係管理唔同用戶流量行同一條線。",
    "部 switch 有咗 address，你又準備好 SSH，就可以隔住個網管佢。呢個叫 in-band，帶內，因為管理同用戶而家共用個網。Telnet 都係帶內，而且密碼係明文。睇到 packet 嘅人就睇到你個密碼。呢科我哋用 SSH 做遠端方法。",
    "題目可能見到 AUX。佢係舊式管理埠，好多時接 modem。書店用唔著。你要知嘅係：console 冇 IP 都用到，SSH 冇 address 就用唔到。",
    "題目話部機係新嘅、未有 address，就揀 console 線。題目話個密碼唔可以喺網絡上被人睇到，就揀 SSH，唔好揀 Telnet。"
  ]);

  put("m02s02", [
    "The prompt tells you where you are. If you ignore it, every command looks broken. User EXEC ends with a greater-than sign, Switch>, and it can look at a little and change nothing. Type enable and you enter privileged EXEC, Switch#. Here you can see more and you can save. Type configure terminal and the prompt becomes Switch(config)#. That is global configuration, where hostname and passwords live.",
    "Type interface vlan 1 and the prompt grows to Switch(config-if)#. You are now inside one interface. exit goes back one level, to (config)#. end, or Ctrl-Z, jumps all the way back to privileged EXEC. A question that shows Router(config-if)# is not asking for a command that only works at the > prompt.",
    "Walk it once with your finger on the prompt. Switch> enable. Switch# configure terminal. Switch(config)# interface vlan 1. Switch(config-if)#. Then exit. Then end. If you type an interface command at the global prompt, IOS will complain. The command was not wrong. The room was wrong.",
    "User mode is the lobby. Privileged mode is the office. Global configuration is the drawer of settings that affect the whole device. Interface configuration is one port or one VLAN interface. Name the room before you name the command."
  ], [
    "提示符告訴你身在何處。不理它，每條指令都像壞了。用戶 EXEC 以大於號結尾，Switch>，只能看一點，不能改。輸入 enable 就進入特權 EXEC，Switch#。這裡可以看更多，也可以儲存。輸入 configure terminal，提示符變成 Switch(config)#。這是全域設定，主機名稱和密碼住在這裡。",
    "輸入 interface vlan 1，提示符變成 Switch(config-if)#。你現在在一個介面裡面。exit 退回上一層，回到 (config)#。end 或 Ctrl-Z 直接跳回特權 EXEC。題目顯示 Router(config-if)#，就不是在問一條只在 > 提示符能用的指令。",
    "用手指指著提示符走一次。Switch> enable。Switch# configure terminal。Switch(config)# interface vlan 1。Switch(config-if)#。然後 exit。然後 end。如果你在全域提示符輸入介面指令，IOS 會抱怨。指令不一定錯，是房間錯了。",
    "用戶模式是大堂。特權模式是辦公室。全域設定是影響整部設備的抽屜。介面設定是一個埠或一個 VLAN 介面。先說出房間，再說指令。"
  ], [
    "個 prompt 提示符就係話你而家喺邊。你唔理佢，條條指令都好似壞咗。User EXEC 用戶模式以一個大於號收尾，Switch>，只可以睇少少，改唔到嘢。打 enable，就入 privileged EXEC 特權模式，Switch#。呢度可以睇多啲，亦都可以 save。再打 configure terminal，個提示符變 Switch(config)#。呢個係 global configuration 全域設定，hostname 同密碼住喺呢度。",
    "打 interface vlan 1，提示符變 Switch(config-if)#。你而家入咗一個介面入面。exit 係退返上一層，返去 (config)#。end 或者 Ctrl-Z 就一次過跳返特權模式。題目顯示 Router(config-if)#，就唔係問一條只可以喺 > 用嘅指令。",
    "用手指指住個提示符行一次。Switch> 打 enable。Switch# 打 configure terminal。Switch(config)# 打 interface vlan 1。見到 (config-if)#。跟住 exit。跟住 end。如果你喺全域提示符打介面指令，IOS 會鬧你。條指令未必錯，係你入錯房。",
    "用戶模式係大堂。特權模式係辦公室。全域設定係影響成部機嘅櫃桶。介面設定係一個埠或者一個 VLAN 介面。先講你喺邊間房，再講條指令。"
  ]);

  put("m02s03", [
    "You do not memorize every command on day one. IOS will show you what is legal in the room you are in. Type a question mark and it lists the commands allowed at that prompt. Type a few letters and a question mark, and it lists what can follow. Tab finishes a word when only one command matches.",
    "Short forms work when they are still unique. conf t is configure terminal. If two commands start with the same letters, IOS refuses the short form because it cannot guess. A line that starts with a percent sign is an error. Read it. It usually says the word is incomplete, or you are in the wrong mode.",
    "no in front of a command removes it. no shutdown opens an interface that was shut. shutdown closes it. From inside configuration mode you sometimes want to look without leaving. do lets you run a privileged show command from there, for example do show ip interface brief.",
    "The habit is: look at the prompt, ask with ?, complete with Tab, and read the percent message instead of typing the same line louder."
  ], [
    "第一天不用背下每一條指令。IOS 會告訴你，你所在的房間允許什麼。輸入問號，它列出這個提示符允許的指令。輸入幾個字母再加問號，它列出後面可以接什麼。Tab 在只剩下一條指令時會把詞補完。",
    "縮寫在仍然唯一時可以使用。conf t 就是 configure terminal。如果兩條指令以同樣的字母開頭，IOS 不會猜，縮寫就會被拒絕。以百分比開頭的一行是錯誤。讀它。它通常說這個詞不完整，或者你在錯誤的模式。",
    "指令前面加 no 就是移除它。no shutdown 打開一個被關上的介面。shutdown 把它關上。在設定模式裡，你有時想看一眼而不離開。do 讓你在那裡執行特權的 show 指令，例如 do show ip interface brief。",
    "習慣是：看提示符，用問號問，用 Tab 補完，然後讀那個百分比訊息，而不是把同一行打得更大聲。"
  ], [
    "第一日唔使背晒所有指令。IOS 會話你知，你而家呢間房准做咩。打個問號，佢列出呢個提示符准用嘅指令。打幾個字母再加問號，佢話你知後面可以接咩。Tab 喺只剩下一條指令嘅時候，會幫你補完個字。",
    "縮寫如果仲係獨一無二，就用得。conf t 就係 configure terminal。如果兩條指令開頭字母一樣，IOS 唔會估，縮寫就會被拒絕。一行以百分號 % 開頭，就係錯誤。你要讀佢。佢通常話個字未打完，或者你入錯模式。",
    "指令前面加 no，就係移除佢。no shutdown 係打開一個被閂咗嘅介面。shutdown 就係閂佢。你喺設定模式入面，有時想睇一眼又唔想走。打 do，就可以喺度行特權嘅 show 指令，例如 do show ip interface brief。",
    "習慣就係：睇提示符，用問號問，用 Tab 補完，然後讀嗰行百分號，唔好將同一行越打越大聲。"
  ]);

  put("m02s04", [
    "Give the device a name first. hostname S1 changes the prompt, and an SSH key later needs that name. enable secret class protects privileged mode with a strong hash. enable password is the old, weaker command. If both exist, the secret is the one that is used. service password-encryption hides leftover clear-text passwords with type 7. Type 7 is easy to reverse. It is better than a password sitting in the open, and it is not a substitute for enable secret.",
    "The console and the remote lines are configured separately. line console 0, then password and login, asks for a password at the console. line vty 0 15 does the same for remote sessions. A banner motd is the notice people see before they log in. It can say authorized access only. It must not contain the password. logging synchronous stops IOS messages from slicing through the command you are typing. exec-timeout 5 0 ends an idle session after five minutes and zero seconds.",
    "A lab that uses cisco as the line password is for learning the commands. A shop must not keep that password. The secret, the banner, and the lines are three different jobs: protect enable, warn the human, and ask for a password on the way in.",
    "If a question asks which command stores the stronger privileged password, say enable secret. If it asks which command merely disguises clear text, say service password-encryption, and add that type 7 is weak."
  ], [
    "先給設備一個名稱。hostname S1 會改變提示符，之後的 SSH 金鑰也需要這個名稱。enable secret class 用較強的雜湊保護特權模式。enable password 是較弱的舊指令。兩者都有時，用的是 secret。service password-encryption 用 type 7 隱藏剩下的明文密碼。type 7 很容易被還原。它好過密碼完全露在外面，但不能代替 enable secret。",
    "Console 和遠端線路要分開設定。line console 0，然後 password 和 login，會在 Console 問密碼。line vty 0 15 為遠端會話做同樣的事。banner motd 是登入前看見的通知。它可以寫只准授權進入。它不可以寫密碼。logging synchronous 讓 IOS 訊息不會插進你正在打的那一行。exec-timeout 5 0 在閒置五分鐘零秒後結束會話。",
    "實驗用 cisco 做線路密碼，是為了學指令。店舖不能保留這個密碼。secret、橫幅和線路是三件不同的工作：保護 enable、警告人，以及在入口問密碼。",
    "題目問哪條指令儲存較強的特權密碼，答 enable secret。題目問哪條指令只是把明文 disguise 起來，答 service password-encryption，並加上 type 7 很弱。"
  ], [
    "先畀部機一個名。hostname S1 會改個提示符，遲啲把 SSH key 都需要呢個名。enable secret class 用一個比較強嘅 hash 保護特權模式。enable password 係舊又弱嘅指令。兩個都有嘅時候，用緊嘅係 secret。service password-encryption 會用 type 7 遮住剩低嘅明文密碼。type 7 好容易被還原。佢好過密碼攤喺度，但係代替唔到 enable secret。",
    "Console 同遠端線路要分開設。line console 0，跟住 password 同 login，就會喺 console 問密碼。line vty 0 15 係為遠端會話做同樣嘅事。banner motd 係登入之前見到嘅通知。你可以寫只准授權人士進入。千祈唔好將密碼寫入去。logging synchronous 係唔畀 IOS 嘅訊息插進你打緊嗰一行。exec-timeout 5 0 係閒置五分鐘零秒就斷線。",
    "實驗用 cisco 做線路密碼，係為咗學指令。舖頭唔可以留呢個密碼。secret、橫幅、線路係三件唔同嘅事：保護 enable、警告人，同埋一入門就問密碼。",
    "題目問邊條指令先至係儲存比較強嘅特權密碼，答 enable secret。問邊條只係將明文遮一遮，答 service password-encryption，而且要加一句 type 7 好弱。"
  ]);

  put("m02s05", [
    "There are two copies of the configuration, and students lose an hour when they mix them up. running-config is what the device is using right now. It lives in RAM. The moment you type a command, it is in the running configuration. startup-config lives in NVRAM. It is the file the device reads when the power comes back.",
    "RAM forgets when you reload or pull the power. NVRAM does not. copy running-config startup-config is the command that copies today's work into the file that survives. People shorten it to copy run start. show running-config and show startup-config let you see whether the two still match. erase startup-config wipes the saved file. The next reload then starts almost empty.",
    "A lab that worked at 6 p.m. and is blank at 9 a.m. was almost never a broken switch. It was a missing copy. Configure, test, then copy. Do not copy a configuration you have not tested, because you would be saving the mistake.",
    "Exam pairing: running is RAM, startup is NVRAM, the copy goes from running to startup. If you reverse the copy, you overwrite today's work with yesterday's file."
  ], [
    "設定有兩份，學生把它們調亂就會失去一個小時。running-config 是設備現在正在用的那份，住在 RAM。你一輸入指令，它就在執行中設定裡。startup-config 住在 NVRAM。恢復供電時，設備讀的就是這份。",
    "重新載入或拔電時，RAM 會忘記。NVRAM 不會。copy running-config startup-config 把今天的工作複製到斷電後仍然在的那份。可以縮寫成 copy run start。show running-config 和 show startup-config 用來看看兩份是否仍然一樣。erase startup-config 會清掉已儲存的檔案。下次重新載入就幾乎是空的。",
    "下午六時成功、早上九時變空白的實驗，幾乎不是交換器壞了，而是沒有複製。先設定，再測試，然後才複製。不要複製一份還沒測試的設定，因為你會把錯誤儲存下來。",
    "考試配對：running 是 RAM，startup 是 NVRAM，複製由 running 去 startup。如果你把方向掉轉，就會用昨天的檔案覆蓋今天的工作。"
  ], [
    "設定有兩份，學生一調亂就會白費一個鐘。running-config 係部機而家用緊嗰份，住喺 RAM。你一打指令，佢即刻喺呢份入面。startup-config 住喺 NVRAM。斷電之後再開，部機讀嘅就係呢份。",
    "Reload 或者拔電，RAM 會唔記得。NVRAM 唔會。copy running-config startup-config 就係將今日嘅工作抄去斷電都仲喺嗰份。你可以寫 copy run start。show running-config 同 show startup-config 用來睇兩份係咪仲一樣。erase startup-config 會清走儲存咗嘅檔。下次開機就幾乎空白。",
    "下晝六點做得成、第二朝九點變空白，幾乎唔係部 switch 壞，而係你冇 copy。次序係：設、試、再 copy。未試過嘅設定唔好 copy，因為你會將個錯 save 低。",
    "考試配對：running 係 RAM，startup 係 NVRAM，copy 係由 running 去 startup。你掉轉方向，就會用尋日份檔覆蓋今日嘅工作。"
  ]);

  put("m02s06", [
    "A PC that will talk to anyone needs three IPv4 settings: an address, a subnet mask, and a default gateway. The mask tells the PC which part of the address is the network. The gateway is the router on that same network, the door out. The gateway must sit inside the PC's own subnet. A gateway of 10.0.0.1 on a PC numbered 192.168.10.10/24 is useless, because the PC cannot place that gateway into a local frame.",
    "DNS is a fourth setting, and it is a different job. DNS turns a name into an address. A wrong DNS server makes websites fail even when ping to a numeric address such as 8.8.8.8 works. Do not call that a cable fault.",
    "A Layer 2 switch can forward frames with no IP address at all. To manage the switch, you give an address to interface vlan 1. That virtual interface is the SVI. ip default-gateway on the switch is for the switch itself, so the switch can reach a manager on another network. It does not push that gateway into the PCs. The PCs still need their own.",
    "Say it in one breath. PCs need address, mask, and a gateway in the same subnet. The switch SVI is only the switch's own address. ipconfig /all is how you check what the PC actually received."
  ], [
    "一部要和別人說話的電腦需要三項 IPv4 設定：位址、子網絡遮罩，以及預設閘道。遮罩告訴電腦，位址的哪一部分是網絡。閘道是同一個網絡上的路由器，也就是出門的門。閘道必須在電腦自己的子網絡裡。電腦是 192.168.10.10/24，閘道卻是 10.0.0.1，這是沒用的，因為電腦無法把這個閘道放進本地訊框。",
    "DNS 是第四項設定，而且是另一份工作。DNS 把名稱變成位址。DNS 伺服器錯了，網站會打不開，但 ping 一個數字位址例如 8.8.8.8 仍然可以成功。不要把這件事叫成線壞了。",
    "第二層交換器轉發訊框時可以完全沒有 IP 位址。要管理交換器，你把位址設在 interface vlan 1。這個虛擬介面叫 SVI。交換器上的 ip default-gateway 是給交換器自己的，讓它能夠到達另一個網絡上的管理員。它不會把這個閘道塞給電腦。電腦仍然要有自己的閘道。",
    "一口氣說完。電腦需要位址、遮罩，以及同一個子網絡裡的閘道。交換器 SVI 只是交換器自己的位址。ipconfig /all 用來檢查電腦實際收到什麼。"
  ], [
    "一部電腦要同人傾偈，IPv4 要有三樣：address 位址、subnet mask 遮罩，同 default gateway 預設閘道。遮罩話俾部電腦知，個 address 邊一截係網絡。閘道就係同一個網絡上嘅 router，即係出門口。閘道一定要喺部電腦自己個子網絡入面。部電腦係 192.168.10.10/24，閘道你填 10.0.0.1，呢個係廢嘅，因為部電腦根本冇辦法將呢個閘道放進本地訊框。",
    "DNS 係第四樣，而且係另一份工。DNS 將個名變成 address。DNS server 錯咗，網站會開唔到，但係你 ping 一個數字，好似 8.8.8.8，仍然可以成功。呢個唔好叫條線壞咗。",
    "第二層 switch 轉發訊框，可以完全冇 IP address。你想管部 switch，就要將 address 設喺 interface vlan 1。呢個虛擬介面叫 SVI。switch 上面條 ip default-gateway 係畀部 switch 自己用，等佢可以去到另一個網絡嘅管理員。佢唔會將呢個閘道塞畀啲電腦。電腦要自己有自己個閘道。",
    "一口氣講完。電腦要有 address、mask，同埋同一個 subnet 入面嘅閘道。Switch 嘅 SVI 只係部 switch 自己個 address。想知部電腦實際收到咩，就打 ipconfig /all。"
  ]);

  put("m02s07", [
    "On the switch, enter interface vlan 1. Give it an address and a mask, for example ip address 192.168.10.2 255.255.255.0. A new SVI is often administratively down, which means someone, or the default, left it shutdown. no shutdown opens it. Then leave the interface and, still in global configuration, add ip default-gateway 192.168.10.1 if the person managing the switch is on the other side of a router.",
    "On the PC, use the same subnet. 192.168.10.10, mask 255.255.255.0, gateway 192.168.10.1 matches a switch at .2. The gateway .1 should be the router, not the switch, if the PC needs the internet. The switch address is for managing the switch.",
    "show ip interface brief should then show VLAN 1 as up/up with 192.168.10.2. administratively down means you still need no shutdown. down/down often means there is no cable or the VLAN is not up because no port is active in it.",
    "Type the address, open the interface, set the gateway for the switch separately, then look at the brief table before you ping."
  ], [
    "在交換器上進入 interface vlan 1。給它位址和遮罩，例如 ip address 192.168.10.2 255.255.255.0。新的 SVI 常常是 administratively down，意思是預設或有人把它留在 shutdown。no shutdown 把它打開。然後離開介面，仍在全域設定，如果管理交換器的人在路由器的另一邊，就加上 ip default-gateway 192.168.10.1。",
    "電腦要用同一個子網絡。192.168.10.10、遮罩 255.255.255.0、閘道 192.168.10.1，可以配合 .2 的交換器。如果電腦要上網，閘道 .1 應該是路由器，不是交換器。交換器的位址是用來管理交換器的。",
    "show ip interface brief 這時應顯示 VLAN 1 是 up/up，位址是 192.168.10.2。administratively down 代表你還需要 no shutdown。down/down 很多時是沒有線，或者這個 VLAN 沒有任何活動的埠，所以起不來。",
    "先輸入位址，打開介面，再單獨設定交換器的閘道，然後先看那張簡表，再 ping。"
  ], [
    "喺 switch 打 interface vlan 1。畀個 address 同 mask，例如 ip address 192.168.10.2 255.255.255.0。新嘅 SVI 好多時係 administratively down，即係預設或者有人將佢留喺 shutdown。打 no shutdown 先至打開。跟住離開個介面，你仲喺全域設定，如果管部 switch 嘅人喺 router 對面，就加 ip default-gateway 192.168.10.1。",
    "部電腦要用同一個 subnet。192.168.10.10、mask 255.255.255.0、閘道 192.168.10.1，先至夾到 .2 嗰部 switch。如果部電腦要上網，閘道 .1 應該係 router，唔係 switch。Switch 個 address 係用嚟管部 switch。",
    "跟住打 show ip interface brief，VLAN 1 應該係 up/up，address 係 192.168.10.2。如果寫住 administratively down，你仲未打 no shutdown。down/down 好多時係冇線，或者呢個 VLAN 一個活動埠都冇，所以起唔到。",
    "次序：打 address，打開介面，再單獨設 switch 個閘道，睇完張簡表先至 ping。"
  ]);

  put("m02s08", [
    "Do not celebrate when the commands are typed. Look. show ip interface brief gives one line per interface: the address, the status, and the protocol. up/up means the interface can pass traffic. administratively down means shutdown is still there. down/down usually means no signal.",
    "Then test from the PC in order. Ping the switch SVI. That tests the cable, the VLAN, and the addresses. Ping the gateway. That tests whether the PC's gateway setting points at a router that answers. Ping a far numeric address. That tests the route beyond the shop. ipconfig /all shows the address, mask, gateway, and DNS the PC really has, which may not be what you think you typed.",
    "Read the pattern. Local ping works and remote ping fails: the switch path is fine, and the gateway or the router is the problem. Nothing answers, and the link light is off: stop talking about DNS and check the cable. A name fails while 8.8.8.8 works: that is DNS, and it belongs to a later module, but you can already see the split.",
    "Paste the brief table and ipconfig into your notes before you change another command. The mistake is usually already on the screen."
  ], [
    "指令打完不要慶祝。先看。show ip interface brief 每個介面一行：位址、狀態、協定。up/up 代表介面可以通過流量。administratively down 代表 shutdown 還在。down/down 通常是沒有訊號。",
    "然後在電腦上按次序測試。Ping 交換器 SVI。這測試線、VLAN 和位址。Ping 閘道。這測試電腦的閘道是否指向一部會回答的路由器。Ping 一個遠端的數字位址。這測試店舖以外的路由。ipconfig /all 顯示電腦真正有的位址、遮罩、閘道和 DNS，可能和你以為自己輸入的不一樣。",
    "讀這個模式。本地 ping 成功、遠端失敗：交換器路徑沒問題，問題在閘道或路由器。什麼都不回答，連線燈又不亮：不要再談 DNS，先查線。名稱失敗但 8.8.8.8 成功：這是 DNS，後面的課題才細講，但你現在已經看得出這個分別。",
    "在更改下一條指令之前，把簡表和 ipconfig 貼進筆記。錯誤通常已經在螢幕上。"
  ], [
    "指令打完唔好慶祝。先睇。show ip interface brief 每個介面一行：address、status、protocol。up/up 即係個介面可以過流量。administratively down 即係 shutdown 仲喺度。down/down 通常係冇訊號。",
    "跟住喺電腦按次序試。Ping 部 switch 嘅 SVI。呢下試條線、個 VLAN 同個 address。Ping 個閘道。呢下試部電腦個閘道係咪指向一部會答你嘅 router。再 ping 一個遠端數字 address。呢下試舖頭外面條路。ipconfig /all 顯示部電腦真正有嘅 address、mask、閘道同 DNS，可能同你以為自己打咗嘅唔同。",
    "睇個模式。本地 ping 得、遠端唔得：switch 條路冇事，問題喺閘道或者 router。咩都唔答，連線燈又唔着：唔好再講 DNS，先查條線。個名失敗但 8.8.8.8 成功：呢個係 DNS，後面課題先至詳細講，但你而家已經分到開。",
    "改下一條指令之前，將張簡表同 ipconfig 貼低。個錯通常已經喺個 mon 上面。"
  ]);

  put("m03s01", [
    "Two people can only talk if they share a language, take turns, and have a way to know the message arrived. Networks need the same agreements. What does the message look like? How big may it be? Who may send now? What happens if it is lost? Those agreements are the rules of communication.",
    "A protocol is that set of rules. Without it, a phone and a server would push bits at each other that neither side can interpret. The exam is not asking you to recite a law book. It is asking which rule solves which problem: a format, an address, a size limit, a turn to speak, or a timeout.",
    "Think of the food app again. The phone and the restaurant must agree on the shape of an order, what an address means, and how long to wait before showing an error. You never see the rule. You see the result when the rule is missing: the order hangs.",
    "When a question says two devices cannot understand each other even though the cable is fine, the missing piece is a shared protocol, not a longer cable."
  ], [
    "兩個人要有共同語言、輪流說話，以及知道訊息已經到達，才能交談。網絡需要同樣的協議。訊息長什麼樣子？可以有多大？現在誰可以發送？遺失了怎麼辦？這些協議就是通訊規則。",
    "協定就是這套規則。沒有它，手機和伺服器會互相推出對方看不懂的位元。考試不是要你背法律。它是問哪一條規則解決哪一個問題：格式、位址、大小限制、輪到誰說，或者逾時。",
    "再想一次外賣程式。手機和餐廳必須同意訂單的形狀、位址是什麼意思，以及等多久才顯示錯誤。你看不見規則。規則缺少時，你看見的是訂單一直轉圈。",
    "題目說兩部設備即使線是好的也無法理解對方，缺少的是共同的協定，不是一條更長的線。"
  ], [
    "兩個人要傾得成，要有共同語言、要輪流講，仲要知道對方收到。網絡都係咁。個訊息長咩樣？可以幾大？而家邊個可以傳？唔見咗點算？呢啲協議就係通訊規則。",
    "Protocol 協定，就係呢套規則。冇佢，手機同 server 會對住傳一堆對方睇唔明嘅 bit。考試唔係要你背法例。佢係問邊條規則解決邊個問題：格式、address、大細限制、輪到邊個講，定係等太耐。",
    "再想多次叫外賣。部手機同餐廳一定要同意張訂單點樣寫、個地址代表咩，同埋等幾耐先顯示錯誤。你睇唔到條規則。規則唔見咗，你見到嘅係張訂單一直轉。",
    "題目話兩部機條線係好嘅，但係互相唔明，唔係條線唔夠長，而係冇一套共同嘅 protocol。"
  ]);

  put("m03s02", [
    "Each protocol has one job. IP names a packet and moves it between networks. Ethernet names a frame on one link. TCP adds reliability and port numbers. UDP adds port numbers without the reliability machinery. HTTP asks for a web page. DNS turns a name into an address. None of them does every job, and that is the point.",
    "Three timing ideas show up in questions. An access method decides who may send on a shared medium, so two devices do not talk over each other. Flow control stops a fast sender from burying a slow receiver. A response timeout decides how long to wait before giving up and trying again or showing an error.",
    "You already use these without naming them. A conversation where both people shout is a failed access method. A lecturer who never pauses for notes is a failed flow control. A page that spins forever has no useful timeout.",
    "If the question is about who may transmit, say access method. If it is about not overflowing the receiver, say flow control. If it is about how long to wait, say timeout. Do not answer all three with the word protocol and nothing else."
  ], [
    "每個協定做一件工作。IP 為封包定址，並在網絡之間搬運它。乙太網為一條鏈路上的訊框定址。TCP 加上可靠性和連接埠。UDP 加上連接埠，但沒有那套可靠性機制。HTTP 索取網頁。DNS 把名稱變成位址。沒有一個包辦所有工作，這正是重點。",
    "題目裡常出現三個時間概念。存取方法決定誰可以在共享媒介上發送，避免兩部設備同時說話。流量控制防止快速的發送端淹沒慢速的接收端。回應逾時決定等多久才放棄，然後重試或顯示錯誤。",
    "你其實用過這些，只是沒有叫出名字。兩個人同時大叫，就是失敗的存取方法。講師從不停下來讓你抄筆記，就是失敗的流量控制。網頁永遠轉圈，就是沒有有用的逾時。",
    "題目問誰可以發送，答存取方法。問怎樣才不會淹沒接收端，答流量控制。問等多久，答逾時。不要三樣都只答一個「協定」就停。"
  ], [
    "每個 protocol 做一件事。IP 係為個 packet 起名，並且喺網絡同網絡之間搬佢。Ethernet 係為一條線上嘅 frame 起名。TCP 加上可靠性同 port。UDP 加上 port，但冇嗰套可靠性機器。HTTP 係要網頁。DNS 係將個名變成 address。冇一個包辦所有嘢，呢個先至係重點。",
    "題目成日出三個時間概念。Access method 存取方法，決定邊個可以喺共享媒介上面傳，避免兩部機一齊講。Flow control 流量控制，係唔畀快嘅發送端淹沒慢嘅接收端。Response timeout 回應逾時，係等幾耐先放棄，然後再試或者顯示錯誤。",
    "你其實用過，只係未叫個名。兩個人一齊大叫，就係存取方法失敗。講師從不停低等你抄筆記，就係流量控制失敗。個網頁永遠轉圈，就係冇一個有用嘅逾時。",
    "題目問邊個可以傳，答 access method。問點樣先至唔淹沒對方，答 flow control。問等幾耐，答 timeout。三樣都只答一句 protocol 就收工，係唔夠嘅。"
  ]);

  put("m03s03", [
    "A protocol suite is a family that was designed to work together. TCP/IP is the suite of the internet. At the top you meet HTTP, DNS, and email. Under them is TCP or UDP. Under that is IP. At the bottom is Ethernet or Wi-Fi. You do not choose one protocol for a web page. The page uses the family at the same time.",
    "The lower protocol carries the higher one. HTTP does not know about copper or fiber. It hands the page to TCP. TCP hands a segment to IP. IP hands a packet to Ethernet. Ethernet turns it into a frame for one link. That is why a perfect browser still fails when the cable is unplugged: the bottom of the family is missing.",
    "Other suites existed. The exam cares that you can place a familiar name in the TCP/IP family. HTTP is application. TCP is transport. IP is network. Ethernet is network access, the bottom. If you put IP at the top, the rest of the course will not make sense.",
    "One user action, many protocols. Ordering lunch uses HTTPS, DNS, TCP, IP, and Wi-Fi together. Learn them as a stack, not as a pile of unrelated names."
  ], [
    "協定套件是設計來一起工作的一族。TCP/IP 是互聯網的套件。最上面你遇到 HTTP、DNS 和電郵。下面是 TCP 或 UDP。再下面是 IP。底部是乙太網或 Wi-Fi。你不會為一個網頁只選一個協定。網頁會同時使用這一家人。",
    "較低的協定運載較高的那個。HTTP 不知道銅纜或光纖。它把網頁交給 TCP。TCP 把數據段交給 IP。IP 把封包交給乙太網。乙太網把它變成一條鏈路上的訊框。所以瀏覽器設定得再好，線被拔掉仍然會失敗：這家人的底部不見了。",
    "以前還有其他套件。考試要你把熟悉的名稱放進 TCP/IP 這家。HTTP 是應用。TCP 是傳輸。IP 是網絡。乙太網是網絡存取，也就是底部。如果你把 IP 放在最上面，後面整個課程都會亂。",
    "一個用戶動作，很多個協定。叫午餐同時用到 HTTPS、DNS、TCP、IP 和 Wi-Fi。把它們當成一疊來記，不要當成一堆無關的名字。"
  ], [
    "Protocol suite 協定套件，係一班設計嚟一齊做嘢嘅。TCP/IP 就係互聯網呢一套。最上面你見到 HTTP、DNS、電郵。下面係 TCP 或者 UDP。再下面係 IP。最底係 Ethernet 或者 Wi-Fi。你唔會為一個網頁只揀一個 protocol。一個網頁係成家人一齊用。",
    "下面嗰個運載上面嗰個。HTTP 唔知條線係銅定光纖。佢將個頁交畀 TCP。TCP 將個 segment 交畀 IP。IP 將個 packet 交畀 Ethernet。Ethernet 先至變成一條線上嘅 frame。所以個 browser 設得幾好都好，條線拔咗一樣失敗：呢家人最底嗰層唔見咗。",
    "以前仲有其他套件。考試要你將熟嘅名放返入 TCP/IP 呢家。HTTP 係應用。TCP 係傳輸。IP 係網絡。Ethernet 係網絡存取，即係最底。你將 IP 放最上面，後面成個課程都會亂。",
    "一個動作，好多個 protocol。叫午餐同時用緊 HTTPS、DNS、TCP、IP 同 Wi-Fi。將佢哋當成一疊，唔好當成一堆冇關係嘅名。"
  ]);

  put("m03s04", [
    "Somebody has to publish the rules, or every vendor would invent a private language. IEEE publishes the 802 standards. 802.3 is Ethernet. 802.11 is Wi-Fi. When the question says 802.3 or 802.11, the organization is IEEE.",
    "The IETF publishes the documents of the internet, the RFCs. TCP, IP, HTTP, and DNS are specified there. ISO published the OSI reference model, the seven-layer map. TIA and EIA publish cabling standards, including the T568A and T568B pinouts you will crimp in the next module.",
    "An ISP is not on this list. An ISP sells you a connection. It does not write 802.3. NVRAM is memory, not a standards body. A home router brand is a company.",
    "Pair them until it is boring. Ethernet or Wi-Fi: IEEE. An internet protocol specification: IETF. The OSI model: ISO. The color order of a plug: TIA/EIA."
  ], [
    "必須有人發布規則，否則每家廠商都會發明自己的語言。IEEE 發布 802 標準。802.3 是乙太網。802.11 是 Wi-Fi。題目說 802.3 或 802.11，組織就是 IEEE。",
    "IETF 發布互聯網的文件，也就是 RFC。TCP、IP、HTTP 和 DNS 的規範在那裡。ISO 發布了 OSI 參考模型，那張七層地圖。TIA 和 EIA 發布布線標準，包括你下一課會壓接的 T568A 和 T568B 線序。",
    "互聯網供應商不在這張名單上。供應商賣給你一條連接。它不撰寫 802.3。NVRAM 是記憶體，不是標準組織。一個家居路由器牌子只是一家公司。",
    "配到覺得悶為止。乙太網或 Wi-Fi：IEEE。一份互聯網協定規範：IETF。OSI 模型：ISO。插頭的顏色次序：TIA/EIA。"
  ], [
    "一定要有人出規則，如果唔係每間廠都會自己發明一種語言。IEEE 出 802 標準。802.3 係 Ethernet。802.11 係 Wi-Fi。題目一講 802.3 或者 802.11，個組織就係 IEEE。",
    "IETF 出互聯網嘅文件，叫 RFC。TCP、IP、HTTP、DNS 嘅規範喺度。ISO 出咗 OSI 參考模型，即係嗰張七層圖。TIA 同 EIA 出布線標準，包括你下一課會壓嘅 T568A 同 T568B 線序。",
    "ISP 唔喺呢張名單。ISP 係賣條線畀你。佢唔寫 802.3。NVRAM 係記憶體，唔係標準組織。一個家居 router 牌子只係一間公司。",
    "配到悶為止。Ethernet 或者 Wi-Fi：IEEE。一份互聯網協定規範：IETF。OSI 模型：ISO。插頭顏色次序：TIA/EIA。"
  ]);

  put("m03s05", [
    "There are two maps of the same journey. OSI has seven layers, and exam questions love the numbers. From the top: 7 application, 6 presentation, 5 session, 4 transport, 3 network, 2 data link, 1 physical. TCP/IP folds the top three into one application layer. People actually build the internet with TCP/IP. Use OSI when the question numbers the layers.",
    "Give each OSI layer a job you can say in one line. Layer 7 is the protocol the program uses, such as HTTP. Layer 6 is format, compression, and encryption. Layer 5 keeps dialogs apart. You often do not see 6 and 5 as separate products. Layer 4 is TCP or UDP and the port numbers. Layer 3 is IP and routing. Layer 2 is the frame and the MAC address. Layer 1 is bits on copper, fiber, or radio.",
    "The name of the message changes as it moves down. Application data becomes a TCP segment or a UDP datagram, then an IP packet, then a frame, then bits. These names are PDUs. A frame is layer 2. A packet is layer 3. A segment is layer 4. If you call everything a packet, the later questions about what a switch reads will fall apart.",
    "A memory line in Cantonese class is fine, then switch to English for the paper: Please Do Not Throw Sausage Pizza Away, from physical up to application, or the reverse from the top. The letters are only a hook. The jobs matter more."
  ], [
    "同一段旅程有兩張地圖。OSI 有七層，考試喜歡用層號。由上而下：7 應用、6 表示、5 會話、4 傳輸、3 網絡、2 數據鏈路、1 實體。TCP/IP 把最上面三層收成一個應用層。人們真正用來建造互聯網的是 TCP/IP。題目用層號時，用 OSI。",
    "每一層 OSI 用一句話說完。第 7 層是程式使用的協定，例如 HTTP。第 6 層是格式、壓縮和加密。第 5 層把對話分開。你往往看不見第 6 層和第 5 層是獨立產品。第 4 層是 TCP 或 UDP 和連接埠。第 3 層是 IP 和路由。第 2 層是訊框和 MAC 位址。第 1 層是銅纜、光纖或無線電上的位元。",
    "訊息向下走時，名稱會變。應用數據變成 TCP 數據段或 UDP 數據報，然後是 IP 封包，然後是訊框，然後是位元。這些名稱是 PDU。訊框是第 2 層。封包是第 3 層。數據段是第 4 層。如果你樣樣都叫封包，後面關於交換器讀什麼的題目會全倒。",
    "課堂可以用廣東話記，考試就要用英文層名。由實體向上的一句順口溜只是鉤子。真正重要的是每一層的工作。"
  ], [
    "同一段路有兩張地圖。OSI 有七層，考試鍾意用層號。由上數落：7 應用、6 表示、5 會話、4 傳輸、3 網絡、2 數據鏈路、1 實體。TCP/IP 將最上面三層摺埋做一個應用層。人真正用來起互聯網嘅係 TCP/IP。題目一用層號，你就用 OSI。",
    "每一層用一句講完。第 7 層係個程式用嘅協定，好似 HTTP。第 6 層係格式、壓縮、加密。第 5 層係將對話分開。你多數睇唔到第 6 同第 5 係獨立產品。第 4 層係 TCP 或者 UDP，同埋 port。第 3 層係 IP 同路由。第 2 層係 frame 同 MAC address。第 1 層係銅線、光纖或者無線電上面嘅 bit。",
    "個訊息向下行，個名會變。應用資料變成 TCP segment 或者 UDP datagram，跟住係 IP packet，跟住係 frame，跟住係 bit。呢啲名叫 PDU。Frame 係第 2 層。Packet 係第 3 層。Segment 係第 4 層。你樣樣都叫 packet，後面問 switch 讀咩嗰啲題會全軍覆沒。",
    "堂上面可以用廣東話記，考場就要用英文層名。順口溜只係一個鉤。真正緊要係每一層做咩工。"
  ]);

  put("m03s06", [
    "Encapsulation means each lower layer wraps the message from the layer above. The sender starts at the application and adds a header at each step. Ethernet also adds a trailer, the FCS. The receiver removes those headers from the bottom up. That reverse action is de-encapsulation. The web server does not read the electrical waveform. Each device peels only the layer it understands.",
    "Watch one packet cross a router, because this is the picture the rest of the course repeats. The router removes the old frame. It reads the IP packet and chooses the next hop. It builds a new frame for the next link. If there is no address translation, the destination IP stays the same. The MAC addresses change, because they belong only to the link the frame is crossing now.",
    "Students reverse this and then cannot explain ARP. The packet is the end-to-end letter. The frame is the envelope for one hop. You change the envelope in every post office. You do not rewrite the address on the letter.",
    "Say the order downward: data, segment, packet, frame, bits. Say the router’s job: peel the frame, route the packet, build a new frame."
  ], [
    "封裝是每一個較低層把上面的訊息包起來。發送端從應用開始，每下一步加一個標頭。乙太網還加一個標尾，就是 FCS。接收端由下向上拆掉這些標頭。相反的動作叫解封裝。網頁伺服器不會去讀電線上的波形。每部設備只剝開自己看得懂的那一層。",
    "看一個封包經過路由器，因為後面整個課程都在重複這張圖。路由器拆掉舊訊框。它讀 IP 封包，選擇下一跳。它為下一條鏈路建立新訊框。如果沒有位址轉換，目的 IP 保持不變。MAC 位址會變，因為它們只屬於訊框現在正要跨過的那條鏈路。",
    "學生把這件事掉轉，然後就解釋不了 ARP。封包是端到端的信。訊框是一跳用的信封。每間郵局都換信封。你不會改寫信上的地址。",
    "向下的次序：數據、數據段、封包、訊框、位元。路由器的工作：拆訊框、為封包選路、建立新訊框。"
  ], [
    "Encapsulation 封裝，即係每一層下面嘅將上面個訊息包起。發送端由應用開始，每落一層加一個 header 標頭。Ethernet 仲會加個 trailer 標尾，就係 FCS。接收端由下向上拆。相反嗰下叫 de-encapsulation 解封裝。個網頁伺服器唔會去讀電線上嘅波形。每部機只剝開自己睇得明嗰層。",
    "睇一個 packet 點樣過一部 router，因為後面成個課程都係重複呢張圖。Router 拆走舊 frame。佢讀個 IP packet，揀下一跳。佢為下一條線起一個新 frame。如果冇做地址轉換，目的 IP 唔變。MAC address 會變，因為佢只屬於而家正要跨過嗰條線。",
    "學生一掉轉，就解釋唔到 ARP。Packet 係端到端嗰封信。Frame 係一跳用嘅信封。每一間郵局都換信封。你唔會改信上面個地址。",
    "向下個次序：資料、segment、packet、frame、bit。Router 嘅工作：拆 frame、為 packet 揀路、起一個新 frame。"
  ]);

  put("m03s07", [
    "A host that wants to send has two questions, and they are answered by different addresses. The IP address answers where the data is going in the end: which network and which host. The MAC address answers who receives the frame on this one link. You need both at the same time.",
    "If the destination IP is in the host’s own subnet, the next device is the destination itself, so the frame uses that device’s MAC. If the destination is outside, the next device is the default gateway, so the frame uses the gateway’s MAC. The packet still carries the server’s IP. The gateway is not written into the packet as the destination.",
    "This single choice explains the most common home fault. Two PCs on the same switch can ping each other, so the MAC path works. Neither can reach the internet, because the gateway is missing or is an address outside their subnet. The host then has a next-hop IP it cannot turn into a frame.",
    "IP is end to end. MAC is hop by hop. Same subnet: ARP for the destination. Other subnet: ARP for the gateway. The next module shows the cable. This rule is the one you will still be using in the bookshop lab."
  ], [
    "想發送的主機有兩個問題，由不同的位址回答。IP 位址回答數據最終去哪裡：哪個網絡、哪部主機。MAC 位址回答這一條鏈路上誰接收訊框。你同時需要兩者。",
    "如果目的 IP 在主機自己的子網絡，下一部設備就是目的地本身，訊框就用那部設備的 MAC。如果目的地在外面，下一部設備是預設閘道，訊框就用閘道的 MAC。封包仍然帶著伺服器的 IP。閘道不會被寫成封包的目的地。",
    "這一個選擇解釋了最常見的家居故障。同一部交換器上的兩部電腦可以互 ping，所以 MAC 路徑是通的。它們都上不了網，因為閘道不見了，或者閘道是子網絡以外的位址。主機就有一個無法放進訊框的下一跳 IP。",
    "IP 是端到端。MAC 是逐跳。同一子網絡：向目的地做 ARP。其他子網絡：向閘道做 ARP。下一課才講線。這條規則你在書店實驗仍然會用。"
  ], [
    "一部主機想傳嘢，有兩個問題，由兩個唔同嘅 address 答。IP address 答資料最終去邊：邊個網絡、邊部主機。MAC address 答呢一條線上邊個收個 frame。兩個要同時有。",
    "如果目的 IP 喺部主機自己個子網絡，下一部機就係目的地本身，個 frame 就用佢個 MAC。如果目的地喺外面，下一部機就係 default gateway 預設閘道，個 frame 就用閘道個 MAC。個 packet 仍然帶住 server 個 IP。閘道唔會被寫成 packet 嘅目的地。",
    "呢一個選擇解釋到最常見嘅屋企故障。同一部 switch 上兩部電腦 ping 到對方，即係 MAC 條路係通嘅。兩部都上唔到網，因為閘道唔見咗，或者個閘道喺佢哋 subnet 外面。部主機就有一個下一跳 IP，但係放唔入 frame。",
    "IP 係端到端。MAC 係逐跳。同一個 subnet：向目的地做 ARP。其他 subnet：向閘道做 ARP。下一課先至講線。呢條規則你去到書店實驗都仲用緊。"
  ]);

  put("m04s01", [
    "The physical layer has a humble job, and everything else waits for it. It turns a frame into bits and puts those bits onto copper, fiber, or radio. On the way back, it receives bits and hands them upward. It does not choose a MAC address and it does not choose an IP address. If there is no link light, you are still here. Do not reconfigure HTTP.",
    "Physical standards describe things you can point at: connectors, cable types, pinouts, encoding, and signaling. A voltage, a pulse of light, a radio wave, an RJ-45 plug, and the bandwidth of a cable are layer 1. TCP port 443 is not. A question that mentions volts, light, pins, or metres of cable wants this layer.",
    "Bandwidth is how much the medium can carry, often in megabits or gigabits per second. It is not the same as the speed you feel at 9 p.m. That measured result is throughput, and the next section separates the words. Here, remember that the physical layer is the bits and the medium.",
    "Troubleshooting starts at this layer more often than students admit. No light, no bits. No bits, no frame. No frame, no packet. The upper layers can be perfect and still have nothing to carry."
  ], [
    "實體層的工作很樸素，其他層都要等它。它把訊框變成位元，放到銅纜、光纖或無線電上。回來的時候，它接收位元並向上交出。它不選 MAC 位址，也不選 IP 位址。如果沒有連線燈，你仍然在這一層。不要去改 HTTP。",
    "實體標準描述你指得到的東西：接頭、線種、針腳、編碼和訊號。電壓、光脈衝、無線電波、RJ-45 插頭，以及線纜的頻寬，都是第 1 層。TCP 連接埠 443 不是。題目提到電壓、光、針腳或線有多長，就要這一層。",
    "頻寬是媒介能運載多少，通常以每秒兆位元或吉位元計算。它不是晚上九時你感受到的速度。那個量度結果是吞吐量，下一節才把兩個詞分開。這裡要記住，實體層是位元和媒介。",
    "排錯從這一層開始的次數，比學生承認的多。沒有燈，就沒有位元。沒有位元，就沒有訊框。沒有訊框，就沒有封包。上面各層可以完全正確，仍然沒有東西可運。"
  ], [
    "實體層份工好朴素，其他層都要等佢。佢將個 frame 變成 bit，放上銅線、光纖或者無線電。返嚟嗰陣，佢收 bit 再交上去。佢唔揀 MAC address，亦都唔揀 IP address。如果連線燈唔着，你仲係喺呢一層。唔好走去改 HTTP。",
    "實體標準講嘅係你指得到嘅嘢：接頭、線種、針腳、編碼、訊號。電壓、一束光、無線電波、個 RJ-45 插頭、條線嘅頻寬，都係第 1 層。TCP port 443 唔係。題目提到電壓、光、針腳或者條線有幾米，就要呢一層。",
    "Bandwidth 頻寬係條媒介可以載幾多，通常用每秒幾多 megabit 或者 gigabit 講。佢唔等於夜晚九點你感覺到嘅速度。量度出嚟嗰個叫 throughput 吞吐量，下一節先至拆開兩個詞。呢度你記住：實體層就係 bit 同媒介。",
    "排錯由呢一層開始嘅次數，多過學生肯認。冇燈就冇 bit。冇 bit 就冇 frame。冇 frame 就冇 packet。上面各層可以完全啱，都冇嘢可以運。"
  ]);

  put("m04s02", [
    "Three performance words are not synonyms. Bandwidth is the capacity of the medium, the number on the specification. Throughput is what you actually move, and it is lower because of headers, congestion, and a noisy line. Goodput is the useful application data, after you remove headers and retransmissions. A link can be a gigabit on the box and still deliver much less goodput to the app.",
    "Latency is delay, how long a packet takes. Jitter is delay that keeps changing. Video and voice notice jitter even when the average delay looks acceptable. A photo backup mostly notices whether the file finishes.",
    "Each medium has a characteristic weakness. Copper gets weaker over distance, which is attenuation, and it picks up electrical noise. Fiber carries light, so electrical noise does not ride along, and it reaches farther. Wireless shares the air. A wall, a distance, or another radio can cut throughput even when the standard says a high number.",
    "When you read a symptom, name the impairment. The signal fades after a long copper run: attenuation. The numbers on the box and the file transfer disagree: throughput is below bandwidth. The call stutters while the average ping looks fine: jitter."
  ], [
    "三個性能詞不是同義詞。頻寬是媒介的容量，規格上的那個數字。吞吐量是你實際搬走的量，因為標頭、擁塞和嘈雜的線，它會更低。有效吞吐量是有用的應用數據，去掉標頭和重傳之後剩下的。盒子上寫着吉位元，應用得到的有效吞吐量仍然可以少很多。",
    "延遲是一個封包要走多久。抖動是延遲不停改變。視像和語音即使平均延遲看起來還可以，也會察覺抖動。相片備份主要在意檔案能不能傳完。",
    "每種媒介有自己的弱點。銅纜距離遠了會變弱，這是衰減，而且它會拾取電雜訊。光纖運載光，電雜訊不會跟着走，所以可以更遠。無線要共享空氣。一堵牆、一段距離，或其他無線電，都可以把吞吐量削低，即使標準寫着一個很大的數字。",
    "讀徵狀時說出損害的名稱。長銅纜之後訊號變弱：衰減。盒子上的數字和檔案傳輸對不上：吞吐量低於頻寬。通話一頓一頓，平均 ping 卻看起來正常：抖動。"
  ], [
    "三個性能詞唔係同義詞。Bandwidth 頻寬係媒介嘅容量，盒上面個數字。Throughput 吞吐量係你實際搬走幾多，因為有 header、擁塞、條線又嘈，所以會低啲。Goodput 有效吞吐量係有用嘅應用資料，除咗 header 同重傳之後剩低嘅。盒上面寫住 gigabit，個 app 拿到嘅 goodput 仍然可以少好多。",
    "Latency 延遲係一個 packet 要行幾耐。Jitter 抖動係段延遲不停變。視像同語音就算平均延遲睇落ok，都會察覺到抖動。備份相主要在意個檔傳不傳得完。",
    "每種媒介有自己嘅弱點。銅線遠咗會弱，呢個叫 attenuation 衰減，而且會拾電雜訊。光纖載光，電雜訊唔會跟住走，所以可以更遠。無線要共享空氣。一堵牆、一段距離，或者其他無線電，都可以將吞吐量削低，就算標準寫住一個好大嘅數字。",
    "睇徵狀就要講出個名。長銅線之後訊號變弱：衰減。盒上面個數字同檔案傳輸對唔上：吞吐量低過頻寬。通話一卡一卡，平均 ping 又睇落正常：抖動。"
  ]);

  put("m04s03", [
    "Copper carries electricity, so it has a distance limit and it can pick up interference. You will meet three forms. UTP is the twisted-pair cable with an RJ-45 plug in homes and offices. STP adds a shield. Coaxial cable is the round cable of older cable-TV and cable internet.",
    "The pairs are twisted for a reason. Noise hits both wires in a more similar way, and the receiver can cancel it. When you crimp a plug, untwist as little as you can. A long untwisted end throws away the protection you just paid for. Category 5e and Category 6 are the grades you see for Gigabit Ethernet. Copper Ethernet in this course is commonly limited to about 100 metres.",
    "Crosstalk is the signal leaking from one pair into another. Attenuation is the signal getting weaker. Both get worse if the cable is too long, crushed, or badly terminated. A link light can still come on while the throughput is poor.",
    "Choose copper when the run is inside a room or a floor and 100 metres is enough. Choose fiber, in the later section, when the run is long or the environment is electrically noisy."
  ], [
    "銅纜運載電，所以有距離限制，也會拾取干擾。你會遇到三種。UTP 是家居和辦公室裡用 RJ-45 插頭的雙絞線。STP 加了屏蔽。同軸纜是舊式有線電視和同軸寬頻那種圓線。",
    "線對絞在一起是有原因的。雜訊以更接近的方式打在兩條線上，接收端就可以把它抵消。壓接插頭時盡量少解開。解開太長，等於把你付了錢的保護扔掉。5e 類和 6 類是吉位乙太網常見的等級。這門課的銅纜乙太網通常大約限制在 100 米。",
    "串擾是訊號從一對線漏到另一對。衰減是訊號變弱。線太長、被壓扁或端接得差，兩者都會更嚴重。連線燈仍然可以亮着，吞吐量卻很差。",
    "距離在一個房間或一層樓之內，而且 100 米夠用，就用銅纜。距離長或者環境電雜訊多，就用後面那一節的光纖。"
  ], [
    "銅線載電，所以有距離限制，亦都會拾干擾。你會見到三種。UTP 係屋企同辦公室用 RJ-45 插頭嘅雙絞線。STP 加咗屏蔽。同軸纜係舊式有線電視同同軸寬頻嗰種圓線。",
    "對線要絞埋，係有原因嘅。雜訊打落兩條線會更似，接收端就可以抵消佢。你壓插頭嗰陣，盡量少解開。解太長，等於將你畀錢買嘅保護掉咗。Cat5e 同 Cat6 係 Gigabit Ethernet 常見等級。呢科嘅銅纜 Ethernet 通常大約限 100 米。",
    "Crosstalk 串擾係訊號由一對漏去另一對。Attenuation 衰減係訊號變弱。線太長、被壓扁，或者駁得差，兩樣都會更嚴重。連線燈可以仍然着，吞吐量卻好差。",
    "距離喺一間房或者一層樓之內，100 米夠用，就用銅線。距離長或者周圍電雜訊多，就用後面講嘅光纖。"
  ]);

  put("m04s04", [
    "The cable is the color order. T568B, the pinout this course uses, is white-orange, orange, white-green, blue, white-blue, green, white-brown, brown. Say it once while you look at a plug. Both ends the same makes a straight-through cable. Swap the orange pair and the green pair at one end and you have a crossover.",
    "Which one you need depends on the devices, when Auto-MDIX is off. Unlike devices use straight-through: a PC to a switch, a switch to a router. Like devices use a crossover: switch to switch, PC to PC. Auto-MDIX lets the port swap the pairs for you, so a straight-through cable often works either way. If the question says Auto-MDIX is disabled, go back to the unlike-or-like rule.",
    "A straight-through cable does not become a crossover because it is long. The pinout decides. A console cable is a different cable again. Do not use it as the user-data path between a PC and a switch.",
    "Exam habit: write the eight colors of T568B, then say both ends the same is straight-through, and unlike devices use that cable when the port will not adapt."
  ], [
    "這條線就是顏色次序。這門課用的 T568B 是白橙、橙、白綠、藍、白藍、綠、白棕、棕。看着插頭說一次。兩端相同就是直通線。一端把橙對和綠對對調，就是交叉線。",
    "Auto-MDIX 關閉時，用哪一種取決於設備。不同設備用直通線：電腦到交換器、交換器到路由器。相同設備用交叉線：交換器到交換器、電腦到電腦。Auto-MDIX 讓埠自己對調線對，所以直通線往往兩種都能用。題目說 Auto-MDIX 關掉，就回到不同用直通、相同用交叉。",
    "直通線不會因為很長就變成交叉線。決定的是線序。Console 線又是另一種線。不要把它當成電腦和交換器之間的用戶數據路徑。",
    "考試習慣：寫下 T568B 的八種顏色，然後說兩端相同是直通線；埠不會自動適應時，不同設備用這條線。"
  ], [
    "條線就係個顏色次序。呢科用 T568B：白橙、橙、白綠、藍、白藍、綠、白棕、棕。望住個插頭講一次。兩端一樣就係 straight-through 直通線。一端將橙對同綠對調轉，就係 crossover 交叉線。",
    "Auto-MDIX 關咗嘅時候，用邊種要睇設備。唔同設備用直通：電腦去 switch、switch 去 router。相同設備用交叉：switch 去 switch、電腦去電腦。Auto-MDIX 係個埠自己幫你調線對，所以直通線好多時兩種都得。題目話 Auto-MDIX 關咗，就返去：唔同用直通，相同用交叉。",
    "直通線唔會因為長就變交叉。決定嘅係線序。Console 線又係另一種線。唔好將佢當作用戶資料線，駁電腦同 switch。",
    "考試習慣：寫低 T568B 八個顏色，然後講兩端一樣係直通；個埠唔會自動適應嘅時候，唔同設備就用呢條。"
  ]);

  put("m04s05", [
    "Fiber carries pulses of light instead of electricity. That is why electrical noise does not ruin it, and why a long run between buildings is a fiber job. Single-mode fiber uses a laser and a very thin core. It is the long-distance choice. Multimode fiber uses an LED or a VCSEL and a wider core. It is the short run inside a building or a campus.",
    "You do not look into a live connector to see if it works. The light can injure an eye even when it looks dim. Use the link light on the switch, or a proper optical power meter. This is not a joke item. It is a safety rule the exam asks in plain language.",
    "The connector and the polish matter in the lab, but the decision in the question is usually mode and distance. Long distance and a laser: single-mode. Shorter building run: multimode. Neither one uses an RJ-45 plug.",
    "Copper is electricity, about 100 metres, and it fears noise. Fiber is light, much farther for single-mode, and you keep your eye away from the port."
  ], [
    "光纖運載光脈衝，不是電。所以電雜訊破壞不了它，建築物之間的長距離也是光纖的工作。單模光纖用激光和很幼的纖芯，是長距離的選擇。多模光纖用 LED 或 VCSEL 和較寬的纖芯，是建築物或校園內部的短距離。",
    "不要為了看看它是否工作而望進正在使用的接頭。光即使看起來暗，也可以傷害眼睛。看交換器上的連線燈，或使用正規的光功率計。這不是玩笑題。這是考試會用白話說的安全規則。",
    "實驗裡接頭和研磨方式會出現，但題目的決定通常是模式和距離。長距離加激光：單模。建築物內較短：多模。兩者都不用 RJ-45 插頭。",
    "銅纜是電，大約 100 米，怕雜訊。光纖是光，單模可以遠得多，而且眼睛要離開埠口。"
  ], [
    "光纖載嘅係光脈衝，唔係電。所以電雜訊整唔窒佢，兩棟樓之間條長路都係光纖嘅工作。Single-mode 單模用激光同好幼嘅芯，係長途選擇。Multimode 多模用 LED 或者 VCSEL，芯闊啲，係建築物或者校園入面嘅短路。",
    "唔好為咗睇佢得唔得而望入一個用緊嘅接頭。道光就算睇落暗，都可以傷眼。睇 switch 上面個連線燈，或者用正規光功率計。呢題唔係玩。考試會用好白嘅字問你呢條安全規則。",
    "實驗入面接頭同研磨方式會出現，但係題目通常係叫你揀模式同距離。長途加激光：單模。樓入面短啲：多模。兩個都唔係用 RJ-45。",
    "銅線係電，大約 100 米，怕雜訊。光纖係光，單模可以遠好多，對眼要離開個埠。"
  ]);

  put("m04s06", [
    "Wireless is a shared room, not a private wire. 802.11 is Wi-Fi. The number on the box is a best case. Walls, distance, other radios, and the number of people on the same access point all change what you actually get. A WLAN is still a LAN. It does not become a WAN because the cable disappeared.",
    "Half-duplex Ethernet, on a shared copper segment, uses CSMA/CD. The device listens, sends, and if it hears a collision it stops, waits a random time, and tries again. Wi-Fi cannot reliably hear every collision, so it uses CSMA/CA: listen, and try not to transmit at the same time as someone else. Full-duplex switched Ethernet does not need CSMA/CD, because each direction has its own path.",
    "A duplex mismatch can leave the link light on. One side thinks it may talk freely, the other side is still listening for collisions. You get CRC errors, late collisions, and a connection that feels randomly slow. Auto-MDIX does not fix that. Auto-MDIX only swaps pairs.",
    "Pair the letters. Shared copper half duplex: CSMA/CD. Wi-Fi: CSMA/CA. The C is collision. CD detects it. CA tries to avoid it."
  ], [
    "無線是一間共享的房間，不是一條私家線。802.11 是 Wi-Fi。盒子上的數字是最好情況。牆壁、距離、其他無線電，以及同一個接入點上的人數，都會改變你實際得到的速度。無線區域網仍然是區域網。線不見了，它不會因此變成廣域網。",
    "共享銅纜上的半雙工乙太網使用 CSMA/CD。設備先聽、再發送；如果聽見碰撞，就停止、隨機等一等、再試。Wi-Fi 不能可靠地聽見每一次碰撞，所以使用 CSMA/CA：先聽，並盡量不要和別人同時發送。全雙工交換乙太網不需要 CSMA/CD，因為每個方向有自己的路徑。",
    "雙工不匹配時，連線燈仍然可以亮着。一邊以為可以自由說，另一邊仍在聽碰撞。你會看到 CRC 錯誤、晚期碰撞，以及一條時快時慢的連接。Auto-MDIX 修不了這個。它只對調線對。",
    "把字母配上。共享銅纜半雙工：CSMA/CD。Wi-Fi：CSMA/CA。C 是碰撞。CD 是偵測它。CA 是盡量避開它。"
  ], [
    "無線係一間共享嘅房，唔係一條私家線。802.11 就係 Wi-Fi。盒上面個數字係最好情況。牆、距離、其他無線電，同埋同一個 access point 上面有幾多人，都會改你實際拿到嘅速度。WLAN 仍然係 LAN。條線唔見咗，唔會因此變 WAN。",
    "共享銅線上嘅半雙工 Ethernet 用 CSMA/CD。部機先聽、再傳；如果聽到碰撞，就停、隨機等一等、再試。Wi-Fi 聽唔齊每一次碰撞，所以用 CSMA/CA：先聽，盡量唔好同人同時傳。全雙工交換 Ethernet 唔使 CSMA/CD，因為每個方向有自己條路。",
    "雙工唔夾嘅時候，連線燈可以仍然着。一邊以為可以自由講，另一邊仲喺度聽碰撞。你會見到 CRC 錯誤、late collision，同埋一條時快時慢嘅線。Auto-MDIX 修唔到呢樣。佢只係調線對。",
    "將字母配上。共享銅線半雙工：CSMA/CD。Wi-Fi：CSMA/CA。C 係碰撞。CD 係偵測到佢。CA 係盡量避開佢。"
  ]);
})();

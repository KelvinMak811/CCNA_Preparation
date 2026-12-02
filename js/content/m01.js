window.CCNA_MODULES = window.CCNA_MODULES || [];
window.CCNA_MODULES.push({
  id: "m01",
  num: 1,
  group: 1,
  title: { en: "Networking Today", zh: "今日的網絡" },
  objective: { en: "Explain the advances in modern network technologies.", zh: "解釋現代網絡技術帶來的改變。" },
  labs: [
    { id: "m01l1", en: "In Packet Tracer, place one switch, three PCs, and one server. Use copper straight-through cables and check that every link light is green.", zh: "在 Packet Tracer 放一部交換器、三部電腦和一部伺服器。用銅纜直連線連接，確認每條線的燈都是綠色。" },
    { id: "m01l2", en: "Switch to Simulation mode and send a simple PDU. Watch the envelope stop at the switch and then go to the correct PC.", zh: "轉到 Simulation 模式送一個簡單 PDU。觀察信封先到交換器，再去正確的電腦。" }
  ],
  sections: [
    {
      id: "m01s01",
      title: { en: "Networks Affect Our Lives", zh: "網絡如何影響日常生活" },
      objective: { en: "Explain how networks affect our daily lives.", zh: "解釋網絡如何影響我們的日常生活。" },
      diagram: "daily",
      caption: { en: "A food order uses a phone, a home router, an ISP, and a shop system.", zh: "一次外賣訂單會經過手機、家居路由器、互聯網供應商和店舖系統。" },
      examTerms: [
        { en: "network", zh: "網絡" },
        { en: "host", zh: "主機" },
        { en: "internet", zh: "互聯網" },
        { en: "data", zh: "數據" }
      ],
      blocks: [
        { type: "p", en: "A network is a group of hosts that can exchange data. A host is any device that sends or receives information: a phone, a laptop, a till, a camera, or a server. The internet is not one giant cable. It is a worldwide collection of networks joined together.", zh: "網絡是一組可以互相交換數據的主機。主機是任何會發送或接收資料的設備，例如手機、手提電腦、收銀機、鏡頭或伺服器。互聯網不是一條巨大的線，而是全球很多網絡連接起來的總和。" },
        { type: "p", en: "Before cheap networks, a shop took orders by phone and wrote them on paper. Now the same order is a message that moves from your phone to a restaurant system in seconds. Work, study, banking, maps, and entertainment all assume the network is there.", zh: "在網絡還未普及時，店舖靠電話接訂單，再用紙筆記下。現在同一個訂單是一則訊息，幾秒內就由你的手機送到餐廳系統。工作、學習、銀行、地圖和娛樂，都假設網絡一直在。" },
        { type: "ul", items: [
          { en: "A host creates, requests, or stores data.", zh: "主機負責產生、索取或存放數據。" },
          { en: "A small network can be one home. The internet connects those small networks.", zh: "小型網絡可以只是一個家。互聯網把這些小型網絡連起來。" },
          { en: "Users see an app. The network's job is to deliver the data to the right host.", zh: "用戶看到的是應用程式。網絡的工作是把數據送到正確的主機。" },
          { en: "When the network fails, the app fails, even if the phone itself is fine.", zh: "網絡故障時，應用程式也會失效，即使手機本身沒有壞。" }
        ]},
        { type: "callout", kind: "example", en: "On a Sunday you order lunch from a phone. The phone joins the home Wi-Fi, the home router sends the order through your ISP, and the restaurant sees it. Later the map updates the rider's location. One ordinary meal used wireless, a router, an ISP, and a cloud app.", zh: "星期日你用手機叫午餐。手機連上家居 Wi-Fi，家居路由器經互聯網供應商把訂單送出，餐廳就看到。其後地圖還會更新騎手位置。一頓普通的飯用到了無線網絡、路由器、互聯網供應商和雲端應用程式。" },
        { type: "callout", kind: "exam", en: "If a question asks what the internet is, choose a worldwide collection of interconnected networks. A cafe Wi-Fi network is only one LAN.", zh: "如果題目問互聯網是什麼，應選「全球互相連接的網絡的集合」。咖啡店的 Wi-Fi 只是一個區域網。" }
      ],
      quiz: [
        { id: "m01s01q1", type: "mc", q: { en: "Which description matches the internet?", zh: "哪一項描述符合互聯網？" }, options: [
          { id: "a", en: "One switch that connects every home in a single building", zh: "一部交換器，連接同一棟樓的所有住宅" },
          { id: "b", en: "A worldwide collection of interconnected networks", zh: "全球互相連接的網絡的集合" },
          { id: "c", en: "Only the Wi-Fi inside one cafe", zh: "只是一間咖啡店裡的 Wi-Fi" },
          { id: "d", en: "A backup copy of one company's files", zh: "一間公司檔案的備份" }
        ], answer: "b", why: { en: "The internet is a network of networks. A cafe Wi-Fi is a LAN. A building switch is one device. A backup is stored data.", zh: "互聯網是網絡的網絡。咖啡店 Wi-Fi 是區域網。大樓裡的交換器只是一部設備。備份只是存放了的數據。" } },
        { id: "m01s01q2", type: "mc", q: { en: "Which device is a host?", zh: "哪一種設備是主機？" }, options: [
          { id: "a", en: "A laptop that sends an email", zh: "一部正在發送電郵的手提電腦" },
          { id: "b", en: "A length of fiber with no devices attached", zh: "一段沒有接上任何設備的光纖" },
          { id: "c", en: "The electrical signal inside a cable", zh: "線裡的電訊號" },
          { id: "d", en: "A written definition of a protocol", zh: "一份寫下來的協定定義" }
        ], answer: "a", why: { en: "A host sends or receives data. Cable and signals are media. A protocol definition is a rule, not a host.", zh: "主機會發送或接收數據。線和訊號是媒介。協定定義是規則，不是主機。" } },
        { id: "m01s01q3", type: "short", q: { en: "What term means a worldwide collection of interconnected networks?", zh: "哪一個詞是指全球互相連接的網絡的集合？" }, model: { en: "The internet.", zh: "互聯網。" }, keywords: [["internet", "互聯網"]], why: { en: "Say the internet. A LAN is only the local piece.", zh: "答案是互聯網。區域網只是本地那一部分。" } }
      ]
    },
    {
      id: "m01s02",
      title: { en: "Network Components", zh: "網絡組件" },
      objective: { en: "Explain how host and network devices are used.", zh: "解釋主機和網絡設備怎樣被使用。" },
      diagram: "devices",
      caption: { en: "Every network is end devices, intermediary devices, and media.", zh: "每個網絡都由終端設備、中介設備和媒介組成。" },
      examTerms: [
        { en: "end device", zh: "終端設備" },
        { en: "intermediary device", zh: "中介設備" },
        { en: "medium", zh: "媒介" },
        { en: "server", zh: "伺服器" },
        { en: "client", zh: "客戶端" }
      ],
      blocks: [
        { type: "p", en: "Network components fall into three groups. End devices are the hosts people use, or the servers that answer them. Intermediary devices move data between hosts. Media are the paths: copper, fiber, or radio.", zh: "網絡組件分成三類。終端設備是人使用的主機，或回應它們的伺服器。中介設備負責在主機之間轉發數據。媒介是路徑：銅纜、光纖或無線電波。" },
        { type: "table", caption: { en: "What each group does", zh: "每一類負責什麼" }, headers: [{ en: "Group", zh: "類別" }, { en: "Examples", zh: "例子" }, { en: "Job", zh: "工作" }], rows: [
          [{ en: "End device", zh: "終端設備" }, { en: "PC, phone, printer, IP phone, camera", zh: "電腦、手機、打印機、IP 電話、鏡頭" }, { en: "Create or consume data", zh: "產生或使用數據" }],
          [{ en: "Intermediary", zh: "中介設備" }, { en: "Switch, router, wireless access point, firewall", zh: "交換器、路由器、無線接入點、防火牆" }, { en: "Forward, filter, or secure traffic", zh: "轉發、過濾或保護流量" }],
          [{ en: "Media", zh: "媒介" }, { en: "UTP, fiber, wireless", zh: "UTP、光纖、無線" }, { en: "Carry bits", zh: "運載位元" }]
        ]},
        { type: "ul", items: [
          { en: "A client asks for a service. A server provides it. One physical computer can be a client for one app and a server for another.", zh: "客戶端索取服務，伺服器提供服務。同一部電腦可以在一個應用裡是客戶端，在另一個應用裡是伺服器。" },
          { en: "A switch connects devices in the same local network and forwards Ethernet frames.", zh: "交換器連接同一個本地網絡的設備，並轉發乙太網訊框。" },
          { en: "A router connects different networks and forwards IP packets.", zh: "路由器連接不同的網絡，並轉發 IP 封包。" },
          { en: "A wireless access point connects Wi-Fi clients to the wired network.", zh: "無線接入點把 Wi-Fi 客戶端接到有線網絡。" },
          { en: "A firewall decides which traffic is allowed to pass.", zh: "防火牆決定哪些流量可以通過。" }
        ]},
        { type: "callout", kind: "example", en: "In a Mong Kok bookshop the till and the card reader are end devices. The small switch under the counter is an intermediary device. The cable between them is the medium. The shop's router is the intermediary device that reaches the bank.", zh: "旺角一間書店裡，收銀機和讀卡機是終端設備。櫃檯下的小交換器是中介設備。它們之間的線是媒介。書店的路由器是通往銀行的中介設備。" },
        { type: "callout", kind: "exam", en: "Do not call a switch a host just because it has an IP address for management. In this course its job is still to forward frames.", zh: "不要因為交換器有一個管理用 IP，就叫它做主機。在這門課裡，它的工作仍然是轉發訊框。" }
      ],
      quiz: [
        { id: "m01s02q1", type: "mc", q: { en: "Which list contains only intermediary devices?", zh: "哪一組全部都是中介設備？" }, options: [
          { id: "a", en: "Laptop, printer, IP phone", zh: "手提電腦、打印機、IP 電話" },
          { id: "b", en: "Switch, router, wireless access point", zh: "交換器、路由器、無線接入點" },
          { id: "c", en: "Fiber, copper, radio", zh: "光纖、銅纜、無線電波" },
          { id: "d", en: "Server, tablet, camera", zh: "伺服器、平板、鏡頭" }
        ], answer: "b", why: { en: "Switches, routers, and access points forward traffic. Laptops, printers, servers, tablets, and cameras are end devices. Fiber, copper, and radio are media.", zh: "交換器、路由器和接入點負責轉發流量。手提電腦、打印機、伺服器、平板和鏡頭是終端設備。光纖、銅纜和無線電波是媒介。" } },
        { id: "m01s02q2", type: "mc", q: { en: "What is the role of network media?", zh: "網絡媒介的角色是什麼？" }, options: [
          { id: "a", en: "To decide the best route across the internet", zh: "決定穿越互聯網的最佳路線" },
          { id: "b", en: "To carry bits from one device to another", zh: "把位元從一部設備運到另一部" },
          { id: "c", en: "To store user files", zh: "存放用戶檔案" },
          { id: "d", en: "To assign IP addresses", zh: "分配 IP 位址" }
        ], answer: "b", why: { en: "Media carry the signal. Routing is a router's job. Storing files is a server's job. Assigning addresses is DHCP or manual configuration.", zh: "媒介運載訊號。選擇路線是路由器的工作。存放檔案是伺服器的工作。分配位址是 DHCP 或人手設定。" } },
        { id: "m01s02q3", type: "short", q: { en: "Name the device that connects different IP networks.", zh: "說出負責連接不同 IP 網絡的設備。" }, model: { en: "A router.", zh: "路由器。" }, keywords: [["router", "路由器"]], why: { en: "A switch connects devices inside one local network. A router connects networks.", zh: "交換器連接同一個本地網絡裡的設備。路由器連接不同的網絡。" } }
      ]
    },
    {
      id: "m01s03",
      title: { en: "Network Representations and Topologies", zh: "網絡表示法與拓撲" },
      objective: { en: "Explain network representations and how they are used in network topologies.", zh: "解釋網絡表示法，以及它們如何用於網絡拓撲。" },
      diagram: "topologies",
      caption: { en: "A star uses one central switch. A full mesh links every router to every other router.", zh: "星型用一部中央交換器。全網狀把每部路由器都和其餘路由器相連。" },
      examTerms: [
        { en: "topology", zh: "拓撲" },
        { en: "physical topology", zh: "實體拓撲" },
        { en: "logical topology", zh: "邏輯拓撲" },
        { en: "star", zh: "星型" },
        { en: "mesh", zh: "網狀" }
      ],
      blocks: [
        { type: "p", en: "A topology is the arrangement of devices and links. A diagram is a representation of that arrangement. People use simple icons so a stranger can see where a PC, a switch, and a router sit without opening the cabinet.", zh: "拓撲是設備和連線的排列方式。網絡圖是這種排列的表示法。人們用簡單圖示，讓陌生人不用打開機櫃，也能看出電腦、交換器和路由器在哪裡。" },
        { type: "ul", items: [
          { en: "Physical topology is how the cables and devices are actually placed.", zh: "實體拓撲是線和設備實際怎樣擺放。" },
          { en: "Logical topology is how data moves, which can differ from the cable map. A Wi-Fi network is a logical bus on a shared radio channel, even when the drawing looks like a star around an access point.", zh: "邏輯拓撲是數據怎樣流動，可以和布線圖不同。Wi-Fi 在共享的無線頻道上像一條邏輯匯流排，即使圖上看起來是圍繞接入點的星型。" },
          { en: "Star: every device connects to one central device, usually a switch. One cable failure affects only that device. Failure of the central switch affects everyone.", zh: "星型：每部設備接到一部中央設備，通常是交換器。一條線壞了，通常只影響那一部設備。中央交換器壞了，就影響所有人。" },
          { en: "Full mesh: every device has a link to every other device. The number of links is n(n-1)/2. Four routers need 6 links.", zh: "全網狀：每部設備都和其他每一部有連線。連線數是 n(n-1)/2。四部路由器需要 6 條線。" },
          { en: "Partial mesh: only the important paths are duplicated. It costs less than a full mesh and still gives some fault tolerance.", zh: "部分網狀：只為重要路徑做備用。成本低於全網狀，仍然有一定容錯。" },
          { en: "Bus and ring appear in older diagrams. A break in a simple bus or ring can split the network.", zh: "匯流排和環型多見於舊式圖。簡單匯流排或環型只要斷一處，網絡就可能被切開。" }
        ]},
        { type: "callout", kind: "example", en: "A classroom has one switch in a wall cabinet and a cable to each desk. That is a physical star. If your cable is unplugged, the classmate next to you stays online.", zh: "課室的牆櫃裡有一部交換器，每張書檯各有一條線。這是實體星型。如果你的線被拔掉，旁邊的同學仍然在線。" },
        { type: "callout", kind: "exam", en: "Four routers in a full mesh need 6 links, not 4 and not 12. Use n(n-1)/2 and do not count each link twice.", zh: "四部路由器的全網狀需要 6 條線，不是 4，也不是 12。用 n(n-1)/2，不要把同一條線數兩次。" }
      ],
      quiz: [
        { id: "m01s03q1", type: "mc", q: { en: "How many links does a full mesh of 5 routers need?", zh: "五部路由器的全網狀需要多少條連線？" }, options: [
          { id: "a", en: "5", zh: "5" },
          { id: "b", en: "8", zh: "8" },
          { id: "c", en: "10", zh: "10" },
          { id: "d", en: "20", zh: "20" }
        ], answer: "c", why: { en: "n(n-1)/2 = 5×4/2 = 10. The answer 20 counts each link from both ends.", zh: "n(n-1)/2 = 5×4/2 = 10。答 20 是把每條線從兩端各數了一次。" } },
        { id: "m01s03q2", type: "mc", q: { en: "Which topology connects every end device to one central switch?", zh: "哪一種拓撲把每部終端都接到同一部中央交換器？" }, options: [
          { id: "a", en: "Star", zh: "星型" },
          { id: "b", en: "Full mesh", zh: "全網狀" },
          { id: "c", en: "Point-to-point only between routers", zh: "只在路由器之間的點對點" },
          { id: "d", en: "A single bus with no central device", zh: "沒有中央設備的單一匯流排" }
        ], answer: "a", why: { en: "That central connection point is a star. A full mesh has many links and no single center.", zh: "那個中央連接點就是星型。全網狀有很多連線，沒有單一中心。" } },
        { id: "m01s03q3", type: "short", q: { en: "What is the difference between a physical topology and a logical topology? Answer in one sentence.", zh: "用一句話說出實體拓撲和邏輯拓撲的分別。" }, model: { en: "Physical topology is how devices and cables are placed. Logical topology is how data flows.", zh: "實體拓撲是設備和線怎樣擺放。邏輯拓撲是數據怎樣流動。" }, keywords: [["physical", "實體"], ["logical", "邏輯"]], why: { en: "Mention both placement and data flow. A drawing of cables is not always the same as the path of the bits.", zh: "兩樣都要提到：實際擺放，以及數據流動。布線圖不一定等於位元真正走的路。" } },
        { id: "m01s03q4", type: "long", q: { en: "A small office wants every PC connected, and it also wants the network to keep working if one PC's cable is damaged. Which topology fits, and what single failure would still stop the whole office?", zh: "一間小公司想每部電腦都連上網，而且希望其中一條電腦線壞了，其他電腦仍然可以工作。哪種拓撲適合？還有哪一種單一故障仍然會令全公司停下來？" }, model: { en: "Use a star with a central switch. One damaged PC cable affects only that PC. If the central switch fails, the whole office loses the LAN.", zh: "用一部中央交換器組成星型。一條電腦線壞了，只影響那部電腦。如果中央交換器故障，整個辦公室的區域網都會停。" }, points: [
          { en: "Names the star topology.", zh: "指出星型拓撲。" },
          { en: "Says one cable failure is limited to one PC.", zh: "說明一條線故障只影響一部電腦。" },
          { en: "Says the central switch is the remaining single point of failure.", zh: "說明中央交換器仍是單一故障點。" }
        ], why: { en: "Star is the normal LAN design because cable faults stay local. The center is the part you protect with a spare switch or a support contract.", zh: "星型是一般區域網的做法，因為線的故障留在本地。中央設備才是你要用備用交換器或維修安排去保護的部分。" } }
      ]
    },
    {
      id: "m01s04",
      title: { en: "Common Types of Networks", zh: "常見網絡類型" },
      objective: { en: "Compare the characteristics of common types of networks.", zh: "比較常見網絡類型的特性。" },
      diagram: "lanWan",
      caption: { en: "A LAN is local. A WAN joins LANs that are far apart. The internet is many of both.", zh: "區域網是本地的。廣域網把相距很遠的區域網連起來。互聯網包含很多這兩種網絡。" },
      examTerms: [
        { en: "LAN", zh: "區域網" },
        { en: "WAN", zh: "廣域網" },
        { en: "WLAN", zh: "無線區域網" },
        { en: "PAN", zh: "個人區域網" },
        { en: "MAN", zh: "都會網絡" }
      ],
      blocks: [
        { type: "p", en: "Networks are named by how far they reach and who runs them. The names overlap in real life, so learn the usual meaning the exam expects.", zh: "網絡會按覆蓋範圍和由誰管理來命名。現實中這些名稱會重疊，所以先記住考試預期的一般意思。" },
        { type: "table", caption: { en: "Types you must recognize", zh: "必須認得的類型" }, headers: [{ en: "Type", zh: "類型" }, { en: "Usual size", zh: "一般範圍" }, { en: "Example", zh: "例子" }], rows: [
          ["PAN", { en: "Around one person", zh: "一個人周圍" }, { en: "Phone linked to earbuds by Bluetooth", zh: "手機用藍牙連耳機" }],
          ["LAN", { en: "One home, room, or office floor", zh: "一個家、一個房間或一層辦公室" }, { en: "Classroom switch and PCs", zh: "課室的交換器和電腦" }],
          ["WLAN", { en: "A LAN that uses radio", zh: "使用無線電波的區域網" }, { en: "Campus Wi-Fi", zh: "校園 Wi-Fi" }],
          ["MAN", { en: "A city or a large campus", zh: "一個城市或大型校園" }, { en: "Links between buildings in one district", zh: "同一區內建築物之間的連線" }],
          ["WAN", { en: "Between cities or countries", zh: "城市與城市、國家與國家之間" }, { en: "A company link from Hong Kong to Singapore", zh: "公司由香港到新加坡的連線" }],
          [{ en: "Internet", zh: "互聯網" }, { en: "Worldwide", zh: "全球" }, { en: "Your ISP joined to other ISPs", zh: "你的互聯網供應商和其他供應商相連" }]
        ]},
        { type: "ul", items: [
          { en: "You usually own the LAN equipment. A WAN link is often rented from a service provider.", zh: "區域網的設備通常是你自己的。廣域網線路很多時向服務供應商租用。" },
          { en: "A WLAN is a type of LAN. It is not automatically a WAN just because it has no cable.", zh: "無線區域網是區域網的一種。沒有線並不會自動把它變成廣域網。" },
          { en: "Intranet is a private network that uses internet-style tools. Extranet lets partners in. The internet is public.", zh: "內聯網是使用互聯網式工具的私人網絡。外聯網讓合作夥伴進入。互聯網是公開的。" }
        ]},
        { type: "callout", kind: "example", en: "Your earbuds and phone are a PAN. The Wi-Fi in the HKIT classroom is a WLAN and also a LAN. The school's link to the public internet crosses a WAN owned by the ISP.", zh: "你的耳機和手機是個人區域網。香港資訊科技學院課室的 Wi-Fi 是無線區域網，也是區域網。學校接到公共互聯網的線路，會經過互聯網供應商的廣域網。" }
      ],
      quiz: [
        { id: "m01s04q1", type: "mc", q: { en: "A company rents a link between its Hong Kong office and its London office. What type of network is that link?", zh: "一間公司租用香港辦公室和倫敦辦公室之間的線路。這條線路屬於哪一種網絡？" }, options: [
          { id: "a", en: "PAN", zh: "個人區域網" },
          { id: "b", en: "LAN", zh: "區域網" },
          { id: "c", en: "WAN", zh: "廣域網" },
          { id: "d", en: "WLAN only", zh: "只是無線區域網" }
        ], answer: "c", why: { en: "A long-distance provider link between sites is a WAN. The office network at each end is a LAN.", zh: "兩個地點之間由供應商提供的長途線路是廣域網。兩邊辦公室內部的網絡才是區域網。" } },
        { id: "m01s04q2", type: "mc", q: { en: "Which network is limited to devices around one person, such as a phone and a headset?", zh: "哪一種網絡只覆蓋一個人周圍的設備，例如手機和耳機？" }, options: [
          { id: "a", en: "PAN", zh: "個人區域網" },
          { id: "b", en: "MAN", zh: "都會網絡" },
          { id: "c", en: "WAN", zh: "廣域網" },
          { id: "d", en: "Internet", zh: "互聯網" }
        ], answer: "a", why: { en: "PAN means personal area network. MAN is city-sized. WAN and the internet are much larger.", zh: "PAN 是個人區域網。MAN 大約是城市範圍。廣域網和互聯網大得多。" } },
        { id: "m01s04q3", type: "short", q: { en: "Is campus Wi-Fi a LAN or a WAN? Give the usual name and the wireless name.", zh: "校園 Wi-Fi 是區域網還是廣域網？寫出一般名稱和無線名稱。" }, model: { en: "It is a LAN, specifically a WLAN.", zh: "它是區域網，具體說是無線區域網 WLAN。" }, keywords: [["lan", "區域網"], ["wlan", "無線"]], why: { en: "Wi-Fi does not make it a WAN. It is a wireless LAN.", zh: "有 Wi-Fi 不會把它變成廣域網。它是無線區域網。" } }
      ]
    },
    {
      id: "m01s05",
      title: { en: "Internet Connections", zh: "互聯網連接" },
      objective: { en: "Explain how LANs and WANs interconnect to the internet.", zh: "解釋區域網和廣域網如何連接成互聯網。" },
      diagram: "lanWan",
      caption: { en: "Home and campus LANs reach the internet through an ISP.", zh: "家居和校園區域網經互聯網供應商連接互聯網。" },
      examTerms: [
        { en: "ISP", zh: "互聯網服務供應商" },
        { en: "broadband", zh: "寬頻" },
        { en: "dedicated leased line", zh: "專線" },
        { en: "DSL", zh: "數碼用戶線路" },
        { en: "cable", zh: "同軸寬頻" }
      ],
      blocks: [
        { type: "p", en: "A home or a school does not connect to every other network by itself. It connects to an Internet Service Provider. The ISP connects to other ISPs. That chain is how a LAN reaches the internet.", zh: "一個家或一間學校不會自己連到全世界每一個網絡。它先連到互聯網服務供應商。供應商再連到其他供應商。區域網就是這樣到達互聯網。" },
        { type: "table", caption: { en: "Common access methods", zh: "常見接入方式" }, headers: [{ en: "Method", zh: "方式" }, { en: "Medium", zh: "媒介" }, { en: "Usual use", zh: "一般用途" }], rows: [
          ["DSL", { en: "Telephone copper", zh: "電話銅線" }, { en: "Homes, distance from the telephone exchange matters", zh: "家居，距離電話機樓會影響表現" }],
          [{ en: "Cable", zh: "同軸寬頻" }, { en: "Cable-TV coax", zh: "有線電視同軸纜" }, { en: "Homes sharing a neighborhood segment", zh: "家居，同一區的用戶會共享一段線路" }],
          [{ en: "Fiber", zh: "光纖" }, { en: "Optical fiber", zh: "光纖" }, { en: "Homes and businesses that need high speed", zh: "需要高速的家居和企業" }],
          [{ en: "Cellular", zh: "流動網絡" }, { en: "Radio via a mobile network", zh: "經流動網絡的無線電波" }, { en: "Phones and backup links", zh: "手機和備用線路" }],
          [{ en: "Satellite", zh: "衛星" }, { en: "Radio to a satellite", zh: "發向衛星的無線電波" }, { en: "Places with no ground cable; higher delay", zh: "沒有地面線路的地方；延遲較高" }],
          [{ en: "Leased line", zh: "專線" }, { en: "A dedicated provider circuit", zh: "供應商提供的專用電路" }, { en: "Business sites that need a private WAN", zh: "需要私人廣域網的企業據點" }]
        ]},
        { type: "ul", items: [
          { en: "Broadband means an always-on high-speed connection, compared with old dial-up.", zh: "寬頻是指相對舊式撥號、長期在線的高速連接。" },
          { en: "A leased line is reserved for one customer. Cable internet in a building may share capacity with neighbors.", zh: "專線保留給一個客戶。大廈裡的同軸寬頻可能和鄰居共享容量。" },
          { en: "Satellite works almost anywhere you can see the sky, and the signal travel time is long.", zh: "只要看得到天空，衛星通常就能用，但訊號旅途時間較長。" }
        ]},
        { type: "callout", kind: "example", en: "Many Hong Kong homes use a fiber service from an ISP such as HKBN or PCCW. The fiber ends at a home gateway. That box is your LAN's door to the ISP. A village house with no fiber might use 4G or 5G, or satellite where even mobile service is weak.", zh: "很多香港家居使用 HKBN 或電訊盈科這類供應商的光纖。光纖接到家居閘道器。這部裝置就是你家區域網通往供應商的門。沒有光纖的村屋可能用 4G 或 5G；流動網絡也很弱的地方才會考慮衛星。" }
      ],
      quiz: [
        { id: "m01s05q1", type: "mc", q: { en: "Which connection is a dedicated circuit usually rented by a business between two sites?", zh: "哪一種連接通常是企業為兩個據點租用的專用電路？" }, options: [
          { id: "a", en: "Leased line", zh: "專線" },
          { id: "b", en: "Bluetooth PAN", zh: "藍牙個人區域網" },
          { id: "c", en: "A single console cable", zh: "一條 console 線" },
          { id: "d", en: "An Ethernet crossover cable between two PCs", zh: "兩部電腦之間的乙太網交叉線" }
        ], answer: "a", why: { en: "A leased line is a dedicated WAN service. Bluetooth, console cables, and a crossover between two PCs are local connections.", zh: "專線是專用的廣域網服務。藍牙、console 線和兩部電腦之間的交叉線都是本地連接。" } },
        { id: "m01s05q2", type: "mc", q: { en: "Why does satellite internet often have higher delay than city fiber?", zh: "為什麼衛星互聯網的延遲通常高於市區光纖？" }, options: [
          { id: "a", en: "The signal travels a very long distance to the satellite and back", zh: "訊號要走很遠的距離到衛星再回來" },
          { id: "b", en: "Satellite does not use IP", zh: "衛星不使用 IP" },
          { id: "c", en: "A satellite link cannot carry bits", zh: "衛星線路不能運載位元" },
          { id: "d", en: "Satellite is a LAN technology", zh: "衛星是一種區域網技術" }
        ], answer: "a", why: { en: "Delay follows distance. A trip to orbit and back is long. Satellite still carries IP traffic; it is a WAN access method.", zh: "延遲跟距離有關。去到軌道再回來的路程很長。衛星仍然運載 IP 流量，它是一種廣域網接入方式。" } },
        { id: "m01s05q3", type: "short", q: { en: "What does ISP stand for?", zh: "ISP 的全寫是什麼？" }, model: { en: "Internet Service Provider.", zh: "Internet Service Provider，互聯網服務供應商。" }, keywords: [["internet service provider", "互聯網服務供應商", "互聯網供應商"]], why: { en: "The ISP is the organization that connects your LAN to the internet.", zh: "ISP 就是把你的區域網接到互聯網的機構。" } }
      ]
    },
    {
      id: "m01s06",
      title: { en: "Reliable Networks", zh: "可靠網絡" },
      objective: { en: "Describe the four basic requirements of a reliable network.", zh: "描述可靠網絡的四項基本要求。" },
      diagram: "reliable",
      caption: { en: "Fault tolerance, scalability, QoS, and security.", zh: "容錯、可擴展性、服務品質和安全性。" },
      examTerms: [
        { en: "fault tolerance", zh: "容錯" },
        { en: "scalability", zh: "可擴展性" },
        { en: "quality of service", zh: "服務品質" },
        { en: "redundancy", zh: "冗餘" }
      ],
      blocks: [
        { type: "p", en: "A reliable network does four jobs well. It survives failure, it can grow, it can favor important traffic, and it can protect data and access. The exam treats these as four separate requirements.", zh: "一個可靠的網絡要做好四件事。它要能承受故障、可以擴充、可以讓重要流量優先，以及可以保護數據和存取。考試把這四項當成各自獨立的要求。" },
        { type: "ul", items: [
          { en: "Fault tolerance uses redundancy. If one link or device fails, another path still carries the traffic. Packet-switched networks can reroute. A single circuit with no spare is not fault tolerant.", zh: "容錯靠冗餘。一條線或一部設備故障時，另一條路徑仍然運載流量。分封交換網絡可以改道。一條沒有備用的電路並不容錯。" },
          { en: "Scalability means you can add users, devices, and sites without rebuilding everything. Hierarchical designs and standard protocols help.", zh: "可擴展性是指可以增加用戶、設備和據點，而不用把整個網絡推倒重來。分層設計和標準協定有幫助。" },
          { en: "Quality of service gives priority when the link is busy. Voice and video suffer when packets wait. File downloads can usually wait.", zh: "服務品質在線路繁忙時安排優先次序。語音和影片在封包要等候時會變差。檔案下載通常可以等。" },
          { en: "Security protects confidentiality, integrity, and availability. Confidentiality keeps data private. Integrity stops quiet changes. Availability keeps the service reachable.", zh: "安全性保護保密性、完整性和可用性。保密性讓數據保持私密。完整性防止數據被悄悄改動。可用性讓服務仍然可以到達。" }
        ]},
        { type: "callout", kind: "example", en: "At peak hour an MTR station Wi-Fi can be crowded. A voice call needs QoS more than a photo backup does. If one station router fails and traffic moves to another path, that is fault tolerance. Adding a new station without renumbering the whole railway network is scalability.", zh: "繁忙時間，港鐵站的 Wi-Fi 會很擠。語音通話比相片備份更需要服務品質。如果一部車站路由器故障，流量改走另一條路徑，那就是容錯。新增一個車站而不用把整個鐵路網絡重新編號，就是可擴展性。" },
        { type: "callout", kind: "exam", en: "Match the words exactly. Redundant paths are fault tolerance. Growing smoothly is scalability. Priority is QoS. Locks, encryption, and access control are security.", zh: "用詞要對上。備用路徑是容錯。順利擴充是可擴展性。優先次序是 QoS。上鎖、加密和存取控制是安全性。" }
      ],
      quiz: [
        { id: "m01s06q1", type: "mc", q: { en: "A network has two links between two buildings. When one link is cut, traffic uses the other. Which requirement is this?", zh: "兩棟建築物之間有兩條線路。一條被剪斷時，流量改用另一條。這符合哪一項要求？" }, options: [
          { id: "a", en: "Fault tolerance", zh: "容錯" },
          { id: "b", en: "Scalability", zh: "可擴展性" },
          { id: "c", en: "QoS", zh: "服務品質" },
          { id: "d", en: "A PAN", zh: "個人區域網" }
        ], answer: "a", why: { en: "A spare path is redundancy, which provides fault tolerance. Scalability is about growth. QoS is about priority.", zh: "備用路徑是冗餘，用來提供容錯。可擴展性講的是增長。QoS 講的是優先次序。" } },
        { id: "m01s06q2", type: "mc", q: { en: "Voice packets are forwarded ahead of a large file backup when a link is congested. Which requirement is being applied?", zh: "線路擁塞時，語音封包比大型檔案備份先被轉發。這是在應用哪一項要求？" }, options: [
          { id: "a", en: "QoS", zh: "服務品質" },
          { id: "b", en: "Fault tolerance", zh: "容錯" },
          { id: "c", en: "Physical topology", zh: "實體拓撲" },
          { id: "d", en: "PAN sizing", zh: "個人區域網規模" }
        ], answer: "a", why: { en: "Choosing which traffic goes first is quality of service. Fault tolerance would be a second path, not a queue priority.", zh: "決定哪種流量先走，就是服務品質。容錯會是另一條路徑，而不是佇列裡的優先次序。" } },
        { id: "m01s06q3", type: "short", q: { en: "Name the three parts of network security often called the CIA triad.", zh: "說出網絡安全常說的 CIA 三項。" }, model: { en: "Confidentiality, integrity, and availability.", zh: "保密性、完整性和可用性。" }, keywords: [["confidential", "保密"], ["integrity", "完整"], ["availability", "可用"]], why: { en: "CIA here is not an organization. It is confidentiality, integrity, and availability.", zh: "這裡的 CIA 不是一個機構。它是保密性、完整性和可用性。" } },
        { id: "m01s06q4", type: "long", q: { en: "A clinic is adding 40 new devices next month, needs video calls with specialists, and cannot stop completely if one WAN link fails. Explain which reliable-network requirements matter and why.", zh: "一間診所下個月要增加 40 部設備，需要和專科醫生進行視像通話，而且一條廣域網線路故障時不能完全停擺。解釋哪些可靠網絡的要求相關，以及原因。" }, model: { en: "Scalability matters because 40 devices must be added without a redesign. QoS matters because video is sensitive to delay. Fault tolerance matters because a second WAN path keeps the clinic online. Security still matters because patient data must stay private and unchanged.", zh: "可擴展性相關，因為要加入 40 部設備而不用重新設計。服務品質相關，因為視像對延遲敏感。容錯相關，因為第二條廣域網路徑可以讓診所繼續運作。安全性仍然相關，因為病人資料必須保持私密和不被改動。" }, points: [
          { en: "Matches growth to scalability.", zh: "把增長對上可擴展性。" },
          { en: "Matches video to QoS.", zh: "把視像對上服務品質。" },
          { en: "Matches a spare WAN link to fault tolerance.", zh: "把備用廣域網線路對上容錯。" },
          { en: "Mentions protection of patient data.", zh: "提到保護病人資料。" }
        ], why: { en: "Use the four official requirements by name. A good answer ties each one to a fact in the story.", zh: "要用這四項官方要求的名稱。好的答案會把每一項連到故事裡的一個事實。" } }
      ]
    },
    {
      id: "m01s07",
      title: { en: "Network Trends", zh: "網絡趨勢" },
      objective: { en: "Explain how BYOD, online collaboration, video, and cloud computing change the way we interact.", zh: "解釋自攜裝置、線上協作、視像和雲端運算如何改變我們的互動方式。" },
      diagram: "trends",
      caption: { en: "BYOD, cloud, and video all increase the need for a secure, well-planned network.", zh: "自攜裝置、雲端和視像都會提高對安全、有規劃的網絡的需要。" },
      examTerms: [
        { en: "BYOD", zh: "自攜裝置" },
        { en: "cloud computing", zh: "雲端運算" },
        { en: "data center", zh: "數據中心" },
        { en: "collaboration", zh: "協作" }
      ],
      blocks: [
        { type: "p", en: "Four trends show up in almost every modern network. People bring their own devices. They edit the same file together. They use video. The apps often run in a cloud data center instead of in a cupboard at the office.", zh: "四個趨勢幾乎出現在每一個現代網絡。人們自帶設備。他們一起編輯同一份檔案。他們使用視像。應用程式很多時放在雲端數據中心，而不是辦公室的櫃裡。" },
        { type: "ul", items: [
          { en: "BYOD means bring your own device. It is convenient and it expands the number of untrusted devices that must be controlled.", zh: "BYOD 就是自攜裝置。它方便，但也增加了必須受管控的不受信設備。" },
          { en: "Online collaboration needs identity, shared storage, and steady connectivity. A short outage stops a whole class or meeting.", zh: "線上協作需要身份、共享儲存和穩定連線。短時間中斷就會停下整堂課或整個會議。" },
          { en: "Video uses a lot of bandwidth and hates delay and jitter. Jitter is uneven delay. QoS is one way to protect it.", zh: "視像佔用很多頻寬，而且怕延遲和抖動。抖動是不穩定的延遲。服務品質是保護它的方法之一。" },
          { en: "Cloud computing rents compute and storage. Public cloud is shared infrastructure. Private cloud is for one organization. Hybrid cloud uses both.", zh: "雲端運算是租用運算和儲存。公共雲是共享的基建。私有雲屬於一個機構。混合雲兩者都用。" },
          { en: "Powerline networking can carry data on electrical wiring inside a home. Wireless broadband and smart-home sensors add still more devices.", zh: "電力線網絡可以在家居電線上傳數據。無線寬頻和智能家居感應器會再增加更多設備。" }
        ]},
        { type: "callout", kind: "example", en: "A student joins an evening class on a personal laptop, opens a shared document, and turns on a camera. The laptop is BYOD. The document is collaboration. The camera is video. If the file is stored by a cloud provider, the classroom switch is only the first hop of a much longer path.", zh: "學生晚上用自己的手提電腦上課，打開共享文件，再開啟鏡頭。手提電腦是自攜裝置。共享文件是協作。鏡頭是視像。如果檔案存放在雲端供應商，課室交換器只是一條很長路徑的第一跳。" }
      ],
      quiz: [
        { id: "m01s07q1", type: "mc", q: { en: "What does BYOD mean?", zh: "BYOD 是什麼意思？" }, options: [
          { id: "a", en: "Bring your own device", zh: "自攜裝置" },
          { id: "b", en: "A backup stored only on optical discs", zh: "只存放在光碟上的備份" },
          { id: "c", en: "A bus topology diagram", zh: "一張匯流排拓撲圖" },
          { id: "d", en: "A dedicated leased line", zh: "一條專線" }
        ], answer: "a", why: { en: "BYOD is bring your own device. It creates convenience and a security problem at the same time.", zh: "BYOD 是自攜裝置。它同時帶來方便和安全問題。" } },
        { id: "m01s07q2", type: "mc", q: { en: "Which cloud arrangement uses both a company's own cloud and a public cloud provider?", zh: "哪一種雲端安排會同時使用公司自己的雲和公共雲供應商？" }, options: [
          { id: "a", en: "Hybrid cloud", zh: "混合雲" },
          { id: "b", en: "A PAN", zh: "個人區域網" },
          { id: "c", en: "A console connection", zh: "Console 連接" },
          { id: "d", en: "A ring of hubs", zh: "集線器組成的環" }
        ], answer: "a", why: { en: "Hybrid means both private and public cloud. A PAN, a console cable, and a hub ring are not cloud models.", zh: "混合是指私有雲和公共雲一起使用。個人區域網、console 線和集線器環都不是雲端模式。" } },
        { id: "m01s07q3", type: "short", q: { en: "What is jitter?", zh: "什麼是抖動？" }, model: { en: "Jitter is variation in delay.", zh: "抖動是延遲的變化，也就是延遲不穩定。" }, keywords: [["jitter", "抖動", "variation", "不穩定", "變化"]], why: { en: "Delay is how long a packet takes. Jitter is when that delay keeps changing. Video and voice notice it.", zh: "延遲是一個封包要走多久。抖動是這個時間不停改變。視像和語音會察覺到。" } }
      ]
    },
    {
      id: "m01s08",
      title: { en: "Network Security", zh: "網絡安全" },
      objective: { en: "Identify some basic security threats and solutions for all networks.", zh: "辨認所有網絡都會遇到的基本安全威脅和對策。" },
      diagram: "security",
      caption: { en: "People, access control, device settings, and backups work together.", zh: "人、存取控制、設備設定和備份要一起運作。" },
      examTerms: [
        { en: "threat", zh: "威脅" },
        { en: "vulnerability", zh: "漏洞" },
        { en: "malware", zh: "惡意軟件" },
        { en: "firewall", zh: "防火牆" }
      ],
      blocks: [
        { type: "p", en: "A threat is something that can cause harm. A vulnerability is a weakness that lets the threat succeed. A home network and a bank network face the same kinds of problems at different scales.", zh: "威脅是可能造成傷害的事物。漏洞是讓威脅得逞的弱點。家居網絡和銀行網絡會遇到同一類問題，只是規模不同。" },
        { type: "ul", items: [
          { en: "A virus needs a host file or program and spreads when that file is shared. A worm spreads across the network by itself. A Trojan horse looks useful and hides a harmful action.", zh: "病毒需要寄生在檔案或程式裡，並在檔案被分享時傳播。蠕蟲會自己在網絡上擴散。木馬看起來有用，裡面藏著有害行為。" },
          { en: "Phishing tries to trick a person into giving away a password or paying money. The technical network can be healthy while the person still gets fooled.", zh: "釣魚企圖騙一個人交出密碼或付款。網絡技術上可以很正常，人仍然會被騙。" },
          { en: "Basic protections are strong authentication, a firewall, current software, encryption where data must stay private, and backups.", zh: "基本保護包括強的身份驗證、防火牆、最新的軟件、需要保密時使用加密，以及備份。" },
          { en: "Security must cover the network infrastructure, the data, and the people who use both.", zh: "安全要同時覆蓋網絡基建、數據，以及使用它們的人。" }
        ]},
        { type: "callout", kind: "example", en: "A message pretends to be your bank and asks you to tap a link. That is phishing. The Wi-Fi password being 12345678 is a vulnerability. Installing updates and refusing the link are two different solutions, and you need both.", zh: "一則訊息假裝是銀行，叫你按下連結。這是釣魚。Wi-Fi 密碼設成 12345678 是一個漏洞。安裝更新和拒絕那個連結是兩種不同的對策，兩者都需要。" },
        { type: "callout", kind: "warn", en: "Module 16 goes deeper. For Module 1, be able to name virus, worm, Trojan, and phishing, and match them to a simple defense.", zh: "課題 16 會再深入。課題 1 要能說出病毒、蠕蟲、木馬和釣魚，並配上一個簡單的防禦方法。" }
      ],
      quiz: [
        { id: "m01s08q1", type: "mc", q: { en: "Which malware spreads by itself across a network without waiting for a person to open a file?", zh: "哪一種惡意軟件會自己在網絡上擴散，不用等人打開檔案？" }, options: [
          { id: "a", en: "Worm", zh: "蠕蟲" },
          { id: "b", en: "A straight-through cable", zh: "直連線" },
          { id: "c", en: "A static route", zh: "靜態路由" },
          { id: "d", en: "A fiber connector", zh: "光纖接頭" }
        ], answer: "a", why: { en: "A worm self-replicates over the network. A virus typically needs a host file to be executed or shared by a user action.", zh: "蠕蟲會在網絡上自我複製。病毒通常需要用戶執行或分享一個宿主檔案。" } },
        { id: "m01s08q2", type: "mc", q: { en: "A weakness in software that an attacker could use is called what?", zh: "軟件裡一個攻擊者可以利用的弱點叫什麼？" }, options: [
          { id: "a", en: "A vulnerability", zh: "漏洞" },
          { id: "b", en: "A topology", zh: "拓撲" },
          { id: "c", en: "A preamble", zh: "前導碼" },
          { id: "d", en: "Throughput", zh: "吞吐量" }
        ], answer: "a", why: { en: "A vulnerability is a weakness. A threat is the possible harm. Throughput and topology are network-performance and design words.", zh: "漏洞是弱點。威脅是可能的傷害。吞吐量和拓撲是性能和設計用詞。" } },
        { id: "m01s08q3", type: "short", q: { en: "What kind of attack tricks a person by pretending to be a trusted organization?", zh: "哪一種攻擊會假裝成可信機構來騙人？" }, model: { en: "Phishing.", zh: "釣魚。" }, keywords: [["phishing", "釣魚"]], why: { en: "Phishing targets the person. A firewall does not read every message for you, so user awareness matters.", zh: "釣魚針對的是人。防火牆不會替你看懂每一則訊息，所以用戶意識很重要。" } }
      ]
    },
    {
      id: "m01s09",
      title: { en: "The IT Professional", zh: "資訊科技專業" },
      objective: { en: "Explain employment opportunities in the networking field.", zh: "解釋網絡領域的就業機會。" },
      diagram: "career",
      caption: { en: "Support, administration, security, and infrastructure are common entry paths.", zh: "技術支援、管理、安全和基建是常見的入行方向。" },
      examTerms: [
        { en: "network administrator", zh: "網絡管理員" },
        { en: "help desk", zh: "技術支援" },
        { en: "certification", zh: "認證" },
        { en: "CCNA", zh: "CCNA" }
      ],
      blocks: [
        { type: "p", en: "This course is the first of three that prepare you for associate-level networking work and, after the whole path, for the CCNA exam. The certificate is one piece of evidence. Employers also want lab skill, clear notes, and careful habits.", zh: "這門課是三科中的第一科，用來準備助理級的網絡工作；完成整個路徑後，也可以準備 CCNA 考試。證書只是其中一項證明。僱主還會看實驗能力、清楚的記錄和謹慎的習慣。" },
        { type: "ul", items: [
          { en: "Help-desk and support roles learn symptoms, ask good questions, and keep users working.", zh: "技術支援崗位要辨認徵狀、問對問題，並讓用戶可以繼續工作。" },
          { en: "Network administrators configure devices, document addresses, and make changes safely.", zh: "網絡管理員負責設定設備、記錄位址，以及安全地進行更改。" },
          { en: "Security roles look for misuse and harden devices. Cloud and data-center roles run services at a larger scale.", zh: "安全崗位尋找濫用並加固設備。雲端和數據中心崗位以更大的規模運行服務。" },
          { en: "Communication matters. A correct change that nobody documented will be undone by the next person.", zh: "溝通很重要。一個正確但沒有人記錄的更改，下一個接手的人可能會把它還原。" }
        ]},
        { type: "callout", kind: "example", en: "Keeping a small address list for a family shop is already the same habit a network administrator uses: write down the gateway, the Wi-Fi password location, and who is allowed to change them.", zh: "為家裡的小店寫一張簡單的位址表，已經是網絡管理員的同一種習慣：記下閘道、Wi-Fi 密碼放在哪裡，以及誰可以修改它們。" },
        { type: "callout", kind: "lab", en: "After each Packet Tracer lab in class, save the file with the module number and write one sentence about what you verified. That folder becomes your revision kit in January.", zh: "課堂上每次 Packet Tracer 實驗後，用課題編號儲存檔案，並用一句話寫下你驗證了什麼。這個資料夾會成為你一月複習時的工具。" }
      ],
      quiz: [
        { id: "m01s09q1", type: "mc", q: { en: "Which habit most helps the next administrator after you change a router?", zh: "你改完一部路由器之後，哪一種習慣最能幫助下一位管理員？" }, options: [
          { id: "a", en: "Document what changed and why", zh: "記錄改了什麼，以及為什麼改" },
          { id: "b", en: "Delete the startup configuration immediately", zh: "立刻刪除開機設定" },
          { id: "c", en: "Turn off all passwords so access is faster", zh: "關掉所有密碼，讓進入更快" },
          { id: "d", en: "Hide the only copy of the addressing plan", zh: "把唯一一份定址計劃藏起來" }
        ], answer: "a", why: { en: "Documentation lets someone else understand and support the network. Deleting the configuration, removing passwords, or hiding the plan creates an outage or a security problem.", zh: "記錄讓其他人能夠理解和支援這個網絡。刪除設定、取消密碼或藏起計劃，會造成中斷或安全問題。" } },
        { id: "m01s09q2", type: "mc", q: { en: "CCNA: Introduction to Networks is which part of the three-course CCNA path?", zh: "CCNA: Introduction to Networks 是三科 CCNA 路徑中的哪一部分？" }, options: [
          { id: "a", en: "The first course", zh: "第一科" },
          { id: "b", en: "The final course only", zh: "只是最後一科" },
          { id: "c", en: "A replacement for all lab work", zh: "用來取代所有實驗" },
          { id: "d", en: "A course only about employment law", zh: "一科只講僱傭法的課" }
        ], answer: "a", why: { en: "Introduction to Networks is the first course. Switching, Routing, and Wireless Essentials comes next, then Enterprise Networking, Security, and Automation.", zh: "Introduction to Networks 是第一科。下一科是 Switching, Routing, and Wireless Essentials，然後是 Enterprise Networking, Security, and Automation。" } },
        { id: "m01s09q3", type: "short", q: { en: "Name one entry-level networking job role.", zh: "說出一個入門級的網絡工作崗位。" }, model: { en: "Help desk technician, or network support, or junior network administrator.", zh: "技術支援、網絡支援，或初級網絡管理員。" }, keywords: [["help desk", "support", "administrator", "技術支援", "管理員", "支援"]], why: { en: "Any real support or junior administration role is acceptable. The point is that the course leads to operations work, not only to a multiple-choice exam.", zh: "任何真實的支援或初級管理工作都可以。重點是這門課通向實際操作，而不只是選擇題。" } }
      ]
    }
  ]
});

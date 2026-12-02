window.CCNA_MODULES = window.CCNA_MODULES || [];
window.CCNA_MODULES.push({
  id: "m06",
  num: 6,
  group: 2,
  title: { en: "Data Link Layer", zh: "資料鏈路層" },
  objective: { en: "Explain how media access control in the data link layer supports communication.", zh: "解釋資料鏈路層的媒體存取控制如何支援通訊。" },
  labs: [
    { id: "m06l1", en: "In Simulation mode, open an Ethernet frame and identify the destination MAC, source MAC, type, and FCS.", zh: "在 Simulation 模式打開一個乙太網訊框，指出目的 MAC、來源 MAC、Type 和 FCS。" }
  ],
  sections: [
    {
      id: "m06s01",
      title: { en: "Purpose of the Data Link Layer", zh: "資料鏈路層的目的" },
      objective: { en: "Describe the purpose and function of the data link layer in preparing communication for transmission on specific media.", zh: "描述資料鏈路層如何為特定媒介上的傳輸準備通訊。" },
      diagram: "frame",
      caption: { en: "The data link layer prepares a frame that the physical layer can send.", zh: "資料鏈路層準備一個實體層可以送出的訊框。" },
      examTerms: [{ en: "data link layer", zh: "資料鏈路層" }, { en: "LLC", zh: "LLC" }, { en: "MAC", zh: "MAC" }],
      blocks: [
        { type: "p", en: "The data link layer takes a packet and prepares it for one specific medium. It is divided into two sublayers. LLC talks upward to the network layer. MAC talks downward to the physical medium.", zh: "資料鏈路層接收封包，並為某一種特定媒介做準備。它分成兩個子層。LLC 向上和網絡層溝通。MAC 向下和實體媒介溝通。" },
        { type: "ul", items: [
          { en: "Logical Link Control, LLC, identifies which network-layer protocol is inside the frame and keeps that conversation separate.", zh: "邏輯鏈路控制 LLC 辨認訊框裡是哪一種網絡層協定，並把該通訊分開。" },
          { en: "Media Access Control, MAC, handles framing, MAC addressing, and the rules for placing a frame on the medium.", zh: "媒體存取控制 MAC 負責組訊框、MAC 定址，以及把訊框放到媒介上的規則。" },
          { en: "The data link layer only worries about delivery on the local link, from one NIC to the next NIC. End-to-end delivery across many networks is the network layer.", zh: "資料鏈路層只關心本地鏈路上的傳送，由一張網卡到下一張網卡。跨越多個網絡的端到端傳送是網絡層的工作。" },
          { en: "Different media can use different data-link details. Ethernet and Wi-Fi both deliver frames, with different rules for the air and the cable.", zh: "不同媒介可以使用不同的資料鏈路細節。乙太網和 Wi-Fi 都傳送訊框，但線上和空中的規則不同。" }
        ]},
        { type: "callout", kind: "example", en: "A packet leaving your home router toward the ISP may ride Ethernet on the LAN and a different WAN data-link method on the provider link. The IP packet stays the passenger. The frame changes at each hop.", zh: "一個封包由家居路由器去到互聯網供應商時，在區域網可能坐乙太網，在供應商線路上可能坐另一種廣域網資料鏈路。IP 封包仍然是乘客。每一跳的訊框可以改變。" }
      ],
      quiz: [
        { id: "m06s01q1", type: "mc", q: { en: "Which sublayer controls how a device places a frame on the medium?", zh: "哪一個子層控制設備怎樣把訊框放到媒介上？" }, options: [
          { id: "a", en: "MAC", zh: "MAC" }, { id: "b", en: "Application", zh: "應用層" }, { id: "c", en: "Transport", zh: "傳輸層" }, { id: "d", en: "NVRAM", zh: "NVRAM" }
        ], answer: "a", why: { en: "MAC is media access control. LLC is the upper data-link sublayer that interfaces with the network layer.", zh: "MAC 是媒體存取控制。LLC 是資料鏈路上層子層，用來連接網絡層。" } },
        { id: "m06s01q2", type: "mc", q: { en: "The data link layer is responsible for delivery over what scope?", zh: "資料鏈路層負責哪一個範圍的傳送？" }, options: [
          { id: "a", en: "One local link, from NIC to NIC", zh: "一段本地鏈路，由網卡到網卡" },
          { id: "b", en: "Every router between two cities, using IP only", zh: "只用 IP 跨越兩個城市之間的所有路由器" },
          { id: "c", en: "The choice of an email application", zh: "選擇哪一個電郵應用程式" },
          { id: "d", en: "Saving the startup configuration", zh: "儲存開機設定" }
        ], answer: "a", why: { en: "Hop-by-hop frame delivery is Layer 2. End-to-end packet delivery is Layer 3.", zh: "逐跳的訊框傳送是第 2 層。端到端的封包傳送是第 3 層。" } },
        { id: "m06s01q3", type: "short", q: { en: "Name the two data link sublayers.", zh: "說出資料鏈路層的兩個子層。" }, model: { en: "LLC and MAC.", zh: "LLC 和 MAC。" }, keywords: [["llc"], ["mac"]], why: { en: "LLC faces the network layer. MAC faces the medium.", zh: "LLC 面向網絡層。MAC 面向媒介。" } }
      ]
    },
    {
      id: "m06s02",
      title: { en: "Topologies", zh: "拓撲與媒體存取" },
      objective: { en: "Compare the characteristics of media access control methods on WAN and LAN topologies.", zh: "比較廣域網和區域網拓撲上的媒體存取控制方法。" },
      diagram: "topologies",
      caption: { en: "Shared media need rules for who talks. Point-to-point links are simpler.", zh: "共享媒介需要規定誰可以說話。點對點線路比較簡單。" },
      examTerms: [{ en: "CSMA/CD", zh: "CSMA/CD" }, { en: "CSMA/CA", zh: "CSMA/CA" }, { en: "half duplex", zh: "半雙工" }, { en: "full duplex", zh: "全雙工" }],
      blocks: [
        { type: "ul", items: [
          { en: "Physical topology is the wiring. Logical topology is how the frames see the medium. A star-wired Ethernet LAN behaves as a set of point-to-point links when every switch port is full duplex.", zh: "實體拓撲是布線。邏輯拓撲是訊框怎樣看待媒介。當每個交換器連接埠都是全雙工時，星型布線的乙太網就像一組點對點線路。" },
          { en: "Half duplex means a device can send or receive, not both at once. A shared cable or a hub needs a rule so two devices do not talk together.", zh: "半雙工是指設備可以發送或接收，但不能同時。共享的線或集線器需要規則，避免兩部設備同時說話。" },
          { en: "CSMA/CD is carrier sense, multiple access, with collision detection. Legacy half-duplex Ethernet uses it. A device listens, sends, and stops if it detects a collision.", zh: "CSMA/CD 是載波偵聽、多重存取及碰撞偵測。舊式半雙工乙太網使用它。設備先聽，再發送，如果偵測到碰撞就停止。" },
          { en: "Full-duplex switch links do not have collisions, so CSMA/CD is not used on those links.", zh: "全雙工的交換器連線沒有碰撞，所以這些連線不使用 CSMA/CD。" },
          { en: "CSMA/CA is collision avoidance, used by Wi-Fi. Wireless devices cannot always detect a collision while they transmit, so they try to avoid one.", zh: "CSMA/CA 是碰撞避免，Wi-Fi 使用它。無線設備在發送時不一定能同時偵測碰撞，所以它們盡量避免碰撞。" },
          { en: "WAN links are often point-to-point. Access control is simpler because there are only two ends.", zh: "廣域網線路很多時是點對點。因為只有兩端，存取控制比較簡單。" }
        ]},
        { type: "callout", kind: "exam", en: "Hub and half duplex: think CSMA/CD. Wi-Fi: think CSMA/CA. Modern switch port at full duplex: no collision domain shared with other ports.", zh: "集線器和半雙工：想 CSMA/CD。Wi-Fi：想 CSMA/CA。現代交換器的全雙工連接埠：不會和其他連接埠共享碰撞域。" },
        { type: "callout", kind: "example", en: "A classroom hub, if you still found one, would let every PC hear every transmission and collisions would be possible. The classroom switch gives each PC its own full-duplex cable, so those PCs do not collide with each other.", zh: "如果課室還有一部集線器，每部電腦都會聽到每次傳輸，碰撞是可能的。課室交換器給每部電腦自己的全雙工線，這些電腦就不會互相碰撞。" }
      ],
      quiz: [
        { id: "m06s02q1", type: "mc", q: { en: "Which method do Wi-Fi devices use to reduce collisions?", zh: "Wi-Fi 設備使用哪一種方法來減少碰撞？" }, options: [
          { id: "a", en: "CSMA/CA", zh: "CSMA/CA" }, { id: "b", en: "enable secret", zh: "enable secret" }, { id: "c", en: "T568B", zh: "T568B" }, { id: "d", en: "copy running-config startup-config", zh: "copy running-config startup-config" }
        ], answer: "a", why: { en: "CSMA/CA is collision avoidance for wireless. CSMA/CD is collision detection for legacy half-duplex Ethernet.", zh: "CSMA/CA 是無線的碰撞避免。CSMA/CD 是舊式半雙工乙太網的碰撞偵測。" } },
        { id: "m06s02q2", type: "mc", q: { en: "When is CSMA/CD needed on Ethernet?", zh: "乙太網在什麼時候需要 CSMA/CD？" }, options: [
          { id: "a", en: "Half-duplex shared media", zh: "半雙工的共享媒介" },
          { id: "b", en: "Every full-duplex switch link", zh: "每一條全雙工交換器連線" },
          { id: "c", en: "Only on fiber WANs that have two routers", zh: "只在有兩部路由器的光纖廣域網" },
          { id: "d", en: "Only when using IPv6", zh: "只在使用 IPv6 時" }
        ], answer: "a", why: { en: "Full-duplex switch ports do not share a collision domain. Half-duplex shared Ethernet does.", zh: "全雙工交換器連接埠不共享碰撞域。半雙工共享乙太網才會。" } },
        { id: "m06s02q3", type: "short", q: { en: "What does full duplex allow a NIC to do?", zh: "全雙工允許網卡做什麼？" }, model: { en: "Send and receive at the same time.", zh: "同時發送和接收。" }, keywords: [["same time", "同時", "send and receive", "發送和接收"]], why: { en: "Half duplex is one direction at a time. Full duplex is both directions together.", zh: "半雙工是同一時間只走一個方向。全雙工是兩個方向同時進行。" } }
      ]
    },
    {
      id: "m06s03",
      title: { en: "Data Link Frame", zh: "資料鏈路訊框" },
      objective: { en: "Describe the characteristics and functions of the data link frame.", zh: "描述資料鏈路訊框的特性和功能。" },
      diagram: "frame",
      caption: { en: "Header, data, and trailer. The trailer detects errors on this link.", zh: "標頭、數據和標尾。標尾偵測這一段鏈路上的錯誤。" },
      examTerms: [{ en: "frame", zh: "訊框" }, { en: "header", zh: "標頭" }, { en: "trailer", zh: "標尾" }, { en: "FCS", zh: "FCS" }],
      blocks: [
        { type: "p", en: "A generic frame has a header, the packet as data, and a trailer. The header gets the frame to the next NIC. The trailer lets the receiver test whether the bits changed on the way.", zh: "一個一般的訊框有標頭、作為數據的封包，以及標尾。標頭讓訊框到達下一張網卡。標尾讓接收端檢查位元在路上有沒有被改動。" },
        { type: "ul", items: [
          { en: "The header includes addressing for this hop and a type or control field that says what is inside.", zh: "標頭包含這一跳的定址，以及一個說明裡面是什麼的類型或控制欄位。" },
          { en: "The data field holds the packet. There is a minimum and maximum size so the medium can detect fragments and avoid one frame occupying the link forever.", zh: "數據欄位裝著封包。它有最小和最大長度，讓媒介可以發現殘缺訊框，也避免一個訊框永遠佔住線路。" },
          { en: "The trailer is commonly a frame check sequence, FCS. The sender calculates it. The receiver calculates it again. If they differ, the frame is dropped.", zh: "標尾通常是 frame check sequence，即 FCS。發送端計算它。接收端再計算一次。如果不同，訊框就被丟棄。" },
          { en: "The data link layer does not repair a bad frame by itself in basic Ethernet. A higher protocol such as TCP may retransmit the lost data.", zh: "基本乙太網的資料鏈路層不會自己修復一個壞訊框。TCP 這類更高層協定可能重傳失去的數據。" },
          { en: "Frame fields are different for Ethernet and for a WAN protocol, but the idea of header, data, and trailer stays.", zh: "乙太網和廣域網協定的訊框欄位不同，但標頭、數據和標尾的想法不變。" }
        ]},
        { type: "callout", kind: "example", en: "A damaged copper pair can flip bits in a frame. The FCS fails and the switch drops the frame. The user sees a slow page because TCP has to send the segment again. The first fault was physical, and the frame trailer is what revealed it.", zh: "一對受損的銅線可以翻轉訊框裡的位元。FCS 失敗，交換器丟棄訊框。用戶看到網頁變慢，因為 TCP 要再送一次該段。最初的故障是實體的，而訊框標尾把它揭露出來。" }
      ],
      quiz: [
        { id: "m06s03q1", type: "mc", q: { en: "What happens to a frame when the FCS does not match?", zh: "當 FCS 不相符時，訊框會怎樣？" }, options: [
          { id: "a", en: "It is dropped", zh: "它會被丟棄" },
          { id: "b", en: "It is saved as the startup configuration", zh: "它會被存成開機設定" },
          { id: "c", en: "The router uses it as a default route", zh: "路由器把它當作預設路由" },
          { id: "d", en: "It becomes a DNS record", zh: "它會變成 DNS 記錄" }
        ], answer: "a", why: { en: "A bad FCS means the frame is corrupt. Basic Ethernet discards it rather than delivering damaged data.", zh: "FCS 錯誤代表訊框已損壞。基本乙太網會丟棄它，而不是送出損壞的數據。" } },
        { id: "m06s03q2", type: "mc", q: { en: "Which part of a generic frame identifies the next NIC on this link?", zh: "一般訊框的哪一部分用來識別這一段鏈路上的下一張網卡？" }, options: [
          { id: "a", en: "The header address fields", zh: "標頭裡的位址欄位" },
          { id: "b", en: "Only the application sentence", zh: "只有應用程式的句子" },
          { id: "c", en: "The enable secret", zh: "enable secret" },
          { id: "d", en: "The hex digit A", zh: "十六進位數字 A" }
        ], answer: "a", why: { en: "Layer 2 addressing sits in the frame header. The trailer is for error detection.", zh: "第 2 層定址在訊框標頭。標尾用於錯誤偵測。" } },
        { id: "m06s03q3", type: "short", q: { en: "Name the three parts of a generic frame in order.", zh: "按次序說出一般訊框的三個部分。" }, model: { en: "Header, data, and trailer.", zh: "標頭、數據和標尾。" }, keywords: [["header", "標頭"], ["data", "數據"], ["trailer", "標尾"]], why: { en: "Header, then packet data, then trailer. The FCS lives in the trailer.", zh: "先是標頭，然後是封包數據，最後是標尾。FCS 在標尾。" } }
      ]
    }
  ]
});

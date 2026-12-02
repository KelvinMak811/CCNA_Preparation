window.CCNA_MODULES = window.CCNA_MODULES || [];
window.CCNA_MODULES.push({
  id: "m04",
  num: 4,
  group: 2,
  title: { en: "Physical Layer", zh: "實體層" },
  objective: { en: "Explain how physical layer protocols, services, and network media support communications.", zh: "解釋實體層協定、服務和網絡媒介如何支援通訊。" },
  labs: [
    { id: "m04l1", en: "Make or select a straight-through cable and a crossover cable in Packet Tracer. Connect a PC to a switch with the straight-through cable and confirm the link.", zh: "在 Packet Tracer 選或製作直連線和交叉線。用直連線把電腦接到交換器，並確認連線成功。" }
  ],
  sections: [
    {
      id: "m04s01",
      title: { en: "Purpose of the Physical Layer", zh: "實體層的目的" },
      objective: { en: "Describe the purpose and functions of the physical layer.", zh: "描述實體層的目的和功能。" },
      diagram: "media",
      caption: { en: "The physical layer moves bits as electrical, optical, or radio signals.", zh: "實體層以電、光或無線電波傳送位元。" },
      examTerms: [{ en: "physical layer", zh: "實體層" }, { en: "encoding", zh: "編碼" }, { en: "signaling", zh: "訊號方式" }],
      blocks: [
        { type: "p", en: "The physical layer accepts a frame from the data link layer and places bits onto the medium. It also receives signals and rebuilds bits for the data link layer. It does not decide the IP route.", zh: "實體層從資料鏈路層接收訊框，把位元放到媒介上。它也接收訊號，重組位元後交回資料鏈路層。它不決定 IP 路線。" },
        { type: "ul", items: [
          { en: "Copper uses electrical pulses. Fiber uses light. Wireless uses radio waves.", zh: "銅纜用電脈衝。光纖用光。無線用無線電波。" },
          { en: "The physical layer defines connectors, cables, encoding, and signaling.", zh: "實體層定義接頭、線纜、編碼和訊號方式。" },
          { en: "Encoding is the pattern of signals that represents bits. Signaling is how those signals are placed on the medium.", zh: "編碼是代表位元的訊號圖案。訊號方式是這些訊號怎樣放到媒介上。" },
          { en: "Bandwidth and the physical standard, such as 1000BASE-T, are physical-layer concerns.", zh: "頻寬和實體標準，例如 1000BASE-T，屬於實體層。" }
        ]},
        { type: "callout", kind: "example", en: "A loose RJ-45 clip can drop a link even though the IP address is perfect. That is a physical-layer fault. Changing the subnet mask will not reseat the plug.", zh: "RJ-45 的卡扣鬆了，即使 IP 位址完全正確，連線也會掉。這是實體層故障。改子網絡遮罩不會把插頭重新卡好。" }
      ],
      quiz: [
        { id: "m04s01q1", type: "mc", q: { en: "Which layer places bits onto the medium?", zh: "哪一層把位元放到媒介上？" }, options: [
          { id: "a", en: "Physical", zh: "實體層" }, { id: "b", en: "Transport", zh: "傳輸層" }, { id: "c", en: "Application", zh: "應用層" }, { id: "d", en: "Session", zh: "會話層" }
        ], answer: "a", why: { en: "Bits on the wire, fiber, or radio are the physical layer. Transport handles segments.", zh: "線上、光纖或無線電波上的位元屬於實體層。傳輸層處理段。" } },
        { id: "m04s01q2", type: "mc", q: { en: "Fiber represents bits with what?", zh: "光纖用什麼代表位元？" }, options: [
          { id: "a", en: "Light pulses", zh: "光脈衝" }, { id: "b", en: "IP addresses", zh: "IP 位址" }, { id: "c", en: "TCP ports", zh: "TCP 連接埠" }, { id: "d", en: "Startup configuration text", zh: "開機設定文字" }
        ], answer: "a", why: { en: "Fiber uses light. Copper uses electricity. Wireless uses radio. Addresses and ports are higher-layer fields.", zh: "光纖用光。銅纜用電。無線用無線電波。位址和連接埠是更高層的欄位。" } },
        { id: "m04s01q3", type: "short", q: { en: "Name the three signal types used by copper, fiber, and wireless.", zh: "說出銅纜、光纖和無線使用的三種訊號。" }, model: { en: "Electrical pulses, light pulses, and radio waves.", zh: "電脈衝、光脈衝和無線電波。" }, keywords: [["electric", "電"], ["light", "光"], ["radio", "無線"]], why: { en: "Match the medium to the signal. This is a standard physical-layer question.", zh: "把媒介和訊號配對。這是標準的實體層題目。" } }
      ]
    },
    {
      id: "m04s02",
      title: { en: "Physical Layer Characteristics", zh: "實體層特性" },
      objective: { en: "Describe characteristics of the physical layer.", zh: "描述實體層的特性。" },
      diagram: "media",
      caption: { en: "Bandwidth is capacity. Throughput is what you actually get.", zh: "頻寬是容量。吞吐量是你實際得到的速度。" },
      examTerms: [{ en: "bandwidth", zh: "頻寬" }, { en: "throughput", zh: "吞吐量" }, { en: "latency", zh: "延遲" }, { en: "goodput", zh: "有效吞吐量" }],
      blocks: [
        { type: "ul", items: [
          { en: "Bandwidth is the capacity of a medium, often in bits per second. A 1 Gbps interface has more bandwidth than a 100 Mbps interface.", zh: "頻寬是媒介的容量，通常以每秒位元計。1 Gbps 介面的頻寬高於 100 Mbps 介面。" },
          { en: "Throughput is the actual transfer rate, which is lower because of congestion, errors, and other traffic.", zh: "吞吐量是實際傳輸速率。因為擁塞、錯誤和其他流量，它會低於頻寬。" },
          { en: "Goodput is application data only, after protocol headers are removed from the count.", zh: "有效吞吐量只計算應用數據，不把協定標頭算進去。" },
          { en: "Latency is delay. Sources include the time to put bits on the wire, the distance, queues inside devices, and processing.", zh: "延遲就是等候時間。來源包括把位元放到線上的時間、距離、設備裡的佇列，以及處理時間。" },
          { en: "A physical standard name such as 1000BASE-T means 1000 Mbps, baseband signaling, and twisted-pair copper.", zh: "1000BASE-T 這類名稱代表 1000 Mbps、基帶訊號和雙絞銅纜。" }
        ]},
        { type: "callout", kind: "example", en: "Your home plan says 1000 Mbps. A speed test at 9 p.m. shows 600 Mbps. The plan is bandwidth. The test is closer to throughput. The useful part of a file download, excluding overhead, is goodput.", zh: "家居計劃寫 1000 Mbps。晚上九時的速度測試顯示 600 Mbps。計劃是頻寬。測試比較接近吞吐量。檔案下載中扣掉額外負擔後真正有用的部分是有效吞吐量。" },
        { type: "callout", kind: "exam", en: "Bandwidth is not the same number as throughput. Choose throughput when the question says measured transfer of actual data.", zh: "頻寬和吞吐量不是同一個數字。題目說量度到的實際數據傳輸時，選吞吐量。" }
      ],
      quiz: [
        { id: "m04s02q1", type: "mc", q: { en: "A link is rated 1 Gbps, but a file transfer measures 700 Mbps. What is 700 Mbps?", zh: "一條線路標稱 1 Gbps，但檔案傳輸量度到 700 Mbps。700 Mbps 是什麼？" }, options: [
          { id: "a", en: "Throughput", zh: "吞吐量" }, { id: "b", en: "The MAC address", zh: "MAC 位址" }, { id: "c", en: "A port number", zh: "連接埠編號" }, { id: "d", en: "The FCS", zh: "FCS" }
        ], answer: "a", why: { en: "The rated capacity is bandwidth. The measured transfer is throughput.", zh: "標稱容量是頻寬。量度到的傳輸是吞吐量。" } },
        { id: "m04s02q2", type: "mc", q: { en: "What is latency?", zh: "延遲是什麼？" }, options: [
          { id: "a", en: "Delay", zh: "延遲，也就是等候時間" }, { id: "b", en: "A type of IP address", zh: "一種 IP 位址" }, { id: "c", en: "A password hash", zh: "一種密碼雜湊" }, { id: "d", en: "The number of VTY lines", zh: "VTY 線路的數量" }
        ], answer: "a", why: { en: "Latency means delay. Jitter is variation in that delay.", zh: "Latency 就是延遲。抖動是延遲的變化。" } },
        { id: "m04s02q3", type: "short", q: { en: "Which term counts only application data and excludes protocol overhead?", zh: "哪一個詞只計算應用數據，不包括協定的額外負擔？" }, model: { en: "Goodput.", zh: "Goodput，有效吞吐量。" }, keywords: [["goodput", "有效吞吐"]], why: { en: "Bandwidth is capacity, throughput is actual transfer, goodput is useful application data.", zh: "頻寬是容量，吞吐量是實際傳輸，有效吞吐量是有用的應用數據。" } }
      ]
    },
    {
      id: "m04s03",
      title: { en: "Copper Cabling", zh: "銅纜" },
      objective: { en: "Identify the basic characteristics of copper cabling.", zh: "辨認銅纜的基本特性。" },
      diagram: "utp",
      caption: { en: "Twisted pairs reduce crosstalk. The jacket and installation also matter.", zh: "雙絞可以減少串擾。外皮和安裝方式同樣重要。" },
      examTerms: [{ en: "UTP", zh: "無屏蔽雙絞線" }, { en: "crosstalk", zh: "串擾" }, { en: "attenuation", zh: "衰減" }, { en: "EMI", zh: "電磁干擾" }],
      blocks: [
        { type: "ul", items: [
          { en: "Copper is inexpensive and easy to install. Distance is limited and it is affected by electromagnetic interference, EMI.", zh: "銅纜便宜、容易安裝。距離有限，而且會受電磁干擾 EMI 影響。" },
          { en: "Attenuation is the loss of signal strength over distance.", zh: "衰減是訊號強度隨距離下降。" },
          { en: "Crosstalk is interference between pairs in the same cable. Twisting the pairs reduces it. Untwisting too much at the connector brings it back.", zh: "串擾是同一條線內線對之間的干擾。絞合可以減少它。接頭處絞合被拆得太多，串擾就會回來。" },
          { en: "UTP has no overall metal shield. STP adds shielding and is used where EMI is high. UTP is the common Ethernet cable.", zh: "UTP 沒有整體金屬屏蔽。STP 加了屏蔽，用於電磁干擾高的地方。UTP 是常見的乙太網線。" },
          { en: "Cancellation and varying twist rates are why UTP works despite having no shield.", zh: "訊號抵消和不同的絞合率，是 UTP 即使沒有屏蔽仍能工作的原因。" }
        ]},
        { type: "callout", kind: "example", en: "Running an Ethernet cable tightly beside a fluorescent lamp ballast can introduce EMI. Moving the cable, or using fiber in that plant room, is a physical-layer fix.", zh: "把網線緊貼光管鎮流器布放，可能引入電磁干擾。移開線，或在該機房改用光纖，是實體層的修正。" },
        { type: "callout", kind: "warn", en: "Do not look into a fiber port. Copper is safer to inspect, but fiber light can injure an eye.", zh: "不要望進光纖埠。銅纜檢查相對安全，但光纖的光可以傷害眼睛。" }
      ],
      quiz: [
        { id: "m04s03q1", type: "mc", q: { en: "What problem does twisting the pairs in UTP reduce?", zh: "UTP 把線對絞合，主要減少哪一種問題？" }, options: [
          { id: "a", en: "Crosstalk", zh: "串擾" }, { id: "b", en: "The need for IP addresses", zh: "對 IP 位址的需要" }, { id: "c", en: "TCP retransmission", zh: "TCP 重傳" }, { id: "d", en: "Hostname length", zh: "主機名稱長度" }
        ], answer: "a", why: { en: "Twisting reduces crosstalk. It does not assign IP addresses or change TCP.", zh: "絞合減少串擾。它不會分配 IP 位址，也不會改變 TCP。" } },
        { id: "m04s03q2", type: "mc", q: { en: "Signal loss over a long copper run is called what?", zh: "長距離銅纜上的訊號損失叫什麼？" }, options: [
          { id: "a", en: "Attenuation", zh: "衰減" }, { id: "b", en: "Encapsulation", zh: "封裝" }, { id: "c", en: "Subnetting", zh: "劃分子網絡" }, { id: "d", en: "Enable secret", zh: "enable secret" }
        ], answer: "a", why: { en: "Attenuation is signal loss with distance. Encapsulation, subnetting, and passwords are different topics.", zh: "衰減是訊號隨距離損失。封裝、劃分子網絡和密碼是其他課題。" } },
        { id: "m04s03q3", type: "short", q: { en: "What does UTP stand for?", zh: "UTP 的全寫是什麼？" }, model: { en: "Unshielded twisted pair.", zh: "Unshielded twisted pair，無屏蔽雙絞線。" }, keywords: [["unshielded twisted", "無屏蔽雙絞"]], why: { en: "UTP is unshielded twisted pair. STP is shielded twisted pair.", zh: "UTP 是無屏蔽雙絞線。STP 是屏蔽雙絞線。" } }
      ]
    },
    {
      id: "m04s04",
      title: { en: "UTP Cabling", zh: "UTP 布線" },
      objective: { en: "Explain how UTP cable is used in Ethernet networks.", zh: "解釋 UTP 如何用於乙太網絡。" },
      diagram: "utp",
      caption: { en: "T568B is the usual pinout. Straight-through uses the same standard at both ends.", zh: "T568B 是常用線序。直連線兩端使用同一標準。" },
      examTerms: [{ en: "straight-through", zh: "直連線" }, { en: "crossover", zh: "交叉線" }, { en: "rollover", zh: "反轉線" }, { en: "Auto-MDIX", zh: "Auto-MDIX" }],
      blocks: [
        { type: "p", en: "An Ethernet UTP cable has four pairs and an RJ-45 connector. T568A and T568B define the color order. Both ends must follow a plan or the link will not come up.", zh: "乙太網 UTP 有四對線和一個 RJ-45 接頭。T568A 和 T568B 定義顏色次序。兩端必須按計劃接，否則連線不會起來。" },
        { type: "ul", items: [
          { en: "T568B order: white/orange, orange, white/green, blue, white/blue, green, white/brown, brown.", zh: "T568B 次序：白橙、橙、白綠、藍、白藍、綠、白棕、棕。" },
          { en: "Straight-through uses the same pinout at both ends. It connects unlike devices, such as PC to switch, or switch to router.", zh: "直連線兩端線序相同。它連接不同類設備，例如電腦到交換器，或交換器到路由器。" },
          { en: "Crossover uses T568A at one end and T568B at the other. It connects like devices, such as switch to switch, or PC to PC.", zh: "交叉線一端是 T568A，另一端是 T568B。它連接同類設備，例如交換器到交換器，或電腦到電腦。" },
          { en: "Rollover, or console cable, reverses the pins and is used for the console port, not for ordinary Ethernet data.", zh: "反轉線，也就是 console 線，把針腳反轉，用於 console 埠，不用於普通乙太網數據。" },
          { en: "Auto-MDIX lets many modern interfaces correct a straight-through or crossover mismatch. Exams still expect you to know the traditional cable choice.", zh: "Auto-MDIX 讓很多現代介面自動修正直連線和交叉線的錯配。考試仍然期望你知道傳統的選線方法。" },
          { en: "Cat5e and Cat6 are common. Cat6 supports higher speeds and has tighter performance limits. The maximum permanent copper channel for these Ethernet runs is commonly taught as 100 meters.", zh: "Cat5e 和 Cat6 很常見。Cat6 支援更高速度，性能要求更嚴。這些乙太網銅纜信道的常見教學上限是 100 米。" }
        ]},
        { type: "callout", kind: "example", en: "The cable from a bookshop PC to the switch is straight-through. A cable you use to connect two old switches that lack Auto-MDIX is a crossover. The blue flat cable in a console kit is a rollover cable.", zh: "書店電腦到交換器的線是直連線。用來連接兩部沒有 Auto-MDIX 的舊交換器的線是交叉線。Console 套件裡的藍色扁線是反轉線。" }
      ],
      quiz: [
        { id: "m04s04q1", type: "mc", q: { en: "Which cable traditionally connects a PC to a switch?", zh: "傳統上用哪一種線連接電腦和交換器？" }, options: [
          { id: "a", en: "Straight-through", zh: "直連線" }, { id: "b", en: "Rollover for data", zh: "用反轉線傳數據" }, { id: "c", en: "Fiber only", zh: "只能用光纖" }, { id: "d", en: "A coaxial TV lead with no adapter", zh: "一條沒有轉接器的電視同軸線" }
        ], answer: "a", why: { en: "PC to switch is unlike devices, so straight-through is the traditional choice. Rollover is for console access.", zh: "電腦和交換器是不同類設備，傳統上用直連線。反轉線用於 console。" } },
        { id: "m04s04q2", type: "mc", q: { en: "What is the usual color order name when both ends are white/orange, orange, white/green, blue?", zh: "兩端都以白橙、橙、白綠、藍開始時，這通常是哪一種線序？" }, options: [
          { id: "a", en: "T568B", zh: "T568B" }, { id: "b", en: "A wireless channel", zh: "一個無線頻道" }, { id: "c", en: "IPv6 compression", zh: "IPv6 壓縮" }, { id: "d", en: "A default route", zh: "預設路由" }
        ], answer: "a", why: { en: "T568B starts with the orange pair. T568A starts with the green pair.", zh: "T568B 由橙色線對開始。T568A 由綠色線對開始。" } },
        { id: "m04s04q3", type: "short", q: { en: "Which feature lets a modern switch port accept either a straight-through or a crossover cable?", zh: "哪一項功能讓現代交換器連接埠可以接受直連線或交叉線？" }, model: { en: "Auto-MDIX.", zh: "Auto-MDIX。" }, keywords: [["auto-mdix", "mdix", "automdix"]], why: { en: "Auto-MDIX automatically crosses the pairs if needed. Know the feature and still know the old cable rules.", zh: "Auto-MDIX 會在需要時自動交叉線對。要知道這項功能，也要知道舊的選線規則。" } }
      ]
    },
    {
      id: "m04s05",
      title: { en: "Fiber-Optic Cabling", zh: "光纖布線" },
      objective: { en: "Describe fiber-optic cabling and its main advantages over other media.", zh: "描述光纖，以及它相對其他媒介的主要優點。" },
      diagram: "fiber",
      caption: { en: "Single-mode travels farther. Multimode is common inside buildings.", zh: "單模走得更遠。多模常見於建築物內部。" },
      examTerms: [{ en: "single-mode", zh: "單模" }, { en: "multimode", zh: "多模" }, { en: "core", zh: "纖芯" }],
      blocks: [
        { type: "ul", items: [
          { en: "Fiber carries light, so EMI and crosstalk do not corrupt the signal the way they can on copper.", zh: "光纖運載光，所以電磁干擾和串擾不會像銅纜那樣破壞訊號。" },
          { en: "It supports longer distances and very high bandwidth. It costs more and needs cleaner connectors.", zh: "它支援更長距離和很高的頻寬。成本較高，接頭也要更乾淨。" },
          { en: "Single-mode has a tiny core and a laser. It is used for long distances, including between buildings and in WANs.", zh: "單模的纖芯很細，使用激光。它用於長距離，包括建築物之間和廣域網。" },
          { en: "Multimode has a larger core and is used for shorter runs inside a building or campus.", zh: "多模的纖芯較大，用於建築物或校園內較短的線路。" },
          { en: "Never look into a live fiber. The light may be invisible and still damage an eye. Keep dust caps on unused connectors.", zh: "永遠不要望進正在使用的光纖。光線可能看不見，仍然會傷害眼睛。未使用的接頭要蓋上防塵蓋。" }
        ]},
        { type: "callout", kind: "example", en: "A campus link from one HKIT building to another is a good fiber candidate. A 2-meter cable from a PC to a wall port is a poor place to spend money on fiber when UTP already works.", zh: "香港資訊科技學院兩棟建築物之間的線路很適合用光纖。電腦到牆面插座只有兩米時，UTP 已經足夠，不值得為這段短線付光纖的成本。" }
      ],
      quiz: [
        { id: "m04s05q1", type: "mc", q: { en: "Which fiber type is used for the longest distances?", zh: "哪一種光纖用於最長的距離？" }, options: [
          { id: "a", en: "Single-mode", zh: "單模" }, { id: "b", en: "A rollover cable", zh: "反轉線" }, { id: "c", en: "UTP Cat5e", zh: "UTP Cat5e" }, { id: "d", en: "Coaxial cable for a short jumper", zh: "短跳線用的同軸纜" }
        ], answer: "a", why: { en: "Single-mode is the long-distance fiber. Multimode is shorter. UTP and coax are copper.", zh: "單模是長距離光纖。多模較短。UTP 和同軸纜是銅。" } },
        { id: "m04s05q2", type: "mc", q: { en: "What is a major advantage of fiber over copper?", zh: "光纖相對銅纜的一項主要優點是什麼？" }, options: [
          { id: "a", en: "Immunity to electromagnetic interference", zh: "不受電磁干擾影響" },
          { id: "b", en: "It does not need connectors", zh: "它不需要接頭" },
          { id: "c", en: "It assigns IP addresses", zh: "它會分配 IP 位址" },
          { id: "d", en: "It replaces TCP", zh: "它會取代 TCP" }
        ], answer: "a", why: { en: "Light is not disturbed by EMI the way electrical signals are. Fiber still needs connectors, and it does not replace IP or TCP.", zh: "光不像電訊號那樣受電磁干擾。光纖仍然需要接頭，也不會取代 IP 或 TCP。" } },
        { id: "m04s05q3", type: "short", q: { en: "Should you look into a connected fiber port to see if it is working? Answer yes or no and give the reason in a few words.", zh: "應不應該望進已連接的光纖埠來檢查它是否工作？回答應或不應，並用幾個字說明原因。" }, model: { en: "No. The light can damage an eye.", zh: "不應。光可以傷害眼睛。" }, keywords: [["no", "不", "勿", "不要"], ["eye", "眼", "傷害", "damage"]], why: { en: "Use a proper optical power meter or the device's link light. Do not use your eye.", zh: "使用正規的光功率計或設備上的連線燈。不要用眼睛。" } }
      ]
    },
    {
      id: "m04s06",
      title: { en: "Wireless Media", zh: "無線媒介" },
      objective: { en: "Connect devices using wired and wireless media.", zh: "使用有線和無線媒介連接設備。" },
      diagram: "media",
      caption: { en: "Wireless removes the cable to the user and shares the air with other transmitters.", zh: "無線除去了用戶端的線，但空氣是和其他發射器共享的。" },
      examTerms: [{ en: "wireless access point", zh: "無線接入點" }, { en: "802.11", zh: "802.11" }, { en: "coverage area", zh: "覆蓋範圍" }],
      blocks: [
        { type: "ul", items: [
          { en: "Wireless uses radio or infrared. Wi-Fi is IEEE 802.11. Bluetooth is a PAN technology.", zh: "無線使用無線電波或紅外線。Wi-Fi 是 IEEE 802.11。藍牙是個人區域網技術。" },
          { en: "A wireless access point connects wireless clients to the wired Ethernet network.", zh: "無線接入點把無線客戶端接到有線乙太網絡。" },
          { en: "Coverage, interference, security, and shared bandwidth are the main limits. Walls, microwaves, and neighboring networks reduce quality.", zh: "覆蓋、干擾、安全和共享頻寬是主要限制。牆壁、微波爐和鄰近網絡都會降低品質。" },
          { en: "Anyone in the coverage area can hear the radio, so authentication and encryption are required. WPA2 or WPA3, not an open network, belongs in a shop or classroom.", zh: "覆蓋範圍內的人都可以收到無線電波，所以需要身份驗證和加密。店舖或課室應使用 WPA2 或 WPA3，而不是開放網絡。" },
          { en: "Wireless is half duplex in practice: devices share the channel. A wired switch port can be full duplex.", zh: "無線實際上是半雙工：設備共享頻道。有線交換器連接埠可以是全雙工。" }
        ]},
        { type: "callout", kind: "example", en: "Cafe Wi-Fi lets a customer skip the cable. The same openness lets a stranger sit outside and try the password. The access point must both cover the tables and refuse open access.", zh: "咖啡店 Wi-Fi 讓顧客不用拉線。同樣的開放也讓陌生人可以坐在店外嘗試密碼。接入點既要覆蓋座位，也要拒絕開放存取。" }
      ],
      quiz: [
        { id: "m04s06q1", type: "mc", q: { en: "Which device joins Wi-Fi clients to a wired LAN?", zh: "哪一種設備把 Wi-Fi 客戶端接到有線區域網？" }, options: [
          { id: "a", en: "Wireless access point", zh: "無線接入點" }, { id: "b", en: "A rollover cable", zh: "反轉線" }, { id: "c", en: "NVRAM", zh: "NVRAM" }, { id: "d", en: "An FCS trailer", zh: "FCS 標尾" }
        ], answer: "a", why: { en: "The access point is the bridge between 802.11 radio and Ethernet. A rollover cable is for console access.", zh: "接入點是 802.11 無線電波和乙太網之間的橋。反轉線用於 console。" } },
        { id: "m04s06q2", type: "mc", q: { en: "Why does a wireless network need encryption even when the wired LAN in the same shop does not feel as exposed?", zh: "為什麼無線網絡需要加密，即使同一間店的有線區域網感覺沒有那麼暴露？" }, options: [
          { id: "a", en: "Radio signals can be received by anyone in the coverage area", zh: "覆蓋範圍內的任何人都可以接收無線電波" },
          { id: "b", en: "Wi-Fi cannot carry IP", zh: "Wi-Fi 不能運載 IP" },
          { id: "c", en: "Wireless access points do not use MAC addresses", zh: "無線接入點不使用 MAC 位址" },
          { id: "d", en: "Encryption replaces the need for a password on the switch", zh: "加密可以取代交換器密碼" }
        ], answer: "a", why: { en: "The medium is shared air. Encryption and authentication limit who can use what they hear. Wi-Fi still carries IP and uses MAC addresses.", zh: "媒介是共享的空氣。加密和身份驗證限制誰可以使用他們收到的內容。Wi-Fi 仍然運載 IP，也使用 MAC 位址。" } },
        { id: "m04s06q3", type: "short", q: { en: "What IEEE standard family is Wi-Fi?", zh: "Wi-Fi 屬於哪一系列 IEEE 標準？" }, model: { en: "IEEE 802.11.", zh: "IEEE 802.11。" }, keywords: [["802.11"]], why: { en: "802.11 is Wi-Fi. 802.3 is Ethernet.", zh: "802.11 是 Wi-Fi。802.3 是乙太網。" } }
      ]
    }
  ]
});

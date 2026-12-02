window.CCNA_MODULES = window.CCNA_MODULES || [];
window.CCNA_MODULES.push({
  id: "m03",
  num: 3,
  group: 1,
  title: { en: "Protocols and Models", zh: "協定與模型" },
  objective: { en: "Explain the role of protocols and reference models in network communications.", zh: "解釋協定和參考模型在網絡通訊中的角色。" },
  labs: [
    { id: "m03l1", en: "In Simulation mode, send a web PDU and open the inbound PDU details. Find the Ethernet header, the IP header, and the TCP header.", zh: "在 Simulation 模式送出一個網頁 PDU，打開入站 PDU 詳細資料。找出乙太網標頭、IP 標頭和 TCP 標頭。" }
  ],
  sections: [
    {
      id: "m03s01",
      title: { en: "The Rules", zh: "通訊規則" },
      objective: { en: "Describe the types of rules that are necessary to communicate successfully.", zh: "描述成功通訊所需要的各類規則。" },
      diagram: "protocols",
      caption: { en: "Protocols divide one conversation into message format, size, timing, and delivery options.", zh: "協定把一次通訊分成訊息格式、大小、時間和傳送方式。" },
      examTerms: [{ en: "protocol", zh: "協定" }, { en: "encoding", zh: "編碼" }, { en: "encapsulation", zh: "封裝" }],
      blocks: [
        { type: "p", en: "People need shared rules to talk. Devices need the same thing. A protocol is a set of rules for format, size, timing, and how a message is delivered.", zh: "人與人談話需要共同規則。設備也一樣。協定是一套關於格式、大小、時間和傳送方式的規則。" },
        { type: "ul", items: [
          { en: "Message format says which bits mean the destination, which bits mean the sender, and where the actual data sits.", zh: "訊息格式規定哪些位元代表目的地、哪些代表發送者，以及真正的數據放在哪裡。" },
          { en: "Message size limits how much is sent at once. A long file is broken into pieces.", zh: "訊息大小限制一次送多少。一個長檔案會被拆成多塊。" },
          { en: "Timing includes speed matching, how long to wait for a reply, and when a host may talk on a shared medium.", zh: "時間包括速度配合、等多久才算沒有回覆，以及在共享媒介上何時可以發言。" },
          { en: "Delivery options are unicast to one, multicast to a group, and broadcast to everyone on the local network.", zh: "傳送方式包括送給一個的單播、送給一組的多播，以及送給本地網絡所有人的廣播。" },
          { en: "Encoding turns ideas into bits. Encapsulation wraps those bits with the headers a network needs.", zh: "編碼把意思變成位元。封裝再用網絡需要的標頭把這些位元包起來。" }
        ]},
        { type: "callout", kind: "example", en: "Ordering milk tea has rules: the shop name, the drink, the size, and your address. If you shout only the word sugar, the shop cannot deliver it. A packet with no destination address has the same problem.", zh: "叫奶茶也有規則：店名、飲品、大小和你的地址。如果你只喊一個「糖」字，店家無法送達。一個沒有目的位址的封包也是同樣的問題。" }
      ],
      quiz: [
        { id: "m03s01q1", type: "mc", q: { en: "Which delivery option sends one message to every device on the local network?", zh: "哪一種傳送方式會把一個訊息送給本地網絡上的每一部設備？" }, options: [
          { id: "a", en: "Broadcast", zh: "廣播" }, { id: "b", en: "Unicast", zh: "單播" }, { id: "c", en: "A hostname", zh: "主機名稱" }, { id: "d", en: "Encoding only", zh: "只是編碼" }
        ], answer: "a", why: { en: "Broadcast is one-to-all on the local network. Unicast is one-to-one. Multicast is one-to-a-group.", zh: "廣播是在本地網絡一對所有。單播是一對一。多播是一對一組。" } },
        { id: "m03s01q2", type: "mc", q: { en: "What is a protocol?", zh: "協定是什麼？" }, options: [
          { id: "a", en: "An agreed set of rules for communication", zh: "一套大家同意的通訊規則" },
          { id: "b", en: "Only a copper cable", zh: "只是一條銅纜" },
          { id: "c", en: "The power supply of a switch", zh: "交換器的電源" },
          { id: "d", en: "A backup of NVRAM", zh: "NVRAM 的備份" }
        ], answer: "a", why: { en: "Protocols are rules. Cables, power supplies, and saved files are not protocols.", zh: "協定是規則。線、電源和已儲存的檔案都不是協定。" } },
        { id: "m03s01q3", type: "short", q: { en: "Name unicast, multicast, and broadcast in any order.", zh: "按任何次序說出單播、多播和廣播的英文。" }, model: { en: "Unicast, multicast, and broadcast.", zh: "Unicast、multicast 和 broadcast。" }, keywords: [["unicast", "單播"], ["multicast", "多播"], ["broadcast", "廣播"]], why: { en: "These are the three delivery options used throughout the course.", zh: "這是這門課一直使用的三種傳送方式。" } }
      ]
    },
    {
      id: "m03s02",
      title: { en: "Protocols", zh: "協定" },
      objective: { en: "Explain why protocols are necessary in network communication.", zh: "解釋為什麼網絡通訊需要協定。" },
      diagram: "protocols",
      caption: { en: "Each layer protocol talks to the same layer on the other host.", zh: "每一層的協定和對方主機的同一層對話。" },
      examTerms: [{ en: "HTTP", zh: "HTTP" }, { en: "TCP", zh: "TCP" }, { en: "IP", zh: "IP" }, { en: "Ethernet", zh: "乙太網" }],
      blocks: [
        { type: "p", en: "One protocol cannot do every job well. Web pages, reliable delivery, logical addressing, and the physical link are handled by different protocols that stack together.", zh: "一個協定無法把所有工作都做好。網頁、可靠傳送、邏輯定址和實體連線，由不同的協定疊在一起負責。" },
        { type: "ul", items: [
          { en: "HTTP defines how a browser requests a page. HTTPS does that with encryption.", zh: "HTTP 定義瀏覽器怎樣索取網頁。HTTPS 在此之上加入加密。" },
          { en: "TCP adds ports, sequencing, and retransmission. UDP sends datagrams with less overhead.", zh: "TCP 加入連接埠、順序和重傳。UDP 以較少額外負擔發送數據報。" },
          { en: "IP provides logical source and destination addresses so routers can forward packets between networks.", zh: "IP 提供邏輯來源和目的位址，讓路由器可以在網絡之間轉發封包。" },
          { en: "Ethernet defines frames and MAC addresses on a local link.", zh: "乙太網定義本地鏈路上的訊框和 MAC 位址。" },
          { en: "Without a shared protocol, a device can receive bits and still have no idea what they mean.", zh: "如果沒有共同的協定，設備即使收到位元，也不知道它們的意思。" }
        ]},
        { type: "callout", kind: "example", en: "Two people can hear each other's voices and still fail to trade if one expects cash and the other expects Octopus. Protocols are the agreement that stops that kind of mismatch between devices.", zh: "兩個人聽得到對方的聲音，仍然可能交易失敗：一個等現金，一個等八達通。協定就是讓設備不會出現這種各說各話的共同約定。" }
      ],
      quiz: [
        { id: "m03s02q1", type: "mc", q: { en: "Which protocol provides logical addressing used by routers?", zh: "哪一個協定提供路由器使用的邏輯定址？" }, options: [
          { id: "a", en: "IP", zh: "IP" }, { id: "b", en: "A MOTD banner", zh: "MOTD 橫幅" }, { id: "c", en: "NVRAM", zh: "NVRAM" }, { id: "d", en: "A star topology", zh: "星型拓撲" }
        ], answer: "a", why: { en: "IP addresses are logical addresses. Banners, NVRAM, and topology drawings are not forwarding protocols.", zh: "IP 位址是邏輯位址。橫幅、NVRAM 和拓撲圖都不是轉發協定。" } },
        { id: "m03s02q2", type: "mc", q: { en: "Why is more than one protocol used for a single web request?", zh: "為什麼一次網頁請求會使用多於一個協定？" }, options: [
          { id: "a", en: "Different protocols handle content, reliability, addressing, and the local link", zh: "不同協定分別處理內容、可靠性、定址和本地鏈路" },
          { id: "b", en: "A network can only use one cable if it uses one protocol", zh: "一個網絡如果只用一個協定就只能用一條線" },
          { id: "c", en: "HTTP replaces Ethernet, IP, and TCP", zh: "HTTP 會取代乙太網、IP 和 TCP" },
          { id: "d", en: "Protocols are optional if both devices are new", zh: "如果兩部設備都是新的，協定就可有可無" }
        ], answer: "a", why: { en: "HTTP, TCP, IP, and Ethernet each solve a different part of the same transfer.", zh: "HTTP、TCP、IP 和乙太網各自解決同一次傳輸的不同部分。" } },
        { id: "m03s02q3", type: "short", q: { en: "Which protocol defines Ethernet frames on a local link?", zh: "哪一個協定定義本地鏈路上的乙太網訊框？" }, model: { en: "Ethernet.", zh: "Ethernet，乙太網。" }, keywords: [["ethernet", "乙太"]], why: { en: "Ethernet is the LAN data-link protocol in this course. IP is the packet, not the frame.", zh: "在這門課裡，乙太網是區域網的資料鏈路協定。IP 是封包，不是訊框。" } }
      ]
    },
    {
      id: "m03s03",
      title: { en: "Protocol Suites", zh: "協定套件" },
      objective: { en: "Explain the purpose of adhering to a protocol suite.", zh: "解釋遵循一套協定套件的目的。" },
      diagram: "protocols",
      caption: { en: "TCP/IP is the suite the internet actually uses.", zh: "TCP/IP 是互聯網實際使用的協定套件。" },
      examTerms: [{ en: "protocol suite", zh: "協定套件" }, { en: "TCP/IP", zh: "TCP/IP" }, { en: "standards-based", zh: "基於標準" }],
      blocks: [
        { type: "p", en: "A protocol suite is a family of protocols designed to work together. TCP/IP is the suite of the internet. Staying inside one suite, and using open standards, lets equipment from different vendors communicate.", zh: "協定套件是一族設計成可以一起工作的協定。TCP/IP 是互聯網的套件。留在同一套件內，並使用開放標準，不同廠商的設備才能互相通訊。" },
        { type: "ul", items: [
          { en: "Application protocols in TCP/IP include HTTP, DNS, DHCP, and SMTP.", zh: "TCP/IP 的應用協定包括 HTTP、DNS、DHCP 和 SMTP。" },
          { en: "Transport protocols are TCP and UDP.", zh: "傳輸協定是 TCP 和 UDP。" },
          { en: "Internet protocols include IP, ICMP, and the address-resolution functions ARP for IPv4 and Neighbor Discovery for IPv6.", zh: "互聯網層協定包括 IP、ICMP，以及 IPv4 的 ARP 和 IPv6 的鄰居發現。" },
          { en: "Network access includes Ethernet and WLAN plus the physical media.", zh: "網絡存取包括乙太網、無線區域網，以及實體媒介。" },
          { en: "A proprietary protocol may work only with one vendor. A standards-based protocol is published so others can implement it.", zh: "專有協定可能只和一個廠商相容。基於標準的協定會公開，讓其他人可以實作。" }
        ]},
        { type: "callout", kind: "example", en: "Your phone, a school Windows PC, and a cafe access point are different brands. They still load the same web page because they all speak TCP/IP.", zh: "你的手機、學校的 Windows 電腦和咖啡店的接入點是不同牌子。它們仍然可以打開同一個網頁，因為大家都說 TCP/IP。" }
      ],
      quiz: [
        { id: "m03s03q1", type: "mc", q: { en: "Which suite is used on the internet?", zh: "互聯網使用哪一套協定？" }, options: [
          { id: "a", en: "TCP/IP", zh: "TCP/IP" }, { id: "b", en: "A single console cable standard only", zh: "只有一種 console 線標準" }, { id: "c", en: "NVRAM", zh: "NVRAM" }, { id: "d", en: "MOTD", zh: "MOTD" }
        ], answer: "a", why: { en: "TCP/IP is the internet protocol suite. Console cables, NVRAM, and banners are not protocol suites.", zh: "TCP/IP 是互聯網協定套件。Console 線、NVRAM 和橫幅都不是協定套件。" } },
        { id: "m03s03q2", type: "mc", q: { en: "What is the benefit of a standards-based protocol?", zh: "基於標準的協定有什麼好處？" }, options: [
          { id: "a", en: "Devices from different vendors can implement the same rules", zh: "不同廠商的設備可以實作同一套規則" },
          { id: "b", en: "It removes the need for addresses", zh: "它令位址變得不需要" },
          { id: "c", en: "It stores the startup configuration", zh: "它會儲存開機設定" },
          { id: "d", en: "It guarantees a network never fails", zh: "它保證網絡永不故障" }
        ], answer: "a", why: { en: "Open standards create interoperability. They do not remove addressing or promise zero failures.", zh: "開放標準帶來互通。它們不會取消定址，也不保證零故障。" } },
        { id: "m03s03q3", type: "short", q: { en: "Name the two transport protocols in the TCP/IP suite.", zh: "說出 TCP/IP 套件中的兩個傳輸協定。" }, model: { en: "TCP and UDP.", zh: "TCP 和 UDP。" }, keywords: [["tcp"], ["udp"]], why: { en: "TCP is reliable and connection-oriented. UDP is connectionless. Both are transport protocols.", zh: "TCP 可靠而且是連接導向。UDP 是無連接。兩者都是傳輸協定。" } }
      ]
    },
    {
      id: "m03s04",
      title: { en: "Standards Organizations", zh: "標準組織" },
      objective: { en: "Explain the role of standards organizations in establishing protocols for network interoperability.", zh: "解釋標準組織如何制定讓網絡互通的協定。" },
      diagram: "orgs",
      caption: { en: "Different organizations publish different parts of the network standards.", zh: "不同組織發布網絡標準的不同部分。" },
      examTerms: [{ en: "IEEE", zh: "IEEE" }, { en: "IETF", zh: "IETF" }, { en: "ISO", zh: "ISO" }],
      blocks: [
        { type: "ul", items: [
          { en: "IEEE publishes 802 standards. 802.3 is Ethernet. 802.11 is Wi-Fi.", zh: "IEEE 發布 802 標準。802.3 是乙太網。802.11 是 Wi-Fi。" },
          { en: "IETF publishes Internet RFCs, including TCP, IP, HTTP, and DNS specifications.", zh: "IETF 發布互聯網 RFC，包括 TCP、IP、HTTP 和 DNS 的規範。" },
          { en: "ISO published the OSI reference model.", zh: "ISO 發布了 OSI 參考模型。" },
          { en: "TIA/EIA cabling standards include the T568A and T568B pinouts. ITU works on telecommunications.", zh: "TIA/EIA 的布線標準包括 T568A 和 T568B 線序。ITU 處理電信。" },
          { en: "Vendors build products to these standards so a NIC from one company can talk to a switch from another.", zh: "廠商按這些標準製造產品，所以一家公司的網卡可以和另一家公司的交換器通訊。" }
        ]},
        { type: "callout", kind: "exam", en: "802.3 is Ethernet. 802.11 is wireless LAN. Do not swap them.", zh: "802.3 是乙太網。802.11 是無線區域網。不要對調。" },
        { type: "callout", kind: "example", en: "When you buy a Cat6 patch lead in Sham Shui Po, you do not ask which brand of switch it matches. T568B pinout and the Ethernet standard are why it fits.", zh: "你在深水埗買一條 Cat6 跳線時，不用問它配哪個牌子的交換器。T568B 線序和乙太網標準就是它能夠插上的原因。" }
      ],
      quiz: [
        { id: "m03s04q1", type: "mc", q: { en: "Which organization is associated with the 802.3 Ethernet standard?", zh: "哪一個組織和 802.3 乙太網標準相關？" }, options: [
          { id: "a", en: "IEEE", zh: "IEEE" }, { id: "b", en: "A home ISP only", zh: "只是一家家居互聯網供應商" }, { id: "c", en: "NVRAM", zh: "NVRAM" }, { id: "d", en: "DNS", zh: "DNS" }
        ], answer: "a", why: { en: "IEEE 802.3 is Ethernet. The IETF owns many internet protocols. ISO is linked with the OSI model.", zh: "IEEE 802.3 是乙太網。IETF 負責很多互聯網協定。ISO 和 OSI 模型相關。" } },
        { id: "m03s04q2", type: "mc", q: { en: "Which standard is Wi-Fi?", zh: "哪一個標準是 Wi-Fi？" }, options: [
          { id: "a", en: "IEEE 802.11", zh: "IEEE 802.11" }, { id: "b", en: "IEEE 802.3", zh: "IEEE 802.3" }, { id: "c", en: "T568B only", zh: "只是 T568B" }, { id: "d", en: "TCP port 22", zh: "TCP 連接埠 22" }
        ], answer: "a", why: { en: "802.11 is wireless LAN. 802.3 is wired Ethernet. T568B is a copper pinout. Port 22 is SSH.", zh: "802.11 是無線區域網。802.3 是有線乙太網。T568B 是銅纜線序。連接埠 22 是 SSH。" } },
        { id: "m03s04q3", type: "short", q: { en: "Which organization publishes the OSI reference model?", zh: "哪一個組織發布 OSI 參考模型？" }, model: { en: "ISO.", zh: "ISO。" }, keywords: [["iso"]], why: { en: "ISO published OSI. IEEE published 802.3 and 802.11.", zh: "ISO 發布 OSI。IEEE 發布 802.3 和 802.11。" } }
      ]
    },
    {
      id: "m03s05",
      title: { en: "Reference Models", zh: "參考模型" },
      objective: { en: "Explain how the TCP/IP model and the OSI model are used to facilitate standardization in the communication process.", zh: "解釋 TCP/IP 模型和 OSI 模型如何促進通訊過程的標準化。" },
      diagram: "osi",
      caption: { en: "TCP/IP has four layers in this course. OSI has seven. Application in TCP/IP covers OSI layers 5, 6, and 7.", zh: "這門課的 TCP/IP 有四層。OSI 有七層。TCP/IP 的應用層覆蓋 OSI 第 5、6、7 層。" },
      examTerms: [{ en: "OSI model", zh: "OSI 模型" }, { en: "TCP/IP model", zh: "TCP/IP 模型" }, { en: "PDU", zh: "協定數據單元" }],
      blocks: [
        { type: "p", en: "A reference model breaks communication into layers so people can talk about faults and protocols precisely. OSI has seven layers. The TCP/IP model used in this course has four: application, transport, internet, and network access.", zh: "參考模型把通訊分成層，讓人們可以準確討論故障和協定。OSI 有七層。這門課使用的 TCP/IP 模型有四層：應用、傳輸、互聯網和網絡存取。" },
        { type: "table", caption: { en: "OSI layers from layer 7 down to layer 1", zh: "OSI 由第 7 層到第 1 層" }, headers: [{ en: "Layer", zh: "層" }, { en: "Name", zh: "名稱" }, { en: "PDU", zh: "PDU" }], rows: [
          ["7", { en: "Application", zh: "應用層" }, { en: "Data", zh: "數據" }],
          ["6", { en: "Presentation", zh: "表示層" }, { en: "Data", zh: "數據" }],
          ["5", { en: "Session", zh: "會話層" }, { en: "Data", zh: "數據" }],
          ["4", { en: "Transport", zh: "傳輸層" }, { en: "Segment", zh: "段" }],
          ["3", { en: "Network", zh: "網絡層" }, { en: "Packet", zh: "封包" }],
          ["2", { en: "Data link", zh: "資料鏈路層" }, { en: "Frame", zh: "訊框" }],
          ["1", { en: "Physical", zh: "實體層" }, { en: "Bits", zh: "位元" }]
        ]},
        { type: "ul", items: [
          { en: "Remember the order with a phrase you will not forget. One accurate one is: Please Do Not Throw Sausage Pizza Away, from Physical up to Application.", zh: "用一句你不會忘記的話記住次序。由實體層向上到應用層，可以用 Please Do Not Throw Sausage Pizza Away。" },
          { en: "TCP/IP application covers OSI application, presentation, and session. TCP/IP transport is OSI transport. TCP/IP internet is OSI network. TCP/IP network access covers OSI data link and physical.", zh: "TCP/IP 應用層覆蓋 OSI 的應用、表示和會話。TCP/IP 傳輸層等於 OSI 傳輸層。TCP/IP 互聯網層等於 OSI 網絡層。TCP/IP 網絡存取覆蓋 OSI 資料鏈路層和實體層。" },
          { en: "PDUs: segment at transport, packet at network, frame at data link, bits at physical.", zh: "PDU：傳輸層是段，網絡層是封包，資料鏈路層是訊框，實體層是位元。" },
          { en: "The model is a teaching and troubleshooting map. Real products sometimes place a function in a neighboring layer.", zh: "模型是教學和排錯的地圖。真實產品有時會把某項功能放在相鄰的層。" }
        ]},
        { type: "callout", kind: "exam", en: "Layer 3 is the packet and the IP address. Layer 2 is the frame and the MAC address. If you swap those two, many later questions fall with them.", zh: "第 3 層是封包和 IP 位址。第 2 層是訊框和 MAC 位址。如果這兩層對調，後面很多題都會跟著錯。" }
      ],
      quiz: [
        { id: "m03s05q1", type: "mc", q: { en: "Which OSI layer uses a packet as its PDU?", zh: "哪一個 OSI 層的 PDU 是封包？" }, options: [
          { id: "a", en: "Network", zh: "網絡層" }, { id: "b", en: "Data link", zh: "資料鏈路層" }, { id: "c", en: "Physical", zh: "實體層" }, { id: "d", en: "Application", zh: "應用層" }
        ], answer: "a", why: { en: "Network layer PDU is a packet. Data link is a frame. Physical is bits. Upper layers are data.", zh: "網絡層的 PDU 是封包。資料鏈路層是訊框。實體層是位元。上層是數據。" } },
        { id: "m03s05q2", type: "mc", q: { en: "Which TCP/IP layer corresponds to OSI transport?", zh: "哪一個 TCP/IP 層對應 OSI 傳輸層？" }, options: [
          { id: "a", en: "Transport", zh: "傳輸層" }, { id: "b", en: "Network access", zh: "網絡存取" }, { id: "c", en: "Internet", zh: "互聯網層" }, { id: "d", en: "A physical connector", zh: "一個實體接頭" }
        ], answer: "a", why: { en: "The names match at the transport layer. Internet maps to OSI network. Network access maps to data link and physical.", zh: "傳輸層的名稱是對應的。互聯網層對應 OSI 網絡層。網絡存取對應資料鏈路層和實體層。" } },
        { id: "m03s05q3", type: "short", q: { en: "What is the PDU at the data link layer?", zh: "資料鏈路層的 PDU 是什麼？" }, model: { en: "A frame.", zh: "訊框。" }, keywords: [["frame", "訊框"]], why: { en: "Frame is Layer 2. Packet is Layer 3. Segment is Layer 4.", zh: "訊框是第 2 層。封包是第 3 層。段是第 4 層。" } },
        { id: "m03s05q4", type: "long", q: { en: "List OSI layers 7 to 1 and write the PDU beside layers 4, 3, 2, and 1.", zh: "由第 7 層到第 1 層列出 OSI，並在第 4、3、2、1 層旁邊寫上 PDU。" }, model: { en: "Application, presentation, session, transport (segment), network (packet), data link (frame), physical (bits).", zh: "應用、表示、會話、傳輸（段）、網絡（封包）、資料鏈路（訊框）、實體（位元）。" }, points: [
          { en: "Names all seven layers in the correct order.", zh: "七層名稱和次序正確。" },
          { en: "Segment at transport.", zh: "傳輸層是段。" },
          { en: "Packet at network.", zh: "網絡層是封包。" },
          { en: "Frame at data link and bits at physical.", zh: "資料鏈路層是訊框，實體層是位元。" }
        ], why: { en: "Order and PDU names are core exam knowledge. Practice until you can write them without the diagram.", zh: "次序和 PDU 名稱是核心考試知識。練習到可以不看圖也能寫出來。" } }
      ]
    },
    {
      id: "m03s06",
      title: { en: "Data Encapsulation", zh: "數據封裝" },
      objective: { en: "Explain how data encapsulation allows data to be transported across the network.", zh: "解釋數據封裝如何讓數據在網絡上被運送。" },
      diagram: "encapsulation",
      caption: { en: "Each lower layer adds a header. The frame also adds a trailer, the FCS.", zh: "每下一層都加上標頭。訊框還會加上標尾，也就是 FCS。" },
      examTerms: [{ en: "header", zh: "標頭" }, { en: "trailer", zh: "標尾" }, { en: "de-encapsulation", zh: "解封裝" }, { en: "FCS", zh: "FCS" }],
      blocks: [
        { type: "p", en: "Encapsulation is the process of adding control information as data moves down the stack on the sender. De-encapsulation removes it on the way up the stack at the receiver.", zh: "封裝是數據在發送端沿協議疊向下時，加上控制資料的過程。解封裝是接收端沿協議疊向上時把這些控制資料除去。" },
        { type: "ol", items: [
          { en: "Application data is passed to transport.", zh: "應用數據交給傳輸層。" },
          { en: "Transport adds a TCP or UDP header. The result is a segment. The header contains port numbers.", zh: "傳輸層加上 TCP 或 UDP 標頭。結果是一個段。標頭裡有連接埠編號。" },
          { en: "The internet layer adds an IP header. The result is a packet. The header contains IP addresses.", zh: "互聯網層加上 IP 標頭。結果是一個封包。標頭裡有 IP 位址。" },
          { en: "The data link layer adds a frame header and a trailer. The header contains MAC addresses. The trailer is the FCS.", zh: "資料鏈路層加上訊框標頭和標尾。標頭裡有 MAC 位址。標尾是 FCS。" },
          { en: "The physical layer turns the frame into bits on the medium.", zh: "實體層把訊框變成媒介上的位元。" }
        ]},
        { type: "callout", kind: "example", en: "Think of a letter. The message is the data. The envelope with a street address is like the IP packet. The local courier bag with a shelf number is like the Ethernet frame. Each wrapper is useful only for one part of the journey.", zh: "可以想像一封信。信的內容是數據。寫上街道地址的信封像 IP 封包。速遞袋上的貨架編號像乙太網訊框。每一層包裝只在路程的某一段有用。" },
        { type: "callout", kind: "exam", en: "The sender encapsulates from Layer 7 toward Layer 1. The receiver de-encapsulates from Layer 1 toward Layer 7.", zh: "發送端由第 7 層向第 1 層封裝。接收端由第 1 層向第 7 層解封裝。" }
      ],
      quiz: [
        { id: "m03s06q1", type: "mc", q: { en: "Which header is added to turn a segment into a packet?", zh: "要加入哪一種標頭，才能把一個段變成封包？" }, options: [
          { id: "a", en: "IP header", zh: "IP 標頭" }, { id: "b", en: "Ethernet FCS only", zh: "只有乙太網 FCS" }, { id: "c", en: "A MOTD banner", zh: "MOTD 橫幅" }, { id: "d", en: "A hostname", zh: "主機名稱" }
        ], answer: "a", why: { en: "The IP header creates the packet. The Ethernet header and FCS create the frame around that packet.", zh: "IP 標頭形成封包。乙太網標頭和 FCS 再把這個封包包成訊框。" } },
        { id: "m03s06q2", type: "mc", q: { en: "What does the receiver do with the headers?", zh: "接收端怎樣處理這些標頭？" }, options: [
          { id: "a", en: "It de-encapsulates them as the data moves up the stack", zh: "數據沿協議疊向上時，它會解封裝" },
          { id: "b", en: "It adds a second IP header on top of the first", zh: "它會在第一個 IP 標頭上再加一個" },
          { id: "c", en: "It stores them in NVRAM as the startup configuration", zh: "它把它們存進 NVRAM 當開機設定" },
          { id: "d", en: "It converts them into a topology diagram", zh: "它把它們變成拓撲圖" }
        ], answer: "a", why: { en: "De-encapsulation removes each header at the matching layer until the application data remains.", zh: "解封裝會在對應的層除去每個標頭，直到剩下應用數據。" } },
        { id: "m03s06q3", type: "short", q: { en: "Which frame field is the trailer used to detect errors?", zh: "訊框裡哪一個標尾欄位用來偵測錯誤？" }, model: { en: "The FCS, or frame check sequence.", zh: "FCS，即 frame check sequence。" }, keywords: [["fcs", "frame check"]], why: { en: "The FCS is the trailer. A failed FCS means the frame is dropped.", zh: "FCS 是標尾。FCS 失敗的訊框會被丟棄。" } }
      ]
    },
    {
      id: "m03s07",
      title: { en: "Data Access", zh: "數據存取" },
      objective: { en: "Explain how local hosts access local resources on a network.", zh: "解釋本地主機如何存取網絡上的本地資源。" },
      diagram: "addresses",
      caption: { en: "Ports choose the application. IP chooses the host. MAC delivers the frame on this link.", zh: "連接埠選擇應用程式。IP 選擇主機。MAC 在這一段鏈路上送出訊框。" },
      examTerms: [{ en: "source address", zh: "來源位址" }, { en: "destination address", zh: "目的位址" }, { en: "port number", zh: "連接埠編號" }],
      blocks: [
        { type: "p", en: "To fetch a file from a local server, the sending host needs three kinds of address at the same time. Each kind is read by a different layer.", zh: "要從本地伺服器取一個檔案，發送主機同時需要三種位址。每一種由不同的層讀取。" },
        { type: "ul", items: [
          { en: "The destination IP identifies the server. The source IP identifies the sender so the reply can return.", zh: "目的 IP 指出伺服器。來源 IP 指出發送者，讓回覆可以回來。" },
          { en: "The destination MAC identifies the NIC that should receive the frame on this local link. On a LAN that is often the server itself. If the server is remote, it is the router's MAC.", zh: "目的 MAC 指出這一段本地鏈路上應接收訊框的網卡。在區域網內，這很多時就是伺服器本身。如果伺服器在遠端，目的 MAC 就是路由器的 MAC。" },
          { en: "The destination port identifies the application, such as 80 for HTTP. The source port identifies this conversation so several browser tabs can share one PC.", zh: "目的連接埠指出應用程式，例如 HTTP 是 80。來源連接埠指出這一次對話，所以同一個電腦可以同時開多個瀏覽器分頁。" },
          { en: "Same-network communication still uses all of these. Local does not mean only a MAC address is required.", zh: "同一網絡的通訊仍然會用到全部這些位址。本地並不代表只需要 MAC 位址。" }
        ]},
        { type: "callout", kind: "example", en: "A classroom PC opens a web page on a classroom server. Destination port 80 selects the web service. Destination IP selects that server. Destination MAC selects the server NIC because it is on the same LAN. The switch uses only the MAC to choose the port.", zh: "課室電腦打開課室伺服器上的網頁。目的埠 80 選擇網頁服務。目的 IP 選擇那部伺服器。目的 MAC 選擇伺服器網卡，因為它在同一個區域網。交換器只用 MAC 來決定從哪個連接埠送出。" }
      ],
      quiz: [
        { id: "m03s07q1", type: "mc", q: { en: "Which address does a switch use when it chooses the outgoing port for a frame?", zh: "交換器決定訊框從哪個連接埠送出時，會使用哪一種位址？" }, options: [
          { id: "a", en: "Destination MAC address", zh: "目的 MAC 位址" },
          { id: "b", en: "Destination TCP port only", zh: "只看目的 TCP 連接埠" },
          { id: "c", en: "The MOTD banner", zh: "MOTD 橫幅" },
          { id: "d", en: "The startup-config file name", zh: "開機設定檔的名稱" }
        ], answer: "a", why: { en: "A Layer 2 switch forwards using the destination MAC. It does not need the TCP port for that decision.", zh: "第二層交換器用目的 MAC 轉發。這個決定不需要 TCP 連接埠。" } },
        { id: "m03s07q2", type: "mc", q: { en: "What does a destination port number identify?", zh: "目的連接埠編號用來識別什麼？" }, options: [
          { id: "a", en: "The application or service on the destination host", zh: "目的主機上的應用程式或服務" },
          { id: "b", en: "The color of the cable", zh: "線的顏色" },
          { id: "c", en: "The IOS image in flash", zh: "Flash 裡的 IOS 映像檔" },
          { id: "d", en: "The physical topology", zh: "實體拓撲" }
        ], answer: "a", why: { en: "Port 80 means HTTP, port 443 means HTTPS, port 53 means DNS. The IP address selects the host. The port selects the service.", zh: "埠 80 是 HTTP，埠 443 是 HTTPS，埠 53 是 DNS。IP 位址選擇主機。連接埠選擇服務。" } },
        { id: "m03s07q3", type: "short", q: { en: "On a same-LAN transfer, which MAC address is the frame's destination: the server or the default gateway?", zh: "在同一個區域網內傳輸時，訊框的目的 MAC 是伺服器還是預設閘道？" }, model: { en: "The server's MAC address.", zh: "伺服器的 MAC 位址。" }, keywords: [["server", "伺服器"]], why: { en: "The gateway MAC is used when the destination IP is on a different network.", zh: "只有目的 IP 在另一個網絡時，才使用閘道的 MAC。" } }
      ]
    }
  ]
});

window.CCNA_MODULES = window.CCNA_MODULES || [];
window.CCNA_MODULES.push({
  id: "m14",
  num: 14,
  group: 5,
  title: { en: "Transport Layer", zh: "傳輸層" },
  objective: { en: "Compare the operations of transport layer protocols in supporting end-to-end communication.", zh: "比較傳輸層協定如何支援端到端通訊。" },
  labs: [
    { id: "m14l1", en: "On a PC, run netstat -an and find a TCP connection and a UDP socket. Note the local port and the remote port.", zh: "在電腦執行 netstat -an，找出一個 TCP 連線和一個 UDP socket。記下本地埠和遠端埠。" }
  ],
  sections: [
    {
      id: "m14s01",
      title: { en: "Transportation of Data", zh: "數據的運送" },
      objective: { en: "Explain the purpose of the transport layer in end-to-end communication.", zh: "解釋傳輸層在端到端通訊中的目的。" },
      diagram: "transport",
      caption: { en: "The transport layer keeps track of conversations between applications.", zh: "傳輸層追蹤應用程式之間的對話。" },
      examTerms: [{ en: "segmentation", zh: "分段" }, { en: "multiplexing", zh: "多路復用" }, { en: "reliability", zh: "可靠性" }],
      blocks: [
        { type: "p", en: "The transport layer prepares application data for the network and delivers arriving data to the correct application. It can split data into segments and reassemble them.", zh: "傳輸層為網絡準備應用數據，並把到達的數據交給正確的應用程式。它可以把數據分成段，再重新組合。" },
        { type: "ul", items: [
          { en: "Segmentation breaks a large message into pieces that fit into the network.", zh: "分段把一個大訊息拆成網絡可以承載的小塊。" },
          { en: "Multiplexing lets many applications share one IP address because each conversation has port numbers.", zh: "多路復用讓很多應用程式共享一個 IP 位址，因為每個對話都有連接埠編號。" },
          { en: "Some applications need reliability: all bytes, in order, with lost pieces resent. TCP provides that.", zh: "有些應用程式需要可靠性：所有位元組、按順序、遺失的部分會重送。TCP 提供這個。" },
          { en: "Some applications prefer speed and can tolerate loss. Voice, video, and simple queries often use UDP.", zh: "有些應用程式偏好速度，並且可以容忍遺失。語音、視像和簡單查詢常常使用 UDP。" },
          { en: "The transport PDU for TCP is often called a segment. UDP's PDU is a datagram. This course commonly says segment for both when speaking generally, and you should still know the UDP name.", zh: "TCP 的 PDU 通常叫段。UDP 的 PDU 是數據報。這門課在泛稱時也可能都說段，但你仍然要知道 UDP 的名稱。" }
        ]},
        { type: "callout", kind: "example", en: "A browser download must arrive complete, so it uses TCP. A live voice call that waits to retransmit a syllable would sound worse, so it often uses UDP and simply continues.", zh: "瀏覽器下載必須完整到達，所以使用 TCP。即時語音如果停下來重傳一個音節，聽起來會更差，所以它常常使用 UDP 並繼續下去。" }
      ],
      quiz: [
        { id: "m14s01q1", type: "mc", q: { en: "What does transport-layer multiplexing allow?", zh: "傳輸層的多路復用允許什麼？" }, options: [
          { id: "a", en: "Many applications on one host to share the network at the same time", zh: "一部主機上的多個應用程式同時使用網絡" },
          { id: "b", en: "A switch to learn MAC addresses", zh: "交換器學習 MAC 位址" },
          { id: "c", en: "Fiber to ignore EMI", zh: "光纖忽略電磁干擾" },
          { id: "d", en: "NVRAM to store IOS", zh: "NVRAM 存放 IOS" }
        ], answer: "a", why: { en: "Port numbers keep conversations apart so one IP address can serve many apps.", zh: "連接埠編號把對話分開，所以一個 IP 位址可以服務很多應用程式。" } },
        { id: "m14s01q2", type: "mc", q: { en: "Which application need is a reason to choose TCP?", zh: "哪一種應用需求是選擇 TCP 的原因？" }, options: [
          { id: "a", en: "All data must arrive, in order", zh: "所有數據必須按順序到達" },
          { id: "b", en: "A few lost packets are better than delay", zh: "遺失少量封包好過等待" },
          { id: "c", en: "The data is a one-shot DNS query", zh: "數據只是一次 DNS 查詢" },
          { id: "d", en: "The message must avoid a connection setup", zh: "訊息必須避免建立連線" }
        ], answer: "a", why: { en: "TCP adds reliability and ordering. Loss-tolerant or short queries often choose UDP.", zh: "TCP 加上可靠性和順序。可以容忍遺失或很短的查詢常常選擇 UDP。" } },
        { id: "m14s01q3", type: "short", q: { en: "What is the transport PDU called for UDP?", zh: "UDP 的傳輸層 PDU 叫什麼？" }, model: { en: "A datagram.", zh: "數據報 datagram。" }, keywords: [["datagram", "數據報"]], why: { en: "TCP uses a segment. UDP uses a datagram.", zh: "TCP 使用段。UDP 使用數據報。" } }
      ]
    },
    {
      id: "m14s02",
      title: { en: "TCP Overview", zh: "TCP 概覽" },
      objective: { en: "Explain the characteristics of TCP.", zh: "解釋 TCP 的特性。" },
      diagram: "transport",
      caption: { en: "TCP is connection-oriented, reliable, and ordered.", zh: "TCP 是連接導向、可靠而且有順序的。" },
      examTerms: [{ en: "connection-oriented", zh: "連接導向" }, { en: "sequence number", zh: "序號" }, { en: "acknowledgment", zh: "確認" }],
      blocks: [
        { type: "ul", items: [
          { en: "TCP sets up a connection with a three-way handshake before application data flows.", zh: "TCP 在應用數據流動前，用三向交握建立連線。" },
          { en: "Sequence numbers put bytes in order. Acknowledgments tell the sender what has arrived.", zh: "序號把位元組按順序排列。確認告訴發送者什麼已經到達。" },
          { en: "Lost segments are retransmitted. This makes web pages, email, and file transfers reliable.", zh: "遺失的段會被重傳。這讓網頁、電郵和檔案傳輸變得可靠。" },
          { en: "Flow control stops the sender from overflowing the receiver. Congestion control slows down when the network is busy.", zh: "流量控制阻止發送者淹沒接收者。擁塞控制在網絡繁忙時放慢速度。" },
          { en: "The minimum TCP header is 20 bytes, larger than UDP's 8-byte header.", zh: "TCP 標頭最少 20 位元組，比 UDP 的 8 位元組標頭大。" }
        ]},
        { type: "callout", kind: "example", en: "Downloading a PDF cannot skip page 4. TCP will notice the gap and ask for the missing bytes. You wait a little longer and receive a complete file.", zh: "下載 PDF 不能跳過第 4 頁。TCP 會發現缺口並要求遺失的位元組。你會多等一會兒，然後收到完整檔案。" }
      ],
      quiz: [
        { id: "m14s02q1", type: "mc", q: { en: "Which pair of TCP fields supports reliability?", zh: "哪一對 TCP 欄位支援可靠性？" }, options: [
          { id: "a", en: "Sequence numbers and acknowledgments", zh: "序號和確認" },
          { id: "b", en: "Preamble and SFD", zh: "前導碼和 SFD" },
          { id: "c", en: "OUI and FCS only", zh: "只有 OUI 和 FCS" },
          { id: "d", en: "Hostname and banner", zh: "主機名稱和橫幅" }
        ], answer: "a", why: { en: "Sequence numbers order data. Acknowledgments report receipt so missing data can be resent.", zh: "序號為數據排序。確認報告已收到的部分，讓遺失的數據可以重送。" } },
        { id: "m14s02q2", type: "mc", q: { en: "What is a cost of TCP reliability?", zh: "TCP 可靠性的代價是什麼？" }, options: [
          { id: "a", en: "More overhead and possible delay while lost data is resent", zh: "更多額外負擔，以及在重送遺失數據時可能出現延遲" },
          { id: "b", en: "It cannot identify applications", zh: "它不能識別應用程式" },
          { id: "c", en: "It removes IP addresses", zh: "它會移除 IP 位址" },
          { id: "d", en: "It only works on fiber", zh: "它只在光纖上工作" }
        ], answer: "a", why: { en: "Reliability uses headers, state, and retransmission. That is why some real-time apps choose UDP.", zh: "可靠性使用標頭、狀態和重傳。這就是部分即時應用選擇 UDP 的原因。" } },
        { id: "m14s02q3", type: "short", q: { en: "Is TCP connection-oriented or connectionless?", zh: "TCP 是連接導向還是無連接？" }, model: { en: "Connection-oriented.", zh: "連接導向。" }, keywords: [["connection-oriented", "連接導向", "連線導向"]], why: { en: "TCP handshakes first. UDP is connectionless.", zh: "TCP 會先交握。UDP 是無連接。" } }
      ]
    },
    {
      id: "m14s03",
      title: { en: "UDP Overview", zh: "UDP 概覽" },
      objective: { en: "Explain the characteristics of UDP.", zh: "解釋 UDP 的特性。" },
      diagram: "transport",
      caption: { en: "UDP sends datagrams without a handshake or retransmission.", zh: "UDP 發送數據報時沒有交握，也沒有重傳。" },
      examTerms: [{ en: "connectionless", zh: "無連接" }, { en: "datagram", zh: "數據報" }, { en: "low overhead", zh: "低額外負擔" }],
      blocks: [
        { type: "ul", items: [
          { en: "UDP is connectionless. It does not handshake and it does not remember a session.", zh: "UDP 是無連接的。它不交握，也不記住會話。" },
          { en: "It does not retransmit and does not order data. If the application needs those, the application must do them.", zh: "它不重傳，也不為數據排序。如果應用程式需要這些，就要由應用程式自己做。" },
          { en: "The UDP header is 8 bytes: source port, destination port, length, and checksum.", zh: "UDP 標頭是 8 位元組：來源埠、目的埠、長度和校驗。" },
          { en: "DNS queries, DHCP, SNMP, TFTP, voice, and video commonly use UDP.", zh: "DNS 查詢、DHCP、SNMP、TFTP、語音和視像通常使用 UDP。" },
          { en: "The same server can still be reached reliably by a different protocol. DNS can use TCP for large responses such as zone transfers.", zh: "同一個服務仍然可以用另一種協定可靠地到達。DNS 在區域傳送這類大型回應時可以使用 TCP。" }
        ]},
        { type: "callout", kind: "example", en: "A short DNS question is one datagram. If it is lost, the resolver simply asks again. There is no three-way handshake for that tiny query.", zh: "一個短的 DNS 問題是一個數據報。如果遺失，解析器再問一次就可以。這個小查詢沒有三向交握。" }
      ],
      quiz: [
        { id: "m14s03q1", type: "mc", q: { en: "How many bytes is the UDP header?", zh: "UDP 標頭有多少個位元組？" }, options: [
          { id: "a", en: "8", zh: "8" }, { id: "b", en: "20", zh: "20" }, { id: "c", en: "40", zh: "40" }, { id: "d", en: "1500", zh: "1500" }
        ], answer: "a", why: { en: "UDP is 8 bytes. The minimum TCP header is 20. The IPv6 header is 40. 1500 is a common MTU.", zh: "UDP 是 8 位元組。TCP 標頭最少 20。IPv6 標頭是 40。1500 是常見的 MTU。" } },
        { id: "m14s03q2", type: "mc", q: { en: "Which service is commonly UDP?", zh: "哪一種服務通常使用 UDP？" }, options: [
          { id: "a", en: "A normal DNS query", zh: "一般的 DNS 查詢" },
          { id: "b", en: "A web page download that must be complete", zh: "必須完整的網頁下載" },
          { id: "c", en: "An email submission that cannot lose a sentence", zh: "不能遺失一句話的電郵提交" },
          { id: "d", en: "A file transfer that checks every byte", zh: "會檢查每個位元組的檔案傳輸" }
        ], answer: "a", why: { en: "Ordinary DNS queries use UDP. Web, mail submission, and careful file transfer use TCP.", zh: "一般 DNS 查詢使用 UDP。網頁、電郵提交和嚴謹的檔案傳輸使用 TCP。" } },
        { id: "m14s03q3", type: "short", q: { en: "Name the four UDP header fields.", zh: "說出 UDP 標頭的四個欄位。" }, model: { en: "Source port, destination port, length, and checksum.", zh: "來源埠、目的埠、長度和校驗。" }, keywords: [["source", "來源"], ["destination", "目的"], ["length", "長度"], ["checksum", "校驗"]], why: { en: "Those four fields are the entire 8-byte header.", zh: "這四個欄位就是整個 8 位元組標頭。" } }
      ]
    },
    {
      id: "m14s04",
      title: { en: "Port Numbers", zh: "連接埠編號" },
      objective: { en: "Explain how TCP and UDP use port numbers.", zh: "解釋 TCP 和 UDP 如何使用連接埠編號。" },
      diagram: "ports",
      caption: { en: "A socket is an IP address plus a port, using TCP or UDP.", zh: "Socket 是 IP 位址加連接埠，並指明 TCP 或 UDP。" },
      examTerms: [{ en: "well-known port", zh: "公認埠" }, { en: "registered port", zh: "註冊埠" }, { en: "ephemeral port", zh: "臨時埠" }, { en: "socket", zh: "socket" }],
      blocks: [
        { type: "table", caption: { en: "Ports to memorize", zh: "要記住的連接埠" }, headers: [{ en: "Port", zh: "埠" }, { en: "Protocol", zh: "協定" }, { en: "Use", zh: "用途" }], rows: [
          ["20/21", "TCP", "FTP data and control"],
          ["22", "TCP", "SSH"],
          ["23", "TCP", "Telnet"],
          ["25", "TCP", "SMTP"],
          ["53", "UDP/TCP", "DNS"],
          ["67/68", "UDP", "DHCP server and client"],
          ["80", "TCP", "HTTP"],
          ["110", "TCP", "POP3"],
          ["143", "TCP", "IMAP"],
          ["443", "TCP", "HTTPS"],
          ["445", "TCP", "SMB"]
        ]},
        { type: "ul", items: [
          { en: "Well-known ports are 0 to 1023 and usually identify a server service. Registered ports are 1024 to 49151. Ephemeral or dynamic ports are 49152 to 65535 and are used as client source ports.", zh: "公認埠是 0 到 1023，通常識別伺服器服務。註冊埠是 1024 到 49151。臨時或動態埠是 49152 到 65535，用作客戶端來源埠。" },
          { en: "A socket is the combination of IP address, port, and transport protocol. A socket pair identifies one conversation.", zh: "Socket 是 IP 位址、連接埠和傳輸協定的組合。一對 socket 識別一個對話。" },
          { en: "One server port such as 443 can talk to many clients because each client uses a different source port.", zh: "一個伺服器埠例如 443 可以和很多客戶通訊，因為每個客戶使用不同的來源埠。" }
        ]},
        { type: "callout", kind: "exam", en: "DHCP is not TCP 67. It is UDP 67 for the server and UDP 68 for the client.", zh: "DHCP 不是 TCP 67。伺服器是 UDP 67，客戶端是 UDP 68。" }
      ],
      quiz: [
        { id: "m14s04q1", type: "mc", q: { en: "Which port is HTTPS?", zh: "哪一個連接埠是 HTTPS？" }, options: [
          { id: "a", en: "443", zh: "443" }, { id: "b", en: "80", zh: "80" }, { id: "c", en: "23", zh: "23" }, { id: "d", en: "25", zh: "25" }
        ], answer: "a", why: { en: "443 is HTTPS. 80 is HTTP. 23 is Telnet. 25 is SMTP.", zh: "443 是 HTTPS。80 是 HTTP。23 是 Telnet。25 是 SMTP。" } },
        { id: "m14s04q2", type: "mc", q: { en: "Which ports does a DHCP client and server use?", zh: "DHCP 客戶端和伺服器使用哪些連接埠？" }, options: [
          { id: "a", en: "UDP 68 and UDP 67", zh: "UDP 68 和 UDP 67" },
          { id: "b", en: "TCP 80 and TCP 443", zh: "TCP 80 和 TCP 443" },
          { id: "c", en: "TCP 20 and TCP 21", zh: "TCP 20 和 TCP 21" },
          { id: "d", en: "UDP 53 only", zh: "只有 UDP 53" }
        ], answer: "a", why: { en: "The server listens on UDP 67. The client uses UDP 68. DNS is 53. HTTP and FTP are different.", zh: "伺服器在 UDP 67 聆聽。客戶端使用 UDP 68。DNS 是 53。HTTP 和 FTP 是另一回事。" } },
        { id: "m14s04q3", type: "short", q: { en: "What is a socket?", zh: "什麼是 socket？" }, model: { en: "An IP address plus a port number, for TCP or UDP.", zh: "一個 IP 位址加上一個連接埠編號，並屬於 TCP 或 UDP。" }, keywords: [["port", "埠"], ["ip"]], why: { en: "The socket identifies one endpoint of a conversation.", zh: "Socket 識別一個對話的一端。" } }
      ]
    },
    {
      id: "m14s05",
      title: { en: "TCP Communication Process", zh: "TCP 通訊過程" },
      objective: { en: "Explain how TCP session establishment and termination work.", zh: "解釋 TCP 會話如何建立和結束。" },
      diagram: "handshake",
      caption: { en: "Three segments establish the connection. FIN and ACK close it.", zh: "三個段建立連線。FIN 和 ACK 結束連線。" },
      examTerms: [{ en: "three-way handshake", zh: "三向交握" }, { en: "SYN", zh: "SYN" }, { en: "FIN", zh: "FIN" }, { en: "RST", zh: "RST" }],
      blocks: [
        { type: "ol", items: [
          { en: "The client sends SYN with its initial sequence number.", zh: "客戶端發送 SYN，帶著自己的初始序號。" },
          { en: "The server replies SYN-ACK, acknowledging the client's sequence and sending its own.", zh: "伺服器回覆 SYN-ACK，確認客戶端的序號，並送出自己的序號。" },
          { en: "The client sends ACK. The connection is established.", zh: "客戶端發送 ACK。連線建立。" }
        ]},
        { type: "ul", items: [
          { en: "A normal close uses FIN and ACK in both directions. One side says it has finished sending. The other acknowledges and may later send its own FIN.", zh: "正常結束時，兩邊都使用 FIN 和 ACK。一方表示發送完畢。另一方確認，之後也可以發送自己的 FIN。" },
          { en: "RST resets a connection immediately, often after an error or a port that is closed.", zh: "RST 會立刻重設連線，常見於錯誤或連接埠沒有開啟。" },
          { en: "The acknowledgment number is the next byte the receiver expects, not the last byte it already has, in the usual teaching model.", zh: "按一般教學模型，確認號是接收者期望的下一個位元組，不是它已經擁有的最後一個位元組。" }
        ]},
        { type: "callout", kind: "example", en: "Opening a secure web page starts with TCP's three-way handshake to port 443, then TLS, then the page. If the handshake fails, the lock icon never appears because the conversation never started.", zh: "打開一個安全網頁時，先向埠 443 做 TCP 三向交握，然後才是 TLS 和網頁。如果交握失敗，鎖頭不會出現，因為對話根本沒有開始。" }
      ],
      quiz: [
        { id: "m14s05q1", type: "mc", q: { en: "Which sequence establishes a TCP connection?", zh: "哪一個次序建立 TCP 連線？" }, options: [
          { id: "a", en: "SYN, SYN-ACK, ACK", zh: "SYN、SYN-ACK、ACK" },
          { id: "b", en: "FIN, FIN, RST", zh: "FIN、FIN、RST" },
          { id: "c", en: "DHCP Discover, Offer, Request, Ack", zh: "DHCP Discover、Offer、Request、Ack" },
          { id: "d", en: "ARP request, ARP reply, ICMP", zh: "ARP 請求、ARP 回覆、ICMP" }
        ], answer: "a", why: { en: "The three-way handshake is SYN, SYN-ACK, ACK. FIN belongs to closing. DORA is DHCP.", zh: "三向交握是 SYN、SYN-ACK、ACK。FIN 用於結束。DORA 是 DHCP。" } },
        { id: "m14s05q2", type: "mc", q: { en: "What does a FIN flag indicate?", zh: "FIN 旗標表示什麼？" }, options: [
          { id: "a", en: "The sender has finished sending data", zh: "發送者已經完成發送" },
          { id: "b", en: "A new connection is starting and no ACK is allowed", zh: "新連線開始，而且不允許 ACK" },
          { id: "c", en: "The frame failed the FCS", zh: "訊框的 FCS 失敗" },
          { id: "d", en: "The IPv4 address is private", zh: "IPv4 位址是私有的" }
        ], answer: "a", why: { en: "FIN starts an orderly close. SYN starts a connection. RST aborts one.", zh: "FIN 開始有秩序的結束。SYN 開始連線。RST 中止連線。" } },
        { id: "m14s05q3", type: "short", q: { en: "How many segments are in the TCP establishment handshake?", zh: "TCP 建立連線的交握有多少個段？" }, model: { en: "Three.", zh: "三個。" }, keywords: [["3", "three", "三"]], why: { en: "SYN, SYN-ACK, and ACK. Closing often uses four segments.", zh: "SYN、SYN-ACK 和 ACK。結束常常使用四個段。" } }
      ]
    },
    {
      id: "m14s06",
      title: { en: "Reliability and Flow Control", zh: "可靠性與流量控制" },
      objective: { en: "Explain how TCP acknowledgments and windows guarantee delivery and control flow.", zh: "解釋 TCP 的確認和視窗如何保證送達並控制流量。" },
      diagram: "handshake",
      caption: { en: "The window says how many bytes the sender may have in flight.", zh: "視窗說明發送者可以有多少位元組正在路上。" },
      examTerms: [{ en: "window size", zh: "視窗大小" }, { en: "retransmission", zh: "重傳" }, { en: "flow control", zh: "流量控制" }],
      blocks: [
        { type: "ul", items: [
          { en: "The receiver acknowledges data. If an ACK does not arrive before the timer expires, the sender retransmits.", zh: "接收者確認數據。如果計時器到期前沒有 ACK，發送者就重傳。" },
          { en: "The window size is the number of bytes the sender may transmit before it must wait. A window of zero tells the sender to stop.", zh: "視窗大小是發送者在必須等待之前可以傳送的位元組數。視窗為 0 就是叫發送者停止。" },
          { en: "Flow control protects the receiver's buffer. Congestion control protects the network. Both can shrink how fast TCP sends.", zh: "流量控制保護接收者的緩衝區。擁塞控制保護網絡。兩者都可以降低 TCP 的發送速度。" },
          { en: "Selective acknowledgment lets the receiver report which blocks arrived so the sender resends only the gap.", zh: "選擇性確認讓接收者報告哪些區塊已經到達，發送者就只需重送缺口。" }
        ]},
        { type: "callout", kind: "example", en: "A phone on a weak Wi-Fi signal has a full receive buffer. It advertises a small window. The file server slows down instead of dumping more data that would be dropped.", zh: "一部在微弱 Wi-Fi 上的手機接收緩衝區已滿。它通告一個小視窗。檔案伺服器就放慢，而不是再倒入更多會被丟棄的數據。" }
      ],
      quiz: [
        { id: "m14s06q1", type: "mc", q: { en: "What does a TCP window of zero mean?", zh: "TCP 視窗為 0 代表什麼？" }, options: [
          { id: "a", en: "The sender should stop sending for now", zh: "發送者現在應該停止發送" },
          { id: "b", en: "The connection failed the Ethernet FCS", zh: "連線的乙太網 FCS 失敗" },
          { id: "c", en: "The address is an IPv4 broadcast", zh: "位址是 IPv4 廣播" },
          { id: "d", en: "UDP will take over automatically", zh: "UDP 會自動接手" }
        ], answer: "a", why: { en: "Window 0 is flow control. The receiver cannot accept more data yet.", zh: "視窗 0 是流量控制。接收者暫時不能再接收數據。" } },
        { id: "m14s06q2", type: "mc", q: { en: "Why does TCP retransmit?", zh: "TCP 為什麼要重傳？" }, options: [
          { id: "a", en: "Expected data was not acknowledged in time", zh: "預期的數據沒有及時被確認" },
          { id: "b", en: "The MAC table aged out", zh: "MAC 表老化了" },
          { id: "c", en: "The banner expired", zh: "橫幅過期了" },
          { id: "d", en: "The cable is fiber", zh: "線是光纖" }
        ], answer: "a", why: { en: "Missing acknowledgments mean the sender tries again. That is reliability.", zh: "缺少確認代表發送者會再試一次。這就是可靠性。" } },
        { id: "m14s06q3", type: "short", q: { en: "What does the TCP window size control?", zh: "TCP 視窗大小控制什麼？" }, model: { en: "How much data the sender may transmit before waiting for the receiver.", zh: "發送者在等待接收者之前可以傳送多少數據。" }, keywords: [["how much", "多少", "bytes", "位元組", "sender", "發送"]], why: { en: "The window is flow control between sender and receiver.", zh: "視窗是發送者和接收者之間的流量控制。" } }
      ]
    },
    {
      id: "m14s07",
      title: { en: "UDP Communication", zh: "UDP 通訊" },
      objective: { en: "Describe how a UDP client communicates with a server.", zh: "描述 UDP 客戶端如何和伺服器通訊。" },
      diagram: "transport",
      caption: { en: "A UDP client sends to the server port. There is no handshake.", zh: "UDP 客戶端直接發送到伺服器埠。沒有交握。" },
      examTerms: [{ en: "client", zh: "客戶端" }, { en: "server port", zh: "伺服器埠" }, { en: "request", zh: "請求" }],
      blocks: [
        { type: "ul", items: [
          { en: "The server listens on a well-known UDP port. A DNS server listens on 53.", zh: "伺服器在一個公認 UDP 埠聆聽。DNS 伺服器在 53 聆聽。" },
          { en: "The client picks a source port and sends a datagram to the server IP and port. No SYN is exchanged.", zh: "客戶端選擇一個來源埠，把數據報發送到伺服器 IP 和埠。沒有交換 SYN。" },
          { en: "The server replies to the client's source port. That is how the response finds the right application.", zh: "伺服器回覆到客戶端的來源埠。回應就是這樣找到正確的應用程式。" },
          { en: "If the datagram is lost, UDP itself does nothing. The application may retry or the user may notice a glitch.", zh: "如果數據報遺失，UDP 本身不會做任何事。應用程式可以重試，或者用戶會察覺到一下故障。" },
          { en: "DHCP is a UDP conversation that starts from a client with no IP address yet, using broadcast and ports 68 and 67.", zh: "DHCP 是一個 UDP 對話，客戶端在還沒有 IP 位址時就開始，使用廣播以及埠 68 和 67。" }
        ]},
        { type: "callout", kind: "example", en: "Your phone asks 8.8.8.8 for a name. One UDP datagram leaves from a high source port to port 53. The answer comes back to that same source port. There was no three-way handshake.", zh: "你的手機向 8.8.8.8 查詢一個名稱。一個 UDP 數據報從一個高編號來源埠發往埠 53。答案回到同一個來源埠。中間沒有三向交握。" }
      ],
      quiz: [
        { id: "m14s07q1", type: "mc", q: { en: "What must a UDP client do before sending application data?", zh: "UDP 客戶端在發送應用數據之前必須做什麼？" }, options: [
          { id: "a", en: "It can send the datagram without a handshake", zh: "它可以不經交握就發送數據報" },
          { id: "b", en: "It must complete SYN, SYN-ACK, ACK", zh: "它必須完成 SYN、SYN-ACK、ACK" },
          { id: "c", en: "It must negotiate T568A", zh: "它必須協商 T568A" },
          { id: "d", en: "It must erase the startup configuration", zh: "它必須清除開機設定" }
        ], answer: "a", why: { en: "UDP is connectionless. The handshake belongs to TCP.", zh: "UDP 是無連接的。交握屬於 TCP。" } },
        { id: "m14s07q2", type: "mc", q: { en: "How does a DNS response find the requesting application?", zh: "DNS 回應怎樣找到提出請求的應用程式？" }, options: [
          { id: "a", en: "It is sent to the client's source port", zh: "它被送到客戶端的來源埠" },
          { id: "b", en: "It is sent to TCP port 23", zh: "它被送到 TCP 埠 23" },
          { id: "c", en: "It replaces the MAC table", zh: "它會取代 MAC 表" },
          { id: "d", en: "It is stored in NVRAM", zh: "它被存進 NVRAM" }
        ], answer: "a", why: { en: "The source port chosen by the client is the return address for that query.", zh: "客戶端選擇的來源埠就是該查詢的回覆地址。" } },
        { id: "m14s07q3", type: "short", q: { en: "Which UDP port does a DNS server listen on for ordinary queries?", zh: "DNS 伺服器在哪一個 UDP 埠聆聽一般查詢？" }, model: { en: "53", zh: "53" }, keywords: [["53"]], why: { en: "DNS is port 53. DHCP is 67 and 68.", zh: "DNS 是埠 53。DHCP 是 67 和 68。" } }
      ]
    }
  ]
});

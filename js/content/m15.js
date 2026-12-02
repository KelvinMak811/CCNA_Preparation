window.CCNA_MODULES = window.CCNA_MODULES || [];
window.CCNA_MODULES.push({
  id: "m15",
  num: 15,
  group: 5,
  title: { en: "Application Layer", zh: "應用層" },
  objective: { en: "Explain how application layer protocols support end-user applications.", zh: "解釋應用層協定如何支援終端用戶應用程式。" },
  labs: [
    { id: "m15l1", en: "In Packet Tracer, put a DNS and DHCP server on a LAN, set a PC to DHCP, and open a web page by name.", zh: "在 Packet Tracer 的區域網放一部 DNS 和 DHCP 伺服器，把電腦設為 DHCP，然後用名稱打開網頁。" }
  ],
  sections: [
    {
      id: "m15s01",
      title: { en: "Application, Presentation, and Session", zh: "應用、表示與會話" },
      objective: { en: "Explain how the application, presentation, and session layers work together.", zh: "解釋應用層、表示層和會話層如何一起工作。" },
      diagram: "osi",
      caption: { en: "TCP/IP puts presentation and session functions inside the application layer.", zh: "TCP/IP 把表示層和會話層的功能放進應用層。" },
      examTerms: [{ en: "application layer", zh: "應用層" }, { en: "presentation", zh: "表示層" }, { en: "session", zh: "會話層" }],
      blocks: [
        { type: "ul", items: [
          { en: "The OSI application layer is closest to the user. It provides the network service an application calls, such as HTTP or SMTP.", zh: "OSI 應用層最接近用戶。它提供應用程式呼叫的網絡服務，例如 HTTP 或 SMTP。" },
          { en: "The presentation layer is about format: encoding, compression, and encryption in the OSI teaching model. In real TCP/IP networks, HTTPS and the application itself perform those jobs.", zh: "表示層關乎格式：在 OSI 教學模型中包括編碼、壓縮和加密。在真實的 TCP/IP 網絡，這些工作由 HTTPS 和應用程式自己完成。" },
          { en: "The session layer keeps conversations apart and manages dialogue. TCP connections and application sessions carry that role in TCP/IP.", zh: "會話層把對話分開並管理對話。在 TCP/IP 中，這個角色由 TCP 連線和應用程式會話承擔。" },
          { en: "For exams, still name the OSI layer the question asks for. For labs, configure the TCP/IP protocol that actually does the work.", zh: "考試時仍然要說出題目要求的 OSI 層。實驗時則設定真正做事的 TCP/IP 協定。" }
        ]},
        { type: "callout", kind: "example", en: "A browser showing Chinese text, a locked HTTPS icon, and several tabs is using application services, presentation-style formatting and encryption, and separate sessions. You configure none of those as three separate IOS layers.", zh: "瀏覽器顯示中文、一個上鎖的 HTTPS 圖示和多個分頁，同時用到應用服務、表示層式的格式與加密，以及分開的會話。你不會在 IOS 裡把它們設定成三個獨立的層。" }
      ],
      quiz: [
        { id: "m15s01q1", type: "mc", q: { en: "In the OSI model, which layer is associated with coding, compression, and encryption?", zh: "在 OSI 模型中，哪一層和編碼、壓縮、加密相關？" }, options: [
          { id: "a", en: "Presentation", zh: "表示層" }, { id: "b", en: "Physical", zh: "實體層" }, { id: "c", en: "Network", zh: "網絡層" }, { id: "d", en: "Data link", zh: "資料鏈路層" }
        ], answer: "a", why: { en: "Presentation is the OSI answer. In TCP/IP those functions live with the application protocol, such as HTTPS.", zh: "表示層是 OSI 的答案。在 TCP/IP 中，這些功能位於應用協定，例如 HTTPS。" } },
        { id: "m15s01q2", type: "mc", q: { en: "Which layer is closest to the end user?", zh: "哪一層最接近終端用戶？" }, options: [
          { id: "a", en: "Application", zh: "應用層" }, { id: "b", en: "Transport", zh: "傳輸層" }, { id: "c", en: "Network", zh: "網絡層" }, { id: "d", en: "Physical", zh: "實體層" }
        ], answer: "a", why: { en: "Layer 7 is the application layer. The physical layer is the farthest from the user's program.", zh: "第 7 層是應用層。實體層離用戶程式最遠。" } },
        { id: "m15s01q3", type: "short", q: { en: "Which OSI layer manages dialogues between applications?", zh: "哪一個 OSI 層管理應用程式之間的對話？" }, model: { en: "The session layer.", zh: "會話層。" }, keywords: [["session", "會話"]], why: { en: "Session is layer 5. Presentation is layer 6. Application is layer 7.", zh: "會話是第 5 層。表示是第 6 層。應用是第 7 層。" } }
      ]
    },
    {
      id: "m15s02",
      title: { en: "Peer-to-Peer", zh: "對等網絡" },
      objective: { en: "Explain how applications operate in a peer-to-peer network.", zh: "解釋應用程式如何在對等網絡中運作。" },
      diagram: "dns",
      caption: { en: "Client-server has a dedicated server. Peer-to-peer lets each host do both jobs.", zh: "客戶端—伺服器有一部專用伺服器。對等網絡讓每部主機同時做兩種工作。" },
      examTerms: [{ en: "client-server", zh: "客戶端—伺服器" }, { en: "peer-to-peer", zh: "對等" }],
      blocks: [
        { type: "ul", items: [
          { en: "In client-server, the server provides the service and the client requests it. A school web server and a student browser are this model.", zh: "在客戶端—伺服器模式，伺服器提供服務，客戶端提出請求。學校網頁伺服器和學生的瀏覽器就是這個模式。" },
          { en: "In peer-to-peer, a host can be client and server at the same time. File-sharing apps work this way.", zh: "在對等模式，一部主機可以同時是客戶端和伺服器。檔案分享應用就是這樣。" },
          { en: "A peer-to-peer network is easy to start and harder to secure and back up, because files live on many PCs.", zh: "對等網絡容易開始，但較難保護和備份，因為檔案散落在很多電腦上。" },
          { en: "A device is not permanently one role. Your laptop is a client for the web and can be a server for a shared folder.", zh: "一部設備不是永遠只有一個角色。你的手提電腦對網頁是客戶端，對一個共享資料夾可以是伺服器。" }
        ]},
        { type: "callout", kind: "example", en: "Two classmates share a project folder directly between laptops. Each machine requests files and also serves files. That is peer-to-peer. Submitting the same project to a school server is client-server.", zh: "兩個同學直接在兩部手提電腦之間共享一個專案資料夾。每部電腦都會索取檔案，也會提供檔案。這是對等。把同一個專案交到學校伺服器就是客戶端—伺服器。" }
      ],
      quiz: [
        { id: "m15s02q1", type: "mc", q: { en: "Which model lets a host both request and provide files in the same application?", zh: "哪一種模式讓一部主機在同一個應用中既索取又提供檔案？" }, options: [
          { id: "a", en: "Peer-to-peer", zh: "對等" }, { id: "b", en: "Only a console cable", zh: "只有 console 線" }, { id: "c", en: "A /30 WAN with no hosts", zh: "一個沒有主機的 /30 廣域網" }, { id: "d", en: "ROM bootstrap", zh: "ROM 開機程式" }
        ], answer: "a", why: { en: "Peer-to-peer combines the client and server roles. Classic client-server separates them.", zh: "對等把客戶端和伺服器角色合在一起。典型的客戶端—伺服器把它們分開。" } },
        { id: "m15s02q2", type: "mc", q: { en: "What is a disadvantage of peer-to-peer file sharing on user PCs?", zh: "在用戶電腦上做對等檔案分享的一個缺點是什麼？" }, options: [
          { id: "a", en: "Backups and security are harder because data is scattered", zh: "數據分散，備份和安全更困難" },
          { id: "b", en: "It cannot use IP", zh: "它不能使用 IP" },
          { id: "c", en: "It removes the need for MAC addresses", zh: "它取消了對 MAC 位址的需要" },
          { id: "d", en: "It forces every link to be satellite", zh: "它迫使每條線都使用衛星" }
        ], answer: "a", why: { en: "There is no single managed copy. Client-server makes backup and permissions easier to control.", zh: "沒有單一的受管理副本。客戶端—伺服器更容易控制備份和權限。" } },
        { id: "m15s02q3", type: "short", q: { en: "In the client-server model, which host provides the service?", zh: "在客戶端—伺服器模式中，哪一部主機提供服務？" }, model: { en: "The server.", zh: "伺服器。" }, keywords: [["server", "伺服器"]], why: { en: "The client requests. The server provides.", zh: "客戶端提出請求。伺服器提供服務。" } }
      ]
    },
    {
      id: "m15s03",
      title: { en: "Web and Email Protocols", zh: "網頁與電郵協定" },
      objective: { en: "Explain how web and email protocols operate.", zh: "解釋網頁和電郵協定如何運作。" },
      diagram: "dns",
      caption: { en: "HTTP fetches pages. SMTP sends mail. POP or IMAP receives it.", zh: "HTTP 取得網頁。SMTP 發送郵件。POP 或 IMAP 接收郵件。" },
      examTerms: [{ en: "HTTP", zh: "HTTP" }, { en: "HTTPS", zh: "HTTPS" }, { en: "SMTP", zh: "SMTP" }, { en: "IMAP", zh: "IMAP" }],
      blocks: [
        { type: "ul", items: [
          { en: "HTTP uses TCP port 80 and requests objects such as HTML and images. HTTPS uses TCP 443 and encrypts the session with TLS.", zh: "HTTP 使用 TCP 埠 80，索取 HTML 和圖片等物件。HTTPS 使用 TCP 443，並用 TLS 加密會話。" },
          { en: "A URL contains the protocol, the server name, and often a path. https://example.com/index.html names all three.", zh: "一個 URL 包含協定、伺服器名稱，以及常常有路徑。https://example.com/index.html 三樣都有。" },
          { en: "SMTP, TCP 25 or submission ports such as 587, sends email from a client to a mail server and between mail servers.", zh: "SMTP 使用 TCP 25，或 587 這類提交埠，把電郵從客戶端送到郵件伺服器，也在郵件伺服器之間傳送。" },
          { en: "POP3, TCP 110, downloads mail to the device and often removes it from the server. IMAP, TCP 143, leaves mail on the server so several devices stay in sync.", zh: "POP3 使用 TCP 110，把郵件下載到設備，並常常從伺服器刪除。IMAP 使用 TCP 143，把郵件留在伺服器，讓多部設備保持同步。" },
          { en: "Secure variants include SMTPS, POP3S, and IMAPS, commonly 465 or 587, 995, and 993.", zh: "安全版本包括 SMTPS、POP3S 和 IMAPS，常見埠是 465 或 587、995 和 993。" }
        ]},
        { type: "callout", kind: "example", en: "You write a message on your phone. SMTP submits it. Your friend's phone uses IMAP to read the same mailbox from the server. Neither of you uses POP if you also want the mail to stay available on a laptop.", zh: "你在手機寫一則訊息。SMTP 把它提交。朋友的手機用 IMAP 從伺服器閱讀同一個郵箱。如果你們還想在手提電腦上看到這些郵件，就不會用會把郵件搬走的 POP。" },
        { type: "callout", kind: "exam", en: "SMTP sends. POP and IMAP receive. Do not swap them.", zh: "SMTP 負責發送。POP 和 IMAP 負責接收。不要對調。" }
      ],
      quiz: [
        { id: "m15s03q1", type: "mc", q: { en: "Which protocol do you use to send email to a mail server?", zh: "你用哪一個協定把電郵送到郵件伺服器？" }, options: [
          { id: "a", en: "SMTP", zh: "SMTP" }, { id: "b", en: "IMAP only", zh: "只有 IMAP" }, { id: "c", en: "POP3 only", zh: "只有 POP3" }, { id: "d", en: "TFTP", zh: "TFTP" }
        ], answer: "a", why: { en: "SMTP submits and transfers mail. IMAP and POP retrieve it.", zh: "SMTP 提交和傳送郵件。IMAP 和 POP 取出郵件。" } },
        { id: "m15s03q2", type: "mc", q: { en: "Which protocol keeps messages on the server for many devices?", zh: "哪一個協定把訊息留在伺服器上，供多部設備使用？" }, options: [
          { id: "a", en: "IMAP", zh: "IMAP" }, { id: "b", en: "A rollover cable", zh: "反轉線" }, { id: "c", en: "ARP", zh: "ARP" }, { id: "d", en: "CSMA/CD", zh: "CSMA/CD" }
        ], answer: "a", why: { en: "IMAP is designed for server-side mailboxes. POP traditionally downloads and deletes.", zh: "IMAP 的設計是把郵箱留在伺服器。POP 傳統上會下載並刪除。" } },
        { id: "m15s03q3", type: "short", q: { en: "Which TCP port is HTTPS?", zh: "HTTPS 的 TCP 埠是多少？" }, model: { en: "443", zh: "443" }, keywords: [["443"]], why: { en: "HTTP is 80. HTTPS is 443.", zh: "HTTP 是 80。HTTPS 是 443。" } }
      ]
    },
    {
      id: "m15s04",
      title: { en: "IP Addressing Services", zh: "IP 定址服務" },
      objective: { en: "Explain how DNS and DHCP operate.", zh: "解釋 DNS 和 DHCP 如何運作。" },
      diagram: "dns",
      caption: { en: "DHCP gives the address first. DNS turns a name into an address when an app needs it.", zh: "DHCP 先提供位址。當應用程式需要時，DNS 把名稱變成位址。" },
      examTerms: [{ en: "DNS", zh: "DNS" }, { en: "DHCP", zh: "DHCP" }, { en: "DORA", zh: "DORA" }],
      blocks: [
        { type: "p", en: "People remember names. Networks forward addresses. DNS translates between them. DHCP removes the need to type the address, mask, gateway, and DNS server by hand.", zh: "人記住名稱。網絡轉發位址。DNS 在兩者之間翻譯。DHCP 讓你不用人手輸入位址、遮罩、閘道和 DNS 伺服器。" },
        { type: "ul", items: [
          { en: "DHCP uses DORA: Discover, Offer, Request, Acknowledge. The client broadcasts Discover. A server Offers. The client Requests. The server Acknowledges the lease.", zh: "DHCP 使用 DORA：Discover、Offer、Request、Acknowledge。客戶端廣播 Discover。伺服器 Offer。客戶端 Request。伺服器 Acknowledge 這次租約。" },
          { en: "A lease is temporary. When it expires, the client must renew or get a new address.", zh: "租約是暫時的。到期後，客戶端必須續租或取得新位址。" },
          { en: "DNS is a hierarchy. A resolver asks a recursive server, which may ask root, top-level, and authoritative servers. The answer is cached.", zh: "DNS 是分層的。解析器詢問遞迴伺服器，後者可能再詢問根伺服器、頂級伺服器和權威伺服器。答案會被快取。" },
          { en: "An A record maps a name to IPv4. An AAAA record maps a name to IPv6. A PTR record maps an address back to a name.", zh: "A 記錄把名稱對到 IPv4。AAAA 記錄把名稱對到 IPv6。PTR 記錄把位址對回名稱。" },
          { en: "nslookup tests DNS. If ping of the IP works and ping of the name fails, DNS is the suspect.", zh: "nslookup 用來測試 DNS。如果 ping IP 成功而 ping 名稱失敗，DNS 就是懷疑對象。" }
        ]},
        { type: "callout", kind: "example", en: "A laptop joins cafe Wi-Fi. DHCP gives it 192.168.1.40, mask, gateway, and a DNS server. The browser asks DNS for the cafe's captive-portal name, receives an IP, and only then uses HTTPS.", zh: "手提電腦加入咖啡店 Wi-Fi。DHCP 給它 192.168.1.40、遮罩、閘道和一部 DNS 伺服器。瀏覽器向 DNS 查詢咖啡店登入頁的名稱，取得 IP，然後才使用 HTTPS。" }
      ],
      quiz: [
        { id: "m15s04q1", type: "mc", q: { en: "What is the correct DHCP order?", zh: "正確的 DHCP 次序是什麼？" }, options: [
          { id: "a", en: "Discover, Offer, Request, Acknowledge", zh: "Discover、Offer、Request、Acknowledge" },
          { id: "b", en: "SYN, SYN-ACK, ACK", zh: "SYN、SYN-ACK、ACK" },
          { id: "c", en: "Request, Discover, Acknowledge, Offer", zh: "Request、Discover、Acknowledge、Offer" },
          { id: "d", en: "NS, NA, RS, RA", zh: "NS、NA、RS、RA" }
        ], answer: "a", why: { en: "DORA is Discover, Offer, Request, Acknowledge. The three-way handshake is TCP.", zh: "DORA 是 Discover、Offer、Request、Acknowledge。三向交握是 TCP。" } },
        { id: "m15s04q2", type: "mc", q: { en: "Which DNS record maps a name to an IPv6 address?", zh: "哪一種 DNS 記錄把名稱對到 IPv6 位址？" }, options: [
          { id: "a", en: "AAAA", zh: "AAAA" }, { id: "b", en: "A", zh: "A" }, { id: "c", en: "FCS", zh: "FCS" }, { id: "d", en: "MX is the only IPv6 record", zh: "MX 是唯一的 IPv6 記錄" }
        ], answer: "a", why: { en: "A is IPv4. AAAA is IPv6. MX is for mail servers and is not the address record itself.", zh: "A 是 IPv4。AAAA 是 IPv6。MX 用於郵件伺服器，它本身不是位址記錄。" } },
        { id: "m15s04q3", type: "short", q: { en: "Which command on a PC queries DNS directly?", zh: "電腦上哪一條指令可以直接查詢 DNS？" }, model: { en: "nslookup", zh: "nslookup" }, keywords: [["nslookup"]], why: { en: "nslookup asks a DNS server. ping of a name also uses DNS, but it mixes in connectivity.", zh: "nslookup 詢問 DNS 伺服器。ping 名稱也會用到 DNS，但同時混入了連通測試。" } }
      ]
    },
    {
      id: "m15s05",
      title: { en: "File Sharing Services", zh: "檔案分享服務" },
      objective: { en: "Explain how file transfer protocols operate.", zh: "解釋檔案傳輸協定如何運作。" },
      diagram: "protocols",
      caption: { en: "FTP, TFTP, and SMB move files in different environments.", zh: "FTP、TFTP 和 SMB 在不同環境中傳送檔案。" },
      examTerms: [{ en: "FTP", zh: "FTP" }, { en: "TFTP", zh: "TFTP" }, { en: "SMB", zh: "SMB" }],
      blocks: [
        { type: "ul", items: [
          { en: "FTP uses TCP 21 for control and TCP 20 for active-mode data. It can list directories and transfer files. Plain FTP does not encrypt the password.", zh: "FTP 用 TCP 21 做控制，主動模式的數據用 TCP 20。它可以列出目錄和傳送檔案。普通 FTP 不加密密碼。" },
          { en: "TFTP uses UDP 69. It is simple, has no directory listing in the basic form, and is used to transfer IOS images or configurations on a local network.", zh: "TFTP 使用 UDP 69。它很簡單，基本形式沒有目錄列表，用來在本地網絡傳送 IOS 映像檔或設定。" },
          { en: "SMB, TCP 445, is the Windows file-sharing protocol. A mapped drive in a lab often uses SMB.", zh: "SMB 使用 TCP 445，是 Windows 的檔案分享協定。實驗裡的網絡磁碟機常常使用 SMB。" },
          { en: "Cloud file apps are still client-server underneath, usually over HTTPS, even when they feel like a shared folder.", zh: "雲端檔案應用在底下仍然是客戶端—伺服器，通常走 HTTPS，即使感覺像一個共享資料夾。" }
        ]},
        { type: "callout", kind: "example", en: "A technician uses TFTP on the bench to copy an IOS image because it is simple and local. The same technician would not use plain FTP across the public internet to move a payroll file, because the password and the file would be exposed.", zh: "技術員在工作枱上用 TFTP 複製 IOS 映像檔，因為它簡單而且在本地。同一位技術員不會用普通 FTP 經公共互聯網傳送工資檔案，因為密碼和檔案都會暴露。" },
        { type: "callout", kind: "exam", en: "FTP is TCP 20 and 21. TFTP is UDP 69. SMB is TCP 445.", zh: "FTP 是 TCP 20 和 21。TFTP 是 UDP 69。SMB 是 TCP 445。" }
      ],
      quiz: [
        { id: "m15s05q1", type: "mc", q: { en: "Which protocol uses UDP port 69?", zh: "哪一個協定使用 UDP 埠 69？" }, options: [
          { id: "a", en: "TFTP", zh: "TFTP" }, { id: "b", en: "HTTPS", zh: "HTTPS" }, { id: "c", en: "SSH", zh: "SSH" }, { id: "d", en: "IMAP", zh: "IMAP" }
        ], answer: "a", why: { en: "TFTP is UDP 69. HTTPS is TCP 443. SSH is TCP 22. IMAP is TCP 143.", zh: "TFTP 是 UDP 69。HTTPS 是 TCP 443。SSH 是 TCP 22。IMAP 是 TCP 143。" } },
        { id: "m15s05q2", type: "mc", q: { en: "Which TCP port does SMB use?", zh: "SMB 使用哪一個 TCP 埠？" }, options: [
          { id: "a", en: "445", zh: "445" }, { id: "b", en: "23", zh: "23" }, { id: "c", en: "53", zh: "53" }, { id: "d", en: "67", zh: "67" }
        ], answer: "a", why: { en: "SMB is TCP 445. Telnet is 23. DNS is 53. DHCP server is UDP 67.", zh: "SMB 是 TCP 445。Telnet 是 23。DNS 是 53。DHCP 伺服器是 UDP 67。" } },
        { id: "m15s05q3", type: "short", q: { en: "Which two TCP ports does FTP use for control and active data?", zh: "FTP 的控制和主動模式數據使用哪兩個 TCP 埠？" }, model: { en: "21 for control and 20 for data.", zh: "21 是控制，20 是數據。" }, keywords: [["21"], ["20"]], why: { en: "21 is the command channel. 20 is the active-mode data channel.", zh: "21 是指令通道。20 是主動模式的數據通道。" } }
      ]
    }
  ]
});

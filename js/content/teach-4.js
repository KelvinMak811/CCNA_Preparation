(function () {
  const T = window.CCNA_TEACH = window.CCNA_TEACH || {};
  const step = (en, zh, bodyEn, bodyZh) => ({ title: { en, zh }, body: { en: bodyEn, zh: bodyZh } });

  T.m14s01 = [
    step("After the packet arrives", "封包到達之後",
      "IP delivers a packet to a host. The transport layer delivers it to the right conversation on that host. A PC can load a web page and collect email at the same time because each conversation has a port. TCP and UDP are the two transports in this course.",
      "IP 把封包送到一部主機。傳輸層把它送到那部主機上正確的對話。一部電腦可以同時載入網頁和收取電郵，因為每個對話都有連接埠。這門課的兩種傳輸是 TCP 和 UDP。"),
    step("Choose by the cost of loss", "按遺失的代價來選擇",
      "TCP spends time on a handshake, sequence numbers, retransmission, and a window, so the bytes arrive complete and in order. UDP spends almost nothing, so a voice sample that is late can be skipped instead of delaying the whole call. The application, not the cable, makes this choice.",
      "TCP 把時間花在交握、序號、重傳和窗口上，所以位元組會完整並按序到達。UDP 幾乎不花這些時間，所以一個遲到的語音樣本可以被跳過，而不是拖慢整通電話。做這個選擇的是應用程式，不是線纜。")
  ];

  T.m14s02 = [
    step("A session with a memory", "一個有記憶的會話",
      "TCP is connection-oriented. The two hosts complete a handshake before data, they number the bytes, and they acknowledge what arrived. A lost segment is sent again. The PDU is a segment. IP protocol number 6 means the packet is carrying TCP.",
      "TCP 是面向連接的。兩部主機在數據之前完成交握，為位元組編號，並確認已經到達的部分。遺失的數據段會再發送。PDU 是數據段。IP 協定號碼 6 表示封包裡運載的是 TCP。"),
    step("Where you meet it", "你在哪裡遇到它",
      "Web pages, email submission, SSH, and file transfer want every byte, so they use TCP. The port tells you which of those applications it is. Reliability is the transport. The port is the application.",
      "網頁、寄出電郵、SSH 和檔案傳輸想要每一個位元組，所以使用 TCP。連接埠告訴你它是哪一個應用。可靠性是傳輸層的事。連接埠是應用的事。")
  ];

  T.m14s03 = [
    step("A datagram and no promise", "一個數據報，沒有承諾",
      "UDP adds a source port, a destination port, a length, and a checksum, then sends the datagram. There is no handshake and no retransmission. IP protocol number 17 means UDP. The application must tolerate loss or provide its own repair.",
      "UDP 加上來源埠、目的埠、長度和校驗和，然後送出數據報。沒有交握，也沒有重傳。IP 協定號碼 17 表示 UDP。應用程式必須能忍受遺失，或自己修補。"),
    step("The usual users", "常見的使用者",
      "DNS queries, DHCP, TFTP, and voice often use UDP. A short request that can simply be repeated does not need a session. A file that must be perfect usually should not rely on UDP, which is why TFTP is kept on trusted links.",
      "DNS 查詢、DHCP、TFTP 和語音經常使用 UDP。一個可以簡單重做的短請求不需要會話。一份必須完美的檔案通常不應依賴 UDP，所以 TFTP 只留在受信任的鏈路上。")
  ];

  T.m14s04 = [
    step("A socket is an address plus a port", "插座是位址加連接埠",
      "The destination IP finds the computer. The destination port finds the program. A server listens on a well-known port. The client uses a temporary high port so many conversations can stay apart. Well-known ports are 0 to 1023.",
      "目的 IP 找到電腦。目的埠找到程式。伺服器在熟知連接埠上聆聽。客戶端使用一個臨時的高位埠，讓很多對話可以分開。熟知連接埠是 0 到 1023。"),
    step("The list you will be asked", "會被問到的清單",
      "FTP is TCP 20 and 21. SSH is TCP 22. Telnet is TCP 23. SMTP is TCP 25. DNS is usually UDP 53. DHCP is UDP 67 and 68. TFTP is UDP 69. HTTP is TCP 80. POP3 is TCP 110. IMAP is TCP 143. HTTPS is TCP 443. SMB is TCP 445.",
      "FTP 是 TCP 20 和 21。SSH 是 TCP 22。Telnet 是 TCP 23。SMTP 是 TCP 25。DNS 通常是 UDP 53。DHCP 是 UDP 67 和 68。TFTP 是 UDP 69。HTTP 是 TCP 80。POP3 是 TCP 110。IMAP 是 TCP 143。HTTPS 是 TCP 443。SMB 是 TCP 445。")
  ];

  T.m14s05 = [
    step("Three steps, then data", "三步，然後才是數據",
      "The client sends SYN. The server replies SYN-ACK. The client sends ACK. That is the three-way handshake. Both sides now know the starting sequence numbers. Data can follow. Closing uses FIN and ACK so each side can finish cleanly.",
      "客戶端發送 SYN。伺服器回覆 SYN-ACK。客戶端發送 ACK。這就是三向交握。雙方現在知道起始序號。數據可以跟著來。關閉時使用 FIN 和 ACK，讓每一邊都可以乾淨地結束。"),
    step("What a failed handshake means", "交握失敗代表什麼",
      "If the SYN gets no SYN-ACK, the server is not listening, a filter dropped the segment, or the path is broken. You do not yet know which. Ping tests the path. A closed port is an application or firewall fact, not a proof that the cable is unplugged.",
      "如果 SYN 沒有得到 SYN-ACK，可能是伺服器沒有聆聽、過濾器丟了數據段，或路徑斷了。你還不知道是哪一個。ping 測試路徑。一個關閉的連接埠是應用或防火牆的事實，不能證明線被拔掉。")
  ];

  T.m14s06 = [
    step("Sequence and acknowledgment", "序號和確認",
      "Each byte is numbered. The acknowledgment says what the receiver has. A gap means something is missing, so TCP sends it again. Order is rebuilt even if the packets took different paths. This is reliability.",
      "每一個位元組都有編號。確認說明接收端已經有什麼。一個缺口代表有東西遺失，所以 TCP 會再發送。即使封包走了不同路徑，次序也可以被重建。這就是可靠性。"),
    step("The window", "窗口",
      "The window says how much data may be in flight before the next acknowledgment. A small window slows the sender so the receiver's buffer does not overflow. That is flow control. It is not the Ethernet FCS, and it is not QoS on a router.",
      "窗口說明在下一個確認之前，可以有多少數據尚在途中。小窗口會減慢發送端，以免接收端的緩衝區溢出。這是流量控制。它不是乙太網 FCS，也不是路由器上的服務品質。")
  ];

  T.m14s07 = [
    step("Send and hope, on purpose", "故意地發送並期望",
      "UDP communication is one datagram at a time. The client does not open a session. DHCP can broadcast a discover because UDP does not require the client to already have an address. A DNS query can be repeated if the reply is lost.",
      "UDP 通訊是一次一個數據報。客戶端不開啟會話。DHCP 可以廣播一個 discover，因為 UDP 不要求客戶端事先已經有位址。如果 DNS 回覆遺失，查詢可以再做一次。"),
    step("When the silence is acceptable", "什麼時候沉默是可以接受的",
      "A voice call would rather drop a syllable than wait for a retransmission. A software image would rather wait. Match the application to the transport before you memorize the port. The port only tells you which program. The transport tells you what promise was made.",
      "語音通話寧願失去一個音節，也不願等候重傳。一個軟件映像則寧願等候。先把應用對上傳輸，再背連接埠。連接埠只告訴你是哪個程式。傳輸告訴你作出了什麼承諾。")
  ];

  T.m15s01 = [
    step("The top of OSI", "OSI 的頂部",
      "The application layer is the protocol the program uses, such as HTTP or DNS. The presentation layer deals with format, compression, and encryption. The session layer keeps dialogs apart. In TCP/IP these three are usually just called the application layer. The user sees the program. The exam may still use the three OSI names.",
      "應用層是程式使用的協定，例如 HTTP 或 DNS。表示層處理格式、壓縮和加密。會話層把對話分開。在 TCP/IP 裡，這三層通常只叫應用層。用戶看見的是程式。考試仍然可能使用這三個 OSI 名稱。"),
    step("An example that uses all three ideas", "一個用到三個概念的例子",
      "A browser asks for a page in HTTP. TLS encrypts it, which is a presentation job. The conversation stays together until you close the tab, which is a session idea. Underneath, TCP port 443 carries it. Do not call the browser itself a layer.",
      "瀏覽器以 HTTP 索取頁面。TLS 把它加密，這是表示層的工作。對話會維持到你關閉分頁，這是會話的概念。下面由 TCP 連接埠 443 運載。不要把瀏覽器本身叫成一層。")
  ];

  T.m15s02 = [
    step("Both sides can ask", "兩邊都可以提出要求",
      "In client-server, the server listens and the client starts the request. In peer-to-peer, a host can be the client for one file and the server for another. A home file share and some calling apps work this way.",
      "在客戶端—伺服器裡，伺服器聆聽，客戶端開始請求。在對等網絡裡，一部主機可以在一個檔案上是客戶端，在另一個檔案上是伺服器。家居檔案分享和一些通話應用就是這樣。"),
    step("The network still needs addresses", "網絡仍然需要位址",
      "Peer-to-peer does not remove IP, ports, or the need for a path through NAT and firewalls. It only changes who is allowed to listen. A question that says both hosts provide a service is describing peer-to-peer, not the deletion of the server role.",
      "對等網絡不會取消 IP、連接埠，或通過 NAT 和防火牆的需要。它只改變誰可以聆聽。題目說兩部主機都提供服務，描述的是對等網絡，不是取消伺服器這個角色。")
  ];

  T.m15s03 = [
    step("Web", "網頁",
      "HTTP on TCP 80 asks for a page in clear text. HTTPS on TCP 443 wraps that request in TLS. A till that opens a cloud sales page should be on HTTPS. If the numeric address loads and the name does not, the web protocol is fine and DNS is not.",
      "TCP 80 上的 HTTP 以明文索取頁面。TCP 443 上的 HTTPS 把這個請求包在 TLS 裡。收銀機打開雲端銷售頁時應該使用 HTTPS。如果數字位址可以開啟而名稱不可以，網頁協定是正常的，DNS 不是。"),
    step("Email has two directions", "電郵有兩個方向",
      "SMTP, usually TCP 25, sends mail toward a server. POP3 on TCP 110 and IMAP on TCP 143 retrieve it. IMAP can leave the mail on the server so a phone and a PC see the same mailbox. POP3 often downloads it. Sending and receiving are different protocols.",
      "SMTP 通常是 TCP 25，把郵件送向伺服器。TCP 110 的 POP3 和 TCP 143 的 IMAP 用來收取。IMAP 可以把郵件留在伺服器，讓手機和電腦看見同一個郵箱。POP3 常常把郵件下載下來。發送和接收是不同的協定。")
  ];

  T.m15s04 = [
    step("DHCP tells the host who it is", "DHCP 告訴主機它是誰",
      "A client without an address broadcasts a Discover. A server offers an address, mask, gateway, and usually DNS. The client requests it, and the server acknowledges. That is DORA. The server uses UDP 67 and the client uses UDP 68. If this fails, Windows often shows 169.254.x.x.",
      "沒有位址的客戶端廣播 Discover。伺服器提供位址、遮罩、閘道，通常還有 DNS。客戶端請求它，伺服器確認。這就是 DORA。伺服器使用 UDP 67，客戶端使用 UDP 68。如果失敗，Windows 常常顯示 169.254.x.x。"),
    step("DNS tells the host where the name is", "DNS 告訴主機名稱在哪裡",
      "The application asks for example.com. The resolver asks a DNS server, normally on UDP 53, and receives an address. After that, HTTP uses the address. A successful ping to 8.8.8.8 plus a failed name is the classic sign that DNS, not the route, is broken. nslookup asks the server directly.",
      "應用程式要求 example.com。解析器詢問 DNS 伺服器，通常在 UDP 53，並收到一個位址。之後 HTTP 使用這個位址。ping 8.8.8.8 成功而名稱失敗，是典型的 DNS 故障，不是路由故障。nslookup 直接詢問伺服器。")
  ];

  T.m15s05 = [
    step("Three ways to move a file", "三種搬檔案的方法",
      "FTP uses TCP 21 for commands and, in active mode, TCP 20 for data. It can require a username. TFTP uses UDP 69, has almost no authentication, and is a simple copy tool for a device image on a trusted link. SMB on TCP 445 is the Windows-style share you see in an office.",
      "FTP 用 TCP 21 傳遞指令，主動模式再用 TCP 20 傳遞數據。它可以要求用戶名稱。TFTP 使用 UDP 69，幾乎沒有認證，是在受信任鏈路上複製設備映像的簡單工具。TCP 445 上的 SMB 是辦公室裡見到的 Windows 風格分享。"),
    step("Do not expose the simple one", "不要把簡單的那個暴露出去",
      "TFTP will give a file to anyone who asks. Keep it off the guest Wi-Fi. SMB should not face the public internet from a small shop. FTP without TLS also shows the password. When the exam pairs a port with a risk, TFTP and Telnet are the clear-text, lightly protected examples.",
      "任何人開口，TFTP 就會給出檔案。不要把它放在訪客 Wi-Fi 上。小型店舖不應讓 SMB 面向公共互聯網。沒有 TLS 的 FTP 也會露出密碼。當考試把連接埠和風險配在一起時，TFTP 和 Telnet 就是明文、保護很少的例子。")
  ];

  T.m16s01 = [
    step("The three words again, with a target", "三個詞，再加上一個目標",
      "A threat is the possible harm. A vulnerability is the weakness. An exploit is the method that uses the weakness. Confidentiality fails when someone reads the till data. Integrity fails when the price is quietly changed. Availability fails when the link is flooded and nobody can pay.",
      "威脅是可能的傷害。漏洞是弱點。利用是使用這個弱點的方法。有人讀到收銀數據，保密性就失敗。價錢被悄悄改掉，完整性就失敗。線路被灌滿、沒有人可以付款，可用性就失敗。"),
    step("People are part of the system", "人也是系統的一部分",
      "An open port, a default password, and an outdated system are technical vulnerabilities. A staff member who taps a link in a fake delivery message is a human one. Module 1 named the malware. Here you connect it to what must be protected on a small network.",
      "一個開放的連接埠、一個預設密碼和一個過時的系統，是技術漏洞。員工按下假送貨訊息裡的連結，是人的漏洞。課題 1 已經為惡意軟件命名。這一課把它連到小型網絡上必須保護的東西。")
  ];

  T.m16s02 = [
    step("Reconnaissance, access, and denial", "偵察、存取和阻斷",
      "Reconnaissance learns what you have: scans, guesses, and sniffed clear-text passwords. Access attacks try to get in or change data. Denial of service tries to use up the link or the device so real customers cannot. Malware may do any of these after it is installed.",
      "偵察是弄清楚你有什麼：掃描、猜測，以及嗅探明文密碼。存取攻擊試圖進入或更改數據。阻斷服務試圖耗盡線路或設備，讓真正的顧客不能使用。惡意軟件安裝之後，可以做以上任何一種。"),
    step("Why Telnet is an attacker's gift", "為什麼 Telnet 是攻擊者的禮物",
      "Telnet and a badly placed TFTP copy send secrets in the clear. Anyone on the path can read them. That is not a failure of IP. It is a failure of the application choice. SSH and HTTPS exist so the same jobs can be done without showing the password.",
      "Telnet 和放錯位置的 TFTP 會以明文送出秘密。路徑上的任何人都可以讀到。這不是 IP 的失敗，而是應用選擇的失敗。SSH 和 HTTPS 存在，就是為了做同樣的工作而不露出密碼。")
  ];

  T.m16s03 = [
    step("Reduce what can be reached", "減少可以被到達的東西",
      "Shut unused switch ports so a visitor cannot plug in. Use a firewall or an access rule so the guest subnet cannot reach the till. Keep software current. Back up the configuration. These do not make a network perfect. They remove the easy paths.",
      "關閉未使用的交換器埠，訪客就不能插進來。用防火牆或存取規則，讓訪客子網絡不能到達收銀機。保持軟件最新。備份設定。這些不會令網絡完美。它們去掉容易的路徑。"),
    step("Authenticate and encrypt", "驗證和加密",
      "A local username is better than one shared password on every line. SSH replaces Telnet. HTTPS replaces open HTTP for the till. A banner warns, but it is not a control. Security here is a set of small configuration choices you can actually type.",
      "本地用戶名稱好過每一條線共用一個密碼。SSH 取代 Telnet。收銀機用 HTTPS 取代開放的 HTTP。橫幅是警告，不是控制。這裡的安全是一組你真的可以輸入的小設定。")
  ];

  T.m16s04 = [
    step("Type the hardening", "把加固輸入進去",
      "enable secret, not enable password. service password-encryption for the leftovers. A banner without the secret. login block-for to slow password guessing. exec-timeout 5 0 so an idle session ends after five minutes. transport input ssh. shutdown on every unused switch port.",
      "用 enable secret，不要用 enable password。剩下的明文用 service password-encryption。橫幅裡不要有密碼。login block-for 用來拖慢猜密碼。exec-timeout 5 0 讓閒置會話在五分鐘後結束。transport input ssh。每一個未使用的交換器埠都 shutdown。"),
    step("What this course does not finish", "這門課還沒有做完的",
      "Port security, which limits which MAC may use a port, belongs to the next switching course. You should recognize the idea and not pretend this module configured it. The bookshop is secure enough for this course when management is SSH, unused ports are down, and guests are a separate subnet.",
      "連接埠安全用來限制哪個 MAC 可以使用一個埠，它屬於下一科交換課程。你應該認得這個概念，不要假裝這一課已經把它設定好。對這門課來說，書店足夠安全的標準是：管理使用 SSH、未使用的埠是關閉的，而且訪客在另一個子網絡。")
  ];

  T.m17s01 = [
    step("Draw the shop before you buy", "買之前先畫出店舖",
      "A small network still has end devices, one switch, one router, and often one access point. The router is the default gateway and the door to the ISP. The switch is where the cables meet. Cost, port count, speed, and room to grow decide the model. Write the choice down.",
      "小型網絡仍然有終端、一部交換器、一部路由器，通常還有一個接入點。路由器是預設閘道，也是通往供應商的門。交換器是線會合的地方。成本、埠數、速度和擴充空間決定型號。把選擇寫下來。"),
    step("The bookshop list", "書店的清單",
      "Two till PCs, a card reader, a 24-port switch, a router with two LAN interfaces, and an access point for guests. That is a complete small network. It is the same set of roles as a campus, with fewer devices.",
      "兩部收銀電腦、一部讀卡機、一部 24 埠交換器、一部有兩個區域網介面的路由器，以及一個給訪客的接入點。這是一個完整的小型網絡。它和校園是同一組角色，只是設備較少。")
  ];

  T.m17s02 = [
    step("What the tills actually use", "收銀機實際使用什麼",
      "They need an address from DHCP, a name from DNS, and a page from HTTPS. Email, if the shop uses it, is SMTP and IMAP. File sharing, if any, is SMB and should stay on the staff subnet. Management of the router is SSH. Each of those names now has a port you can check.",
      "它們需要 DHCP 的位址、DNS 的名稱，以及 HTTPS 的頁面。如果店舖用電郵，就是 SMTP 和 IMAP。如果有檔案分享，就是 SMB，而且應該留在員工子網絡。路由器的管理是 SSH。這些名稱現在都有一個你可以核對的連接埠。"),
    step("Who owns the service", "誰負責這項服務",
      "Write down whether the router or another server gives out DHCP and DNS. When the tills all show 169.254 addresses on a Monday morning, that note tells you where to look. Voice or video on a small WAN also needs enough bandwidth, which is the QoS conversation from Module 1.",
      "寫下是路由器還是另一部伺服器提供 DHCP 和 DNS。星期一早上所有收銀機都顯示 169.254 時，這張筆記告訴你去哪裡看。小型廣域網上的語音或視像也需要足夠頻寬，這就是課題 1 的服務品質。")
  ];

  T.m17s03 = [
    step("The small design is the large one", "小型設計就是大型設計",
      "Ten shops use the same staff-and-guest pattern and add a WAN. The addressing plan is what keeps them from overlapping. A flat network with random addresses cannot grow. A documented one can.",
      "十間店使用同一個員工和訪客模式，再加一條廣域網。定址計劃讓它們不會重疊。位址隨亂的扁平網絡不能成長。有記錄的就可以。"),
    step("Hierarchy and spare paths", "分層和備用路徑",
      "Access is where users plug in. Distribution and core forward between areas. Redundant links survive one failure, and they must be planned so they do not form a loop with nothing to control it. The protocols stay Ethernet, IP, TCP, UDP, DNS, and DHCP. The scale and the security rules change.",
      "接入層是用戶插入的地方。匯聚層和核心層在區域之間轉發。冗餘線路可以承受一次故障，而且必須被計劃，避免在沒有控制的情況下形成迴圈。協定仍然是乙太網、IP、TCP、UDP、DNS 和 DHCP。改變的是規模和安全規則。")
  ];

  T.m17s04 = [
    step("Read the numbers", "讀那些數字",
      "A ping that returns shows the destination answered. The time is the round trip. A steady 2 milliseconds to the gateway and 20 milliseconds to the ISP is a healthy shop link. Large variation is jitter. Missed replies are loss. Total loss needs the step-by-step tests, not a new router on the first guess.",
      "有回覆的 ping 表示目的地有回答。時間是往返時間。到閘道穩定 2 毫秒、到供應商 20 毫秒，是一間健康店舖的線路。很大的變化是抖動。缺少的回覆是遺失。完全沒有回覆需要逐步測試，而不是第一個猜測就換路由器。"),
    step("Where traceroute stops", "Traceroute 停在哪裡",
      "The last answering hop is near the failure, or it is where ICMP began to be filtered. Compare a working PC with a broken one before you change the network. Different masks, gateways, or DNS servers are often the whole fault.",
      "最後一個有回應的跳接近故障點，或者是 ICMP 開始被過濾的地方。在更改網絡之前，先比較一部正常的電腦和一部故障的電腦。不同的遮罩、閘道或 DNS 伺服器，常常就是全部故障。")
  ];

  T.m17s05 = [
    step("Collect facts first", "先收集事實",
      "ipconfig /all answers what the PC has. show ip interface brief answers whether the router interface is up. show ip route answers which networks the router knows. show mac address-table answers which port learned a MAC. arp -a, netstat -an, and nslookup answer the host-side questions about neighbors, open sockets, and names.",
      "ipconfig /all 回答電腦有什麼。show ip interface brief 回答路由器介面是否起來。show ip route 回答路由器知道哪些網絡。show mac address-table 回答哪個埠學到了一個 MAC。arp -a、netstat -an 和 nslookup 回答主機上關於鄰居、開啟的插座和名稱的問題。"),
    step("Paste the output into the notes", "把輸出貼進筆記",
      "When a lab fails, copy those two outputs before you change a command. The mistake is usually already visible: administratively down, a /28 mask on a /27 host, or a gateway from the other subnet.",
      "實驗失敗時，在更改任何指令之前先複製這兩份輸出。錯誤通常已經看得見：administratively down、/27 的主機用了 /28 遮罩，或閘道來自另一個子網絡。")
  ];

  T.m17s06 = [
    step("Pick a direction from the symptom", "按徵狀選方向",
      "Top-down starts at the application when only one program fails, such as email while the web still works. Bottom-up starts at the cable and the link light when nothing works. Divide and conquer starts in the middle, usually with ping. If the gateway answers, look upward. If it does not, look downward.",
      "只有一個程式失敗時，例如電郵不行而網頁仍然可以，由上而下從應用開始。什麼都不能用時，由下而上從線纜和連線燈開始。分而治之從中間開始，通常是 ping。閘道有回應就向上找。沒有回應就向下找。"),
    step("Three more habits", "另外三個習慣",
      "Follow the path the traffic should take. Compare a working device with a failed one. Substitute a known-good cable or port. Write the symptom, the test, and the result. Guessing without an output wastes the lab hour.",
      "沿著流量應該走的路徑。比較正常設備和故障設備。換一條已知良好的線或一個已知良好的埠。寫下徵狀、測試和結果。沒有輸出就猜測，會浪費實驗的時間。")
  ];

  T.m17s07 = [
    step("Match the clue", "把線索對上",
      "169.254.x.x means DHCP did not answer. Local ping works and remote ping fails: the gateway or the router. Numeric ping works and the name fails: DNS. Link light on, terrible speed, CRC errors: duplex mismatch. A port that never learns a MAC: cable, NIC, shutdown, or the wrong VLAN. Two hosts with the same IP: intermittent reachability.",
      "169.254.x.x 代表 DHCP 沒有回答。本地 ping 成功而遠端失敗：閘道或路由器。數字 ping 成功而名稱失敗：DNS。連線燈亮、速度很差、有 CRC 錯誤：雙工不匹配。一個埠永遠學不到 MAC：線、網卡、shutdown 或錯誤的 VLAN。兩部主機用同一個 IP：時好時壞。"),
    step("The Monday card reader", "星期一的讀卡機",
      "It can ping the till, so the switch path works. ipconfig shows gateway 192.168.50.33, but this device is on the staff /27, whose gateway is .1. Someone copied the guest settings. Change the gateway. Do not replace the router.",
      "它可以 ping 收銀機，所以交換器路徑是通的。ipconfig 顯示閘道 192.168.50.33，但這部設備在員工 /27，閘道應是 .1。有人抄了訪客設定。改閘道。不要更換路由器。")
  ];

  T.m17s08 = [
    step("The plan before the commands", "指令之前的計劃",
      "Staff needs 30 usable addresses, so it is 192.168.50.0/27, gateway 192.168.50.1, broadcast 192.168.50.31, mask 255.255.255.224. Guest needs 14, so it is 192.168.50.32/28, gateway 192.168.50.33, broadcast 192.168.50.47, mask 255.255.255.240. A staff PC can be .10. A guest PC can be .40. The switch SVI can be 192.168.50.2/27 with ip default-gateway 192.168.50.1.",
      "員工需要 30 個可用位址，所以是 192.168.50.0/27，閘道 192.168.50.1，廣播 192.168.50.31，遮罩 255.255.255.224。訪客需要 14 個，所以是 192.168.50.32/28，閘道 192.168.50.33，廣播 192.168.50.47，遮罩 255.255.255.240。員工電腦可以是 .10。訪客電腦可以是 .40。交換器 SVI 可以是 192.168.50.2/27，ip default-gateway 192.168.50.1。"),
    step("Build, then prove", "建好，然後證明",
      "Configure both router interfaces and no shutdown. Add SSH. From each PC, ping its own gateway, the other gateway, and the other PC. Ping the switch from the staff LAN. Confirm SSH works. If staff can ping .1 but not .33, the guest interface is down or the cable is in the wrong router port. If .33 answers and the guest PC does not, check the PC address and the switch port.",
      "設定兩個路由器介面並 no shutdown。加上 SSH。每部電腦 ping 自己的閘道、另一個閘道和另一部電腦。從員工區域網 ping 交換器。確認 SSH 可用。如果員工可以 ping .1 但不能 ping .33，訪客介面沒有起來，或線插錯了路由器埠。如果 .33 有回應而訪客電腦沒有，就檢查電腦位址和交換器埠。"),
    step("This is the shape of the final skill", "這就是期末技能的形狀",
      "One router, one switch, two groups, a written address plan, and tests that match the plan. The commands are the ones from Modules 2, 10, 11, and 16. The reasoning is the troubleshooting order from this module. The lab is finished when the tests pass, not when the last command has been typed.",
      "一部路由器、一部交換器、兩組用戶、一份寫下來的定址計劃，以及和計劃相符的測試。指令來自課題 2、10、11 和 16。推理來自這一課的排錯次序。實驗在測試通過時結束，不是在最後一條指令輸入完時結束。")
  ];
})();

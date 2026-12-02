(function () {
  const L = window.CCNA_LECTURE = window.CCNA_LECTURE || {};
  const put = (id, en, zh, yue) => { L[id] = { en, zh, yue }; };

  put("m14s01", [
    "The network layer delivers a packet to a host. That is not enough, because one host runs many conversations at once: a web page, a DNS lookup, a file copy. The transport layer tells those conversations apart. It does that with port numbers. The same destination IP can carry a page to port 443 and a name lookup to port 53. That separation is multiplexing and demultiplexing.",
    "TCP and UDP are the two transport protocols you choose between. TCP is connection-oriented. It numbers the data, acknowledges what arrived, retransmits what did not, and slows down when the receiver is full. The cost is the handshake and the extra header. UDP sends a datagram and does not do those jobs. The cost of UDP is that loss, order, and duplicates are the application’s problem.",
    "Pick from the application’s need, not from a feeling that TCP is better. A web page and email want every byte, so they use TCP. A voice call or a short DNS query often uses UDP, because a late retransmission is worse than a lost sample, or because the question is small enough to ask again. DHCP and TFTP are UDP as well. Do not answer UDP for a file that must arrive intact unless the application itself repairs the loss.",
    "The PDU names are part of the choice. TCP carries a segment. UDP carries a datagram. Both sit inside an IP packet. If you call both of them packets, you lose the layer. IP protocol number 6 means the packet is carrying TCP. Number 17 means UDP."
  ], [
    "網絡層把封包送到一部主機。這還不夠，因為一部主機同時進行很多段對話：一個網頁、一次 DNS 查詢、一次檔案複製。傳輸層把這些對話分開。它靠連接埠號碼。同一個目的 IP 可以把網頁送到埠 443，把名稱查詢送到埠 53。這個分開就是多路復用和多路分解。",
    "TCP 和 UDP 是你要二選一的傳輸協定。TCP 是連接導向。它為數據編號、確認已經到達的部分、重送未到達的部分，並在接收端滿了的時候慢下來。代價是交握和較大的標頭。UDP 送出數據報，不做這些工作。UDP 的代價是遺失、次序和重複都歸應用程式處理。",
    "按應用的需要來選，不要憑感覺說 TCP 比較好。網頁和電郵要每一個位元組，所以用 TCP。語音通話或短的 DNS 查詢常用 UDP，因為太遲的重傳比丟掉一個樣本更差，或者因為問題小得可以再問一次。DHCP 和 TFTP 也是 UDP。除非應用程式自己修補遺失，否則一個必須完整到達的檔案不要答 UDP。",
    "PDU 的名稱是這個選擇的一部分。TCP 運的是數據段。UDP 運的是數據報。兩者都坐在 IP 封包裡。如果你兩者都叫封包，層就丟了。IP 協定號碼 6 代表封包運着 TCP。號碼 17 代表 UDP。"
  ], [
    "網絡層將個 packet 送到一部主機。呢個仲未夠，因為一部主機同時有好多段對話：一個網頁、一次 DNS 查詢、一次複製檔案。傳輸層將呢啲對話分開。佢靠 port number。同一個目的 IP 可以將網頁送到 port 443，將個名查詢送到 port 53。呢個分開就係 multiplexing 同 demultiplexing。",
    "TCP 同 UDP 係你要二揀一嘅傳輸協定。TCP 係 connection-oriented 連接導向。佢為數據編號、確認已經到嘅部分、重送未到嘅部分，並且喺接收端滿咗嘅時候慢落嚟。代價係 handshake 同大啲嘅 header。UDP 送一個 datagram 出街，唔做呢啲工作。UDP 嘅代價係遺失、次序同重複都歸個 app 處理。",
    "按個 app 嘅需要嚟揀，唔好憑感覺話 TCP 好啲。網頁同電郵要每一個 byte，所以用 TCP。語音或者短嘅 DNS 查詢常用 UDP，因為太遲嘅重傳比掉一個樣本更差，或者因為個問題細到可以再問一次。DHCP 同 TFTP 都係 UDP。除非個 app 自己補返遺失，否則一個一定要完整到達嘅檔唔好答 UDP。",
    "PDU 個名係呢個選擇嘅一部分。TCP 運嘅係 segment。UDP 運嘅係 datagram。兩個都坐喺 IP packet 入面。你如果兩個都叫 packet，層就冇咗。IP protocol number 6 代表個 packet 運緊 TCP。號碼 17 代表 UDP。"
  ]);

  put("m14s02", [
    "TCP treats the conversation as a connection. Before data moves, the two hosts complete a three-way handshake. After that, each side knows the other is there and both have agreed on starting sequence numbers. When the conversation ends, they close it. This is why TCP is connection-oriented and UDP is not.",
    "Reliability comes from sequence numbers and acknowledgements. The sender numbers the bytes. The receiver says which byte it expects next. A missing number is a reason to send again. The same machinery puts segments back in order if they arrive shuffled. The price is state. Each connection remembers numbers, a window, and timers. A busy server holding thousands of connections is spending memory on that state.",
    "The header is larger than UDP’s because it carries those numbers, the window, and the flags. You do not memorise every flag today. SYN starts, ACK acknowledges, FIN finishes. Those three explain the handshake and the close. RST is the abrupt reset. The exam question is usually the idea, not a hex decode of the header.",
    "Say the trade in one line. TCP costs a connection and a bigger header, and in return the application can assume the byte stream is complete and ordered."
  ], [
    "TCP 把對話當成一條連接。數據移動之前，兩部主機完成三次交握。之後每一邊都知道對方在，而且雙方同意了起始序號。對話結束時，它們把連接關掉。所以 TCP 是連接導向，UDP 不是。",
    "可靠性來自序號和確認。發送端為位元組編號。接收端說它下一個期待哪個位元組。缺了一個號碼，就是再送的理由。同一套機制在數據段次序亂了的時候把它們排回。代價是狀態。每條連接記住號碼、一個窗口和計時器。一部忙碌的伺服器握着成千上萬條連接，就是把記憶體花在這些狀態上。",
    "標頭比 UDP 大，因為它帶着這些號碼、窗口和旗標。你今天不用背每一個旗標。SYN 開始，ACK 確認，FIN 結束。這三個解釋交握和關閉。RST 是突然的重設。考試題通常是這個概念，不是把標頭逐格解成十六進位。",
    "用一行講這個交換。TCP 付出一條連接和較大的標頭，換來應用程式可以假設位元組流是完整而且有次序的。"
  ], [
    "TCP 將一段對話當成一條 connection。數據郁之前，兩部主機完成 three-way handshake 三次交握。之後每一邊都知道對方喺度，而且雙方同意咗起始 sequence number。對話完，佢哋將條 connection 關掉。所以 TCP 係連接導向，UDP 唔係。",
    "可靠性嚟自 sequence number 同 acknowledgement。發送端為 byte 編號。接收端話佢下一個期待邊個 byte。缺咗一個號碼，就係再送嘅理由。同一套機制喺 segment 次序亂咗嘅時候將佢哋排返。代價係 state 狀態。每條 connection 記住號碼、一個 window 同計時器。一部忙嘅 server 揸住成千上萬條 connection，就係將記憶體花喺呢啲狀態上。",
    "Header 比 UDP 大，因為佢帶住呢啲號碼、window 同 flag。你今日唔使背每一個 flag。SYN 開始，ACK 確認，FIN 結束。呢三個解釋交握同關閉。RST 係突然嘅重設。考試題通常係呢個概念，唔係將個 header 逐格解成 hex。",
    "用一行講呢個交換。TCP 付出一條 connection 同大啲嘅 header，換嚟個 app 可以假設個 byte stream 係完整而且有次序。"
  ]);

  put("m14s03", [
    "UDP is the short form on purpose. The header is 8 bytes and four fields: source port, destination port, length, and checksum. There is no sequence number, no acknowledgement number, and no window. The length covers the header plus the data. The checksum can catch damage. Catching damage is not the same as repairing it. A bad UDP datagram is discarded.",
    "Because there is no connection, an application can send one datagram to a destination that has never spoken to it. That is how DHCP can ask the whole LAN for a server before the host even has an address. It is also why a voice packet does not wait for a handshake. If the datagram is lost, UDP does not notice. The application either sends a new one, hides the gap, or the user hears a click.",
    "The same simplicity is a poor fit for a file, a web page, or an email. Those need the byte stream TCP builds. Choosing UDP there means you must rebuild reliability yourself. The course applications that stay with UDP are the ones whose questions are small or whose timing matters more than a perfect copy: DNS queries, DHCP, TFTP, voice and video.",
    "Four fields, eight bytes, no handshake. If the question lists source port, destination port, length, and checksum, the header is UDP. If it lists sequence and acknowledgement, the header is TCP."
  ], [
    "UDP 故意寫得很短。標頭是 8 個位元組、四個欄位：來源埠、目的埠、長度和校驗。沒有序號，沒有確認號，也沒有窗口。長度覆蓋標頭加數據。校驗可以發現損壞。發現損壞不是修理它。壞的 UDP 數據報會被丟棄。",
    "因為沒有連接，應用程式可以向一個從未跟它說過話的目的地送一個數據報。DHCP 就是這樣，在主機還沒有位址之前向整個區域網找伺服器。語音封包也不用等交握。數據報遺失了，UDP 不會發覺。應用程式再送一個、把缺口藏起來，或者用戶聽見一聲卡。",
    "同一種簡單不適合檔案、網頁或電郵。那些需要 TCP 建立的位元組流。在那裡選 UDP，等於你要自己重建可靠性。這一課留在 UDP 的應用，是問題很小，或者時間比一份完美副本更重要的那些：DNS 查詢、DHCP、TFTP、語音和視像。",
    "四個欄位、八個位元組、沒有交握。題目列出來源埠、目的埠、長度和校驗，標頭就是 UDP。題目列出序號和確認號，標頭就是 TCP。"
  ], [
    "UDP 故意寫得好短。Header 係 8 個 byte、四個欄：source port、destination port、length 同 checksum。冇 sequence number，冇 acknowledgement number，亦冇 window。Length 覆蓋 header 加 data。Checksum 可以發現損壞。發現損壞唔係修理佢。壞嘅 UDP datagram 會被掉。",
    "因為冇 connection，個 app 可以向一個從未同佢講過嘢嘅目的地送一個 datagram。DHCP 就係咁，部主機未有 address 之前向成個 LAN 搵 server。語音 packet 亦唔使等交握。Datagram 唔見咗，UDP 唔會發覺。個 app 再送一個、將個缺口收埋，或者用戶聽見一聲卡。",
    "同一種簡單唔適合檔案、網頁或者電郵。嗰啲需要 TCP 起嘅 byte stream。喺嗰度揀 UDP，等於你要自己重建可靠性。呢一課留喺 UDP 嘅應用，係問題好細，或者時間比一份完美副本更緊要嗰啲：DNS 查詢、DHCP、TFTP、語音同視像。",
    "四個欄、八個 byte、冇交握。題目列出 source port、destination port、length 同 checksum，個 header 就係 UDP。題目列出 sequence 同 acknowledgement，個 header 就係 TCP。"
  ]);

  put("m14s04", [
    "A port number is 16 bits, from 0 to 65535. It is not an IP address and it is not a physical switch port. The destination port says which application should receive the segment. The source port says where the reply should go. A server listens on a well-known port. The client usually picks a temporary high port for itself.",
    "The ranges have names. Well-known ports are 0 to 1023. Registered ports run to 49151. Dynamic or private ports run from 49152 to 65535. You will not be asked to recite the boundaries as often as you are asked for the famous numbers. Learn this set until it is automatic: FTP 20 and 21 TCP, SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67 and 68 UDP, TFTP 69 UDP, HTTP 80, POP3 110, IMAP 143, HTTPS 443, SMB 445.",
    "DNS is usually UDP 53, and it can use TCP 53 when the answer is large or a zone is transferred. DHCP is UDP, client 68 and server 67. TFTP is UDP 69, not FTP. FTP’s control connection is TCP 21, and active-mode data is TCP 20. HTTP is 80 and is not encrypted. HTTPS is 443 and is protected by TLS.",
    "Write the list in two columns, TCP and UDP, before a checkpoint. If you can place SSH, Telnet, the three mail protocols, the two web ports, DNS, DHCP, TFTP, and SMB, the port questions are done."
  ], [
    "連接埠號碼是 16 個位元，由 0 到 65535。它不是 IP 位址，也不是交換器上的實體埠。目的埠說明哪一個應用程式應該接收這個數據段。來源埠說明回覆該送到哪裡。伺服器聽一個周知埠。客戶端通常為自己揀一個臨時的高埠。",
    "範圍有名字。周知埠是 0 到 1023。註冊埠到 49151。動態或私人埠由 49152 到 65535。你被要求背邊界的次數，少過被要求背那些著名號碼。把這一套練到自動：FTP 是 TCP 20 和 21，SSH 22，Telnet 23，SMTP 25，DNS 53，DHCP 是 UDP 67 和 68，TFTP 是 UDP 69，HTTP 80，POP3 110，IMAP 143，HTTPS 443，SMB 445。",
    "DNS 通常是 UDP 53，答案很大或要傳送整個區域時可以用 TCP 53。DHCP 是 UDP，客戶端 68，伺服器 67。TFTP 是 UDP 69，不是 FTP。FTP 的控制連接是 TCP 21，主動模式的數據是 TCP 20。HTTP 是 80，不加密。HTTPS 是 443，由 TLS 保護。",
    "小測之前用兩欄寫下這張表，一欄 TCP，一欄 UDP。你如果放得對 SSH、Telnet、三個電郵協定、兩個網頁埠、DNS、DHCP、TFTP 和 SMB，連接埠題就做完了。"
  ], [
    "Port number 係 16 個 bit，由 0 到 65535。佢唔係 IP address，亦唔係 switch 上面個實體 port。目的 port 話邊個 app 應該收呢個 segment。來源 port 話個回覆應該送去邊。Server 聽一個 well-known port。Client 通常為自己揀一個臨時嘅高 port。",
    "範圍有名。Well-known port 係 0 到 1023。Registered port 到 49151。Dynamic 或者 private port 由 49152 到 65535。你被要求背邊界嘅次數，少過被要求背嗰啲出名號碼。將呢一套練到自動：FTP 係 TCP 20 同 21，SSH 22，Telnet 23，SMTP 25，DNS 53，DHCP 係 UDP 67 同 68，TFTP 係 UDP 69，HTTP 80，POP3 110，IMAP 143，HTTPS 443，SMB 445。",
    "DNS 通常係 UDP 53，答案好大或者要傳成個 zone 可以用 TCP 53。DHCP 係 UDP，client 68，server 67。TFTP 係 UDP 69，唔係 FTP。FTP 嘅控制連接係 TCP 21，主動模式嘅數據係 TCP 20。HTTP 係 80，唔加密。HTTPS 係 443，由 TLS 保護。",
    "小測之前用兩欄寫低呢張表，一欄 TCP，一欄 UDP。你如果放得啱 SSH、Telnet、三個電郵協定、兩個網頁 port、DNS、DHCP、TFTP 同 SMB，port 題就做完。"
  ]);

  put("m14s05", [
    "A TCP connection starts with three segments, not two. The client sends SYN. It is asking to synchronise and it offers its starting sequence number. The server sends SYN-ACK. That segment agrees, offers the server’s own starting number, and acknowledges the client. The client sends ACK. Both sides may now send data. If you stop at two segments, one side has not confirmed the other’s number.",
    "The close is a separate conversation. A side that is finished sends FIN. The other side ACKs that FIN. The other side later sends its own FIN when it is finished, and the first side ACKs. A polite close is therefore more than one segment. RST skips the politeness and aborts the connection. Applications that crash often leave an RST rather than a clean FIN.",
    "During the life of the connection, each data segment carries a sequence number and the acknowledgement of what has been received. The handshake is only the opening. Reliability continues after it. A question that shows SYN, then SYN-ACK, then ACK is the opening. A question that shows FIN is the ending. Do not mix them.",
    "Say it as a short script. Client: SYN. Server: SYN-ACK. Client: ACK. Later, whoever is done: FIN, and the other side ACKs, then the reverse. Three names, in that order, open the session."
  ], [
    "TCP 連接由三個數據段開始，不是兩個。客戶端送 SYN。它要求同步，並交出自己的起始序號。伺服器送 SYN-ACK。這個數據段表示同意，交出伺服器自己的起始號碼，並確認客戶端。客戶端送 ACK。兩邊現在可以送數據。如果你停在兩個數據段，有一邊還沒有確認對方的號碼。",
    "關閉是另一段對話。完成的一方送 FIN。另一方 ACK 那個 FIN。另一方自己完成時再送自己的 FIN，第一方再 ACK。有禮的關閉因此多於一個數據段。RST 跳過禮貌，中止連接。當掉的應用程式常常留下 RST，而不是乾淨的 FIN。",
    "連接存在的期間，每個數據段帶着序號和對已接收內容的確認。交握只是開頭。可靠性在那之後繼續。題目顯示 SYN，然後 SYN-ACK，然後 ACK，那是開頭。題目顯示 FIN，那是結尾。不要混在一起。",
    "把它說成一段短對白。客戶端：SYN。伺服器：SYN-ACK。客戶端：ACK。稍後，誰完成誰送 FIN，另一方 ACK，然後反過來。三個名字，按這個次序，打開會話。"
  ], [
    "TCP connection 由三個 segment 開始，唔係兩個。Client 送 SYN。佢要求同步，並交出自己嘅起始 sequence number。Server 送 SYN-ACK。呢個 segment 表示同意，交出 server 自己嘅起始號碼，並確認 client。Client 送 ACK。兩邊而家可以送數據。你如果停喺兩個 segment，有一邊仲未確認對方個號碼。",
    "關閉係另一段對話。完成嘅一方送 FIN。另一方 ACK 嗰個 FIN。另一方自己完成嗰陣再送自己嘅 FIN，第一方再 ACK。有禮嘅關閉所以多過一個 segment。RST 跳過禮貌，中止條 connection。當咗嘅 app 成日留低 RST，而唔係乾淨嘅 FIN。",
    "條 connection 存在期間，每個 segment 帶住 sequence number 同對已經收到嘅確認。交握只係開頭。可靠性喺嗰陣之後繼續。題目顯示 SYN，跟住 SYN-ACK，跟住 ACK，嗰個係開頭。題目顯示 FIN，嗰個係結尾。唔好撈埋。",
    "將佢講成一段短對白。Client：SYN。Server：SYN-ACK。Client：ACK。遲啲，邊個完邊個送 FIN，另一方 ACK，然後掉轉。三個名，按呢個次序，打開個 session。"
  ]);

  put("m14s06", [
    "Reliability and flow control are neighbours, not the same knob. Reliability asks whether the bytes arrived. Sequence numbers and acknowledgements answer it. If the acknowledgement does not come before the timer, the sender transmits again. That retransmission fills holes. It also means a noisy link can send the same bytes more than once, which is one reason TCP throughput falls when the line is bad.",
    "Flow control asks whether the receiver has room. The window is the receiver telling the sender how many bytes it may have in flight. A large window lets a fast link stay full. A window of zero tells the sender to stop. This is not congestion control. Congestion control reacts to the network. Flow control reacts to the receiver. In this course, the window field is the flow-control answer.",
    "The two can fail differently. A window that stays open while acknowledgements never arrive is a reliability problem: loss, or a path that eats the return traffic. Acknowledgements that arrive while the window shrinks to zero mean the receiver is the bottleneck. Adding bandwidth does not help a receiver that asked you to wait.",
    "Put the words on the fields. Sequence and acknowledgement: reliability and order. Window: flow control. Retransmission timer: what you do when the acknowledgement does not come."
  ], [
    "可靠性和流量控制是鄰居，不是同一個旋鈕。可靠性問位元組到了沒有。序號和確認回答它。如果計時器完結前確認沒有來，發送端就再傳。重傳補上缺口。它也代表一條嘈雜的線可能把同一批位元組送超過一次，所以線很差時 TCP 吞吐量會下跌。",
    "流量控制問接收端有沒有空位。窗口是接收端告訴發送端還可以有多少位元組在路上。大窗口讓快的鏈路保持填滿。窗口是零，就是叫發送端停。這不是擁塞控制。擁塞控制回應網絡。流量控制回應接收端。在這一課，窗口欄就是流量控制的答案。",
    "兩者可以以不同方式失敗。窗口仍然開着，確認卻永遠不來，那是可靠性問題：遺失，或者回去的流量被吃掉。確認來了，窗口卻收到零，代表瓶頸是接收端。接收端叫你等的時候，加頻寬沒有幫助。",
    "把詞放在欄位上。序號和確認：可靠性與次序。窗口：流量控制。重傳計時器：確認不來的時候你做什麼。"
  ], [
    "可靠性同 flow control 係鄰居，唔係同一個旋鈕。可靠性問啲 byte 到咗未。Sequence number 同 acknowledgement 答佢。如果計時器完之前個 acknowledgement 冇嚟，發送端就再傳。重傳補返個缺口。佢亦都代表一條嘈嘅線可能將同一批 byte 送超過一次，所以條線好差嗰陣 TCP throughput 會跌。",
    "Flow control 問接收端有冇空位。Window 係接收端話畀發送端知仲可以有幾多 byte 喺路上。大 window 等快嘅 link 保持填滿。Window 係零，就係叫發送端停。呢個唔係 congestion control。擁塞控制回應個網絡。Flow control 回應個接收端。喺呢一課，window 欄就係流量控制嘅答案。",
    "兩者可以以唔同方式失敗。Window 仍然開住，acknowledgement 卻永遠唔嚟，嗰個係可靠性問題：遺失，或者返去嘅流量被食咗。Acknowledgement 嚟咗，window 卻收到零，代表樽頸係接收端。接收端叫你等嘅時候，加頻寬冇幫助。",
    "將個詞放喺欄位上。Sequence 同 acknowledgement：可靠性同次序。Window：flow control。重傳計時器：acknowledgement 唔嚟嗰陣你做咩。"
  ]);

  put("m14s07", [
    "A UDP conversation has no opening ceremony. The application builds a datagram, puts the source and destination ports on it, and IP carries it. The other side accepts it or it does not. There is no SYN to lose and no window to close. Several datagrams from the same port pair are related only because the application says they are.",
    "That shape fits a query. A DNS client sends one question to UDP 53 and waits a short time. If nothing comes back, it asks again. The retry belongs to the application, not to UDP. DHCP uses the same idea with broadcasts and the ports 68 and 67. TFTP moves small blocks and does its own simple acknowledgement above UDP, which is why the transport itself can stay connectionless.",
    "Voice and video use UDP when waiting for a retransmission would miss the moment the sound was supposed to be heard. A missing packet becomes a tiny gap. TCP would pause the whole stream to fill that gap, and the listener would rather have had the gap. The designer is choosing delay over a perfect archive.",
    "If the question describes no session, no sequence, and an application that can tolerate loss or will retry by itself, answer UDP. If it describes a handshake and a window, you have walked back into TCP."
  ], [
    "UDP 對話沒有開幕儀式。應用程式建立數據報，放上來源和目的埠，IP 把它運走。對方收下，或者不收。沒有一個會遺失的 SYN，也沒有一個會關上的窗口。來自同一對埠的幾個數據報有關係，只是因為應用程式說它們有關係。",
    "這個形狀適合一次查詢。DNS 客戶端向 UDP 53 送一個問題，然後短短等一會兒。沒有回應，它就再問。重試屬於應用程式，不屬於 UDP。DHCP 用同一個想法，加上廣播和埠 68、67。TFTP 搬運小塊，並在 UDP 之上做自己簡單的確認，所以傳輸層本身可以保持無連接。",
    "語音和視像使用 UDP，是因為等待重傳會錯過那個聲音本來該被聽見的時刻。一個不見了的封包變成一個小缺口。TCP 會暫停整段串流來填那個缺口，而聽的人寧願要那個缺口。設計者是在完美的存檔和延遲之間選擇延遲。",
    "題目描述沒有會話、沒有序號，而且應用程式忍受遺失或會自己重試，就答 UDP。題目描述交握和窗口，你就走回 TCP 了。"
  ], [
    "UDP 對話冇開幕儀式。個 app 起一個 datagram，放上 source 同 destination port，IP 將佢運走。對方收，或者唔收。冇一個會唔見嘅 SYN，亦冇一個會關上嘅 window。嚟自同一對 port 嘅幾個 datagram 有關係，只係因為個 app 話佢哋有關係。",
    "呢個形狀適合一次查詢。DNS client 向 UDP 53 送一個問題，然後短短等一陣。冇回應，佢就再問。重試屬於個 app，唔屬於 UDP。DHCP 用同一個想法，加上廣播同 port 68、67。TFTP 搬細塊，並且喺 UDP 上面做自己簡單嘅確認，所以傳輸層本身可以保持無連接。",
    "語音同視像用 UDP，係因為等重傳會錯過個聲本來應該被聽見嘅時刻。一個唔見咗嘅 packet 變一個細缺口。TCP 會暫停成段串流嚟填嗰個缺口，而聽嘅人寧願要嗰個缺口。設計者係喺完美存檔同延遲之間揀延遲。",
    "題目描述冇 session、冇 sequence number，而且個 app 忍到遺失或者會自己重試，就答 UDP。題目描述交握同 window，你就走返入 TCP。"
  ]);

  put("m15s01", [
    "OSI draws three layers above transport. Application, layer 7, is the protocol the program speaks: HTTP, DNS, SMTP. Presentation, layer 6, is format, compression, and encryption. It is why one side can turn a picture or a character set into what the other side expects, and why encryption is named here in OSI answers. Session, layer 5, keeps dialogues apart and can restart one. You rarely install a product that is only layer 5 or only layer 6.",
    "TCP/IP folds all three into one application layer. A question that says TCP/IP model and then offers HTTP wants the application layer. A question that says OSI and then says encryption or compression wants presentation. A question that says dialogue control wants session. The same protocol did not move. The map changed.",
    "The closest layer to the person is application. The person does not choose sequence numbers. The browser, the mail program, and the file client do the application work and hand bytes to TCP or UDP.",
    "Three OSI answers, one TCP/IP answer. Coding, compression, encryption: presentation. Dialogues: session. The protocol the user named: application. In TCP/IP those three words collapse to application."
  ], [
    "OSI 在傳輸層上面畫了三層。應用層，第 7 層，是程式所說的協定：HTTP、DNS、SMTP。表示層，第 6 層，是格式、壓縮和加密。一邊可以把圖片或字元集變成另一邊所期待的，OSI 答案也把加密放在這裡。會話層，第 5 層，把對話分開，並且可以重新開始一段。你很少安裝一個只做第 5 層或只做第 6 層的產品。",
    "TCP/IP 把這三層收成一個應用層。題目說 TCP/IP 模型然後給出 HTTP，答案是應用層。題目說 OSI 然後說加密或壓縮，答案是表示層。題目說對話控制，答案是會話層。同一個協定沒有搬家。換的是地圖。",
    "最接近人的一層是應用層。人不會去選序號。瀏覽器、郵件程式和檔案客戶端做應用層的工作，然後把位元組交給 TCP 或 UDP。",
    "三個 OSI 答案，一個 TCP/IP 答案。編碼、壓縮、加密：表示層。對話：會話層。用戶叫得出的協定：應用層。在 TCP/IP，這三個詞合成應用層。"
  ], [
    "OSI 喺傳輸層上面畫咗三層。Application，第 7 層，係個程式講嘅協定：HTTP、DNS、SMTP。Presentation，第 6 層，係格式、壓縮同加密。一邊可以將圖或者字元集變成另一邊期待嘅，OSI 答案亦將加密放喺呢度。Session，第 5 層，將對話分開，並且可以重新開始一段。你好少安裝一個淨係做第 5 層或者淨係做第 6 層嘅產品。",
    "TCP/IP 將呢三層收成一個 application layer。題目話 TCP/IP 模型然後畀 HTTP，答案係應用層。題目話 OSI 然後話加密或者壓縮，答案係表示層。題目話對話控制，答案係會話層。同一個協定冇搬家。換嘅係張地圖。",
    "最接近人嘅一層係應用層。人唔會去揀 sequence number。Browser、郵件程式同檔案 client 做應用層嘅工作，然後將 byte 交畀 TCP 或者 UDP。",
    "三個 OSI 答案，一個 TCP/IP 答案。編碼、壓縮、加密：presentation。對話：session。用戶叫得出嘅協定：application。喺 TCP/IP，呢三個詞合成 application。"
  ]);

  put("m15s02", [
    "Client-server means one side asks and the other side is dedicated to answering. The web browser is the client. The shop’s web server is the server. The server has the stable address, the well-known port, and the job of staying up. Many clients can ask it. This is how the bookshop site, the mail server, and the DNS server are built.",
    "Peer-to-peer means a host can ask and provide in the same application. Two staff PCs sharing a folder can each be the client of the other. There is no extra server to maintain, which is why a very small office likes it. The cost is that the files live on machines people turn off, the permissions are easy to get wrong, and there is no one place to back up.",
    "A peer-to-peer network is not automatically a security feature and it is not a new protocol stack. It is a role. The same SMB file share can be described either way depending on whether one machine is the appointed server. The exam disadvantage is management: no central account, no central backup, and a computer that leaves at the end of the shift takes the files with it.",
    "If the question says one host provides the service to many, say client-server. If each host can be both, say peer-to-peer, and mention the lack of central control as the price."
  ], [
    "客戶端—伺服器是說一邊發問，另一邊專門回答。網頁瀏覽器是客戶端。店舖的網頁伺服器是伺服器。伺服器有穩定的位址、周知埠，以及保持運作的工作。很多客戶端可以向它發問。書店網站、郵件伺服器和 DNS 伺服器都是這樣建的。",
    "對等是說一部主機在同一個應用裡既可以發問也可以提供。兩部員工電腦共用一個資料夾，每一部都可以是另一部的客戶端。沒有額外的伺服器要維護，所以很小的辦公室喜歡它。代價是檔案住在人們會關掉的機器上，權限容易設錯，也沒有一個地方做備份。",
    "對等網絡不是自動的安全功能，也不是一套新的協定疊。它是一種角色。同一個 SMB 檔案共用，視乎有沒有一部被指定的伺服器，兩種說法都可以。考試裡的缺點是管理：沒有中央帳戶，沒有中央備份，下班被帶走的電腦把檔案一併帶走。",
    "題目說一部主機向很多部提供服務，答客戶端—伺服器。題目說每部主機都可以兩邊做，答對等，並把缺少中央控制說成代價。"
  ], [
    "Client-server 係話一邊問，另一邊專門答。個 browser 係 client。鋪頭個 web server 係 server。Server 有穩定 address、well-known port，同埋保持運作嘅工作。好多 client 可以向佢問。書店網站、郵件 server 同 DNS server 都係咁起。",
    "Peer-to-peer 對等係話一部主機喺同一個 app 入面既可以問亦可以提供。兩部員工電腦共用一個資料夾，每一部都可以係另一部嘅 client。冇額外 server 要打理，所以好細嘅辦公室鍾意佢。代價係檔案住喺人會熄機嘅電腦上，權限容易設錯，亦冇一個地方做備份。",
    "對等網絡唔係自動嘅安全功能，亦唔係一套新 protocol stack。佢係一種角色。同一個 SMB 檔案共用，視乎有冇一部被指定嘅 server，兩種講法都可以。考試入面嘅缺點係管理：冇中央帳戶，冇中央備份，收工被帶走嘅電腦將檔案一併帶走。",
    "題目話一部主機向好多部提供服務，答 client-server。題目話每部主機都可以兩邊做，答 peer-to-peer，並將冇中央控制講成代價。"
  ]);

  put("m15s03", [
    "The web protocols are the ones a customer actually waits for. HTTP asks for a page on TCP 80. The request and the page are readable on the path. HTTPS is HTTP protected by TLS, on TCP 443. A bookshop checkout belongs on HTTPS. A question that says the page is encrypted wants 443, not 80.",
    "Mail is three jobs, and students merge them. SMTP, TCP 25, sends mail and carries it between mail servers. It is the post office van. POP3, TCP 110, downloads the mailbox to one device and often removes it from the server. IMAP, TCP 143, leaves the mail on the server so the phone and the laptop see the same box. You send with SMTP. You collect with POP or IMAP. You do not collect with SMTP.",
    "The secure variants add TLS and use different ports, such as 465 or 587 for mail submission and 993 for IMAPS. In this first course the names and the classic ports matter more than every secure port number. If the question says the messages stay on the server for many devices, the answer is IMAP, not POP3.",
    "One customer action uses several of these. The browser uses DNS, then HTTPS. The mail program uses SMTP to send and IMAP to read. None of that chooses the MAC address. By the time HTTP is speaking, the lower layers already built the frame."
  ], [
    "網頁協定是顧客真正在等的那些。HTTP 在 TCP 80 索取網頁。請求和網頁在路徑上讀得到。HTTPS 是由 TLS 保護的 HTTP，在 TCP 443。書店結帳應該用 HTTPS。題目說網頁是加密的，就要 443，不是 80。",
    "郵件是三份工作，學生把它們併在一起。SMTP，TCP 25，送出郵件，並在郵件伺服器之間搬運。它是郵局的車。POP3，TCP 110，把郵箱下載到一部設備，而且常常從伺服器刪掉。IMAP，TCP 143，把郵件留在伺服器，手機和手提電腦看見同一個箱子。你用 SMTP 寄。你用 POP 或 IMAP 收。你不用 SMTP 收。",
    "安全版本加上 TLS，並使用不同的埠，例如提交郵件的 465 或 587，以及 IMAPS 的 993。在這第一門課，名稱和經典埠比每一個安全埠號碼更重要。題目說訊息留在伺服器上給很多設備用，答案是 IMAP，不是 POP3。",
    "顧客的一個動作會用到好幾個。瀏覽器用 DNS，然後用 HTTPS。郵件程式用 SMTP 寄，用 IMAP 讀。這些都不會去選 MAC 位址。HTTP 開口的時候，下面各層已經把訊框建好。"
  ], [
    "網頁協定係顧客真正喺度等嘅嗰啲。HTTP 喺 TCP 80 要網頁。個請求同個網頁喺條路上讀得到。HTTPS 係由 TLS 保護嘅 HTTP，喺 TCP 443。書店結帳應該用 HTTPS。題目話個網頁係加密嘅，就要 443，唔係 80。",
    "郵件係三份工，學生將佢哋併埋。SMTP，TCP 25，寄信，並且喺郵件 server 之間搬。佢係郵局架車。POP3，TCP 110，將個郵箱下載去一部設備，而且成日由 server 刪走。IMAP，TCP 143，將郵件留喺 server，部手機同部 laptop 見到同一個箱。你用 SMTP 寄。你用 POP 或者 IMAP 收。你唔用 SMTP 收。",
    "安全版本加 TLS，並用唔同嘅 port，好似交信嘅 465 或者 587，同埋 IMAPS 嘅 993。喺呢第一門課，個名同經典 port 緊要過每一個安全 port 號碼。題目話訊息留喺 server 畀好多設備用，答案係 IMAP，唔係 POP3。",
    "顧客一個動作會用到幾個。Browser 用 DNS，跟住用 HTTPS。郵件程式用 SMTP 寄，用 IMAP 讀。呢啲都唔會去揀 MAC address。HTTP 開口嘅時候，下面各層已經將個 frame 起好。"
  ]);

  put("m15s04", [
    "DHCP gives a host an address so the host does not have to be typed by hand. The dance has four steps, DORA: Discover, Offer, Request, Acknowledge. The client broadcasts Discover from UDP port 68. A server offers an address from UDP port 67. The client requests that offer. The server acknowledges the lease. The lease includes the address, the mask, the gateway, and usually the DNS server. When the lease is halfway to expiry, the client tries to renew it.",
    "If no server answers, a Windows host gives itself a 169.254 address. That address can talk only to other 169.254 hosts on the same link. It is not a gateway to the shop router. Seeing 169.254.8.9 means DHCP failed. It does not mean the mask was calculated wrong.",
    "DNS turns a name into an address after the host already has an address. An A record is a name to IPv4. An AAAA record is a name to IPv6. The client asks a recursive resolver, and that resolver may ask further servers. nslookup asks DNS directly. ping of a name also uses DNS, then it tests the path, so a failure mixes two questions. ping of a numeric address does not ask DNS at all.",
    "The bookshop PC should learn 192.168.50.10, mask 255.255.255.224, gateway 192.168.50.1, and a DNS address from the acknowledgement. If the numeric public address answers and the shop name does not, fix DNS. If the PC is on 169.254, fix DHCP before you touch the name."
  ], [
    "DHCP 給主機一個位址，主機就不用人手打。這支舞有四步，DORA：Discover、Offer、Request、Acknowledge。客戶端從 UDP 埠 68 廣播 Discover。伺服器從 UDP 埠 67 提供一個位址。客戶端請求那個提供。伺服器確認租約。租約包括位址、遮罩、閘道，通常還有 DNS 伺服器。租約走到一半，客戶端會嘗試續租。",
    "如果沒有伺服器回答，Windows 主機會給自己一個 169.254 位址。這個位址只能和同一條鏈路上其他 169.254 主機說話。它不是通往店舖路由器的閘道。見到 169.254.8.9，代表 DHCP 失敗。不代表遮罩算錯。",
    "DNS 在主機已經有位址之後，把名稱變成位址。A 記錄是名稱對 IPv4。AAAA 記錄是名稱對 IPv6。客戶端問一個遞迴解析器，那個解析器可能再問其他伺服器。nslookup 直接問 DNS。ping 一個名稱也會用 DNS，然後才測試路徑，所以失敗混了兩個問題。ping 一個數字位址完全不問 DNS。",
    "書店電腦應該從確認裡學到 192.168.50.10、遮罩 255.255.255.224、閘道 192.168.50.1，以及一個 DNS 位址。如果數字公共位址有回應而店名沒有，就修 DNS。如果電腦在 169.254，先修 DHCP，再碰名稱。"
  ], [
    "DHCP 畀部主機一個 address，部主機就唔使人手打。呢支舞有四步，DORA：Discover、Offer、Request、Acknowledge。Client 由 UDP port 68 廣播 Discover。Server 由 UDP port 67 提供一個 address。Client 請求嗰個 offer。Server 確認個租約。租約包括 address、mask、閘道，通常仲有 DNS server。租約行到一半，client 會嘗試續租。",
    "如果冇 server 答，Windows 主機會畀自己一個 169.254 address。呢個 address 只可以同同一條 link 上其他 169.254 主機講嘢。佢唔係去鋪頭 router 嘅閘道。見到 169.254.8.9，即係 DHCP 失敗。唔代表個 mask 算錯。",
    "DNS 喺部主機已經有 address 之後，將個名變成 address。A record 係個名對 IPv4。AAAA record 係個名對 IPv6。Client 問一個遞迴解析器，嗰個解析器可能再問其他 server。nslookup 直接問 DNS。Ping 一個名都會用 DNS，然後先至測試條路，所以失敗撈咗兩個問題。Ping 一個數字 address 完全唔問 DNS。",
    "書店電腦應該由個 acknowledgement 學到 192.168.50.10、mask 255.255.255.224、閘道 192.168.50.1，同埋一個 DNS address。如果數字公共地址有回應而店名冇，就修 DNS。如果部電腦喺 169.254，先修 DHCP，再碰個名。"
  ]);

  put("m15s05", [
    "File transfer is not one protocol. FTP uses TCP 21 for commands and, in active mode, TCP 20 for the data. The commands and the file can be read on the path unless you add protection. TFTP uses UDP 69. It is small, it has no login worthy of the name, and it is how a device might load a configuration or an image on a trusted link. Do not expose TFTP to the guest Wi-Fi.",
    "SMB, TCP 445, is the file and printer sharing Windows uses. A staff folder share is SMB. It is convenient and it is a favourite door if the share is open to everyone. Peer-to-peer sharing in a shop is often SMB with the permissions left at the default. The mitigation is a real account, a share that guests cannot see, and not leaving the port open toward the internet.",
    "Choose by the job in the question. A router copying a small file inside the lab: TFTP, UDP 69. A person logging in and listing directories: FTP, TCP 21, with TCP 20 for active data. A Windows folder: SMB, TCP 445. A web page is none of these. It is HTTP or HTTPS.",
    "All three move files. Only the port, the transport, and the amount of login tell them apart. 20 and 21 are FTP. 69 is TFTP. 445 is SMB."
  ], [
    "檔案傳輸不是一個協定。FTP 用 TCP 21 做指令，主動模式再用 TCP 20 做數據。除非你加上保護，否則指令和檔案在路徑上讀得到。TFTP 用 UDP 69。它很小，沒有配得上這個名字的登入，設備在可信的鏈路上載入設定或映像時會用它。不要把 TFTP 暴露給訪客 Wi-Fi。",
    "SMB，TCP 445，是 Windows 用來分享檔案和打印機的。員工的資料夾共用就是 SMB。它方便，如果共用對所有人開放，它也是一扇被人喜歡的門。店裡的對等分享常常是權限留在預設的 SMB。緩解方法是真正的帳戶、訪客看不見的共用，以及不要把這個埠向互聯網打開。",
    "按題目的工作來選。路由器在實驗裡複製一個小檔：TFTP，UDP 69。一個人登入並列出目錄：FTP，TCP 21，主動模式數據是 TCP 20。一個 Windows 資料夾：SMB，TCP 445。網頁不是這三個。網頁是 HTTP 或 HTTPS。",
    "三個都搬檔案。只有埠、傳輸層和登入的多少把它們分開。20 和 21 是 FTP。69 是 TFTP。445 是 SMB。"
  ], [
    "檔案傳輸唔係一個協定。FTP 用 TCP 21 做指令，主動模式再用 TCP 20 做數據。除非你加上保護，否則指令同檔案喺條路上讀得到。TFTP 用 UDP 69。佢好細，冇一個配得上呢個名嘅登入，設備喺可信嘅 link 上面載入設定或者映像會用佢。唔好將 TFTP 暴露畀訪客 Wi-Fi。",
    "SMB，TCP 445，係 Windows 用來分享檔案同打印機嘅。員工個資料夾共用就係 SMB。佢方便，如果個共用對所有人開放，佢亦都係一扇被人鍾意嘅門。鋪頭入面嘅對等分享成日係權限留喺預設嘅 SMB。緩解方法係真正嘅帳戶、訪客睇唔見嘅共用，同埋唔好將呢個 port 向互聯網打開。",
    "按題目嘅工作嚟揀。Router 喺實驗入面複製一個細檔：TFTP，UDP 69。一個人登入並列出目錄：FTP，TCP 21，主動模式數據係 TCP 20。一個 Windows 資料夾：SMB，TCP 445。網頁唔係呢三個。網頁係 HTTP 或者 HTTPS。",
    "三個都搬檔案。只有 port、傳輸層同登入幾多將佢哋分開。20 同 21 係 FTP。69 係 TFTP。445 係 SMB。"
  ]);

  put("m16s01", [
    "A threat is something that can harm the network. A vulnerability is a weakness that lets the harm through. An exploit is the act of using that weakness. An unchanged default password is a vulnerability. Someone using it is the exploit. The threat is the person or the malware looking for that password. Questions swap these three words. Keep them in that order: weakness, the danger, the use of the weakness.",
    "The goals are the CIA triad. Confidentiality means only the right people can read the data. Integrity means the data was not changed on the way. Availability means the service is there when it should be. Encryption serves confidentiality. A checksum or a signature serves integrity. A backup and a design that survives one failure serve availability. A padlock on the website is not all three by itself.",
    "Risk is the chance that a threat meets a vulnerability and costs you something. You will not remove every threat. You reduce the easy vulnerabilities: default passwords, open unused ports, missing updates, and shares that guests can see. That is the tone of this module. It is defence, not a catalogue of how to attack a shop.",
    "Say a sentence for each letter before the checkpoint. Confidentiality: hide it. Integrity: notice a change. Availability: keep it reachable. Then attach one control to each."
  ], [
    "威脅是可以傷害網絡的事物。漏洞是讓傷害通過的弱點。利用是使用那個弱點的行為。一個沒有改過的預設密碼是漏洞。有人使用它，就是利用。威脅是正在尋找那個密碼的人或惡意軟件。題目會對調這三個詞。保持這個次序：弱點、危險、對弱點的使用。",
    "目標是 CIA 三項。保密性是說只有對的人可以讀數據。完整性是說數據在路上沒有被改。可用性是說服務在該在的時候在。加密服務保密性。校驗或簽章服務完整性。備份，以及撐得過一次故障的設計，服務可用性。網站上的一把鎖本身不是三項全部。",
    "風險是威脅遇上漏洞並讓你付出代價的機會。你不會移除每一個威脅。你減少容易的漏洞：預設密碼、開着的無用埠、缺少的更新，以及訪客看得見的共用。這就是這一課題的語氣。它是防禦，不是一本怎樣攻擊店舖的目錄。",
    "小測前為每個字母說一句。保密性：藏起它。完整性：察覺改動。可用性：保持到得了。然後每一項扣上一種控制。"
  ], [
    "Threat 威脅係可以傷害個網絡嘅嘢。Vulnerability 漏洞係等傷害通過嘅弱點。Exploit 利用係使用嗰個弱點嘅行為。一個冇改過嘅預設密碼係漏洞。有人用佢，就係利用。威脅係正喺度搵嗰個密碼嘅人或者惡意軟件。題目會對調呢三個詞。保持呢個次序：弱點、危險、對弱點嘅使用。",
    "目標係 CIA 三項。Confidentiality 保密性係話只有啱嘅人可以讀數據。Integrity 完整性係話數據喺路上冇被改。Availability 可用性係話個服務喺應該喺嘅時候喺。加密服務保密性。校驗或者簽章服務完整性。備份，同埋撐得過一次故障嘅設計，服務可用性。網站上一把鎖本身唔係三項全部。",
    "Risk 風險係威脅遇上漏洞並令你付出代價嘅機會。你唔會移除每一個威脅。你減少容易嘅漏洞：預設密碼、開住嘅無用 port、缺少嘅更新，同埋訪客睇得見嘅共用。呢個就係呢個課題嘅語氣。佢係防禦，唔係一本點樣攻擊鋪頭嘅目錄。",
    "小測前為每個字母講一句。保密性：收起佢。完整性：察覺改動。可用性：保持到得到。然後每一項扣上一種控制。"
  ]);

  put("m16s02", [
    "Attacks in this lesson are names and effects, so you can recognise a symptom and choose a defence. Reconnaissance is looking: scans, guesses, and public information. Nothing is broken yet. Access attacks try to get in or change data: password guessing, spoofing an address so a packet pretends to be someone else, or malware that opens a door. Denial of service tries to exhaust the service so real customers cannot use it. A distributed denial of service does that from many computers.",
    "Malware has family names. A virus attaches to something a person opens. A worm spreads across the network by itself. A Trojan looks useful and hides another purpose. You do not need a recipe for any of them. You need the difference: a worm does not wait for a person to run a file. Ransomware makes availability the hostage. Spyware attacks confidentiality.",
    "Spoofing forges a source, IP or MAC, so a filter that trusts the source is fooled. It is an identity lie, not a flood. A flood is the denial-of-service idea. If the question says the service is up but slow or silent because it is overwhelmed, say denial of service. If it says one host is pretending, say spoofing.",
    "The point of naming them is the later control. Reconnaissance is why you do not leave management ports on the guest network. Worms are why you update. Spoofing is why you do not trust an address without a check. Floods are why availability needs more than a password."
  ], [
    "這一課的攻擊是名稱和後果，讓你認得徵狀並選擇防禦。偵察是看：掃描、猜測和公開資料。這時還沒有東西被弄壞。存取攻擊試圖進來或改數據：猜密碼、欺騙一個位址讓封包假裝是別人，或打開一扇門的惡意軟件。阻斷服務試圖耗盡服務，讓真正的顧客用不到。分散式阻斷服務是從很多電腦做這件事。",
    "惡意軟件有家族名字。病毒依附在人會打開的東西上。蠕蟲自己在網絡上擴散。木馬看起來有用，藏着另一個目的。你不需要任何一種的配方。你需要的分別是：蠕蟲不等一個人去執行檔案。勒索軟件把可用性當成人質。間諜軟件攻擊保密性。",
    "欺騙偽造來源，IP 或 MAC，讓信任來源的過濾器被騙。它是身份上的謊言，不是洪水。洪水是阻斷服務的想法。題目說服務仍然在，但因為被淹沒而變慢或沉默，答阻斷服務。題目說一部主機在假裝，答欺騙。",
    "叫出名字是為了後面的控制。偵察是為什麼你不把管理埠留在訪客網絡。蠕蟲是為什麼你要更新。欺騙是為什麼你不在沒有檢查的情況下信任一個位址。洪水是為什麼可用性需要的不止一個密碼。"
  ], [
    "呢一課嘅攻擊係名同後果，等你認得徵狀並揀防禦。Reconnaissance 偵察係睇：掃描、猜測同公開資料。呢陣仲未有嘢被整壞。Access attack 存取攻擊試圖入嚟或者改數據：估密碼、spoofing 欺騙一個 address 等個 packet 假裝係別人，或者打開一扇門嘅惡意軟件。Denial of service 阻斷服務試圖耗盡個服務，等真正嘅顧客用唔到。Distributed denial of service 係由好多部電腦做呢件事。",
    "惡意軟件有家族名。Virus 病毒依附喺人會打開嘅嘢上面。Worm 蠕蟲自己喺網絡擴散。Trojan 木馬睇落有用，收住另一個目的。你唔使任何一種嘅配方。你要嘅分別係：蠕蟲唔等人去執行個檔。Ransomware 將可用性當成人質。Spyware 攻擊保密性。",
    "Spoofing 偽造來源，IP 或者 MAC，等信任來源嘅過濾器被騙。佢係身份上嘅謊言，唔係洪水。洪水係阻斷服務嘅想法。題目話個服務仍然喺，但係因為被淹沒而變慢或者沉默，答 denial of service。題目話一部主機裝成另一部，答 spoofing。",
    "叫出個名係為咗後面嘅控制。偵察係點解你唔將管理 port 留喺訪客網絡。蠕蟲係點解你要更新。欺騙係點解你唔喺冇檢查嘅情況信任一個 address。洪水係點解可用性需要嘅唔止一個密碼。"
  ]);

  put("m16s03", [
    "Mitigation is the boring work that removes the easy win. Update the system so a known bug is no longer sitting open. Keep a backup you have restored once, because an untested backup is a hope. Use antivirus or endpoint protection where the host can run it. Put a firewall at the edge so the guest network cannot start a session into the till. Give people the least access that still lets them work.",
    "Encryption is the control for confidentiality on a path you do not own. SSH instead of Telnet. HTTPS instead of HTTP for the checkout. A password that travels in clear text is not protected by a strong safe in the shop. The safe does not cover the pavement.",
    "People are part of the design. A poster on the counter that says do not plug in a stranger’s USB drive is a control. An account that is not shared by the whole shift is a control. Training does not replace a closed port. A closed port does not replace a person who can recognise a fake login page. Use both.",
    "Match the control to the goal in the question. Backup: availability after a loss. Update: close a known vulnerability. SSH or HTTPS: confidentiality on the path. Least privilege: a stolen account can do less. None of these is a single product that finishes security."
  ], [
    "緩解是拿走容易勝利的沉悶工作。更新系統，一個已知的錯誤就不再開着。保留一個你曾經還原過一次的備份，因為沒有測試過的備份只是希望。主機能跑的地方使用防毒或端點保護。在邊緣放防火牆，訪客網絡就不能向收銀機發起會話。給人剛剛夠工作的最少權限。",
    "加密是你不擁有的路徑上的保密控制。用 SSH 不用 Telnet。結帳用 HTTPS 不用 HTTP。一個以明文旅行的密碼，不是店裡一個堅固保險箱能保護的。保險箱覆蓋不了外面的行人路。",
    "人是設計的一部分。櫃檯一張寫着不要插入陌生人 USB 的告示是一種控制。不是全更共用的帳戶是一種控制。訓練不能取代一個關掉的埠。關掉的埠不能取代一個認得假登入頁的人。兩樣一起用。",
    "把控制和題目裡的目標配上。備份：損失之後的可用性。更新：關上已知漏洞。SSH 或 HTTPS：路徑上的保密。最少權限：被偷的帳戶能做的更少。這些沒有一樣是做完安全的單一產品。"
  ], [
    "Mitigation 緩解係拿走容易贏嘅沉悶工作。更新個系統，一個已知嘅錯就唔再開住。留一個你曾經還原過一次嘅備份，因為冇測試過嘅備份只係希望。部主機跑到嘅地方用防毒或者端點保護。喺邊緣放 firewall，訪客網絡就唔可以向收銀機開一個 session。畀人剛剛夠工作嘅最少權限。",
    "加密係你唔擁有嘅路徑上嘅保密控制。用 SSH 唔用 Telnet。結帳用 HTTPS 唔用 HTTP。一個以明文旅行嘅密碼，唔係鋪頭一個堅固保險箱保護到。個保險箱覆蓋唔到外面條行人路。",
    "人係設計嘅一部分。櫃檯一張寫住唔好插陌生人 USB 嘅告示係一種控制。唔係全更共用嘅帳戶係一種控制。訓練唔可以取代一個關咗嘅 port。關咗嘅 port 唔可以取代一個認得假登入頁嘅人。兩樣一齊用。",
    "將控制同題目入面個目標配上。備份：損失之後嘅可用性。更新：關上已知漏洞。SSH 或者 HTTPS：路徑上嘅保密。最少權限：被偷嘅帳戶做得更少。呢啲冇一樣係做完安全嘅單一產品。"
  ]);

  put("m16s04", [
    "Device security in this course is a short list of commands you can already type. enable secret stores the privileged password in a stronger form than enable password. login local with a username means the VTY asks for a person, not one shared line password. transport input ssh refuses Telnet. exec-timeout 5 0 drops an idle session after 5 minutes and 0 seconds. exec-timeout 0 0 would mean never, which is the opposite of what you want on a shop router.",
    "login block-for slows repeated failures on the way in. Shutdown unused switch ports so a stranger in the shop cannot find a live socket. The management SVI should have a password path you meant to create, and the guest VLAN should not be that path. service password-encryption still only hides type 7. Do not point at it as the main protection.",
    "Port security, the feature that limits which MAC may use a switch port, belongs to the next course. Here you only need the name and the idea: an unused or public port should not accept anyone forever. You are not asked to build the full configuration in this module.",
    "A minimal router story is: secret, local user, SSH only, timeout, save. A minimal switch story is: same remote-access habits, unused ports shut, management address in the staff subnet, default gateway set for the switch itself. Then copy running-config startup-config, or the night reload undoes the lock."
  ], [
    "這一課的設備安全是一張你已經打得出的短指令表。enable secret 以比 enable password 更強的形式儲存特權密碼。加上用戶名稱的 login local，代表 VTY 問的是一個人，不是一條共用的線路密碼。transport input ssh 拒絕 Telnet。exec-timeout 5 0 在閒置 5 分 0 秒後斷開會話。exec-timeout 0 0 代表永不，這和你在店舖路由器上想要的相反。",
    "login block-for 拖慢進來時的重複失敗。關閉沒用的交換器埠，店裡的陌生人就找不到一個活的插座。管理 SVI 應該有一條你故意建立的密碼路徑，訪客 VLAN 不應該是那條路徑。service password-encryption 仍然只是藏起 type 7。不要把它說成主要保護。",
    "連接埠安全，也就是限制哪個 MAC 可以使用交換器埠的功能，屬於下一門課。這裡你只需要名字和概念：一個沒用或公開的埠不應該永遠接受任何人。這一課題不要求你建立完整設定。",
    "路由器的最小故事是：secret、本地用戶、只准 SSH、逾時、儲存。交換器的最小故事是：同樣的遠端存取習慣、關掉沒用的埠、管理位址在員工子網絡、為交換器自己設定預設閘道。然後 copy running-config startup-config，否則夜裡的重新載入會拆掉這把鎖。"
  ], [
    "呢一課嘅設備安全係一張你已經打得出嘅短指令表。enable secret 以比 enable password 更強嘅形式儲存特權密碼。加咗 username 嘅 login local，代表 VTY 問嘅係一個人，唔係一條共用嘅線路密碼。transport input ssh 拒絕 Telnet。exec-timeout 5 0 喺閒置 5 分 0 秒之後斷開個 session。exec-timeout 0 0 代表永不，呢個同你喺鋪頭 router 想要嘅相反。",
    "login block-for 拖慢入嚟嗰陣嘅重複失敗。Shutdown 冇用嘅 switch port，鋪頭入面嘅陌生人就搵唔到一個活插座。管理 SVI 應該有一條你故意起嘅密碼路徑，訪客 VLAN 唔應該係嗰條路徑。service password-encryption 仍然只係收起 type 7。唔好將佢講成主要保護。",
    "Port security，即係限制邊個 MAC 可以用一個 switch port 嘅功能，屬於下一門課。呢度你只需要個名同個概念：一個冇用或者公開嘅 port 唔應該永遠接受任何人。呢個課題唔要求你起完整設定。",
    "Router 嘅最小故事係：secret、本地 user、只准 SSH、timeout、save。Switch 嘅最小故事係：同樣嘅遠端存取習慣、關冇用嘅 port、管理 address 喺員工 subnet、為部 switch 自己設 default gateway。然後 copy running-config startup-config，如果唔係夜裡 reload 會拆咗呢把鎖。"
  ]);

  put("m17s01", [
    "A small network is the bookshop, not a whole ISP. You can point at every box. The hosts are the till, the staff PC, the guest phones, and a printer. The switch connects the wired ones and keeps the collision domains separate. The router is the default gateway and the way out to the ISP. An access point connects the guest phones to the wired LAN. It does not replace the router. A phone on Wi-Fi still needs an IP address, a mask, and a gateway.",
    "Add only what the shop needs. A firewall, which may be the same box as the router in a small design, decides which sessions may start. You do not need a separate device for every chapter title. You do need to know the role. If the question asks which device should be the default gateway, the answer is the router, not the switch and not the access point.",
    "The access point’s main job is to bridge wireless clients onto the LAN. It can be a standalone box or built into the router. Either way, 802.11 is the wireless hop and Ethernet is usually the hop that follows. Calling the access point a WAN device because there is no cable is the mistake from the first modules.",
    "Draw four boxes before you configure anything. Hosts. Switch. Router toward the ISP. Access point for guests. Put the gateway address on the router. Everything else either switches frames or asks that gateway for help."
  ], [
    "小型網絡是那間書店，不是整個互聯網供應商。你指得到每一個盒子。主機是收銀機、員工電腦、訪客手機和打印機。交換器連接有線的那些，並把碰撞域分開。路由器是預設閘道，也是出去互聯網供應商的路。接入點把訪客手機接到有線區域網。它不取代路由器。一部在 Wi-Fi 上的手機仍然需要 IP 位址、遮罩和閘道。",
    "只加店舖需要的東西。防火牆，在小型設計裡可能和路由器是同一個盒子，決定哪些會話可以開始。你不需要為每一個課題標題買一部獨立設備。你需要知道角色。題目問哪一種設備應該做預設閘道，答案是路由器，不是交換器，也不是接入點。",
    "接入點的主要工作是把無線客戶端橋接到區域網。它可以是獨立盒子，或做在路由器裡面。無論如何，802.11 是無線那一跳，後面通常是乙太網。因為看不見線就把接入點叫成廣域網設備，是最初幾個課題的那個錯誤。",
    "設定任何東西之前先畫四個盒子。主機。交換器。朝向供應商的路由器。給訪客的接入點。閘道位址放在路由器上。其他東西要麼轉發訊框，要麼向那個閘道求助。"
  ], [
    "小型網絡係嗰間書店，唔係成個 ISP。你指得到每一個盒。主機係收銀機、員工電腦、訪客手機同打印機。Switch 駁有線嗰啲，並將 collision domain 分開。Router 係 default gateway，亦都係出去 ISP 嘅路。Access point 將訪客手機接到有線 LAN。佢唔取代 router。一部喺 Wi-Fi 上嘅手機仍然要 IP address、mask 同閘道。",
    "只加鋪頭需要嘅嘢。Firewall，喺小型設計入面可能同 router 係同一個盒，決定邊啲 session 可以開始。你唔使為每一個課題標題買一部獨立設備。你要知道個角色。題目問邊種設備應該做 default gateway，答案係 router，唔係 switch，亦唔係 access point。",
    "Access point 嘅主要工作係將無線 client 橋接到 LAN。佢可以係獨立盒，或者做喺 router 入面。無論如何，802.11 係無線嗰一跳，後面通常係 Ethernet。因為睇唔見線就將 access point 叫成 WAN 設備，係最初幾個課題嗰個錯。",
    "未設定任何嘢之前先畫四個盒。主機。Switch。朝向 ISP 嘅 router。畀訪客嘅 access point。閘道 address 放喺 router。其他嘢一係轉發 frame，一係向嗰個閘道求助。"
  ]);

  put("m17s02", [
    "A small shop runs a short list of protocols, and you already know their ports. DHCP gives the PCs an address. DNS turns the supplier’s website name into an address. HTTPS carries the ordering page. The till might send mail with SMTP. Staff files, if you allow them, are SMB and should stay on the staff subnet.",
    "Management is its own application. You reach the router and the switch with SSH, TCP 22. Telnet, TCP 23, is the same kind of remote command line without encryption, so it does not belong on the shop. The console cable remains the way in when IP is broken. Do not make SSH the only story and then forget the console when the address plan is wrong.",
    "The order a new PC experiences is DHCP, then DNS, then HTTPS. If you test in that order, you know which application failed. An address of 169.254 means you never left step one. A numeric ping that works and a name that fails means you are stuck on step two. A name that resolves and a page that does not means step three, or a filter in front of it.",
    "Write the shop list on one line. Address: DHCP. Name: DNS. Page: HTTPS. Mail out: SMTP. Router CLI: SSH. Anything you cannot explain to the person on the till probably should not be open toward the guests."
  ], [
    "一間小店運行一張很短的協定表，埠你已經知道。DHCP 給電腦位址。DNS 把供應商網站的名稱變成位址。HTTPS 運訂貨頁。收銀機也許用 SMTP 寄信。員工檔案如果允許，就是 SMB，而且應該留在員工子網絡。",
    "管理是自己的一個應用。你用 SSH、TCP 22 進入路由器和交換器。Telnet、TCP 23 是同一種沒有加密的遠端命令行，所以它不屬於這間店。IP 壞了的時候，console 線仍然是進去的方法。不要把 SSH 說成唯一的故事，然後在位址計劃錯了的時候忘記 console。",
    "一部新電腦經歷的次序是 DHCP，然後 DNS，然後 HTTPS。你按這個次序測試，就知道哪一個應用失敗。位址是 169.254，代表你沒有離開第一步。數字 ping 成功而名稱失敗，代表你卡在第二步。名稱解析了、網頁卻打不開，代表第三步，或者它前面的過濾器。",
    "用一行寫下店舖清單。位址：DHCP。名稱：DNS。網頁：HTTPS。寄信：SMTP。路由器命令行：SSH。你解釋不了給收銀員聽的東西，大概不應該向訪客打開。"
  ], [
    "一間細店行一張好短嘅協定表，port 你已經知道。DHCP 畀電腦 address。DNS 將供應商網站個名變成 address。HTTPS 運訂貨頁。收銀機或者用 SMTP 寄信。員工檔案如果准，就係 SMB，而且應該留喺員工 subnet。",
    "管理係自己一個應用。你用 SSH、TCP 22 入 router 同 switch。Telnet、TCP 23 係同一種冇加密嘅遠端命令行，所以佢唔屬於呢間店。IP 壞咗嘅時候，console 線仍然係入去嘅方法。唔好將 SSH 講成唯一嘅故事，然後喺地址計劃錯咗嘅時候唔記得 console。",
    "一部新電腦經歷嘅次序係 DHCP，跟住 DNS，跟住 HTTPS。你按呢個次序測試，就知道邊個應用失敗。Address 係 169.254，代表你冇離開第一步。數字 ping 成功而個名失敗，代表你卡住第二步。個名解析到、個網頁打唔開，代表第三步，或者佢前面個 filter。",
    "用一行寫低鋪頭清單。地址：DHCP。名：DNS。網頁：HTTPS。寄信：SMTP。Router 命令行：SSH。你解釋唔到畀收銀員聽嘅嘢，大概唔應該向訪客打開。"
  ]);

  put("m17s03", [
    "A small design grows when you did not paint yourself into a corner. Use a pattern you can repeat: each LAN is a subnet, the router takes the first usable address, and you wrote the map down. Hierarchical design gives the pattern names. The access layer is where hosts plug in. The distribution layer gathers the access switches and applies policy. The core moves traffic quickly between distribution blocks. A bookshop may be only access plus one router. The names still tell you where a second shop would attach.",
    "Redundancy means a spare path so one failure does not end the day. Fault tolerance is the result, the network surviving that failure. Two links between switches, or a second router toward the ISP, are redundancy. One of them sitting unplugged in a drawer is a spare you have not installed. The exam word for the extra link is redundancy.",
    "Growth also means addresses left unused on purpose and a guest network that can double without renumbering the tills. VLSM and the structured plan from Module 11 are this section in practice. A flat /24 with every address full is the design you will have to break later.",
    "If the question asks what lets a small design grow, say hierarchy, documentation, and room in the address plan. If it asks where users connect, say the access layer. If it asks what keeps the network up after one link fails, say redundancy."
  ], [
    "小型設計能夠成長，是因為你沒有把自己逼進角落。用一個可以重複的模式：每個區域網是一個子網絡，路由器取第一個可用位址，而且你把地圖寫下來。分層設計給這個模式一些名字。存取層是主機插入的地方。分佈層集合存取交換器並執行政策。核心層在分佈區塊之間快速搬運流量。一間書店可能只有存取層加一部路由器。這些名字仍然告訴你第二間店會接在哪裡。",
    "冗餘是一條備用路徑，一次故障就不會結束這一天。容錯是結果，網絡在那次故障之後仍然存活。交換器之間的兩條線，或朝向供應商的第二部路由器，是冗餘。其中一條放在抽屜裡沒有插上，只是你還沒有安裝的備件。考試裡那條額外線路的詞是冗餘。",
    "成長也是故意留下沒用的位址，以及訪客網絡可以加倍而不用為收銀機重新編號。課題 11 的 VLSM 和有結構的計劃，就是這一節的實踐。一個塞滿的平坦 /24，是你稍後不得不拆開的設計。",
    "題目問什麼讓小型設計能夠成長，答分層、文件，以及位址計劃裡的空位。題目問用戶接在哪裡，答存取層。題目問一條線故障後什麼讓網絡繼續，答冗餘。"
  ], [
    "小型設計能夠成長，係因為你冇將自己逼入角落。用一個可以重複嘅模式：每個 LAN 係一個 subnet，router 取第一個可用 address，而且你將張地圖寫低。分層設計畀呢個模式一啲名。Access layer 存取層係主機插入嘅地方。Distribution layer 分佈層集合 access switch 並執行政策。Core 核心層喺分佈區塊之間快手搬流量。一間書店可能只有存取層加一部 router。呢啲名仍然話你知第二間店會接喺邊。",
    "Redundancy 冗餘係一條備用路徑，一次故障就唔會結束呢一日。Fault tolerance 容錯係結果，個網絡喺嗰次故障之後仍然存活。Switch 之間兩條線，或者朝向 ISP 嘅第二部 router，係冗餘。其中一條放喺櫃桶冇插上，只係你仲未裝嘅備件。考試入面嗰條額外線嘅詞係 redundancy。",
    "成長亦都係故意留低冇用嘅 address，以及訪客網絡可以加倍而不用為收銀機重新編號。課題 11 嘅 VLSM 同有結構嘅計劃，就係呢一節嘅實踐。一個塞滿嘅平坦 /24，係你遲啲迫住要拆開嘅設計。",
    "題目問咩令小型設計能夠成長，答分層、文件，同埋地址計劃入面嘅空位。題目問用戶接喺邊，答 access layer。題目問一條線故障之後咩令網絡繼續，答 redundancy。"
  ]);

  put("m17s04", [
    "Verification is a measurement, not a feeling. ping tells you whether an address answered and how long the round trip took. Zero percent loss and a steady 15 milliseconds supports a working path to that address. It does not prove every application works. A web filter can still block HTTP while ping succeeds. A star or request timed out means no reply arrived before the wait ended. It does not name the broken cable.",
    "traceroute or tracert lists the hops that answered. If replies stop after hop 3, you have learned that hop 3 was the last to speak or the last that was allowed to speak. A firewall often stays quiet on purpose. The careful sentence is: replies ceased after hop 3. The careless sentence is: hop 4 is down. Use the careful one.",
    "Look at more than one tool. ipconfig /all on the PC shows the address, mask, gateway, and DNS. show ip interface brief on the router shows up/up or administratively down. A ping from the router to the PC tests the return path from the other side. Two successes in opposite directions are stronger than one.",
    "Bring numbers. From the staff PC, 192.168.50.1 should answer, then 192.168.50.40 on the guest LAN, then a numeric address outside. Record loss and the time. A path that sometimes takes 15 milliseconds and sometimes takes 2 seconds is a delay problem, not a success just because one reply arrived."
  ], [
    "驗證是量度，不是感覺。ping 告訴你一個位址有沒有回答，以及往返用了多久。百分之零遺失、穩定 15 毫秒，支持到那個位址的路徑是通的。它不證明每一個應用都正常。ping 成功時，網頁過濾器仍然可以擋住 HTTP。星號或 request timed out 代表等候結束前回覆沒有到。它沒有指出是哪條線斷了。",
    "traceroute 或 tracert 列出有回答的跳。如果回覆在第 3 跳之後停止，你學到的是第 3 跳是最後一個開口的，或最後一個被允許開口的。防火牆常常故意保持沉默。謹慎的句子是：回覆在第 3 跳之後停止。不謹慎的句子是：第 4 跳壞了。用謹慎那句。",
    "不要只看一個工具。電腦上的 ipconfig /all 顯示位址、遮罩、閘道和 DNS。路由器上的 show ip interface brief 顯示 up/up 或 administratively down。由路由器 ping 電腦，是從另一邊測試回去的路徑。兩個方向都成功，比一次成功更有力。",
    "帶數字。由員工電腦，192.168.50.1 應該回答，然後是訪客區域網的 192.168.50.40，然後是外面的一個數字位址。記下遺失和時間。一條路徑有時 15 毫秒、有時 2 秒，是延遲問題，不是因為有一個回覆就算成功。"
  ], [
    "驗證係量度，唔係感覺。ping 話你知一個 address 有冇答，以及來回用咗幾耐。零百分比遺失、穩定 15 毫秒，支持去到嗰個 address 嘅路係通嘅。佢唔證明每一個 app 都正常。ping 成功嗰陣，網頁 filter 仍然可以擋住 HTTP。星星或者 request timed out 代表等到完個 reply 都冇到。佢冇指出係邊條線斷。",
    "traceroute 或者 tracert 列出有答嘅 hop。如果回應喺第 3 跳之後停，你學到嘅係第 3 跳係最後一個開口，或者最後一個被准開口。Firewall 成日故意保持沉默。謹慎嘅句子係：回應喺第 3 跳之後停。唔謹慎嘅句子係：第 4 跳壞咗。用謹慎嗰句。",
    "唔好只睇一個工具。電腦上 ipconfig /all 顯示 address、mask、閘道同 DNS。Router 上 show ip interface brief 顯示 up/up 或者 administratively down。由 router ping 電腦，係由另一邊測試返去嘅路。兩個方向都成功，比一次成功更有力。",
    "帶數字。由員工電腦，192.168.50.1 應該答，跟住係訪客 LAN 嘅 192.168.50.40，跟住係外面一個數字 address。寫低遺失同時間。一條路有時 15 毫秒、有時 2 秒，係延遲問題，唔係因為有一個回覆就算成功。"
  ]);

  put("m17s05", [
    "The commands are how you ask the device what it believes. On the router, show ip interface brief is the first look: address, and whether the line and the protocol are up. show ip route is the table, with C, L, and S. show running-config is what is in RAM now. show startup-config is what will return after reload. If those two differ, someone forgot to save, or someone changed the live router and has not committed it.",
    "On the PC, ipconfig /all shows DHCP state, address, mask, gateway, and DNS. arp -a shows the MAC addresses the PC has resolved. ping tests an address. tracert lists hops. nslookup asks DNS without mixing in a long connectivity test. Use the Windows names on a Windows PC and the IOS names on the router. ping is one of the few that exists, with small differences, on both.",
    "A useful pair is show ip interface brief beside ipconfig /all. The router interface 192.168.50.1/27 and the PC 192.168.50.10 with mask 255.255.255.224 and gateway 192.168.50.1 is a match. A PC gateway of 192.168.50.33 while the address is .10 is not a match. You can see that before you send a single ping.",
    "Learn the question each command answers. Is the interface up? show ip interface brief. Where will this packet go? show ip route. What did the PC actually get? ipconfig /all. Which MAC did ARP learn? arp -a. Who answered along the path? tracert."
  ], [
    "指令是你問設備它相信什麼的方法。在路由器上，show ip interface brief 是第一眼：位址，以及線路和協定是否 up。show ip route 是那張表，有 C、L 和 S。show running-config 是現在 RAM 裡的東西。show startup-config 是重新載入後會回來的東西。如果兩者不同，就是有人忘記儲存，或有人改了正在運行的路由器卻還沒有提交。",
    "在電腦上，ipconfig /all 顯示 DHCP 狀態、位址、遮罩、閘道和 DNS。arp -a 顯示電腦解析到的 MAC 位址。ping 測試一個位址。tracert 列出跳。nslookup 問 DNS，而不混入一段很長的連通測試。Windows 電腦用 Windows 的名字，路由器用 IOS 的名字。ping 是少數兩邊都有、只有小分別的指令。",
    "有用的一對是 show ip interface brief 放在 ipconfig /all 旁邊。路由器介面 192.168.50.1/27，電腦 192.168.50.10、遮罩 255.255.255.224、閘道 192.168.50.1，這是匹配。電腦位址是 .10、閘道卻是 192.168.50.33，這不是匹配。你在送出第一個 ping 之前就看得見。",
    "記住每條指令回答的問題。介面是否 up？show ip interface brief。這個封包會去哪？show ip route。電腦實際得到什麼？ipconfig /all。ARP 學到哪個 MAC？arp -a。沿路誰有回答？tracert。"
  ], [
    "指令係你問部機佢相信咩嘅方法。喺 router，show ip interface brief 係第一眼：address，以及條線同 protocol 係咪 up。show ip route 係嗰張表，有 C、L 同 S。show running-config 係而家 RAM 入面嘅嘢。show startup-config 係 reload 之後會返嚟嘅嘢。如果兩者唔同，就係有人唔記得 save，或者有人改咗行緊嘅 router 但係未提交。",
    "喺電腦，ipconfig /all 顯示 DHCP 狀態、address、mask、閘道同 DNS。arp -a 顯示部電腦解析到嘅 MAC address。ping 測試一個 address。tracert 列出 hop。nslookup 問 DNS，而唔撈一段好長嘅連通測試。Windows 電腦用 Windows 嘅名，router 用 IOS 嘅名。ping 係少數兩邊都有、只有少少分別嘅指令。",
    "有用嘅一對係 show ip interface brief 放喺 ipconfig /all 隔離。Router 介面 192.168.50.1/27，電腦 192.168.50.10、mask 255.255.255.224、閘道 192.168.50.1，呢個係匹配。電腦 address 係 .10、閘道卻係 192.168.50.33，呢個唔係匹配。你未送第一個 ping 之前就睇得見。",
    "記住每條指令答嘅問題。介面係咪 up？show ip interface brief。呢個 packet 會去邊？show ip route。部電腦實際得到咩？ipconfig /all。ARP 學到邊個 MAC？arp -a。沿路邊個有答？tracert。"
  ]);

  put("m17s06", [
    "A method is where you start, not a promise that the first test is the fault. Bottom-up starts at the physical layer. No link light and every application failing is a bottom-up day. You check the cable, the port, the light, then the address. Top-down starts at the application. Only email fails and the web works, so you start with SMTP, the mail server, and the account, not with a new crimp on the cable.",
    "Divide and conquer starts in the middle, usually with ping, which is the network layer. If ping to the gateway works, you move upward toward DNS and the application. If ping fails, you move downward toward the mask, the cable, and the interface. You do not walk all seven layers when the middle answers the direction.",
    "Pick the method from the symptom before you pick a command. One application: top-down. No lights: bottom-up. Some connectivity, unclear layer: divide and conquer. Changing methods halfway is fine when the result tells you to. Starting with a random command is how an hour disappears.",
    "The bookshop version is short. Guest Wi-Fi dead and the staff cable PC fine: start at the access point and the guest VLAN, not at the ISP. Nobody in the shop can leave the LAN: start at the router interfaces and the default route. One PC cannot open a name but can ping 8.8.8.8: start at DNS."
  ], [
    "方法是你從哪裡開始，不是承諾第一個測試就是故障。由下而上從實體層開始。沒有連線燈、每個應用都失敗，就是由下而上的一天。你查線、查埠、查燈，然後才查位址。由上而下從應用開始。只有電郵失敗、網頁正常，你就從 SMTP、郵件伺服器和帳戶開始，而不是從重新壓一條線開始。",
    "分而治之從中間開始，通常是 ping，也就是網絡層。到閘道的 ping 成功，你就向上走向 DNS 和應用。ping 失敗，你就向下走向遮罩、線和介面。中間已經告訴你方向時，你不用走完七層。",
    "先按徵狀選方法，再選指令。一個應用：由上而下。沒有燈：由下而上。有一些連通、層不清楚：分而治之。結果叫你改方法時，中途改變是可以的。由一條隨機指令開始，是一個小時消失的方式。",
    "書店版本很短。訪客 Wi-Fi 全死、員工有線電腦正常：由接入點和訪客 VLAN 開始，不是由供應商開始。店裡沒有人離得開區域網：由路由器介面和預設路由開始。一部電腦打不開名稱但 ping 得到 8.8.8.8：由 DNS 開始。"
  ], [
    "方法係你由邊度開始，唔係承諾第一個測試就係故障。Bottom-up 由下而上由實體層開始。冇連線燈、每個 app 都失敗，就係由下而上嘅一日。你查線、查 port、查燈，然後先至查 address。Top-down 由上而下由應用開始。淨係電郵失敗、網頁正常，你就由 SMTP、郵件 server 同帳戶開始，而唔係由重新壓一條線開始。",
    "Divide and conquer 分而治之由中間開始，通常係 ping，即係網絡層。去閘道嘅 ping 成功，你就向上走向 DNS 同個 app。ping 失敗，你就向下走向 mask、條線同個介面。中間已經話你知方向，你唔使行完七層。",
    "先按徵狀揀方法，再揀指令。一個 app：由上而下。冇燈：由下而上。有啲連通、層唔清楚：分而治之。結果叫你改方法，中途改係可以嘅。由一條隨機指令開始，係一個鐘消失嘅方式。",
    "書店版本好短。訪客 Wi-Fi 全死、員工有線電腦正常：由 access point 同訪客 VLAN 開始，唔係由 ISP 開始。鋪頭冇人離得開個 LAN：由 router 介面同預設路由開始。一部電腦打唔開個名但係 ping 到 8.8.8.8：由 DNS 開始。"
  ]);

  put("m17s07", [
    "Four stories cover most of a small shop. The first is DHCP. The PC shows 169.254.8.9 and cannot reach the gateway. It never received an offer. Check that the server is on, that the VLAN reaches it, and that the scope matches 192.168.50.0/27 for staff. Do not invent a static public address to hide the symptom.",
    "The second is a wrong gateway. Two staff PCs, 192.168.1.10/24 and 192.168.1.11/24, can ping each other, and both are told the gateway is 10.0.0.1. Local ARP works. The gateway is not in their subnet, so neither can leave. In the bookshop the same bug is a guest PC 192.168.50.40/28 using gateway 192.168.50.1. .1 is not inside 192.168.50.32/28. The guest gateway is .33.",
    "The third is DNS. ping 8.8.8.8 works. The browser cannot open a name. ipconfig /all shows the DNS server, and nslookup asks it. A DNS server of 0.0.0.0, or a server that is not reachable, matches this story. The cable is not the first suspect.",
    "The fourth is duplex. The link light is on, the IP plan is right, and the transfer is full of errors and pauses. Check speed and duplex on both ends. Auto-MDIX will not repair a mismatch. After you name the story, you pick the command. Address story: ipconfig. Gateway story: compare the mask and the gateway. Name story: nslookup. Slow story: interface error counters."
  ], [
    "四個故事覆蓋小店的大部分故障。第一個是 DHCP。電腦顯示 169.254.8.9，到不了閘道。它從未收到提供。檢查伺服器是否開着、VLAN 是否到得了它，以及範圍是否符合員工的 192.168.50.0/27。不要發明一個靜態公共位址來掩蓋徵狀。",
    "第二個是錯誤的閘道。兩部員工電腦 192.168.1.10/24 和 192.168.1.11/24 可以互 ping，兩者的閘道都是 10.0.0.1。本地 ARP 是通的。閘道不在它們的子網絡，所以兩者都離不開。在書店，同一個錯誤是訪客電腦 192.168.50.40/28 使用閘道 192.168.50.1。.1 不在 192.168.50.32/28 裡面。訪客閘道是 .33。",
    "第三個是 DNS。ping 8.8.8.8 成功。瀏覽器打不開名稱。ipconfig /all 顯示 DNS 伺服器，nslookup 去問它。DNS 伺服器是 0.0.0.0，或那部伺服器到不了，就符合這個故事。線不是第一個嫌疑。",
    "第四個是雙工。連線燈亮着，位址計劃是對的，傳輸卻滿是錯誤和停頓。檢查兩邊的速度和雙工。Auto-MDIX 修不了不匹配。你叫出故事之後才選指令。位址故事：ipconfig。閘道故事：比較遮罩和閘道。名稱故事：nslookup。緩慢故事：介面的錯誤計數。"
  ], [
    "四個故事覆蓋細店大部分故障。第一個係 DHCP。部電腦顯示 169.254.8.9，去唔到閘道。佢從未收到 offer。檢查 server 係咪開、VLAN 係咪到得到佢，以及個範圍係咪符合員工嘅 192.168.50.0/27。唔好發明一個靜態公共 address 嚟遮個徵狀。",
    "第二個係錯閘道。兩部員工電腦 192.168.1.10/24 同 192.168.1.11/24 可以互 ping，兩個閘道都係 10.0.0.1。本地 ARP 係通嘅。個閘道唔喺佢哋 subnet，所以兩個都離唔開。喺書店，同一個錯係訪客電腦 192.168.50.40/28 用閘道 192.168.50.1。.1 唔喺 192.168.50.32/28 入面。訪客閘道係 .33。",
    "第三個係 DNS。ping 8.8.8.8 成功。個 browser 打唔開個名。ipconfig /all 顯示 DNS server，nslookup 去問佢。DNS server 係 0.0.0.0，或者嗰部 server 去唔到，就符合呢個故事。條線唔係第一個嫌疑。",
    "第四個係雙工。連線燈着，地址計劃係啱，傳輸卻滿係錯誤同停頓。檢查兩邊嘅速度同雙工。Auto-MDIX 修唔到唔夾。你叫出個故事之後先揀指令。地址故事：ipconfig。閘道故事：比較 mask 同閘道。名故事：nslookup。慢故事：介面嘅錯誤計數。"
  ]);

  put("m17s08", [
    "The bookshop is the whole course in one room. You start from 192.168.50.0/24 and you do not give everyone that mask. Staff needs 30 hosts, so they get 192.168.50.0/27, mask 255.255.255.224, gateway 192.168.50.1, broadcast 192.168.50.31. Guests need 14 hosts, so they get the next block, 192.168.50.32/28, mask 255.255.255.240, gateway 192.168.50.33, broadcast 192.168.50.47. Largest group first. That is VLSM, and the blocks do not overlap.",
    "The router owns .1 on the staff interface and .33 on the guest interface, and both interfaces are no shutdown. A staff PC such as 192.168.50.10 uses mask 255.255.255.224 and gateway .1. A guest PC such as 192.168.50.40 uses mask 255.255.255.240 and gateway .33. The switch SVI is 192.168.50.2/27, in the staff block, with ip default-gateway 192.168.50.1 so the switch itself can be managed. That gateway command does not configure the PCs.",
    "Prove it in order, after you save. show ip interface brief shows both router interfaces up/up with those addresses. Each PC’s ipconfig shows address, mask, and the gateway inside its own subnet. Each PC pings its own gateway. A staff PC pings 192.168.50.40. A staff PC pings the switch at 192.168.50.2. From outside the staff LAN you reach the switch only if the switch gateway is .1. SSH to the router works. Telnet does not, because transport input ssh.",
    "When a proof fails, use the stories you already have. Staff can ping each other but not .1: router interface, cable, or a wrong mask. Staff can ping .1 but not .40: the guest interface, the guest mask, or the guest PC’s gateway still set to .1. Names fail and numbers work: DNS. 169.254: DHCP. Then copy running-config startup-config so tomorrow’s reload still matches the map on the counter."
  ], [
    "書店是整個課程放在一間房裡。你由 192.168.50.0/24 開始，不會把這個遮罩派給每一個人。員工需要 30 部主機，所以他們得到 192.168.50.0/27，遮罩 255.255.255.224，閘道 192.168.50.1，廣播 192.168.50.31。訪客需要 14 部主機，所以他們得到下一塊 192.168.50.32/28，遮罩 255.255.255.240，閘道 192.168.50.33，廣播 192.168.50.47。先處理較大的一組。這就是 VLSM，而且兩塊不重疊。",
    "路由器在員工介面擁有 .1，在訪客介面擁有 .33，兩個介面都 no shutdown。員工電腦例如 192.168.50.10，遮罩是 255.255.255.224，閘道是 .1。訪客電腦例如 192.168.50.40，遮罩是 255.255.255.240，閘道是 .33。交換器 SVI 是員工塊裡的 192.168.50.2/27，並有 ip default-gateway 192.168.50.1，交換器自己才可以被管理。這條閘道指令不會設定電腦。",
    "儲存之後按次序證明。show ip interface brief 顯示兩個路由器介面都是 up/up，而且位址正確。每部電腦的 ipconfig 顯示位址、遮罩，以及在它自己子網絡裡的閘道。每部電腦 ping 自己的閘道。員工電腦 ping 192.168.50.40。員工電腦 ping 交換器 192.168.50.2。你從員工區域網以外聯絡交換器，只有交換器的閘道是 .1 才做得到。SSH 到路由器成功。Telnet 不成功，因為 transport input ssh。",
    "證明失敗時，用你已經有的故事。員工可以互 ping 但 ping 不到 .1：路由器介面、線，或錯誤的遮罩。員工 ping 得到 .1 但 ping 不到 .40：訪客介面、訪客遮罩，或訪客電腦的閘道仍然設成 .1。名稱失敗、數字成功：DNS。169.254：DHCP。然後 copy running-config startup-config，明天的重新載入才仍然符合櫃檯上的地圖。"
  ], [
    "書店就係成個課程放喺一間房。你由 192.168.50.0/24 開始，唔會將呢個 mask 派畀每一個人。員工要 30 部主機，所以佢哋得到 192.168.50.0/27，mask 255.255.255.224，閘道 192.168.50.1，broadcast 192.168.50.31。訪客要 14 部主機，所以佢哋得到下一橛 192.168.50.32/28，mask 255.255.255.240，閘道 192.168.50.33，broadcast 192.168.50.47。先處理大嘅一組。呢個就係 VLSM，而且兩橛唔重疊。",
    "Router 喺員工介面擁有 .1，喺訪客介面擁有 .33，兩個介面都 no shutdown。員工電腦好似 192.168.50.10，mask 係 255.255.255.224，閘道係 .1。訪客電腦好似 192.168.50.40，mask 係 255.255.255.240，閘道係 .33。Switch SVI 係員工橛入面嘅 192.168.50.2/27，並有 ip default-gateway 192.168.50.1，部 switch 自己先至可以被管理。呢條閘道指令唔會設定啲電腦。",
    "Save 之後按次序證明。show ip interface brief 顯示兩個 router 介面都係 up/up，而且 address 啱。每部電腦嘅 ipconfig 顯示 address、mask，同埋喺佢自己 subnet 入面嘅閘道。每部電腦 ping 自己個閘道。員工電腦 ping 192.168.50.40。員工電腦 ping 部 switch 192.168.50.2。你由員工 LAN 外面聯絡部 switch，只有部 switch 個閘道係 .1 先至做得到。SSH 去 router 成功。Telnet 唔成功，因為 transport input ssh。",
    "證明失敗，就用你已經有嘅故事。員工可以互 ping 但係 ping 唔到 .1：router 介面、條線，或者錯 mask。員工 ping 到 .1 但係 ping 唔到 .40：訪客介面、訪客 mask，或者訪客電腦個閘道仍然設成 .1。個名失敗、數字成功：DNS。169.254：DHCP。然後 copy running-config startup-config，聽日 reload 先至仍然符合櫃檯上面張地圖。"
  ]);
})();

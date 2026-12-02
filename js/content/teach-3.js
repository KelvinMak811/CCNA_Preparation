(function () {
  const T = window.CCNA_TEACH = window.CCNA_TEACH || {};
  const step = (en, zh, bodyEn, bodyZh) => ({ title: { en, zh }, body: { en: bodyEn, zh: bodyZh } });

  T.m10s01 = [
    step("Same habits as the switch", "和交換器相同的習慣",
      "A router starts at the console. hostname, enable secret, a banner that does not contain the password, and service password-encryption are the same ideas as on the switch. The router also needs a domain name and an RSA key before SSH can start, then a local username, login local, and transport input ssh on the VTY lines.",
      "路由器從 Console 開始。hostname、enable secret、不含密碼的橫幅，以及 service password-encryption，和交換器是同一套想法。路由器在 SSH 開始之前還需要網域名稱和 RSA 金鑰，然後是本地用戶、VTY 上的 login local 和 transport input ssh。"),
    step("Why the key needs a name", "金鑰為什麼需要名稱",
      "crypto key generate rsa uses the hostname and ip domain-name to name the key. If either is missing, SSH has nothing to offer the client. Telnet would work without a key, and that is exactly why it is the wrong choice: the password crosses the shop network in clear text.",
      "crypto key generate rsa 用 hostname 和 ip domain-name 為金鑰命名。任何一個缺少，SSH 就沒有東西可以提供給客戶端。Telnet 不用金鑰也能工作，這正是它不對的原因：密碼會以明文穿過店舖網絡。")
  ];

  T.m10s02 = [
    step("An interface is born shutdown", "介面出生時是關閉的",
      "Router LAN interfaces are administratively down until you say no shutdown. An address alone does not open them. Description text is for humans. The address and mask place the interface in a subnet. For the bookshop, GigabitEthernet0/0/0 is 192.168.50.1 with mask 255.255.255.224, and GigabitEthernet0/0/1 is 192.168.50.33 with mask 255.255.255.240.",
      "路由器的區域網介面在你輸入 no shutdown 之前是 administratively down。只有位址不會把它們打開。描述文字是給人看的。位址和遮罩把介面放進一個子網絡。書店的 GigabitEthernet0/0/0 是 192.168.50.1，遮罩 255.255.255.224；GigabitEthernet0/0/1 是 192.168.50.33，遮罩 255.255.255.240。"),
    step("Then read the table", "然後讀那張表",
      "show ip interface brief should show both interfaces as up/up with those addresses. administratively down means no shutdown is still missing. A connected route appears in show ip route only after the interface is up.",
      "show ip interface brief 應顯示兩個介面都是 up/up，並且有這些位址。administratively down 代表仍然缺少 no shutdown。介面起來之後，show ip route 才會出現直連路由。")
  ];

  T.m10s03 = [
    step("Three different gateways", "三種不同的閘道",
      "A PC's default gateway is the router address on the PC's own subnet. The staff PC uses 192.168.50.1. The guest PC uses 192.168.50.33. A Layer 2 switch uses ip default-gateway only for its own management traffic. It does not hand that address to the PCs.",
      "電腦的預設閘道是電腦自己子網絡上的路由器位址。員工電腦用 192.168.50.1。訪客電腦用 192.168.50.33。第二層交換器的 ip default-gateway 只用於自己的管理流量。它不會把這個位址交給電腦。"),
    step("The router's way out", "路由器向外的路",
      "The router itself needs a default route toward the ISP when the destination is not one of its connected LANs: ip route 0.0.0.0 0.0.0.0 followed by the ISP next hop. Without it, the router can deliver staff to guest and still drop every packet for the public internet.",
      "當目的地不是路由器自己的直連區域網時，路由器本身需要一條指向供應商的預設路由：ip route 0.0.0.0 0.0.0.0，後面跟著供應商的下一跳。沒有它，路由器可以把員工送到訪客，卻會丟棄每一個前往公共互聯網的封包。")
  ];

  T.m11s01 = [
    step("Network bits and host bits", "網絡位和主機位",
      "An IPv4 address is 32 bits. The prefix, such as /24, says how many bits from the left identify the network. The rest identify the host. A mask of 255.255.255.0 is the same fact written as four bytes. The host AND the address with the mask to find its network.",
      "一個 IPv4 位址有 32 位元。前綴，例如 /24，說明從左邊起有多少位元識別網絡。其餘識別主機。遮罩 255.255.255.0 是同一件事實，寫成四個位元組。主機把位址和遮罩做 AND，就找到自己的網絡。"),
    step("Why the mask matters", "遮罩為什麼重要",
      "192.168.10.10/24 and 192.168.10.20/24 are in the same network. 192.168.10.10/25 and 192.168.10.200/25 are not, because /25 splits the last octet in half. The address alone never tells you the network. You always need the prefix or the mask.",
      "192.168.10.10/24 和 192.168.10.20/24 在同一個網絡。192.168.10.10/25 和 192.168.10.200/25 不是，因為 /25 把最後一個八位元組切成兩半。只有位址永遠說不出網絡。你永遠需要前綴或遮罩。")
  ];

  T.m11s02 = [
    step("One, everyone, or a group", "一個、所有人，或一組",
      "Unicast is one interface. Broadcast is every interface on the local subnet. The limited broadcast is 255.255.255.255. The directed broadcast is the last address of a subnet, such as 192.168.10.255 on a /24. Multicast is a group that chose to listen, in the 224.0.0.0/4 range.",
      "單播是一個介面。廣播是本地子網絡上的每一個介面。有限廣播是 255.255.255.255。定向廣播是子網絡的最後一個位址，例如 /24 上的 192.168.10.255。多播是選擇了聆聽的一組，範圍是 224.0.0.0/4。"),
    step("Routers stop the noise", "路由器停下這些噪音",
      "A switch floods a broadcast. A router does not forward it onto another network. That is why a router is the boundary of a broadcast domain, and why a huge flat LAN becomes noisy. Multicast is more selective than broadcast, but this course only needs you to recognize the range.",
      "交換器會泛洪廣播。路由器不會把它轉發到另一個網絡。所以路由器是廣播域的邊界，一個巨大的扁平區域網會變得很吵。多播比廣播更有選擇，但這門課只需要你認得那個範圍。")
  ];

  T.m11s03 = [
    step("Private, loopback, and the address you get by accident", "私有、迴環，以及意外得到的位址",
      "Private addresses can be used inside a network and are not routed on the public internet: 10.0.0.0/8, 172.16.0.0 through 172.31.255.255, and 192.168.0.0/16. 172.32.5.10 is public because 172.32 is outside that range. 127.0.0.0/8 is loopback. 169.254.0.0/16 appears when DHCP fails. That automatic address is APIPA.",
      "私有位址可以在網絡內部使用，不會在公共互聯網上被路由：10.0.0.0/8、172.16.0.0 至 172.31.255.255，以及 192.168.0.0/16。172.32.5.10 是公共位址，因為 172.32 在那個範圍之外。127.0.0.0/8 是迴環。DHCP 失敗時會出現 169.254.0.0/16。這個自動位址叫 APIPA。"),
    step("Reserve the ends", "兩端要保留",
      "In the classic method, the first address of a subnet is the network and the last is the broadcast. Neither is given to a host. A /24 therefore has 254 usable hosts, not 256. TEST-NET and documentation ranges exist so examples in books do not collide with real networks.",
      "在傳統計法裡，子網絡的第一個位址是網絡，最後一個是廣播。兩者都不給主機。所以一個 /24 有 254 個可用主機，不是 256。文件和測試用的範圍存在，是為了讓書裡的例子不會撞上真實網絡。")
  ];

  T.m11s04 = [
    step("Why cut a network", "為什麼要把網絡切開",
      "One big subnet means one big broadcast domain, one security zone, and one failure domain. Cutting it lets staff and guests use different policies, and it keeps a chatty device from flooding everyone. Each new subnet needs its own router interface or gateway.",
      "一個大子網絡意味著一個大廣播域、一個安全區域和一個故障域。切開之後，員工和訪客可以使用不同的政策，一個吵鬧的設備也不會淹沒所有人。每一個新的子網絡都需要自己的路由器介面或閘道。"),
    step("The cost", "代價",
      "Every subnet spends two addresses on the network and the broadcast, and it spends one usable address on the gateway. Smaller subnets waste a larger fraction. That is acceptable when the groups must be separated. It is wasteful when you split without a reason.",
      "每一個子網絡都要把兩個位址花在網絡和廣播上，還要把一個可用位址花在閘道上。子網絡越小，浪費的比例越大。當組別必須分開時，這是可以接受的。沒有理由就切開，就是浪費。")
  ];

  T.m11s05 = [
    step("The block method", "區塊方法",
      "Find the interesting octet, the one that is neither 255 nor 0. Block size is 256 minus the mask value in that octet. For /26 the mask is 255.255.255.192, so the block is 64. Networks start at 0, 64, 128, and 192. The broadcast is the next start minus 1.",
      "找出關鍵的八位元組，也就是既不是 255 也不是 0 的那個。區塊大小是 256 減去該八位元組的遮罩值。/26 的遮罩是 255.255.255.192，所以區塊是 64。網絡從 0、64、128 和 192 開始。廣播是下一個起點減 1。"),
    step("Place 192.168.10.77", "安放 192.168.10.77",
      "77 sits in the block that starts at 64 and ends before 128. The network is 192.168.10.64. The first usable host is .65. The last is .126. The broadcast is .127. There are 62 usable hosts because 2^6 − 2 = 62. The same steps work for any prefix.",
      "77 落在由 64 開始、128 之前結束的區塊。網絡是 192.168.10.64。第一個可用主機是 .65。最後一個是 .126。廣播是 .127。可用主機有 62 個，因為 2^6 − 2 = 62。任何前綴都用同樣的步驟。"),
    step("Memorize the last octet", "記住最後一個八位元組",
      "/25 is 128, /26 is 192, /27 is 224, /28 is 240, /29 is 248, and /30 is 252. Usable hosts are 126, 62, 30, 14, 6, and 2. A /28 around 172.16.20.100 starts at .96 and broadcasts at .111 because the block is 16.",
      "/25 是 128，/26 是 192，/27 是 224，/28 是 240，/29 是 248，/30 是 252。可用主機是 126、62、30、14、6 和 2。172.16.20.100 附近的 /28 從 .96 開始，廣播在 .111，因為區塊是 16。")
  ];

  T.m11s06 = [
    step("The interesting octet moves left", "關鍵八位元組向左移",
      "A /16 mask is 255.255.0.0, so the third octet is interesting when you subnet it. Borrowing 4 bits makes a /20, mask 255.255.240.0, block 16 in the third octet. 172.16.5.10/20 is in 172.16.0.0, and the broadcast is 172.16.15.255. 172.16.16.1 is the next network, not a host in this one.",
      "/16 的遮罩是 255.255.0.0，所以再劃分時，第三個八位元組是關鍵。借 4 位變成 /20，遮罩 255.255.240.0，第三個八位元組的區塊是 16。172.16.5.10/20 在 172.16.0.0，廣播是 172.16.15.255。172.16.16.1 是下一個網絡，不是這個網絡裡的主機。"),
    step("/8 is the same slide", "/8 是同樣的推移",
      "A /8 is interesting in the second octet. The arithmetic does not change. Find the block, find the start at or below the host, and stop one before the next start. Do not assume every 172.16 address is the same subnet.",
      "/8 的關鍵在第二個八位元組。計算沒有改變。找出區塊，找出不大於主機數字的起點，並在下一個起點之前停下來。不要假設每一個 172.16 位址都是同一個子網絡。")
  ];

  T.m11s07 = [
    step("Start from the hosts", "從主機數開始",
      "A request for 30 usable hosts needs at least 32 addresses, because two are reserved. 2^5 = 32, so five host bits remain and the prefix is /27. Fourteen usable hosts need four host bits and a /28. Two hosts, such as a point-to-point link, fit in a /30.",
      "要求 30 個可用主機，至少需要 32 個位址，因為有兩個被保留。2^5 = 32，所以留下五個主機位，前綴是 /27。十四個可用主機需要四個主機位和一個 /28。兩部主機，例如一條點對點線路，放進 /30。"),
    step("Then place it", "然後把它放好",
      "Choose the prefix first. Then walk the blocks from the given network and do not overlap the next group. The gateway in this course is the first usable address. For staff on 192.168.50.0/27 that is .1, and the broadcast is .31.",
      "先選前綴。然後從給定的網絡沿區塊走，不要和下一個組別重疊。這門課的閘道是第一個可用位址。員工在 192.168.50.0/27 上，閘道是 .1，廣播是 .31。")
  ];

  T.m11s08 = [
    step("Different sizes, one parent", "不同大小，同一個母網絡",
      "VLSM lets each LAN have a prefix that fits it, instead of forcing every LAN to the size of the largest one. Always allocate the largest requirement first. Otherwise a small block can leave a hole too small for the large LAN.",
      "VLSM 讓每個區域網使用適合自己的前綴，而不是強迫每個區域網都跟最大的那個一樣大。永遠先分配最大的需求。否則一個小區塊會留下一個放不進大區域網的洞。"),
    step("One worked plan", "一個算完的計劃",
      "From 192.168.10.0/24: 50 hosts need a /26, so they take 192.168.10.0/26. Twenty hosts need a /27 at 192.168.10.64. Ten hosts need a /28 at 192.168.10.96. Two hosts need a /30 at 192.168.10.112. The bookshop does the same inside 192.168.50.0/24: staff /27, then guest /28 at .32.",
      "從 192.168.10.0/24 開始：50 部主機需要 /26，所以取 192.168.10.0/26。二十部主機需要 192.168.10.64 的 /27。十部需要 192.168.10.96 的 /28。兩部需要 192.168.10.112 的 /30。書店在 192.168.50.0/24 裡做同樣的事：員工 /27，然後訪客在 .32 的 /28。")
  ];

  T.m11s09 = [
    step("Write it down before you type", "輸入之前先寫下來",
      "A structured design names every subnet, records the gateway and the broadcast, and leaves room for the next shop. Random addresses work for one afternoon and fail when the second site is added. The diagram and the address table should say the same thing.",
      "有結構的設計會為每個子網絡命名，記錄閘道和廣播，並為下一間店留位置。隨亂的位址可以應付一個下午，到了第二個據點就會失敗。網絡圖和位址表應該說同一件事。"),
    step("What grows", "什麼可以成長",
      "Use the same pattern in every shop: staff, guest, and a management address. Summarize when a later course lets you advertise one block instead of many. For now, the skill is a plan that does not overlap and that a classmate can read.",
      "每間店用同一個模式：員工、訪客，以及一個管理位址。以後的課程可以讓你通告一個區塊而不是很多個。現在的技能是一份不會重疊、同學也讀得懂的計劃。")
  ];

  T.m12s01 = [
    step("Why a new address exists", "為什麼要有新位址",
      "IPv4 has about four billion addresses, and many are reserved. Private addresses and NAT postponed the shortage. They did not remove it. IPv6 uses 128 bits so the plan can give a huge block to a site and still have room.",
      "IPv4 大約有四十億個位址，而且很多被保留。私有位址和 NAT 推遲了短缺。它們沒有消除短缺。IPv6 用 128 位元，所以計劃可以給一個站點很大的一塊，仍然有剩餘。"),
    step("What changes for you", "對你來說改變了什麼",
      "There is no broadcast address in IPv6. Groups use multicast. Hosts often configure themselves from a router advertisement. The forwarding idea, longest match, stays. The writing rules are the new skill.",
      "IPv6 沒有廣播位址。群組使用多播。主機經常根據路由器通告自己完成設定。轉發的概念，也就是最長匹配，保持不變。新的技能是書寫規則。")
  ];

  T.m12s02 = [
    step("Eight groups", "八組",
      "An IPv6 address is eight groups of four hexadecimal digits, separated by colons. 2001:0db8:0000:0000:0000:0000:0000:0001 is the long form. Leading zeros in a group can be removed, so 0db8 becomes db8.",
      "一個 IPv6 位址是八組四位十六進位數字，用冒號分開。2001:0db8:0000:0000:0000:0000:0000:0001 是長寫法。一組裡的前導零可以去掉，所以 0db8 變成 db8。"),
    step("The double colon once", "雙冒號只用一次",
      "One run of all-zero groups can become ::. The address above compresses to 2001:db8::1. You cannot write 2001::db8::1, because two double colons would make the length ambiguous. If there are two zero runs, compress the longer one.",
      "連續的全零組可以變成 ::。上面的位址壓縮成 2001:db8::1。你不可以寫 2001::db8::1，因為兩個雙冒號會令長度無法確定。如果有兩段零，就壓縮較長的那一段。")
  ];

  T.m12s03 = [
    step("Three types first", "先記三種",
      "A global unicast address, from 2000::/3, is the public internet address. 2001:db8::/32 is reserved for documentation, so examples use it. A link-local address, from fe80::/10, stays on one link. Every IPv6 interface has one. ::1 is the loopback, the IPv6 version of 127.0.0.1.",
      "全球單播位址來自 2000::/3，是公共互聯網位址。2001:db8::/32 保留給文件，所以例子使用它。鏈路本地位址來自 fe80::/10，留在一條鏈路上。每個 IPv6 介面都有一個。::1 是迴環，相當於 IPv6 的 127.0.0.1。"),
    step("What is not routable off the link", "什麼不會被帶離這條鏈路",
      "fe80::1 is not a plan for the internet. A router will not forward it as a destination across to another LAN. It is how devices talk to the router and to neighbors on the same link. Multicast, starting with ff, names a group.",
      "fe80::1 不是互聯網的計劃。路由器不會把它當作目的地轉發到另一個區域網。它是設備和同一條鏈路上的路由器、鄰居說話的方式。以 ff 開頭的多播用來命名一組。")
  ];

  T.m12s04 = [
    step("Type both on the router", "在路由器上兩個都輸入",
      "ipv6 unicast-routing lets the router forward IPv6 and send router advertisements. On the interface, ipv6 address 2001:db8:acad:1::1/64 sets the global address. ipv6 address fe80::1 link-local sets a short link-local you can recognize. no shutdown still matters.",
      "ipv6 unicast-routing 讓路由器轉發 IPv6 並發送路由器通告。在介面上，ipv6 address 2001:db8:acad:1::1/64 設定全球位址。ipv6 address fe80::1 link-local 設定一個你認得的短鏈路本地。no shutdown 仍然重要。"),
    step("On the host", "在主機上",
      "A static host needs the global address, the /64, and the default gateway, which is often the router's link-local address. The host already has its own link-local even before the global address is typed.",
      "靜態主機需要全球位址、/64，以及預設閘道，閘道很多時是路由器的鏈路本地位址。即使還沒有輸入全球位址，主機已經有自己的鏈路本地。")
  ];

  T.m12s05 = [
    step("SLAAC", "SLAAC",
      "The router advertisement carries a /64 prefix. The host builds the other 64 bits itself. This is SLAAC, stateless address autoconfiguration. The A flag in the advertisement says the host may do this. No DHCP server is required for the address.",
      "路由器通告帶著一個 /64 前綴。主機自己建立另外 64 位元。這就是 SLAAC，無狀態位址自動設定。通告裡的 A 旗標表示主機可以這樣做。位址本身不需要 DHCP 伺服器。"),
    step("DHCPv6 when you want a record", "想有記錄時用 DHCPv6",
      "Stateful DHCPv6 gives the address from a server, like IPv4 DHCP. Stateless DHCPv6 lets SLAAC build the address and uses the server only for extra information such as DNS. The M and O flags tell the host which of these to use.",
      "有狀態 DHCPv6 像 IPv4 DHCP 一樣由伺服器給位址。無狀態 DHCPv6 讓 SLAAC 建立位址，伺服器只提供 DNS 這類額外資料。M 和 O 旗標告訴主機使用哪一種。")
  ];

  T.m12s06 = [
    step("The address that appears by itself", "自己出現的位址",
      "An interface creates a link-local address as soon as IPv6 is enabled. It can be made from EUI-64 or from a random value. You can also type one, which is what fe80::1 link-local does. Duplicate Address Detection checks that nobody else is using it.",
      "IPv6 一啟用，介面就會建立鏈路本地位址。它可以由 EUI-64 產生，也可以是隨機值。你也可以自己輸入，fe80::1 link-local 就是這樣。重複位址偵測會檢查沒有其他人正在使用它。"),
    step("EUI-64 in one pass", "一次過做完 EUI-64",
      "Take the MAC 00:1A:2B:3C:4D:5E. Split it in half, insert FFFE in the middle, and flip the U/L bit so 00 becomes 02. The interface ID is 021A:2BFF:FE3C:4D5E. Put the advertised prefix in front and you have a global address.",
      "取 MAC 00:1A:2B:3C:4D:5E。從中間分開，插入 FFFE，並翻轉 U/L 位，令 00 變成 02。介面識別碼是 021A:2BFF:FE3C:4D5E。前面加上通告的前綴，就得到全球位址。")
  ];

  T.m12s07 = [
    step("Groups instead of broadcast", "用群組代替廣播",
      "ff02::1 means all nodes on the link. ff02::2 means all routers on the link. A Router Solicitation goes to ff02::2. Neighbor Discovery uses solicited-node multicast so only the likely owner has to pay attention. There is no IPv6 equivalent of 255.255.255.255.",
      "ff02::1 是鏈路上的所有節點。ff02::2 是鏈路上的所有路由器。路由器請求發往 ff02::2。鄰居發現使用被請求節點多播，所以只有可能的擁有者需要理會。IPv6 沒有對應 255.255.255.255 的位址。"),
    step("Assigned and well-known", "指定和熟知",
      "ff00::/8 is multicast. Some groups are well known, such as all-nodes and all-routers. Others are built from the address being resolved. If a question shows ff02::, stay on the local link. It is not a global unicast destination.",
      "ff00::/8 是多播。有些群組是熟知的，例如所有節點和所有路由器。其他群組由正在解析的位址組成。如果題目出現 ff02::，就留在本地鏈路。它不是全球單播目的地。")
  ];

  T.m12s08 = [
    step("The /64 is the LAN", "/64 就是區域網",
      "SLAAC expects the interface ID to be 64 bits, so each LAN is a /64. You subnet by borrowing bits from the prefix in front of that /64. A site given 2001:db8:acad::/56 has 8 bits to use, because 64 − 56 = 8. 2^8 = 256 LANs.",
      "SLAAC 期望介面識別碼有 64 位元，所以每個區域網是一個 /64。你在這個 /64 前面的前綴借位來劃分。一個站點得到 2001:db8:acad::/56，就有 8 個位元可以用，因為 64 − 56 = 8。2^8 = 256 個區域網。"),
    step("Count, do not hunt", "用數的，不要逐個找",
      "The LANs are /64s such as 2001:db8:acad:0::/64 and 2001:db8:acad:1::/64. You do not look for a broadcast address. You do not subtract 2. The skill is the power of two between the site prefix and /64.",
      "區域網是像 2001:db8:acad:0::/64 和 2001:db8:acad:1::/64 這樣的 /64。你不用找廣播位址，也不用減 2。技能是站點前綴和 /64 之間的 2 的次方。")
  ];

  T.m13s01 = [
    step("A helper, not a transport", "是助手，不是傳輸",
      "ICMP carries errors and tests. It is not TCP and it is not UDP. IPv4 echo request is type 8 and echo reply is type 0. IPv6 uses 128 and 129. Time exceeded is what a router sends when TTL or the hop limit hits zero. Destination unreachable says the router has nowhere to send the packet.",
      "ICMP 運載錯誤和測試。它不是 TCP，也不是 UDP。IPv4 的 echo request 是類型 8，echo reply 是類型 0。IPv6 使用 128 和 129。TTL 或 hop limit 到了 0 時，路由器發送 time exceeded。目的地不可達表示路由器沒有地方可以送這個封包。"),
    step("Read the message as a clue", "把訊息讀成線索",
      "An echo reply means that host answered. Destination unreachable from your gateway means you reached the gateway and it has no route. Time exceeded during traceroute is normal: the tool sent a packet with a small TTL on purpose.",
      "echo reply 表示那部主機有回答。閘道回覆目的地不可達，表示你到達了閘道，而它沒有路由。traceroute 期間的 time exceeded 是正常的：工具故意發送了一個很小 TTL 的封包。")
  ];

  T.m13s02 = [
    step("Ping from near to far", "由近到遠 ping",
      "Ping yourself or the loopback to test the stack. Ping a neighbor to test the switch and the address. Ping the gateway to test the subnet. Ping a public number such as 8.8.8.8 to test routing. Ping a name only after the number works, because the name also tests DNS.",
      "ping 自己或迴環，用來測試協議疊。ping 鄰居，用來測試交換器和位址。ping 閘道，用來測試子網絡。ping 一個公共數字，例如 8.8.8.8，用來測試路由。數字成功之後才 ping 名稱，因為名稱還會測試 DNS。"),
    step("Traceroute shows the stop", "Traceroute 顯示停在哪裡",
      "Windows uses tracert. Cisco IOS uses traceroute. Each line is a router that answered. Stars mean silence. The last answering hop is near the failure, or it is where ICMP started being filtered. A star is not proof that one particular cable is cut.",
      "Windows 使用 tracert。Cisco IOS 使用 traceroute。每一行是一個有回應的路由器。星號代表沒有回應。最後一個有回應的跳接近故障點，或者是 ICMP 開始被過濾的地方。一個星號不能證明某一條特定的線被剪斷。")
  ];
})();

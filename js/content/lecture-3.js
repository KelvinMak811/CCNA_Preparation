(function () {
  const L = window.CCNA_LECTURE = window.CCNA_LECTURE || {};
  const put = (id, en, zh, yue) => { L[id] = { en, zh, yue }; };

  put("m10s01", [
    "A router will talk to you on the console cable before it has any IP address. That is the point of the console. You are not on the network yet. You are on a serial cable from your laptop. The first commands are the same ones you used on a switch: hostname, enable secret, a console password with login, and a banner that says the device is private. enable secret is the one you keep. enable password is the older, weaker command. If both exist, the secret wins.",
    "Remote access is a second job, and it needs a name before it needs a password. SSH will not start until the router has a hostname and an ip domain-name, because those two strings feed the RSA key. crypto key generate rsa builds the key. A local username and login local on the VTY lines tell the router which person may enter. transport input ssh means Telnet is not invited. service password-encryption hides passwords in the show running-config output, but that hiding is the weak type 7. Do not describe it as strong encryption.",
    "Nothing you typed is safe until you copy running-config startup-config. Running-config lives in RAM and dies on reload. Startup-config lives in NVRAM and comes back. Students configure a perfect router, reload it, and then say the router forgot them. The router did what it was told. They never saved.",
    "Order for the exam: console works with no IP, SSH needs hostname plus domain plus key plus user plus transport input ssh, enable secret beats enable password, and copy running-config startup-config is the save."
  ], [
    "路由器在還沒有任何 IP 位址之前，就可以在 console 線上跟你說話。這就是 console 的意義。你還沒有在網絡上。你是用一條串列線連着手提電腦。最初的指令和交換器一樣：hostname、enable secret、帶 login 的 console 密碼，以及一句說明這是私人設備的 banner。你保留的是 enable secret。enable password 是較舊、較弱的指令。兩者同時存在時，secret 勝出。",
    "遠端存取是第二份工作，而且它先需要名字，才需要密碼。路由器有 hostname 和 ip domain-name 之前，SSH 不會開始，因為這兩個字串用來產生 RSA 鑰匙。crypto key generate rsa 建立鑰匙。VTY 線上的本地用戶名稱和 login local 告訴路由器誰可以進來。transport input ssh 代表不邀請 Telnet。service password-encryption 會把 show running-config 裡的密碼藏起來，但這種隱藏是弱的 type 7。不要把它說成強加密。",
    "你打過的東西，在 copy running-config startup-config 之前都不安全。running-config 住在 RAM，重新載入就消失。startup-config 住在 NVRAM，會回來。學生把路由器設得很好，重新載入，然後說路由器忘記了他們。路由器只是照指示做。他們沒有儲存。",
    "考試次序：沒有 IP 也可以用 console，SSH 需要 hostname、域名、鑰匙、用戶和 transport input ssh，enable secret 勝過 enable password，而 copy running-config startup-config 才是儲存。"
  ], [
    "一部 router 未有任何 IP address 之前，都可以喺 console 線上面同你講嘢。呢個就係 console 嘅意思。你仲未喺網絡上。你係用一條串列線駁住部 laptop。頭幾條指令同 switch 一樣：hostname、enable secret、帶 login 嘅 console 密碼，同埋一句話呢部機係私人嘅 banner。你留低嘅係 enable secret。enable password 係舊啲、弱啲嗰條。兩條一齊存在，secret 贏。",
    "遠端存取係第二份工，而且佢先要有個名，先至要密碼。Router 有 hostname 同 ip domain-name 之前，SSH 唔會開始，因為呢兩個字串用來生 RSA 匙。crypto key generate rsa 起條匙。VTY 上面嘅本地 username 同 login local 話畀部 router 知邊個可以入。transport input ssh 即係唔請 Telnet。service password-encryption 會將 show running-config 入面啲密碼收埋，但係呢種收埋係弱嘅 type 7。唔好話佢係強加密。",
    "你打過嘅嘢，未 copy running-config startup-config 之前都唔安全。running-config 住喺 RAM，reload 就冇。startup-config 住喺 NVRAM，會返嚟。學生將部 router 設得好好，reload 一次，然後話部機唔記得佢哋。部機只係照你講嘅做。你冇 save。",
    "考試次序：冇 IP 都用得 console，SSH 要 hostname、domain name、匙、user 同 transport input ssh，enable secret 贏 enable password，而 copy running-config startup-config 先至係儲存。"
  ]);

  put("m10s02", [
    "A router interface is shut down until you say otherwise. A switch access port is usually open until you shut it. That difference catches people who copy a switch habit onto a router and then cannot ping. On the router you enter the interface, give it an address and a mask, add a description a human can read, and type no shutdown. show ip interface brief should then say up/up. Administratively down means you are still shut.",
    "Use the bookshop, because the numbers come back in the exam. The LAN is 192.168.50.0/24 before you split it. Staff needs 30 hosts, so the block is a /27: network 192.168.50.0, mask 255.255.255.224, usable .1 to .30, broadcast .31. The router’s staff interface is 192.168.50.1/27. A staff PC such as 192.168.50.10 uses mask 255.255.255.224 and gateway 192.168.50.1.",
    "Guests need 14 hosts, so the next block is a /28: network 192.168.50.32, mask 255.255.255.240, usable .33 to .46, broadcast .47. The router’s guest interface is 192.168.50.33/28. A guest PC such as 192.168.50.40 uses mask 255.255.255.240 and gateway 192.168.50.33. The switch is not a router. Its management SVI, interface vlan 1, can be 192.168.50.2/27, and the switch itself needs ip default-gateway 192.168.50.1 so that you can SSH to the switch from another network.",
    "Check three things before you blame the cable. Is the router interface up/up? Is the PC mask the same size as the router’s mask on that LAN? Is the PC gateway the router address in its own subnet, .1 for staff and .33 for guests?"
  ], [
    "路由器介面在你開口之前是關閉的。交換器的存取埠通常是開着的，直到你關閉它。把交換器的習慣抄到路由器上，然後 ping 不到，就是這個分別。在路由器上進入介面，給它位址和遮罩，加一行人看得懂的描述，然後打 no shutdown。show ip interface brief 這時應該顯示 up/up。administratively down 代表你仍然關着它。",
    "用書店的數字，因為考試會再出現。拆開之前，區域網是 192.168.50.0/24。員工需要 30 部主機，所以那一塊是 /27：網絡 192.168.50.0，遮罩 255.255.255.224，可用 .1 到 .30，廣播 .31。路由器的員工介面是 192.168.50.1/27。員工電腦例如 192.168.50.10，遮罩是 255.255.255.224，閘道是 192.168.50.1。",
    "訪客需要 14 部主機，所以下一塊是 /28：網絡 192.168.50.32，遮罩 255.255.255.240，可用 .33 到 .46，廣播 .47。路由器的訪客介面是 192.168.50.33/28。訪客電腦例如 192.168.50.40，遮罩是 255.255.255.240，閘道是 192.168.50.33。交換器不是路由器。它的管理 SVI，interface vlan 1，可以是 192.168.50.2/27，而交換器自己需要 ip default-gateway 192.168.50.1，你才可以從另一個網絡 SSH 到這部交換器。",
    "未怪線之前先查三樣。路由器介面是不是 up/up？電腦的遮罩和路由器在那個區域網上的遮罩是不是一樣大？電腦的閘道是不是它自己子網絡裡的路由器位址，員工是 .1，訪客是 .33？"
  ], [
    "Router 個介面喺你開口之前係關住嘅。Switch 嘅 access port 通常係開住，直到你 shutdown 佢。你將 switch 嘅習慣抄去 router，然後 ping 唔到，就係呢個分別。喺 router 入個 interface，畀個 address 同 mask，加一行人睇得明嘅 description，然後打 no shutdown。show ip interface brief 呢陣應該係 up/up。administratively down 即係你仍然關住佢。",
    "用書店啲數字，因為考試會再出。未拆之前，個 LAN 係 192.168.50.0/24。員工要 30 部主機，所以嗰橛係 /27：網絡 192.168.50.0，mask 255.255.255.224，可用 .1 到 .30，broadcast .31。Router 個員工介面係 192.168.50.1/27。員工電腦好似 192.168.50.10，mask 係 255.255.255.224，閘道係 192.168.50.1。",
    "訪客要 14 部主機，所以下一橛係 /28：網絡 192.168.50.32，mask 255.255.255.240，可用 .33 到 .46，broadcast .47。Router 個訪客介面係 192.168.50.33/28。訪客電腦好似 192.168.50.40，mask 係 255.255.255.240，閘道係 192.168.50.33。Switch 唔係 router。佢個管理 SVI，interface vlan 1，可以係 192.168.50.2/27，而部 switch 自己要有 ip default-gateway 192.168.50.1，你先至可以由另一個網絡 SSH 去呢部 switch。",
    "未怪條線之前先查三樣。Router 個介面係咪 up/up？部電腦個 mask 同 router 喺嗰個 LAN 嘅 mask 係咪一樣大？部電腦個閘道係咪佢自己 subnet 入面個 router address，員工係 .1，訪客係 .33？"
  ]);

  put("m10s03", [
    "The word gateway is used for three different devices, and the commands are not interchangeable. A PC’s default gateway is the router interface on the PC’s own subnet. For the bookshop staff PC that is 192.168.50.1. For a guest PC that is 192.168.50.33. The PC sends any packet that is not local to that address. If the gateway is outside the PC’s subnet, the PC cannot build the frame.",
    "A layer 2 switch has ip default-gateway for itself only. That command lets the switch reach a manager who is not on the management VLAN. It does not become the gateway of the PCs plugged into the switch. Changing it does not fix a PC that has the wrong gateway. The PCs never read the switch’s default gateway.",
    "The router’s way out is a default route: ip route 0.0.0.0 0.0.0.0 and then the next-hop address of the ISP router. 0.0.0.0 with mask 0.0.0.0 means every destination, but only after more specific routes have had their chance. The staff and guest networks are connected, so they win for those destinations. Everything else follows the default route.",
    "Say the three commands in three places. On the PC: address, mask, gateway in the same subnet. On the layer 2 switch: ip default-gateway, for the switch. On the router: ip route 0.0.0.0 0.0.0.0 next-hop, for the rest of the world."
  ], [
    "閘道這個詞用在三種不同的設備上，指令不能互換。電腦的預設閘道是電腦自己子網絡上的路由器介面。書店員工電腦是 192.168.50.1。訪客電腦是 192.168.50.33。電腦把所有不是本地的封包送到那個位址。閘道如果在電腦的子網絡以外，電腦就建不了訊框。",
    "第二層交換器的 ip default-gateway 只為它自己服務。這條指令讓交換器聯絡一個不在管理 VLAN 上的管理員。它不會變成插在交換器上的電腦的閘道。改它，修不好一部閘道設錯的電腦。電腦根本不讀交換器的預設閘道。",
    "路由器出去的方法是一條預設路由：ip route 0.0.0.0 0.0.0.0，然後是互聯網供應商路由器的下一跳。0.0.0.0 配遮罩 0.0.0.0 代表每一個目的地，但更具體的路由會先有機會。員工和訪客網絡是直連，那些目的地由它們勝出。其他一切跟預設路由走。",
    "三條指令放在三個地方講。電腦上：位址、遮罩、閘道在同一個子網絡。第二層交換器上：ip default-gateway，給交換器自己。路由器上：ip route 0.0.0.0 0.0.0.0 下一跳，給世界其他地方。"
  ], [
    "Gateway 呢個詞用喺三種唔同嘅設備，條指令唔可以掉轉用。部電腦嘅 default gateway 係佢自己 subnet 上個 router 介面。書店員工電腦係 192.168.50.1。訪客電腦係 192.168.50.33。部電腦將所有唔係本地嘅 packet 送去嗰個 address。個閘道如果喺部電腦 subnet 外面，部電腦就起唔到個 frame。",
    "第 2 層 switch 嘅 ip default-gateway 只為佢自己。呢條指令等部 switch 聯絡一個唔喺管理 VLAN 嘅管理員。佢唔會變成插喺 switch 上啲電腦嘅閘道。改佢，修唔好一部閘道設錯嘅電腦。啲電腦根本唔讀 switch 個 default gateway。",
    "Router 出去嘅方法係一條預設路由：ip route 0.0.0.0 0.0.0.0，跟住係 ISP 部 router 嘅下一跳。0.0.0.0 配 mask 0.0.0.0 代表每一個目的地，但係更具體嘅路由會先有機會。員工同訪客網絡係直連，嗰啲目的地由佢哋贏。其他全部跟預設路由走。",
    "三條指令放喺三個地方講。電腦：address、mask、gateway 喺同一個 subnet。第 2 層 switch：ip default-gateway，畀部 switch 自己。Router：ip route 0.0.0.0 0.0.0.0 下一跳，畀世界其他地方。"
  ]);

  put("m11s01", [
    "An IPv4 address is 32 bits. The prefix says how many of those bits are the network, and the rest are the host. /24 means the first 24 bits are the network and the last 8 bits are the host. 192.168.10.77/24 therefore lives in network 192.168.10.0. The host part is 77. The mask that marks 24 ones is 255.255.255.0.",
    "Slash notation and the dotted mask are the same fact written two ways. /25 is 255.255.255.128. /26 is 255.255.255.192. /27 is 255.255.255.224. /28 is 255.255.255.240. /29 is 255.255.255.248. /30 is 255.255.255.252. You already built those numbers from the bit weights. Now attach them to the slash.",
    "Two addresses in every subnet are not hosts. The all-zero host part is the network address. The all-ones host part is the directed broadcast. A /24 has 256 addresses and 254 usable hosts, because 2 to the power 8 is 256, and you subtract 2. A /32 is one host. A /31 is a special point-to-point case you can name, but the classroom formula in this course stays 2 to the power h, minus 2.",
    "When you see an address and a prefix, say three things before you calculate. How many network bits? How many host bits? What is the dotted mask? 192.168.10.77/26 is 26 network bits, 6 host bits, mask 255.255.255.192. The later section finds the block. This section only reads the structure."
  ], [
    "IPv4 位址是 32 個位元。前綴說明其中多少個位元是網絡，其餘是主機。/24 代表前 24 個位元是網絡，最後 8 個位元是主機。192.168.10.77/24 因此住在網絡 192.168.10.0。主機部分是 77。標出 24 個 1 的遮罩是 255.255.255.0。",
    "斜線寫法和點分遮罩是同一件事的兩種寫法。/25 是 255.255.255.128。/26 是 255.255.255.192。/27 是 255.255.255.224。/28 是 255.255.255.240。/29 是 255.255.255.248。/30 是 255.255.255.252。這些數字你已經用位元權值砌過。現在把它們扣上斜線。",
    "每個子網絡有兩個位址不是主機。主機部分全是 0，是網絡位址。主機部分全是 1，是定向廣播。一個 /24 有 256 個位址、254 個可用主機，因為 2 的 8 次方是 256，再減 2。/32 是一部主機。/31 是一種特別的點對點情況，你可以說出名字，但這一課的課堂公式仍然是 2 的 h 次方減 2。",
    "見到一個位址和一個前綴，計算之前先說三件事。多少個網絡位元？多少個主機位元？點分遮罩是什麼？192.168.10.77/26 是 26 個網絡位元、6 個主機位元、遮罩 255.255.255.192。後面那一節才找那一塊。這一節只讀結構。"
  ], [
    "IPv4 address 係 32 個 bit。Prefix 話其中幾多個 bit 係網絡，其餘係主機。/24 即係頭 24 個 bit 係網絡，尾 8 個 bit 係主機。192.168.10.77/24 所以住喺網絡 192.168.10.0。主機部分係 77。標出 24 個 1 嘅 mask 係 255.255.255.0。",
    "斜線寫法同點分 mask 係同一件事嘅兩種寫法。/25 係 255.255.255.128。/26 係 255.255.255.192。/27 係 255.255.255.224。/28 係 255.255.255.240。/29 係 255.255.255.248。/30 係 255.255.255.252。呢啲數你已經用 bit 權值砌過。而家將佢哋扣上斜線。",
    "每個 subnet 有兩個 address 唔係主機。主機部分全部係 0，係 network address。主機部分全部係 1，係 directed broadcast。一個 /24 有 256 個 address、254 個可用主機，因為 2 嘅 8 次方係 256，再減 2。/32 係一部主機。/31 係一種特別嘅點對點，你可以講個名，但係呢一課嘅課堂公式仍然係 2 嘅 h 次方減 2。",
    "見到一個 address 同一個 prefix，計之前先講三件事。幾多個網絡 bit？幾多個主機 bit？點分 mask 係咩？192.168.10.77/26 係 26 個網絡 bit、6 個主機 bit、mask 255.255.255.192。後面嗰節先至搵嗰一橛。呢一節只係讀結構。"
  ]);

  put("m11s02", [
    "Unicast is one packet for one interface. That is almost every web page and every ping you send to a single PC. The destination address is a normal host address, not the first and not the last of the subnet.",
    "Broadcast is one packet that every host in the domain must notice. The limited broadcast is 255.255.255.255. It stays on the local link. Routers do not forward it. The directed broadcast is the last address of a subnet, such as 192.168.10.255 on a 192.168.10.0/24. A router can be configured to forward a directed broadcast, and that is exactly why people treat it carefully. In ordinary design you do not give a host the broadcast address.",
    "Multicast is one packet for a group that asked to hear it. The IPv4 multicast range is 224.0.0.0/4, from 224.0.0.0 through 239.255.255.255. 224.0.0.1 is all hosts on the subnet. 224.0.0.2 is all routers on the subnet. A switch floods many multicasts unless later features constrain them. A multicast address is not a private address and it is not a broadcast.",
    "Sort an address by the question it answers. One PC: unicast. Everyone on this link, 255.255.255.255: limited broadcast. The last address of the subnet: directed broadcast. 224 through 239: multicast."
  ], [
    "單播是一個封包給一個介面。你打開的網頁，以及你 ping 單一部電腦，幾乎都是單播。目的位址是一個普通的主機位址，不是子網絡的第一個，也不是最後一個。",
    "廣播是一個每一部主機都必須留意的封包。有限廣播是 255.255.255.255。它留在本地鏈路。路由器不轉發它。定向廣播是子網絡的最後一個位址，例如 192.168.10.0/24 的 192.168.10.255。路由器可以被設定成轉發定向廣播，這正是人們小心對待它的原因。平常的設計不會把廣播位址派給一部主機。",
    "多播是一個封包給一組要求收聽的成員。IPv4 多播範圍是 224.0.0.0/4，由 224.0.0.0 到 239.255.255.255。224.0.0.1 是子網絡上的所有主機。224.0.0.2 是子網絡上的所有路由器。除非後面的功能限制它，否則交換器會湧出很多多播。多播位址不是私有位址，也不是廣播。",
    "用它回答的問題來分類。一部電腦：單播。這條鏈路上的每一個，255.255.255.255：有限廣播。子網絡最後一個位址：定向廣播。224 到 239：多播。"
  ], [
    "Unicast 單播係一個 packet 畀一個介面。你打開嘅網頁，同埋你 ping 單一部電腦，幾乎都係單播。目的 address 係一個普通主機 address，唔係 subnet 第一個，亦唔係最後一個。",
    "Broadcast 廣播係一個每部主機都要留意嘅 packet。Limited broadcast 有限廣播係 255.255.255.255。佢留喺本地條 link。Router 唔轉發佢。Directed broadcast 定向廣播係 subnet 最後一個 address，好似 192.168.10.0/24 嘅 192.168.10.255。Router 可以被設成轉發定向廣播，呢個正正係人哋小心對待佢嘅原因。平常設計唔會將廣播 address 派畀一部主機。",
    "Multicast 多播係一個 packet 畀一組要求收聽嘅成員。IPv4 multicast 範圍係 224.0.0.0/4，由 224.0.0.0 到 239.255.255.255。224.0.0.1 係 subnet 上所有主機。224.0.0.2 係 subnet 上所有 router。除非後面嘅功能限制佢，否則 switch 會湧出好多 multicast。Multicast address 唔係私有 address，亦唔係 broadcast。",
    "用佢答嘅問題嚟分類。一部電腦：unicast。呢條 link 上面每一個，255.255.255.255：limited broadcast。Subnet 最後一個 address：directed broadcast。224 到 239：multicast。"
  ]);

  put("m11s03", [
    "A public address is one the internet agrees to route. A private address is one you may reuse inside a network, and the internet will not route it between organisations. The three private blocks are 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16. The middle one is the trap. 172.16 through 172.31 are private. 172.32 is public. 172.15 is public. People who memorise 172 as private will miss that question.",
    "Some addresses are reserved for a job, not for a LAN you design. 127.0.0.0/8 is loopback. 127.0.0.1 means this host. 169.254.0.0/16 is the link-local range a Windows PC gives itself when DHCP fails. People call that APIPA. If you see 169.254, the PC did not get a lease. It did not invent a random public address. 0.0.0.0 means this host on this network in some contexts, and it is also the address you write in a default route. 255.255.255.255 is the limited broadcast.",
    "Classful names still appear so you can recognise old questions. Class A starts at 0, class B at 128, class C at 192, class D at 224, class E at 240. You do not design with those default masks anymore. A 10.0.0.0 network can be a /24. The class letter does not force /8. What you use is the prefix in front of you.",
    "Sort five addresses out loud. 192.168.1.1 private. 172.16.5.10 private. 172.32.1.1 public. 169.254.8.9 link-local, DHCP failed. 127.0.0.1 loopback, not a gateway you assign to a LAN."
  ], [
    "公共位址是互聯網同意路由的位址。私有位址是你可以在一個網絡裡重用、而互聯網不會在機構之間路由的位址。三個私有區塊是 10.0.0.0/8、172.16.0.0/12 和 192.168.0.0/16。中間那個是陷阱。172.16 到 172.31 是私有。172.32 是公共。172.15 是公共。把整個 172 背成私有的人會錯這一題。",
    "有些位址是留給一項工作，不是留給你設計的區域網。127.0.0.0/8 是迴環。127.0.0.1 代表這部主機。169.254.0.0/16 是 Windows 電腦在 DHCP 失敗時給自己的鏈路本地範圍。人們叫它 APIPA。見到 169.254，代表電腦沒有拿到租約。它不是發明了一個隨機公共位址。0.0.0.0 在某些情況代表這個網絡上的這部主機，也是你寫預設路由時用的位址。255.255.255.255 是有限廣播。",
    "有類別的名字仍然出現，讓你認得舊題。A 類由 0 開始，B 類由 128 開始，C 類由 192 開始，D 類由 224 開始，E 類由 240 開始。你不再用那些預設遮罩來設計。一個 10.0.0.0 網絡可以是 /24。類別字母不會強迫它是 /8。你用的是眼前的前綴。",
    "把五個位址大聲分類。192.168.1.1 私有。172.16.5.10 私有。172.32.1.1 公共。169.254.8.9 鏈路本地，DHCP 失敗。127.0.0.1 迴環，不是你派給區域網的閘道。"
  ], [
    "Public address 公共地址係互聯網同意路由嘅。Private address 私有地址係你可以喺一個網絡入面重用、而互聯網唔會喺機構之間路由嘅。三個私有區塊係 10.0.0.0/8、172.16.0.0/12 同 192.168.0.0/16。中間嗰個係陷阱。172.16 到 172.31 先至係私有。172.32 係公共。172.15 係公共。將成個 172 背成私有嘅人會錯呢題。",
    "有啲 address 係留給一份工，唔係留給你設計嘅 LAN。127.0.0.0/8 係 loopback 迴環。127.0.0.1 代表呢部主機。169.254.0.0/16 係 Windows 電腦 DHCP 失敗嗰陣畀自己嘅 link-local 範圍。人叫佢 APIPA。見到 169.254，即係部電腦冇拿到租約。佢唔係發明咗一個隨機公共地址。0.0.0.0 有時代表呢個網絡上呢部主機，亦都係你寫預設路由用嘅地址。255.255.255.255 係有限廣播。",
    "Classful 有類別嘅名仍然會出，等你認得舊題。Class A 由 0 開始，B 由 128，C 由 192，D 由 224，E 由 240。你而家唔再用嗰啲預設 mask 嚟設計。一個 10.0.0.0 網絡可以係 /24。個 class 字母唔會強迫佢係 /8。你用嘅係眼前個 prefix。",
    "將五個 address 大聲分類。192.168.1.1 私有。172.16.5.10 私有。172.32.1.1 公共。169.254.8.9 link-local，DHCP 失敗。127.0.0.1 loopback，唔係你派畀 LAN 嘅閘道。"
  ]);

  put("m11s04", [
    "A big flat network works until it does not. Every broadcast is heard by every host. One chatty device, one loop, or one malware scan makes the whole floor slow. Subnetting cuts that broadcast domain into smaller ones. A router, or a layer 3 switch, is the wall between them. A layer 2 switch does not stop a broadcast. It floods it.",
    "There are design reasons as well as the broadcast reason. Staff and guests should not sit in one address block if you want different rules. A bookshop till and the customer Wi-Fi are the picture. You can also summarise a group of subnets later, so the rest of the network carries one route instead of fifty. The exam phrase is that subnetting reduces broadcast traffic and lets you organise, secure, and grow the network.",
    "The cost is planning. Each subnet needs a gateway. Hosts in different subnets do not ARP for each other. They send to the router. If you split a network and forget the router address, you have created several islands that can ping inside themselves and nowhere else.",
    "Do not say a subnet stops every kind of traffic. It stops broadcasts from crossing. Unicast still crosses when a router has a route. Security comes from what you permit on that router, not from the slash itself."
  ], [
    "一個又大又平的網絡，在還沒出事之前看起來能用。每一個廣播都被每一部主機聽見。一部多話的設備、一個迴圈，或一次惡意掃描，就可以拖慢整個樓層。劃分子網絡是把廣播域切小。路由器或第三層交換器是它們之間的牆。第二層交換器不阻止廣播。它把廣播湧出去。",
    "除了廣播，還有設計上的原因。如果你想用不同的規則，員工和訪客不應該坐在同一個位址塊。書店收銀和顧客 Wi-Fi 就是這張圖。你稍後也可以把一組子網絡匯總，網絡其餘部分就運一條路由，而不是五十條。考試的說法是：劃分子網絡減少廣播流量，並且讓你組織、保護和擴展網絡。",
    "代價是要計劃。每個子網絡需要一個閘道。不同子網絡的主機不會互相做 ARP。它們送給路由器。你拆開了網絡卻忘記路由器位址，就製造了幾個只能在裡面 ping、其他地方都去不了的島。",
    "不要說子網絡阻止每一種流量。它阻止廣播跨過去。路由器有路由時，單播仍然跨過去。安全來自你在那部路由器上准許什麼，不是來自斜線本身。"
  ], [
    "一個又大又平嘅網絡，未出事之前睇落用得。每一個廣播都被每部主機聽見。一部多嘢講嘅設備、一個 loop，或者一次惡意掃描，就可以拖慢成層樓。Subnetting 就係將個 broadcast domain 切細。Router 或者第 3 層 switch 係佢哋之間嘅牆。第 2 層 switch 唔阻止廣播。佢將廣播湧出去。",
    "除咗廣播，仲有設計上嘅原因。你想用唔同規則，員工同訪客唔應該坐喺同一個地址塊。書店收銀同顧客 Wi-Fi 就係呢張圖。你遲啲亦都可以將一組 subnet 匯總，網絡其餘部分就運一條路由，而唔係五十條。考試嘅講法係：subnetting 減少廣播流量，並且等你組織、保護同擴展個網絡。",
    "代價係要計劃。每個 subnet 要一個閘道。唔同 subnet 嘅主機唔會互相做 ARP。佢哋送去 router。你拆開咗個網絡但係唔記得 router address，就整咗幾個只可以裡面 ping、其他地方去唔到嘅島。",
    "唔好話 subnet 阻止每一種流量。佢阻止廣播跨過去。Router 有路由嘅時候，unicast 仍然跨過去。安全係嚟自你喺嗰部 router 准咩，唔係嚟自條斜線本身。"
  ]);

  put("m11s05", [
    "The block size is 256 minus the interesting octet of the mask. For a /26 the mask is 255.255.255.192, so the interesting octet is the last one and the block is 256 minus 192, which is 64. Subnets of a /24 therefore start at 0, 64, 128, and 192. Anything from 64 through 127 is the second block.",
    "Place 192.168.10.77/26. 77 sits between 64 and 127, so the network is 192.168.10.64. The first usable host is .65. The last usable host is .126. The broadcast is .127. The next network would be .128. Usable hosts are 2 to the power 6, minus 2, which is 62. The mask is 255.255.255.192. Write those six facts in that order every time: network, first, last, broadcast, hosts, mask.",
    "The same method is the AND you already know. 77 in binary against 192 keeps the bits of 64 and turns the host bits off. If you trust the block list, you do not have to write the bits on an easy last-octet question. If the numbers feel slippery, write the bits. Both methods must give 192.168.10.64.",
    "A host address is never the network and never the broadcast. 192.168.10.64/26 is the network, not a PC. 192.168.10.127/26 is the broadcast, not a gateway. The gateway in this block is usually .65, the first usable address, unless the designer picked another usable address on purpose."
  ], [
    "區塊大小是 256 減去遮罩裡那個會變化的八位元組。/26 的遮罩是 255.255.255.192，所以變化的是最後一個八位元組，區塊是 256 減 192，即 64。一個 /24 拆出來的 /26 因此由 0、64、128、192 開始。64 到 127 都是第二塊。",
    "擺放 192.168.10.77/26。77 在 64 和 127 之間，所以網絡是 192.168.10.64。第一個可用主機是 .65。最後一個可用主機是 .126。廣播是 .127。下一個網絡是 .128。可用主機是 2 的 6 次方減 2，即 62。遮罩是 255.255.255.192。每次都按這個次序寫六件事：網絡、第一個、最後一個、廣播、主機數、遮罩。",
    "同一個方法就是你已經識的 AND。77 的二進位對上 192，留下 64 的位元，關掉主機位元。最後一個八位元組的簡單題，你信那張區塊表就不用寫位元。數字覺得滑，就寫位元。兩種方法都必須得出 192.168.10.64。",
    "主機位址永遠不是網絡，也永遠不是廣播。192.168.10.64/26 是網絡，不是一部電腦。192.168.10.127/26 是廣播，不是閘道。這一塊的閘道通常是 .65，第一個可用位址，除非設計者故意揀了另一個可用位址。"
  ], [
    "個 block 大細係 256 減 mask 入面嗰個會變嘅 octet。/26 嘅 mask 係 255.255.255.192，所以會變嘅係最後一個 octet，個 block 係 256 減 192，即係 64。一個 /24 拆出嚟嘅 /26 由 0、64、128、192 開始。64 到 127 都係第二橛。",
    "擺 192.168.10.77/26。77 喺 64 同 127 之間，所以網絡係 192.168.10.64。第一個可用主機係 .65。最後一個可用主機係 .126。Broadcast 係 .127。下一個網絡係 .128。可用主機係 2 嘅 6 次方減 2，即係 62。Mask 係 255.255.255.192。每次都按呢個次序寫六件事：網絡、第一個、最後一個、廣播、主機數、mask。",
    "同一個方法就係你識嘅 AND。77 嘅 binary 對上 192，留低 64 嘅 bit，關掉 host bit。最後一個 octet 嘅簡單題，你信嗰張 block 表就唔使寫 bit。數字覺得滑，就寫 bit。兩種方法都一定要得出 192.168.10.64。",
    "主機 address 永遠唔係網絡，亦永遠唔係廣播。192.168.10.64/26 係網絡，唔係一部電腦。192.168.10.127/26 係廣播，唔係閘道。呢一橛嘅閘道通常係 .65，第一個可用 address，除非設計者故意揀咗另一個可用 address。"
  ]);

  put("m11s06", [
    "When the prefix is shorter than /24, the interesting octet moves left. A /16 changes in the third octet. A /8 changes in the second octet. You still subtract the mask octet from 256 to get the block. You just stop looking at the last octet as if it were the only one that matters.",
    "Do 172.16.5.10/20 in full. /20 means the mask is 255.255.240.0, because 20 bits is 16 bits of 255.255 plus 4 more ones. Four ones in the third octet are 128+64+32+16, which is 240. The block in the third octet is 256 minus 240, which is 16. The third octet of the address is 5. The blocks are 0, 16, 32, and so on. 5 falls in the block that starts at 0. The network is 172.16.0.0. The broadcast is 172.16.15.255, one less than the next block 172.16.16.0. The mask is 255.255.240.0.",
    "A /28 inside a last octet is the same trick you already used. 172.16.20.100/28 has mask 255.255.255.240 and block 16. 100 sits in 96 to 111. Network 172.16.20.96, first .97, last .110, broadcast .111. Do not let the 172 confuse you into moving the interesting octet. /28 is still about the fourth octet.",
    "The habit is: find which octet is not 255 and not 0. That octet holds the block. The octets to its right become 0 for the network and 255 for the broadcast."
  ], [
    "前綴比 /24 短的時候，會變化的八位元組向左移。/16 在第三個八位元組變化。/8 在第二個八位元組變化。你仍然用 256 減去遮罩的那個八位元組來得到區塊。你只是不要再把最後一個八位元組當成唯一重要的一個。",
    "完整做一次 172.16.5.10/20。/20 的遮罩是 255.255.240.0，因為 20 個位元是 255.255 的 16 個位元再加 4 個 1。第三個八位元組的四個 1 是 128+64+32+16，即 240。第三個八位元組的區塊是 256 減 240，即 16。位址的第三個八位元組是 5。區塊是 0、16、32，如此類推。5 落在由 0 開始的那一塊。網絡是 172.16.0.0。廣播是 172.16.15.255，比下一個區塊 172.16.16.0 少 1。遮罩是 255.255.240.0。",
    "最後一個八位元組裡的 /28 仍然是你已經用過的方法。172.16.20.100/28 的遮罩是 255.255.255.240，區塊是 16。100 在 96 到 111。網絡 172.16.20.96，第一個 .97，最後一個 .110，廣播 .111。不要因為看見 172 就把變化的八位元組移走。/28 仍然是關於第四個八位元組。",
    "習慣是：找出哪個八位元組不是 255 也不是 0。區塊就在那裡。它右邊的八位元組，網絡時變成 0，廣播時變成 255。"
  ], [
    "Prefix 短過 /24 嘅時候，會變嘅 octet 向左移。/16 喺第三個 octet 變。/8 喺第二個 octet 變。你仍然用 256 減 mask 嗰個 octet 嚟得到個 block。你只係唔好再將最後一個 octet 當成唯一緊要嗰個。",
    "完整做一次 172.16.5.10/20。/20 嘅 mask 係 255.255.240.0，因為 20 個 bit 係 255.255 嘅 16 個 bit 再加 4 個 1。第三個 octet 四個 1 係 128+64+32+16，即係 240。第三個 octet 嘅 block 係 256 減 240，即係 16。個 address 第三個 octet 係 5。Block 係 0、16、32，如此類推。5 落喺由 0 開始嗰橛。網絡係 172.16.0.0。Broadcast 係 172.16.15.255，比下一個 block 172.16.16.0 少 1。Mask 係 255.255.240.0。",
    "最後一個 octet 入面嘅 /28 仍然係你用過嘅方法。172.16.20.100/28 嘅 mask 係 255.255.255.240，block 係 16。100 喺 96 到 111。網絡 172.16.20.96，第一個 .97，最後一個 .110，broadcast .111。唔好因為見到 172 就將會變嘅 octet 移走。/28 仍然係關於第四個 octet。",
    "習慣係：搵邊個 octet 唔係 255 亦唔係 0。個 block 就喺嗰度。佢右邊嘅 octet，網絡時變 0，廣播時變 255。"
  ]);

  put("m11s07", [
    "A requirement gives you hosts, not a prefix. You choose the smallest host portion that can hold them. Usable hosts are 2 to the power h, minus 2. You need that number to be at least the requirement. 30 hosts need at least 32 addresses, because 2 to the power 5 is 32, and 32 minus 2 is 30. Five host bits means the prefix is 32 minus 5, which is /27. Ten hosts need four host bits, 14 usable, prefix /28. Two hosts on a link need two host bits, prefix /30.",
    "Always round up to the next power of two. 50 hosts do not fit in a /26’s neighbour by wish. 2 to the power 5 minus 2 is 30, too small. 2 to the power 6 minus 2 is 62, so 50 hosts need a /26. If you answer /27 for 50 hosts, you are two hosts short of the formula and about twenty hosts short of the shop.",
    "The number of subnets, in the classless method this course uses, is 2 to the power of the bits you borrow. You do not subtract 2 from the number of subnets. You subtract 2 only from the host count. A /24 borrowed two bits becomes four /26 networks, not two.",
    "Write the small table until you can rebuild it. /30 gives 2 hosts. /29 gives 6. /28 gives 14. /27 gives 30. /26 gives 62. /25 gives 126. /24 gives 254. The bookshop staff line is the /27 row. The guest line is the /28 row."
  ], [
    "題目給你的是主機數目，不是前綴。你要選一個裝得下它們的最小主機部分。可用主機是 2 的 h 次方減 2。這個數至少要達到要求。30 部主機至少要 32 個位址，因為 2 的 5 次方是 32，32 減 2 是 30。五個主機位元代表前綴是 32 減 5，即 /27。10 部主機要四個主機位元，14 個可用，前綴 /28。一條鏈路上兩部主機要兩個主機位元，前綴 /30。",
    "永遠向上取到下一個 2 的次方。50 部主機不是許願就能放進隔壁那一塊。2 的 5 次方減 2 是 30，太小。2 的 6 次方減 2 是 62，所以 50 部主機要 /26。你如果為 50 部主機答 /27，公式上已經少了，店裡更是差一大截。",
    "這一課用的無類別方法裡，子網絡數目是你借來的位元的 2 的次方。子網絡數目不要減 2。減 2 只用在主機數目。一個 /24 借兩個位元，變成四個 /26，不是兩個。",
    "把這張小表寫到你能重建為止。/30 給 2 部主機。/29 給 6。/28 給 14。/27 給 30。/26 給 62。/25 給 126。/24 給 254。書店員工那一行是 /27。訪客那一行是 /28。"
  ], [
    "題目畀你嘅係主機數目，唔係 prefix。你要揀一個裝得落佢哋嘅最小主機部分。可用主機係 2 嘅 h 次方減 2。呢個數至少要夠要求。30 部主機至少要 32 個 address，因為 2 嘅 5 次方係 32，32 減 2 係 30。五個 host bit 代表 prefix 係 32 減 5，即係 /27。10 部主機要四個 host bit，14 個可用，prefix /28。一條 link 上兩部主機要兩個 host bit，prefix /30。",
    "永遠向上取到下一個 2 嘅次方。50 部主機唔係許願就放得入隔離嗰橛。2 嘅 5 次方減 2 係 30，太細。2 嘅 6 次方減 2 係 62，所以 50 部主機要 /26。你如果為 50 部主機答 /27，公式上已經唔夠，鋪頭入面更加差一截。",
    "呢一課用嘅 classless 方法，subnet 數目係你借嚟嘅 bit 嘅 2 嘅次方。Subnet 數目唔好減 2。減 2 只用喺主機數目。一個 /24 借兩個 bit，變成四個 /26，唔係兩個。",
    "將呢張細表寫到你重建到為止。/30 畀 2 部主機。/29 畀 6。/28 畀 14。/27 畀 30。/26 畀 62。/25 畀 126。/24 畀 254。書店員工嗰行係 /27。訪客嗰行係 /28。"
  ]);

  put("m11s08", [
    "VLSM means the subnets do not all have to be the same size. You start from one block and give each group only what it needs. The rule that keeps the blocks from overlapping is: assign the largest requirement first.",
    "Start with 192.168.10.0/24 and four groups: 50 hosts, 20 hosts, 10 hosts, and a link of 2. Fifty hosts need a /26, 62 usable, block 64. That takes 192.168.10.0/26, from .0 through .63. Twenty hosts need a /27, 30 usable, block 32. The next free address is .64, so that group is 192.168.10.64/27, through .95. Ten hosts need a /28, block 16. Next free is .96, so 192.168.10.96/28, through .111. Two hosts need a /30, block 4. Next free is .112, so 192.168.10.112/30, with hosts .113 and .114 and broadcast .115.",
    "If you place the /30 first, you may still finish, but you will leave awkward holes and you will fail the questions that expect largest-first. Write the requirements in descending order before you touch the address. After each assignment, write the next free address. The next subnet starts there.",
    "Check for overlap by comparing ranges, not by glancing at the prefixes. 192.168.10.0 through .63 must not meet 192.168.10.64. If two ranges share an address, the plan is wrong even when every individual mask looks legal."
  ], [
    "VLSM 是說子網絡不必一樣大。你由一塊開始，每組只給它所需要的。避免重疊的規則是：先分配最大的需求。",
    "由 192.168.10.0/24 開始，四組是 50 部主機、20 部、10 部，以及一條 2 部主機的鏈路。50 部要 /26，62 個可用，區塊 64。那就是 192.168.10.0/26，由 .0 到 .63。20 部要 /27，30 個可用，區塊 32。下一個空閒位址是 .64，所以那組是 192.168.10.64/27，直到 .95。10 部要 /28，區塊 16。下一個空閒是 .96，所以 192.168.10.96/28，直到 .111。2 部要 /30，區塊 4。下一個空閒是 .112，所以 192.168.10.112/30，主機是 .113 和 .114，廣播是 .115。",
    "如果你先放 /30，你也許仍然完成得了，但你會留下很難用的空洞，而且那些期待先大後小的題目會錯。碰位址之前，先把需求由大到小寫下。每分配一次，寫下下一個空閒位址。下一個子網絡由那裡開始。",
    "用範圍檢查重疊，不要只瞄前綴。192.168.10.0 到 .63 不能和 192.168.10.64 相遇。兩個範圍共用一個位址，計劃就是錯的，即使每個遮罩單獨看都合法。"
  ], [
    "VLSM 即係 subnet 唔使一樣大。你由一橛開始，每組只畀佢需要嘅。避免重疊嘅規則係：先分配最大嘅需求。",
    "由 192.168.10.0/24 開始，四組係 50 部主機、20 部、10 部，同埋一條 2 部主機嘅 link。50 部要 /26，62 個可用，block 64。即係 192.168.10.0/26，由 .0 到 .63。20 部要 /27，30 個可用，block 32。下一個空地址係 .64，所以嗰組係 192.168.10.64/27，直到 .95。10 部要 /28，block 16。下一個空係 .96，所以 192.168.10.96/28，直到 .111。2 部要 /30，block 4。下一個空係 .112，所以 192.168.10.112/30，主機係 .113 同 .114，broadcast 係 .115。",
    "你如果先放 /30，你或者仍然做得完，但係你會留低難用嘅洞，而且嗰啲期待先大後細嘅題會錯。未碰 address 之前，先將需求由大到細寫低。每分配一次，寫低下一個空 address。下一個 subnet 由嗰度開始。",
    "用範圍檢查重疊，唔好只瞄 prefix。192.168.10.0 到 .63 唔可以同 192.168.10.64 相遇。兩個範圍共用一個 address，個計劃就係錯，就算每個 mask 單獨睇都合法。"
  ]);

  put("m11s09", [
    "A structured address plan is a map someone else can read next year. The bookshop does not pick 192.168.50.10 for the router just because it was free. Staff is the larger block, 192.168.50.0/27, and the router takes the first usable address, .1. Guests start at the next legal boundary, 192.168.50.32/28, and their router address is .33. The switch SVI takes .2 in the staff block so management sits with the people who run the shop.",
    "Leave room. If you pack every address today, the next till has nowhere to go. Document the network, the mask, the gateway, the broadcast, and which VLAN or room it is. Use the same pattern in every shop: gateway is the first usable, servers or the switch sit in a small reserved range, PCs take the rest.",
    "Separate by role. Staff, guests, and a future till network should not share a subnet just to save a line in the routing table. The router is there so you can write different rules. A guest who receives a staff address by mistake is a design failure, not a clever saving.",
    "The plan is finished when you can answer, without looking at the router, what a new staff PC and a new guest PC must be given. Staff: an address from .3 to .30, mask 255.255.255.224, gateway .1. Guest: an address from .34 to .46, mask 255.255.255.240, gateway .33. .2 is already the switch. .31 and .47 are broadcasts."
  ], [
    "有結構的位址計劃是一張明年仍有人看得懂的地圖。書店不會因為 192.168.50.10 空着就把它給路由器。員工是較大的那一塊，192.168.50.0/27，路由器取第一個可用位址 .1。訪客由下一個合法邊界開始，192.168.50.32/28，他們的路由器位址是 .33。交換器的 SVI 取員工塊裡的 .2，管理就和經營店舖的人在一起。",
    "留位置。如果你今天塞滿每一個位址，下一台收銀機就沒有地方。寫下網絡、遮罩、閘道、廣播，以及它是哪個 VLAN 或哪一間房。每間店用同一個模式：閘道是第一個可用位址，伺服器或交換器坐在一小段保留範圍，電腦用其餘的。",
    "按角色分開。員工、訪客，以及將來的收銀網絡，不應該為了路由表少一行就共用一個子網絡。路由器在那裡，就是讓你可以寫不同的規則。訪客誤拿到員工位址，是設計失敗，不是聰明的節省。",
    "你不用看路由器，也能說出一部新的員工電腦和一部新的訪客電腦必須得到什麼，計劃才算完成。員工：.3 到 .30 的一個位址，遮罩 255.255.255.224，閘道 .1。訪客：.34 到 .46 的一個位址，遮罩 255.255.255.240，閘道 .33。.2 已經是交換器。.31 和 .47 是廣播。"
  ], [
    "有結構嘅地址計劃係一張明年都有人睇得明嘅地圖。書店唔會因為 192.168.50.10 空住就將佢畀部 router。員工係大啲嗰橛，192.168.50.0/27，router 取第一個可用 address .1。訪客由下一個合法邊界開始，192.168.50.32/28，佢哋個 router address 係 .33。Switch 個 SVI 取員工橛入面嘅 .2，管理就同打理鋪頭嘅人一齊。",
    "留位。你如果今日塞滿每一個 address，下一台收銀機就冇地方。寫低網絡、mask、閘道、廣播，同埋佢係邊個 VLAN 或者邊間房。每間店用同一個模式：閘道係第一個可用 address，server 或者 switch 坐一小段保留範圍，電腦用其餘嘅。",
    "按角色分開。員工、訪客，同埋將來嘅收銀網絡，唔應該為咗路由表少一行就共用一個 subnet。Router 喺度，就係等你可以寫唔同規則。訪客誤拿到員工地址，係設計失敗，唔係聰明嘅慳。",
    "你唔使望部 router，都講到一部新員工電腦同一部新訪客電腦必須得到咩，個計劃先至算完成。員工：.3 到 .30 一個 address，mask 255.255.255.224，閘道 .1。訪客：.34 到 .46 一個 address，mask 255.255.255.240，閘道 .33。.2 已經係 switch。.31 同 .47 係廣播。"
  ]);

  put("m12s01", [
    "IPv4 ran out of public space because the internet grew past a 32-bit address. Private addresses and NAT kept homes and shops online by letting many hosts share one public address. That was a workaround. NAT hides the inside address, breaks some end-to-end applications, and makes the router do extra work. It is not the long-term design of the internet.",
    "IPv6 is the long-term answer in this course: 128 bits, so the space is large enough that the plan is to give networks real prefixes again. You still learn NAT later because the world still uses it. In this module the point is why IPv6 exists, not how to configure a translation table.",
    "Routing tables also grew with the workarounds. Summaries help, and IPv6 addressing is built so a provider prefix can be summarised cleanly. You do not need the history essay. You need the contrast: IPv4 space is exhausted, NAT is a temporary share, IPv6 restores a huge unique space.",
    "When a question says which problem IPv6 was designed to solve, say address exhaustion. When it says what NAT does, say many private hosts share a smaller number of public addresses. Do not say NAT is a substitute for every security control."
  ], [
    "IPv4 的公共空間用盡，是因為互聯網長得超過 32 位元位址。私有位址和 NAT 讓很多主機共用一個公共位址，家居和店舖才繼續上網。那是權宜之計。NAT 藏起內部位址，弄壞一些端到端的應用，也讓路由器做額外工作。它不是互聯網的長遠設計。",
    "在這一課，IPv6 是長遠答案：128 位元，空間大到計劃可以再把真正的前綴派給網絡。你稍後仍然要學 NAT，因為世界上仍在用它。這一課題的重點是 IPv6 為什麼存在，不是怎樣設定一張轉換表。",
    "路由表也跟着這些權宜之計變大。匯總有幫助，而 IPv6 的定址本來就讓供應商前綴可以乾淨地匯總。你不需要歷史長文。你需要的對比是：IPv4 空間耗盡，NAT 是暫時的共用，IPv6 恢復一個很大的唯一空間。",
    "題目問 IPv6 是為了解決什麼，答位址耗盡。題目問 NAT 做什麼，答很多私有主機共用較少的公共位址。不要說 NAT 可以取代每一種安全控制。"
  ], [
    "IPv4 嘅公共空間用盡，係因為互聯網大過 32 bit 地址。私有地址同 NAT 等好多部主機共用一個公共地址，屋企同鋪頭先至繼續上網。嗰個係權宜之計。NAT 收起內部地址，整壞一啲端到端嘅應用，亦都令 router 做多嘢。佢唔係互聯網嘅長遠設計。",
    "喺呢一課，IPv6 係長遠答案：128 bit，空間大到個計劃可以再將真正嘅 prefix 派畀網絡。你遲啲仍然要學 NAT，因為世界上仲用緊。呢個課題嘅重點係 IPv6 點解存在，唔係點樣設一張轉換表。",
    "路由表都跟住呢啲權宜之計變大。匯總有幫助，而 IPv6 定址本來就等供應商 prefix 可以乾淨咁匯總。你唔使歷史長文。你要嘅對比係：IPv4 空間耗盡，NAT 係暫時共用，IPv6 恢復一個好大嘅唯一空間。",
    "題目問 IPv6 係為咗解決咩，答地址耗盡。題目問 NAT 做咩，答好多私有主機共用少啲公共地址。唔好話 NAT 可以取代每一種安全控制。"
  ]);

  put("m12s02", [
    "An IPv6 address is eight groups of four hexadecimal digits, 128 bits in all. 2001:0db8:0000:0000:0000:0000:0000:0001 is the long form of a documentation-style address. You may drop leading zeros inside a group, so 0db8 becomes db8 and 0000 becomes 0. You may replace one run of all-zero groups with ::. You may do that once. Doing it twice would make the length ambiguous.",
    "2001:db8::1 is the short form of the address above. The double colon is the hole, not a decoration you can sprinkle. fe80::1 is a link-local with the middle collapsed. ::1 is loopback. :: is the unspecified address, all zeros. 2001:db8::/32 is the documentation prefix. You can write examples with it. You do not advertise it on the real internet as if it were yours.",
    "Read a prefix the same way you read IPv4, except the boundary is in bits and often on a nibble. /64 means the first 64 bits are the prefix and the last 64 bits are the interface ID. That is the normal LAN size, because SLAAC expects it. /128 is one host, like an IPv4 /32.",
    "Compress these three until the rule is automatic. Leading zeros go. One :: only. Eight groups must still be recoverable when you expand it back."
  ], [
    "IPv6 位址是八組、每組四個十六進位數字，一共 128 位元。2001:0db8:0000:0000:0000:0000:0000:0001 是一個文件風格位址的長寫法。你可以去掉一組裡前面的零，所以 0db8 變成 db8，0000 變成 0。你可以將連續的全零組用 :: 代替。只可以做一次。做兩次，長度就會含糊。",
    "2001:db8::1 是上面那個位址的短寫法。雙冒號是那個洞，不是可以隨處撒的裝飾。fe80::1 是中間被收起的鏈路本地。::1 是迴環。:: 是未指定位址，全是零。2001:db8::/32 是文件前綴。你可以用它寫例子。不要把它當成你的前綴，在真正的互聯網上發布。",
    "讀前綴的方法和 IPv4 一樣，只是邊界以位元計，而且常常落在半位元組上。/64 代表前 64 位元是前綴，後 64 位元是介面識別碼。這是正常的區域網大小，因為 SLAAC 期待它。/128 是一部主機，像 IPv4 的 /32。",
    "把這三條壓到變成自動反應。前面的零去掉。:: 只用一次。展開回去時，八組仍然必須還原得到。"
  ], [
    "IPv6 address 係八組、每組四個 hex 數字，一共 128 bit。2001:0db8:0000:0000:0000:0000:0000:0001 係一個文件風格地址嘅長寫法。你可以去掉一組入面前面嘅零，所以 0db8 變 db8，0000 變 0。你可以將連續全零嘅組用 :: 代替。只可以做一次。做兩次，長度就會含糊。",
    "2001:db8::1 係上面嗰個地址嘅短寫法。雙冒號係嗰個洞，唔係可以隨處撒嘅裝飾。fe80::1 係中間被收起嘅 link-local。::1 係 loopback。:: 係未指定地址，全部係零。2001:db8::/32 係文件 prefix。你可以用佢寫例子。唔好將佢當成你嘅 prefix，喺真正嘅互聯網發布。",
    "讀 prefix 嘅方法同 IPv4 一樣，只係邊界用 bit 計，而且成日落喺 nibble 上面。/64 代表頭 64 bit 係 prefix，尾 64 bit 係 interface ID。呢個係正常 LAN 大細，因為 SLAAC 期待佢。/128 係一部主機，好似 IPv4 嘅 /32。",
    "將呢三條壓到變自動反應。前面嘅零去掉。:: 只用一次。展開返去，八組仍然一定要還原到。"
  ]);

  put("m12s03", [
    "IPv6 unicast still means one interface, but the scope of the address changes the name. A global unicast address, a GUA, is routable on the internet. The block you quote is 2000::/3. A link-local address, an LLA, starts with fe80::/10 and never leaves the link. Every IPv6 interface has one. Routers use the LLA as the next hop inside a LAN more often than newcomers expect. A unique local address, often fd00::/8 inside fc00::/7, is the private-style address for inside a organisation. It is not the same as link-local.",
    "There is no broadcast. Multicast, ff00::/8, does that job. ::1 is loopback. :: is unspecified, the address a host uses while it is still asking for one. Anycast uses a unicast-looking address on more than one interface, and routing delivers the packet to the nearest one. You recognise anycast by the description, not by a special prefix in this course.",
    "A host can hold several addresses at once: an LLA, a GUA, maybe a temporary privacy address. That is normal. Seeing fe80 and 2001 on the same interface is not a fault.",
    "Sort by the first digits. 2000 to 3fff: global. fe80: link-local. fd: unique local. ff: multicast. ::1: me."
  ], [
    "IPv6 單播仍然是一個介面，但位址的範圍會改變名稱。全球單播位址 GUA 可以在互聯網上路由。你引用的區塊是 2000::/3。鏈路本地位址 LLA 由 fe80::/10 開始，永不離開這條鏈路。每個 IPv6 介面都有一個。路由器在區域網裡用 LLA 做下一跳，比初學者預期的更常見。唯一本地位址，fc00::/7 裡常見的是 fd00::/8，是機構內部那種私有風格的位址。它和鏈路本地不是同一種。",
    "沒有廣播。多播 ff00::/8 做這份工作。::1 是迴環。:: 是未指定，主機還在索取位址時用的位址。任播把一個看起來像單播的位址放在多於一個介面上，路由把封包送到最近的一個。在這一課，你靠描述認出任播，不是靠一個特別前綴。",
    "一部主機可以同時持有幾個位址：一個 LLA、一個 GUA，也許還有一個臨時的私隱位址。這是正常的。同一個介面上看見 fe80 和 2001，不是故障。",
    "用開頭的數字分類。2000 到 3fff：全球。fe80：鏈路本地。fd：唯一本地。ff：多播。::1：我自己。"
  ], [
    "IPv6 unicast 仍然係一個介面，但係個 address 嘅範圍會改個名。Global unicast address，GUA，可以喺互聯網路由。你引用嘅區塊係 2000::/3。Link-local address，LLA，由 fe80::/10 開始，永遠唔離開呢條 link。每個 IPv6 介面都有一個。Router 喺 LAN 入面用 LLA 做下一跳，多過初學者估。Unique local address，fc00::/7 入面常見 fd00::/8，係機構內部嗰種私有風格地址。佢同 link-local 唔係同一種。",
    "冇 broadcast。Multicast ff00::/8 做呢份工。::1 係 loopback。:: 係未指定，部主機仲喺度要地址嗰陣用。Anycast 任播將一個睇落似 unicast 嘅 address 放喺多過一個介面，路由將個 packet 送到最近嗰個。喺呢一課，你靠描述認出 anycast，唔係靠一個特別 prefix。",
    "一部主機可以同時持有幾個 address：一個 LLA、一個 GUA，或者仲有一個臨時私隱地址。呢個係正常。同一個介面見到 fe80 同 2001，唔係故障。",
    "用開頭啲數字分類。2000 到 3fff：global。fe80：link-local。fd：unique local。ff：multicast。::1：我自己。"
  ]);

  put("m12s04", [
    "A router will not forward IPv6 until you enable it. The global command is ipv6 unicast-routing. Without it, the interfaces can still have addresses, and the router will not behave as an IPv6 router. Then you configure the interface. A global address looks like ipv6 address 2001:db8:acad:1::1/64. A link-local you chose yourself is ipv6 address fe80::1 link-local. no shutdown still matters. IPv6 does not rescue a shut interface.",
    "A PC that is configured by hand needs three things, just as in IPv4: its own global address, the prefix length, and a default gateway. The gateway is often the router’s link-local address, not the router’s global address. That surprises people who copy the IPv4 habit of using the router’s LAN address. Both can work if the address is on-link. The design you should recognise uses the LLA as the gateway.",
    "Static means you typed it and you must document it. It does not depend on a Router Advertisement. It also does not fix a wrong prefix. 2001:db8:acad:1::10/64 and a gateway of fe80::1 are in the same conversation only if fe80::1 is on that link. The LLA is always on the link. The GUA must match the prefix you intended.",
    "Show commands follow the version. show ipv6 interface brief shows the addresses and whether the line is up. show ipv6 route shows connected, local, and static IPv6 routes. Do not type show ip route and then say IPv6 is broken."
  ], [
    "你啟用之前，路由器不會轉發 IPv6。全域指令是 ipv6 unicast-routing。沒有它，介面仍然可以有位址，路由器卻不會表現成一部 IPv6 路由器。然後你設定介面。全球位址像 ipv6 address 2001:db8:acad:1::1/64。你自己選的鏈路本地是 ipv6 address fe80::1 link-local。no shutdown 仍然要。IPv6 救不了一個被關閉的介面。",
    "人手設定的電腦需要三樣東西，和 IPv4 一樣：自己的全球位址、前綴長度，以及預設閘道。閘道常常是路由器的鏈路本地位址，不是路由器的全球位址。習慣了用路由器區域網位址的人會覺得意外。只要位址在鏈路上，兩種都可以工作。你應該認得的設計，是用 LLA 做閘道。",
    "靜態是說你打了進去，而且你必須寫下來。它不依賴路由器通告。它也修不好一個錯誤的前綴。2001:db8:acad:1::10/64 和閘道 fe80::1 只有在 fe80::1 位於那條鏈路時，才是同一段對話。LLA 永遠在鏈路上。GUA 必須符合你想要的前綴。",
    "顯示指令跟版本走。show ipv6 interface brief 顯示位址和線路是否 up。show ipv6 route 顯示直連、本地和靜態的 IPv6 路由。不要打 show ip route，然後說 IPv6 壞了。"
  ], [
    "你未啟用之前，router 唔會轉發 IPv6。全域指令係 ipv6 unicast-routing。冇佢，個介面仍然可以有 address，部 router 卻唔會表現成一部 IPv6 router。然後你設個介面。全球地址好似 ipv6 address 2001:db8:acad:1::1/64。你自己揀嘅 link-local 係 ipv6 address fe80::1 link-local。no shutdown 仍然要。IPv6 救唔到一個被關嘅介面。",
    "人手設嘅電腦要三樣嘢，同 IPv4 一樣：自己個 global address、prefix length，同埋 default gateway。個閘道成日係部 router 嘅 link-local address，唔係佢個 global address。慣咗用 router 個 LAN address 嘅人會覺得意外。只要個 address 喺條 link 上，兩種都可以行。你應該認得嘅設計，係用 LLA 做閘道。",
    "靜態即係你打咗入去，而且你一定要寫低。佢唔依賴 router advertisement。佢亦都修唔好一個錯嘅 prefix。2001:db8:acad:1::10/64 同閘道 fe80::1，只有 fe80::1 喺嗰條 link 上面，先至係同一段對話。LLA 永遠喺條 link。GUA 一定要符合你想要嘅 prefix。",
    "顯示指令跟版本走。show ipv6 interface brief 顯示 address 同條線係咪 up。show ipv6 route 顯示直連、本地同靜態嘅 IPv6 路由。唔好打 show ip route，然後話 IPv6 壞咗。"
  ]);

  put("m12s05", [
    "SLAAC lets a host build its own global address from a Router Advertisement. The router sends the prefix, normally a /64, and the A flag, the autonomous flag, says the host may configure itself. The host invents the last 64 bits, the interface ID, and combines them with the prefix. It then runs duplicate address detection. No DHCPv6 server is required for the address itself.",
    "One way to invent those 64 bits is EUI-64, built from the MAC address. Take 00:1A:2B:3C:4D:5E. Split it in half and insert FFFE in the middle: 001A:2BFF:FE3C:4D5E. Then flip the seventh bit, the U/L bit. The first octet 00000000 becomes 00000010, which is 02. The interface ID is 021A:2BFF:FE3C:4D5E. On prefix 2001:db8:acad:1::/64 the address is 2001:db8:acad:1:021A:2BFF:FE3C:4D5E. Many modern hosts use a random interface ID instead, for privacy. Both are SLAAC. The exam still wants the EUI-64 steps.",
    "The other flags change the story. The M flag, managed, tells the host to get an address from stateful DHCPv6. The O flag, other configuration, tells the host that DNS and similar options come from stateless DHCPv6 even if the address came from SLAAC. A means the prefix may be used for SLAAC. You can have SLAAC for the address and DHCPv6 only for DNS. That combination is normal.",
    "Remember the letters. A: build it yourself. M: DHCPv6 gives the address. O: DHCPv6 gives the extras. And the prefix on the LAN is a /64 or SLAAC does not have 64 host bits to fill."
  ], [
    "SLAAC 讓主機根據路由器通告建立自己的全球位址。路由器送出前綴，通常是 /64，而 A 旗標，即自主旗標，表示主機可以自己設定。主機發明最後 64 位元，也就是介面識別碼，再和前綴拼起來。然後它做重複位址偵測。位址本身不需要 DHCPv6 伺服器。",
    "發明這 64 位元的一種方法是 EUI-64，由 MAC 位址砌成。取 00:1A:2B:3C:4D:5E。分成兩半，中間插入 FFFE：001A:2BFF:FE3C:4D5E。然後翻轉第七個位元，即 U/L 位元。第一個八位元組 00000000 變成 00000010，即 02。介面識別碼是 021A:2BFF:FE3C:4D5E。前綴 2001:db8:acad:1::/64 的位址就是 2001:db8:acad:1:021A:2BFF:FE3C:4D5E。很多現代主機為了私隱改用隨機介面識別碼。兩種都是 SLAAC。考試仍然要 EUI-64 的步驟。",
    "其他旗標會改變故事。M 旗標，受管理，叫主機向有狀態的 DHCPv6 取位址。O 旗標，其他設定，叫主機即使位址來自 SLAAC，DNS 之類的選項仍向無狀態 DHCPv6 索取。A 代表這個前綴可以用來做 SLAAC。位址用 SLAAC、只有 DNS 用 DHCPv6，這個組合是正常的。",
    "記住字母。A：自己砌。M：DHCPv6 給位址。O：DHCPv6 給其餘項目。而且區域網上的前綴要是 /64，SLAAC 才有 64 個主機位元可以填。"
  ], [
    "SLAAC 等部主機根據 router advertisement 起自己個 global address。Router 送個 prefix，通常係 /64，而 A flag，即 autonomous flag，話部主機可以自己設。部主機發明最後 64 bit，即係 interface ID，再同 prefix 拼埋。然後佢做 duplicate address detection。個 address 本身唔使 DHCPv6 server。",
    "發明呢 64 bit 嘅一種方法係 EUI-64，由 MAC address 砌。取 00:1A:2B:3C:4D:5E。一分為二，中間插入 FFFE：001A:2BFF:FE3C:4D5E。然後反轉第七個 bit，即 U/L bit。第一個 octet 00000000 變 00000010，即係 02。Interface ID 係 021A:2BFF:FE3C:4D5E。Prefix 2001:db8:acad:1::/64 嘅 address 就係 2001:db8:acad:1:021A:2BFF:FE3C:4D5E。好多現代主機為咗私隱改用隨機 interface ID。兩種都係 SLAAC。考試仍然要 EUI-64 嘅步驟。",
    "其他旗會改個故事。M flag，managed，叫部主機向 stateful DHCPv6 攞 address。O flag，other configuration，叫部主機就算 address 嚟自 SLAAC，DNS 呢類選項仍然向 stateless DHCPv6 要。A 代表呢個 prefix 可以用嚟做 SLAAC。地址用 SLAAC、淨係 DNS 用 DHCPv6，呢個組合係正常。",
    "記住啲字母。A：自己砌。M：DHCPv6 畀地址。O：DHCPv6 畀其餘項目。而且 LAN 上面個 prefix 要係 /64，SLAAC 先至有 64 個 host bit 可以填。"
  ]);

  put("m12s06", [
    "A link-local address appears by itself. You do not need a router advertisement and you do not need DHCPv6. As soon as IPv6 is enabled on an interface, the device builds an fe80::/10 address. It can build the interface ID with EUI-64 or with a random number, then it runs duplicate address detection. The address is ready for talking to neighbors on that one link.",
    "You may also type one, which is what you did with ipv6 address fe80::1 link-local. Operators do that on routers so the gateway is short enough to say out loud. If you type one that is already in use, DAD fails and you must pick another. fe80::1 on two routers of the same LAN is a duplicate, not a convenience.",
    "An LLA is never routed. A packet whose destination is fe80:: something stays on the link. That is why it is a good next hop: the next hop is always on the link by definition. It is a bad address to put in a public DNS record or to give a friend in another shop.",
    "If show ipv6 interface brief lists fe80 and nothing global, the interface is alive and SLAAC or static GUA has not succeeded. Do not tell the user that IPv6 is off. Tell them the link-local half is up and the global half is missing."
  ], [
    "鏈路本地位址會自己出現。你不需要路由器通告，也不需要 DHCPv6。介面一啟用 IPv6，設備就建立一個 fe80::/10 位址。它可以用 EUI-64 或隨機數建立介面識別碼，然後做重複位址偵測。這個位址就可以和這一條鏈路上的鄰居說話。",
    "你也可以親手打一個，就是 ipv6 address fe80::1 link-local 那一種。管理員在路由器上這樣做，是為了閘道短得可以說出口。如果你打的那個已經有人用，DAD 會失敗，你必須另揀。同一個區域網上兩部路由器都是 fe80::1，那是重複，不是方便。",
    "LLA 永不被路由。目的地是 fe80:: 甚麼的封包留在鏈路上。所以它適合作下一跳：按定義，下一跳永遠在鏈路上。它不適合放進公共 DNS，也不適合給另一間店的朋友。",
    "如果 show ipv6 interface brief 列出 fe80，卻沒有全球位址，介面是活的，SLAAC 或靜態 GUA 還沒有成功。不要告訴用戶 IPv6 關了。告訴他們鏈路本地那一半是好的，全球那一半不見了。"
  ], [
    "Link-local address 會自己出現。你唔使 router advertisement，亦唔使 DHCPv6。個介面一啟用 IPv6，部機就起一個 fe80::/10 address。佢可以用 EUI-64 或者隨機數起 interface ID，然後做 duplicate address detection。呢個 address 就可以同呢一條 link 上嘅鄰居講嘢。",
    "你亦可以親手打一個，就係 ipv6 address fe80::1 link-local 嗰種。管理員喺 router 咁做，係為咗個閘道短到講得出口。你打嗰個如果已經有人用，DAD 會失敗，你一定要另揀。同一個 LAN 兩部 router 都係 fe80::1，嗰個係重複，唔係方便。",
    "LLA 永遠唔被路由。目的地係 fe80:: 乜嘢嘅 packet 留喺條 link。所以佢適合作下一跳：按定義，下一跳永遠喺條 link。佢唔適合放落公共 DNS，亦唔適合畀另一間店嘅朋友。",
    "如果 show ipv6 interface brief 列出 fe80，但係冇 global address，個介面係生嘅，SLAAC 或者靜態 GUA 未成功。唔好話用戶 IPv6 關咗。話佢哋 link-local 嗰半係好嘅，global 嗰半唔見咗。"
  ]);

  put("m12s07", [
    "IPv6 multicast addresses start with ff. The next digits say the scope and the flags, and the rest say the group. You need two groups by heart. ff02::1 is all nodes on the link. ff02::2 is all routers on the link. A Router Advertisement goes toward the first. A Router Solicitation goes toward the second. Scope 2, the 2 in ff02, means link-local. It does not cross a router.",
    "Neighbor Discovery does not shout at ff02::1 for every MAC lookup. It uses a solicited-node multicast built from the last 24 bits of the target address. The prefix of that group is ff02::1:ff00:0/104. Only hosts that hold an address ending in those bits join the group. That is quieter than an IPv4 ARP broadcast, which woke every host.",
    "A well-known multicast is assigned. A solicited-node multicast is calculated. You will not calculate a long one on every question. You will recognise ff02::1, ff02::2, and the idea that there is no broadcast address to fall back on.",
    "If a question says every IPv6 device on the link must hear it, answer ff02::1. If it says only the routers, answer ff02::2. If it says the neighbor lookup, answer solicited-node multicast, not broadcast."
  ], [
    "IPv6 多播位址由 ff 開始。後面的數字說明範圍和旗標，其餘說明組別。你要熟記兩組。ff02::1 是鏈路上的所有節點。ff02::2 是鏈路上的所有路由器。路由器通告朝第一組走。路由器請求朝第二組走。範圍 2，即 ff02 裡的 2，代表鏈路本地。它不跨越路由器。",
    "鄰居發現不是每次查 MAC 都向 ff02::1 大叫。它用目標位址最後 24 位元砌一個被請求節點多播。那組的前綴是 ff02::1:ff00:0/104。只有持有以那些位元結尾的位址的主機才加入該組。這比 IPv4 的 ARP 廣播安靜，因為 ARP 會叫醒每一部主機。",
    "周知多播是分配的。被請求節點多播是計算的。你不會每題都計算一條很長的。你會認得 ff02::1、ff02::2，以及沒有一個廣播位址可以退回去用。",
    "題目說鏈路上每部 IPv6 設備都必須聽見，答 ff02::1。題目說只有路由器，答 ff02::2。題目說查找鄰居，答被請求節點多播，不要答廣播。"
  ], [
    "IPv6 multicast address 由 ff 開始。後面啲數字話範圍同旗，其餘話個組。你要熟兩組。ff02::1 係條 link 上所有節點。ff02::2 係條 link 上所有 router。Router advertisement 朝第一組走。Router solicitation 朝第二組走。Scope 2，即 ff02 入面個 2，代表 link-local。佢唔跨 router。",
    "Neighbor Discovery 唔係每次查 MAC 都向 ff02::1 大叫。佢用目標 address 最後 24 bit 砌一個 solicited-node multicast。嗰組嘅 prefix 係 ff02::1:ff00:0/104。只有持有以嗰啲 bit 結尾嘅 address 嘅主機先加入該組。呢個比 IPv4 嘅 ARP 廣播靜，因為 ARP 會叫醒每部主機。",
    "Well-known multicast 係分配嘅。Solicited-node multicast 係計出嚟嘅。你唔會每題計一條好長嘅。你會認得 ff02::1、ff02::2，同埋冇一個廣播 address 可以退返去用。",
    "題目話條 link 上每部 IPv6 設備都要聽見，答 ff02::1。題目話淨係 router，答 ff02::2。題目話搵鄰居，答 solicited-node multicast，唔好答 broadcast。"
  ]);

  put("m12s08", [
    "Subnetting IPv6 is mostly about the bits between the provider prefix and the /64 you give each LAN. You do not subtract 2. There is no broadcast address eating the last number, and the space is too large for that old habit to matter. A LAN gets a /64 because SLAAC fills 64 bits of interface ID. If you hand a LAN a /80, many hosts will not complete SLAAC the way the lesson expects.",
    "An ISP that gives you 2001:db8:acad::/56 has already fixed 56 bits. A /64 fixes 64 bits. The difference is 8 bits, and 2 to the power 8 is 256. So a /56 contains 256 LANs of /64. The subnet bits are those 8 bits. You can number the LANs 2001:db8:acad:0000::/64, then :0001::/64, and onward. The interface ID is the last half and is not your subnet number.",
    "Nibble boundaries keep the hex readable. /48, /52, /56, and /60 move one hex digit at a time. /56 into /64 moves two hex digits, the 8 bits you just counted. If a question asks how many /64s are in a /48, the difference is 16 bits, which is 65536. Difference in bits, then 2 to that power. No minus 2.",
    "The bookshop in IPv6 would still be two LANs. Staff might be 2001:db8:cafe:1::/64 and guests 2001:db8:cafe:2::/64, if the shop held 2001:db8:cafe::/56. The router addresses could be ::1 in each, and the gateway announced to hosts could still be the router’s link-local. The structure is the same story as 192.168.50.0 and 192.168.50.32. Only the spelling changed."
  ], [
    "IPv6 劃分子網絡，主要是處理供應商前綴和你派給每個區域網的 /64 之間那些位元。你不用減 2。沒有廣播位址吃掉最後一個號碼，空間也大到那個舊習慣不再重要。區域網拿 /64，是因為 SLAAC 要填 64 位元的介面識別碼。你如果把 /80 交給區域網，很多主機就不會按這一課所期待的方式完成 SLAAC。",
    "互聯網供應商給你 2001:db8:acad::/56，已經固定了 56 個位元。/64 固定 64 個位元。相差 8 個位元，2 的 8 次方是 256。所以一個 /56 包含 256 個 /64 區域網。子網絡位元就是那 8 個。你可以把區域網編成 2001:db8:acad:0000::/64，然後 :0001::/64，如此類推。介面識別碼是後半，不是你的子網絡號碼。",
    "落在半位元組邊界，十六進制才讀得順。/48、/52、/56、/60 每次移動一個十六進位數字。/56 到 /64 移動兩個十六進位數字，就是你剛數的 8 個位元。題目問一個 /48 裡有多少個 /64，相差 16 個位元，即 65536。先算位元差，再取 2 的次方。不要減 2。",
    "書店的 IPv6 仍然是兩個區域網。如果店舖持有 2001:db8:cafe::/56，員工可以是 2001:db8:cafe:1::/64，訪客可以是 2001:db8:cafe:2::/64。路由器位址可以是各網的 ::1，向主機宣布的閘道仍然可以是路由器的鏈路本地。結構和 192.168.50.0 與 192.168.50.32 是同一個故事。變的只是寫法。"
  ], [
    "IPv6 subnetting 主要係處理供應商 prefix 同你派畀每個 LAN 嘅 /64 之間嗰啲 bit。你唔使減 2。冇廣播 address 食咗最後一個號碼，空間亦大到嗰個舊習慣唔再緊要。LAN 拿 /64，係因為 SLAAC 要填 64 bit 嘅 interface ID。你如果將 /80 交畀個 LAN，好多主機就唔會按呢一課期待嘅方式完成 SLAAC。",
    "ISP 畀你 2001:db8:acad::/56，已經固定咗 56 個 bit。/64 固定 64 個 bit。相差 8 個 bit，2 嘅 8 次方係 256。所以一個 /56 包含 256 個 /64 LAN。Subnet bit 就係嗰 8 個。你可以將 LAN 編成 2001:db8:acad:0000::/64，跟住 :0001::/64，如此類推。Interface ID 係後半，唔係你個 subnet 號碼。",
    "落喺 nibble 邊界，hex 先至讀得順。/48、/52、/56、/60 每次移動一個 hex 數字。/56 去 /64 移動兩個 hex 數字，就係你剛數嘅 8 個 bit。題目問一個 /48 入面有幾多個 /64，相差 16 個 bit，即係 65536。先算 bit 差，再取 2 嘅次方。唔好減 2。",
    "書店嘅 IPv6 仍然係兩個 LAN。如果鋪頭持有 2001:db8:cafe::/56，員工可以係 2001:db8:cafe:1::/64，訪客可以係 2001:db8:cafe:2::/64。Router address 可以係各網嘅 ::1，向主機宣布嘅閘道仍然可以係 router 嘅 link-local。結構同 192.168.50.0 同 192.168.50.32 係同一個故事。變嘅只係寫法。"
  ]);

  put("m13s01", [
    "ICMP is the messenger for IP. It does not carry the user’s web page. It carries news about the delivery: I am here, I cannot get there, the packet lived too long. IPv4 uses ICMP. IPv6 uses ICMPv6, which also carries Neighbor Discovery. The protocol number for IPv4 ICMP is 1. It is not TCP and it is not UDP, so it has no port 80 and no port 53.",
    "The messages you must name are few. Echo Request is type 8 and Echo Reply is type 0. That pair is ping. Destination Unreachable says the router or the host could not deliver the packet. Time Exceeded says the TTL hit zero, which is what traceroute listens for. For IPv6, Echo Request is type 128 and Echo Reply is type 129. Do not reuse 8 and 0 on an IPv6 question.",
    "A destination unreachable can mean different things: no route, the port is closed, or an administratively blocked path. The type tells you the family. The code tells you which problem. In this course, knowing the name is enough. You are not decoding a capture bit by bit.",
    "Pair them. Ping: 8 and 0 on IPv4, 128 and 129 on IPv6. TTL expired: Time Exceeded. No path: Destination Unreachable. Neighbor Discovery rides inside ICMPv6, not inside an IPv6 version of ARP."
  ], [
    "ICMP 是 IP 的信使。它不運用戶的網頁。它運關於送達的消息：我在這裡、我到不了那裡、這個封包活得太久。IPv4 用 ICMP。IPv6 用 ICMPv6，鄰居發現也搭在裡面。IPv4 ICMP 的協定號碼是 1。它不是 TCP，也不是 UDP，所以沒有埠 80，也沒有埠 53。",
    "你必須叫得出的訊息很少。Echo Request 是類型 8，Echo Reply 是類型 0。這一對就是 ping。目的地無法到達是說路由器或主機送不了這個封包。逾時是說 TTL 到了零，traceroute 聽的就是這個。IPv6 的 Echo Request 是類型 128，Echo Reply 是類型 129。不要在 IPv6 題目上再用 8 和 0。",
    "目的地無法到達可以有不同意思：沒有路由、埠關了，或路徑被管理政策擋住。類型告訴你是哪一家。代碼告訴你是哪一個問題。這一課知道名字就夠。你不是逐個位元解讀抓包。",
    "配對。Ping：IPv4 是 8 和 0，IPv6 是 128 和 129。TTL 用盡：逾時。沒有路徑：目的地無法到達。鄰居發現搭在 ICMPv6 裡，不是搭在一個 IPv6 版的 ARP 裡。"
  ], [
    "ICMP 係 IP 嘅信差。佢唔運用戶個網頁。佢運關於送到嘅消息：我喺度、我去唔到嗰度、呢個 packet 活得太耐。IPv4 用 ICMP。IPv6 用 ICMPv6，Neighbor Discovery 都搭喺入面。IPv4 ICMP 嘅 protocol number 係 1。佢唔係 TCP，亦唔係 UDP，所以冇 port 80，亦冇 port 53。",
    "你一定要叫得出嘅訊息好少。Echo Request 係 type 8，Echo Reply 係 type 0。呢一對就係 ping。Destination Unreachable 係話 router 或者主機送唔到呢個 packet。Time Exceeded 係話 TTL 去到零，traceroute 聽嘅就係呢個。IPv6 嘅 Echo Request 係 type 128，Echo Reply 係 type 129。唔好喺 IPv6 題目再用 8 同 0。",
    "Destination unreachable 可以有唔同意思：冇路由、個 port 關咗，或者條路被管理政策擋住。Type 話你知係邊一家。Code 話你知係邊一個問題。呢一課知道個名就夠。你唔係逐個 bit 解讀封包。",
    "配對。Ping：IPv4 係 8 同 0，IPv6 係 128 同 129。TTL 用盡：Time Exceeded。冇路：Destination Unreachable。Neighbor Discovery 搭喺 ICMPv6 入面，唔係搭喺一個 IPv6 版嘅 ARP 入面。"
  ]);

  put("m13s02", [
    "Ping asks one question: will this address answer before I give up? You send an echo request and wait for an echo reply. A reply with a time means the path works in both directions and you have a round-trip number. A star, or request timed out, means you heard nothing before the wait ended. Silence is not a diagram of which cable snapped. A filter can drop the reply while the user traffic still flows, or the other way around.",
    "Test from near to far, or you will chase the wrong half of the path. Ping your own address. Ping another host in your subnet. Ping your default gateway. Ping a numeric address beyond the gateway, such as a public address you are allowed to test. Only then ping a name. If 8.8.8.8 answers and the name does not, the path is fine and DNS is the fault. If the gateway answers and the public address does not, the fault is beyond your LAN, or the outbound route.",
    "Traceroute, or tracert on Windows, sends probes with TTL 1, then 2, then 3. Each router that decrements the TTL to zero can answer with Time Exceeded, and that answer becomes one line of hops. A line of stars means that hop stayed quiet. It does not prove the hop is down. Later hops may still answer. The last answering hop is the edge of what you can see, not always the location of the break.",
    "Write the order on the scrap paper before a troubleshooting question. Self, neighbour, gateway, numeric far address, name. Then traceroute if you need the hop where the replies stop. Bring the bookshop into it: staff PC pings 192.168.50.1, then a guest address 192.168.50.40, then a public address, then a name."
  ], [
    "Ping 問一個問題：這個位址會不會在我放棄之前回答？你送出 echo request，等候 echo reply。有時間的回覆代表路徑兩個方向都通，而且你有一個往返時間。星號或 request timed out 代表等候結束前你什麼都沒聽見。沉默不是一張哪條線斷了的圖。過濾器可以丟掉回覆而用戶流量仍然通過，也可以相反。",
    "由近到遠測試，否則你會追錯半條路徑。Ping 自己的位址。Ping 同一個子網絡的另一部主機。Ping 預設閘道。Ping 閘道以外的一個數字位址，例如一個你獲准測試的公共位址。最後才 ping 名稱。如果 8.8.8.8 有回應而名稱沒有，路徑是好的，故障是 DNS。如果閘道有回應而公共位址沒有，故障在區域網以外，或在出去的路由。",
    "Traceroute，Windows 上是 tracert，送出 TTL 為 1、然後 2、然後 3 的探測。每部把 TTL 減到零的路由器都可以用逾時訊息回答，那個回答就變成一行跳數。一行星號代表那一跳保持沉默。它不證明那一跳壞了。後面的跳可能仍然回答。最後一個有回答的跳是你看得見的邊緣，不一定是斷點的位置。",
    "做排錯題之前，把次序寫在草稿紙上。自己、鄰居、閘道、遠處的數字位址、名稱。如果你需要知道回覆在哪一跳停下，再用 traceroute。把書店放進去：員工電腦 ping 192.168.50.1，然後 ping 訪客位址 192.168.50.40，然後 ping 一個公共位址，然後 ping 一個名稱。"
  ], [
    "Ping 問一個問題：呢個 address 會唔會喺我放棄之前答？你送 echo request，等 echo reply。有時間嘅回覆代表條路兩個方向都通，而且你有一個往返時間。星星或者 request timed out 代表等到完都冇聽見。沉默唔係一張邊條線斷咗嘅圖。個 filter 可以掉咗個 reply 而用戶流量仍然過到，亦可以相反。",
    "由近到遠測試，如果唔係你會追錯半條路。Ping 自己個 address。Ping 同一個 subnet 另一部主機。Ping default gateway。Ping 閘道外面一個數字 address，好似一個你獲准測試嘅公共地址。最後先至 ping 個名。如果 8.8.8.8 有回應而個名冇，條路係好嘅，故障係 DNS。如果閘道有回應而公共地址冇，故障喺 LAN 外面，或者喺出去嗰條路由。",
    "Traceroute，Windows 上面係 tracert，送 TTL 等於 1、跟住 2、跟住 3 嘅探測。每部將 TTL 減到零嘅 router 都可以用 time exceeded 答，嗰個答案就變一行 hop。一行星星代表嗰一跳保持沉默。佢唔證明嗰一跳壞咗。後面嘅 hop 可能仍然答。最後一個有答嘅 hop 係你睇得到嘅邊緣，唔一定係斷點嘅位置。",
    "做排錯題之前，將次序寫喺草紙。自己、鄰居、閘道、遠處嘅數字 address、個名。你如果要知道回應喺邊一跳停，再用 traceroute。將書店放埋去：員工電腦 ping 192.168.50.1，跟住 ping 訪客 address 192.168.50.40，跟住 ping 一個公共地址，跟住 ping 一個名。"
  ]);
})();

window.CCNA_MODULES = window.CCNA_MODULES || [];
window.CCNA_MODULES.push({
  id: "m10",
  num: 10,
  group: 3,
  title: { en: "Basic Router Configuration", zh: "路由器基本設定" },
  objective: { en: "Implement initial settings on a router and end devices.", zh: "在路由器和終端上實施初始設定。" },
  labs: [
    { id: "m10l1", en: "Configure a router with a hostname, enable secret, SSH, and two LAN interfaces. Ping from a PC on each LAN to the other LAN.", zh: "設定路由器的主機名稱、enable secret、SSH 和兩個區域網介面。從每個區域網的電腦 ping 另一個區域網。" }
  ],
  sections: [
    {
      id: "m10s01",
      title: { en: "Configure Initial Router Settings", zh: "設定路由器初始值" },
      objective: { en: "Configure initial settings on a Cisco IOS router.", zh: "在 Cisco IOS 路由器上設定初始值。" },
      diagram: "router",
      caption: { en: "A router needs a name, protection, and remote access before the interfaces matter.", zh: "在介面之前，路由器需要名稱、保護和遠端存取。" },
      examTerms: [{ en: "enable secret", zh: "enable secret" }, { en: "login local", zh: "login local" }, { en: "RSA key", zh: "RSA 金鑰" }],
      blocks: [
        { type: "p", en: "Initial router setup looks like switch setup, with one important addition: SSH needs a hostname, a domain name, and an RSA key before the VTY lines can accept it.", zh: "路由器的初始設定和交換器相似，但有一項重要補充：SSH 需要主機名稱、網域名稱和 RSA 金鑰，VTY 線路才能接受它。" },
        { type: "cli", title: { en: "Initial router and SSH", zh: "路由器初始設定與 SSH" }, text: "enable\nconfigure terminal\nhostname R1\nenable secret class\nservice password-encryption\nbanner motd #Authorized access only.#\nip domain-name lab.local\ncrypto key generate rsa\nusername admin secret class\nline console 0\npassword cisco\nlogin\nlogging synchronous\nexit\nline vty 0 4\nlogin local\ntransport input ssh\nexit\nip ssh version 2" },
        { type: "ul", items: [
          { en: "crypto key generate rsa will fail until both hostname and ip domain-name are set. Use a modulus of at least 1024 in modern practice; 2048 is better.", zh: "在設定 hostname 和 ip domain-name 之前，crypto key generate rsa 會失敗。現代練習至少使用 1024 的模數，2048 更好。" },
          { en: "transport input ssh refuses Telnet. login local uses the username database.", zh: "transport input ssh 會拒絕 Telnet。login local 使用用戶名稱資料庫。" },
          { en: "The banner, enable secret, and service password-encryption have the same meaning as on a switch.", zh: "橫幅、enable secret 和 service password-encryption 的意思和交換器上一樣。" },
          { en: "Lab passwords in the example are weak on purpose. Replace them in any real network.", zh: "例子中的實驗密碼是故意薄弱的。在任何真實網絡都要換掉。" }
        ]},
        { type: "callout", kind: "exam", en: "The usual missing command when SSH will not start is ip domain-name or crypto key generate rsa.", zh: "SSH 無法啟動時，最常見缺少的是 ip domain-name 或 crypto key generate rsa。" }
      ],
      quiz: [
        { id: "m10s01q1", type: "mc", q: { en: "Which pair is required before an RSA key can be generated for SSH?", zh: "在產生 SSH 用的 RSA 金鑰之前，需要哪一對設定？" }, options: [
          { id: "a", en: "hostname and ip domain-name", zh: "hostname 和 ip domain-name" },
          { id: "b", en: "Only a crossover cable", zh: "只需要一條交叉線" },
          { id: "c", en: "A MAC address table", zh: "一張 MAC 位址表" },
          { id: "d", en: "IPv6 multicast ff02::1 only", zh: "只需要 IPv6 多播 ff02::1" }
        ], answer: "a", why: { en: "The key pair is labeled with the hostname and domain name. Without them, key generation cannot complete.", zh: "金鑰對用主機名稱和網域名稱來標識。沒有它們，金鑰產生無法完成。" } },
        { id: "m10s01q2", type: "mc", q: { en: "Which line command accepts SSH and refuses Telnet?", zh: "哪一條線路指令會接受 SSH 並拒絕 Telnet？" }, options: [
          { id: "a", en: "transport input ssh", zh: "transport input ssh" },
          { id: "b", en: "transport input telnet", zh: "transport input telnet" },
          { id: "c", en: "no shutdown", zh: "no shutdown" },
          { id: "d", en: "description LAN", zh: "description LAN" }
        ], answer: "a", why: { en: "transport input ssh limits VTY access to SSH. transport input telnet would do the opposite of what you want.", zh: "transport input ssh 把 VTY 存取限制為 SSH。transport input telnet 會做成相反的結果。" } },
        { id: "m10s01q3", type: "short", q: { en: "Which command creates a local user named admin with a secret password?", zh: "哪一條指令會建立名為 admin、並使用 secret 密碼的本地用戶？" }, model: { en: "username admin secret class", zh: "username admin secret class" }, keywords: [["username"], ["secret"]], why: { en: "username name secret password stores a hashed local user. login local on VTY then uses it.", zh: "username 名稱 secret 密碼會儲存一個經過雜湊的本地用戶。VTY 上的 login local 會使用它。" } }
      ]
    },
    {
      id: "m10s02",
      title: { en: "Configure Interfaces", zh: "設定介面" },
      objective: { en: "Configure two active interfaces on a Cisco IOS router.", zh: "在 Cisco IOS 路由器上設定兩個啟動的介面。" },
      diagram: "router",
      caption: { en: "Each router interface is in a different network and is shut down until you enable it.", zh: "每個路由器介面屬於不同網絡，而且在你啟用之前是關閉的。" },
      examTerms: [{ en: "no shutdown", zh: "no shutdown" }, { en: "description", zh: "描述" }, { en: "show ip interface brief", zh: "show ip interface brief" }],
      blocks: [
        { type: "p", en: "Router interfaces are administratively down by default. A switch access port is usually not. Forgetting no shutdown is one of the most common reasons a new router LAN does not pass traffic.", zh: "路由器介面預設是管理性關閉。交換器的接入埠通常不是。忘記 no shutdown，是新路由器區域網不通的最常見原因之一。" },
        { type: "cli", title: { en: "Two LAN interfaces", zh: "兩個區域網介面" }, text: "interface GigabitEthernet0/0/0\ndescription Staff LAN\nip address 192.168.50.1 255.255.255.224\nno shutdown\ninterface GigabitEthernet0/0/1\ndescription Guest LAN\nip address 192.168.50.33 255.255.255.240\nno shutdown\nend\nshow ip interface brief" },
        { type: "ul", items: [
          { en: "Each interface needs an address in a different network. Overlapping interface addresses will not work.", zh: "每個介面需要一個位於不同網絡的位址。重疊的介面位址不能工作。" },
          { en: "description is a label for humans. It does not change forwarding, and it saves the next person from guessing.", zh: "description 是給人看的標籤。它不改變轉發，但可以讓下一個人不用猜測。" },
          { en: "show ip interface brief should show up/up. The first up is Layer 1. The second up is Layer 2. administratively down means shutdown is still configured.", zh: "show ip interface brief 應顯示 up/up。第一個 up 是第 1 層。第二個 up 是第 2 層。administratively down 代表仍然設定了 shutdown。" },
          { en: "A down/down interface may have no cable or no device at the other end.", zh: "down/down 的介面可能沒有接線，或另一端沒有設備。" },
          { en: "Save with copy running-config startup-config after the addresses work.", zh: "位址工作正常後，用 copy running-config startup-config 儲存。" }
        ]},
        { type: "callout", kind: "example", en: "Staff PCs use gateway 192.168.50.1 on G0/0/0. Guest phones use 192.168.50.33 on G0/0/1. If G0/0/1 is still shutdown, guests cannot reach anything, while staff still can.", zh: "員工電腦使用 G0/0/0 上的閘道 192.168.50.1。訪客手機使用 G0/0/1 上的 192.168.50.33。如果 G0/0/1 仍然 shutdown，訪客什麼都到不了，但員工仍然可以。" }
      ],
      quiz: [
        { id: "m10s02q1", type: "mc", q: { en: "A new router interface has an IP address and the cable is good, but show ip interface brief says administratively down. Which command is missing?", zh: "一個新的路由器介面已有 IP，線也正常，但 show ip interface brief 顯示 administratively down。缺少哪一條指令？" }, options: [
          { id: "a", en: "no shutdown", zh: "no shutdown" },
          { id: "b", en: "enable", zh: "enable" },
          { id: "c", en: "A crossover cable is always mandatory on GigabitEthernet", zh: "GigabitEthernet 永遠必須用交叉線" },
          { id: "d", en: "banner motd", zh: "banner motd" }
        ], answer: "a", why: { en: "administratively down means the interface is shutdown. no shutdown enables it. Router interfaces start in that state.", zh: "administratively down 代表介面是 shutdown。no shutdown 會啟用它。路由器介面一開始就是這個狀態。" } },
        { id: "m10s02q2", type: "mc", q: { en: "Why must two router LAN interfaces use different networks?", zh: "為什麼路由器的兩個區域網介面必須使用不同網絡？" }, options: [
          { id: "a", en: "Each interface is the gateway for its own network, and overlapping networks are not a valid connected design", zh: "每個介面是自己網絡的閘道，重疊的網絡不是有效的直連設計" },
          { id: "b", en: "Because MAC addresses cannot exist on two ports", zh: "因為兩個連接埠不能有 MAC 位址" },
          { id: "c", en: "Because SSH requires identical interface addresses", zh: "因為 SSH 要求介面位址完全相同" },
          { id: "d", en: "Because IPv4 forbids the number 192", zh: "因為 IPv4 禁止使用數字 192" }
        ], answer: "a", why: { en: "The router separates networks. Two interfaces in the same or overlapping subnet create an ambiguous connected route.", zh: "路由器負責分隔網絡。兩個介面在相同或重疊的子網絡，會產生含糊的直連路由。" } },
        { id: "m10s02q3", type: "short", q: { en: "Which show command gives a one-line status for every IP interface?", zh: "哪一條 show 指令會用一行顯示每個 IP 介面的狀態？" }, model: { en: "show ip interface brief", zh: "show ip interface brief" }, keywords: [["show ip interface brief"]], why: { en: "It shows address, status, and protocol. It is the first verification command after interface configuration.", zh: "它顯示位址、狀態和協定。它是設定介面後的第一條驗證指令。" } }
      ]
    },
    {
      id: "m10s03",
      title: { en: "Configure the Default Gateway", zh: "設定預設閘道" },
      objective: { en: "Configure devices to use the default gateway.", zh: "設定設備使用預設閘道。" },
      diagram: "hostIp",
      caption: { en: "Hosts use the router interface on their own LAN as the gateway.", zh: "主機使用自己區域網上的路由器介面作為閘道。" },
      examTerms: [{ en: "default gateway", zh: "預設閘道" }, { en: "ip default-gateway", zh: "ip default-gateway" }],
      blocks: [
        { type: "ul", items: [
          { en: "On a PC, the default gateway is the router interface address on the same subnet as the PC.", zh: "在電腦上，預設閘道是和電腦同一子網絡的路由器介面位址。" },
          { en: "A wrong gateway still allows pings to other hosts on the same LAN. Remote pings fail.", zh: "閘道錯誤時，仍然可以 ping 同一區域網的其他主機。遠端 ping 會失敗。" },
          { en: "A Layer 2 switch uses ip default-gateway so the switch itself can reply to a remote administrator. That command is not the gateway setting for the PCs.", zh: "第二層交換器使用 ip default-gateway，讓交換器自己可以回應遠端管理員。這條指令不是電腦的閘道設定。" },
          { en: "A router does not point its own LAN hosts at itself with ip default-gateway. The router uses a default route, ip route 0.0.0.0 0.0.0.0 next-hop, when it must reach unknown networks such as the ISP.", zh: "路由器不會用 ip default-gateway 把區域網主機指向自己。當路由器要到達互聯網供應商這類未知網絡時，它使用預設路由 ip route 0.0.0.0 0.0.0.0 下一跳。" },
          { en: "Verify from the PC with ping to the gateway, then ping to a host on the other LAN.", zh: "在電腦上先 ping 閘道，再 ping 另一個區域網的主機來驗證。" }
        ]},
        { type: "cli", title: { en: "Switch management gateway and a router default route", zh: "交換器管理閘道和路由器預設路由" }, text: "Switch(config)# ip default-gateway 192.168.50.1\nR1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1" },
        { type: "callout", kind: "example", en: "A guest phone is 192.168.50.40/28. Its gateway must be 192.168.50.33, the router address on the guest LAN. If someone types the staff gateway 192.168.50.1, the phone can still see other guest phones and cannot reach the internet.", zh: "一部訪客手機是 192.168.50.40/28。它的閘道必須是訪客區域網的路由器位址 192.168.50.33。如果有人填了員工閘道 192.168.50.1，手機仍然看得到其他訪客手機，但到不了互聯網。" }
      ],
      quiz: [
        { id: "m10s03q1", type: "mc", q: { en: "PC 192.168.50.10/27 should use which gateway if the router address on that LAN is 192.168.50.1?", zh: "如果該區域網的路由器位址是 192.168.50.1，電腦 192.168.50.10/27 應使用哪一個閘道？" }, options: [
          { id: "a", en: "192.168.50.1", zh: "192.168.50.1" },
          { id: "b", en: "192.168.50.33, even though it is on another subnet", zh: "192.168.50.33，即使它在另一個子網絡" },
          { id: "c", en: "127.0.0.1", zh: "127.0.0.1" },
          { id: "d", en: "0.0.0.0", zh: "0.0.0.0" }
        ], answer: "a", why: { en: "The gateway must be in the host's own subnet. 192.168.50.1 is the router on 192.168.50.0/27.", zh: "閘道必須在主機自己的子網絡。192.168.50.1 是 192.168.50.0/27 上的路由器。" } },
        { id: "m10s03q2", type: "mc", q: { en: "Hosts on the same LAN can ping each other, but no host can ping the other LAN. Which fault fits?", zh: "同一區域網的主機可以互 ping，但沒有主機能 ping 另一個區域網。哪一種故障符合？" }, options: [
          { id: "a", en: "The default gateway is missing or wrong, or the router interface is down", zh: "預設閘道缺少或錯誤，或路由器介面沒有啟動" },
          { id: "b", en: "Every PC has a broken cable", zh: "每部電腦的線都壞了" },
          { id: "c", en: "The MAC addresses are all broadcast", zh: "所有 MAC 位址都是廣播" },
          { id: "d", en: "Binary place values start at 256", zh: "二進位權值由 256 開始" }
        ], answer: "a", why: { en: "Local pings prove the LAN works. Remote failure points at the gateway or the router.", zh: "本地 ping 證明區域網正常。遠端失敗指向閘道或路由器。" } },
        { id: "m10s03q3", type: "short", q: { en: "Which command gives a Layer 2 switch its own gateway?", zh: "哪一條指令會給第二層交換器自己的閘道？" }, model: { en: "ip default-gateway followed by the router address.", zh: "ip default-gateway 後面加路由器位址。" }, keywords: [["ip default-gateway"]], why: { en: "PCs have a gateway in their own settings. The switch command is ip default-gateway.", zh: "電腦在自己的設定裡有閘道。交換器的指令是 ip default-gateway。" } }
      ]
    }
  ]
});

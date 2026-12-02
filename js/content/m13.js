window.CCNA_MODULES = window.CCNA_MODULES || [];
window.CCNA_MODULES.push({
  id: "m13",
  num: 13,
  group: 4,
  title: { en: "ICMP", zh: "ICMP" },
  objective: { en: "Use ICMP tools to test network connectivity.", zh: "使用 ICMP 工具測試網絡連通。" },
  labs: [
    { id: "m13l1", en: "From a PC, ping the loopback, your own address, the gateway, and a remote address. Record which step fails.", zh: "在電腦 ping 迴路、自己的位址、閘道和一個遠端位址。記錄哪一步失敗。" }
  ],
  sections: [
    {
      id: "m13s01",
      title: { en: "ICMP Messages", zh: "ICMP 訊息" },
      objective: { en: "Explain how ICMP is used to test network connectivity.", zh: "解釋 ICMP 如何用來測試網絡連通。" },
      diagram: "icmp",
      caption: { en: "ICMP carries errors and test messages. It is not application data.", zh: "ICMP 運載錯誤和測試訊息。它不是應用數據。" },
      examTerms: [{ en: "ICMP", zh: "ICMP" }, { en: "echo request", zh: "回聲請求" }, { en: "time exceeded", zh: "超時" }, { en: "destination unreachable", zh: "目的地不可達" }],
      blocks: [
        { type: "p", en: "ICMP is a network-layer protocol that reports problems and supports testing. It is carried inside IP. IPv4 uses ICMP. IPv6 uses ICMPv6, which also carries Neighbor Discovery.", zh: "ICMP 是報告問題和支援測試的網絡層協定。它裝在 IP 裡面。IPv4 使用 ICMP。IPv6 使用 ICMPv6，鄰居發現也由它運載。" },
        { type: "ul", items: [
          { en: "Echo Request asks a host to reply. Echo Reply is that answer. These two messages are ping.", zh: "回聲請求要求主機回答。回聲回覆就是那個答案。這兩個訊息就是 ping。" },
          { en: "IPv4 Echo Request is type 8 and Echo Reply is type 0. ICMPv6 Echo Request is type 128 and Echo Reply is type 129.", zh: "IPv4 回聲請求是 type 8，回聲回覆是 type 0。ICMPv6 回聲請求是 type 128，回聲回覆是 type 129。" },
          { en: "Destination Unreachable means a router or host could not deliver the packet. A code can say the network, host, or port was unreachable.", zh: "目的地不可達代表路由器或主機無法送達封包。代碼可以說明是網絡、主機或連接埠不可達。" },
          { en: "Time Exceeded means TTL or Hop Limit reached zero. Traceroute depends on this message.", zh: "超時代表 TTL 或 Hop Limit 到了 0。Traceroute 依賴這個訊息。" },
          { en: "ICMP can be filtered by a firewall. A failed ping does not always mean the server is down; it may mean ICMP is blocked.", zh: "防火牆可以過濾 ICMP。ping 失敗不一定代表伺服器關閉；也可能是 ICMP 被封鎖。" }
        ]},
        { type: "callout", kind: "example", en: "You ping a website and see Destination host unreachable from your own gateway. The gateway is telling you it has no route. That is different from Request timed out, which means you heard nothing back.", zh: "你 ping 一個網站，看到自己的閘道回 Destination host unreachable。閘道在告訴你它沒有路由。這和 Request timed out 不同，後者代表你完全沒有收到回應。" }
      ],
      quiz: [
        { id: "m13s01q1", type: "mc", q: { en: "Which ICMP messages implement ping?", zh: "哪兩個 ICMP 訊息實現 ping？" }, options: [
          { id: "a", en: "Echo Request and Echo Reply", zh: "回聲請求和回聲回覆" },
          { id: "b", en: "SYN and ACK only", zh: "只有 SYN 和 ACK" },
          { id: "c", en: "DHCP Discover and Offer", zh: "DHCP Discover 和 Offer" },
          { id: "d", en: "NS and RA only", zh: "只有 NS 和 RA" }
        ], answer: "a", why: { en: "Ping is ICMP echo. SYN and ACK are TCP. Discover and Offer are DHCP.", zh: "Ping 是 ICMP 回聲。SYN 和 ACK 是 TCP。Discover 和 Offer 是 DHCP。" } },
        { id: "m13s01q2", type: "mc", q: { en: "Which message does traceroute rely on when a router discards a packet with TTL 0?", zh: "當路由器丟棄 TTL 為 0 的封包時，traceroute 依賴哪一種訊息？" }, options: [
          { id: "a", en: "Time Exceeded", zh: "Time Exceeded，超時" },
          { id: "b", en: "A MAC address table flush", zh: "清空 MAC 位址表" },
          { id: "c", en: "Banner MOTD", zh: "MOTD 橫幅" },
          { id: "d", en: "T568B", zh: "T568B" }
        ], answer: "a", why: { en: "Time Exceeded identifies the router that dropped the expired packet. That router becomes one line of traceroute output.", zh: "超時訊息指出丟棄過期封包的路由器。這部路由器就成為 traceroute 輸出的一行。" } },
        { id: "m13s01q3", type: "short", q: { en: "What are the IPv4 ICMP types for Echo Request and Echo Reply?", zh: "IPv4 ICMP 回聲請求和回聲回覆的 type 編號是什麼？" }, model: { en: "Request is 8 and reply is 0.", zh: "請求是 8，回覆是 0。" }, keywords: [["8"], ["0"]], why: { en: "Type 8 asks. Type 0 answers. ICMPv6 uses 128 and 129 instead.", zh: "Type 8 是詢問。Type 0 是回答。ICMPv6 則使用 128 和 129。" } }
      ]
    },
    {
      id: "m13s02",
      title: { en: "Ping and Traceroute Testing", zh: "Ping 與 Traceroute 測試" },
      objective: { en: "Use ping and traceroute to test network connectivity.", zh: "使用 ping 和 traceroute 測試網絡連通。" },
      diagram: "icmp",
      caption: { en: "Move outward: stack, NIC, gateway, remote IP, then name.", zh: "由內向外：協議疊、網卡、閘道、遠端 IP，然後才是名稱。" },
      examTerms: [{ en: "ping", zh: "ping" }, { en: "traceroute", zh: "traceroute" }, { en: "tracert", zh: "tracert" }],
      blocks: [
        { type: "ol", items: [
          { en: "ping 127.0.0.1 tests the local TCP/IP stack. IPv6 uses ping ::1.", zh: "ping 127.0.0.1 測試本地 TCP/IP 協議疊。IPv6 使用 ping ::1。" },
          { en: "ping of the host's own address tests the stack down to the NIC.", zh: "ping 主機自己的位址，測試協議疊直到網卡。" },
          { en: "ping of the default gateway tests the local network and the router interface.", zh: "ping 預設閘道，測試本地網絡和路由器介面。" },
          { en: "ping of a remote IP tests routing beyond the gateway.", zh: "ping 遠端 IP，測試閘道以外的路由。" },
          { en: "ping of a name tests DNS as well. If the IP works and the name fails, look at DNS.", zh: "ping 名稱時也會測試 DNS。如果 IP 成功而名稱失敗，就檢查 DNS。" }
        ]},
        { type: "ul", items: [
          { en: "Windows uses tracert. Cisco IOS and many other systems use traceroute.", zh: "Windows 使用 tracert。Cisco IOS 和很多其他系統使用 traceroute。" },
          { en: "A round-trip time that jumps at one hop shows where delay increases. Asterisks mean no reply was received from that hop.", zh: "往返時間在某一跳突然上升，顯示延遲在那裡增加。星號代表沒有收到該跳的回覆。" },
          { en: "On a router, an extended ping can set the source address so you test from a chosen interface.", zh: "在路由器上，延伸 ping 可以設定來源位址，讓你從選定的介面測試。" },
          { en: "Stop a stuck IOS ping with Ctrl+Shift+6.", zh: "用 Ctrl+Shift+6 停下卡住的 IOS ping。" }
        ]},
        { type: "callout", kind: "example", en: "A laptop cannot open a shop website. ping 127.0.0.1 works, ping of its own LAN address works, ping of the gateway fails. Do not reinstall the browser. Check the cable, VLAN, gateway address, and router interface.", zh: "一部手提電腦打不開店舖網站。ping 127.0.0.1 成功，ping 自己的區域網位址成功，ping 閘道失敗。不要重裝瀏覽器。檢查線、VLAN、閘道位址和路由器介面。" }
      ],
      quiz: [
        { id: "m13s02q1", type: "mc", q: { en: "ping 127.0.0.1 succeeds and ping of the PC's own LAN address fails. Where is the fault most likely?", zh: "ping 127.0.0.1 成功，但 ping 電腦自己的區域網位址失敗。故障最可能在哪裡？" }, options: [
          { id: "a", en: "The NIC or its driver", zh: "網卡或其驅動程式" },
          { id: "b", en: "A remote DNS server only", zh: "只是一部遠端 DNS 伺服器" },
          { id: "c", en: "The website's HTML", zh: "網站的 HTML" },
          { id: "d", en: "IPv6 multicast ff02::2 on the internet core", zh: "互聯網核心的 IPv6 多播 ff02::2" }
        ], answer: "a", why: { en: "Loopback success shows the stack works. Failure of the host's own address points at the NIC.", zh: "迴路成功代表協議疊正常。自己的位址失敗指向網卡。" } },
        { id: "m13s02q2", type: "mc", q: { en: "Which Windows command traces the routers to a destination?", zh: "哪一條 Windows 指令會追蹤去到目的地的路由器？" }, options: [
          { id: "a", en: "tracert", zh: "tracert" }, { id: "b", en: "hostname", zh: "hostname" }, { id: "c", en: "enable secret", zh: "enable secret" }, { id: "d", en: "copy running-config startup-config", zh: "copy running-config startup-config" }
        ], answer: "a", why: { en: "Windows uses tracert. IOS uses traceroute. The other commands are configuration commands.", zh: "Windows 使用 tracert。IOS 使用 traceroute。其他是設定指令。" } },
        { id: "m13s02q3", type: "long", q: { en: "A user can ping every address by number, including a public website IP, but cannot open the site by name. What is working, and what should you check next?", zh: "用戶可以用數字 ping 每個位址，包括一個公共網站的 IP，但不能用名稱打開網站。什麼是正常的？下一步應檢查什麼？" }, model: { en: "IP connectivity and routing work because the numeric ping succeeds. DNS is the next check: the configured DNS server, nslookup, and whether that server answers.", zh: "數字 ping 成功，代表 IP 連通和路由正常。下一步檢查 DNS：設定的 DNS 伺服器、nslookup，以及該伺服器有沒有回應。" }, points: [
          { en: "Says numeric connectivity works.", zh: "說明數字連通是正常的。" },
          { en: "Identifies DNS as the failing part.", zh: "指出失敗的部分是 DNS。" },
          { en: "Names a practical DNS check.", zh: "說出一個實際的 DNS 檢查。" }
        ], why: { en: "Separate reachability from name resolution. They fail for different reasons.", zh: "把可達性和名稱解析分開。它們的失敗原因不同。" } }
      ]
    }
  ]
});

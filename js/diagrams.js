/* Original SVG figures for the CCNA ITN study app. Labels follow the UI language. */
(function () {
  const C = {
    navy: "#10283f",
    teal: "#0e6e68",
    ink: "#1c2b3a",
    muted: "#526277",
    line: "#c5d4e4",
    paper: "#f7fafc",
    white: "#ffffff",
    blue: "#1d4e89",
    amber: "#8a5a00",
    gold: "#fff6e8",
    green: "#1c7a4a",
    mint: "#e7f6f4",
    red: "#a32626",
    soft: "#e8f0fa"
  };
  let seq = 0;
  const t = (lang, en, zh) => (lang === "en" ? en : zh);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  function make(w, h, title, draw) {
    const mid = "mk" + (++seq);
    const body = draw(mid);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title><defs><marker id="${mid}" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto"><polygon points="0 0, 10 4, 0 8" fill="${C.blue}"/></marker></defs>${body}</svg>`;
  }
  function tx(x, y, str, o = {}) {
    return `<text x="${x}" y="${y}" fill="${o.fill || C.ink}" font-size="${o.size || 14}" font-weight="${o.bold ? 700 : 500}" text-anchor="${o.anchor || "middle"}" font-family="Segoe UI, Microsoft JhengHei, sans-serif">${esc(str)}</text>`;
  }
  function rr(x, y, w, h, fill, stroke = C.navy) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
  }
  function line(x1, y1, x2, y2, color = C.blue) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2"/>`;
  }
  function arrow(mid, x1, y1, x2, y2, color = C.blue) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2" marker-end="url(#${mid})"/>`;
  }
  function box(x, y, w, h, fill, title, lines, tc) {
    let s = rr(x, y, w, h, fill);
    s += tx(x + w / 2, y + 24, title, { bold: true, fill: tc || C.navy, size: 15 });
    (lines || []).forEach((ln, i) => { s += tx(x + w / 2, y + 46 + i * 18, ln, { size: 13, fill: C.ink }); });
    return s;
  }

  window.DIAGRAMS = {
    daily(lang) {
      return make(760, 360, t(lang, "A home order crossing the internet", "一次外賣訂單怎樣穿過互聯網"), (m) => {
        let s = box(24, 70, 150, 120, C.mint, t(lang, "Your phone", "你的手機"), [t(lang, "Food order app", "外賣應用程式")]);
        s += box(210, 70, 150, 120, C.gold, t(lang, "Home router", "家居路由器"), ["Wi-Fi", "192.168.1.1"]);
        s += box(396, 40, 150, 90, C.soft, "ISP", [t(lang, "Internet provider", "互聯網供應商")]);
        s += box(396, 170, 150, 100, C.soft, t(lang, "Internet", "互聯網"), [t(lang, "Many networks", "很多網絡")]);
        s += box(586, 70, 150, 120, C.mint, t(lang, "Restaurant", "餐廳系統"), [t(lang, "Order + map", "訂單與位置")]);
        s += arrow(m, 174, 120, 210, 120);
        s += arrow(m, 360, 110, 396, 90);
        s += arrow(m, 546, 120, 586, 120);
        s += tx(380, 320, t(lang, "You only tap once. Hosts, routers, and media do the rest.", "你只撳一次。其餘由終端、路由器和媒介完成。"), { size: 14, fill: C.muted });
        return s;
      });
    },
    devices(lang) {
      return make(760, 390, t(lang, "End devices, intermediary devices, and media", "終端、中介設備與媒介"), () => {
        let s = box(30, 40, 220, 250, C.mint, t(lang, "End devices", "終端設備"), []);
        ["PC", t(lang, "Phone", "手機"), t(lang, "Printer", "打印機"), t(lang, "IP camera", "網絡鏡頭"), t(lang, "Server", "伺服器")].forEach((n, i) => {
          s += tx(140, 100 + i * 32, n, { size: 15 });
        });
        s += box(270, 40, 220, 250, C.gold, t(lang, "Intermediary", "中介設備"), []);
        [t(lang, "Switch", "交換器"), t(lang, "Router", "路由器"), t(lang, "Access point", "無線接入點"), t(lang, "Firewall", "防火牆")].forEach((n, i) => {
          s += tx(380, 110 + i * 36, n, { size: 15 });
        });
        s += box(510, 40, 220, 250, C.soft, t(lang, "Media", "傳輸媒介"), []);
        [t(lang, "Copper UTP", "銅纜 UTP"), t(lang, "Fiber", "光纖"), t(lang, "Wireless radio", "無線電波")].forEach((n, i) => {
          s += tx(620, 120 + i * 40, n, { size: 15 });
        });
        s += tx(380, 340, t(lang, "End devices create data. Intermediary devices forward it. Media carry the bits.", "終端產生數據，中介設備負責轉發，媒介負責運載位元。"), { size: 14, fill: C.muted });
        return s;
      });
    },
    topologies(lang) {
      return make(760, 400, t(lang, "Star, mesh, and bus topologies", "星型、網狀與匯流排拓撲"), (m) => {
        let s = tx(130, 28, t(lang, "Star: one switch", "星型：一部交換器"), { bold: true, fill: C.navy });
        s += rr(100, 70, 70, 44, C.gold);
        s += tx(135, 98, "SW", { bold: true });
        [[40, 150], [160, 150], [40, 210], [160, 210]].forEach(([x, y]) => {
          s += line(135, 114, x + 28, y);
          s += rr(x, y, 56, 32, C.mint);
          s += tx(x + 28, y + 21, "PC", { size: 12 });
        });
        s += tx(390, 28, t(lang, "Full mesh", "全網狀"), { bold: true, fill: C.navy });
        const nodes = [[330, 80], [470, 80], [330, 190], [470, 190]];
        for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) s += line(nodes[i][0] + 20, nodes[i][1] + 16, nodes[j][0] + 20, nodes[j][1] + 16, C.line);
        nodes.forEach(([x, y], i) => { s += rr(x, y, 40, 32, C.soft); s += tx(x + 20, y + 21, "R" + (i + 1), { size: 12 }); });
        s += tx(640, 28, t(lang, "Links", "連線數"), { bold: true, fill: C.navy });
        s += tx(640, 70, "n(n-1)/2", { size: 18, bold: true, fill: C.teal });
        s += tx(640, 100, t(lang, "4 routers = 6", "4 部路由 = 6"), { size: 13 });
        s += tx(380, 300, t(lang, "A modern LAN is almost always a star. Mesh is for routers that need backup paths.", "現代區域網多數是星型。網狀拓撲用於需要備用路徑的路由器。"), { fill: C.muted, size: 14 });
        s += tx(380, 340, t(lang, "Bus and ring are legacy diagrams. You still need to recognize them.", "匯流排和環型是舊式圖。考試仍會要求你認得。"), { fill: C.muted, size: 14 });
        return s;
      });
    },
    lanWan(lang) {
      return make(760, 380, t(lang, "LAN, WAN, and the internet", "區域網、廣域網與互聯網"), (m) => {
        let s = rr(30, 50, 300, 200, C.mint, C.teal);
        s += tx(180, 78, "LAN", { bold: true, fill: C.teal, size: 16 });
        s += tx(180, 102, t(lang, "Home / classroom", "家居或課室"), { size: 13 });
        s += rr(70, 140, 70, 40, C.white); s += tx(105, 165, "PC");
        s += rr(190, 140, 70, 40, C.gold); s += tx(225, 165, "SW");
        s += line(140, 160, 190, 160);
        s += rr(430, 50, 300, 200, C.soft, C.blue);
        s += tx(580, 78, "LAN", { bold: true, fill: C.blue, size: 16 });
        s += tx(580, 102, t(lang, "Office / campus", "辦公室或校園"), { size: 13 });
        s += rr(500, 140, 80, 40, C.gold); s += tx(540, 165, t(lang, "Router", "路由器"), { size: 13 });
        s += arrow(m, 330, 150, 430, 150);
        s += tx(380, 136, "WAN", { bold: true, fill: C.blue, size: 13 });
        s += tx(380, 300, t(lang, "The internet is many LANs joined by WAN links and ISP routers.", "互聯網是很多區域網，靠廣域網線路和 ISP 路由器連在一起。"), { fill: C.muted, size: 14 });
        s += tx(380, 340, "PAN  ·  LAN  ·  WLAN  ·  MAN  ·  WAN", { fill: C.navy, bold: true, size: 14 });
        return s;
      });
    },
    reliable(lang) {
      return make(760, 360, t(lang, "Four requirements of a reliable network", "可靠網絡的四項要求"), () => {
        const items = [
          [t(lang, "Fault tolerance", "容錯"), t(lang, "Redundant paths", "有備用路徑")],
          [t(lang, "Scalability", "可擴展性"), t(lang, "Grows without a redesign", "擴充時不用推倒重來")],
          ["QoS", t(lang, "Priority for voice and video", "語音和影片可優先")],
          [t(lang, "Security", "安全性"), t(lang, "Confidentiality, integrity, availability", "保密、完整、可用")]
        ];
        let s = "";
        items.forEach((it, i) => {
          const x = 24 + (i % 2) * 370;
          const y = 30 + Math.floor(i / 2) * 150;
          s += box(x, y, 340, 120, i % 2 ? C.gold : C.mint, it[0], [it[1]]);
        });
        return s;
      });
    },
    trends(lang) {
      return make(760, 340, t(lang, "BYOD, cloud, and collaboration", "自攜裝置、雲端與協作"), () => {
        let s = box(30, 40, 220, 200, C.mint, "BYOD", [t(lang, "Personal phone at work", "用自己的手機工作"), t(lang, "Needs access control", "必須管制存取")]);
        s += box(270, 40, 220, 200, C.gold, t(lang, "Cloud", "雲端"), [t(lang, "Apps live in a data center", "應用放在數據中心"), t(lang, "You need the network", "所以一定要有網絡")]);
        s += box(510, 40, 220, 200, C.soft, t(lang, "Video", "視像協作"), [t(lang, "Sensitive to delay", "對延遲很敏感"), t(lang, "QoS protects it", "靠 QoS 保障")]);
        s += tx(380, 300, t(lang, "These trends increase traffic and raise the security stakes.", "這些趨勢會增加流量，也提高安全要求。"), { fill: C.muted });
        return s;
      });
    },
    career(lang) {
      return make(760, 300, t(lang, "Networking job roles", "網絡相關工作"), () => {
        const jobs = [
          [t(lang, "Support", "技術支援"), t(lang, "Help users get back online", "幫用戶恢復連線")],
          [t(lang, "Network admin", "網絡管理員"), t(lang, "Configure and document", "設定與記錄")],
          [t(lang, "Security", "網絡安全"), t(lang, "Protect devices and data", "保護設備與數據")],
          [t(lang, "Cloud / infra", "雲端與基建"), t(lang, "Build services that scale", "建立可擴展的服務")]
        ];
        let s = "";
        jobs.forEach((j, i) => { s += box(20 + i * 185, 50, 172, 160, i % 2 ? C.soft : C.mint, j[0], [j[1]]); });
        return s;
      });
    },
    iosModes(lang) {
      return make(760, 420, t(lang, "IOS modes and access methods", "IOS 模式與進入方法"), (m) => {
        let s = box(20, 30, 200, 150, C.soft, t(lang, "How you connect", "怎樣連上設備"), [t(lang, "Console: local cable", "Console：本地線"), "SSH: 22", "Telnet: 23", "AUX"]);
        s += box(250, 24, 470, 70, C.mint, t(lang, "User EXEC", "使用者 EXEC"), [">    show clock, ping"]);
        s += arrow(m, 485, 94, 485, 124);
        s += tx(530, 114, "enable", { anchor: "start", size: 12, fill: C.blue });
        s += box(250, 124, 470, 70, C.gold, t(lang, "Privileged EXEC", "特權 EXEC"), ["#    show running-config"]);
        s += arrow(m, 485, 194, 485, 224);
        s += tx(530, 214, "configure terminal", { anchor: "start", size: 12, fill: C.blue });
        s += box(250, 224, 470, 70, "#fff6e8", t(lang, "Global configuration", "全域設定"), ["(config)#    hostname S1"]);
        s += arrow(m, 360, 294, 300, 340);
        s += arrow(m, 610, 294, 670, 340);
        s += box(180, 340, 220, 60, C.white, "(config-if)#", []);
        s += box(520, 340, 220, 60, C.white, "(config-line)#", []);
        return s;
      });
    },
    cliFlow(lang) {
      return make(760, 360, t(lang, "Where IOS stores configuration", "IOS 把設定存在哪裡"), () => {
        let s = box(30, 40, 330, 120, C.gold, "RAM", [t(lang, "Running configuration", "執行中設定 running-config"), t(lang, "Lost when power is lost", "斷電就消失")]);
        s += box(400, 40, 330, 120, C.mint, "NVRAM", [t(lang, "Startup configuration", "開機設定 startup-config"), t(lang, "Survives a reload", "重新開機仍然在")]);
        s += box(30, 200, 330, 110, C.soft, "Flash", [t(lang, "IOS image", "IOS 映像檔"), t(lang, "The operating system itself", "設備的作業系統")]);
        s += box(400, 200, 330, 110, C.white, "ROM", [t(lang, "Bootstrap / POST", "開機程式與自檢"), t(lang, "Starts the device", "負責啟動設備")]);
        return s;
      });
    },
    hostIp(lang) {
      return make(760, 380, t(lang, "Host, switch, and default gateway", "主機、交換器與預設閘道"), (m) => {
        let s = box(30, 80, 180, 130, C.mint, "PC1", ["192.168.10.10/24", t(lang, "Gateway .1", "閘道 .1")]);
        s += box(280, 80, 180, 130, C.gold, t(lang, "Switch S1", "交換器 S1"), ["VLAN 1", "192.168.10.2/24"]);
        s += box(530, 80, 200, 130, C.soft, t(lang, "Router R1", "路由器 R1"), ["G0/0/0", "192.168.10.1/24"]);
        s += arrow(m, 210, 140, 280, 140);
        s += arrow(m, 460, 140, 530, 140);
        s += tx(380, 280, t(lang, "PCs use the router as the default gateway.", "電腦的預設閘道是路由器介面。"), { fill: C.navy, bold: true });
        s += tx(380, 310, t(lang, "The switch IP is only for managing the switch.", "交換器的 IP 只用於管理交換器本身。"), { fill: C.muted, size: 14 });
        s += tx(380, 340, t(lang, "Same-LAN ping does not need the gateway. Remote ping does.", "同一網絡內互 ping 不用閘道；去其他網絡就一定要。"), { fill: C.muted, size: 14 });
        return s;
      });
    },
    protocols(lang) {
      return make(760, 400, t(lang, "A protocol suite", "一套協定怎樣分工"), () => {
        const rows = [
          [t(lang, "Application", "應用"), "HTTP, DNS, DHCP, SMTP"],
          [t(lang, "Transport", "傳輸"), "TCP, UDP"],
          [t(lang, "Internet", "互聯網"), "IP, ICMP, ARP / ND"],
          [t(lang, "Network access", "網絡存取"), t(lang, "Ethernet, WLAN, physical media", "乙太網、無線區域網、實體媒介")]
        ];
        let s = "";
        rows.forEach((r, i) => {
          s += rr(40, 30 + i * 80, 180, 64, i % 2 ? C.gold : C.mint);
          s += tx(130, 68 + i * 80, r[0], { bold: true, fill: C.navy });
          s += tx(430, 68 + i * 80, r[1], { size: 16, anchor: "start" });
        });
        return s;
      });
    },
    orgs(lang) {
      return make(760, 340, t(lang, "Standards organizations", "標準組織"), () => {
        const rows = [
          ["IETF", "TCP/IP, HTTP, DNS"],
          ["IEEE", "802.3 Ethernet, 802.11 Wi-Fi"],
          ["ISO", t(lang, "OSI reference model", "OSI 參考模型")],
          ["ITU / TIA", t(lang, "Cabling and telecom", "布線與電信")]
        ];
        let s = "";
        rows.forEach((r, i) => {
          const x = 30 + (i % 2) * 370;
          const y = 30 + Math.floor(i / 2) * 140;
          s += box(x, y, 340, 110, i < 2 ? C.mint : C.soft, r[0], [r[1]]);
        });
        return s;
      });
    },
    osi(lang) {
      return make(760, 520, t(lang, "OSI and TCP/IP models", "OSI 與 TCP/IP 模型"), () => {
        const osi = [
          [t(lang, "7 Application", "7 應用層"), t(lang, "Data", "數據"), "#d8f3ef"],
          [t(lang, "6 Presentation", "6 表示層"), t(lang, "Data", "數據"), "#e5f7f4"],
          [t(lang, "5 Session", "5 會話層"), t(lang, "Data", "數據"), "#eef8f6"],
          [t(lang, "4 Transport", "4 傳輸層"), t(lang, "Segment", "段"), "#fff1d6"],
          [t(lang, "3 Network", "3 網絡層"), t(lang, "Packet", "封包"), "#e7f0fb"],
          [t(lang, "2 Data link", "2 資料鏈路層"), t(lang, "Frame", "訊框"), "#fde8e8"],
          [t(lang, "1 Physical", "1 實體層"), t(lang, "Bits", "位元"), "#f6f7f9"]
        ];
        let s = tx(150, 28, "TCP/IP", { bold: true, fill: C.navy, size: 16 });
        s += tx(470, 28, "OSI", { bold: true, fill: C.navy, size: 16 });
        s += tx(650, 28, "PDU", { bold: true, fill: C.muted, size: 14 });
        osi.forEach((r, i) => {
          const y = 44 + i * 64;
          s += rr(360, y, 220, 54, r[2]);
          s += tx(470, y + 33, r[0], { bold: true, size: 15 });
          s += tx(650, y + 33, r[1], { size: 13, fill: C.muted });
        });
        const tcp = [
          [44, 192, t(lang, "Application", "應用層")],
          [236, 64, t(lang, "Transport", "傳輸層")],
          [300, 64, t(lang, "Internet", "互聯網層")],
          [364, 128, t(lang, "Network access", "網絡存取層")]
        ];
        tcp.forEach((r) => {
          s += rr(30, r[0], 250, r[1], C.white, C.teal);
          s += tx(155, r[0] + r[1] / 2 + 5, r[2], { bold: true, fill: C.teal, size: 15 });
        });
        return s;
      });
    },
    encapsulation(lang) {
      return make(760, 420, t(lang, "Encapsulation on the sender", "傳送端的封裝"), (m) => {
        const rows = [
          [t(lang, "Data", "數據"), C.mint],
          [t(lang, "TCP/UDP header + data  = segment", "TCP/UDP 標頭 + 數據 = 段"), C.gold],
          [t(lang, "IP header + segment  = packet", "IP 標頭 + 段 = 封包"), C.soft],
          [t(lang, "Frame header + packet + FCS  = frame", "訊框標頭 + 封包 + FCS = 訊框"), "#fde8e8"],
          [t(lang, "Bits on the medium", "媒介上的位元"), C.white]
        ];
        let s = "";
        rows.forEach((r, i) => {
          const w = 420 + i * 50;
          const x = (760 - w) / 2;
          s += rr(x, 30 + i * 70, w, 52, r[1]);
          s += tx(380, 62 + i * 70, r[0], { bold: true, size: 15 });
          if (i < rows.length - 1) s += arrow(m, 380, 82 + i * 70, 380, 100 + i * 70);
        });
        return s;
      });
    },
    addresses(lang) {
      return make(760, 360, t(lang, "Which address each layer uses", "每一層用哪一種位址"), () => {
        const rows = [
          [t(lang, "Transport", "傳輸層"), t(lang, "Port numbers", "連接埠編號"), t(lang, "Which application", "交給哪個應用程式")],
          [t(lang, "Network", "網絡層"), t(lang, "IP address", "IP 位址"), t(lang, "Which network and host", "哪個網絡、哪部主機")],
          [t(lang, "Data link", "資料鏈路層"), t(lang, "MAC address", "MAC 位址"), t(lang, "Which NIC on this link", "這一段線路上的哪張網卡")]
        ];
        let s = "";
        rows.forEach((r, i) => {
          s += rr(24, 36 + i * 100, 160, 76, C.mint);
          s += tx(104, 80 + i * 100, r[0], { bold: true });
          s += rr(200, 36 + i * 100, 240, 76, C.gold);
          s += tx(320, 80 + i * 100, r[1], { bold: true, fill: C.navy });
          s += tx(580, 80 + i * 100, r[2], { size: 14, anchor: "start" });
        });
        return s;
      });
    },
    media(lang) {
      return make(760, 360, t(lang, "Copper, fiber, and wireless", "銅纜、光纖與無線"), () => {
        let s = box(24, 40, 230, 230, C.gold, t(lang, "Copper", "銅纜"), [t(lang, "Electrical signals", "電訊號"), t(lang, "Cheap, short reach", "便宜、距離較短"), t(lang, "EMI is a problem", "怕電磁干擾")]);
        s += box(266, 40, 230, 230, C.mint, t(lang, "Fiber", "光纖"), [t(lang, "Light pulses", "光脈衝"), t(lang, "Long distance", "距離遠"), t(lang, "Immune to EMI", "不受電磁干擾")]);
        s += box(508, 40, 230, 230, C.soft, t(lang, "Wireless", "無線"), [t(lang, "Radio waves", "無線電波"), t(lang, "No cable to the user", "用戶不用拉線"), t(lang, "Shared and less secure", "頻段共享、較易被竊聽")]);
        return s;
      });
    },
    utp(lang) {
      return make(760, 420, t(lang, "T568B pinout", "T568B 線序"), () => {
        const pins = [
          ["1", t(lang, "White/Orange", "白橙"), "#f4a259"],
          ["2", t(lang, "Orange", "橙"), "#e07a2f"],
          ["3", t(lang, "White/Green", "白綠"), "#7dcea0"],
          ["4", t(lang, "Blue", "藍"), "#5dade2"],
          ["5", t(lang, "White/Blue", "白藍"), "#aed6f1"],
          ["6", t(lang, "Green", "綠"), "#1e8449"],
          ["7", t(lang, "White/Brown", "白棕"), "#d7ccc8"],
          ["8", t(lang, "Brown", "棕"), "#8d6e63"]
        ];
        let s = tx(380, 32, "T568B", { bold: true, size: 18, fill: C.navy });
        pins.forEach((p, i) => {
          const y = 50 + i * 40;
          s += rr(180, y, 70, 30, p[2], C.navy);
          s += tx(215, y + 20, p[0], { bold: true, fill: "#10283f" });
          s += tx(280, y + 20, p[1], { anchor: "start", size: 14 });
        });
        s += tx(80, 220, t(lang, "Straight:", "直連線："), { anchor: "start", bold: true, size: 13 });
        s += tx(80, 244, t(lang, "both ends B", "兩端都是 B"), { anchor: "start", size: 13 });
        s += tx(80, 280, t(lang, "Crossover:", "交叉線："), { anchor: "start", bold: true, size: 13 });
        s += tx(80, 304, "A + B", { anchor: "start", size: 13 });
        return s;
      });
    },
    fiber(lang) {
      return make(760, 320, t(lang, "Single-mode and multimode fiber", "單模與多模光纖"), () => {
        let s = box(30, 50, 330, 200, C.soft, t(lang, "Single-mode", "單模"), [t(lang, "Tiny core, laser", "纖芯很細，用激光"), t(lang, "Long campus and WAN", "校園長距與廣域網"), t(lang, "Usually yellow jacket", "外皮常見黃色")]);
        s += box(400, 50, 330, 200, C.mint, t(lang, "Multimode", "多模"), [t(lang, "Larger core, LED or VCSEL", "纖芯較大"), t(lang, "Inside a building", "樓內短距"), t(lang, "Orange or aqua jacket", "外皮常見橙色或水色")]);
        return s;
      });
    },
    binary(lang) {
      return make(760, 360, t(lang, "Binary place values and a hex nibble", "二進位權值與十六進位半位元組"), () => {
        const weights = [128, 64, 32, 16, 8, 4, 2, 1];
        const bits = [1, 1, 0, 0, 0, 0, 0, 0];
        let s = tx(380, 36, t(lang, "192 in binary is 11000000", "192 的二進位是 11000000"), { bold: true, fill: C.navy, size: 16 });
        weights.forEach((w, i) => {
          const x = 36 + i * 90;
          s += rr(x, 70, 78, 70, bits[i] ? C.mint : C.paper);
          s += tx(x + 39, 98, String(w), { size: 13, fill: C.muted });
          s += tx(x + 39, 122, String(bits[i]), { bold: true, size: 20, fill: C.navy });
        });
        s += tx(380, 190, "128 + 64 = 192", { bold: true, fill: C.teal, size: 18 });
        s += tx(380, 240, t(lang, "One hex digit is 4 bits, called a nibble.", "一個十六進位數字等於 4 個位元，稱為 nibble。"), { size: 15 });
        s += tx(380, 280, "1100 = C    0000 = 0    so 192 = 0xC0", { size: 16, fill: C.navy });
        s += tx(380, 320, "A=10  B=11  C=12  D=13  E=14  F=15", { size: 15, fill: C.muted });
        return s;
      });
    },
    frame(lang) {
      return make(760, 300, t(lang, "Ethernet II frame", "Ethernet II 訊框"), () => {
        const fields = [
          [t(lang, "Preamble", "前導碼"), "7"],
          ["SFD", "1"],
          [t(lang, "Dest MAC", "目的 MAC"), "6"],
          [t(lang, "Src MAC", "來源 MAC"), "6"],
          ["Type", "2"],
          [t(lang, "Data", "數據"), "46-1500"],
          ["FCS", "4"]
        ];
        let s = "";
        let x = 16;
        fields.forEach((f, i) => {
          const w = i === 5 ? 180 : 78;
          s += rr(x, 80, w, 90, i === 5 ? C.gold : C.mint);
          s += tx(x + w / 2, 115, f[0], { size: 12, bold: true });
          s += tx(x + w / 2, 142, f[1] + " B", { size: 12, fill: C.muted });
          x += w + 8;
        });
        s += tx(380, 230, t(lang, "Type 0x0800 means the packet inside is IPv4. 0x86DD means IPv6.", "Type 0x0800 代表裡面是 IPv4。0x86DD 代表 IPv6。"), { size: 14, fill: C.navy });
        s += tx(380, 260, t(lang, "FCS is the error check. A bad FCS frame is dropped.", "FCS 用來查錯。FCS 不對的訊框會被丟棄。"), { size: 14, fill: C.muted });
        return s;
      });
    },
    macTable(lang) {
      return make(760, 400, t(lang, "How a switch forwards a frame", "交換器怎樣轉發訊框"), () => {
        let s = tx(250, 36, t(lang, "MAC address table", "MAC 位址表"), { bold: true, fill: C.navy, size: 16 });
        s += rr(40, 50, 420, 200, C.white);
        ["MAC", t(lang, "Port", "連接埠"), t(lang, "How it was learned", "怎樣學到")].forEach((h, i) => {
          s += tx(90 + i * 130, 80, h, { bold: true, size: 13, fill: C.teal });
        });
        const rows = [["PC1  ...AA", "Fa0/1", t(lang, "Source address", "看來源位址")], ["PC2  ...BB", "Fa0/2", t(lang, "Source address", "看來源位址")], [t(lang, "Unknown", "未知"), t(lang, "Flood", "泛洪"), t(lang, "Except the ingress port", "不送回進來的埠")]];
        rows.forEach((r, ri) => r.forEach((c, i) => s += tx(90 + i * 130, 120 + ri * 36, c, { size: 13 })));
        s += box(490, 60, 240, 180, C.gold, t(lang, "Forwarding", "轉發規則"), [t(lang, "Learn the source", "先學習來源"), t(lang, "Forward a known dest", "已知目的就轉發"), t(lang, "Flood unknown unicast", "未知單播就泛洪"), t(lang, "Filter if same port", "同一埠就過濾")]);
        s += tx(380, 310, t(lang, "Store-and-forward checks FCS. Cut-through starts sooner and skips that check.", "儲存轉發會檢查 FCS。快速轉發更早開始送出，不先檢查 FCS。"), { size: 14, fill: C.muted });
        s += tx(380, 345, t(lang, "Full duplex removes collisions. Half duplex still uses CSMA/CD.", "全雙工沒有碰撞。半雙工仍然使用 CSMA/CD。"), { size: 14, fill: C.muted });
        return s;
      });
    },
    ipv4header(lang) {
      return make(760, 400, t(lang, "IPv4 and IPv6 header fields you must know", "必須認識的 IPv4 與 IPv6 標頭"), () => {
        let s = box(24, 30, 350, 330, C.soft, "IPv4", [
          t(lang, "Source and destination IP", "來源與目的 IP"),
          "TTL",
          t(lang, "Protocol (6 TCP, 17 UDP, 1 ICMP)", "協定編號"),
          t(lang, "Header checksum", "標頭校驗"),
          t(lang, "Can be fragmented", "可以分片")
        ]);
        s += box(390, 30, 346, 330, C.mint, "IPv6", [
          t(lang, "Source and destination IP", "來源與目的 IP"),
          t(lang, "Hop Limit, like TTL", "Hop Limit，作用似 TTL"),
          t(lang, "Next Header", "Next Header"),
          t(lang, "No header checksum", "沒有標頭校驗"),
          t(lang, "Routers do not fragment it", "路由器不替它分片")
        ]);
        return s;
      });
    },
    hostRoute(lang) {
      return make(760, 400, t(lang, "A host decides where to send a packet", "主機決定封包送給誰"), (m) => {
        let s = box(40, 30, 680, 70, C.mint, t(lang, "AND your IP with your mask. AND the destination with the same mask.", "用自己的遮罩分別 AND 自己的 IP 和目的 IP。"), []);
        s += box(40, 130, 300, 120, C.gold, t(lang, "Same network", "同一網絡"), [t(lang, "ARP for the destination", "向目的主機做 ARP"), t(lang, "Send the frame directly", "訊框直接送出")]);
        s += box(420, 130, 300, 120, C.soft, t(lang, "Different network", "不同網絡"), [t(lang, "ARP for the gateway", "向預設閘道做 ARP"), t(lang, "Frame goes to the router", "訊框先交給路由器")]);
        s += arrow(m, 380, 70, 190, 130);
        s += arrow(m, 380, 70, 570, 130);
        s += tx(380, 310, t(lang, "The packet's destination IP never changes on that decision.", "這個決定不會改寫封包的目的 IP。"), { fill: C.navy, bold: true, size: 15 });
        s += tx(380, 345, t(lang, "Only the frame's destination MAC changes: host MAC, or gateway MAC.", "改變的是訊框目的 MAC：對方 MAC，或閘道的 MAC。"), { fill: C.muted, size: 14 });
        return s;
      });
    },
    arp(lang) {
      return make(760, 380, t(lang, "ARP and Neighbor Discovery", "ARP 與鄰居發現"), (m) => {
        let s = box(30, 40, 200, 90, C.mint, "PC1", ["192.168.1.10", "MAC ...AA"]);
        s += box(530, 40, 200, 90, C.gold, "PC2", ["192.168.1.20", "MAC ...BB"]);
        s += arrow(m, 230, 70, 520, 70);
        s += tx(380, 60, t(lang, "Who has .20?", "誰是 .20？"), { size: 13, fill: C.blue });
        s += tx(380, 110, t(lang, "ARP request: broadcast", "ARP 請求：廣播"), { size: 13 });
        s += arrow(m, 520, 160, 240, 160);
        s += tx(380, 150, t(lang, "ARP reply: unicast", "ARP 回覆：單播"), { size: 13, fill: C.teal });
        s += box(180, 210, 400, 120, C.soft, t(lang, "IPv6 uses ND instead of ARP", "IPv6 用 ND，不用 ARP"), [t(lang, "NS asks, NA answers", "NS 詢問，NA 回答"), t(lang, "RS asks a router, RA answers", "RS 詢問路由器，RA 回答")]);
        return s;
      });
    },
    router(lang) {
      return make(760, 380, t(lang, "One router, two local networks", "一部路由器連接兩個本地網絡"), (m) => {
        let s = box(30, 120, 180, 100, C.mint, t(lang, "Staff PC", "員工電腦"), ["192.168.50.10", "GW .1"]);
        s += box(270, 70, 220, 180, C.gold, "R1", ["G0/0/0  192.168.50.1/27", "G0/0/1  192.168.50.33/28"]);
        s += box(550, 120, 180, 100, C.soft, t(lang, "Guest PC", "訪客電腦"), ["192.168.50.40", "GW .33"]);
        s += arrow(m, 210, 160, 270, 140);
        s += arrow(m, 490, 150, 550, 160);
        s += tx(380, 310, t(lang, "Router interfaces start shut down. Switch ports usually do not.", "路由器介面預設是關閉的。交換器連接埠通常不是。"), { fill: C.navy, size: 14, bold: true });
        s += tx(380, 345, t(lang, "Each interface is the gateway for the LAN on that cable.", "每個介面就是該線路所接區域網的閘道。"), { fill: C.muted, size: 14 });
        return s;
      });
    },
    subnet(lang) {
      return make(760, 360, t(lang, "A /24 split into four /26 subnets", "一個 /24 分成四個 /26"), () => {
        const labels = ["0 – 63", "64 – 127", "128 – 191", "192 – 255"];
        const nets = [".0/26", ".64/26", ".128/26", ".192/26"];
        let s = tx(380, 36, "192.168.10.0/24    mask /26 = 255.255.255.192", { bold: true, fill: C.navy, size: 15 });
        labels.forEach((lb, i) => {
          const x = 30 + i * 185;
          s += rr(x, 70, 170, 140, i % 2 ? C.gold : C.mint);
          s += tx(x + 85, 110, nets[i], { bold: true, size: 16 });
          s += tx(x + 85, 140, lb, { size: 13 });
          s += tx(x + 85, 168, t(lang, "62 hosts", "62 個可用"), { size: 13, fill: C.muted });
        });
        s += tx(380, 260, t(lang, "Block size = 256 − 192 = 64. Network addresses step by 64.", "區段大小 = 256 − 192 = 64。網絡位址每次加 64。"), { size: 15 });
        s += tx(380, 300, t(lang, "Usable hosts skip the network address and the broadcast address.", "可用主機要扣走網絡位址和廣播位址。"), { size: 15, fill: C.muted });
        return s;
      });
    },
    vlsm(lang) {
      return make(760, 360, t(lang, "VLSM gives larger LANs bigger blocks", "VLSM 讓大網絡拿走較大的區段"), () => {
        const rows = [
          ["50 hosts  /26", "192.168.10.0", 300],
          ["20 hosts  /27", "192.168.10.64", 180],
          ["10 hosts  /28", "192.168.10.96", 120],
          ["2 hosts   /30", "192.168.10.112", 70]
        ];
        let s = tx(40, 36, t(lang, "Sort the largest requirement first", "先分配主機數最多的網絡"), { anchor: "start", bold: true, fill: C.navy });
        rows.forEach((r, i) => {
          const y = 60 + i * 68;
          s += rr(40, y, r[2], 50, i % 2 ? C.gold : C.mint);
          s += tx(50, y + 32, r[0] + "   " + r[1], { anchor: "start", size: 14, bold: true });
        });
        return s;
      });
    },
    ipv6(lang) {
      return make(760, 340, t(lang, "Compressing an IPv6 address", "壓縮 IPv6 位址"), () => {
        let s = tx(380, 40, t(lang, "Full", "完整寫法"), { fill: C.muted, size: 13 });
        s += rr(30, 55, 700, 54, C.soft);
        s += tx(380, 88, "2001:0DB8:0000:0000:0000:0000:0000:0001", { size: 16, bold: true });
        s += tx(380, 150, t(lang, "Drop leading zeros, then replace one zero run with ::", "先刪前導 0，再用 :: 取代其中一段連續的 0"), { size: 14 });
        s += rr(180, 180, 400, 54, C.mint);
        s += tx(380, 213, "2001:DB8::1", { size: 22, bold: true, fill: C.teal });
        s += tx(380, 280, t(lang, ":: may be used only once in an address.", "一個位址裡面，:: 只可以出現一次。"), { size: 15, fill: C.navy });
        return s;
      });
    },
    icmp(lang) {
      return make(760, 360, t(lang, "Ping tests one hop group at a time", "Ping 可以逐段測試"), (m) => {
        const steps = [
          ["127.0.0.1", t(lang, "TCP/IP stack", "TCP/IP 本身")],
          [t(lang, "Own IP", "自己的 IP"), t(lang, "Your NIC", "自己的網卡")],
          [t(lang, "Gateway", "閘道"), t(lang, "Local network", "本地網絡")],
          [t(lang, "Remote IP", "遠端 IP"), t(lang, "Routing", "路由")],
          [t(lang, "Name", "網域名稱"), "DNS"]
        ];
        let s = "";
        steps.forEach((st, i) => {
          const x = 20 + i * 148;
          s += rr(x, 80, 136, 90, i === 4 ? C.gold : C.mint);
          s += tx(x + 68, 115, st[0], { size: 13, bold: true });
          s += tx(x + 68, 142, st[1], { size: 12, fill: C.muted });
          if (i < steps.length - 1) s += arrow(m, x + 136, 125, x + 148, 125);
        });
        s += tx(380, 240, t(lang, "Traceroute shows each router that decrements TTL to zero.", "Traceroute 顯示每一個把 TTL 減到 0 的路由器。"), { size: 15 });
        s += tx(380, 280, t(lang, "Time exceeded means the packet died at that hop.", "Time exceeded 代表封包在那一跳被丟棄。"), { size: 15, fill: C.muted });
        return s;
      });
    },
    transport(lang) {
      return make(760, 360, t(lang, "TCP compared with UDP", "TCP 與 UDP"), () => {
        let s = box(30, 40, 330, 260, C.mint, "TCP", [
          t(lang, "Connection-oriented", "連接導向"),
          t(lang, "Reliable, ordered", "可靠、有順序"),
          t(lang, "Flow control", "有流量控制"),
          t(lang, "Web, mail, file transfer", "網頁、郵件、傳檔")
        ]);
        s += box(400, 40, 330, 260, C.gold, "UDP", [
          t(lang, "Connectionless", "無連接"),
          t(lang, "No retransmission", "不重傳"),
          t(lang, "8-byte header", "標頭只有 8 位元組"),
          "DNS, DHCP, voice, video"
        ]);
        return s;
      });
    },
    handshake(lang) {
      return make(760, 400, t(lang, "TCP three-way handshake", "TCP 三向交握"), (m) => {
        let s = tx(160, 40, t(lang, "Client", "客戶端"), { bold: true, size: 16 });
        s += tx(600, 40, t(lang, "Server", "伺服器"), { bold: true, size: 16 });
        s += line(160, 54, 160, 360, C.line);
        s += line(600, 54, 600, 360, C.line);
        s += arrow(m, 160, 100, 590, 100);
        s += tx(380, 90, "1  SYN", { size: 14, bold: true });
        s += arrow(m, 590, 180, 170, 180);
        s += tx(380, 170, "2  SYN-ACK", { size: 14, bold: true });
        s += arrow(m, 160, 260, 590, 260);
        s += tx(380, 250, "3  ACK", { size: 14, bold: true });
        s += tx(380, 340, t(lang, "Closing uses FIN and ACK in both directions.", "結束連線時，兩邊都會送出 FIN 和 ACK。"), { size: 14, fill: C.muted });
        return s;
      });
    },
    ports(lang) {
      return make(760, 360, t(lang, "A socket is an IP address plus a port", "Socket 是 IP 位址加連接埠"), () => {
        let s = box(30, 50, 220, 200, C.mint, t(lang, "Your PC", "你的電腦"), ["203.0.113.8", t(lang, "Source port 51000", "來源埠 51000")]);
        s += box(270, 50, 220, 200, C.gold, "Socket", [t(lang, "IP + port + protocol", "IP + 埠 + 協定"), "TCP"]);
        s += box(510, 50, 220, 200, C.soft, t(lang, "Web server", "網頁伺服器"), ["203.0.113.20", t(lang, "Destination port 443", "目的埠 443")]);
        s += tx(380, 300, t(lang, "One server port can serve many clients because client source ports differ.", "伺服器可以用同一個埠服務很多客戶，因為客戶的來源埠不同。"), { size: 14, fill: C.muted });
        return s;
      });
    },
    dns(lang) {
      return make(760, 380, t(lang, "DNS and DHCP in order", "DNS 與 DHCP 的次序"), (m) => {
        let s = box(30, 40, 160, 80, C.mint, "PC", [t(lang, "No address yet", "還沒有位址")]);
        s += box(230, 40, 200, 80, C.gold, "DHCP", ["DORA"]);
        s += box(480, 40, 250, 80, C.soft, t(lang, "Got an address", "取得位址"), ["IP, mask, GW, DNS"]);
        s += arrow(m, 190, 80, 230, 80);
        s += arrow(m, 430, 80, 480, 80);
        s += box(30, 190, 220, 120, C.white, t(lang, "Browser", "瀏覽器"), ["www.example.com"]);
        s += box(290, 190, 180, 120, C.mint, "DNS", [t(lang, "Name to IP", "名稱換成 IP")]);
        s += box(520, 190, 210, 120, C.gold, "HTTPS", [t(lang, "Then fetch the page", "然後才取網頁")]);
        s += arrow(m, 250, 250, 290, 250);
        s += arrow(m, 470, 250, 520, 250);
        return s;
      });
    },
    security(lang) {
      return make(760, 360, t(lang, "Defense is more than one control", "防護要有多於一層"), () => {
        const rows = [
          [t(lang, "People", "人"), t(lang, "Recognize phishing", "認得釣魚訊息")],
          [t(lang, "Passwords and SSH", "密碼與 SSH"), t(lang, "No Telnet, no shared default", "不用 Telnet，不用預設密碼")],
          [t(lang, "Device hardening", "設備加固"), t(lang, "Shut unused ports, set timeouts", "關閉沒用的埠，設定逾時")],
          [t(lang, "Updates and backups", "更新與備份"), t(lang, "Patch bugs, keep a copy", "修補漏洞，保留副本")]
        ];
        let s = "";
        rows.forEach((r, i) => {
          s += rr(40, 30 + i * 78, 180, 64, C.navy);
          s += tx(130, 68 + i * 78, r[0], { fill: "white", bold: true, size: 14 });
          s += tx(250, 68 + i * 78, r[1], { anchor: "start", size: 15 });
        });
        return s;
      });
    },
    trouble(lang) {
      return make(760, 400, t(lang, "Divide and conquer from the network layer", "由網絡層開始分而治之"), () => {
        const steps = [
          [t(lang, "Physical", "實體層"), t(lang, "Link light? Cable? Port?", "有沒有連線燈？")],
          [t(lang, "Data link", "資料鏈路層"), t(lang, "Duplex, VLAN, MAC", "雙工、VLAN、MAC")],
          [t(lang, "Network", "網絡層"), t(lang, "IP, mask, gateway", "IP、遮罩、閘道")],
          [t(lang, "Transport", "傳輸層"), t(lang, "Is the port open?", "連接埠有沒有開？")],
          [t(lang, "Application", "應用層"), "DNS, URL, service"]
        ];
        let s = "";
        steps.forEach((st, i) => {
          s += rr(180, 24 + i * 72, 400, 60, i === 2 ? C.gold : C.white);
          s += tx(220, 60 + i * 72, (i + 1) + "  " + st[0], { anchor: "start", bold: true, size: 15 });
          s += tx(430, 60 + i * 72, st[1], { anchor: "start", size: 13, fill: C.muted });
        });
        return s;
      });
    },
    weights(lang) {
      return make(760, 220, t(lang, "Eight bit weights", "八個位元權值"), () => {
        const bits = ["1", "0", "1", "0", "1", "1", "0", "0"];
        const w = [128, 64, 32, 16, 8, 4, 2, 1];
        let s = "";
        bits.forEach((b, i) => {
          const x = 28 + i * 92;
          s += rr(x, 28, 80, 70, b === "1" ? C.mint : C.paper);
          s += tx(x + 40, 58, b, { bold: true, size: 22, fill: C.navy });
          s += tx(x + 40, 84, String(w[i]), { size: 13, fill: C.muted });
        });
        s += tx(380, 150, t(lang, "172 = 128 + 32 + 8 + 4 = 10101100", "172 = 128 + 32 + 8 + 4 = 10101100"), { size: 16, bold: true });
        s += tx(380, 184, t(lang, "A bit that is on adds its weight. A bit that is off adds nothing.", "開着的位元加上權值，關着的位元加零。"), { size: 14, fill: C.muted });
        return s;
      });
    },
    block26(lang) {
      return make(760, 250, t(lang, "Four /26 blocks inside a /24", "一個 /24 裡面的四個 /26"), () => {
        const rows = [
          ["0–63", "192.168.10.0/26", t(lang, "first block", "第一塊")],
          ["64–127", "192.168.10.64/26", "77 " + t(lang, "lives here", "在這裡")],
          ["128–191", "192.168.10.128/26", t(lang, "third", "第三塊")],
          ["192–255", "192.168.10.192/26", t(lang, "fourth", "第四塊")]
        ];
        let s = "";
        rows.forEach((r, i) => {
          const y = 24 + i * 54;
          s += rr(24, y, 712, 46, i === 1 ? C.gold : C.white);
          s += tx(90, y + 30, r[0], { bold: true, size: 15 });
          s += tx(310, y + 30, r[1], { size: 15 });
          s += tx(560, y + 30, r[2], { size: 14, fill: C.muted });
        });
        return s;
      });
    },
    shop(lang) {
      return make(760, 340, t(lang, "Bookshop staff and guest LANs", "書店員工網與訪客網"), (m) => {
        let s = box(30, 40, 250, 230, C.mint, t(lang, "Staff /27", "員工 /27"), [
          "192.168.50.0",
          t(lang, "mask .224", "遮罩 .224"),
          t(lang, "gateway .1", "閘道 .1"),
          t(lang, "PC .10", "電腦 .10"),
          t(lang, "broadcast .31", "廣播 .31")
        ]);
        s += box(300, 90, 160, 120, C.gold, t(lang, "Router", "路由器"), [".1", ".33"]);
        s += box(480, 40, 250, 230, C.soft, t(lang, "Guest /28", "訪客 /28"), [
          "192.168.50.32",
          t(lang, "mask .240", "遮罩 .240"),
          t(lang, "gateway .33", "閘道 .33"),
          t(lang, "PC .40", "電腦 .40"),
          t(lang, "broadcast .47", "廣播 .47")
        ]);
        s += arrow(m, 280, 150, 300, 150);
        s += arrow(m, 460, 150, 480, 150);
        return s;
      });
    },
    eui64(lang) {
      return make(760, 280, t(lang, "EUI-64 from a MAC address", "由 MAC 位址做出 EUI-64"), () => {
        let s = box(24, 30, 712, 64, C.paper, "MAC  00:1A:2B:3C:4D:5E", []);
        s += box(24, 114, 712, 64, C.gold, "00:1A:2B  +  FF:FE  +  3C:4D:5E", []);
        s += box(24, 198, 712, 64, C.mint, "021A:2BFF:FE3C:4D5E", [t(lang, "Flip the seventh bit: 00 becomes 02", "翻轉第七個位元：00 變成 02")]);
        return s;
      });
    },
    dora(lang) {
      return make(760, 220, t(lang, "DHCP DORA", "DHCP 的四步"), () => {
        const names = ["Discover", "Offer", "Request", "Ack"];
        const notes = [
          t(lang, "client broadcasts", "客戶端廣播"),
          t(lang, "server offers .10", "伺服器提供 .10"),
          t(lang, "client asks to keep it", "客戶端要求保留"),
          t(lang, "mask, gateway, DNS", "遮罩、閘道、DNS")
        ];
        let s = "";
        names.forEach((n, i) => {
          const x = 24 + i * 186;
          s += rr(x, 36, 168, 140, i % 2 ? C.gold : C.mint);
          s += tx(x + 84, 78, String(i + 1), { bold: true, size: 18, fill: C.navy });
          s += tx(x + 84, 108, n, { bold: true, size: 16 });
          s += tx(x + 84, 140, notes[i], { size: 12, fill: C.muted });
        });
        return s;
      });
    },
    pingPath(lang) {
      return make(760, 280, t(lang, "Ping from near to far", "由近到遠的 ping"), () => {
        const steps = [
          [t(lang, "1  Yourself", "1  自己"), "192.168.50.10"],
          [t(lang, "2  Neighbour", "2  鄰居"), "192.168.50.11"],
          [t(lang, "3  Gateway", "3  閘道"), "192.168.50.1"],
          [t(lang, "4  Public IP", "4  公共 IP"), "8.8.8.8"],
          [t(lang, "5  A name", "5  名稱"), "example.com"]
        ];
        let s = "";
        steps.forEach((st, i) => {
          const y = 20 + i * 50;
          s += rr(80, y, 600, 42, i === 4 ? C.gold : C.white);
          s += tx(120, y + 28, st[0], { anchor: "start", bold: true, size: 15 });
          s += tx(460, y + 28, st[1], { anchor: "start", size: 15, fill: C.teal });
        });
        return s;
      });
    },
    threeGw(lang) {
      return make(760, 280, t(lang, "Three different gateways", "三種不同的閘道"), () => {
        let s = box(24, 40, 220, 180, C.mint, t(lang, "Staff PC", "員工電腦"), [t(lang, "gateway .1", "閘道 .1"), t(lang, "for the PC", "給電腦自己")]);
        s += box(270, 40, 220, 180, C.soft, t(lang, "Switch", "交換器"), ["ip default-gateway", t(lang, "for the switch only", "只給交換器")]);
        s += box(516, 40, 220, 180, C.gold, t(lang, "Router", "路由器"), ["ip route 0.0.0.0", t(lang, "for every other network", "給其他所有網絡")]);
        return s;
      });
    }
  };
})();

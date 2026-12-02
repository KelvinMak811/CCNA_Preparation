/* Original CCNA study helpers: binary, hex, IPv4 subnet, VLSM. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.CCNACalc = api;
})(typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : this, function () {
  function ipToInt(ip) {
    if (typeof ip !== "string") return null;
    const parts = ip.trim().split(".");
    if (parts.length !== 4) return null;
    let n = 0;
    for (const part of parts) {
      if (!/^\d{1,3}$/.test(part)) return null;
      const v = Number(part);
      if (v > 255) return null;
      n = n * 256 + v;
    }
    return n >>> 0;
  }

  function intToIp(n) {
    n = n >>> 0;
    return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
  }

  function prefixToMask(prefix) {
    if (prefix === 0) return 0;
    return (0xffffffff << (32 - prefix)) >>> 0;
  }

  function maskToPrefix(maskInt) {
    const bits = (maskInt >>> 0).toString(2).padStart(32, "0");
    if (!/^1*0*$/.test(bits)) return null;
    return bits.indexOf("0") === -1 ? 32 : bits.indexOf("0");
  }

  function toBin32(n) {
    return (n >>> 0).toString(2).padStart(32, "0");
  }

  function groupOctets(bin) {
    return bin.match(/.{8}/g).join(".");
  }

  function usableCount(prefix) {
    if (prefix === 32) return 1;
    if (prefix === 31) return 2;
    if (prefix < 0 || prefix > 32) return 0;
    return Math.pow(2, 32 - prefix) - 2;
  }

  function subnet(ip, prefix) {
    prefix = Number(prefix);
    const ipInt = ipToInt(ip);
    if (ipInt == null || !Number.isInteger(prefix) || prefix < 0 || prefix > 32) {
      return { valid: false };
    }
    const mask = prefixToMask(prefix);
    const network = (ipInt & mask) >>> 0;
    const broadcast = (network | (~mask >>> 0)) >>> 0;
    const total = Math.pow(2, 32 - prefix);
    let first = null;
    let last = null;
    if (prefix >= 31) {
      first = intToIp(network);
      last = intToIp(broadcast);
    } else {
      first = intToIp(network + 1);
      last = intToIp(broadcast - 1);
    }
    const rem = prefix % 8;
    const idx = Math.floor(prefix / 8);
    const maskValue = rem === 0 ? 0 : 256 - Math.pow(2, 8 - rem);
    const block = rem === 0 ? 256 : Math.pow(2, 8 - rem);
    return {
      valid: true,
      ip: intToIp(ipInt),
      prefix,
      mask: intToIp(mask),
      maskInt: mask,
      wildcard: intToIp(~mask >>> 0),
      network: intToIp(network),
      broadcast: intToIp(broadcast),
      first,
      last,
      total,
      usable: usableCount(prefix),
      binary: {
        ip: groupOctets(toBin32(ipInt)),
        mask: groupOctets(toBin32(mask)),
        network: groupOctets(toBin32(network)),
        broadcast: groupOctets(toBin32(broadcast))
      },
      steps: { rem, idx, maskValue, block }
    };
  }

  function prefixForHosts(hosts) {
    hosts = Number(hosts);
    if (!Number.isFinite(hosts) || hosts < 1) return null;
    for (let h = 2; h <= 32; h++) {
      if (Math.pow(2, h) - 2 >= hosts) return 32 - h;
    }
    return null;
  }

  function vlsmAllocate(baseIp, basePrefix, requests) {
    const base = subnet(baseIp, basePrefix);
    if (!base.valid) return { ok: false, error: "bad-base" };
    let cursor = ipToInt(base.network);
    const end = ipToInt(base.broadcast);
    const sorted = requests.map((r, i) => ({ name: String(r.name || "LAN " + (i + 1)), hosts: Number(r.hosts), i }))
      .sort((a, b) => b.hosts - a.hosts || a.i - b.i);
    const items = [];
    for (const r of sorted) {
      if (!Number.isFinite(r.hosts) || r.hosts < 1) return { ok: false, error: "bad-hosts", name: r.name };
      const p = prefixForHosts(r.hosts);
      if (p == null || p < Number(basePrefix)) return { ok: false, error: "too-big", name: r.name };
      const size = Math.pow(2, 32 - p);
      const aligned = Math.ceil(cursor / size) * size;
      if (aligned + size - 1 > end) return { ok: false, error: "no-space", name: r.name };
      const info = subnet(intToIp(aligned), p);
      items.push({ name: r.name, requested: r.hosts, prefix: p, network: info.network, mask: info.mask, first: info.first, last: info.last, broadcast: info.broadcast, usable: info.usable });
      cursor = aligned + size;
    }
    return { ok: true, items, base };
  }

  function decToBin8(n) {
    n = Number(n);
    if (!Number.isInteger(n) || n < 0 || n > 255) return null;
    return n.toString(2).padStart(8, "0");
  }

  function binToDec(s) {
    const t = String(s).trim().replace(/\s+/g, "");
    if (!/^[01]{1,16}$/.test(t)) return null;
    return parseInt(t, 2);
  }

  function decToHex(n, width) {
    n = Number(n);
    if (!Number.isInteger(n) || n < 0) return null;
    const hex = n.toString(16).toUpperCase();
    return width ? hex.padStart(width, "0") : hex;
  }

  function hexToDec(s) {
    const t = String(s).trim().replace(/^0x/i, "");
    if (!/^[0-9a-fA-F]{1,8}$/.test(t)) return null;
    return parseInt(t, 16);
  }

  function randomInt(max) {
    return Math.floor(Math.random() * max);
  }

  function randomSubnetQuestion() {
    const extra = [0, 1, 2, 3, 4, 5][randomInt(6)];
    const prefix = 24 + extra;
    const ip = "192.168." + randomInt(20) + "." + randomInt(256);
    const info = subnet(ip, prefix);
    const ask = ["network", "broadcast", "first", "last", "usable"][randomInt(5)];
    const answer = ask === "usable" ? String(info.usable) : info[ask];
    return { ip: info.ip, prefix, ask, answer, mask: info.mask };
  }

  return {
    ipToInt, intToIp, prefixToMask, maskToPrefix, subnet, prefixForHosts, vlsmAllocate,
    decToBin8, binToDec, decToHex, hexToDec, toBin32, groupOctets, usableCount, randomSubnetQuestion
  };
});

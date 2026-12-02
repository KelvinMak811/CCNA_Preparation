const c = require("../js/calc.js");

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

const a = c.subnet("192.168.1.1", 24);
assert(a.network === "192.168.1.0", "net24");
assert(a.broadcast === "192.168.1.255", "bc24");
assert(a.first === "192.168.1.1" && a.last === "192.168.1.254", "hosts24");
assert(a.usable === 254 && a.mask === "255.255.255.0", "mask24");

const b = c.subnet("192.168.10.77", 26);
assert(b.network === "192.168.10.64", "net26 " + b.network);
assert(b.broadcast === "192.168.10.127", "bc26");
assert(b.first === "192.168.10.65" && b.last === "192.168.10.126", "hosts26");
assert(b.usable === 62 && b.mask === "255.255.255.192", "mask26");

const d = c.subnet("172.16.5.10", 20);
assert(d.network === "172.16.0.0", "net20 " + d.network);
assert(d.broadcast === "172.16.15.255", "bc20 " + d.broadcast);
assert(d.mask === "255.255.240.0" && d.usable === 4094, "mask20");

const e = c.subnet("10.1.2.3", 8);
assert(e.network === "10.0.0.0" && e.broadcast === "10.255.255.255", "net8");

const f = c.subnet("192.168.1.10", 32);
assert(f.usable === 1 && f.network === "192.168.1.10", "p32");

const g = c.subnet("10.0.0.1", 31);
assert(g.usable === 2 && g.network === "10.0.0.0" && g.broadcast === "10.0.0.1", "p31");

assert(c.subnet("10.0.0.1", 0).network === "0.0.0.0", "p0");
assert(c.subnet("10.0.0.256", 24).valid === false, "bad ip");
assert(c.decToBin8(192) === "11000000", "bin");
assert(c.binToDec("11111111") === 255, "dec");
assert(c.decToHex(255, 2) === "FF", "hex");
assert(c.hexToDec("ff") === 255, "hexdec");
assert(c.prefixForHosts(50) === 26, "p50");
assert(c.prefixForHosts(20) === 27, "p20");
assert(c.prefixForHosts(10) === 28, "p10");
assert(c.prefixForHosts(2) === 30, "p2");

const v = c.vlsmAllocate("192.168.10.5", 24, [
  { name: "A", hosts: 50 },
  { name: "B", hosts: 20 },
  { name: "C", hosts: 10 },
  { name: "W", hosts: 2 }
]);
assert(v.ok, "vlsm ok");
assert(v.items[0].network === "192.168.10.0" && v.items[0].prefix === 26, "vlsm0");
assert(v.items[1].network === "192.168.10.64" && v.items[1].prefix === 27, "vlsm1");
assert(v.items[2].network === "192.168.10.96" && v.items[2].prefix === 28, "vlsm2");
assert(v.items[3].network === "192.168.10.112" && v.items[3].prefix === 30, "vlsm3 " + JSON.stringify(v.items[3]));

const shop = c.vlsmAllocate("192.168.50.0", 24, [
  { name: "staff", hosts: 30 },
  { name: "guest", hosts: 14 }
]);
assert(shop.items[0].network === "192.168.50.0" && shop.items[0].prefix === 27, "staff");
assert(shop.items[1].network === "192.168.50.32" && shop.items[1].prefix === 28, "guest " + shop.items[1].network);

console.log("calc tests passed");

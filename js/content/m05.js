window.CCNA_MODULES = window.CCNA_MODULES || [];
window.CCNA_MODULES.push({
  id: "m05",
  num: 5,
  group: 2,
  title: { en: "Number Systems", zh: "數制" },
  objective: { en: "Calculate numbers between decimal, binary, and hexadecimal systems.", zh: "在十進位、二進位和十六進位之間換算。" },
  labs: [
    { id: "m05l1", en: "Use the Binary drill and Hex drill in Tools until you can convert ten numbers in a row without the place-value table.", zh: "使用工具裡的二進位練習和十六進位練習，直到你可以連續轉換十個數而不看權值表。" }
  ],
  sections: [
    {
      id: "m05s01",
      title: { en: "Binary Number System", zh: "二進位數制" },
      objective: { en: "Calculate numbers between decimal and binary systems.", zh: "在十進位和二進位之間換算。" },
      diagram: "binary",
      caption: { en: "Eight place values: 128, 64, 32, 16, 8, 4, 2, 1. A 1 means you include that value.", zh: "八個權值：128、64、32、16、8、4、2、1。1 代表要把該權值加進去。" },
      examTerms: [{ en: "binary", zh: "二進位" }, { en: "bit", zh: "位元" }, { en: "octet", zh: "位元組" }],
      blocks: [
        { type: "p", en: "Computers store bits, and a bit is only 0 or 1. An IPv4 address is four octets. An octet is 8 bits and can represent 0 to 255.", zh: "電腦儲存位元，一個位元只有 0 或 1。一個 IPv4 位址有四個位元組。一個位元組是 8 個位元，可以表示 0 到 255。" },
        { type: "ul", items: [
          { en: "Place values from the left of an octet are 128, 64, 32, 16, 8, 4, 2, 1.", zh: "一個位元組由左到右的權值是 128、64、32、16、8、4、2、1。" },
          { en: "To convert binary to decimal, add the place values where the bit is 1. 11000000 is 128+64=192.", zh: "二進位轉十進位時，把位元為 1 的權值相加。11000000 是 128+64=192。" },
          { en: "To convert decimal to binary, ask whether the number is at least each place value, from 128 downward. If yes, write 1 and subtract. If no, write 0.", zh: "十進位轉二進位時，由 128 開始問這個數是否達到該權值。是就寫 1 並減去。否就寫 0。" },
          { en: "200 is 11001000 because 128+64+8=200.", zh: "200 是 11001000，因為 128+64+8=200。" },
          { en: "255 is 11111111. 0 is 00000000. Always write all 8 bits for an octet.", zh: "255 是 11111111。0 是 00000000。一個位元組永遠寫滿 8 個位元。" }
        ]},
        { type: "callout", kind: "example", en: "A subnet mask of 255.255.255.192 ends with 192. In binary that last octet is 11000000. The two 1s are network bits and the six 0s are host bits. You will use this in Module 11.", zh: "子網絡遮罩 255.255.255.192 的最後是 192。二進位的最後一個位元組是 11000000。兩個 1 是網絡位元，六個 0 是主機位元。課題 11 會用到這一點。" },
        { type: "callout", kind: "lab", en: "Open Tools, then Convert, and type 192, 168, 10, and 255. Check the addition line before you trust the bits.", zh: "打開工具，再選進制轉換，輸入 192、168、10 和 255。先核對相加那一行，再相信那些位元。" }
      ],
      quiz: [
        { id: "m05s01q1", type: "mc", q: { en: "What is the decimal value of 11000000?", zh: "11000000 的十進位是多少？" }, options: [
          { id: "a", en: "192", zh: "192" }, { id: "b", en: "128", zh: "128" }, { id: "c", en: "224", zh: "224" }, { id: "d", en: "96", zh: "96" }
        ], answer: "a", why: { en: "128+64=192. The remaining bits are 0.", zh: "128+64=192。其餘位元是 0。" } },
        { id: "m05s01q2", type: "mc", q: { en: "Which binary octet equals decimal 200?", zh: "哪一個二進位位元組等於十進位 200？" }, options: [
          { id: "a", en: "11001000", zh: "11001000" }, { id: "b", en: "11000000", zh: "11000000" }, { id: "c", en: "11100000", zh: "11100000" }, { id: "d", en: "10101000", zh: "10101000" }
        ], answer: "a", why: { en: "11001000 is 128+64+8=200. 11000000 is 192. 11100000 is 224. 10101000 is 168.", zh: "11001000 是 128+64+8=200。11000000 是 192。11100000 是 224。10101000 是 168。" } },
        { id: "m05s01q3", type: "short", q: { en: "Convert 255 to an 8-bit binary number.", zh: "把 255 轉成 8 位二進位。" }, model: { en: "11111111", zh: "11111111" }, keywords: [["11111111"]], why: { en: "Every place value is included: 128+64+32+16+8+4+2+1=255.", zh: "每個權值都要加：128+64+32+16+8+4+2+1=255。" } },
        { id: "m05s01q4", type: "long", q: { en: "Show the steps to convert decimal 172 to binary.", zh: "寫出把十進位 172 轉成二進位的步驟。" }, model: { en: "172 is at least 128, so the first bit is 1 and 44 remains. 44 is less than 64 and less than 32, so those bits are 0. 44 is more than 16, so write 1 and 28 remains. 28 includes 8 and 4. The octet is 10101100.", zh: "172 不小於 128，第一位是 1，餘 44。44 小於 64 也小於 32，這兩位是 0。44 大於 16，寫 1，餘 28。28 包含 8 和 4。位元組是 10101100。" }, points: [
          { en: "Uses the place values 128 down to 1.", zh: "使用由 128 到 1 的權值。" },
          { en: "Subtracts correctly after each 1.", zh: "每次寫 1 之後都正確相減。" },
          { en: "Reaches 10101100.", zh: "得到 10101100。" }
        ], why: { en: "10101100 is 128+32+8+4=172. Writing the subtraction stops you from skipping a place.", zh: "10101100 是 128+32+8+4=172。把相減寫出來，就不會跳過某個權值。" } }
      ]
    },
    {
      id: "m05s02",
      title: { en: "Hexadecimal Number System", zh: "十六進位數制" },
      objective: { en: "Calculate numbers between decimal and hexadecimal systems.", zh: "在十進位和十六進位之間換算。" },
      diagram: "binary",
      caption: { en: "One hex digit is exactly four bits. MAC addresses and IPv6 addresses are written in hex.", zh: "一個十六進位數字剛好是四個位元。MAC 位址和 IPv6 位址用十六進位書寫。" },
      examTerms: [{ en: "hexadecimal", zh: "十六進位" }, { en: "nibble", zh: "半位元組" }, { en: "MAC address", zh: "MAC 位址" }],
      blocks: [
        { type: "p", en: "Hexadecimal uses 16 symbols: 0-9 and then A, B, C, D, E, F for 10 through 15. One hex digit is one nibble, which is 4 bits. Two hex digits are one octet.", zh: "十六進位使用 16 個符號：0 到 9，然後 A、B、C、D、E、F 代表 10 到 15。一個十六進位數字是一個半位元組，即 4 個位元。兩個十六進位數字是一個位元組。" },
        { type: "ul", items: [
          { en: "Convert hex to binary by replacing each digit with 4 bits. C is 1100. 0 is 0000. So C0 is 11000000, which is decimal 192.", zh: "十六進位轉二進位時，把每個數字換成 4 個位元。C 是 1100。0 是 0000。所以 C0 是 11000000，即十進位 192。" },
          { en: "Convert a binary octet to hex by splitting it in half. 11111010 is 1111 and 1010, which is F and A, so FA.", zh: "二進位位元組轉十六進位時，把它分成兩半。11111010 是 1111 和 1010，即 F 和 A，所以是 FA。" },
          { en: "A MAC address is 48 bits, written as 12 hex digits, often in pairs: 00:1A:2B:3C:4D:5E.", zh: "MAC 位址有 48 個位元，寫成 12 個十六進位數字，通常兩位一組：00:1A:2B:3C:4D:5E。" },
          { en: "IPv6 addresses are 128 bits, written as 32 hex digits in eight groups.", zh: "IPv6 位址有 128 個位元，寫成 32 個十六進位數字，分成八組。" },
          { en: "You do not need to fear hex. Convert to 4-bit binary, then to decimal, whenever a value looks unfamiliar.", zh: "不用害怕十六進位。遇到不熟的值，就先轉成 4 位二進位，再轉成十進位。" }
        ]},
        { type: "callout", kind: "example", en: "A network card printed with MAC F0:DE:F1:00:11:22 is not a random code. Each pair is one octet. F0 is 11110000, which is decimal 240.", zh: "網卡上印著的 MAC F0:DE:F1:00:11:22 不是一組亂碼。每兩個字元是一個位元組。F0 是 11110000，即十進位 240。" }
      ],
      quiz: [
        { id: "m05s02q1", type: "mc", q: { en: "What is the decimal value of hex C?", zh: "十六進位 C 的十進位是多少？" }, options: [
          { id: "a", en: "12", zh: "12" }, { id: "b", en: "10", zh: "10" }, { id: "c", en: "15", zh: "15" }, { id: "d", en: "13", zh: "13" }
        ], answer: "a", why: { en: "A is 10, B is 11, C is 12, D is 13, E is 14, F is 15.", zh: "A 是 10，B 是 11，C 是 12，D 是 13，E 是 14，F 是 15。" } },
        { id: "m05s02q2", type: "mc", q: { en: "How many bits are in one hexadecimal digit?", zh: "一個十六進位數字有多少個位元？" }, options: [
          { id: "a", en: "4", zh: "4" }, { id: "b", en: "8", zh: "8" }, { id: "c", en: "16", zh: "16" }, { id: "d", en: "32", zh: "32" }
        ], answer: "a", why: { en: "One hex digit is a nibble, 4 bits. Two hex digits make an octet.", zh: "一個十六進位數字是半位元組，4 個位元。兩個十六進位數字組成一個位元組。" } },
        { id: "m05s02q3", type: "short", q: { en: "Convert hex A3 to 8-bit binary.", zh: "把十六進位 A3 轉成 8 位二進位。" }, model: { en: "10100011", zh: "10100011" }, keywords: [["10100011"]], why: { en: "A is 1010 and 3 is 0011. Join them to get 10100011, which is decimal 163.", zh: "A 是 1010，3 是 0011。連接後是 10100011，即十進位 163。" } }
      ]
    }
  ]
});

// 页面用 <script src> 直接加载本文件，所以加了一行赋值；下面大括号里仍是纯数据。
window.CATALOG = {
  "version": 1,
  "updated": "2026-11-19",
  "currency": "CNY",
  "desc": "配件静态库（v1 骨架）。price 一律 null，等人工核价；priceRef 只是宽区间参考，不是报价。",
  "warning": "所有条目 dataQuality=未核实：参数来自公开资料的典型值，价格全部未抓。装机前必须按具体商品页复核。",

  "captureLog": {
    "date": "2026-11-19",
    "target": "京东自营 / 官方旗舰店",
    "result": "failed",
    "attempts": [
      "item.jd.com/<sku>.html -> HTTP 200 但只返回通用标题页，价格靠 JS 注入",
      "item.m.jd.com/product/<sku>.html -> 能拿到商品名和参数，页面里没有价格字段",
      "search.jd.com -> 302 到 cfe.m.jd.com 风控页，取不到结果",
      "p.3.cn 历史价格接口 -> 域名解析到非公网地址，抓取器直接拒绝"
    ],
    "conclusion": "京东这套前端拿不到静态价，且没有 30 个型号的 SKU 号；人工核价是唯一可行路径。catalog 里 price 全为 null。"
  },

  "parts": [
    {
      "id": "cpu-001", "category": "cpu", "model": "AMD 锐龙5 7500F",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=锐龙5 7500F", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 700, "high": 850, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "无核显，必须配独显",
      "socket": "AM5", "cores": 6, "threads": 12, "tdp": 65, "perf": 70
    },
    {
      "id": "cpu-002", "category": "cpu", "model": "AMD 锐龙7 7800X3D",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=7800X3D", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 2300, "high": 2600, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "游戏特化，3D 缓存",
      "socket": "AM5", "cores": 8, "threads": 16, "tdp": 120, "perf": 88
    },
    {
      "id": "cpu-003", "category": "cpu", "model": "AMD 锐龙5 9600X",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=9600X", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 1300, "high": 1500, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "带核显",
      "socket": "AM5", "cores": 6, "threads": 12, "tdp": 65, "perf": 76
    },
    {
      "id": "cpu-004", "category": "cpu", "model": "Intel 酷睿 i5-12400F",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=i5-12400F", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 550, "high": 700, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "入门性价比，无核显",
      "socket": "LGA1700", "cores": 6, "threads": 12, "tdp": 65, "perf": 62
    },
    {
      "id": "cpu-005", "category": "cpu", "model": "Intel 酷睿 i5-14600KF",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=i5-14600KF", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 1300, "high": 1500, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "14 核 20 线程，无核显，发热偏大",
      "socket": "LGA1700", "cores": 14, "threads": 20, "tdp": 125, "perf": 80
    },

          {
        "id": "cpu-006", "category": "cpu", "model": "AMD Ryzen 5 8400F",
        "price": null, "priceUrl": "https://search.jd.com/Search?keyword=8400F", "priceDate": null,
        "priceNote": "价格由人工核价写入 prices.json（淘宝 R5 8400F 全新散片 ¥599）",
        "priceRef": { "low": 580, "high": 680, "note": "2026-11-20 买家截图，散片" },
        "dataQuality": "参考", "note": "规格来自买家截图；TDP 按官方 65W 记（店铺标 120W，有出入）；性能分 65 为暂定，待校准（低于 7500F 的 70）",
        "socket": "AM5", "cores": 6, "threads": 12, "tdp": 65, "perf": 65
      },
{
      "id": "mb-001", "category": "mb", "model": "微星 MAG B650M MORTAR WIFI",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=B650M 迫击炮", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 1000, "high": 1200, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "AM5 主流 mATX",
      "socket": "AM5", "memGen": "DDR5", "formFactor": "mATX", "vrm": "12+2+1", "memSlots": 4
    },
    {
      "id": "mb-002", "category": "mb", "model": "技嘉 B650M AORUS ELITE AX",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=B650M 小雕", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 900, "high": 1100, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "AM5 小雕",
      "socket": "AM5", "memGen": "DDR5", "formFactor": "mATX", "vrm": "12+2+1", "memSlots": 4
    },
    {
      "id": "mb-003", "category": "mb", "model": "华硕 TUF GAMING B650M-PLUS WIFI",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=TUF B650M-PLUS", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 950, "high": 1150, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "AM5 TUF",
      "socket": "AM5", "memGen": "DDR5", "formFactor": "mATX", "vrm": "12+2", "memSlots": 4
    },
    {
      "id": "mb-004", "category": "mb", "model": "微星 PRO B760M-A WIFI DDR5",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=B760M-A DDR5", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 700, "high": 850, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "LGA1700 中端",
      "socket": "LGA1700", "memGen": "DDR5", "formFactor": "mATX", "vrm": "12+1+1", "memSlots": 4
    },
    {
      "id": "mb-005", "category": "mb", "model": "华硕 PRIME B760M-K D5",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=B760M-K D5", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 550, "high": 700, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "入门 LGA1700，供电偏弱，别配 14600KF 以上",
      "socket": "LGA1700", "memGen": "DDR5", "formFactor": "mATX", "vrm": "8+1+1", "memSlots": 2
    },

    {
      "id": "ram-001", "category": "ram", "model": "金百达 银爵 DDR5 6000 16G×2",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=金百达 银爵 DDR5 6000 32G", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRefStale": true,
      "priceRef": { "low": 500, "high": 650, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "海力士颗粒版更稳",
      "memGen": "DDR5", "freq": 6000, "sizeGb": 32, "sticks": 2
    },
    {
      "id": "ram-002", "category": "ram", "model": "光威 天策 DDR5 6000 16G×2",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=光威 天策 DDR5 6000", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRefStale": true,
      "priceRef": { "low": 480, "high": 620, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "",
      "memGen": "DDR5", "freq": 6000, "sizeGb": 32, "sticks": 2
    },
    {
      "id": "ram-003", "category": "ram", "model": "威刚 XPG 龙耀 D300 DDR5 6000 16G×2",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=威刚 龙耀 D300 DDR5 6000", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRefStale": true,
      "priceRef": { "low": 600, "high": 750, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "带灯",
      "memGen": "DDR5", "freq": 6000, "sizeGb": 32, "sticks": 2
    },
    {
      "id": "ram-004", "category": "ram", "model": "海盗船 复仇者 DDR5 6000 16G×2",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=海盗船 复仇者 DDR5 6000", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRefStale": true,
      "priceRef": { "low": 650, "high": 800, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "",
      "memGen": "DDR5", "freq": 6000, "sizeGb": 32, "sticks": 2
    },

    {
      "id": "gpu-001", "category": "gpu", "model": "NVIDIA GeForce RTX 5060 8G",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=RTX 5060", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRefStale": true,
      "priceRef": { "low": 2000, "high": 2300, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "长度按常见 AIB 双风扇估计，需按具体型号复核",
      "lengthMm": 240, "powerW": 145, "perf": 55, "vramGb": 8
    },
    {
      "id": "gpu-002", "category": "gpu", "model": "NVIDIA GeForce RTX 5060 Ti 16G",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=RTX 5060 Ti 16G", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRefStale": true,
      "priceRef": { "low": 3000, "high": 3400, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "长度按双风扇估计",
      "lengthMm": 245, "powerW": 180, "perf": 62, "vramGb": 16
    },
    {
      "id": "gpu-003", "category": "gpu", "model": "NVIDIA GeForce RTX 5070 12G",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=RTX 5070", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRefStale": true,
      "priceRef": { "low": 4200, "high": 4700, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "三风扇居多，长度 260-300mm 不等",
      "lengthMm": 270, "powerW": 250, "perf": 72, "vramGb": 12
    },
    {
      "id": "gpu-004", "category": "gpu", "model": "AMD Radeon RX 9060 XT 16G",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=RX 9060 XT", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRefStale": true,
      "priceRef": { "low": 2800, "high": 3200, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "",
      "lengthMm": 250, "powerW": 160, "perf": 62, "vramGb": 16
    },
    {
      "id": "gpu-005", "category": "gpu", "model": "NVIDIA GeForce RTX 4060 8G",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=RTX 4060", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRefStale": true,
      "priceRef": { "low": 1900, "high": 2200, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "上代卡，可能有涨价",
      "lengthMm": 230, "powerW": 115, "perf": 48, "vramGb": 8
    },

    {
      "id": "ssd-001", "category": "ssd", "model": "致态 TiPlus7100 1TB",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=致态 TiPlus7100 1TB", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 450, "high": 550, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "PCIe4.0 无缓存主控",
      "iface": "M.2", "capacity": 1024, "readMBs": 7000
    },
    {
      "id": "ssd-002", "category": "ssd", "model": "三星 990 EVO Plus 1TB",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=990 EVO Plus 1TB", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 550, "high": 680, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "",
      "iface": "M.2", "capacity": 1024, "readMBs": 7150
    },
    {
      "id": "ssd-003", "category": "ssd", "model": "西数 SN770 1TB",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=SN770 1TB", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 420, "high": 520, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "",
      "iface": "M.2", "capacity": 1024, "readMBs": 5150
    },
    {
      "id": "ssd-004", "category": "ssd", "model": "铠侠 EXCERIA Pro SE10 1TB",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=铠侠 SE10 1TB", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 480, "high": 600, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "",
      "iface": "M.2", "capacity": 1024, "readMBs": 7300
    },

    {
      "id": "psu-001", "category": "psu", "model": "振华 冰山金蝶 GX650",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=振华 冰山金蝶 GX650", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 400, "high": 480, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "",
      "watt": 650, "cert": "80PLUS 金牌", "modular": "半模组"
    },
    {
      "id": "psu-002", "category": "psu", "model": "海韵 FOCUS GX-750",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=海韵 FOCUS GX-750", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 650, "high": 780, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "",
      "watt": 750, "cert": "80PLUS 金牌", "modular": "全模组"
    },
    {
      "id": "psu-003", "category": "psu", "model": "长城 巨龙 750",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=长城 巨龙 750", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 400, "high": 500, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "",
      "watt": 750, "cert": "80PLUS 金牌", "modular": "全模组"
    },
    {
      "id": "psu-004", "category": "psu", "model": "安钛克 NE650 Gold",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=安钛克 NE650", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 380, "high": 460, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "",
      "watt": 650, "cert": "80PLUS 金牌", "modular": "半模组"
    },

          {
        "id": "mb-006", "category": "mb", "model": "技嘉 B650M GAMING WIFI（白魔鹰）",
        "price": null, "priceUrl": "https://detail.tmall.com/item.htm?id=（多SKU链接，规格选 B650M GAMING WIFI(白魔鹰)）", "priceDate": null,
        "priceNote": "价格由人工核价写入 prices.json（天猫技嘉旗舰店 ¥742.56，平台加补后）",
        "priceRef": { "low": 700, "high": 800, "note": "2026-11-20 人工核价，优惠前 ¥749" },
        "dataQuality": "参考", "note": "多 SKU 链接，选中规格为 B650M GAMING WIFI(白魔鹰)，不是 AORUS ELITE AX(小雕)；供电相数待核",
        "socket": "AM5", "memGen": "DDR5", "formFactor": "mATX", "vrm": "8+1+1", "memSlots": 4
      },
{
      "id": "case-001", "category": "case", "model": "乔思伯 D31",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=乔思伯 D31", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 300, "high": 380, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "限长/限高按官方标称，需复核",
      "supportsFormFactors": ["mATX", "ITX"], "maxGpuLengthMm": 320, "maxCoolerHeightMm": 168
    },
    {
      "id": "case-002", "category": "case", "model": "先马 平头哥 M2",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=先马 平头哥 M2", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 150, "high": 200, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "限长/限高按官方标称，需复核",
      "supportsFormFactors": ["mATX", "ITX"], "maxGpuLengthMm": 330, "maxCoolerHeightMm": 160
    },
    {
      "id": "case-003", "category": "case", "model": "追风者 XT523",
      "price": null, "priceUrl": "https://search.jd.com/Search?keyword=追风者 XT523", "priceDate": null,
      "priceNote": "京东价需登录态+JS 渲染，静态抓取拿不到（2026-11-19 试 item.jd.com / item.m.jd.com / search.jd.com 三次均无价格字段），留空待人工核价",
      "priceRef": { "low": 300, "high": 400, "note": "2026-11 网络观察，待核价" },
      "dataQuality": "未核实", "note": "限长/限高按官方标称，需复核",
      "supportsFormFactors": ["ATX", "mATX", "ITX"], "maxGpuLengthMm": 400, "maxCoolerHeightMm": 175
    }
  ]
}
;

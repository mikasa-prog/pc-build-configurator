// ============================================================
// ⚠️⚠️ 重要：本文件里的价格全部是「演示价」，不是行情！⚠️⚠️
//
//   这 30 条 price 是由 data/catalog.json 里的「参考价区间下限」直接生成的，
//   而那份参考区间本身是凭记忆写的估值，从来没有在任何平台核对过。
//   也就是说：这里面没有一个数字来自真实抓取、截图或人工核价。
//
//   它们唯一的作用是让「自动选型」流程能跑通，看个样子。
//   禁止引用、禁止截图当行情、禁止写进发布版。
//
//   正式使用前：整表替换成真价，并把 sample 去掉 / 改成 false。
// ============================================================
// 格式：{ "配件id": { "price": 数字, "date": "YYYY-MM-DD", "source": "链接或店名", "by": "填的人" } }
// 同 id 的价覆盖 catalog.json 里的 null；没出现在这里的配件 = 未核价，不参与选型、不计入合计。
// ⚠️ window.PRICES = 这行不能删（双击 index.html 才能读到）；脚本两种格式都能读。
// ============================================================
window.PRICES = {
  "cpu-001": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "cpu-002": { "price": 1753, "date": "2026-11-20", "source": "淘宝 AMD 吾专卖店 7800X3D 散片（券后）", "by": "MIKASA", "dataQuality": "已核实" },
  "cpu-003": { "price": 1069, "date": "2026-11-20", "source": "淘宝 R5 9600X 实价（他核，店铺未记）", "by": "MIKASA", "dataQuality": "已核实" },
  "cpu-004": { "price": 838, "date": "2026-11-20", "source": "淘宝 intel 官方店 i5-12400F 中文盒装", "by": "MIKASA", "dataQuality": "已核实" },
  "cpu-005": { "price": 1249, "date": "2026-11-20", "source": "淘宝 小葡萄电脑配件店 i5-14600KF 盒装", "by": "MIKASA", "dataQuality": "已核实" },
  "cpu-006": { "price": 599, "date": "2026-11-20", "source": "淘宝 R5 8400F 全新散片", "by": "MIKASA", "dataQuality": "已核实" },
  "mb-001": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "mb-002": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "mb-003": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "mb-004": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "mb-005": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "mb-006": { "price": 742.56, "date": "2026-11-20", "source": "天猫 技嘉电脑旗舰店 B650M GAMING WIFI(白魔鹰) 平台加补后", "by": "MIKASA", "dataQuality": "已核实" },
  "ram-001": { "price": 1059, "date": "2026-11-20", "source": "ZOL 列表页 https://detail.zol.com.cn/memory/index1440043.shtml", "by": "zol-sync", "dataQuality": "参考价", "note": "32GB（2×16GB）套条；2026-11-29 被周任务误写成 64GB 套条 ¥2199，已回滚" },
  "ram-002": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "ram-003": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "ram-004": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "gpu-001": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "gpu-002": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "gpu-003": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "gpu-004": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "gpu-005": { "price": 2499, "date": "2026-11-22", "source": "ZOL 列表页 https://detail.zol.com.cn/vga/index1794057.shtml", "by": "zol-sync", "dataQuality": "参考价" },
  "ssd-001": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "ssd-002": { "price": 1399, "date": "2026-12-01", "source": "京东 三星 990 EVO Plus 1TB（截图核价，店铺未记）", "by": "MIKASA", "dataQuality": "已核实", "note": "1TB；累计评价 500+" },
  "ssd-003": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "ssd-004": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "psu-001": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "psu-002": { "price": 448.96, "date": "2026-12-01", "source": "京东 海韵 FOCUS GX-750 金牌全模（98新拆机）", "by": "MIKASA", "dataQuality": "已核实", "note": "拆机 98新，非全新；原价 ¥548.96，满200减100 后 ¥448.96" },
  "psu-003": { "price": null, "date": "", "source": "", "by": "cleared", "dataQuality": "未核实" },
  "psu-004": { "price": 439, "date": "2026-12-01", "source": "京东 安钛克 NE650 黑色金牌 ATX3.1（截图核价，店铺未记）", "by": "MIKASA", "dataQuality": "已核实", "note": "650W 金牌，ATX3.1/PCIe5.1" },
  "case-001": { "price": 269, "date": "2026-12-01", "source": "京东 乔思伯 D31 MESH 网孔版 黑色（支持MATX）", "by": "MIKASA", "dataQuality": "已核实", "note": "该 SKU 为 MESH 版；标准版白色同价" },
  "case-002": { "price": 99, "date": "2026-12-01", "source": "京东 先马 平头哥 M2 V1 标准版 黑色", "by": "MIKASA", "dataQuality": "已核实", "note": "到手价，原价 ¥109，每满99减10" },
  "case-003": { "price": 388.6, "date": "2026-12-01", "source": "京东 追风者 XT523 信仰版网孔面板 黑色", "by": "MIKASA", "dataQuality": "已核实", "note": "XT523 网孔面板版" }
};

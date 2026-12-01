// 页面用 <script src> 直接加载本文件，所以加了一行赋值；下面大括号里仍是纯数据。
window.RULES = {
  "version": 1,
  "updated": "2026-11-19",
  "desc": "兼容性规则表（v1 只做硬规则）。tools/validate.ps1 会读这份表去校验数据、并打印组合矩阵。改规则改这里，别改脚本里的逻辑。",

  "psuFormula": {
    "desc": "电源额定瓦数下限 = (CPU TDP + 显卡功耗) × 倍率 + 固定余量，再向上取整到 50W",
    "formula": "ceilTo( (cpu.tdp + gpu.powerW) * 1.5 + 100, 50 )",
    "multiplier": 1.5,
    "headroomW": 100,
    "roundTo": 50,
    "why": "1.5 倍覆盖瞬时尖峰（显卡 boost、CPU 睿频），100W 留给主板/硬盘/风扇和老化衰减。"
  },

  "rules": [
    {
      "id": "cpu-mb-socket",
      "level": "error",
      "title": "CPU 插槽 ↔ 主板插槽",
      "desc": "CPU 的 socket 必须和主板的 socket 完全一致，否则物理插不上。",
      "left": "cpu.socket",
      "op": "eq",
      "right": "mb.socket",
      "example": "锐龙5 7500F(AM5) 只能配 AM5 主板"
    },
    {
      "id": "ram-mb-memgen",
      "level": "error",
      "title": "内存代数 ↔ 主板内存代数",
      "desc": "DDR5 内存插不进 DDR4 板，反之亦然。",
      "left": "ram.memGen",
      "op": "eq",
      "right": "mb.memGen",
      "example": "DDR5 6000 只能配标了 DDR5 的主板"
    },
    {
      "id": "gpu-case-length",
      "level": "error",
      "title": "显卡长度 ↔ 机箱限长",
      "desc": "显卡长度必须小于等于机箱标称的显卡限长，留 0 余量已经算紧的，实际情况还要看前置风扇/硬盘架。",
      "left": "gpu.lengthMm",
      "op": "lte",
      "right": "case.maxGpuLengthMm",
      "example": "270mm 的 RTX 5070 装不进限长 250mm 的机箱"
    },
    {
      "id": "mb-case-formfactor",
      "level": "error",
      "title": "主板板型 ↔ 机箱支持板型",
      "desc": "主板板型必须在机箱的支持列表里。",
      "left": "mb.formFactor",
      "op": "in",
      "right": "case.supportsFormFactors",
      "example": "ATX 主板装不进只标 mATX/ITX 的机箱"
    },
    {
      "id": "psu-watt",
      "level": "error",
      "title": "电源瓦数下限",
      "desc": "电源额定瓦数必须大于等于按 psuFormula 算出来的需求值。",
      "left": "psu.watt",
      "op": "gteFormula",
      "right": "psuFormula",
      "example": "7800X3D(120W) + RTX 5070(250W) = (120+250)×1.5+100 = 655 → 取整 700W"
    }
  ],

  "softRules": [
    {
      "id": "vrm-hint",
      "level": "warn",
      "title": "主板供电与 CPU 功耗",
      "desc": "主板 vrm 相数偏少又配高 TDP CPU（≥120W）时，供电可能过热降频。v1 只在报告里提示，不拦截。",
      "trigger": "cpu.tdp >= 120 且 mb.vrm 首段数字 < 10"
    },
    {
      "id": "gpu-clearance",
      "level": "warn",
      "title": "显卡长度余量",
      "desc": "显卡长度与机箱限长相差小于 10mm 时提示：实际还要扣掉前置风扇和硬盘架的厚度。",
      "trigger": "case.maxGpuLengthMm - gpu.lengthMm < 10"
    }
  ],

  "notCoveredYet": [
    "散热器高度 vs 机箱限高（v1 没有散热器类，字段已留在机箱里）",
    "电源线材长度 vs 机箱走线",
    "内存频率 vs 主板/CPU 支持上限",
    "M.2 插槽数量与协议版本",
    "显卡供电接口（8pin/12VHPWR）数量"
  ]
}
;

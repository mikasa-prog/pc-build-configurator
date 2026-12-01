/* ============================================================
   装机配置器 · 逻辑 v2.2
   ------------------------------------------------------------
   三件事：
   1. 四档预算（parts.json 的 budgetTiers）：6000 / 8000 / 10000 / 12000，
      6000 档不含独显、走 CPU 核显（noGpu:true）
   2. 按 parts.json 的占比，把预算拆成各类配件的建议金额和允许区间
   3. 读 prices/prices.json 的众包价格：有价的显示「已核价 + 最低价」，
      没价的显示「未核价」，且不计入合计

   数据都在 json 里，这个文件不写死任何配置数字。
   ============================================================ */

(function () {
  'use strict';

  // ---------- 1. 读数据 ----------
  // 两个 json 都在 index.html 里用 <script src> 引入：
  //   parts.json         -> window.PARTS_CONFIG
  //   prices/prices.json -> window.PRICES
  // 用 fetch 会被浏览器的本地文件策略拦掉，双击就打不开了。
  var CFG = window.PARTS_CONFIG;
  var PRICES = window.PRICES || {};

  var tiersEl  = document.getElementById('tiers');
  var tierNoteEl = document.getElementById('tier-note');
  var memPlansEl = document.getElementById('mem-plans');
  var memNoteEl  = document.getElementById('mem-note');
  var hintEl   = document.getElementById('hint');
  var resultEl = document.getElementById('result');
  var summaryEl = document.getElementById('summary');
  var totalEl  = document.getElementById('total');
  var tbodyEl  = document.getElementById('tbody');

  if (!CFG) {
    showHints(['没有读到 parts.json：请确认它和 index.html 在同一个文件夹里，文件名没被改过。']);
    return;
  }

  // 类别中文名 -> catalog 里的 id 前缀（cpu-001 里的 cpu）
  var PREFIX_OF = {
    'CPU': 'cpu', '主板': 'mb', '内存': 'ram', '显卡': 'gpu',
    '固态': 'ssd', '电源': 'psu', '机箱': 'case'
  };

  // ---------- 2. 小工具 ----------
  function round10(n) { return Math.round(n / 10) * 10; }
  function money(n) { return '¥' + Number(n).toLocaleString('zh-CN'); }
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }
  function has(obj, key) { return Object.prototype.hasOwnProperty.call(obj, key); }

  // 从型号库按 id 找规格
  function catalogById(id) {
    var all = (window.CATALOG && window.CATALOG.parts) || [];
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === id) return all[i];
    }
    return null;
  }

  // 统计某一类的价格：几个已核价、最低多少、里面有没有示例数据
  // plan：内存方案（存在时只统计「条数 + 总容量」对得上的型号）
  function priceStats(catName, plan) {
    var prefix = has(PREFIX_OF, catName) ? PREFIX_OF[catName] : null;
    var out = { count: 0, min: null, samples: 0, refs: 0, verified: 0, tier: 0, minSample: false, minRef: false, minVerified: false };
    if (!prefix) return out;

    var matchPlan = null;
    if (plan && catName === '内存') {
      matchPlan = function (id) {
        var it = catalogById(id);
        if (!it) return false;
        return (Number(it.sticks) || 0) === Number(plan.sticks) &&
               (Number(it.sizeGb) || 0) === Number(plan.sizeGb);
      };
    }

    for (var id in PRICES) {
      if (!has(PRICES, id)) continue;
      if (id.indexOf(prefix + '-') !== 0) continue;
      if (matchPlan && !matchPlan(id)) continue;
      var e = PRICES[id];
      if (!e || typeof e.price !== 'number' || !isFinite(e.price) || e.price <= 0) continue;

      out.count++;
      if (e.sample === true) out.samples++;
      if (e.dataQuality === '参考价') out.refs++;
      if (e.dataQuality === '已核实') out.verified++;

      // 展示用的最低价：已核实 > 参考价 > 演示价
      var tier = (e.dataQuality === '已核实') ? 3 : (e.dataQuality === '参考价' ? 2 : (e.sample === true ? 1 : 0));
      if (tier > out.tier || (tier === out.tier && (out.min === null || e.price < out.min))) {
        out.tier = tier;
        out.min = e.price;
      }
    }
    out.minVerified = (out.tier === 3);
    out.minRef = (out.tier === 2);
    out.minSample = (out.tier === 1);
    return out;
  }
  // 全表里有多少条示例数据（正式发布前要删掉）
  var sampleTotal = 0;
  for (var sid in PRICES) {
    if (has(PRICES, sid) && PRICES[sid] && PRICES[sid].sample === true) sampleTotal++;
  }

  // ---------- 3. 预算档 ----------
  var TIERS = (CFG.budgetTiers || []).slice();
  var currentTier = null;

  function fmtAmount(n) { return '¥' + Number(n).toLocaleString('zh-CN'); }

  function renderTiers() {
    if (!tiersEl) return;
    var html = '';
    for (var i = 0; i < TIERS.length; i++) {
      var t = TIERS[i];
      html += '<button type="button" class="tier' + (t.noGpu ? ' tier-nogpu' : '') + '"' +
        ' data-amount="' + Number(t.amount) + '" aria-pressed="false">' +
        '<span class="tier-amt">' + fmtAmount(t.amount) + '</span>' +
        '<span class="tier-desc">' + (t.desc || '') + '</span>' +
        '</button>';
    }
    tiersEl.innerHTML = html;

    var btns = tiersEl.querySelectorAll('.tier');
    for (var j = 0; j < btns.length; j++) {
      btns[j].addEventListener('click', function (ev) {
        selectTier(Number(ev.currentTarget.getAttribute('data-amount')));
      });
    }
  }

  function selectTier(amount) {
    var t = null;
    for (var i = 0; i < TIERS.length; i++) {
      if (Number(TIERS[i].amount) === Number(amount)) { t = TIERS[i]; break; }
    }
    if (!t) return;
    currentTier = t;

    var btns = tiersEl.querySelectorAll('.tier');
    for (var j = 0; j < btns.length; j++) {
      var on = Number(btns[j].getAttribute('data-amount')) === Number(t.amount);
      btns[j].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    if (tierNoteEl) {
      tierNoteEl.textContent = fmtAmount(t.amount) + ' 档：' + (t.desc || '') +
        (t.noGpu ? ' · 显卡不参与分配，CPU 需带核显' : '');
    }
    run();
  }

  // ---------- 3b. 内存方案 ----------
  var MEM_PLANS = (CFG.memoryPlans || []).slice();
  var currentMem = null;

  function renderMemPlans() {
    if (!memPlansEl) return;
    var html = '';
    for (var i = 0; i < MEM_PLANS.length; i++) {
      var p = MEM_PLANS[i];
      html += '<button type="button" class="mem-pill" data-plan="' + p.id + '" aria-pressed="false">' +
        '<span class="mem-main">' + p.label + '</span>' +
        '<span class="mem-tag">' + (p.tag || '') + '</span>' +
        '</button>';
    }
    memPlansEl.innerHTML = html;

    var btns = memPlansEl.querySelectorAll('.mem-pill');
    for (var j = 0; j < btns.length; j++) {
      btns[j].addEventListener('click', function (ev) {
        selectMemPlan(ev.currentTarget.getAttribute('data-plan'));
      });
    }
  }

  function selectMemPlan(id) {
    var p = null;
    for (var i = 0; i < MEM_PLANS.length; i++) {
      if (MEM_PLANS[i].id === id) { p = MEM_PLANS[i]; break; }
    }
    if (!p) return;
    currentMem = p;

    var btns = memPlansEl.querySelectorAll('.mem-pill');
    for (var j = 0; j < btns.length; j++) {
      var on = btns[j].getAttribute('data-plan') === p.id;
      btns[j].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    if (memNoteEl) {
      memNoteEl.textContent = '内存 ' + p.label + '（' + (p.tag || '') + '）：' + (p.note || '') +
        '；预算占比按 ' + p.ratio + '% 分，选型只挑 ' + p.label + ' 规格的条。';
    }
    run();
  }

  function defaultMemPlan() {
    for (var i = 0; i < MEM_PLANS.length; i++) {
      if (MEM_PLANS[i].default === true) return MEM_PLANS[i];
    }
    return MEM_PLANS[0] || null;
  }

  function run() {
    var t = currentTier;
    if (!t) return;

    var hints = [];

    if (!window.PRICES) {
      hints.push('没读到 prices/prices.json，本次全部按「未核价」处理（页面不会崩）。');
    }
    if (sampleTotal > 0) {
      hints.push('价格表里有 ' + sampleTotal + ' 条演示价（sample:true），不是真实行情，正式发布前必须整表替换。');
    }

    var budget = Number(t.amount);
    var noGpu = !!t.noGpu;
    if (!(budget > 0)) {
      return showHints(['parts.json 的 budgetTiers 里金额不对（要写正数）。'].concat(hints));
    }

    // 3.1 超范围提示（档位固定，一般不会触发）
    var range = CFG.budgetRange || {};
    if (range.min && budget < range.min) {
      hints.push('预算低于建议下限' + money(range.min) + '，不少配件这个价拿不下来，结果仅供参考。');
    }
    if (range.max && budget > range.max) {
      hints.push('预算高于建议上限' + money(range.max) + '，这套占比不一定还合适。');
    }

    // 3.2 缓冲
    var rawBuffer = Number(CFG.bufferPercent);
    var bufferPct = clamp(isFinite(rawBuffer) ? rawBuffer : 6.5, 5, 8);
    if (isFinite(rawBuffer) && rawBuffer !== bufferPct) {
      hints.push('parts.json 里的缓冲是' + rawBuffer + '%，超出 5%~8%，已按' + bufferPct + '%算。');
    }
    var usable = budget * (1 - bufferPct / 100);

    // 3.3 参与分配的配件：6000 档（noGpu）剔掉显卡
    var parts = (CFG.parts || []).filter(function (p) { return !noGpu || p.name !== '显卡'; });
    if (!parts.length) {
      return showHints(['parts.json 里没有 parts 数组，没法算。'].concat(hints));
    }

    // 3.3b 内存方案：用它自己的占比和区间覆盖「内存」这一行
    var plan = currentMem;
    if (plan) {
      parts = parts.map(function (p) {
        if (p.name !== '内存') return p;
        var q = {};
        for (var k in p) q[k] = p[k];
        q.ratio = Number(plan.ratio) || q.ratio;
        q.min = isFinite(Number(plan.min)) ? Number(plan.min) : q.ratio;
        q.max = isFinite(Number(plan.max)) ? Number(plan.max) : q.ratio;
        return q;
      });
    }

    if (noGpu) {
      hints.push(fmtAmount(budget) + ' 档不含显卡：显卡不占预算、不参与选型，CPU 按带核显的挑。');
    }

    // 3.4 占比归一化
    var sumRatio = 0;
    for (var i = 0; i < parts.length; i++) {
      sumRatio += Number(parts[i].ratio) || 0;
    }
    if (sumRatio <= 0) {
      return showHints(['parts.json 里的占比全是 0，没法算。'].concat(hints));
    }
    if (!noGpu && !plan && Math.abs(sumRatio - 100) > 0.01) {
      hints.push('parts.json 里的占比合计是 ' + sumRatio + '%，不是 100，已按比例自动折算。');
    }

    // 3.5 出数
    var rows = [];
    for (var j = 0; j < parts.length; j++) {
      var p = parts[j];
      var r = Number(p.ratio) || 0;
      var lo = Number(p.min);
      var hi = Number(p.max);
      if (!isFinite(lo)) lo = r;
      if (!isFinite(hi)) hi = r;

      var st = priceStats(p.name, plan);

      rows.push({
        name: p.name || '未命名',
        ratio: r / sumRatio * 100,
        amount: round10(usable * r / sumRatio),
        lo: round10(usable * lo / sumRatio),
        hi: round10(usable * hi / sumRatio),
        priced: st.count > 0,
        priceCount: st.count,
        minPrice: st.min,
        samples: st.samples,
        minSample: st.minSample,
        minRef: st.minRef,
        minVerified: st.minVerified
      });
    }

    var memRow = null;
    for (var m = 0; m < rows.length; m++) {
      if (rows[m].name === '内存') memRow = rows[m];
    }
    if (memRow && !memRow.priced && plan) {
      hints.push('内存「' + plan.label + '」：型号库里没有已核价的这种规格，这一项显示未核价、不计入合计，也选不出型号。');
    }

    render(rows, budget, bufferPct, usable, { noGpu: noGpu, plan: plan });
    renderBuild(rows, usable, { noGpu: noGpu, plan: plan });
    showHints(hints);
  }

  // ---------- 4. 渲染 ----------
  function render(rows, budget, bufferPct, usable, opts) {
    var noGpu = !!(opts && opts.noGpu);
    var html = '';
    var allocated = 0;      // 按占比算出来的建议金额合计
    var covered = 0;        // 有价格的类别数
    var priceSum = 0;       // 已核价类别的最低价合计
    var overCount = 0;      // 实际价超出该类允许区间上限的类别数

    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      allocated += row.amount;

      var priceCell;
      var over = 0;         // 超出的金额，0 表示没超

      if (row.priced) {
        covered++;
        priceSum += row.minPrice;
        priceCell = row.priceCount + ' 个 · ' + money(row.minPrice);
        if (row.minVerified) priceCell += ' <span class="badge badge-verified">已核实</span>';
        else if (row.minRef) priceCell += ' <span class="badge badge-ref">参考价</span>';
        else if (row.minSample) priceCell += ' <span class="badge badge-demo">演示价</span>';

        // 最低实际价 > 该类允许区间上限 → 这一行标红，并写明超出多少
        if (row.minPrice > row.hi) {
          over = row.minPrice - row.hi;
          overCount++;
          priceCell += ' <span class="over">超出建议 ' + money(over) + '</span>';
        }
      } else {
        priceCell = '<span class="muted">未核价</span>';
      }

      var rowClass = '';
      if (!row.priced) rowClass = ' class="row-empty"';
      else if (over > 0) rowClass = ' class="row-over"';

      html += '<tr' + rowClass + '>' +
        '<td>' + row.name + '</td>' +
        '<td>' + row.ratio.toFixed(1) + '%</td>' +
        '<td>' + money(row.amount) + '</td>' +
        '<td>' + money(row.lo) + ' – ' + money(row.hi) + '</td>' +
        '<td>' + priceCell + '</td>' +
        '</tr>';
    }

    tbodyEl.innerHTML = html;

    // 汇总：预算 → 缓冲 → 可分配
    var diff = round10(usable) - allocated;
    var diffText = diff === 0 ? '' : '，与可分配差' + money(Math.abs(diff)) + '（取整）';

    summaryEl.textContent =
      '预算' + money(budget) + (noGpu ? '（不含显卡，用核显）' : '') +
      ' → 预留缓冲' + bufferPct + '%（' + money(round10(budget * bufferPct / 100)) + '）' +
      ' → 可分配' + money(round10(usable)) +
      '；' + rows.length + ' 类建议金额合计' + money(allocated) + diffText;

    // 合计：只算已核价的类别，各自取该类最低价
    var missing = rows.length - covered;
    var totalText = '已核价 ' + covered + '/' + rows.length + ' 类，' +
      '按各类最低价合计 ' + (covered > 0 ? money(priceSum) : '¥0');
    if (missing > 0) {
      totalText += '；剩余 ' + missing + ' 类未核价，不计入合计';
    }
    if (overCount > 0) {
      totalText += '；有 ' + overCount + ' 类超出建议';
    }
    totalEl.textContent = totalText;
    totalEl.className = missing > 0 ? 'total total-warn' : 'total';

    resultEl.hidden = false;
  }

  // ---------- 5. 提示条 ----------
  function showHints(list) {
    if (!list || !list.length) {
      hintEl.hidden = true;
      hintEl.textContent = '';
      return;
    }
    hintEl.hidden = false;
    hintEl.textContent = list.join('　');
  }
  // ---------- 6. 自动选型（贪心，不做优化）----------
  //   1) 每类先按 parts.json 的「允许区间上限」卡预算
  //   2) 显卡挑上限内性能分最高的
  //   3) CPU 与主板成对挑：板买不起的 CPU 直接跳过
  //   4) 内存跟主板代数，机箱跟显卡长度和主板板型，电源按公式算下限
  //   5) 任何一步挑不出来都只记原因，不硬凑

  var BUILD_CATS = [
    { key: 'CPU',  prefix: 'cpu'  },
    { key: '主板', prefix: 'mb'   },
    { key: '内存', prefix: 'ram'  },
    { key: '显卡', prefix: 'gpu'  },
    { key: '固态', prefix: 'ssd'  },
    { key: '电源', prefix: 'psu'  },
    { key: '机箱', prefix: 'case' }
  ];

  function catalogParts() {
    if (!window.CATALOG || !window.CATALOG.parts) return [];
    return window.CATALOG.parts;
  }

  function pricedPool(prefix) {
    var out = [];
    var all = catalogParts();
    for (var i = 0; i < all.length; i++) {
      var it = all[i];
      if (it.category !== prefix) continue;
      var pr = PRICES[it.id];
      if (!pr || typeof pr.price !== 'number' || !isFinite(pr.price) || pr.price <= 0) continue;
      out.push({ spec: it, price: pr.price, id: it.id, sample: pr.sample === true, ref: pr.dataQuality === '参考价', verified: pr.dataQuality === '已核实' });
    }
    return out;
  }

  function sorted(list, fn) { return list.slice().sort(fn); }

  function psuNeed(cpuTdp, gpuW) {
    var f = (window.RULES && window.RULES.psuFormula) || { multiplier: 1.5, headroomW: 100, roundTo: 50 };
    var raw = (cpuTdp + gpuW) * Number(f.multiplier) + Number(f.headroomW);
    var r = Number(f.roundTo) || 50;
    return Math.ceil(raw / r) * r;
  }

  // CPU 是否带核显：catalog 的 note 写了「核显」且没写「无核显」
  function hasIgu(spec) {
    var note = String((spec && spec.note) || '');
    return note.indexOf('核显') >= 0 && note.indexOf('无核显') < 0;
  }

  function selectBuild(capOf, opts) {
    var items = {}, why = {}, fail = {};
    var noGpu = !!(opts && opts.noGpu);

    // --- 显卡（6000 档走核显，整段跳过）---
    var gpu = null;
    if (!noGpu) {
      var gpuAll = pricedPool('gpu');
      gpu = sorted(gpuAll.filter(function (x) { return x.price <= capOf['显卡']; }), function (a, b) {
        if (b.spec.perf !== a.spec.perf) return b.spec.perf - a.spec.perf;
        return a.price - b.price;
      })[0] || null;
      if (gpu) {
        why.gpu = '性能分 ' + gpu.spec.perf + '，' + money(capOf['显卡']) + ' 上限内最高';
      } else if (!gpuAll.length) {
        fail.gpu = { type: 'none' };
      } else {
        fail.gpu = { type: 'budget', need: sorted(gpuAll, function (a, b) { return a.price - b.price; })[0].price, cap: capOf['显卡'] };
      }
    }
    items.gpu = gpu;

    // --- CPU + 主板（成对）---
    var cpuAll = pricedPool('cpu');
    // 核显方案只从「带核显」的 CPU 里挑
    var cpuPool = noGpu ? cpuAll.filter(function (x) { return hasIgu(x.spec); }) : cpuAll;
    var mbAll  = pricedPool('mb');
    var cpuInCap = cpuPool.filter(function (x) { return x.price <= capOf['CPU']; });
    var mbInCap  = mbAll.filter(function (x) { return x.price <= capOf['主板']; });
    var cpu = null, mb = null;

    var cpuSorted = sorted(cpuInCap, function (a, b) { return b.spec.perf - a.spec.perf; });
    for (var i = 0; i < cpuSorted.length; i++) {
      var c = cpuSorted[i];
      var fits = mbInCap.filter(function (x) { return x.spec.socket === c.spec.socket; });
      if (fits.length) {
        cpu = c;
        mb = sorted(fits, function (a, b) { return b.price - a.price; })[0];
        break;
      }
    }
    items.cpu = cpu; items.mb = mb;
    if (cpu && mb) {
      why.cpu = '性能分 ' + cpu.spec.perf + (noGpu ? '，带核显' : '') + '，预算内最高且配得上有货的主板';
      why.mb  = cpu.spec.socket + ' 插槽，' + money(capOf['主板']) + ' 上限内能买到的最高档';
    } else if (!cpuAll.length) {
      fail.cpu = { type: 'none' };
      fail.mb  = { type: 'none' };
    } else if (noGpu && !cpuPool.length) {
      fail.cpu = { type: 'noIgu' };
      fail.mb  = { type: 'noIgu' };
    } else if (!mbAll.length) {
      fail.cpu = { type: 'noMb' };
      fail.mb  = { type: 'none' };
    } else if (!cpuInCap.length) {
      fail.cpu = { type: 'budget', what: 'CPU', need: sorted(cpuPool, function (a, b) { return a.price - b.price; })[0].price, cap: capOf['CPU'] };
      fail.mb  = fail.cpu;
    } else if (!mbInCap.length) {
      fail.cpu = { type: 'budget', what: '主板', need: sorted(mbAll, function (a, b) { return a.price - b.price; })[0].price, cap: capOf['主板'] };
      fail.mb  = fail.cpu;
    } else {
      fail.cpu = { type: 'compat' };
      fail.mb  = { type: 'compat' };
    }

    // --- 内存（跟主板代数，且必须对得上选中的内存方案）---
    var plan = opts && opts.plan;
    var ramAll = pricedPool('ram');
    var ramPool = ramAll.filter(function (x) {
      if (!plan) return true;
      return (Number(x.spec.sticks) || 0) === Number(plan.sticks) &&
             (Number(x.spec.sizeGb) || 0) === Number(plan.sizeGb);
    });
    var ram = null;
    if (mb) {
      ram = sorted(ramPool.filter(function (x) {
        return x.spec.memGen === mb.spec.memGen && x.price <= capOf['内存'];
      }), function (a, b) {
        if (b.spec.freq !== a.spec.freq) return b.spec.freq - a.spec.freq;
        if (b.spec.sizeGb !== a.spec.sizeGb) return b.spec.sizeGb - a.spec.sizeGb;
        return a.price - b.price;
      })[0] || null;
    }
    items.ram = ram;
    if (ram) {
      why.ram = mb.spec.memGen + ' ' + ram.spec.freq + 'MT/s ' + ram.spec.sizeGb + 'GB' +
        (plan ? '（' + plan.label + '）' : '') + '，同类最高频';
    } else if (!ramPool.length) {
      fail.ram = plan ? { type: 'noPlanModel', plan: plan.label } : { type: 'none' };
    } else {
      var ramInCap = ramPool.filter(function (x) { return x.price <= capOf['内存']; });
      fail.ram = ramInCap.length ? { type: 'compat' }
        : { type: 'budget', need: sorted(ramPool, function (a, b) { return a.price - b.price; })[0].price, cap: capOf['内存'] };
    }

    // --- 机箱（有独显看显卡长度；核显方案只看主板板型）---
    var caseAll = pricedPool('case');
    var box = null;
    var caseReady = noGpu ? !!mb : (!!gpu && !!mb);
    if (caseReady) {
      box = sorted(caseAll.filter(function (x) {
        var ff = x.spec.supportsFormFactors || [];
        if (noGpu) {
          return ff.indexOf(mb.spec.formFactor) >= 0 && x.price <= capOf['机箱'];
        }
        return x.spec.maxGpuLengthMm >= gpu.spec.lengthMm &&
               ff.indexOf(mb.spec.formFactor) >= 0 &&
               x.price <= capOf['机箱'];
      }), function (a, b) { return a.price - b.price; })[0] || null;
    }
    items.case = box;
    if (box) {
      why.case = noGpu
        ? '支持 ' + mb.spec.formFactor + ' 板型，' + money(capOf['机箱']) + ' 内最便宜'
        : '限长 ' + box.spec.maxGpuLengthMm + 'mm 装得下 ' + gpu.spec.lengthMm + 'mm 的卡，支持 ' + mb.spec.formFactor;
    } else if (!caseAll.length) {
      fail.case = { type: 'none' };
    } else if (!caseReady) {
      fail.case = { type: 'dep', dep: (!mb ? '主板' : '显卡') };
    } else {
      fail.case = { type: 'compat' };
    }

    // --- 固态（预算内读速最高）---
    var ssdAll = pricedPool('ssd');
    var ssd = sorted(ssdAll.filter(function (x) { return x.price <= capOf['固态']; }), function (a, b) {
      if (b.spec.readMBs !== a.spec.readMBs) return b.spec.readMBs - a.spec.readMBs;
      return a.price - b.price;
    })[0] || null;
    items.ssd = ssd;
    if (ssd) {
      why.ssd = ssd.spec.capacity + 'GB，读 ' + ssd.spec.readMBs + 'MB/s，预算内最快';
    } else if (!ssdAll.length) {
      fail.ssd = { type: 'none' };
    } else {
      fail.ssd = { type: 'budget', need: sorted(ssdAll, function (a, b) { return a.price - b.price; })[0].price, cap: capOf['固态'] };
    }

    // --- 电源（满足公式的前提下最便宜；核显方案按 0W 显卡算）---
    var psuAll = pricedPool('psu');
    var psu = null, needW = 0;
    if (cpu) {
      needW = psuNeed(cpu.spec.tdp, gpu ? gpu.spec.powerW : 0);
      psu = sorted(psuAll.filter(function (x) {
        return x.spec.watt >= needW && x.price <= capOf['电源'];
      }), function (a, b) { return a.price - b.price; })[0] || null;
    }
    items.psu = psu;
    if (psu) {
      why.psu = '需求 ' + needW + 'W（' + cpu.spec.tdp + 'W' + (gpu ? '+' + gpu.spec.powerW + 'W' : ' + 核显') +
        ' 加余量），' + psu.spec.watt + 'W 够用且最便宜';
    } else if (!psuAll.length) {
      fail.psu = { type: 'none' };
    } else if (!cpu) {
      fail.psu = { type: 'dep', dep: 'CPU' };
    } else {
      fail.psu = { type: 'compat' };
    }

    return { items: items, why: why, fail: fail, needW: needW };
  }

  function checkCompat(b, opts) {
    var it = b.items;
    var noGpu = !!(opts && opts.noGpu);
    var out = [];

    out.push({
      title: 'CPU 插槽 ↔ 主板插槽',
      ok: !!(it.cpu && it.mb && it.cpu.spec.socket === it.mb.spec.socket),
      detail: (it.cpu && it.mb) ? (it.cpu.spec.socket + ' / ' + it.mb.spec.socket) : '缺 CPU 或主板'
    });
    out.push({
      title: '内存代数 ↔ 主板内存代数',
      ok: !!(it.ram && it.mb && it.ram.spec.memGen === it.mb.spec.memGen),
      detail: (it.ram && it.mb) ? (it.ram.spec.memGen + ' / ' + it.mb.spec.memGen) : '缺内存或主板'
    });
    if (!noGpu) {
      out.push({
        title: '显卡长度 ↔ 机箱限长',
        ok: !!(it.gpu && it.case && it.gpu.spec.lengthMm <= it.case.spec.maxGpuLengthMm),
        detail: (it.gpu && it.case) ? (it.gpu.spec.lengthMm + 'mm ≤ ' + it.case.spec.maxGpuLengthMm + 'mm') : '缺显卡或机箱'
      });
    }
    out.push({
      title: '主板板型 ↔ 机箱支持板型',
      ok: !!(it.mb && it.case && (it.case.spec.supportsFormFactors || []).indexOf(it.mb.spec.formFactor) >= 0),
      detail: (it.mb && it.case) ? (it.mb.spec.formFactor + ' ∈ [' + (it.case.spec.supportsFormFactors || []).join('/') + ']') : '缺主板或机箱'
    });
    var needW = it.cpu ? psuNeed(it.cpu.spec.tdp, it.gpu ? it.gpu.spec.powerW : 0) : 0;
    out.push({
      title: '电源瓦数下限',
      ok: !!(it.psu && it.cpu && it.psu.spec.watt >= needW),
      detail: (it.psu && it.cpu)
        ? (it.psu.spec.watt + 'W ≥ 需求 ' + needW + 'W')
        : '缺电源或 CPU'
    });
    return out;
  }

  function failText(f) {
    if (!f) return '';
    if (f.type === 'none') return '这一类未核价，无法选出';
    if (f.type === 'noMb') return '没有已核价的主板，CPU 配不上';
    if (f.type === 'noIgu') return '没有已核价且带核显的 CPU，核显方案配不了';
    if (f.type === 'noPlanModel') return '型号库里还没有已核价的 ' + f.plan + ' 内存';
    if (f.type === 'budget') {
      return '预算不够：最便宜的' + (f.what || '型号') + ' ' + money(f.need) + '，上限 ' + money(f.cap) + '，差 ' + money(f.need - f.cap);
    }
    if (f.type === 'dep') return '前一步没选出' + f.dep + '，没法确定这一项';
    return '有候选，但没有能同时通过兼容规则的';
  }

  function pricedCount() {
    var n = 0;
    for (var k in PRICES) if (has(PRICES, k) && PRICES[k] && typeof PRICES[k].price === 'number') n++;
    return n;
  }

  function renderBuild(rows, usable, opts) {
    var sec = document.getElementById('build');
    if (!sec) return;
    var noGpu = !!(opts && opts.noGpu);
    var cats = noGpu ? BUILD_CATS.filter(function (c) { return c.key !== '显卡'; }) : BUILD_CATS;

    var capOf = {};
    for (var i = 0; i < rows.length; i++) capOf[rows[i].name] = rows[i].hi;

    var b = selectBuild(capOf, opts);
    var checks = checkCompat(b, opts);

    var note = document.getElementById('build-note');
    if (sampleTotal > 0) {
      note.className = 'notice notice-warn';
      note.textContent = '⚠️ 价格表里还有 ' + sampleTotal + ' 条「演示价」（sample:true，非真实行情），其余 ' + (pricedCount() - sampleTotal) + ' 条是 ZOL 参考价。演示价仅用于跑通流程。';
    } else {
      note.className = 'notice';
      note.textContent = '价格来自 prices/prices.json：' + pricedCount() + ' 条已核价，' + (Object.keys(PRICES).length - pricedCount()) + ' 条未核价。只有已核价的型号会参与选型。';
    }

    var html = '';
    var total = 0, filled = 0;
    var missingNone = [], missingBudget = [], missingDep = [];

    for (var j = 0; j < cats.length; j++) {
      var cat = cats[j].key;
      var key = cats[j].prefix;
      var item = b.items[key];

      if (item) {
        filled++;
        total += item.price;
        html += '<tr>' +
          '<td>' + cat + '</td>' +
          '<td>' + item.spec.model + '</td>' +
          '<td>' + money(item.price) + (item.verified ? ' <span class="badge badge-verified">已核实</span>' : (item.ref ? ' <span class="badge badge-ref">参考价</span>' : (item.sample ? ' <span class="badge badge-demo">演示价</span>' : ''))) + '</td>' +
          '<td class="why">' + (b.why[key] || '') + '</td>' +
          '</tr>';
      } else {
        var fr = b.fail[key];
        if (fr && fr.type === 'budget') missingBudget.push(cat);
        else if (fr && fr.type === 'noMb') missingDep.push(cat + '（没有已核价的主板）');
        else missingNone.push(cat);
        html += '<tr class="row-empty">' +
          '<td>' + cat + '</td>' +
          '<td>—</td>' +
          '<td>—</td>' +
          '<td class="why">' + failText(b.fail[key]) + '</td>' +
          '</tr>';
      }
    }
    document.getElementById('build-body').innerHTML = html;

    var totalEl = document.getElementById('build-total');
    var txt;
    if (filled < cats.length) {
      // 缺件就明说，不拿假价凑
      var why = [];
      if (missingNone.length)   why.push(missingNone.join('、') + ' 未核价');
      if (missingBudget.length) why.push(missingBudget.join('、') + ' 价格超出该类上限');
      if (missingDep.length)    why.push(missingDep.join('、'));
      txt = '配不齐：只选出 ' + filled + '/' + cats.length + ' 类，无法给出完整配置。' +
            '缺 ' + (cats.length - filled) + ' 类 —— ' + why.join('；') +
            '。已选部分合计 ' + money(total) + '（可分配 ' + money(round10(usable)) + '）';
      totalEl.className = 'total total-warn';
    } else if (total > usable) {
      txt = '已选出 ' + cats.length + '/' + cats.length + ' 类，合计 ' + money(total) + '，超出可分配 ' + money(round10(usable)) +
            ' 共 ' + money(total - round10(usable));
      totalEl.className = 'total total-warn';
    } else {
      txt = '已选出 ' + cats.length + '/' + cats.length + ' 类，合计 ' + money(total) + '；可分配 ' + money(round10(usable)) + '；预算内完成';
      totalEl.className = 'total';
    }
    totalEl.textContent = txt;

    var ul = document.getElementById('compat-list');
    var li = '';
    for (var m = 0; m < checks.length; m++) {
      li += '<li class="' + (checks[m].ok ? 'ok' : 'bad') + '">' +
        '<span class="mark">' + (checks[m].ok ? '✓' : '✗') + '</span>' +
        '<span class="ct">' + checks[m].title + '</span>' +
        '<span class="cd">' + checks[m].detail + '</span>' +
        '</li>';
    }
    ul.innerHTML = li;

    sec.hidden = false;
  }

  // ---------- 7. 启动：先画档位与内存方案，再按默认档出数 ----------
  renderTiers();
  renderMemPlans();
  if (MEM_PLANS.length) {
    var dp = defaultMemPlan();
    if (dp) selectMemPlan(dp.id);   // 只设置选中态；预算档还没选，run() 会直接返回
  }
  if (TIERS.length) {
    selectTier(TIERS[0].amount);
  } else {
    showHints(['parts.json 里没有 budgetTiers 预算档，页面没法出数。']);
  }
})();

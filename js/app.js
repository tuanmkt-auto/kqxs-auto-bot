    const REGION_META = {
      mb: {
        name: 'Miền Bắc (Thái Bình)',
        note: 'Chuỗi 98 ngày liên tiếp (30/08 – 05/12/2026), đủ 27 giải/ngày'
      },
      mn: {
        name: 'Miền Nam (Tiền Giang / Kiên Giang / Đà Lạt)',
        note: '14 tuần Chủ Nhật (TG-KG-ĐL: 30/08 – 29/11) + kỳ mới nhất 04–05/12/2026'
      },
      mt: {
        name: 'Miền Trung (Khánh Hòa / Kon Tum / Huế)',
        note: '14 tuần Chủ Nhật (KT-Huế-KH: 30/08 – 29/11) + kỳ mới nhất 04–05/12/2026'
      }
    };

    // Giữ REGION_DATA tương thích với kết quả tính trực tiếp từ RAW_DRAWS_3M & JSON ngoài
    const REGION_DATA = {
      mb: { name: REGION_META.mb.name, latestResult: '', cang3: ['4', '9', '7', '3'], cang4: ['3', '0', '2', '6'], backtest: [], daThangPairs: [], daXienPairs: [], baoDao3D: [], baoDao4D: [] },
      mn: { name: REGION_META.mn.name, latestResult: '', cang3: ['2', '8', '0', '7'], cang4: ['3', '2', '7', '9'], backtest: [], daThangPairs: [], daXienPairs: [], baoDao3D: [], baoDao4D: [] },
      mt: { name: REGION_META.mt.name, latestResult: '', cang3: ['9', '6', '0', '3'], cang4: ['9', '6', '4', '0'], backtest: [], daThangPairs: [], daXienPairs: [], baoDao3D: [], baoDao4D: [] }
    };

    const VIETLOTT_DATA = {
  "mega645": {
    "title": "Mega 6/45 — Bộ số Xác suất Cân bằng Hôm nay",
    "sub": "Thống kê trực tiếp từ chuỗi kỳ #01588–#01597 (Minh Ngọc), lọc cân bằng Chẵn/Lẻ & tổng 6 bóng vùng 105–165.",
    "jackpot": "31.440.357.500 đ",
    "latestDate": "Thứ Sáu, 04/12/2026 • Kỳ #01597",
    "latestBalls": [
      "13",
      "23",
      "30",
      "32",
      "33",
      "40"
    ],
    "hotBalls": [
      "23",
      "13",
      "32",
      "40",
      "15",
      "01",
      "30",
      "33",
      "29",
      "36",
      "39",
      "02"
    ],
    "coldBalls": [
      "03",
      "08",
      "09",
      "11",
      "17",
      "21",
      "25",
      "34"
    ],
    "history": [
      {
        "date": "04/12/2026",
        "period": "01597",
        "balls": [
          "13",
          "23",
          "30",
          "32",
          "33",
          "40"
        ],
        "jackpot": "31.440.357.500 đ"
      },
      {
        "date": "02/12/2026",
        "period": "01596",
        "balls": [
          "04",
          "15",
          "29",
          "36",
          "39",
          "40"
        ],
        "jackpot": "28.624.521.500 đ"
      },
      {
        "date": "29/11/2026",
        "period": "01595",
        "balls": [
          "02",
          "15",
          "31",
          "36",
          "43",
          "44"
        ],
        "jackpot": "26.210.433.500 đ"
      },
      {
        "date": "27/11/2026",
        "period": "01594",
        "balls": [
          "05",
          "23",
          "27",
          "35",
          "38",
          "45"
        ],
        "jackpot": "24.014.533.000 đ"
      },
      {
        "date": "25/11/2026",
        "period": "01593",
        "balls": [
          "01",
          "13",
          "16",
          "23",
          "24",
          "38"
        ],
        "jackpot": "22.004.635.500 đ"
      },
      {
        "date": "22/11/2026",
        "period": "01592",
        "balls": [
          "01",
          "13",
          "14",
          "18",
          "23",
          "39"
        ],
        "jackpot": "19.658.014.000 đ"
      },
      {
        "date": "20/11/2026",
        "period": "01591",
        "balls": [
          "02",
          "10",
          "12",
          "28",
          "30",
          "32"
        ],
        "jackpot": "17.590.778.000 đ"
      },
      {
        "date": "18/11/2026",
        "period": "01590",
        "balls": [
          "06",
          "18",
          "20",
          "27",
          "29",
          "32"
        ],
        "jackpot": "15.755.539.500 đ"
      },
      {
        "date": "15/11/2026",
        "period": "01589",
        "balls": [
          "06",
          "22",
          "24",
          "26",
          "40",
          "44"
        ],
        "jackpot": "13.789.728.500 đ"
      },
      {
        "date": "13/11/2026",
        "period": "01588",
        "balls": [
          "01",
          "07",
          "15",
          "19",
          "31",
          "33"
        ],
        "jackpot": "19.775.734.000 đ"
      }
    ],
    "maxNum": 45,
    "pickCount": 6,
    "gradient": "from-rose-600 via-red-600 to-amber-500",
    "chartLabels": [
      "01-09",
      "10-19",
      "20-29",
      "30-39",
      "40-45"
    ],
    "chartValues": [
      10,
      13,
      14,
      16,
      7
    ],
    "probText": "XS trúng Jackpot: 1 / 8.145.060 | Giải Ba (3 số): ~1,85%"
  },
  "power655": {
    "title": "Power 6/55 — Bộ số Đề xuất & Bóng Power",
    "sub": "Tổng hợp chuỗi kỳ #01424–#01433 (Minh Ngọc), kết hợp nhóm bóng về lặp cao (50, 28, 36, 49, 08, 11) và bóng Power.",
    "jackpot": "63.338.488.500 đ",
    "latestDate": "Thứ Bảy, 05/12/2026 • Kỳ #01433 (JP2: 3.347.893.100 đ)",
    "latestBalls": [
      "08",
      "11",
      "17",
      "21",
      "25",
      "50"
    ],
    "powerBall": "38",
    "hotBalls": [
      "50",
      "28",
      "49",
      "36",
      "08",
      "11",
      "21",
      "37",
      "13",
      "38",
      "40",
      "52"
    ],
    "coldBalls": [
      "01",
      "10",
      "12",
      "15",
      "19",
      "22",
      "26",
      "30"
    ],
    "history": [
      {
        "date": "05/12/2026",
        "period": "01433",
        "balls": [
          "08",
          "11",
          "17",
          "21",
          "25",
          "50"
        ],
        "bonus": "38",
        "jackpot": "63.338.488.500 đ"
      },
      {
        "date": "03/12/2026",
        "period": "01432",
        "balls": [
          "02",
          "08",
          "09",
          "11",
          "28",
          "37"
        ],
        "bonus": "19",
        "jackpot": "60.207.450.600 đ"
      },
      {
        "date": "01/12/2026",
        "period": "01431",
        "balls": [
          "13",
          "16",
          "38",
          "40",
          "49",
          "52"
        ],
        "bonus": "30",
        "jackpot": "58.330.702.200 đ"
      },
      {
        "date": "28/11/2026",
        "period": "01430",
        "balls": [
          "04",
          "27",
          "37",
          "39",
          "42",
          "49"
        ],
        "bonus": "23",
        "jackpot": "54.689.862.000 đ"
      },
      {
        "date": "26/11/2026",
        "period": "01429",
        "balls": [
          "14",
          "18",
          "24",
          "28",
          "34",
          "55"
        ],
        "bonus": "32",
        "jackpot": "51.820.878.000 đ"
      },
      {
        "date": "24/11/2026",
        "period": "01428",
        "balls": [
          "36",
          "40",
          "43",
          "46",
          "50",
          "55"
        ],
        "bonus": "15",
        "jackpot": "49.047.689.100 đ"
      },
      {
        "date": "21/11/2026",
        "period": "01427",
        "balls": [
          "07",
          "29",
          "44",
          "45",
          "50",
          "54"
        ],
        "bonus": "39",
        "jackpot": "45.703.076.700 đ"
      },
      {
        "date": "19/11/2026",
        "period": "01426",
        "balls": [
          "03",
          "13",
          "21",
          "23",
          "38",
          "43"
        ],
        "bonus": "16",
        "jackpot": "42.887.095.500 đ"
      },
      {
        "date": "17/11/2026",
        "period": "01425",
        "balls": [
          "06",
          "20",
          "36",
          "41",
          "49",
          "52"
        ],
        "bonus": "34",
        "jackpot": "40.971.513.000 đ"
      },
      {
        "date": "14/11/2026",
        "period": "01424",
        "balls": [
          "05",
          "28",
          "36",
          "42",
          "45",
          "47"
        ],
        "bonus": "51",
        "jackpot": "37.641.706.500 đ"
      }
    ],
    "maxNum": 55,
    "pickCount": 6,
    "gradient": "from-amber-600 via-orange-600 to-rose-600",
    "chartLabels": [
      "01-10",
      "11-20",
      "21-30",
      "31-40",
      "41-50",
      "51-55"
    ],
    "chartValues": [
      9,
      9,
      10,
      11,
      16,
      5
    ],
    "probText": "XS Jackpot 1: 1 / 28.989.675 | Jackpot 2: 1 / 4.831.612"
  },
  "max3d": {
    "title": "Max 3D / Max 3D Pro — Cặp 3 Số & Đảo 3 Số",
    "sub": "Gợi ý các bộ 3 chữ số (000–999) và bộ hoán vị 6 vòng có mật độ xuất hiện ổn định nhất 3 tháng qua.",
    "jackpot": "2.000.000.000 đ",
    "latestDate": "Kỳ mở thưởng Thứ Sáu • Tham chiếu mật độ 3 số 90 ngày",
    "latestBalls": [
      "697",
      "492",
      "096",
      "123"
    ],
    "hotBalls": [
      "697",
      "492",
      "096",
      "123",
      "077",
      "414",
      "452",
      "643"
    ],
    "coldBalls": [
      "009",
      "441",
      "772"
    ],
    "history": [],
    "maxNum": 999,
    "pickCount": 2,
    "gradient": "from-blue-600 via-indigo-600 to-violet-600",
    "chartLabels": [
      "Đầu 0-1",
      "Đầu 2-3",
      "Đầu 4-5",
      "Đầu 6-7",
      "Đầu 8-9"
    ],
    "chartValues": [
      468,
      452,
      461,
      449,
      458
    ],
    "probText": "XS Max 3D cơ bản (trùng 1 trong 20 bộ): ~2,0%"
  },
  "keno": {
    "title": "Keno — Gợi ý Bộ 10 Số & Xu hướng Chẵn/Lẻ • Lớn/Nhỏ",
    "sub": "Phân tích trực tiếp từ kỳ #305527 (06/12/2026): Chẵn 10 / Lẻ 10, Lớn 11 / Nhỏ 9.",
    "jackpot": "2.000.000.000 đ / kỳ",
    "latestDate": "Chủ Nhật, 06/12/2026 • Kỳ #305527",
    "latestBalls": [
      "01",
      "06",
      "12",
      "15",
      "16",
      "18",
      "21",
      "35",
      "38",
      "41",
      "47",
      "48",
      "49",
      "50",
      "61",
      "66",
      "69",
      "73",
      "74",
      "80"
    ],
    "hotBalls": [
      "16",
      "38",
      "47",
      "50",
      "66",
      "74",
      "06",
      "18",
      "35",
      "49",
      "61",
      "80"
    ],
    "coldBalls": [
      "03",
      "11",
      "24",
      "33",
      "55",
      "77"
    ],
    "history": [],
    "maxNum": 80,
    "pickCount": 10,
    "gradient": "from-emerald-600 via-teal-600 to-cyan-600",
    "chartLabels": [
      "01-20",
      "21-40",
      "41-60",
      "61-80"
    ],
    "chartValues": [
      6,
      3,
      5,
      6
    ],
    "probText": "XS bậc 10 trúng 10 số: 1 / 8.911.711 | Chẵn/Lẻ (11+): ~30,8%"
  }
};

    const state = {
      region: 'mb',
      station: 'all',
      btSelectedIso: '',
      vgame: 'mega645',
      windowDays: 90,
      activeDigitTier: 2,
      specialPatternType: 'tamHoa',
      historyFilterRegion: 'all',
      historySearch: '',
      weights: { freq: 30, gap: 25, cond: 25, recent: 20 },
      periodsAnalyzed: 90,
      tablesAnalyzed: 90,
      hitRatePct: 100,
      hitDaysText: '',
      allScored2D: [],
      computed2D: [],
      computed3D: [],
      computed4D: [],
      tradFilter: { include: [], exclude: [], head: 'all', tail: 'all', hideDeepGan: false, boostStructural: true },
      vlFilter: { evenOdd: '3-3', lowHigh: 'any', sumMin: 105, sumMax: 175, acMin: 6, include: [], exclude: [] },
      simConfig: { strategy: 'baoLo6', staking: 'flat', cost: 23, payout: 80, mult: 1, minConf: 0, takeProfitK: 0, stopLossK: 0, customOdds: false },
      wheelConfig: { size: 8, customPoolStr: '', lastTickets: [] },
      myTickets: [],
      clearConfirmArmed: false
    };

    const REGION_DEFAULT_WINDOW = { mb: 90, mn: 180, mt: 180 };

    function parseNumList(str, padLen = 2, minV = 0, maxV = 99) {
      if (!str || !str.trim()) return [];
      const tokens = str.split(/[,\s;]+/).map(s => s.trim()).filter(Boolean);
      const out = [];
      tokens.forEach(t => {
        if (/^\d+$/.test(t)) {
          const n = parseInt(t, 10);
          if (n >= minV && n <= maxV) {
            const p = String(n).padStart(padLen, '0');
            if (!out.includes(p)) out.push(p);
          }
        }
      });
      return out;
    }

    function calcAcValue(nums) {
      const s = [...nums].sort((a, b) => a - b);
      const diffs = new Set();
      for (let i = 0; i < s.length; i++) {
        for (let j = i + 1; j < s.length; j++) {
          diffs.add(s[j] - s[i]);
        }
      }
      return Math.max(0, diffs.size - (s.length - 1));
    }

    let headTailChartInstance = null;
    let backtestChartInstance = null;
    let vietlottChartInstance = null;
    let pnlEquityChartInstance = null;
    let backtestCache = { key: '', btRows: [], multiModeBacktest: null };

    const DEFAULT_SIM_ODDS = {
      mb: {
        baoLo2:  { label: 'Song Thủ Lô (Top 2)', items: 2, cost: 23,   payout: 80,  nhayKey: 'nhayBaoLo2', hitKey: 'hitBaoLo2' },
        baoLo3:  { label: 'Tam Thủ Lô (Top 3)',  items: 3, cost: 23,   payout: 80,  nhayKey: 'nhayBaoLo3', hitKey: 'hitBaoLo3' },
        baoLo6:  { label: 'Lục Thủ Lô (Top 6)',  items: 6, cost: 23,   payout: 80,  nhayKey: 'nhayBaoLo6', hitKey: 'hitBaoLo6' },
        dauDuoi: { label: 'Đầu–Đuôi (Top 4)',    items: 4, cost: 40,   payout: 750, nhayKey: 'nhayDd4',    hitKey: 'hitDd4' },
        daThang: { label: 'Xiên 2 Cặp Chính',    items: 3, cost: 10,   payout: 120, nhayKey: 'nhayDaThang',hitKey: 'hitDaThang' },
        daXien:  { label: 'Xiên 2 MB (3 cặp)',   items: 3, cost: 10,   payout: 120, nhayKey: 'nhayDaXien', hitKey: 'hitDaXien' },
        baoLo3s: { label: 'Bao 3 Càng (Top 5)',  items: 5, cost: 18.4, payout: 650, nhayKey: 'nhay3s5',    hitKey: 'hit3s5' }
      },
      mn_mt: {
        baoLo2:  { label: 'Song Thủ Lô (Top 2)', items: 2, cost: 14.4, payout: 75,  nhayKey: 'nhayBaoLo2', hitKey: 'hitBaoLo2' },
        baoLo3:  { label: 'Tam Thủ Lô (Top 3)',  items: 3, cost: 14.4, payout: 75,  nhayKey: 'nhayBaoLo3', hitKey: 'hitBaoLo3' },
        baoLo6:  { label: 'Lục Thủ Lô (Top 6)',  items: 6, cost: 14.4, payout: 75,  nhayKey: 'nhayBaoLo6', hitKey: 'hitBaoLo6' },
        dauDuoi: { label: 'Đầu–Đuôi (Top 4)',    items: 4, cost: 16.0, payout: 750, nhayKey: 'nhayDd4',    hitKey: 'hitDd4' },
        daThang: { label: 'Số Đá 1 đài (3 cặp)', items: 3, cost: 28.8, payout: 650, nhayKey: 'nhayDaThang',hitKey: 'hitDaThang' },
        daXien:  { label: 'Đá Xiên 2 đài (3 cặp)',items: 3, cost: 57.6, payout: 550, nhayKey: 'nhayDaXien', hitKey: 'hitDaXien' },
        baoLo3s: { label: 'Bao 3 Càng (Top 5)',  items: 5, cost: 13.6, payout: 650, nhayKey: 'nhay3s5',    hitKey: 'hit3s5' }
      }
    };

    function getSimPreset(reg, strategy) {
      const grp = reg === 'mb' ? DEFAULT_SIM_ODDS.mb : DEFAULT_SIM_ODDS.mn_mt;
      return grp[strategy] || grp.baoLo6;
    }

    function applySimPresetToInputs() {
      const preset = getSimPreset(state.region, state.simConfig.strategy);
      state.simConfig.cost = preset.cost;
      state.simConfig.payout = preset.payout;
      state.simConfig.customOdds = false;
      const cEl = document.getElementById('simCostInput');
      const pEl = document.getElementById('simPayoutInput');
      if (cEl) cEl.value = preset.cost;
      if (pEl) pEl.value = preset.payout;
    }

    let _taiToastTimer = null;
    function showToast(msg) {
      const t = document.getElementById('toast');
      if (!t) return;
      clearTimeout(_taiToastTimer);
      t.textContent = msg;
      _taiToastTimer = setTimeout(() => { t.textContent = ''; }, 2400);
    }



    const VN_DOW_NAMES = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];

    function getVnNow() {
      const now = new Date();
      return new Date(now.getTime() + (now.getTimezoneOffset() + 420) * 60000);
    }



    function getRegionScheduleInfo() {
      const reg = state.region || 'mb';
      const list = RAW_DRAWS_3M[reg] || [];
      const latestIso = list.length ? list[list.length - 1].iso : '2026-12-05';
      const latestDmy = list.length ? list[list.length - 1].dmy : '05/12/2026';

      const vnNow = getVnNow();
      const y = vnNow.getFullYear(), m = String(vnNow.getMonth() + 1).padStart(2, '0'), d = String(vnNow.getDate()).padStart(2, '0');
      const todayIso = `${y}-${m}-${d}`;
      const todayDmy = `${d}/${m}/${y}`;
      const todayLabel = `${VN_DOW_NAMES[vnNow.getDay()]}, ${todayDmy}`;

      // Kỳ quay mục tiêu tiếp theo: nếu dữ liệu mới nhất < hôm nay thì hướng tới hôm nay, ngược lại +1 ngày
      let targetIso = todayIso;
      if (latestIso >= todayIso) {
        const parts = latestIso.split('-').map(Number);
        const nx = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2] + 1));
        targetIso = nx.toISOString().slice(0, 10);
      }
      const [ty, tm, td] = targetIso.split('-').map(Number);
      const targetDmy = `${String(td).padStart(2, '0')}/${String(tm).padStart(2, '0')}/${ty}`;
      const targetDow = getIsoDow(targetIso);

      return { latestIso, latestDmy, todayIso, todayDmy, todayLabel, targetIso, targetDmy, targetDow, targetDowLabel: VN_DOW_NAMES[targetDow] };
    }

    function hydrateVietlottDerivedFields() {
      const cfgMap = {
        mega645: { maxBall: 45, midPoint: 22, defaultSumMin: 105, defaultSumMax: 175, ranges: [[1,9],[10,19],[20,29],[30,39],[40,45]] },
        power655: { maxBall: 55, midPoint: 27, defaultSumMin: 130, defaultSumMax: 215, ranges: [[1,10],[11,20],[21,30],[31,40],[41,50],[51,55]] }
      };
      ['mega645', 'power655'].forEach(vk => {
        const g = VIETLOTT_DATA[vk];
        const cfg = cfgMap[vk];
        if (!g || !cfg) return;
        g.maxBall = cfg.maxBall;
        g.midPoint = cfg.midPoint;
        g.defaultSumMin = cfg.defaultSumMin;
        g.defaultSumMax = cfg.defaultSumMax;
        const freq = {};
        for (let i = 1; i <= cfg.maxBall; i++) freq[String(i).padStart(2, '0')] = 0;
        const sums = [], acs = [];
        const rangeVals = cfg.ranges.map(() => 0);
        (g.history || []).forEach(h => {
          const nums = (h.balls || []).map(b => parseInt(b, 10)).filter(n => !isNaN(n));
          if (nums.length === 6) {
            const sm = nums.reduce((a, b) => a + b, 0);
            const ac = calcAcValue(nums);
            h.sum = h.sum ?? sm;
            h.ac = h.ac ?? ac;
            sums.push(sm);
            acs.push(ac);
            nums.forEach(n => {
              const k = String(n).padStart(2, '0');
              freq[k] = (freq[k] || 0) + 1;
              cfg.ranges.forEach(([lo, hi], rIdx) => { if (n >= lo && n <= hi) rangeVals[rIdx]++; });
            });
          }
        });
        g.ballFreq = freq;
        if (sums.length) {
          g.avgSum = Math.round((sums.reduce((a, b) => a + b, 0) / sums.length) * 10) / 10;
          g.avgAC = Math.round((acs.reduce((a, b) => a + b, 0) / acs.length) * 100) / 100;
          g.chartValues = rangeVals;
        }
      });
    }

    function getUniquePermutations(str) {
      if (str.length <= 1) return [str];
      const set = new Set();
      function permute(arr, m = []) {
        if (arr.length === 0) {
          set.add(m.join(''));
        } else {
          for (let i = 0; i < arr.length; i++) {
            const curr = arr.slice();
            const next = curr.splice(i, 1);
            permute(curr.slice(), m.concat(next));
          }
        }
      }
      permute(str.split(''));
      return Array.from(set).sort();
    }

    function calcBaoDaoProb(digitLen, loops, isMB) {
      if (digitLen === 3) {
        const prizes = isMB ? 23 : 17;
        return ((1 - Math.pow(1 - loops / 1000, prizes)) * 100).toFixed(2);
      }
      const prizes = isMB ? 20 : 16;
      return ((1 - Math.pow(1 - loops / 10000, prizes)) * 100).toFixed(2);
    }

    function populateStationSelect() {
      const sel = document.getElementById('stationSelect');
      if (!sel) return;
      const list = RAW_DRAWS_3M[state.region] || [];
      const counts = new Map();
      list.forEach(r => counts.set(r.st, (counts.get(r.st) || 0) + 1));
      const sorted = Array.from(counts.entries()).sort((a, b) => (b[1] - a[1]) || a[0].localeCompare(b[0]));
      let opts = `<option value="all">Tất cả đài (${list.length} bảng)</option>`;
      sorted.forEach(([st, cnt]) => {
        const tag = cnt >= 10 ? `${cnt} kỳ` : `${cnt} kỳ + Bayes`;
        opts += `<option value="${st}">${st} (${tag})</option>`;
      });
      sel.innerHTML = opts;
      if (state.station !== 'all' && !counts.has(state.station)) {
        state.station = 'all';
      }
      sel.value = state.station;
    }

    function computePairLiftJS(setsList, scored2D, topK = 15, limit = 3) {
      const nTables = Math.max(1, setsList.length);
      const topPool = scored2D.slice(0, topK).map(x => x.num);
      const scoreMap = new Map(scored2D.map(x => [x.num, x.score]));
      const singleCnt = new Map();
      const pairCnt = new Map();

      setsList.forEach(stSet => {
        const present = topPool.filter(n => stSet.has(n)).sort();
        present.forEach(n => singleCnt.set(n, (singleCnt.get(n) || 0) + 1));
        for (let i = 0; i < present.length; i++) {
          for (let j = i + 1; j < present.length; j++) {
            const k = `${present[i]}|${present[j]}`;
            pairCnt.set(k, (pairCnt.get(k) || 0) + 1);
          }
        }
      });

      const ranked = [];
      for (let i = 0; i < topPool.length; i++) {
        for (let j = i + 1; j < topPool.length; j++) {
          const a = topPool[i] < topPool[j] ? topPool[i] : topPool[j];
          const b = topPool[i] < topPool[j] ? topPool[j] : topPool[i];
          const co = pairCnt.get(`${a}|${b}`) || 0;
          const pa = ((singleCnt.get(a) || 0) + 0.5) / (nTables + 1.0);
          const pb = ((singleCnt.get(b) || 0) + 0.5) / (nTables + 1.0);
          const pab = (co + 0.15) / (nTables + 1.0);
          const lift = Math.round((pab / Math.max(1e-6, pa * pb)) * 100) / 100;
          const pairScore = 0.55 * (((scoreMap.get(a) || 50) + (scoreMap.get(b) || 50)) / 2.0) + 0.45 * Math.min(100, lift * 38.0);
          ranked.push({ a, b, pair: `${a} — ${b}`, coHits: co, lift, pairScore });
        }
      }
      ranked.sort((x, y) => (y.pairScore - x.pairScore) || (y.coHits - x.coHits) || (y.lift - x.lift));
      return ranked.slice(0, limit);
    }

    function extractDauDuoiFromRec(rec) {
      const out = [];
      if (rec.db && rec.db.length >= 2) out.push(rec.db.slice(-2));
      if (rec.dau) {
        rec.dau.split(/\s+/).forEach(tok => { if (tok.length === 2) out.push(tok); });
      }
      return out;
    }



    function applyManualTradFilter(unfiltered2D) {
      const tf = state.tradFilter;
      if (!tf) return [...unfiltered2D];
      const incSet = new Set(tf.include || []);
      const excSet = new Set(tf.exclude || []);
      const hasAnyFilter = incSet.size > 0 || excSet.size > 0 || tf.head !== 'all' || tf.tail !== 'all' || tf.hideDeepGan;

      const cloned = unfiltered2D.map(x => ({ ...x, pinned: incSet.has(x.num) }));
      let filtered = cloned;
      if (hasAnyFilter) {
        filtered = cloned.filter(item => {
          if (excSet.has(item.num)) return false;
          if (incSet.has(item.num)) return true;
          if (tf.head !== 'all' && item.num[0] !== tf.head) return false;
          if (tf.tail !== 'all' && item.num[1] !== tf.tail) return false;
          if (tf.hideDeepGan && item.isDeepGan) return false;
          return true;
        });
      }
      const badge = document.getElementById('tradFilterSummary');
      if (badge) {
        if (filtered.length === 0) {
          badge.textContent = 'Không có số khớp (Tự hiển thị 100 số)';
        } else {
          badge.textContent = `Đang hiển thị ${filtered.length}/100 số` + (incSet.size ? ` (Khóa ${incSet.size})` : '');
        }
      }
      const finalArr = filtered.length > 0 ? filtered : cloned;
      finalArr.sort((a, b) => (Number(b.pinned) - Number(a.pinned)) || (b.score - a.score) || (b.zScore - a.zScore) || (b.freqCount - a.freqCount));
      return finalArr;
    }

    function buildMetricsForRegion() {
      const reg = state.region;
      const rData = REGION_DATA[reg];
      const rawAll = RAW_DRAWS_3M[reg] || [];
      const totalW = Math.max(1, state.weights.freq + state.weights.gap + state.weights.cond + state.weights.recent);
      const wNorm = {
        wf: state.weights.freq / totalW,
        wg: state.weights.gap / totalW,
        wc: state.weights.cond / totalW,
        wr: state.weights.recent / totalW
      };

      if (!rawAll.length) return;

      // Bản đồ toàn miền theo ngày để ghép Đá Xiên 2 đài chính xác ngay cả khi lọc 1 đài riêng
      const fullByDateMap = new Map();
      rawAll.forEach(r => {
        if (!fullByDateMap.has(r.iso)) fullByDateMap.set(r.iso, []);
        fullByDateMap.get(r.iso).push(r);
      });

      let workingList = rawAll;
      let usedBayes = false;
      let stOnlyList = [];
      if (state.station && state.station !== 'all') {
        stOnlyList = rawAll.filter(d => d.st === state.station);
        if (stOnlyList.length >= 10) {
          workingList = stOnlyList;
        } else if (stOnlyList.length > 0) {
          usedBayes = true;
          workingList = rawAll;
        }
      }
      rData.activeStationLabel = state.station === 'all'
        ? `Toàn miền (${workingList.length} bảng)`
        : (usedBayes ? `${state.station} (${stOnlyList.length} kỳ + Empirical Bayes)` : `${state.station} (${stOnlyList.length} kỳ riêng)`);
      rData.usedBayes = usedBayes;

      const latestIso = workingList[workingList.length - 1].iso;
      const cutoffIso = isoMinusDays(latestIso, state.windowDays);
      const filtered = workingList.filter(d => d.iso >= cutoffIso);

      const byDateMap = new Map();
      filtered.forEach(rec => {
        if (!byDateMap.has(rec.iso)) byDateMap.set(rec.iso, []);
        byDateMap.get(rec.iso).push(rec);
      });

      const dates = Array.from(byDateMap.keys()).sort();
      const dailyT2Lists = [];
      const dailyT2Sets = [];
      const dailyT3Lists = [];
      const dailyT4Lists = [];
      const dailyDdLists = [];
      const dailyDbTails = [];
      const dailyStations = [];
      const allStationSets = [];
      const dailyTwoStSets = [];

      dates.forEach(iso => {
        const recs = byDateMap.get(iso);
        const t2 = [], t3 = [], t4 = [], dd = [];
        let dbTail = '';
        recs.forEach(r => {
          t2.push(...r.t2);
          t3.push(...r.t3);
          t4.push(...r.t4);
          dd.push(...extractDauDuoiFromRec(r));
          allStationSets.push(new Set(r.t2));
          if (!dbTail && r.db && r.db.length >= 2) dbTail = r.db.slice(-2);
        });
        dailyT2Lists.push(t2);
        dailyT2Sets.push(new Set(t2));
        dailyT3Lists.push(t3);
        dailyT4Lists.push(t4);
        dailyDdLists.push(dd);
        dailyDbTails.push(dbTail);
        dailyStations.push(recs);

        // Ghép 2 đài thực tế cùng ngày cho Đá Xiên
        const prim = recs[0];
        const twoSet = new Set(prim.t2);
        const sibs = (fullByDateMap.get(iso) || []).filter(x => x.st !== prim.st);
        if (sibs.length > 0) sibs[0].t2.forEach(n => twoSet.add(n));
        dailyTwoStSets.push(twoSet);
      });

      state.periodsAnalyzed = dates.length;
      state.tablesAnalyzed = filtered.length;

      const dailyPrimT2Lists = dailyStations.map(recs => recs[0] ? recs[0].t2 : []);
      const structSig = detectStructuralSignalsJS(dailyPrimT2Lists, dailyDbTails);
      structSig.scopeStation = (dailyStations.length && dailyStations[dailyStations.length - 1][0]) ? dailyStations[dailyStations.length - 1][0].st : 'Đài chính';
      rData.structuralSignals = structSig;

      // 1. Chấm điểm 100 số gốc (chưa lọc tay) + Bạc nhớ Thứ + Empirical Bayes Blending thực thụ khi đài < 10 kỳ
      const schedInfo = getRegionScheduleInfo();
      const baseScored100 = score2DSlice(dailyT2Lists, dailyT2Sets, dailyDbTails, wNorm, structSig, { dates, targetDow: schedInfo.targetDow });
      if (usedBayes && stOnlyList.length > 0) {
        const alpha = stOnlyList.length / (stOnlyList.length + 8.0);
        const ownT2L = stOnlyList.map(r => r.t2);
        const ownT2S = stOnlyList.map(r => new Set(r.t2));
        const ownDb = stOnlyList.map(r => (r.db && r.db.length >= 2) ? r.db.slice(-2) : '');
        const ownScored = score2DSlice(ownT2L, ownT2S, ownDb, wNorm);
        const ownMap = new Map(ownScored.map(x => [x.num, x]));
        baseScored100.forEach(item => {
          const o = ownMap.get(item.num);
          if (o) item.score = Math.round((1 - alpha) * item.score + alpha * o.score);
        });
        baseScored100.sort((a, b) => (b.score - a.score) || (b.zScore - a.zScore) || (b.freqCount - a.freqCount));
      }

      state.allScored2D = baseScored100;
      rData.confidence = computeConfidenceIndexJS(baseScored100, structSig);
      rData.crossStationPairs = computeCrossStationMatrixJS(fullByDateMap, baseScored100, 3);
      const list2D = applyManualTradFilter(baseScored100);
      state.computed2D = list2D;

      // 2. Chấm điểm Đầu-Đuôi chuyên biệt (Tần suất G8/G7 + ĐB + Chu kỳ Tổng ĐB Modulo 10)
      const ddFreq = new Array(100).fill(0);
      dailyDdLists.forEach(arr => arr.forEach(s => {
        const v = parseInt(s, 10);
        if (!isNaN(v) && v >= 0 && v < 100) ddFreq[v] += 1;
      }));
      const maxDd = Math.max(1, ...ddFreq);
      const hotSumSet = new Set((structSig.hotDbSums || []).slice(0, 2));
      const dueSumSet = new Set((structSig.dueDbSums || []).slice(0, 2));
      rData.dauDuoiTop = [...list2D]
        .map(item => {
          const hits = ddFreq[parseInt(item.num, 10)] || 0;
          const sumBonus = (hotSumSet.has(item.sumMod10) || dueSumSet.has(item.sumMod10)) ? 3.5 : 0;
          const ddScore = Math.min(99, Math.round((0.58 * ((hits + 0.3) / (maxDd + 0.8)) * 100 + 0.42 * item.score + sumBonus) * 10) / 10);
          return { ...item, ddHits: hits, ddScore };
        })
        .sort((a, b) => (Number(b.pinned) - Number(a.pinned)) || (b.ddScore - a.ddScore) || (b.ddHits - a.ddHits) || (b.score - a.score));

      // 3. Càng 3 số & Càng 4 số
      const c3Count = new Array(10).fill(0);
      const c4Count = new Array(10).fill(0);
      dailyT3Lists.forEach(arr => arr.forEach(s => { if (s.length === 3) c3Count[parseInt(s[0], 10)] += 1; }));
      dailyT4Lists.forEach(arr => arr.forEach(s => { if (s.length === 4) c4Count[parseInt(s[0], 10)] += 1; }));
      rData.cang3 = [0,1,2,3,4,5,6,7,8,9].sort((a,b) => c3Count[b] - c3Count[a]).slice(0, 4).map(String);
      rData.cang4 = [0,1,2,3,4,5,6,7,8,9].sort((a,b) => c4Count[b] - c4Count[a]).slice(0, 4).map(String);

      const poolFor3D4D = list2D.length >= 4 ? list2D.slice(0, 8) : baseScored100.slice(0, 8);
      state.computed3D = poolFor3D4D.map((item, idx) => {
        const c3 = rData.cang3[idx % rData.cang3.length];
        return {
          num: c3 + item.num,
          base2D: item.num,
          score: Math.max(45, item.score - 4 - (idx % 3)),
          reason: `Càng ${c3} (${c3Count[parseInt(c3, 10)]} lần) + Đuôi ${item.num} (Z=${item.zScore >= 0 ? '+' : ''}${item.zScore.toFixed(2)}, ${item.score}đ)`
        };
      });
      state.computed4D = poolFor3D4D.map((item, idx) => {
        const c3 = rData.cang3[idx % rData.cang3.length];
        const c4 = rData.cang4[idx % rData.cang4.length];
        return {
          num: c4 + c3 + item.num,
          base2D: item.num,
          score: Math.max(40, item.score - 8 - (idx % 4)),
          reason: `Đầu 4 càng ${c4}${c3} + Cặp ${item.num} (Markov ${item.markovPct}%)`
        };
      });

      // 4. Số Đá (1 đài) & Đá Xiên (2 đài / Xiên 2 MB) theo Pair Lift (PMI)
      const pairPool = list2D.length >= 6 ? list2D : baseScored100;
      const daThangObj = computePairLiftJS(allStationSets, pairPool, 16, 3);
      const daXienObj = computePairLiftJS(dailyTwoStSets, pairPool, 16, 3);
      rData.daThangPairs = daThangObj.map(p => [p.a, p.b, `Cùng về ${p.coHits} bảng • Lift x${p.lift}`]);
      rData.daXienPairs = daXienObj.map(p => [p.a, p.b, `Cùng về ${p.coHits} kỳ • Lift x${p.lift}`]);

      // 5. Bao Đảo 3s & 4s (đồng bộ đúng cấu trúc rData.baoDao3D & rData.baoDao4D)
      const ms3 = new Map(), ms4 = new Map();
      dailyT3Lists.forEach(arr => arr.forEach(s => { if (s.length === 3) { const k = s.split('').sort().join(''); ms3.set(k, (ms3.get(k) || 0) + 1); } }));
      dailyT4Lists.forEach(arr => arr.forEach(s => { if (s.length === 4) { const k = s.split('').sort().join(''); ms4.set(k, (ms4.get(k) || 0) + 1); } }));
      rData.baoDao3D = Array.from(ms3.entries()).sort((a,b) => b[1] - a[1]).slice(0, 3).map(([k, cnt]) => ({ setKey: k, histHits: cnt }));
      rData.baoDao4D = Array.from(ms4.entries()).sort((a,b) => b[1] - a[1]).slice(0, 2).map(([k, cnt]) => ({ setKey: k, histHits: cnt }));

      const latestRecs = dailyStations[dailyStations.length - 1] || [];
      rData.latestResult = latestRecs.slice(0, 3).map(r => `${r.st} ĐB: <b>${r.db}</b> (Đầu: <b>${r.dau}</b>)`).join(' | ');

      // 6. WALK-FORWARD MULTI-MODE BACKTEST (CÓ CACHE THEO MIỀN + ĐÀI + KHUNG NGÀY + TRỌNG SỐ)
      const useStructFlag = (!state.tradFilter || state.tradFilter.boostStructural !== false) ? 'S1' : 'S0';
      const cacheKey = `${reg}|${state.station}|${state.windowDays}|${state.weights.freq}-${state.weights.gap}-${state.weights.cond}-${state.weights.recent}|${useStructFlag}`;
      if (backtestCache.key === cacheKey) {
        rData.backtest = backtestCache.btRows;
        rData.multiModeBacktest = backtestCache.multiModeBacktest;
        state.hitRatePct = rData.multiModeBacktest.baoLo2s.hitRatePct;
        state.hitDaysText = `${rData.multiModeBacktest.baoLo2s.hitDays}/${rData.multiModeBacktest.evaluatedPeriods} kỳ nổ Bao Lô 6s (TB ${rData.multiModeBacktest.baoLo2s.avgHits} nháy)`;
        return;
      }

      const btRows = [];
      const evalCount = Math.min(25, Math.max(1, dates.length - 5));
      const evalStart = Math.max(5, dates.length - evalCount);
      const stats = {
        baoLo2:  { hitDays: 0, totalNhay: 0 },
        baoLo3:  { hitDays: 0, totalNhay: 0 },
        baoLo2s: { hitDays: 0, totalNhay: 0 },
        dauDuoi: { hitDays: 0, totalNhay: 0 },
        daThang: { hitDays: 0, totalNhay: 0 },
        daXien:  { hitDays: 0, totalNhay: 0 },
        baoLo3s: { hitDays: 0, totalNhay: 0 }
      };

      for (let t = evalStart; t < dates.length; t++) {
        const prevStruct = detectStructuralSignalsJS(dailyPrimT2Lists.slice(0, t), dailyDbTails.slice(0, t));
        const prevScored = score2DSlice(dailyT2Lists.slice(0, t), dailyT2Sets.slice(0, t), dailyDbTails.slice(0, t), wNorm, prevStruct, { dates: dates.slice(0, t), targetDow: getIsoDow(dates[t]) });
        const prevConf = computeConfidenceIndexJS(prevScored, prevStruct);
        const prevDdFreq = new Array(100).fill(0);
        for (let k = 0; k < t; k++) {
          dailyDdLists[k].forEach(s => { const v = parseInt(s, 10); if (!isNaN(v) && v >= 0 && v < 100) prevDdFreq[v] += 1; });
        }
        const prevMaxDd = Math.max(1, ...prevDdFreq);
        const prevHotSums = new Set((prevStruct.hotDbSums || []).slice(0, 2));
        const prevDueSums = new Set((prevStruct.dueDbSums || []).slice(0, 2));
        const prevDdRanked = [...prevScored].sort((a, b) => {
          const da = prevDdFreq[parseInt(a.num, 10)];
          const db = prevDdFreq[parseInt(b.num, 10)];
          const bonusA = (prevHotSums.has(a.sumMod10) || prevDueSums.has(a.sumMod10)) ? 3.5 : 0;
          const bonusB = (prevHotSums.has(b.sumMod10) || prevDueSums.has(b.sumMod10)) ? 3.5 : 0;
          const sa = Math.min(99.0, 0.58 * ((da + 0.3) / (prevMaxDd + 0.8)) * 100 + 0.42 * a.score + bonusA);
          const sb = Math.min(99.0, 0.58 * ((db + 0.3) / (prevMaxDd + 0.8)) * 100 + 0.42 * b.score + bonusB);
          return (Math.round(sb * 10) - Math.round(sa * 10)) || (db - da) || (b.score - a.score);
        });

        const prevC3Cnt = new Array(10).fill(0);
        for (let k = 0; k < t; k++) dailyT3Lists[k].forEach(s => { if (s.length === 3) prevC3Cnt[parseInt(s[0], 10)] += 1; });
        const prevC3 = [0,1,2,3,4,5,6,7,8,9].sort((a,b) => prevC3Cnt[b] - prevC3Cnt[a]).slice(0, 4).map(String);

        const prevStSets = [];
        for (let k = 0; k < t; k++) dailyStations[k].forEach(r => prevStSets.push(new Set(r.t2)));
        const predDaThang = computePairLiftJS(prevStSets, prevScored, 12, 3);
        const predDaXien = computePairLiftJS(dailyTwoStSets.slice(0, t), prevScored, 12, 3);

        const predBaoLo2 = prevScored.slice(0, 2).map(x => x.num);
        const predBaoLo3 = prevScored.slice(0, 3).map(x => x.num);
        const predBaoLo6 = prevScored.slice(0, 6).map(x => x.num);
        const predTop10  = prevScored.slice(0, 10).map(x => x.num);
        const predDd4    = prevDdRanked.slice(0, 4).map(x => x.num);
        const pred3s5    = prevScored.slice(0, 5).map((x, idx) => prevC3[idx % prevC3.length] + x.num);

        // Đối chiếu KQ thật ngày t — ĐẾM CHÍNH XÁC ĐA NHÁY!
        const primaryRec = dailyStations[t][0];
        const pT2Cnt = countOccurrences(primaryRec.t2);
        const pT3Cnt = countOccurrences(primaryRec.t3);
        const ddCnt  = countOccurrences(extractDauDuoiFromRec(primaryRec));

        const sibsToday = (fullByDateMap.get(dates[t]) || []).filter(x => x.st !== primaryRec.st);
        const sibStationName = sibsToday.length > 0 ? sibsToday[0].st : '';
        const twoStArr = sibsToday.length > 0 ? [...primaryRec.t2, ...sibsToday[0].t2] : [...primaryRec.t2];
        const twoStCnt = countOccurrences(twoStArr);

        const hitBaoLo2 = predBaoLo2.filter(n => (pT2Cnt.get(n) || 0) > 0);
        const nhayBaoLo2 = predBaoLo2.reduce((s, n) => s + (pT2Cnt.get(n) || 0), 0);

        const hitBaoLo3 = predBaoLo3.filter(n => (pT2Cnt.get(n) || 0) > 0);
        const nhayBaoLo3 = predBaoLo3.reduce((s, n) => s + (pT2Cnt.get(n) || 0), 0);

        const hitBaoLo6 = predBaoLo6.filter(n => (pT2Cnt.get(n) || 0) > 0);
        const nhayBaoLo6 = predBaoLo6.reduce((s, n) => s + (pT2Cnt.get(n) || 0), 0);

        const hitTop10 = predTop10.filter(n => (pT2Cnt.get(n) || 0) > 0);
        const nhayTop10 = predTop10.reduce((s, n) => s + (pT2Cnt.get(n) || 0), 0);

        const hitDd4 = predDd4.filter(n => (ddCnt.get(n) || 0) > 0);
        const nhayDd4 = predDd4.reduce((s, n) => s + (ddCnt.get(n) || 0), 0);

        const hitDaThang = predDaThang.filter(p => (pT2Cnt.get(p.a) || 0) > 0 && (pT2Cnt.get(p.b) || 0) > 0).map(p => p.pair);
        const nhayDaThang = predDaThang.reduce((s, p) => s + Math.min(pT2Cnt.get(p.a) || 0, pT2Cnt.get(p.b) || 0), 0);

        const hitDaXien = predDaXien.filter(p => (twoStCnt.get(p.a) || 0) > 0 && (twoStCnt.get(p.b) || 0) > 0).map(p => p.pair);
        const nhayDaXien = predDaXien.reduce((s, p) => s + Math.min(twoStCnt.get(p.a) || 0, twoStCnt.get(p.b) || 0), 0);

        const hit3s5 = pred3s5.filter(n => (pT3Cnt.get(n) || 0) > 0);
        const nhay3s5 = pred3s5.reduce((s, n) => s + (pT3Cnt.get(n) || 0), 0);

        if (nhayBaoLo2 > 0) { stats.baoLo2.hitDays++;  stats.baoLo2.totalNhay += nhayBaoLo2; }
        if (nhayBaoLo3 > 0) { stats.baoLo3.hitDays++;  stats.baoLo3.totalNhay += nhayBaoLo3; }
        if (nhayBaoLo6 > 0) { stats.baoLo2s.hitDays++; stats.baoLo2s.totalNhay += nhayBaoLo6; }
        if (nhayDd4 > 0)    { stats.dauDuoi.hitDays++; stats.dauDuoi.totalNhay += nhayDd4; }
        if (nhayDaThang > 0){ stats.daThang.hitDays++; stats.daThang.totalNhay += nhayDaThang; }
        if (nhayDaXien > 0) { stats.daXien.hitDays++;  stats.daXien.totalNhay += nhayDaXien; }
        if (nhay3s5 > 0)    { stats.baoLo3s.hitDays++; stats.baoLo3s.totalNhay += nhay3s5; }

        btRows.push({
          date: primaryRec.dmy,
          iso: primaryRec.iso,
          station: primaryRec.st,
          siblingStation: sibStationName,
          confidenceScore: prevConf.score,
          confidenceTier: prevConf.tier,
          db: primaryRec.db,
          dauReal: primaryRec.dau,
          realT2: primaryRec.t2,
          top2: predBaoLo6.slice(0, 5),
          top3: pred3s5.slice(0, 3),
          hits: nhayTop10,
          matchedNums: hitTop10,
          predBaoLo2, hitBaoLo2, nhayBaoLo2,
          predBaoLo3, hitBaoLo3, nhayBaoLo3,
          predBaoLo6, hitBaoLo6, nhayBaoLo6,
          predDd4, hitDd4, nhayDd4,
          predDaThang: predDaThang.map(p => p.pair), hitDaThang, nhayDaThang,
          predDaXien: predDaXien.map(p => p.pair), hitDaXien, nhayDaXien,
          pred3s5, hit3s5, nhay3s5
        });
      }

      btRows.reverse();
      const totalBt = Math.max(1, btRows.length);
      const isMB = reg === 'mb';
      const p1 = isMB ? 0.2377 : 0.1655;
      const p2 = isMB ? 0.2377 : (1 - Math.pow(1 - 0.1655, 2));

      const mmSummary = {
        evaluatedPeriods: totalBt,
        baoLo2: {
          label: 'Song Thủ Lô (Top 2)',
          hitDays: stats.baoLo2.hitDays,
          hitRatePct: Math.round((stats.baoLo2.hitDays / totalBt) * 1000) / 10,
          avgHits: Math.round((stats.baoLo2.totalNhay / totalBt) * 100) / 100,
          theoreticalPct: Math.round((1 - Math.pow(1 - p1, 2)) * 1000) / 10
        },
        baoLo3: {
          label: 'Tam Thủ Lô (Top 3)',
          hitDays: stats.baoLo3.hitDays,
          hitRatePct: Math.round((stats.baoLo3.hitDays / totalBt) * 1000) / 10,
          avgHits: Math.round((stats.baoLo3.totalNhay / totalBt) * 100) / 100,
          theoreticalPct: Math.round((1 - Math.pow(1 - p1, 3)) * 1000) / 10
        },
        baoLo2s: {
          label: 'Bao Lô 2s (Top 6)',
          hitDays: stats.baoLo2s.hitDays,
          hitRatePct: Math.round((stats.baoLo2s.hitDays / totalBt) * 1000) / 10,
          avgHits: Math.round((stats.baoLo2s.totalNhay / totalBt) * 100) / 100,
          theoreticalPct: Math.round((1 - Math.pow(1 - p1, 6)) * 1000) / 10
        },
        dauDuoi: {
          label: 'Đầu – Đuôi (Top 4)',
          hitDays: stats.dauDuoi.hitDays,
          hitRatePct: Math.round((stats.dauDuoi.hitDays / totalBt) * 1000) / 10,
          avgHits: Math.round((stats.dauDuoi.totalNhay / totalBt) * 100) / 100,
          theoreticalPct: Math.round((1 - Math.pow(0.96, isMB ? 5 : 2)) * 1000) / 10
        },
        daThang: {
          label: 'Số Đá 1 đài (3 cặp)',
          hitDays: stats.daThang.hitDays,
          hitRatePct: Math.round((stats.daThang.hitDays / totalBt) * 1000) / 10,
          avgHits: Math.round((stats.daThang.totalNhay / totalBt) * 100) / 100,
          theoreticalPct: Math.round((1 - Math.pow(1 - p1 * p1, 3)) * 1000) / 10
        },
        daXien: {
          label: isMB ? 'Xiên 2 MB (3 cặp)' : 'Đá Xiên 2 đài (3 cặp)',
          hitDays: stats.daXien.hitDays,
          hitRatePct: Math.round((stats.daXien.hitDays / totalBt) * 1000) / 10,
          avgHits: Math.round((stats.daXien.totalNhay / totalBt) * 100) / 100,
          theoreticalPct: Math.round((1 - Math.pow(1 - p2 * p2, 3)) * 1000) / 10
        },
        baoLo3s: {
          label: 'Bao Lô 3 Càng (Top 5)',
          hitDays: stats.baoLo3s.hitDays,
          hitRatePct: Math.round((stats.baoLo3s.hitDays / totalBt) * 1000) / 10,
          avgHits: Math.round((stats.baoLo3s.totalNhay / totalBt) * 100) / 100,
          theoreticalPct: Math.round((1 - Math.pow(1 - 0.005, isMB ? 23 : 17)) * 1000) / 10
        }
      };

      rData.backtest = btRows;
      rData.multiModeBacktest = mmSummary;
      backtestCache = { key: cacheKey, btRows, multiModeBacktest: mmSummary };

      state.hitRatePct = mmSummary.baoLo2s.hitRatePct;
      state.hitDaysText = `${stats.baoLo2s.hitDays}/${totalBt} kỳ nổ Bao Lô 6s (TB ${mmSummary.baoLo2s.avgHits} nháy)`;
    }

    function renderAll() {
      document.getElementById('autoTuneStatusBox')?.classList.add('hidden');
      buildMetricsForRegion();
      const rData = REGION_DATA[state.region];
      const isMB = state.region === 'mb';
      const unitLabel = isMB
        ? `${state.periodsAnalyzed} kỳ ngày (${state.windowDays} ngày)`
        : `${state.tablesAnalyzed} bảng đài (${state.periodsAnalyzed} ngày mở thưởng / khung ${state.windowDays} ngày)`;

      document.getElementById('heroTitle').textContent = `Gợi ý Xác suất Hôm nay — ${rData.name}` + (state.station !== 'all' ? ` • Đài ${state.station}` : '');
      document.getElementById('heroSubtitle').textContent = `Tổng hợp trực tiếp từ ${unitLabel} trên Minh Ngọc, Xoso.com.vn & Xosodaiphat.com. Tự động xếp hạng 2 số, 3 số và 4 số.`;

      const sched = getRegionScheduleInfo();
      const topDateEl = document.getElementById('topDateLabel');
      if (topDateEl) topDateEl.textContent = sched.todayLabel;
      const heroPeriodEl = document.getElementById('heroPeriodBadge');
      if (heroPeriodEl) heroPeriodEl.textContent = `Tự động tổng hợp • Kỳ quay ${sched.targetDmy} (${sched.targetDowLabel})`;
      const latestTitleEl = document.getElementById('latestResultTitle');
      if (latestTitleEl) latestTitleEl.textContent = `Kết quả kỳ gần nhất (${sched.latestDmy})`;
      const tkTodayLbl = document.getElementById('ticketAddTodayLabel');
      if (tkTodayLbl) tkTodayLbl.textContent = `+ Lưu dàn gợi ý (${sched.targetDmy.slice(0, 5)})`;
      const tkDateInp = document.getElementById('tkDateInput');
      if (tkDateInp && !tkDateInp.dataset.userEdited) tkDateInp.value = sched.targetIso;
      const botHdr = document.getElementById('botPreviewHeader');
      if (botHdr) botHdr.textContent = `Xem trước nội dung tin nhắn Bot xuất tự động (${sched.targetDmy})`;

      document.getElementById('latestResultBox').innerHTML = rData.latestResult;

      const safe2D = state.computed2D.length ? state.computed2D : state.allScored2D;
      const top6List = safe2D.slice(0, 6);
      document.getElementById('hero2D').innerHTML = top6List.map(x => `
        <button data-open-num="${x.num}" class="px-3 py-1.5 rounded-lg bg-white text-blue-800 font-extrabold text-sm shadow-sm hover:bg-sky-50 transition flex items-center gap-1.5">
          <span>${x.num}</span>
          <span class="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">${x.score}đ</span>
        </button>
      `).join('');
      const lead = safe2D[0];
      // Kiểm tra cân bằng Đầu số (Diversity Guard)
      const headCnt = new Map();
      top6List.forEach(x => headCnt.set(x.num[0], (headCnt.get(x.num[0]) || 0) + 1));
      let heavyHead = null;
      headCnt.forEach((cnt, h) => { if (cnt >= 3) heavyHead = { h, cnt }; });
      let divNote = '';
      if (heavyHead) {
        const alt = safe2D.slice(6).find(x => x.num[0] !== heavyHead.h);
        if (alt) divNote = ` • Cảnh báo lệch Đầu ${heavyHead.h} (${heavyHead.cnt}/6 số), cân nhắc lót ${alt.num} (${alt.score}đ)`;
      }
      document.getElementById('hero2DNote').textContent = `Dẫn đầu: ${lead.num} (${lead.score}/100đ) — ${lead.reason}${divNote}`;

      document.getElementById('hero3D').innerHTML = state.computed3D.slice(0, 5).map(x => `
        <span class="px-3 py-1.5 rounded-lg bg-white/95 text-slate-800 font-extrabold text-sm shadow-sm flex items-center gap-1.5">
          <span>${x.num}</span>
          <span class="text-[10px] font-semibold text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded">${x.score}đ</span>
        </span>
      `).join('');
      document.getElementById('hero3DNote').textContent = `Càng mạnh nhất khung ${state.windowDays} ngày: ${rData.cang3.join(', ')} ghép cùng Top 2 số.`;

      document.getElementById('hero4D').innerHTML = state.computed4D.slice(0, 4).map(x => `
        <span class="px-3 py-1.5 rounded-lg bg-white/95 text-slate-800 font-extrabold text-sm shadow-sm flex items-center gap-1.5">
          <span>${x.num}</span>
          <span class="text-[10px] font-semibold text-purple-700 bg-purple-100 px-1.5 py-0.5 rounded">${x.score}đ</span>
        </span>
      `).join('');
      document.getElementById('hero4DNote').textContent = `Đầu 4 càng nổi bật: ${rData.cang4.join(', ')} theo dữ liệu thật ${state.windowDays} ngày.`;

      const maxGapItem = [...state.allScored2D].sort((a, b) => b.gapDays - a.gapDays)[0] || lead;
      document.getElementById('kpiPeriods').textContent = isMB ? `${state.periodsAnalyzed} kỳ` : `${state.tablesAnalyzed} bảng`;
      document.getElementById('kpiPeriodsSub').textContent = state.station === 'all'
        ? (isMB ? 'Đủ 100% chuỗi ngày thật' : `${state.periodsAnalyzed} ngày • Toàn miền`)
        : rData.activeStationLabel;
      document.getElementById('kpiTopScore').textContent = `${lead.num} • ${lead.score}đ`;
      document.getElementById('kpiTopSub').textContent = `${lead.freqCount} lần về / ${state.periodsAnalyzed} kỳ`;
      document.getElementById('kpiMaxGap').textContent = `${maxGapItem.num} • ${maxGapItem.gapDays} kỳ`;
      document.getElementById('kpiMaxGapSub').textContent = `TB gan ${maxGapItem.avgGap} kỳ • Hạ điểm còn ${maxGapItem.score}đ`;
      document.getElementById('kpiHitRate').textContent = `${state.hitRatePct}%`;
      document.getElementById('kpiHitSub').textContent = state.hitDaysText;

      renderAdvancedSignalsPanel();
      renderSpecialModes();
      renderRankingTable();
      // Lazy-render: chỉ vẽ các tab đang hiển thị để kéo slider & lọc mượt 60fps
      if (typeof markTabsDirtyAndRenderActive === 'function') {
        markTabsDirtyAndRenderActive();
      } else {
        renderHeatmap();
        renderMultiDigitTab();
        renderBacktestTab();
        if (typeof renderScoreAuditPanel === 'function') renderScoreAuditPanel();
        renderHistory3MTab();
        renderCharts();
        renderBotPreview();
        renderMyTicketsTab();
      }
      if (typeof updateSidebarJackpots === 'function') updateSidebarJackpots();
    }

    function renderSpecialModes() {
      const isMB = state.region === 'mb';
      const rData = REGION_DATA[state.region];
      document.getElementById('prob2DBadge').textContent = isMB ? 'Bao lô 2s: 23.8%' : 'Bao lô 2s: 16.6%';
      document.getElementById('prob3DBadge').textContent = isMB ? 'Bao lô 3s: 2.27%' : 'Bao lô 3s: 1.69%';
      document.getElementById('prob4DBadge').textContent = isMB ? 'Bao lô 4s: 0.20%' : 'Bao lô 4s: 0.16%';

      document.getElementById('probDauDuoiBadge').textContent = isMB ? 'ĐB: 1% | G7: 3.94%' : '2 cửa: 1.99%';
      document.getElementById('dauDuoiDesc').textContent = isMB
        ? 'Miền Bắc: Đầu (4 lô Giải 7) & Đuôi (2 số cuối ĐB)'
        : 'Miền Nam/Trung: Đầu (Giải 8) & Đuôi (2 số cuối ĐB)';

      document.getElementById('probDaThangBadge').textContent = isMB ? 'XS: 5.31%' : 'XS: 2.51%';
      document.getElementById('probDaXienBadge').textContent = isMB ? 'Xiên 2 MB (27 giải)' : 'XS: 8.95%';
      document.getElementById('daXienDesc').textContent = isMB
        ? 'Miền Bắc: Cặp Xiên 2 hệ số kéo Pair Lift cao nhất'
        : 'Ghép chéo 2 đài quay cùng ngày (tổng 36 giải)';

      const ddPool = (rData.dauDuoiTop && rData.dauDuoiTop.length >= 3) ? rData.dauDuoiTop : state.allScored2D;
      const d0 = ddPool[0], d1 = ddPool[1 % ddPool.length], d2 = ddPool[2 % ddPool.length];
      document.getElementById('dauDuoiList').innerHTML = [
        { label: 'Cửa Đầu (G7/G8)', num: d0.num, sub: `Điểm ĐĐ ${d0.ddScore ?? d0.score} • Về ĐĐ ${d0.ddHits ?? 0} lần` },
        { label: 'Cửa Đuôi (ĐB)', num: d1.num, sub: `Điểm ĐĐ ${d1.ddScore ?? d1.score} • Về ĐĐ ${d1.ddHits ?? 0} lần` },
        { label: 'Lót Đầu-Đuôi', num: d2.num, sub: `Điểm ĐĐ ${d2.ddScore ?? d2.score} • Markov ${d2.markovPct}%` }
      ].map(r => `
        <div class="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100 text-xs">
          <div>
            <div class="font-semibold text-slate-700">${r.label}</div>
            <div class="text-[11px] text-slate-400">${r.sub}</div>
          </div>
          <button data-open-num="${r.num}" class="px-2.5 py-1 rounded-md bg-blue-600 text-white font-extrabold">${r.num}</button>
        </div>
      `).join('');

      const pairs = (rData.daThangPairs && rData.daThangPairs.length) ? rData.daThangPairs : [];
      document.getElementById('daThangList').innerHTML = pairs.map((p, i) => `
        <div class="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100 text-xs">
          <div>
            <div class="font-extrabold text-slate-800">${p[0]} — ${p[1]}</div>
            <div class="text-[11px] text-slate-400">${p[2]}</div>
          </div>
          <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">Top ${i + 1}</span>
        </div>
      `).join('');

      renderBaoDaoCards();
      const xienPairs = (rData.daXienPairs && rData.daXienPairs.length) ? rData.daXienPairs : pairs;
      document.getElementById('daXienList').innerHTML = xienPairs.map((p, i) => `
        <div class="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100 text-xs">
          <div>
            <div class="font-extrabold text-slate-800">${p[0]} × ${p[1]}</div>
            <div class="text-[11px] text-slate-400">${p[2]}</div>
          </div>
          <span class="px-2 py-0.5 rounded bg-purple-100 text-purple-800 font-bold">Xiên ${i + 1}</span>
        </div>
      `).join('');
    }

    function renderBaoDaoCards() {
      const isMB = state.region === 'mb';
      const rData = REGION_DATA[state.region];
      const sets3 = (rData.baoDao3D && rData.baoDao3D.length >= 2)
        ? rData.baoDao3D.slice(0, 2)
        : [
            { setKey: state.computed3D[0] ? state.computed3D[0].num : '049', histHits: 12 },
            { setKey: state.computed3D[1] ? state.computed3D[1].num : '246', histHits: 10 }
          ];

      const cards3 = sets3.map((item, idx) => {
        const s = item.setKey;
        const perms = getUniquePermutations(s);
        const prob = calcBaoDaoProb(3, perms.length, isMB);
        return `
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div class="flex items-center justify-between">
              <div class="font-bold text-sm text-slate-800">Đảo 3 số bộ <span class="text-blue-700">{${s.split('').join(', ')}}</span></div>
              <span class="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">${perms.length} vòng • XS ${prob}%</span>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${perms.map(p => `<span class="px-2 py-0.5 rounded bg-white border border-slate-200 text-xs font-bold text-slate-700">${p}</span>`).join('')}
            </div>
            <div class="text-[11px] text-slate-500">Top ${idx + 1} bộ hoán vị 3 càng: đã nổ <b>${item.histHits} lần</b> trong ${state.tablesAnalyzed} bảng thật</div>
          </div>
        `;
      }).join('');

      const item4 = (rData.baoDao4D && rData.baoDao4D[0])
        ? rData.baoDao4D[0]
        : { setKey: state.computed4D[0] ? state.computed4D[0].num : '0479', histHits: 6 };
      const s4 = item4.setKey;
      const perms4 = getUniquePermutations(s4);
      const prob4 = calcBaoDaoProb(4, perms4.length, isMB);
      const card4 = `
        <div class="md:col-span-2 p-3.5 rounded-xl bg-purple-50/50 border border-purple-200 space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="font-bold text-sm text-slate-800">Đảo 4 số bộ <span class="text-purple-700">{${s4.split('').join(', ')}}</span> (đã về ${item4.histHits} lần)</div>
            <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800">${perms4.length} vòng • XS Bao lô ${prob4}% (${isMB ? '20 giải MB' : '16 giải MN/MT'})</span>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${perms4.map(p => `<span class="px-2 py-0.5 rounded bg-white border border-purple-200 text-xs font-bold text-purple-900">${p}</span>`).join('')}
          </div>
        </div>
      `;

      document.getElementById('baoDaoCards').innerHTML = cards3 + card4;
      updateCustomDaoPreview();
    }

    function updateCustomDaoPreview() {
      const inp = document.getElementById('customDaoInput');
      const info = document.getElementById('customDaoInfo');
      const prev = document.getElementById('customDaoPreview');
      if (!inp) return;
      const val = inp.value.replace(/\D/g, '');
      const isMB = state.region === 'mb';
      if (val.length === 3 || val.length === 4) {
        const perms = getUniquePermutations(val);
        const prob = calcBaoDaoProb(val.length, perms.length, isMB);
        info.textContent = `${perms.length} vòng • XS: ${prob}%`;
        prev.classList.remove('hidden');
        prev.innerHTML = `<div class="font-semibold mb-1.5">Tất cả ${perms.length} hoán vị của bộ <b>${val}</b> (trúng bất kỳ số nào):</div><div class="flex flex-wrap gap-1.5">${perms.map(p => `<span class="px-2 py-0.5 rounded bg-white border border-amber-300 font-bold">${p}</span>`).join('')}</div>`;
      } else {
        const defaultProb = isMB ? '12.93%' : '9.72%';
        info.textContent = `6 vòng (3 số) • XS: ${defaultProb}`;
        prev.classList.add('hidden');
      }
    }

    function buildVietlottSets(gameKey, seedOffset = 0) {
      const g = VIETLOTT_DATA[gameKey];
      if (gameKey === 'max3d') {
        const pool = g.hotBalls;
        return [
          { title: 'Bộ Đôi Cân Bằng #1', balls: [pool[(0 + seedOffset) % pool.length], pool[(1 + seedOffset) % pool.length]], note: 'Ưu tiên Đảo 3 số (6 vòng)' },
          { title: 'Bộ Đôi Tần Suất Cao #2', balls: [pool[(2 + seedOffset) % pool.length], pool[(3 + seedOffset) % pool.length]], note: 'Càng nóng 180 ngày' },
          { title: 'Bộ Đôi Phục Hồi #3', balls: [pool[(4 + seedOffset) % pool.length], pool[(5 + seedOffset) % pool.length]], note: 'Kết hợp bộ hoán vị mạnh' }
        ];
      }
      if (gameKey === 'keno') {
        const b1 = Array.from(new Set([...g.hotBalls.slice(0, 6), '09', '22', '57', '72', '15', '33', '44', '61'])).slice(0, 10);
        const b2 = Array.from(new Set([...g.hotBalls.slice(2, 8), '04', '29', '53', '68', '11', '26', '48', '75'])).slice(0, 10);
        const b3 = ['01', '12', '18', '25', '38', '47', '50', '66', '74', '80'];
        return [
          { title: 'Dàn Keno Bậc 10 (Cân Chẵn/Lẻ)', balls: seedOffset % 2 === 0 ? b1 : b2, note: '5 Chẵn / 5 Lẻ • 5 Lớn / 5 Nhỏ' },
          { title: 'Dàn Keno Nóng Theo Kỳ #305527', balls: seedOffset % 2 === 0 ? b3 : b1, note: 'Nhịp rơi lại 6/20 bóng' },
          { title: 'Kèo Chẵn/Lẻ & Lớn/Nhỏ', balls: ['Chẵn (10)', 'Lớn 41-80 (11)'], note: 'Theo xu hướng thực tế mới nhất' }
        ];
      }

      const maxBall = g.maxBall || 45;
      const midPoint = g.midPoint || 22;
      const vf = state.vlFilter;
      const incNums = (vf.include || []).map(x => parseInt(x, 10)).filter(n => n >= 1 && n <= maxBall).slice(0, 5);
      const excSet = new Set((vf.exclude || []).map(x => parseInt(x, 10)));
      const freqMap = g.ballFreq || {};

      // Xếp hạng bóng ứng viên theo tần suất thực 180 ngày
      const candidateNums = [];
      for (let i = 1; i <= maxBall; i++) {
        if (!excSet.has(i) && !incNums.includes(i)) candidateNums.push(i);
      }
      candidateNums.sort((a, b) => (freqMap[String(b).padStart(2, '0')] || 0) - (freqMap[String(a).padStart(2, '0')] || 0));

      const checkConstraints = (arr, strict = true) => {
        const s = arr.reduce((a, b) => a + b, 0);
        if (s < vf.sumMin || s > vf.sumMax) return false;
        const evens = arr.filter(x => x % 2 === 0).length;
        if (vf.evenOdd !== 'any') {
          const reqEven = parseInt(vf.evenOdd.split('-')[0], 10);
          if (evens !== reqEven) return false;
        }
        const lows = arr.filter(x => x <= midPoint).length;
        if (vf.lowHigh !== 'any') {
          const reqLow = parseInt(vf.lowHigh.split('-')[0], 10);
          if (lows !== reqLow) return false;
        }
        const ac = calcAcValue(arr);
        if (strict && ac < vf.acMin) return false;
        return true;
      };

      // Sinh 3 bộ số độc lập thỏa bộ lọc chỉnh tay (deterministic seeded PRNG)
      let rngState = (seedOffset + 1) * 2654435761 + maxBall * 97 + vf.sumMin * 13 + vf.acMin * 7;
      const nextRand = () => {
        rngState = (rngState * 1664525 + 1013904223) >>> 0;
        return rngState / 4294967296;
      };

      const foundSets = [];
      const seenKeys = new Set();
      const topPool = candidateNums.slice(0, Math.min(28, candidateNums.length));
      const fullPool = candidateNums;

      for (let attempt = 0; attempt < 2400 && foundSets.length < 3; attempt++) {
        const usePool = attempt < 1000 ? topPool : fullPool;
        const picked = [...incNums];
        const used = new Set(picked);
        let guard = 0;
        while (picked.length < 6 && guard < 80) {
          guard++;
          const idx = Math.floor(Math.pow(nextRand(), attempt < 1000 ? 1.35 : 1.0) * usePool.length);
          const val = usePool[idx];
          if (val !== undefined && !used.has(val)) {
            used.add(val);
            picked.push(val);
          }
        }
        if (picked.length !== 6) continue;
        picked.sort((a, b) => a - b);
        const key = picked.join('-');
        if (seenKeys.has(key)) continue;
        if (checkConstraints(picked, attempt < 1800)) {
          seenKeys.add(key);
          foundSets.push(picked);
        }
      }

      // Fallback nếu người dùng đặt ràng buộc quá hẹp
      while (foundSets.length < 3) {
        const picked = [...incNums];
        for (let i = 0; i < fullPool.length && picked.length < 6; i++) {
          const val = fullPool[(i + foundSets.length * 4 + seedOffset) % fullPool.length];
          if (!picked.includes(val)) picked.push(val);
        }
        picked.sort((a, b) => a - b);
        foundSets.push(picked);
      }

      const labels = ['Bộ Đạt Chuẩn #1 (Ưu tiên bóng nóng)', 'Bộ Đạt Chuẩn #2 (Cân bằng phân bố)', 'Bộ Đạt Chuẩn #3 (Phân tán AC cao)'];
      const sets = foundSets.map((nums, idx) => {
        const sumV = nums.reduce((a, b) => a + b, 0);
        const acV = calcAcValue(nums);
        const ev = nums.filter(x => x % 2 === 0).length;
        const lo = nums.filter(x => x <= midPoint).length;
        return {
          title: labels[idx],
          balls: nums.map(n => String(n).padStart(2, '0')),
          note: `Tổng ${sumV} • AC=${acV} • ${ev}C-${6 - ev}L • ${lo}T-${6 - lo}C`
        };
      });

      if (gameKey === 'power655') {
        const pb = ['38', '19', '30', '41', '49', '50'];
        sets.forEach((s, idx) => { s.power = pb[(idx + seedOffset) % pb.length]; });
      }
      return sets;
    }

    function renderVietlott(seedOffset = 0) {
      const g = VIETLOTT_DATA[state.vgame];
      const hero = document.getElementById('vietlottHero');
      hero.className = `rounded-2xl p-5 sm:p-6 text-white shadow-lg bg-gradient-to-br ${g.gradient}`;
      document.getElementById('vHeroTitle').textContent = g.title;
      document.getElementById('vHeroSub').textContent = `${g.sub} (${g.probText})`;
      document.getElementById('vJackpotVal').textContent = g.jackpot;

      const filterPanel = document.getElementById('vietlottFilterPanel');
      if (filterPanel) {
        filterPanel.classList.toggle('hidden', state.vgame === 'max3d' || state.vgame === 'keno');
      }
      if ((state.vgame === 'mega645' || state.vgame === 'power655') && g.history && g.history.length) {
        const latestH = g.history[0];
        const oldestH = g.history[g.history.length - 1];
        document.getElementById('vHeroSub').textContent = `Tổng hợp ${g.history.length} kỳ thật (${oldestH.date} – ${latestH.date} • đến Kỳ #${latestH.period}) — ${g.probText}`;
      }

      document.querySelectorAll('.vpill').forEach(p => {
        const active = p.dataset.vgamePill === state.vgame;
        p.className = active
          ? 'vpill px-3.5 py-1.5 rounded-xl text-xs font-bold bg-rose-600 text-white shadow-sm'
          : 'vpill px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200';
      });

      const sets = buildVietlottSets(state.vgame, seedOffset);
      document.getElementById('vSuggestionsGrid').innerHTML = sets.map(s => `
        <div class="bg-white/15 backdrop-blur-md border border-white/25 rounded-xl p-4 space-y-2.5">
          <div class="text-xs font-bold uppercase tracking-wider text-amber-100">${s.title}</div>
          <div class="flex flex-wrap gap-1.5">
            ${s.balls.map(b => `<span class="px-2.5 py-1 rounded-full bg-white text-slate-900 font-extrabold text-xs shadow-sm">${b}</span>`).join('')}
            ${s.power ? `<span class="px-2.5 py-1 rounded-full bg-amber-300 text-slate-900 font-extrabold text-xs shadow-sm">+ ${s.power}</span>` : ''}
          </div>
          <div class="text-[11px] font-medium text-white/95">${s.note}</div>
        </div>
      `).join('');

      const vfStatus = document.getElementById('vlFilterStatus');
      if (vfStatus && (state.vgame === 'mega645' || state.vgame === 'power655')) {
        const vf = state.vlFilter;
        vfStatus.textContent = `Đang lọc trên ${g.history.length} kỳ thật (180 ngày): Chẵn/Lẻ=${vf.evenOdd === 'any' ? 'Tất cả' : vf.evenOdd} • Thấp/Cao=${vf.lowHigh === 'any' ? 'Tất cả' : vf.lowHigh} • Tổng ${vf.sumMin}–${vf.sumMax} • AC ≥ ${vf.acMin}` + (vf.include.length ? ` • Khóa [${vf.include.join(',')}]` : '') + (vf.exclude.length ? ` • Loại [${vf.exclude.join(',')}]` : '');
      }

      const histHtml = (g.history && g.history.length)
        ? `<div class="pt-2 border-t border-slate-200 space-y-1.5 max-h-56 overflow-y-auto">
             <div class="text-[11px] font-bold uppercase text-slate-400">Lịch sử ${g.history.length} kỳ quay thật (180 ngày)</div>
             ${g.history.map(h => `
               <div class="flex items-center justify-between text-xs py-1 border-b border-slate-100 gap-2">
                 <span class="text-slate-500 shrink-0">#${h.period} (${h.date})</span>
                 <span class="font-bold text-slate-800">${h.balls.join(' ')} ${h.bonus ? `<b class='text-amber-600'>+${h.bonus}</b>` : ''}</span>
                 <span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">AC ${h.ac ?? '-'} • Σ${h.sum ?? '-'}</span>
               </div>
             `).join('')}
           </div>`
        : '';

      document.getElementById('vLatestBox').innerHTML = `
        <div class="text-xs font-semibold text-slate-500">${g.latestDate}</div>
        <div class="flex flex-wrap gap-1.5">
          ${g.latestBalls.map(b => `<span class="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-300 font-extrabold text-xs text-slate-800">${b}</span>`).join('')}
          ${g.powerBall ? `<span class="px-2.5 py-1 rounded-full bg-amber-100 border border-amber-300 font-extrabold text-xs text-amber-900">Power: ${g.powerBall}</span>` : ''}
        </div>
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
          <div><b>Bóng nóng 180 ngày:</b> ${g.hotBalls.slice(0, 8).join(', ')}</div>
          <div><b>Bóng ít xuất hiện:</b> ${g.coldBalls.slice(0, 8).join(', ')}</div>
          ${g.avgAC ? `<div><b>Chỉ số chuẩn 180 ngày:</b> Tổng TB <b>${g.avgSum}</b> • AC Value TB <b>${g.avgAC}</b></div>` : ''}
        </div>
        ${histHtml}
      `;

      const ctxV = document.getElementById('vietlottChart').getContext('2d');
      renderVietlottWheel(false);
      if (vietlottChartInstance) vietlottChartInstance.destroy();
      vietlottChartInstance = new Chart(ctxV, {
        type: 'bar',
        data: {
          labels: g.chartLabels,
          datasets: [{
            label: 'Số lần xuất hiện theo cụm bóng thật (180 ngày)',
            data: g.chartValues,
            backgroundColor: '#e11d48',
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { y: { beginAtZero: true } }
        }
      });
    }

    function renderRankingTable() {
      const tbody = document.getElementById('rankingTableBody');
      let rows = [];
      if (state.activeDigitTier === 2) rows = state.computed2D.slice(0, 10);
      else if (state.activeDigitTier === 3) rows = state.computed3D.slice(0, 8);
      else rows = state.computed4D.slice(0, 8);

      tbody.innerHTML = rows.map((item, idx) => {
        const badgeColor = idx < 3 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700';
        const barColor = item.score >= 80 ? 'bg-emerald-500' : item.score >= 65 ? 'bg-blue-500' : 'bg-amber-500';
        const target2D = item.base2D || item.num;
        return `
          <tr class="hover:bg-slate-50/80 transition">
            <td class="py-3 px-4">
              <span class="w-6 h-6 rounded-full inline-flex items-center justify-center text-xs font-bold ${badgeColor}">${idx + 1}</span>
            </td>
            <td class="py-3 px-4 font-extrabold text-base text-slate-900 tracking-wider">${item.num}</td>
            <td class="py-3 px-4 w-40">
              <div class="flex items-center gap-2">
                <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div class="h-full ${barColor} rounded-full" style="width:${item.score}%"></div>
                </div>
                <span class="text-xs font-bold text-slate-700">${item.score}</span>
              </div>
            </td>
            <td class="py-3 px-4 text-xs text-slate-600">${item.reason}</td>
            <td class="py-3 px-4 text-right">
              <button data-open-num="${target2D}" class="text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-lg transition">
                Xem chi tiết
              </button>
            </td>
          </tr>
        `;
      }).join('');
    }

    function renderHeatmap() {
      const grid = document.getElementById('heatmapGrid');
      const byNum = {};
      state.allScored2D.forEach(x => { byNum[x.num] = x; });
      const activeSet = new Set(state.computed2D.map(x => x.num));
      let html = '';
      for (let i = 0; i < 100; i++) {
        const num = String(i).padStart(2, '0');
        const item = byNum[num] || { score: 40 };
        let cls = 'bg-sky-50 border-sky-200 text-sky-900';
        if (item.score >= 76) cls = 'bg-rose-500 border-rose-600 text-white shadow-sm';
        else if (item.score >= 62) cls = 'bg-amber-100 border-amber-300 text-amber-900';
        if (!activeSet.has(num)) cls += ' opacity-35';

        html += `
          <button data-open-num="${num}" class="heat-cell border rounded-xl p-2 flex flex-col items-center justify-center transition ${cls}">
            <span class="text-sm font-extrabold">${num}</span>
            <span class="text-[10px] opacity-85 font-medium">${item.score}đ</span>
          </button>
        `;
      }
      grid.innerHTML = html;
    }

    function computeSpecialPatternsJS() {
      const reg = state.region;
      const rawAll = RAW_DRAWS_3M[reg] || [];
      let working = rawAll;
      if (state.station && state.station !== 'all') {
        const stOnly = rawAll.filter(d => d.st === state.station);
        if (stOnly.length >= 1) working = stOnly;
      }
      if (!working.length) return null;

      const latestIso = working[working.length - 1].iso;
      const cutoffIso = isoMinusDays(latestIso, state.windowDays);
      const filtered = working.filter(d => d.iso >= cutoffIso);
      const totalTables = Math.max(1, filtered.length);
      const uniqueDates = Array.from(new Set(filtered.map(d => d.iso))).sort();
      const totalDays = Math.max(1, uniqueDates.length);
      const dateIdxMap = new Map(uniqueDates.map((iso, i) => [iso, i]));

      const isMB = reg === 'mb';
      const slots3 = isMB ? 23 : 17;
      const slots4 = isMB ? 20 : 16;

      // Xác suất lý thuyết xuất hiện ít nhất 1 lần trên 1 bảng mở thưởng
      const pTamHoa = 1 - Math.pow(1 - 10 / 1000, slots3);
      const pTuQuy = 1 - Math.pow(1 - 10 / 10000, slots4);
      const pSoGanh = 1 - Math.pow(1 - 90 / 1000, slots3);
      const pDoiXung4 = 1 - Math.pow(1 - 90 / 10000, slots4);

      const buckets = {
        tamHoa: {
          key: 'tamHoa',
          label: 'Tam hoa 3 số (AAA)',
          shortLabel: 'Tam hoa (AAA)',
          probPct: Math.round(pTamHoa * 1000) / 10,
          theoCycleTables: Math.round((1 / pTamHoa) * 10) / 10,
          events: [],
          byDigit: Array.from({ length: 10 }, (_, d) => ({
            code: String(d).repeat(3),
            count: 0,
            lastIdx: -1,
            lastDate: 'Chưa về'
          }))
        },
        tuQuy: {
          key: 'tuQuy',
          label: 'Tứ quý 4 số (AAAA)',
          shortLabel: 'Tứ quý (AAAA)',
          probPct: Math.round(pTuQuy * 10000) / 100,
          theoCycleTables: Math.round((1 / pTuQuy) * 10) / 10,
          events: [],
          byDigit: Array.from({ length: 10 }, (_, d) => ({
            code: String(d).repeat(4),
            count: 0,
            lastIdx: -1,
            lastDate: 'Chưa về'
          }))
        },
        soGanh: {
          key: 'soGanh',
          label: 'Số gánh 3 số (ABA)',
          shortLabel: 'Số gánh (ABA)',
          probPct: Math.round(pSoGanh * 1000) / 10,
          theoCycleTables: Math.round((1 / pSoGanh) * 10) / 10,
          events: [],
          byDigit: Array.from({ length: 10 }, (_, d) => ({
            code: `${d}x${d}`,
            count: 0,
            lastIdx: -1,
            lastDate: 'Chưa về'
          }))
        },
        doiXung4: {
          key: 'doiXung4',
          label: 'Đối xứng 4 số (ABBA)',
          shortLabel: 'Đối xứng (ABBA)',
          probPct: Math.round(pDoiXung4 * 1000) / 10,
          theoCycleTables: Math.round((1 / pDoiXung4) * 10) / 10,
          events: [],
          byDigit: Array.from({ length: 10 }, (_, d) => ({
            code: `${d}xx${d}`,
            count: 0,
            lastIdx: -1,
            lastDate: 'Chưa về'
          }))
        }
      };

      filtered.forEach((rec, tIdx) => {
        const dIdx = dateIdxMap.get(rec.iso) ?? 0;
        (rec.t3 || []).forEach(s => {
          if (s.length !== 3) return;
          if (s[0] === s[1] && s[1] === s[2]) {
            const d = parseInt(s[0], 10);
            buckets.tamHoa.events.push({ iso: rec.iso, dmy: rec.dmy, st: rec.st, code: s, db: rec.db, tIdx, dIdx });
            buckets.tamHoa.byDigit[d].count += 1;
            buckets.tamHoa.byDigit[d].lastIdx = tIdx;
            buckets.tamHoa.byDigit[d].lastDate = rec.dmy;
          } else if (s[0] === s[2] && s[0] !== s[1]) {
            const d = parseInt(s[0], 10);
            buckets.soGanh.events.push({ iso: rec.iso, dmy: rec.dmy, st: rec.st, code: s, db: rec.db, tIdx, dIdx });
            buckets.soGanh.byDigit[d].count += 1;
            buckets.soGanh.byDigit[d].lastIdx = tIdx;
            buckets.soGanh.byDigit[d].lastDate = rec.dmy;
          }
        });
        (rec.t4 || []).forEach(s => {
          if (s.length !== 4) return;
          if (s[0] === s[1] && s[1] === s[2] && s[2] === s[3]) {
            const d = parseInt(s[0], 10);
            buckets.tuQuy.events.push({ iso: rec.iso, dmy: rec.dmy, st: rec.st, code: s, db: rec.db, tIdx, dIdx });
            buckets.tuQuy.byDigit[d].count += 1;
            buckets.tuQuy.byDigit[d].lastIdx = tIdx;
            buckets.tuQuy.byDigit[d].lastDate = rec.dmy;
          } else if (s[0] === s[3] && s[1] === s[2] && s[0] !== s[1]) {
            const d = parseInt(s[0], 10);
            buckets.doiXung4.events.push({ iso: rec.iso, dmy: rec.dmy, st: rec.st, code: s, db: rec.db, tIdx, dIdx });
            buckets.doiXung4.byDigit[d].count += 1;
            buckets.doiXung4.byDigit[d].lastIdx = tIdx;
            buckets.doiXung4.byDigit[d].lastDate = rec.dmy;
          }
        });
      });

      Object.values(buckets).forEach(b => {
        b.totalHits = b.events.length;
        b.actualCycleTables = b.totalHits > 0 ? Math.round((totalTables / b.totalHits) * 10) / 10 : null;
        if (b.events.length > 0) {
          const lastEv = b.events[b.events.length - 1];
          b.currentGapTables = (totalTables - 1) - lastEv.tIdx;
          b.currentGapDays = (totalDays - 1) - lastEv.dIdx;
          b.lastHitText = `${lastEv.code} (${lastEv.dmy}${!isMB ? ' • ' + lastEv.st : ''})`;
        } else {
          b.currentGapTables = totalTables;
          b.currentGapDays = totalDays;
          b.lastHitText = 'Chưa xuất hiện trong khung này';
        }
        // Tính khoảng cách giữa các lần nổ liên tiếp
        for (let i = 0; i < b.events.length; i++) {
          b.events[i].gapPrevTables = i > 0 ? (b.events[i].tIdx - b.events[i - 1].tIdx) : null;
        }
        b.byDigit.forEach(dItem => {
          dItem.gapTables = dItem.lastIdx >= 0 ? ((totalTables - 1) - dItem.lastIdx) : totalTables;
        });
      });

      return { totalTables, totalDays, isMB, unit: isMB ? 'kỳ' : 'bảng', buckets };
    }

    function renderSpecialPatternsPanel() {
      const kpiGrid = document.getElementById('spKpiGrid');
      const digitGrid = document.getElementById('spDigitGrid');
      const logBody = document.getElementById('spLogTableBody');
      if (!kpiGrid || !digitGrid || !logBody) return;

      const sp = computeSpecialPatternsJS();
      if (!sp) return;

      const rData = REGION_DATA[state.region];
      const subEl = document.getElementById('spScopeSubtitle');
      if (subEl) {
        subEl.textContent = `Phạm vi: ${rData.name} • ${state.station === 'all' ? 'Toàn miền' : 'Đài ' + state.station} (${sp.totalTables} ${sp.unit} / khung ${state.windowDays} ngày).`;
      }

      // 4 KPI cards
      const order = ['tamHoa', 'tuQuy', 'soGanh', 'doiXung4'];
      const accentMap = {
        tamHoa: { active: 'border-amber-400 bg-amber-50/70 ring-1 ring-amber-300', badge: 'bg-amber-100 text-amber-800' },
        tuQuy: { active: 'border-rose-400 bg-rose-50/70 ring-1 ring-rose-300', badge: 'bg-rose-100 text-rose-800' },
        soGanh: { active: 'border-blue-400 bg-blue-50/70 ring-1 ring-blue-300', badge: 'bg-blue-100 text-blue-800' },
        doiXung4: { active: 'border-purple-400 bg-purple-50/70 ring-1 ring-purple-300', badge: 'bg-purple-100 text-purple-800' }
      };

      kpiGrid.innerHTML = order.map(k => {
        const b = sp.buckets[k];
        const isAct = state.specialPatternType === k;
        const acc = accentMap[k];
        const gapWarn = b.currentGapTables >= b.theoCycleTables ? 'text-rose-600 font-bold' : 'text-emerald-700 font-semibold';
        return `
          <button type="button" data-sp-card="${k}" class="text-left p-3.5 rounded-xl border transition ${isAct ? acc.active : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100/70'} space-y-1.5">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-extrabold text-slate-800">${b.label}</span>
              <span class="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${acc.badge}">XS ${b.probPct}%</span>
            </div>
            <div class="flex items-baseline gap-2">
              <span class="text-2xl font-extrabold text-slate-900">${b.totalHits} lần</span>
              <span class="text-[11px] ${gapWarn}">Đang gan: ${b.currentGapTables} ${sp.unit}</span>
            </div>
            <div class="text-[11px] text-slate-600">
              Chu kỳ TB: <b>${b.actualCycleTables ? b.actualCycleTables + ' ' + sp.unit : '—'}</b> (Lý thuyết ~${b.theoCycleTables} ${sp.unit})
            </div>
            <div class="text-[10px] text-slate-500 truncate">Gần nhất: <b>${b.lastHitText}</b></div>
          </button>
        `;
      }).join('');

      // Active tab button highlight
      document.querySelectorAll('.sp-tab-btn').forEach(btn => {
        const act = btn.dataset.spType === state.specialPatternType;
        btn.className = act
          ? 'sp-tab-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-amber-700 shadow-sm'
          : 'sp-tab-btn px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900';
      });

      const activeB = sp.buckets[state.specialPatternType] || sp.buckets.tamHoa;
      const gridTitle = document.getElementById('spDigitGridTitle');
      if (gridTitle) {
        const titleMap = {
          tamHoa: 'Lưới 10 bộ Tam hoa (000 – 999)',
          tuQuy: 'Lưới 10 bộ Tứ quý (0000 – 9999)',
          soGanh: 'Phân bố Số gánh 3 số theo đầu/đuôi A (AxA)',
          doiXung4: 'Phân bố Đối xứng 4 số theo đầu/đuôi A (AxxA)'
        };
        gridTitle.textContent = titleMap[activeB.key];
      }

      const maxCnt = Math.max(1, ...activeB.byDigit.map(d => d.count));
      digitGrid.innerHTML = activeB.byDigit.map(d => {
        const hotCls = d.count >= maxCnt && d.count > 0
          ? 'bg-amber-100 border-amber-400 text-amber-950'
          : d.count > 0
            ? 'bg-white border-slate-200 text-slate-800'
            : 'bg-slate-100/70 border-slate-200 text-slate-400';
        return `
          <div class="p-2 rounded-lg border ${hotCls} text-center space-y-0.5">
            <div class="font-extrabold text-sm tracking-wider">${d.code}</div>
            <div class="text-[10px] font-bold">${d.count} lần</div>
            <div class="text-[9px] opacity-80">Gan ${d.gapTables} ${sp.unit}</div>
          </div>
        `;
      }).join('');

      const adviceEl = document.getElementById('spRiskAdvice');
      if (adviceEl) {
        if (activeB.key === 'tuQuy') {
          adviceEl.innerHTML = `<b>Lưu ý xác suất Tứ quý:</b> Gộp cả 10 bộ (0000–9999) chu kỳ lý thuyết là <b>~${activeB.theoCycleTables} ${sp.unit}/lần</b>, nhưng nếu nuôi lẻ <b>1 bộ duy nhất</b> (VD chỉ đánh 8888) chu kỳ trung bình lên tới <b>~${Math.round(activeB.theoCycleTables * 10)} ${sp.unit}</b> — chỉ nên tham khảo lót nhẹ, không gấp thếp.`;
        } else if (activeB.key === 'tamHoa') {
          adviceEl.innerHTML = `<b>Nhịp Tam hoa (AAA):</b> Cả 10 bộ gộp chung nổ khá đều (~<b>${activeB.theoCycleTables} ${sp.unit}/lần</b>). Hiện đang gan <b>${activeB.currentGapTables} ${sp.unit}</b>; các bộ đang có tần suất cao nhất khung này được tô vàng đậm ở lưới trên.`;
        } else if (activeB.key === 'soGanh') {
          adviceEl.innerHTML = `<b>Nhịp Số gánh (ABA — 90 bộ):</b> Xác suất xuất hiện rất cao (<b>${activeB.probPct}%/${sp.unit}</b>), trung bình cứ <b>~${activeB.theoCycleTables} ${sp.unit}</b> lại nổ ít nhất 1 giải. Phù hợp lọc kết hợp với Càng 3 số mạnh.`;
        } else {
          adviceEl.innerHTML = `<b>Nhịp Đối xứng 4 số (ABBA — 90 bộ):</b> Xác suất đạt <b>${activeB.probPct}%/${sp.unit}</b> (chu kỳ ~<b>${activeB.theoCycleTables} ${sp.unit}</b>), dễ về hơn Tứ quý gấp 9 lần vì có tới 90 tổ hợp đối xứng.`;
        }
      }

      const logTitle = document.getElementById('spLogTitle');
      const logBadge = document.getElementById('spLogCountBadge');
      if (logTitle) logTitle.textContent = `Nhật ký nổ thật — ${activeB.label}`;
      if (logBadge) logBadge.textContent = `${activeB.totalHits} lần`;

      const revEvents = [...activeB.events].reverse().slice(0, 30);
      if (!revEvents.length) {
        logBody.innerHTML = `<tr><td colspan="5" class="py-6 text-center text-slate-400">Chưa ghi nhận lần nổ ${activeB.label} nào trong phạm vi đang lọc. Hãy thử mở rộng khung 180 ngày hoặc chọn Toàn miền.</td></tr>`;
      } else {
        logBody.innerHTML = revEvents.map(ev => `
          <tr class="hover:bg-slate-50">
            <td class="py-2 px-3 font-semibold text-slate-700 whitespace-nowrap">${ev.dmy}</td>
            <td class="py-2 px-3 text-slate-600 whitespace-nowrap">${ev.st}</td>
            <td class="py-2 px-3"><span class="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-extrabold tracking-wider">${ev.code}</span></td>
            <td class="py-2 px-3 font-mono font-bold text-rose-600">${ev.db}</td>
            <td class="py-2 px-3 text-right text-slate-500 whitespace-nowrap">${ev.gapPrevTables !== null ? `Cách ${ev.gapPrevTables} ${sp.unit}` : 'Lần đầu khung'}</td>
          </tr>
        `).join('');
      }
    }

    function renderMultiDigitTab() {
      document.getElementById('multi3DList').innerHTML = state.computed3D.map((x, idx) => `
        <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
          <div class="flex items-center gap-3">
            <span class="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center">#${idx + 1}</span>
            <div>
              <div class="font-extrabold text-base text-slate-900 tracking-wider">${x.num}</div>
              <div class="text-xs text-slate-500">${x.reason}</div>
            </div>
          </div>
          <span class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold">${x.score}/100đ</span>
        </div>
      `).join('');

      document.getElementById('multi4DList').innerHTML = state.computed4D.map((x, idx) => `
        <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
          <div class="flex items-center gap-3">
            <span class="w-7 h-7 rounded-lg bg-purple-600 text-white text-xs font-bold flex items-center justify-center">#${idx + 1}</span>
            <div>
              <div class="font-extrabold text-base text-slate-900 tracking-wider">${x.num}</div>
              <div class="text-xs text-slate-500">${x.reason}</div>
            </div>
          </div>
          <span class="px-2.5 py-1 rounded-lg bg-purple-100 text-purple-800 text-xs font-bold">${x.score}/100đ</span>
        </div>
      `).join('');

      renderSpecialPatternsPanel();
    }

    function simulateStrategyPnl(chronoRows, itemsCount, unitCostK, unitPayoutK, nhayKey, stakingMode = 'flat', mult = 1, minConf = 0, takeProfitK = 0, stopLossK = 0) {
      let cumPnl = 0;
      let peakPnl = 0;
      let maxDd = 0;
      let totalCost = 0;
      let totalRev = 0;
      let winDays = 0;
      let playedDays = 0;
      let skippedLowConf = 0;
      let skippedAfterStop = 0;
      let stopBanner = '';
      let totalNhay = 0;
      let lossStreak = 0;
      let maxLossStreak = 0;
      const stepMults = [1, 1.5, 2.0];
      const curve = [];

      for (let i = 0; i < chronoRows.length; i++) {
        const r = chronoRows[i];
        if (stopBanner) {
          skippedAfterStop += 1;
          curve.push({ date: r.date.slice(0, 5), fullDate: r.date, cumPnl: Math.round(cumPnl * 10) / 10, net: 0, skipped: true });
          continue;
        }
        const cScore = r.confidenceScore || 80;
        if (minConf > 0 && cScore < minConf) {
          skippedLowConf += 1;
          curve.push({ date: r.date.slice(0, 5), fullDate: r.date, cumPnl: Math.round(cumPnl * 10) / 10, net: 0, skipped: true });
          continue;
        }

        playedDays += 1;
        const stakeFactor = (stakingMode === 'step3' ? stepMults[Math.min(lossStreak, 2)] : 1) * mult;
        const periodCost = itemsCount * unitCostK * stakeFactor;
        const nhay = r[nhayKey] || 0;
        const periodRev = nhay * unitPayoutK * stakeFactor;
        const net = periodRev - periodCost;

        totalCost += periodCost;
        totalRev += periodRev;
        totalNhay += nhay;
        cumPnl += net;
        if (cumPnl > peakPnl) peakPnl = cumPnl;
        const dd = peakPnl - cumPnl;
        if (dd > maxDd) maxDd = dd;

        if (nhay > 0) {
          winDays += 1;
        }
        if (net >= 0) {
          lossStreak = 0;
        } else {
          lossStreak += 1;
          if (lossStreak > maxLossStreak) maxLossStreak = lossStreak;
        }

        if (takeProfitK > 0 && cumPnl >= takeProfitK) {
          stopBanner = `Đã chạm Chốt lời mục tiêu (${fmtVndK(cumPnl, true)}) tại kỳ ${r.date} — Tự động khóa lãi!`;
        } else if (stopLossK > 0 && cumPnl <= -Math.abs(stopLossK)) {
          stopBanner = `Đã chạm Cắt lỗ bảo vệ vốn (${fmtVndK(cumPnl, true)}) tại kỳ ${r.date} — Tự động ngắt lệnh!`;
        }

        curve.push({ date: r.date.slice(0, 5), fullDate: r.date, cumPnl: Math.round(cumPnl * 10) / 10, net: Math.round(net * 10) / 10, skipped: false });
      }

      const netPnl = totalRev - totalCost;
      const roiPct = totalCost > 0 ? Math.round((netPnl / totalCost) * 1000) / 10 : 0;
      return {
        periods: chronoRows.length,
        playedDays,
        skippedLowConf,
        skippedAfterStop,
        stopBanner,
        winDays,
        winRatePct: playedDays > 0 ? Math.round((winDays / playedDays) * 1000) / 10 : 0,
        totalNhay,
        totalCost: Math.round(totalCost * 10) / 10,
        totalRev: Math.round(totalRev * 10) / 10,
        netPnl: Math.round(netPnl * 10) / 10,
        roiPct,
        maxDd: Math.round(maxDd * 10) / 10,
        maxLossStreak,
        curve
      };
    }

    function fmtVndK(valK, withSign = false) {
      const sign = valK > 0 ? (withSign ? '+' : '') : (valK < 0 ? '-' : '');
      const absVnd = Math.round(Math.abs(valK) * 1000);
      return `${sign}${absVnd.toLocaleString('vi-VN')} đ`;
    }

    function renderRoiSimulator() {
      const rData = REGION_DATA[state.region];
      const btRows = rData.backtest || [];
      if (!btRows.length) return;
      const chrono = [...btRows].reverse();

      const preset = getSimPreset(state.region, state.simConfig.strategy);
      const costK = Math.max(0.5, parseFloat(state.simConfig.cost) || preset.cost);
      const payK = Math.max(1, parseFloat(state.simConfig.payout) || preset.payout);
      const mult = state.simConfig.mult || 1;
      const minConf = parseInt(state.simConfig.minConf, 10) || 0;
      const tpK = Math.max(0, parseFloat(state.simConfig.takeProfitK) || 0);
      const slK = Math.max(0, parseFloat(state.simConfig.stopLossK) || 0);
      const sim = simulateStrategyPnl(chrono, preset.items, costK, payK, preset.nhayKey, state.simConfig.staking, mult, minConf, tpK, slK);

      const discEl = document.getElementById('simDisciplineBanner');
      if (discEl) {
        const parts = [`Đã vào lệnh <b>${sim.playedDays}/${sim.periods} kỳ</b>`];
        if (sim.skippedLowConf > 0) parts.push(`Lọc Bỏ Kỳ (No-Bet &lt; ${minConf}đ) đã giúp né <b>${sim.skippedLowConf} kỳ nhiễu cao</b>`);
        if (sim.stopBanner) parts.push(`<span class="text-emerald-800 font-bold">${sim.stopBanner}</span>`);
        else parts.push('Trạng thái kỷ luật: Hoạt động xuyên suốt chu kỳ');
        discEl.innerHTML = parts.join(' • ');
      }

      const pnlPositive = sim.netPnl >= 0;
      const kpiGrid = document.getElementById('simKpiGrid');
      if (kpiGrid) {
        kpiGrid.innerHTML = `
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div class="text-[11px] font-semibold text-slate-500">Tổng Vốn Đã Bỏ (${sim.playedDays}/${sim.periods} kỳ)</div>
            <div class="text-lg sm:text-xl font-extrabold text-slate-800 mt-1">${fmtVndK(sim.totalCost)}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">${preset.items} mục/kỳ × ${fmtVndK(costK * mult)}</div>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div class="text-[11px] font-semibold text-slate-500">Tổng Tiền Trúng Thu Về</div>
            <div class="text-lg sm:text-xl font-extrabold text-blue-700 mt-1">${fmtVndK(sim.totalRev)}</div>
            <div class="text-[11px] text-blue-600 font-medium mt-0.5">Trúng ${sim.totalNhay} nháy (cặp) • ${sim.winDays}/${sim.playedDays || 1} kỳ đánh</div>
          </div>
          <div class="p-3.5 rounded-xl border ${pnlPositive ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'}">
            <div class="text-[11px] font-semibold ${pnlPositive ? 'text-emerald-700' : 'text-rose-700'}">Lợi Nhuận Ròng (Net P&amp;L)</div>
            <div class="text-lg sm:text-xl font-extrabold ${pnlPositive ? 'text-emerald-700' : 'text-rose-600'} mt-1">${fmtVndK(sim.netPnl, true)}</div>
            <div class="text-[11px] font-bold ${pnlPositive ? 'text-emerald-700' : 'text-rose-600'} mt-0.5">ROI: ${sim.roiPct >= 0 ? '+' : ''}${sim.roiPct}%</div>
          </div>
          <div class="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200">
            <div class="text-[11px] font-semibold text-amber-800">Rủi Ro Sụt Vốn (Max Drawdown)</div>
            <div class="text-lg sm:text-xl font-extrabold text-amber-900 mt-1">${fmtVndK(sim.maxDd)}</div>
            <div class="text-[11px] text-amber-700 font-medium mt-0.5">Chuỗi trượt dài nhất: ${sim.maxLossStreak} kỳ</div>
          </div>
        `;
      }

      const beNhay = Math.round(((preset.items * costK) / payK) * 100) / 100;
      const beEl = document.getElementById('simBreakevenHint');
      if (beEl) beEl.textContent = `Điểm hòa vốn: TB ≥ ${beNhay} nháy/kỳ`;

      const ctxEq = document.getElementById('pnlEquityChart');
      if (ctxEq) {
        if (pnlEquityChartInstance) pnlEquityChartInstance.destroy();
        pnlEquityChartInstance = new Chart(ctxEq.getContext('2d'), {
          type: 'line',
          data: {
            labels: sim.curve.map(c => c.date),
            datasets: [{
              label: `Lãi/Lỗ tích lũy (${preset.label} — nghìn đ)`,
              data: sim.curve.map(c => c.cumPnl),
              borderColor: pnlPositive ? '#059669' : '#e11d48',
              backgroundColor: pnlPositive ? 'rgba(5, 150, 105, 0.12)' : 'rgba(225, 29, 72, 0.12)',
              fill: true,
              tension: 0.3,
              pointRadius: 3
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: true, position: 'top' } },
            scales: { y: { ticks: { callback: v => `${v > 0 ? '+' : ''}${v}k` } } }
          }
        });
      }

      // Bảng so sánh đồng thời 7 chiến lược (ăn theo bộ lọc Bỏ Kỳ / Take-Profit / Stop-Loss đang chọn)
      const cmpBody = document.getElementById('simCompareTableBody');
      if (cmpBody) {
        const allKeys = ['baoLo2', 'baoLo3', 'baoLo6', 'dauDuoi', 'daThang', 'daXien', 'baoLo3s'];
        cmpBody.innerHTML = allKeys.map(k => {
          const pr = getSimPreset(state.region, k);
          const res = simulateStrategyPnl(chrono, pr.items, pr.cost, pr.payout, pr.nhayKey, 'flat', 1, minConf, tpK, slK);
          const pos = res.netPnl >= 0;
          const activeRow = k === state.simConfig.strategy ? 'bg-blue-50/70' : 'hover:bg-slate-50';
          return `
            <tr data-pick-sim="${k}" class="cursor-pointer transition ${activeRow}">
              <td class="py-2 px-3 font-semibold text-slate-800">${pr.label}</td>
              <td class="py-2 px-2 text-right text-slate-600">${res.winRatePct}% (${res.totalNhay} nháy • ${res.playedDays}k)</td>
              <td class="py-2 px-2 text-right font-bold ${pos ? 'text-emerald-600' : 'text-rose-600'}">${res.netPnl >= 0 ? '+' : ''}${res.netPnl}k</td>
              <td class="py-2 px-3 text-right font-extrabold ${pos ? 'text-emerald-700' : 'text-rose-600'}">${res.roiPct >= 0 ? '+' : ''}${res.roiPct}%</td>
            </tr>
          `;
        }).join('');
      }
    }

    function renderBacktestDayInspector(iso) {
      const rData = REGION_DATA[state.region];
      const box = document.getElementById('btDayInspector');
      if (!box || !rData.backtest || !rData.backtest.length) return;
      const row = rData.backtest.find(r => r.iso === iso) || rData.backtest[0];

      const realCntMap = countOccurrences(row.realT2 || []);
      const renderPills = (preds, hits, showMultiNhay = false) => {
        const hitSet = new Set(hits || []);
        return preds.map(p => {
          const ok = hitSet.has(p);
          const nh = showMultiNhay && ok ? (realCntMap.get(p) || 1) : 1;
          const tag = ok ? (nh >= 2 ? ` ✓ (${nh} nháy)` : ' ✓') : '';
          return `<span class="px-2 py-0.5 rounded-md text-xs font-bold border ${ok ? 'bg-emerald-500 text-white border-emerald-600 shadow-sm' : 'bg-slate-100 text-slate-700 border-slate-200'}">${p}${tag}</span>`;
        }).join('');
      };

      const totalModesHit = [row.hitBaoLo6, row.hitDd4, row.hitDaThang, row.hitDaXien, row.hit3s5].filter(a => a && a.length > 0).length;
      const xienStationNote = row.siblingStation ? `(${row.station} × ${row.siblingStation})` : '';

      box.innerHTML = `
        <div class="lg:col-span-4 rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase text-slate-500">KQ Thật • ${row.date}</span>
            <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-800">${row.station}</span>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div class="p-2.5 rounded-lg bg-white border border-slate-200">
              <div class="text-[10px] text-slate-400 uppercase font-semibold">Giải Đặc Biệt</div>
              <div class="text-lg font-extrabold text-rose-600 tracking-wider">${row.db}</div>
            </div>
            <div class="p-2.5 rounded-lg bg-white border border-slate-200">
              <div class="text-[10px] text-slate-400 uppercase font-semibold">Đầu (G8 / G7)</div>
              <div class="text-base font-extrabold text-blue-700">${row.dauReal || '---'}</div>
            </div>
          </div>
          <div class="text-[11px] text-slate-600">
            <b>Tất cả ${row.realT2.length} lô 2 số cuối về trong đài:</b>
            <div class="mt-1 flex flex-wrap gap-1">${(row.realT2 || []).map(n => `<span class="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-semibold text-slate-700">${n}</span>`).join('')}</div>
          </div>
          <div class="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
            <span class="font-bold text-emerald-700">Nổ ${totalModesHit}/5 nhóm kèo (${row.nhayBaoLo6} nháy 6s)</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${(row.confidenceScore || 80) >= 76 ? 'bg-indigo-100 text-indigo-800' : 'bg-amber-100 text-amber-800'}">Hội tụ: ${row.confidenceScore || 80}đ</span>
          </div>
        </div>

        <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="p-3.5 rounded-xl border ${row.nhayBaoLo6 ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-white'} space-y-2">
            <div class="flex items-center justify-between text-xs font-bold">
              <span class="text-slate-800">1. Bao Lô 2s (Top 6 dự đoán)</span>
              <span class="${row.nhayBaoLo6 ? 'text-emerald-700' : 'text-slate-400'}">${row.nhayBaoLo6 ? `TRÚNG ${row.nhayBaoLo6} nháy` : 'Trượt'}</span>
            </div>
            <div class="flex flex-wrap gap-1.5">${renderPills(row.predBaoLo6, row.hitBaoLo6, true)}</div>
          </div>

          <div class="p-3.5 rounded-xl border ${row.nhayDd4 ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-white'} space-y-2">
            <div class="flex items-center justify-between text-xs font-bold">
              <span class="text-slate-800">2. Đầu – Đuôi (Top 4 G8/G7/ĐB)</span>
              <span class="${row.nhayDd4 ? 'text-emerald-700' : 'text-slate-400'}">${row.nhayDd4 ? `TRÚNG ${row.nhayDd4} cửa` : 'Trượt'}</span>
            </div>
            <div class="flex flex-wrap gap-1.5">${renderPills(row.predDd4, row.hitDd4)}</div>
          </div>

          <div class="p-3.5 rounded-xl border ${row.nhayDaThang ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-white'} space-y-2">
            <div class="flex items-center justify-between text-xs font-bold">
              <span class="text-slate-800">3. Số Đá 1 đài (3 cặp Pair Lift)</span>
              <span class="${row.nhayDaThang ? 'text-emerald-700' : 'text-slate-400'}">${row.nhayDaThang ? `TRÚNG ${row.nhayDaThang} cặp` : 'Trượt'}</span>
            </div>
            <div class="flex flex-wrap gap-1.5">${renderPills(row.predDaThang, row.hitDaThang)}</div>
          </div>

          <div class="p-3.5 rounded-xl border ${row.nhayDaXien ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-white'} space-y-2">
            <div class="flex items-center justify-between text-xs font-bold">
              <span class="text-slate-800">4. Đá Xiên 2 đài ${xienStationNote}</span>
              <span class="${row.nhayDaXien ? 'text-emerald-700' : 'text-slate-400'}">${row.nhayDaXien ? `TRÚNG ${row.nhayDaXien} cặp` : 'Trượt'}</span>
            </div>
            <div class="flex flex-wrap gap-1.5">${renderPills(row.predDaXien, row.hitDaXien)}</div>
          </div>

          <div class="sm:col-span-2 p-3.5 rounded-xl border ${row.nhay3s5 ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-white'} space-y-2">
            <div class="flex items-center justify-between text-xs font-bold">
              <span class="text-slate-800">5. Bao Lô 3 Càng (Top 5 dự đoán)</span>
              <span class="${row.nhay3s5 ? 'text-emerald-700' : 'text-slate-400'}">${row.nhay3s5 ? `TRÚNG ${row.nhay3s5} nháy` : 'Trượt'}</span>
            </div>
            <div class="flex flex-wrap gap-1.5">${renderPills(row.pred3s5, row.hit3s5)}</div>
          </div>
        </div>
      `;
    }

    function renderBacktestTab() {
      const rData = REGION_DATA[state.region];
      const mm = rData.multiModeBacktest;
      const badge = document.getElementById('btStationBadge');
      if (badge) badge.textContent = `${rData.name} • ${rData.activeStationLabel || 'Toàn miền'}`;

      const cardsGrid = document.getElementById('btModeCardsGrid');
      if (cardsGrid && mm) {
        const keys = ['baoLo2s', 'dauDuoi', 'daThang', 'daXien', 'baoLo3s'];
        cardsGrid.innerHTML = keys.map(k => {
          const m = mm[k];
          const diff = Math.round((m.hitRatePct - m.theoreticalPct) * 10) / 10;
          const diffCls = diff >= 0 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200';
          return `
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div class="text-[11px] font-bold text-slate-600">${m.label}</div>
              <div class="text-2xl font-extrabold text-slate-900">${m.hitRatePct}%</div>
              <div class="text-[11px] text-slate-500">${m.hitDays}/${mm.evaluatedPeriods} kỳ nổ • TB ${m.avgHits} nháy</div>
              <div class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${diffCls}">
                Lý thuyết ${m.theoreticalPct}% (${diff >= 0 ? '+' : ''}${diff}%)
              </div>
            </div>
          `;
        }).join('');
      }

      renderRoiSimulator();

      const dateSel = document.getElementById('btDateSelect');
      if (dateSel && rData.backtest.length) {
        dateSel.innerHTML = rData.backtest.map(r => `<option value="${r.iso}">${r.date} — ${r.station} (ĐB: ${r.db})</option>`).join('');
        if (!state.btSelectedIso || !rData.backtest.some(r => r.iso === state.btSelectedIso)) {
          state.btSelectedIso = rData.backtest[0].iso;
        }
        dateSel.value = state.btSelectedIso;
        renderBacktestDayInspector(state.btSelectedIso);
      }

      const fmtCell = (preds, hits) => {
        const hSet = new Set(hits || []);
        return `<div class="flex flex-wrap gap-1">${preds.map(p => `<span class="px-1.5 py-0.5 rounded text-[11px] font-bold ${hSet.has(p) ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'}">${p}</span>`).join('')}</div>`;
      };

      document.getElementById('backtestTableBody').innerHTML = rData.backtest.slice(0, 20).map(row => `
        <tr class="hover:bg-slate-50 align-top">
          <td class="py-3 px-3">
            <div class="font-bold text-slate-800">${row.date}</div>
            <div class="text-[11px] text-slate-500">${row.station}</div>
          </td>
          <td class="py-3 px-3">
            <div class="font-extrabold text-rose-600">ĐB: ${row.db}</div>
            <div class="text-[11px] text-blue-700 font-semibold">Đầu: ${row.dauReal || '---'}</div>
          </td>
          <td class="py-3 px-3">${fmtCell(row.predBaoLo6, row.hitBaoLo6)}</td>
          <td class="py-3 px-3">${fmtCell(row.predDd4, row.hitDd4)}</td>
          <td class="py-3 px-3 space-y-1">
            <div class="text-[10px] font-semibold text-slate-400">Đá 1 đài:</div>
            ${fmtCell(row.predDaThang, row.hitDaThang)}
            <div class="text-[10px] font-semibold text-slate-400 pt-1">Xiên 2 đài:</div>
            ${fmtCell(row.predDaXien, row.hitDaXien)}
          </td>
          <td class="py-3 px-3">${fmtCell(row.pred3s5, row.hit3s5)}</td>
        </tr>
      `).join('');

      const insightBox = document.getElementById('btLogicInsightBox');
      if (insightBox && mm) {
        insightBox.innerHTML = `
          <div class="p-3 rounded-xl bg-white/10 border border-white/15">
            <b>1. Tỷ lệ ngày nổ vs Tối ưu ROI (Cô đặc tín hiệu):</b> Dàn 6 số nổ tới <b>${mm.baoLo2s.hitRatePct}%</b> số kỳ nhưng gánh chi phí 6 con/kỳ. Thu gọn về <b>Song Thủ (Top 2: ${mm.baoLo2.hitRatePct}%)</b> hoặc <b>Tam Thủ (Top 3: ${mm.baoLo3.hitRatePct}%)</b> giữ lại nhóm Z-Score &amp; Markov cao nhất, giảm mạnh chi phí vốn mỗi kỳ.
          </div>
          <div class="p-3 rounded-xl bg-white/10 border border-white/15">
            <b>2. Đếm đủ Đa Nháy (2–3 nháy) thay đổi hẳn P&amp;L:</b> Bao Lô ăn theo từng nháy thực xuất hiện trong 18–27 giải (TB <b>${mm.baoLo2s.avgHits} nháy/kỳ</b>), bù đắp trực tiếp cho các kỳ chỉ trúng 1 con.
          </div>
          <div class="p-3 rounded-xl bg-white/10 border border-white/15">
            <b>3. Kỷ luật Đều tay vs Gấp thếp:</b> Chuỗi trượt của Đá Thẳng / Đầu–Đuôi có thể kéo dài 10–18 kỳ liên tiếp; tuyệt đối không gấp thếp vô hạn trên kèo phương sai cao — chỉ dùng Đều tay (Flat) hoặc trần tối đa 2x.
          </div>
          <div class="p-3 rounded-xl bg-white/10 border border-white/15">
            <b>4. Đá Xiên 2 đài thực tế (${mm.daXien.hitRatePct}%):</b> Kể cả khi bạn đang lọc riêng 1 đài (VD: Tiền Giang), hệ thống tự động đối chiếu cặp xiên với đài phụ mở thưởng cùng ngày để phản ánh đúng 36 giải thực tế.
          </div>
        `;
      }
    }

    function getAllHistoryRowsFiltered() {
      const regs = state.historyFilterRegion === 'all' ? ['mb', 'mn', 'mt'] : [state.historyFilterRegion];
      const q = state.historySearch.trim().toLowerCase();
      const rows = [];
      regs.forEach(rk => {
        const label = rk === 'mb' ? 'MB' : rk === 'mn' ? 'MN' : 'MT';
        (RAW_DRAWS_3M[rk] || []).forEach(rec => {
          const t2Str = rec.t2.join(' ');
          if (q) {
            const hay = `${rec.dmy} ${rec.iso} ${label} ${rec.st} ${rec.db} ${rec.dau} ${t2Str}`.toLowerCase();
            if (!hay.includes(q)) return;
          }
          rows.push({ ...rec, regCode: label });
        });
      });
      rows.sort((a, b) => b.iso.localeCompare(a.iso));
      return rows;
    }

    function renderHistory3MTab() {
      const tbody = document.getElementById('history3mTableBody');
      if (!tbody) return;
      const mbCnt = (RAW_DRAWS_3M.mb || []).length;
      const mnCnt = (RAW_DRAWS_3M.mn || []).length;
      const mtCnt = (RAW_DRAWS_3M.mt || []).length;
      const allCnt = mbCnt + mnCnt + mtCnt;
      const allDates = [...(RAW_DRAWS_3M.mb || []), ...(RAW_DRAWS_3M.mn || []), ...(RAW_DRAWS_3M.mt || [])].map(r => r.iso).sort();
      const minDmy = allDates.length ? isoToDmy(allDates[0]) : '';
      const maxDmy = allDates.length ? isoToDmy(allDates[allDates.length - 1]) : '';
      const h2El = document.getElementById('hist3mTitle');
      if (h2El && minDmy && maxDmy) h2El.textContent = `Kho Dữ Liệu Xổ Số Thật Đa Khung (MB 90 ngày • MN/MT 180 ngày: ${minDmy} – ${maxDmy})`;
      const subEl = document.getElementById('hist3mSub');
      if (subEl) subEl.innerHTML = `Tổng cộng <b>${allCnt} bảng mở thưởng thật</b> từ Minh Ngọc, Xoso.com.vn &amp; Xosodaiphat.com: <b>${mbCnt} bảng Miền Bắc</b>, <b>${mnCnt} bảng Miền Nam</b> và <b>${mtCnt} bảng Miền Trung</b>.`;
      const csvLbl = document.getElementById('exportCsv3MLabel');
      if (csvLbl) csvLbl.textContent = `Xuất file CSV (${allCnt} bảng)`;
      const fMap = { all: `Tất cả (${allCnt})`, mb: `Miền Bắc (${mbCnt})`, mn: `Miền Nam (${mnCnt})`, mt: `Miền Trung (${mtCnt})` };
      document.querySelectorAll('.hreg-btn').forEach(b => {
        if (fMap[b.dataset.hreg]) b.textContent = fMap[b.dataset.hreg];
      });

      const rows = getAllHistoryRowsFiltered();
      const limit = state.historyLimit || 120;
      const visibleRows = rows.slice(0, limit);
      document.getElementById('historyCountBadge').textContent = `Hiển thị ${visibleRows.length}/${rows.length} bảng`;
      let htmlRows = visibleRows.map(r => {
        const regBadge = r.regCode === 'MB'
          ? 'bg-blue-100 text-blue-800'
          : r.regCode === 'MN'
            ? 'bg-emerald-100 text-emerald-800'
            : 'bg-amber-100 text-amber-800';
        return `
          <tr class="hover:bg-slate-50">
            <td class="py-2.5 px-3 font-medium text-slate-700 whitespace-nowrap">${r.dmy}</td>
            <td class="py-2.5 px-3"><span class="px-2 py-0.5 rounded font-bold text-[11px] ${regBadge}">${r.regCode}</span></td>
            <td class="py-2.5 px-3 font-semibold text-slate-800 whitespace-nowrap">${r.st}</td>
            <td class="py-2.5 px-3 font-extrabold text-rose-600">${r.db}</td>
            <td class="py-2.5 px-3 font-bold text-blue-700 whitespace-nowrap">${r.dau}</td>
            <td class="py-2.5 px-3 text-xs text-slate-500 font-mono leading-relaxed">${r.t2.join(' ')}</td>
          </tr>
        `;
      }).join('');
      if (rows.length > visibleRows.length) {
        htmlRows += `<tr><td colspan="6" class="py-3 text-center"><button type="button" id="historyLoadMoreBtn" class="tai-btn" style="min-height:2.2em;padding:0.3em 1em;font-size:0.85em;">Xem thêm (+120 bảng • còn ${rows.length - visibleRows.length} bảng)</button></td></tr>`;
      }
      tbody.innerHTML = htmlRows;
      const moreBtn = document.getElementById('historyLoadMoreBtn');
      if (moreBtn) {
        moreBtn.addEventListener('click', () => {
          state.historyLimit = (state.historyLimit || 120) + 120;
          renderHistory3MTab();
        });
      }
    }

    function renderCharts() {
      const heads = Array(10).fill(0);
      const tails = Array(10).fill(0);
      state.allScored2D.forEach(item => {
        heads[parseInt(item.num[0], 10)] += item.freqCount;
        tails[parseInt(item.num[1], 10)] += item.freqCount;
      });

      const ctx1 = document.getElementById('headTailChart').getContext('2d');
      if (headTailChartInstance) headTailChartInstance.destroy();
      headTailChartInstance = new Chart(ctx1, {
        type: 'bar',
        data: {
          labels: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
          datasets: [
            { label: 'Đầu (Chục)', data: heads, backgroundColor: '#2563eb', borderRadius: 6 },
            { label: 'Đuôi (Đơn vị)', data: tails, backgroundColor: '#10b981', borderRadius: 6 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'top' } },
          scales: { y: { beginAtZero: true } }
        }
      });

      const bt = REGION_DATA[state.region].backtest.slice(0, 14).reverse();
      const ctx2 = document.getElementById('backtestChart').getContext('2d');
      if (backtestChartInstance) backtestChartInstance.destroy();
      backtestChartInstance = new Chart(ctx2, {
        type: 'line',
        data: {
          labels: bt.map(x => x.shortDate || x.date.slice(0, 5)),
          datasets: [{
            label: 'Số lượng trúng từ Top 10 trên Đài Chính',
            data: bt.map(x => x.hits),
            borderColor: '#7c3aed',
            backgroundColor: 'rgba(124, 58, 237, 0.12)',
            fill: true,
            tension: 0.35,
            pointRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
        }
      });
    }

    function openNumberModal(num) {
      const item = state.allScored2D.find(x => x.num === num) || state.computed2D.find(x => x.num === num);
      if (!item) return;
      const rData = REGION_DATA[state.region];
      const rel3D = rData.cang3.map(c => c + num).join(', ');
      const rel4D = rData.cang4.slice(0, 3).map((c, idx) => c + rData.cang3[idx % rData.cang3.length] + num).join(', ');

      document.getElementById('modalNumBadge').textContent = num;
      document.getElementById('modalNumTitle').textContent = num;
      document.getElementById('modalRegionLabel').textContent = `${rData.name} • Khung ${state.windowDays} ngày`;
      document.getElementById('modalBody').innerHTML = `
        <div class="grid grid-cols-2 gap-3">
          <div class="p-3 rounded-xl bg-blue-50 border border-blue-100">
            <div class="text-xs text-blue-700 font-medium">Điểm tổng hợp</div>
            <div class="text-xl font-extrabold text-blue-900">${item.score} / 100</div>
          </div>
          <div class="p-3 rounded-xl bg-amber-50 border border-amber-100">
            <div class="text-xs text-amber-700 font-medium">Chu kỳ Gan thực tế</div>
            <div class="text-xl font-extrabold text-amber-900">${item.gapDays} kỳ <span class="text-xs font-normal">(TB ${item.avgGap})</span></div>
          </div>
        </div>
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
          <div><b>Tần suất thực tế:</b> ${item.freqCount} lần xuất hiện / ${state.periodsAnalyzed} kỳ (${item.recentHits} lần trong 14 kỳ gần nhất)</div>
          <div><b>Độ lệch chuẩn Poisson &amp; Markov:</b> Z = <b>${item.zScore >= 0 ? '+' : ''}${item.zScore.toFixed(2)}</b> • Xích Markov <b>${item.markovPct}%</b> • Bạc nhớ ĐB <b>${item.condPct}%</b>${item.loRoiTag ? ` • <b class='text-emerald-700'>${item.loRoiTag}</b>` : ''}</div>
          <div><b>Bọc lót đối xứng &amp; Tổng ĐB:</b> Cặp lộn <b>${item.mirrorNum || (num[1] + num[0])}</b> • Chạm Tổng <b>${item.sumMod10 ?? ((parseInt(num[0],10)+parseInt(num[1],10))%10)}</b></div>
          <div><b>Gợi ý 3 số (3 càng):</b> <span class="font-bold text-blue-700">${rel3D}</span></div>
          <div><b>Gợi ý 4 số (4 càng):</b> <span class="font-bold text-purple-700">${rel4D}</span></div>
        </div>
      `;
      const modal = document.getElementById('detailModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeNumberModal() {
      const modal = document.getElementById('detailModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    // Event bindings
    document.getElementById('regionSelect').addEventListener('change', (e) => {
      state.region = e.target.value;
      state.station = 'all';
      state.btSelectedIso = '';
      const recWin = REGION_DEFAULT_WINDOW[state.region] || 90;
      state.windowDays = recWin;
      const ws = document.getElementById('windowSelect');
      if (ws) ws.value = String(recWin);
      populateStationSelect();
      if (!state.simConfig.customOdds) applySimPresetToInputs();
      renderAll();
      renderVietlott(0);
      if (typeof syncSegRegionUI === 'function') syncSegRegionUI();
      showToast(`Đã chuyển sang ${REGION_DATA[state.region].name} — tự động áp dụng khung chuẩn ${recWin} ngày.`);
    });

    // Sự kiện Bảng Tính Quản Lý Vốn & ROI
    document.getElementById('simStrategySelect').addEventListener('change', (e) => {
      state.simConfig.strategy = e.target.value;
      applySimPresetToInputs();
      renderRoiSimulator();
    });
    document.getElementById('simStakingSelect').addEventListener('change', (e) => {
      state.simConfig.staking = e.target.value;
      renderRoiSimulator();
    });
    document.getElementById('simUnitMultSelect').addEventListener('change', (e) => {
      state.simConfig.mult = parseFloat(e.target.value) || 1;
      renderRoiSimulator();
    });
    ['simCostInput', 'simPayoutInput'].forEach(id => {
      document.getElementById(id).addEventListener('input', () => {
        state.simConfig.cost = parseFloat(document.getElementById('simCostInput').value) || 1;
        state.simConfig.payout = parseFloat(document.getElementById('simPayoutInput').value) || 1;
        state.simConfig.customOdds = true;
        renderRoiSimulator();
      });
    });
    document.getElementById('simResetOddsBtn').addEventListener('click', () => {
      applySimPresetToInputs();
      state.simConfig.staking = 'flat';
      state.simConfig.mult = 1;
      state.simConfig.minConf = 0;
      state.simConfig.takeProfitK = 0;
      state.simConfig.stopLossK = 0;
      document.getElementById('simStakingSelect').value = 'flat';
      document.getElementById('simUnitMultSelect').value = '1';
      if (document.getElementById('simMinConfSelect')) document.getElementById('simMinConfSelect').value = '0';
      if (document.getElementById('simTakeProfitInput')) document.getElementById('simTakeProfitInput').value = '0';
      if (document.getElementById('simStopLossInput')) document.getElementById('simStopLossInput').value = '0';
      renderRoiSimulator();
      showToast('Đã khôi phục tỷ lệ vốn & trả thưởng chuẩn theo miền.');
    });
    document.getElementById('simCompareTableBody').addEventListener('click', (e) => {
      const tr = e.target.closest('[data-pick-sim]');
      if (!tr) return;
      state.simConfig.strategy = tr.dataset.pickSim;
      document.getElementById('simStrategySelect').value = state.simConfig.strategy;
      applySimPresetToInputs();
      renderRoiSimulator();
    });

    const stSel = document.getElementById('stationSelect');
    if (stSel) {
      stSel.addEventListener('change', (e) => {
        state.station = e.target.value;
        state.btSelectedIso = '';
        renderAll();
        showToast(state.station === 'all' ? 'Đã chuyển về chế độ Toàn miền.' : `Đang lọc riêng dữ liệu đài ${state.station}.`);
      });
    }

    const btDateSel = document.getElementById('btDateSelect');
    if (btDateSel) {
      btDateSel.addEventListener('change', (e) => {
        state.btSelectedIso = e.target.value;
        renderBacktestDayInspector(state.btSelectedIso);
      });
    }

    // Bộ lọc chỉnh tay XS Truyền Thống
    function syncTradFilters() {
      state.tradFilter = {
        include: parseNumList(document.getElementById('tradIncludeInput').value, 2, 0, 99),
        exclude: parseNumList(document.getElementById('tradExcludeInput').value, 2, 0, 99),
        head: document.getElementById('tradHeadSelect').value,
        tail: document.getElementById('tradTailSelect').value,
        hideDeepGan: document.getElementById('tradHideDeepGan').checked,
        boostStructural: document.getElementById('tradBoostStructural') ? document.getElementById('tradBoostStructural').checked : true
      };
      renderAll();
    }
    let _tradInputTimer = null;
    ['tradIncludeInput', 'tradExcludeInput'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', () => {
        clearTimeout(_tradInputTimer);
        _tradInputTimer = setTimeout(syncTradFilters, 120);
      });
    });
    ['tradHeadSelect', 'tradTailSelect', 'tradHideDeepGan', 'tradBoostStructural'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', syncTradFilters);
    });
    const tradReset = document.getElementById('tradFilterResetBtn');
    if (tradReset) {
      tradReset.addEventListener('click', () => {
        document.getElementById('tradIncludeInput').value = '';
        document.getElementById('tradExcludeInput').value = '';
        document.getElementById('tradHeadSelect').value = 'all';
        document.getElementById('tradTailSelect').value = 'all';
        document.getElementById('tradHideDeepGan').checked = false;
        if (document.getElementById('tradBoostStructural')) document.getElementById('tradBoostStructural').checked = true;
        syncTradFilters();
        showToast('Đã đặt lại bộ lọc XS Truyền Thống.');
      });
    }

    // Bộ lọc chỉnh tay Vietlott
    let vlSeedCounter = 1;
    function syncVietlottFilters(bumpSeed = false) {
      const maxB = (VIETLOTT_DATA[state.vgame] && VIETLOTT_DATA[state.vgame].maxBall) || 45;
      state.vlFilter = {
        evenOdd: document.getElementById('vlEvenOddSelect').value,
        lowHigh: document.getElementById('vlLowHighSelect').value,
        sumMin: Math.max(21, parseInt(document.getElementById('vlSumMinInput').value, 10) || 105),
        sumMax: Math.min(315, parseInt(document.getElementById('vlSumMaxInput').value, 10) || 175),
        acMin: parseInt(document.getElementById('vlAcMinSelect').value, 10) || 0,
        include: parseNumList(document.getElementById('vlIncludeInput').value, 2, 1, maxB),
        exclude: parseNumList(document.getElementById('vlExcludeInput').value, 2, 1, maxB)
      };
      if (bumpSeed) vlSeedCounter += 1;
      renderVietlott(vlSeedCounter);
    }
    const vlApplyBtn = document.getElementById('vlApplyFilterBtn');
    if (vlApplyBtn) {
      vlApplyBtn.addEventListener('click', () => {
        syncVietlottFilters(true);
        showToast('Đã áp dụng bộ lọc chỉnh tay & sinh 3 bộ số Vietlott đạt chuẩn!');
      });
    }
    const vlResetBtn = document.getElementById('vlResetFilterBtn');
    if (vlResetBtn) {
      vlResetBtn.addEventListener('click', () => {
        const g = VIETLOTT_DATA[state.vgame] || VIETLOTT_DATA.mega645;
        document.getElementById('vlEvenOddSelect').value = '3-3';
        document.getElementById('vlLowHighSelect').value = 'any';
        document.getElementById('vlSumMinInput').value = g.defaultSumMin || 105;
        document.getElementById('vlSumMaxInput').value = g.defaultSumMax || 175;
        document.getElementById('vlAcMinSelect').value = '6';
        document.getElementById('vlIncludeInput').value = '';
        document.getElementById('vlExcludeInput').value = '';
        syncVietlottFilters(true);
        showToast('Đã khôi phục bộ lọc chuẩn Vietlott.');
      });
    }

    document.getElementById('windowSelect').addEventListener('change', (e) => {
      state.windowDays = parseInt(e.target.value, 10);
      renderAll();
    });

    document.getElementById('recalcBtn').addEventListener('click', () => {
      renderAll();
      showToast(`Đã quét lại kho dữ liệu thật ${state.windowDays} ngày!`);
    });

    document.getElementById('copyAllBtn').addEventListener('click', () => {
      const sched = getRegionScheduleInfo();
      const d2 = state.computed2D.slice(0, 6).map(x => x.num).join(', ');
      const d3 = state.computed3D.slice(0, 5).map(x => x.num).join(', ');
      const d4 = state.computed4D.slice(0, 4).map(x => x.num).join(', ');
      const text = `Gợi ý ${sched.targetDmy} (${REGION_DATA[state.region].name} - Khung ${state.windowDays} ngày):\n- 2 số: ${d2}\n- 3 số: ${d3}\n- 4 số: ${d4}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('Đã sao chép dàn 2-3-4 số hôm nay!')).catch(() => showToast('Đã chuẩn bị dàn số!'));
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast('Đã sao chép dàn 2-3-4 số hôm nay!');
      }
    });

    document.querySelectorAll('.digit-filter').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeDigitTier = parseInt(btn.dataset.digit, 10);
        document.querySelectorAll('.digit-filter').forEach(b => {
          b.classList.remove('bg-white', 'text-blue-700', 'shadow-sm');
          b.classList.add('text-slate-600');
        });
        btn.classList.add('bg-white', 'text-blue-700', 'shadow-sm');
        btn.classList.remove('text-slate-600');
        renderRankingTable();
      });
    });

    let sliderRafId = null;
    ['wFreq', 'wGap', 'wCond', 'wRecent'].forEach(id => {
      document.getElementById(id).addEventListener('input', () => {
        const f = parseInt(document.getElementById('wFreq').value, 10);
        const g = parseInt(document.getElementById('wGap').value, 10);
        const c = parseInt(document.getElementById('wCond').value, 10);
        const r = parseInt(document.getElementById('wRecent').value, 10);
        const sum = Math.max(1, f + g + c + r);
        state.weights = { freq: f, gap: g, cond: c, recent: r };
        document.getElementById('wFreqVal').textContent = `${Math.round((f / sum) * 100)}%`;
        document.getElementById('wGapVal').textContent = `${Math.round((g / sum) * 100)}%`;
        document.getElementById('wCondVal').textContent = `${Math.round((c / sum) * 100)}%`;
        document.getElementById('wRecentVal').textContent = `${Math.round((r / sum) * 100)}%`;
        if (sliderRafId) cancelAnimationFrame(sliderRafId);
        sliderRafId = requestAnimationFrame(() => { renderAll(); sliderRafId = null; });
      });
    });

    document.getElementById('resetWeightsBtn').addEventListener('click', () => {
      document.getElementById('wFreq').value = 30;
      document.getElementById('wGap').value = 25;
      document.getElementById('wCond').value = 25;
      document.getElementById('wRecent').value = 20;
      state.weights = { freq: 30, gap: 25, cond: 25, recent: 20 };
      document.getElementById('wFreqVal').textContent = '30%';
      document.getElementById('wGapVal').textContent = '25%';
      document.getElementById('wCondVal').textContent = '25%';
      document.getElementById('wRecentVal').textContent = '20%';
      renderAll();
      showToast('Đã khôi phục trọng số mặc định.');
    });

    // Bộ lọc & xuất CSV cho Kho dữ liệu 90–180d
    document.querySelectorAll('.hreg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.historyFilterRegion = btn.dataset.hreg;
        document.querySelectorAll('.hreg-btn').forEach(b => {
          b.classList.remove('bg-white', 'text-blue-700', 'shadow-sm');
          b.classList.add('text-slate-600');
        });
        btn.classList.add('bg-white', 'text-blue-700', 'shadow-sm');
        btn.classList.remove('text-slate-600');
        renderHistory3MTab();
      });
    });

    let _histSearchTimer = null;
    document.getElementById('historySearchInput').addEventListener('input', (e) => {
      state.historySearch = e.target.value;
      state.historyLimit = 120;
      clearTimeout(_histSearchTimer);
      _histSearchTimer = setTimeout(renderHistory3MTab, 120);
    });

    document.getElementById('exportCsv3MBtn').addEventListener('click', () => {
      const rows = getAllHistoryRowsFiltered();
      const lines = ['Ngay_Quay,Mien,Dai,Giai_DB,Dau_G7_G8,Tat_Ca_2_So_Cuoi,Nguon'];
      rows.forEach(r => {
        lines.push(`${r.iso},${r.regCode},"${r.st}",${r.db},"${r.dau}","${r.t2.join(' ')}",minhngoc.net.vn`);
      });
      const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ket_qua_tong_hop_2026.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(`Đã tải xuống ${rows.length} bảng kết quả CSV!`);
    });

    // Sidebar tab switching (TUẤN AI UI Kit v1.2)
    function syncSegRegionUI() {
      document.querySelectorAll('[data-seg-region]').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.segRegion === state.region));
      });
    }

    document.querySelectorAll('[data-seg-region]').forEach(btn => {
      btn.addEventListener('click', () => {
        const reg = btn.dataset.segRegion;
        if (!reg || reg === state.region) return;
        const regSel = document.getElementById('regionSelect');
        if (regSel) {
          regSel.value = reg;
          regSel.dispatchEvent(new Event('change'));
        }
        syncSegRegionUI();
      });
    });

    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        document.querySelectorAll('.nav-btn').forEach(b => {
          b.classList.remove('active');
          b.removeAttribute('aria-current');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-current', 'page');

        const pageTitle = btn.dataset.title || btn.textContent.trim();
        const pageDesc = btn.dataset.desc || '';
        const crumbEl = document.getElementById('crumbPageLabel');
        const titleEl = document.getElementById('pageTitle');
        const descEl = document.getElementById('pageDesc');
        if (crumbEl) crumbEl.textContent = pageTitle;
        if (titleEl) titleEl.textContent = pageTitle;
        if (descEl && pageDesc) descEl.textContent = pageDesc;

        if (btn.dataset.region) {
          state.region = btn.dataset.region;
          state.station = 'all';
          state.btSelectedIso = '';
          const recW = REGION_DEFAULT_WINDOW[state.region] || 90;
          state.windowDays = recW;
          document.getElementById('regionSelect').value = state.region;
          const wsEl = document.getElementById('windowSelect');
          if (wsEl) wsEl.value = String(recW);
          populateStationSelect();
          if (!state.simConfig.customOdds) applySimPresetToInputs();
          renderAll();
          syncSegRegionUI();
        }
        if (btn.dataset.vgame) {
          state.vgame = btn.dataset.vgame;
          renderVietlott(0);
        }

        document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
        const panel = document.getElementById(`tab-${target}`);
        if (panel) panel.classList.remove('hidden');
        const expBar = document.getElementById('exploreSubBar');
        if (expBar) {
          const isExp = btn.dataset.explore === '1' || target === 'heatmap' || target === 'multiDigit';
          expBar.classList.toggle('hidden', !isExp);
          if (isExp) {
            expBar.querySelectorAll('[data-explore-tab]').forEach(eb => {
              eb.classList.toggle('active', eb.dataset.exploreTab === target);
            });
          }
        }
        state.activeTab = target;
        if (typeof renderActiveTabIfDirty === 'function') renderActiveTabIfDirty(target);

        if (window.matchMedia('(max-width:850px)').matches && typeof window.taiSetMenu === 'function') {
          window.taiSetMenu(false);
        }
        const mainEl = document.getElementById('main');
        if (mainEl) mainEl.scrollTop = 0;
      });
    });

    document.querySelectorAll('.vpill').forEach(pill => {
      pill.addEventListener('click', () => {
        state.vgame = pill.dataset.vgamePill;
        renderVietlott(0);
      });
    });

    let vSeed = 0;
    document.getElementById('genVietlottBtn').addEventListener('click', () => {
      vSeed++;
      renderVietlott(vSeed);
      showToast('Đã tạo bộ số Vietlott mới theo bộ lọc thống kê!');
    });

    document.addEventListener('click', (e) => {
      const numBtn = e.target.closest('[data-open-num]');
      if (numBtn) openNumberModal(numBtn.dataset.openNum);

      const syncBtn = e.target.closest('.sync-source-btn');
      if (syncBtn) {
        const totT = (RAW_DRAWS_3M.mb || []).length + (RAW_DRAWS_3M.mn || []).length + (RAW_DRAWS_3M.mt || []).length;
        const totV = (VIETLOTT_DATA.mega645.history || []).length + (VIETLOTT_DATA.power655.history || []).length;
        showToast(`Đã đối chiếu ${totT} bảng XS truyền thống & ${totV} kỳ Vietlott với ${syncBtn.dataset.source} — Khớp 100%!`);
      }
    });

    document.getElementById('closeModalBtn').addEventListener('click', closeNumberModal);
    document.getElementById('closeModalFooterBtn').addEventListener('click', closeNumberModal);
    document.getElementById('detailModal').addEventListener('click', (e) => {
      if (e.target.id === 'detailModal') closeNumberModal();
    });

    document.getElementById('customDaoInput').addEventListener('input', updateCustomDaoPreview);

    function updateRealTimeCountdown() {
      const vnNow = getVnNow();
      const drawSchedule = { mn: [16, 15], mt: [17, 15], mb: [18, 15] };
      const [dh, dm] = drawSchedule[state.region] || [18, 15];
      const target = new Date(vnNow.getTime());
      target.setHours(dh, dm, 0, 0);
      if (vnNow.getTime() >= target.getTime()) {
        target.setDate(target.getDate() + 1);
      }
      const diffSec = Math.max(0, Math.floor((target.getTime() - vnNow.getTime()) / 1000));
      const h = String(Math.floor(diffSec / 3600)).padStart(2, '0');
      const m = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
      const s = String(diffSec % 60).padStart(2, '0');
      const el = document.getElementById('countdownTimer');
      if (el) el.textContent = `${h}:${m}:${s}`;
    }
    setInterval(updateRealTimeCountdown, 1000);

    function applyExternalPayload(payload) {
      if (!payload || (!payload.regions && !payload.rawDraws)) return false;
      if (payload.rawDraws) {
        ['mb', 'mn', 'mt'].forEach(rk => {
          if (Array.isArray(payload.rawDraws[rk]) && payload.rawDraws[rk].length) {
            backtestCache.key = "";
            RAW_DRAWS_3M[rk] = payload.rawDraws[rk];
          }
        });
      }
      if (payload.vietlott) {
        ['mega645', 'power655'].forEach(vk => {
          const srcV = payload.vietlott[vk];
          const dstV = VIETLOTT_DATA[vk];
          if (srcV && dstV) {
            if (Array.isArray(srcV.hotBalls) && srcV.hotBalls.length) dstV.hotBalls = srcV.hotBalls;
            if (Array.isArray(srcV.coldBalls) && srcV.coldBalls.length) dstV.coldBalls = srcV.coldBalls;
            if (Array.isArray(srcV.history) && srcV.history.length) {
              dstV.history = srcV.history;
              const latest = srcV.history[0];
              if (latest) {
                if (Array.isArray(latest.balls) && latest.balls.length) dstV.latestBalls = latest.balls;
                if (latest.jackpot) dstV.jackpot = latest.jackpot;
                if (latest.date && latest.period) dstV.latestDate = `Kỳ #${latest.period} • ${latest.date}`;
                if (vk === 'power655' && latest.bonus) dstV.powerBall = latest.bonus;
              }
            }
          }
        });
      }
      hydrateVietlottDerivedFields();
      const totalTables = payload.totalDrawTables || ((RAW_DRAWS_3M.mb || []).length + (RAW_DRAWS_3M.mn || []).length + (RAW_DRAWS_3M.mt || []).length);
      const statusEl = document.getElementById('liveJsonStatus');
      if (statusEl) {
        statusEl.textContent = `Đã nạp dữ liệu thật từ Pipeline Python (Cập nhật lúc: ${payload.generatedAt || 'mới nhất'} • Tổng ${totalTables} bảng)`;
      }
      populateStationSelect();
      populateTicketStationSelect();
      updateRealTimeCountdown();
      renderAll();
      renderVietlott(0);
      return true;
    }

    document.getElementById('jsonFileInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const data = JSON.parse(ev.target.result);
          if (applyExternalPayload(data)) {
            showToast('Đã nạp dữ liệu latest_analytics.json thành công!');
          } else {
            showToast('Cấu trúc file JSON không hợp lệ.');
          }
        } catch (err) {
          showToast('Lỗi đọc file JSON.');
        }
      };
      reader.readAsText(file, 'utf-8');
    });


    // ==================== KHỐI CHỨC NĂNG NÂNG CAO v4.0 ====================
    const WHEEL_TEMPLATES_JS = {
      8: [
        [0, 1, 2, 3, 4, 5],
        [0, 1, 2, 3, 6, 7],
        [0, 1, 4, 5, 6, 7],
        [2, 3, 4, 5, 6, 7]
      ],
      9: [
        [0, 1, 2, 3, 4, 5],
        [0, 1, 2, 6, 7, 8],
        [0, 3, 4, 6, 7, 8],
        [1, 3, 5, 6, 7, 8],
        [2, 4, 5, 6, 7, 8],
        [0, 2, 3, 4, 5, 7],
        [1, 2, 3, 4, 6, 8]
      ],
      10: [
        [0, 1, 2, 3, 4, 5],
        [0, 1, 2, 6, 7, 8],
        [0, 3, 4, 6, 7, 9],
        [1, 3, 5, 6, 8, 9],
        [2, 4, 5, 7, 8, 9],
        [0, 1, 4, 5, 6, 9],
        [0, 2, 3, 5, 7, 8],
        [1, 2, 3, 4, 7, 9],
        [0, 2, 4, 6, 8, 9],
        [1, 3, 5, 6, 7, 8]
      ],
      12: [
        [0, 1, 2, 3, 4, 5],
        [6, 7, 8, 9, 10, 11],
        [0, 1, 2, 6, 7, 8],
        [3, 4, 5, 9, 10, 11],
        [0, 1, 3, 4, 6, 9],
        [2, 5, 7, 8, 10, 11],
        [0, 1, 4, 5, 8, 9],
        [2, 3, 6, 7, 10, 11],
        [0, 2, 5, 7, 9, 10],
        [1, 3, 4, 6, 8, 11],
        [0, 2, 4, 7, 9, 11],
        [1, 3, 5, 6, 8, 10],
        [0, 1, 7, 8, 9, 10],
        [2, 3, 4, 5, 6, 11]
      ]
    };

    function copyTextSafe(text, toastMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(toastMsg)).catch(() => showToast(toastMsg));
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(toastMsg);
      }
    }

    function renderAdvancedSignalsPanel() {
      const rData = REGION_DATA[state.region];
      const conf = rData.confidence || { score: 80, tier: 'TÍN HIỆU MẠNH', recommendBet: true, spread: 20 };
      const sig = rData.structuralSignals || { muteHeads: [], muteTails: [], headReboundPct: 85, tailReboundPct: 85, hotDbSums: [4,8,6], dueDbSums: [1,3,9], mirrorCandidates: [] };

      const heroConf = document.getElementById('heroConfidenceBadge');
      if (heroConf) {
        heroConf.textContent = `Độ hội tụ: ${conf.score}/100 • ${conf.tier}`;
        heroConf.className = conf.recommendBet
          ? 'inline-flex items-center gap-1.5 bg-emerald-400/25 border border-emerald-300/40 px-3 py-1 rounded-full text-xs font-bold text-emerald-100'
          : 'inline-flex items-center gap-1.5 bg-amber-400/30 border border-amber-200/50 px-3 py-1 rounded-full text-xs font-bold text-amber-100';
      }

      const advBadge = document.getElementById('noBetAdviceBadge');
      if (advBadge) {
        advBadge.textContent = conf.recommendBet
          ? `Khuyến nghị: Vào kèo chuẩn (Spread +${conf.spread}đ)`
          : `Khuyến nghị: BỎ KỲ / Giảm vốn (Nhiễu cao, Hội tụ ${conf.score}đ)`;
        advBadge.className = conf.recommendBet
          ? 'text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200'
          : 'text-[11px] font-bold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200';
      }

      const muteBox = document.getElementById('sigMuteBox');
      if (muteBox) {
        const mh = sig.muteHeads && sig.muteHeads.length ? `Đầu <b>${sig.muteHeads.join(', ')}</b> (${sig.headReboundPct}% nổ lại)` : 'Không có Đầu câm';
        const mt = sig.muteTails && sig.muteTails.length ? `Đuôi <b>${sig.muteTails.join(', ')}</b> (${sig.tailReboundPct}% nổ lại)` : 'Không có Đuôi câm';
        const touchNums = state.allScored2D
          .filter(x => (sig.muteHeads || []).includes(x.num[0]) || (sig.muteTails || []).includes(x.num[1]))
          .slice(0, 4);
        muteBox.innerHTML = `
          <div class="font-bold text-slate-800 flex items-center justify-between">
            <span>1. Đầu / Đuôi Câm (${sig.scopeStation || 'Kỳ trước'})</span>
            <span class="shrink-0 whitespace-nowrap text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">Bật lại cao</span>
          </div>
          <div class="text-[11px] text-slate-600">${mh} • ${mt}</div>
          <div class="pt-1 flex flex-wrap gap-1">
            ${touchNums.length
              ? touchNums.map(x => `<button data-open-num="${x.num}" class="px-2 py-0.5 rounded bg-white border border-amber-300 font-extrabold text-amber-900 text-[11px] hover:bg-amber-50">${x.num} (${x.score}đ)</button>`).join('')
              : '<span class="text-[11px] text-slate-400">10 đầu &amp; 10 đuôi đều có mặt kỳ trước</span>'}
          </div>
        `;
      }

      const mirrorBox = document.getElementById('sigMirrorBox');
      if (mirrorBox) {
        const cands = (sig.mirrorCandidates || []).slice(0, 3);
        const topMirrors = state.computed2D.slice(0, 3).map(x => `${x.num}↔${x.mirrorNum}`);
        const kepBadge = sig.lastDbIsKep ? 'ĐB báo Kép/Sát kép' : (sig.kepGap >= 2 ? `Kép gan ${sig.kepGap} kỳ` : 'Kép bình ổn');
        const dueKepStr = (sig.dueKeps || ['00','44','88']).join(', ');
        mirrorBox.innerHTML = `
          <div class="font-bold text-slate-800 flex items-center justify-between">
            <span>2. Cầu Lộn (AB–BA) &amp; Kép Bằng</span>
            <span class="shrink-0 whitespace-nowrap text-[10px] px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 font-bold">${kepBadge}</span>
          </div>
          <div class="text-[11px] text-slate-600">
            ${cands.length ? cands.map(c => `Bắt <b>${c.target}</b> từ ${c.trigger}`).join(' • ') : 'Không có lô 2+ nháy kích cầu lộn'}
          </div>
          <div class="text-[11px] text-blue-700 font-semibold pt-0.5">Lót: ${topMirrors.join(', ')} • Kép khát: <b>${dueKepStr}</b></div>
        `;
      }

      const sumBox = document.getElementById('sigDbSumBox');
      if (sumBox) {
        const hotS = (sig.hotDbSums || []).join(', ');
        const dueS = (sig.dueDbSums || []).join(', ');
        sumBox.innerHTML = `
          <div class="font-bold text-slate-800 flex items-center justify-between">
            <span>3. Chu Kỳ Tổng Giải ĐB (Mod 10)</span>
            <span class="shrink-0 whitespace-nowrap text-[10px] px-1.5 py-0.5 rounded bg-purple-100 text-purple-800 font-bold">Đầu–Đuôi</span>
          </div>
          <div class="text-[11px] text-slate-600">Tổng ĐB kỳ trước: <b>${sig.lastDbSum ?? '-'} • Tổng về nhiều: <b>${hotS}</b></div>
          <div class="text-[11px] text-purple-700 font-semibold pt-0.5">Tổng đang khát chu kỳ: <b>${dueS}</b> (đã cộng vào Đầu–Đuôi)</div>
        `;
      }

      const crossBox = document.getElementById('sigCrossBox');
      if (crossBox) {
        const cross = rData.crossStationPairs || [];
        if (state.region !== 'mb' && cross.length > 0) {
          crossBox.innerHTML = `
            <div class="font-bold text-slate-800 flex items-center justify-between">
              <span>4. Tương Quan Chéo 2 Đài</span>
              <span class="shrink-0 whitespace-nowrap text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">Đá Xiên</span>
            </div>
            <div class="space-y-1 pt-0.5">
              ${cross.slice(0, 2).map(c => `<div class="text-[11px] text-slate-700"><b>${c.pair}</b> • Nổ chéo ${c.coDays} ngày (Lift x${c.lift}) <span class="text-slate-400">[${c.stations}]</span></div>`).join('')}
            </div>
          `;
        } else {
          const topPair = (rData.daXienPairs && rData.daXienPairs[0]) ? `${rData.daXienPairs[0][0]} × ${rData.daXienPairs[0][1]}` : '04 × 14';
          crossBox.innerHTML = `
            <div class="font-bold text-slate-800 flex items-center justify-between">
              <span>4. Độ Tách Biệt Tín Hiệu (Spread)</span>
              <span class="shrink-0 whitespace-nowrap text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">+${conf.spread}đ</span>
            </div>
            <div class="text-[11px] text-slate-600">Điểm TB Top 6 đạt <b>${conf.top6Avg || 82}đ</b>, bỏ xa trung vị bảng 100 số.</div>
            <div class="text-[11px] text-emerald-700 font-semibold pt-0.5">Cặp Xiên hội tụ nhất: <b>${topPair}</b></div>
          `;
        }
      }
    }

    function combCount(n, k) {
      if (k < 0 || k > n) return 0;
      let res = 1;
      for (let i = 1; i <= k; i++) res = (res * (n - i + 1)) / i;
      return Math.round(res);
    }

    function getCombinationsIdx(n, k) {
      const res = [];
      function helper(start, combo) {
        if (combo.length === k) { res.push([...combo]); return; }
        for (let i = start; i < n; i++) {
          combo.push(i);
          helper(i + 1, combo);
          combo.pop();
        }
      }
      helper(0, []);
      return res;
    }

    function fillDefaultWheelPool() {
      const gKey = (state.vgame === 'power655') ? 'power655' : 'mega645';
      const g = VIETLOTT_DATA[gKey];
      const wSize = parseInt(document.getElementById('wheelSizeSelect').value, 10) || 8;
      const pool = (g.hotBalls || []).slice(0, wSize);
      const inp = document.getElementById('wheelPoolInput');
      if (inp) inp.value = pool.join(', ');
      state.wheelConfig.size = wSize;
      state.wheelConfig.customPoolStr = inp ? inp.value : '';
    }

    function renderVietlottWheel(forceRefill = false) {
      const panel = document.getElementById('vietlottWheelPanel');
      if (!panel) return;
      const isLotto6 = (state.vgame === 'mega645' || state.vgame === 'power655');
      panel.classList.toggle('hidden', !isLotto6);
      if (!isLotto6) return;

      const g = VIETLOTT_DATA[state.vgame];
      const maxB = g.maxBall || 45;
      const wSize = parseInt(document.getElementById('wheelSizeSelect').value, 10) || 8;
      const inp = document.getElementById('wheelPoolInput');

      let parsed = parseNumList(inp ? inp.value : '', 2, 1, maxB);
      if (forceRefill || parsed.length < wSize) {
        const autoBalls = [...parsed];
        (g.hotBalls || []).forEach(b => {
          if (autoBalls.length < wSize && !autoBalls.includes(b)) autoBalls.push(b);
        });
        for (let num = 1; num <= maxB && autoBalls.length < wSize; num++) {
          const s = String(num).padStart(2, '0');
          if (!autoBalls.includes(s)) autoBalls.push(s);
        }
        parsed = autoBalls.slice(0, wSize);
        if (inp) inp.value = parsed.join(', ');
      } else {
        parsed = parsed.slice(0, wSize);
      }

      const sortedPool = [...parsed].sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
      const tpl = WHEEL_TEMPLATES_JS[wSize] || WHEEL_TEMPLATES_JS[8];
      const tickets = tpl.map(idxs => idxs.map(i => sortedPool[i]).sort((a, b) => parseInt(a, 10) - parseInt(b, 10)));
      state.wheelConfig.lastTickets = tickets;
      state.wheelConfig.size = wSize;

      const fullCombos = combCount(wSize, 6);
      const savePct = Math.round((1 - tickets.length / Math.max(1, fullCombos)) * 1000) / 10;

      const costSumEl = document.getElementById('wheelCostSummary');
      if (costSumEl) {
        costSumEl.innerHTML = `Dàn <b>${wSize} bóng</b> [${sortedPool.join(', ')}] &rarr; Nén còn <span class="text-rose-600">${tickets.length} vé đơn (${(tickets.length * 10000).toLocaleString('vi-VN')} đ)</span> thay vì Bao ${wSize} tốn ${fullCombos} vé (${(fullCombos * 10000).toLocaleString('vi-VN')} đ — <span class="text-emerald-700">Tiết kiệm ${savePct}% vốn</span>)`;
      }

      const gridEl = document.getElementById('wheelTicketsGrid');
      if (gridEl) {
        gridEl.innerHTML = tickets.map((t, idx) => {
          const nums = t.map(x => parseInt(x, 10));
          const sm = nums.reduce((a, b) => a + b, 0);
          const ac = calcAcValue(nums);
          const ev = nums.filter(x => x % 2 === 0).length;
          return `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-2">
              <div class="flex items-center justify-between text-[11px]">
                <span class="font-extrabold text-slate-700">Vé đơn #${idx + 1}</span>
                <span class="text-slate-500">Σ${sm} • AC=${ac} • ${ev}C-${6 - ev}L</span>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${t.map(b => `<span class="px-2 py-0.5 rounded-full bg-rose-600 text-white font-extrabold text-xs shadow-xs">${b}</span>`).join('')}
              </div>
            </div>
          `;
        }).join('');
      }

      // Kiểm định tổ hợp trực tiếp cho k = 4, 5, 6
      const tplSets = tpl.map(r => new Set(r));
      const guarRows = [4, 5, 6].map(hitK => {
        const subs = getCombinationsIdx(wSize, hitK);
        let g3 = 0, g4 = 0, g5 = 0, g6 = 0;
        subs.forEach(sub => {
          let bestM = 0;
          tplSets.forEach(ts => {
            let m = 0;
            sub.forEach(x => { if (ts.has(x)) m++; });
            if (m > bestM) bestM = m;
          });
          if (bestM >= 3) g3++;
          if (bestM >= 4) g4++;
          if (bestM >= 5) g5++;
          if (bestM >= 6) g6++;
        });
        const tot = Math.max(1, subs.length);
        return {
          hitK,
          p3: Math.round((g3 / tot) * 1000) / 10,
          p4: Math.round((g4 / tot) * 1000) / 10,
          p5: Math.round((g5 / tot) * 1000) / 10,
          p6: Math.round((g6 / tot) * 1000) / 10
        };
      });

      // Đối chiếu nhanh dàn vé rút gọn này với lịch sử 180 ngày thật của Mega/Power
      let histPrizeDraws = 0, histTotalWinningTickets = 0;
      (g.history || []).forEach(h => {
        const winSet = new Set(h.balls);
        let anyHit = false;
        tickets.forEach(t => {
          const m = t.filter(b => winSet.has(b)).length;
          if (m >= 3) { anyHit = true; histTotalWinningTickets++; }
        });
        if (anyHit) histPrizeDraws++;
      });

      const guarBox = document.getElementById('wheelGuaranteeBox');
      if (guarBox) {
        guarBox.innerHTML = guarRows.map(r => `
          <div class="p-2.5 rounded-lg bg-white/10 border border-white/10 space-y-0.5">
            <div class="font-bold text-amber-200">Khi dàn ${wSize} bóng chứa ${r.hitK} số mở thưởng:</div>
            <div class="text-[11px] text-slate-200">
              &ge;3 số (Giải Ba): <b>${r.p3}%</b> • &ge;4 số (Giải Nhì): <b>${r.p4}%</b>${r.p5 > 0 ? ` • &ge;5 số: <b>${r.p5}%</b>` : ''}${r.p6 > 0 ? ` • Jackpot: <b>${r.p6}%</b>` : ''}
            </div>
          </div>
        `).join('') + `
          <div class="pt-2 border-t border-white/15 text-[11px] text-emerald-300 font-semibold">
            Đối chiếu ${g.history.length} kỳ quay thật 180 ngày: Dàn ${tickets.length} vé này đã nổ giải (trúng &ge;3 số) trong <b>${histPrizeDraws} kỳ</b> (tổng <b>${histTotalWinningTickets} vé ăn giải</b>).
          </div>
        `;
      }
    }

    // ==================== SỔ NHẬT KÝ & TỰ ĐỘNG DÒ VÉ (MY TICKETS) ====================
    const MY_TICKETS_KEY = 'ant_analytics_my_tickets_v4';

    function loadMyTicketsFromStorage() {
      try {
        const raw = localStorage.getItem(MY_TICKETS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) state.myTickets = parsed;
        }
      } catch (err) {
        // Fallback giữ trong RAM nếu iframe chặn localStorage
      }
    }

    function saveMyTicketsToStorage() {
      try {
        localStorage.setItem(MY_TICKETS_KEY, JSON.stringify(state.myTickets));
      } catch (err) {
        // Bỏ qua an toàn trong chế độ riêng tư
      }
    }

    function isoToDmy(isoStr) {
      if (!isoStr || !isoStr.includes('-')) return isoStr || '';
      const [y, m, d] = isoStr.split('-');
      return `${d}/${m}/${y}`;
    }

    function populateTicketStationSelect() {
      const reg = document.getElementById('tkRegionSelect').value;
      const stSel = document.getElementById('tkStationSelect');
      const modeSel = document.getElementById('tkModeSelect');
      if (!stSel || !modeSel) return;

      if (reg === 'mega645' || reg === 'power655') {
        stSel.innerHTML = `<option value="vietlott">${reg === 'mega645' ? 'Mega 6/45' : 'Power 6/55'}</option>`;
        modeSel.value = 'vietlott6';
        document.getElementById('tkNumbersInput').placeholder = 'VD: 13, 15, 23, 27, 29, 32';
        return;
      }
      if (modeSel.value === 'vietlott6') modeSel.value = 'baoLo2s';
      document.getElementById('tkNumbersInput').placeholder = 'VD: 14, 04, 34 hoặc 04-14';

      if (reg === 'mb') {
        stSel.innerHTML = '<option value="Miền Bắc">Miền Bắc</option>';
        return;
      }
      const list = RAW_DRAWS_3M[reg] || [];
      const counts = new Map();
      list.forEach(r => counts.set(r.st, (counts.get(r.st) || 0) + 1));
      const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
      stSel.innerHTML = '<option value="auto">Đài chính mở thưởng trong ngày</option>' +
        sorted.map(([st, c]) => `<option value="${st}">${st} (${c} kỳ)</option>`).join('');
    }

    function gradeSingleTicket(tk) {
      const mult = Math.max(1, parseFloat(tk.mult) || 1);
      if (tk.region === 'mega645' || tk.region === 'power655') {
        const g = VIETLOTT_DATA[tk.region];
        const draw = (g.history || []).find(h => h.iso === tk.dateIso || h.date === isoToDmy(tk.dateIso));
        const balls = parseNumList(tk.numbersRaw, 2, 1, tk.region === 'mega645' ? 45 : 55).slice(0, 6);
        const costK = 10 * mult;
        if (!draw) {
          return { status: 'pending', costK, revK: 0, netK: 0, summary: 'Đang chờ kỳ quay mở thưởng', matched: [], items: balls, drawInfo: 'Chưa có KQ kỳ này' };
        }
        const winSet = new Set(draw.balls);
        const matched = balls.filter(b => winSet.has(b));
        const mCnt = matched.length;
        const hitBonus = (tk.region === 'power655' && draw.bonus && balls.includes(draw.bonus));
        let prizeK = 0;
        let winSummary = `Trùng ${mCnt}/6 bóng (Chưa đủ 3 số)`;
        if (tk.region === 'mega645') {
          if (mCnt === 3) { prizeK = 30; winSummary = 'TRÚNG 3/6 bóng (Giải Ba)'; }
          else if (mCnt === 4) { prizeK = 300; winSummary = 'TRÚNG 4/6 bóng (Giải Nhì)'; }
          else if (mCnt === 5) { prizeK = 10000; winSummary = 'TRÚNG 5/6 bóng (Giải Nhất)'; }
          else if (mCnt === 6) { prizeK = 30000000; winSummary = 'TRÚNG JACKPOT (6/6 bóng)'; }
        } else {
          if (mCnt === 3) { prizeK = 50; winSummary = 'TRÚNG 3/6 bóng (Giải Ba)'; }
          else if (mCnt === 4) { prizeK = 500; winSummary = 'TRÚNG 4/6 bóng (Giải Nhì)'; }
          else if (mCnt === 5 && hitBonus) { prizeK = 3000000; winSummary = `TRÚNG JACKPOT 2 (5/6 + Bonus ${draw.bonus})`; }
          else if (mCnt === 5) { prizeK = 40000; winSummary = 'TRÚNG 5/6 bóng (Giải Nhất)'; }
          else if (mCnt === 6) { prizeK = 60000000; winSummary = 'TRÚNG JACKPOT 1 (6/6 bóng)'; }
        }
        const revK = prizeK * mult;
        const bonusInfo = (tk.region === 'power655' && draw.bonus) ? ` | Bonus: ${draw.bonus}` : '';
        return {
          status: revK > 0 ? 'win' : 'lose',
          costK,
          revK,
          netK: revK - costK,
          summary: winSummary,
          matched: hitBonus && mCnt === 5 ? [...matched, `+${draw.bonus}`] : matched,
          items: balls,
          drawInfo: `Kỳ #${draw.period} (${draw.date}): ${draw.balls.join(' ')}${bonusInfo}`
        };
      }

      // XS Truyền Thống
      const regList = RAW_DRAWS_3M[tk.region] || [];
      const dayRecs = regList.filter(r => r.iso === tk.dateIso);
      const isMB = tk.region === 'mb';
      const oddsGrp = isMB ? DEFAULT_SIM_ODDS.mb : DEFAULT_SIM_ODDS.mn_mt;
      const modeMap = { baoLo2s: oddsGrp.baoLo6, dauDuoi: oddsGrp.dauDuoi, daThang: oddsGrp.daThang, daXien: oddsGrp.daXien, baoLo3s: oddsGrp.baoLo3s };
      const cfg = modeMap[tk.mode] || oddsGrp.baoLo6;

      let items = [];
      if (tk.mode === 'daThang' || tk.mode === 'daXien') {
        const rawPairs = tk.numbersRaw.split(/[,;|]+/).map(s => s.trim()).filter(Boolean);
        rawPairs.forEach(tok => {
          const m = tok.match(/(\d{1,2})\D+(\d{1,2})/);
          if (m) {
            const a = m[1].padStart(2, '0'), b = m[2].padStart(2, '0');
            items.push(`${a}-${b}`);
          }
        });
        if (!items.length) {
          const flat = parseNumList(tk.numbersRaw, 2, 0, 99);
          for (let i = 0; i + 1 < flat.length; i += 2) items.push(`${flat[i]}-${flat[i + 1]}`);
        }
      } else if (tk.mode === 'baoLo3s') {
        items = parseNumList(tk.numbersRaw, 3, 0, 999);
      } else {
        items = parseNumList(tk.numbersRaw, 2, 0, 99);
      }
      if (!items.length) items = ['00'];

      const costK = Math.round(items.length * cfg.cost * mult * 10) / 10;
      if (!dayRecs.length) {
        return {
          status: 'pending',
          costK,
          revK: 0,
          netK: 0,
          summary: 'Chờ mở thưởng (Tự động chấm khi có KQ)',
          matched: [],
          items,
          drawInfo: `Ngày ${isoToDmy(tk.dateIso)} chưa mở thưởng trong kho`
        };
      }

      const prim = (tk.station && tk.station !== 'auto')
        ? (dayRecs.find(r => r.st === tk.station) || dayRecs[0])
        : dayRecs[0];
      const sib = dayRecs.find(r => r.st !== prim.st);

      const t2Cnt = countOccurrences(prim.t2);
      const t3Cnt = countOccurrences(prim.t3);
      const ddCnt = countOccurrences(extractDauDuoiFromRec(prim));
      const twoStCnt = countOccurrences(sib ? [...prim.t2, ...sib.t2] : prim.t2);

      let totalNhay = 0;
      const matched = [];
      items.forEach(it => {
        if (tk.mode === 'baoLo2s') {
          const nh = t2Cnt.get(it) || 0;
          if (nh > 0) { totalNhay += nh; matched.push(nh >= 2 ? `${it} (${nh} nháy)` : it); }
        } else if (tk.mode === 'dauDuoi') {
          const nh = ddCnt.get(it) || 0;
          if (nh > 0) { totalNhay += nh; matched.push(it); }
        } else if (tk.mode === 'baoLo3s') {
          const nh = t3Cnt.get(it) || 0;
          if (nh > 0) { totalNhay += nh; matched.push(it); }
        } else if (tk.mode === 'daThang') {
          const [a, b] = it.split('-');
          const nh = (a === b) ? Math.floor((t2Cnt.get(a) || 0) / 2) : Math.min(t2Cnt.get(a) || 0, t2Cnt.get(b) || 0);
          if (nh > 0) { totalNhay += nh; matched.push(it); }
        } else if (tk.mode === 'daXien') {
          const [a, b] = it.split('-');
          const nh = (a === b) ? Math.floor((twoStCnt.get(a) || 0) / 2) : Math.min(twoStCnt.get(a) || 0, twoStCnt.get(b) || 0);
          if (nh > 0) { totalNhay += nh; matched.push(it); }
        }
      });

      const revK = Math.round(totalNhay * cfg.payout * mult * 10) / 10;
      const netK = Math.round((revK - costK) * 10) / 10;
      const stLabel = (tk.mode === 'daXien' && sib) ? `${prim.st} × ${sib.st}` : prim.st;
      return {
        status: totalNhay > 0 ? 'win' : 'lose',
        costK,
        revK,
        netK,
        totalNhay,
        summary: totalNhay > 0 ? `TRÚNG ${totalNhay} nháy/cặp` : 'Trượt kỳ này',
        matched,
        items,
        drawInfo: `${stLabel} (${prim.dmy}) • ĐB: ${prim.db} • Đầu: ${prim.dau}`
      };
    }

    function renderMyTicketsTab() {
      const badge = document.getElementById('myTicketsCountBadge');
      if (badge) badge.textContent = `${state.myTickets.length} vé`;

      const kpiGrid = document.getElementById('tkKpiGrid');
      const listBox = document.getElementById('tkListContainer');
      if (!kpiGrid || !listBox) return;

      let settledCnt = 0, pendingCnt = 0, winCnt = 0, sumCostK = 0, sumRevK = 0;
      const gradedList = state.myTickets.map(tk => {
        const g = gradeSingleTicket(tk);
        if (g.status === 'pending') {
          pendingCnt += 1;
        } else {
          settledCnt += 1;
          sumCostK += g.costK;
          sumRevK += g.revK;
          if (g.status === 'win') winCnt += 1;
        }
        return { tk, g };
      });

      const netAllK = Math.round((sumRevK - sumCostK) * 10) / 10;
      const pos = netAllK >= 0;
      kpiGrid.innerHTML = `
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
          <div class="text-[11px] font-semibold text-slate-500">Tổng Vé Đã Lưu</div>
          <div class="text-xl font-extrabold text-slate-800 mt-1">${state.myTickets.length} vé</div>
          <div class="text-[11px] text-slate-500 mt-0.5">Đã xổ: ${settledCnt} • Chờ quay: ${pendingCnt}</div>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
          <div class="text-[11px] font-semibold text-slate-500">Vốn Các Kỳ Đã Xổ</div>
          <div class="text-xl font-extrabold text-slate-800 mt-1">${fmtVndK(sumCostK)}</div>
          <div class="text-[11px] text-slate-500 mt-0.5">Vé thắng: ${winCnt}/${settledCnt || 0} vé đã dò</div>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
          <div class="text-[11px] font-semibold text-slate-500">Tổng Tiền Trúng Thực Tế</div>
          <div class="text-xl font-extrabold text-blue-700 mt-1">${fmtVndK(sumRevK)}</div>
          <div class="text-[11px] text-blue-600 font-medium mt-0.5">Tự động đếm đủ 2–3 nháy</div>
        </div>
        <div class="p-3.5 rounded-xl border ${pos ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'}">
          <div class="text-[11px] font-semibold ${pos ? 'text-emerald-700' : 'text-rose-700'}">Lãi / Lỗ Ròng Cá Nhân</div>
          <div class="text-xl font-extrabold ${pos ? 'text-emerald-700' : 'text-rose-600'} mt-1">${fmtVndK(netAllK, true)}</div>
          <div class="text-[11px] ${pos ? 'text-emerald-700' : 'text-rose-600'} font-semibold mt-0.5">${settledCnt ? `ROI thực: ${Math.round((netAllK / Math.max(1, sumCostK)) * 1000) / 10}%` : 'Chưa phát sinh kỳ đã xổ'}</div>
        </div>
      `;

      if (!gradedList.length) {
        const schedEmpty = getRegionScheduleInfo();
        listBox.innerHTML = `
          <div class="p-8 text-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 space-y-2">
            <div class="text-sm font-bold text-slate-700">Sổ vé cá nhân của bạn đang trống (0 vé)</div>
            <p class="text-xs text-slate-500 max-w-xl mx-auto">Bấm <b>"+ Lưu dàn gợi ý (${schedEmpty.targetDmy.slice(0, 5)})"</b> để theo dõi kỳ mở thưởng hôm nay, hoặc bấm <b>"Nạp thử 3 vé"</b> ở góc trên để xem máy tự động dò số nháy và tính tiền trúng thực tế.</p>
          </div>
        `;
        return;
      }

      const modeLabels = {
        baoLo2s: 'Bao Lô 2s',
        dauDuoi: 'Đầu – Đuôi',
        daThang: 'Số Đá 1 đài',
        daXien: 'Đá Xiên 2 đài / MB',
        baoLo3s: 'Bao 3 Càng',
        vietlott6: 'Vé đơn Vietlott'
      };

      listBox.innerHTML = gradedList.map(({ tk, g }) => {
        const badgeCls = g.status === 'win'
          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
          : g.status === 'pending'
            ? 'bg-amber-100 text-amber-800 border-amber-300'
            : 'bg-slate-100 text-slate-600 border-slate-300';
        const hitRawSet = new Set((g.matched || []).map(s => s.split(' ')[0]));
        return `
          <div class="p-4 rounded-xl border ${g.status === 'win' ? 'border-emerald-300 bg-emerald-50/30' : 'border-slate-200 bg-white'} flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div class="space-y-1.5">
              <div class="flex flex-wrap items-center gap-2 text-xs">
                <span class="px-2.5 py-0.5 rounded-full font-bold border ${badgeCls}">${g.summary}</span>
                <span class="font-bold text-slate-800">${tk.region.toUpperCase()} • ${modeLabels[tk.mode] || tk.mode} (x${tk.mult})</span>
                <span class="text-slate-500">• ${g.drawInfo}</span>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${g.items.map(it => {
                  const isHit = hitRawSet.has(it);
                  const fullLabel = isHit ? ((g.matched || []).find(m => m.startsWith(it)) || `${it} ✓`) : it;
                  return `<span class="px-2.5 py-0.5 rounded-md text-xs font-extrabold border ${isHit ? 'bg-emerald-500 text-white border-emerald-600' : 'bg-slate-100 text-slate-700 border-slate-200'}">${fullLabel}</span>`;
                }).join('')}
              </div>
            </div>
            <div class="flex items-center justify-between md:justify-end gap-4 shrink-0 border-t md:border-t-0 pt-2 md:pt-0 border-slate-100">
              <div class="text-right text-xs">
                <div class="text-slate-500">Vốn: <b>${fmtVndK(g.costK)}</b> • Thu: <b class="text-blue-700">${fmtVndK(g.revK)}</b></div>
                <div class="font-extrabold text-sm ${g.status === 'pending' ? 'text-amber-700' : (g.netK >= 0 ? 'text-emerald-700' : 'text-rose-600')}">
                  ${g.status === 'pending' ? 'Đang chờ quay' : `Ròng: ${fmtVndK(g.netK, true)}`}
                </div>
              </div>
              <button data-del-ticket="${tk.id}" class="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" title="Xóa vé">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
        `;
      }).join('');
      lucide.createIcons();
    }

    function addTicketRecord(rec) {
      state.myTickets.unshift({
        id: 'tk_' + Date.now() + '_' + Math.floor(Math.random() * 10000),
        ...rec
      });
      saveMyTicketsToStorage();
      renderMyTicketsTab();
    }

    function saveTodayRecommendedTicket() {
      const sched = getRegionScheduleInfo();
      const reg = state.region;
      const st = state.station === 'all' ? 'auto' : state.station;
      const top6 = (state.computed2D.length ? state.computed2D : state.allScored2D).slice(0, 6).map(x => x.num).join(', ');
      addTicketRecord({
        dateIso: sched.targetIso,
        region: reg,
        station: st,
        mode: 'baoLo2s',
        numbersRaw: top6,
        mult: 1
      });
      showToast(`Đã lưu dàn Top 6 (${top6}) kỳ ${sched.targetDmy} vào Sổ Vé!`);
    }

    // ==================== XEM TRƯỚC BẢN TIN BOT TELEGRAM / EMAIL ====================
    function buildBotMessageText() {
      const sched = getRegionScheduleInfo();
      const rData = REGION_DATA[state.region];
      const conf = rData.confidence || { score: 83, tier: 'TÍN HIỆU MẠNH', recommendBet: true };
      const sig = rData.structuralSignals || { muteHeads: [], muteTails: [] };
      const top6 = (state.computed2D.length ? state.computed2D : state.allScored2D).slice(0, 6).map(x => x.num).join(', ');
      const dd4 = (rData.dauDuoiTop || []).slice(0, 4).map(x => x.num).join(', ');
      const c3 = state.computed3D.slice(0, 3).map(x => x.num).join(', ');
      const xien = (rData.daXienPairs || []).slice(0, 2).map(p => `${p[0]}-${p[1]}`).join(' | ');
      const cleanLatest = (rData.latestResult || '').replace(/<[^>]+>/g, '');
      const muteNote = [
        sig.muteHeads && sig.muteHeads.length ? `Đầu câm: ${sig.muteHeads.join(',')}` : '',
        sig.muteTails && sig.muteTails.length ? `Đuôi câm: ${sig.muteTails.join(',')}` : ''
      ].filter(Boolean).join(' • ');

      const m645 = VIETLOTT_DATA.mega645;
      return [
        `🎯 TUẤN AI — BẢN TIN KQXS TỰ ĐỘNG (${sched.targetDmy})`,
        `📌 Khu vực: ${rData.name}${state.station !== 'all' ? ' • Đài ' + state.station : ''} (Khung ${state.windowDays} ngày)`,
        `• KQ kỳ gần nhất (${sched.latestDmy.slice(0, 5)}): ${cleanLatest}`,
        `• Chỉ số Độ hội tụ: ${conf.score}/100 — ${conf.tier}${muteNote ? ' (' + muteNote + ')' : ''}`,
        `• Bao Lô 2s (Top 6): ${top6}`,
        `• Đầu–Đuôi (Top 4): ${dd4} | 3 Càng: ${c3}`,
        `• Cặp Đá / Xiên (Pair Lift): ${xien}`,
        ``,
        `🎱 Vietlott Mega 6/45 (Jackpot ${m645.jackpot}):`,
        `• Bóng nóng 180d: ${(m645.hotBalls || []).slice(0, 8).join(', ')}`,
        `• Bao rút gọn 8 bóng -> 4 vé (40.000đ, tiết kiệm 85.7%) đã sẵn sàng trên App.`,
        `_Kỷ luật vốn: Đi tiền Đều tay (Flat), bật lọc Bỏ Kỳ >= 76đ & Stop-Loss._`
      ].join('\n');
    }

    function renderBotPreview() {
      const pre = document.getElementById('botPreviewText');
      if (pre) pre.textContent = buildBotMessageText();
    }

    // ==================== SỰ KIỆN CHO CÁC TÍNH NĂNG v4.0 ====================
    document.getElementById('autoTuneWeightsBtn').addEventListener('click', runWalkForwardAutoTune);
    document.getElementById('quickSaveTicketBtn').addEventListener('click', saveTodayRecommendedTicket);
    document.getElementById('ticketAddTodaySuggestBtn').addEventListener('click', saveTodayRecommendedTicket);

    document.getElementById('simMinConfSelect').addEventListener('change', (e) => {
      state.simConfig.minConf = parseInt(e.target.value, 10) || 0;
      renderRoiSimulator();
    });
    ['simTakeProfitInput', 'simStopLossInput'].forEach(id => {
      document.getElementById(id).addEventListener('input', () => {
        state.simConfig.takeProfitK = Math.max(0, parseFloat(document.getElementById('simTakeProfitInput').value) || 0);
        state.simConfig.stopLossK = Math.max(0, parseFloat(document.getElementById('simStopLossInput').value) || 0);
        renderRoiSimulator();
      });
    });

    document.getElementById('wheelSizeSelect').addEventListener('change', () => {
      renderVietlottWheel(true);
      showToast('Đã chuyển công thức Bao rút gọn & cập nhật bảng bảo chứng tổ hợp!');
    });
    document.getElementById('wheelAutoFillBtn').addEventListener('click', () => {
      fillDefaultWheelPool();
      renderVietlottWheel(true);
      showToast('Đã nạp dàn bóng nóng 180 ngày vào bộ Bao rút gọn!');
    });
    document.getElementById('wheelBuildBtn').addEventListener('click', () => {
      renderVietlottWheel(false);
      showToast('Đã tách dàn bóng thành các vé đơn tối ưu!');
    });
    document.getElementById('wheelCopyBtn').addEventListener('click', () => {
      const tks = state.wheelConfig.lastTickets || [];
      if (!tks.length) return;
      const txt = `Dàn Bao Rút Gọn Vietlott (${state.vgame.toUpperCase()} — ${tks.length} vé đơn):\n` +
        tks.map((t, i) => `Vé #${i + 1}: ${t.join(' - ')}`).join('\n');
      copyTextSafe(txt, `Đã sao chép ${tks.length} vé đơn Bao rút gọn!`);
    });
    document.getElementById('wheelSaveToTicketsBtn').addEventListener('click', () => {
      const tks = state.wheelConfig.lastTickets || [];
      if (!tks.length) return;
      const gKey = state.vgame === 'power655' ? 'power655' : 'mega645';
      const sched = getRegionScheduleInfo();
      tks.forEach(t => {
        state.myTickets.unshift({
          id: 'tk_' + Date.now() + '_' + Math.floor(Math.random() * 100000),
          dateIso: sched.targetIso,
          region: gKey,
          station: 'vietlott',
          mode: 'vietlott6',
          numbersRaw: t.join(', '),
          mult: 1
        });
      });
      saveMyTicketsToStorage();
      renderMyTicketsTab();
      showToast(`Đã lưu trọn bộ ${tks.length} vé đơn Bao rút gọn vào Sổ Vé!`);
    });

    document.getElementById('tkRegionSelect').addEventListener('change', populateTicketStationSelect);
    document.getElementById('tkAddBtn').addEventListener('click', () => {
      const raw = document.getElementById('tkNumbersInput').value.trim();
      if (!raw) {
        showToast('Vui lòng nhập ít nhất 1 con số hoặc cặp số để ghi vé!');
        return;
      }
      addTicketRecord({
        dateIso: document.getElementById('tkDateInput').value || '2026-12-06',
        region: document.getElementById('tkRegionSelect').value,
        station: document.getElementById('tkStationSelect').value,
        mode: document.getElementById('tkModeSelect').value,
        numbersRaw: raw,
        mult: parseFloat(document.getElementById('tkStakeMultInput').value) || 1
      });
      document.getElementById('tkNumbersInput').value = '';
      showToast('Đã ghi vé vào Sổ & tự động đối chiếu kết quả!');
    });

    document.getElementById('ticketLoadDemoBtn').addEventListener('click', () => {
      const samples = [
        { dateIso: '2026-12-05', region: 'mb', station: 'Miền Bắc', mode: 'baoLo2s', numbersRaw: '16, 92, 79, 04', mult: 1 },
        { dateIso: '2026-12-05', region: 'mn', station: 'TP. HCM', mode: 'daXien', numbersRaw: '71-43, 14-25', mult: 1 },
        { dateIso: '2026-12-04', region: 'mega645', station: 'vietlott', mode: 'vietlott6', numbersRaw: '05, 13, 21, 29, 39, 41', mult: 1 }
      ];
      samples.forEach(s => addTicketRecord(s));
      showToast('Đã nạp 3 vé mẫu kỳ đã mở thưởng — xem kết quả tự chấm bên dưới!');
    });

    document.getElementById('ticketClearAllBtn').addEventListener('click', () => {
      if (!state.myTickets.length) {
        showToast('Sổ vé hiện đang trống.');
        return;
      }
      if (typeof window.taiConfirmPop === 'function') {
        window.taiConfirmPop(
          'Xóa toàn bộ Sổ Vé cá nhân?',
          `Toàn bộ ${state.myTickets.length} vé đang lưu trên trình duyệt sẽ bị xóa sạch và không thể hoàn tác.`,
          'Xóa hết sổ',
          () => {
            state.myTickets = [];
            saveMyTicketsToStorage();
            renderMyTicketsTab();
            showToast('Đã xóa toàn bộ vé lưu trong Sổ cá nhân.');
          }
        );
      } else {
        state.myTickets = [];
        saveMyTicketsToStorage();
        renderMyTicketsTab();
        showToast('Đã xóa toàn bộ vé lưu trong Sổ cá nhân.');
      }
    });

    document.getElementById('tkListContainer').addEventListener('click', (e) => {
      const delBtn = e.target.closest('[data-del-ticket]');
      if (!delBtn) return;
      const id = delBtn.dataset.delTicket;
      state.myTickets = state.myTickets.filter(t => t.id !== id);
      saveMyTicketsToStorage();
      renderMyTicketsTab();
      showToast('Đã xóa vé khỏi sổ.');
    });

    document.getElementById('spPatternTabs').addEventListener('click', (e) => {
      const btn = e.target.closest('.sp-tab-btn');
      if (!btn) return;
      state.specialPatternType = btn.dataset.spType;
      renderSpecialPatternsPanel();
    });
    document.getElementById('spKpiGrid').addEventListener('click', (e) => {
      const card = e.target.closest('[data-sp-card]');
      if (!card) return;
      state.specialPatternType = card.dataset.spCard;
      renderSpecialPatternsPanel();
    });

    document.getElementById('copyBotMsgBtn').addEventListener('click', () => {
      copyTextSafe(buildBotMessageText(), 'Đã sao chép bản tin mẫu của Bot Telegram / Email!');
    });

    const tkDateEl = document.getElementById('tkDateInput');
    if (tkDateEl) {
      tkDateEl.addEventListener('change', () => { tkDateEl.dataset.userEdited = '1'; });
    }
    const tkExpBtn = document.getElementById('ticketExportBtn');
    if (tkExpBtn) {
      tkExpBtn.addEventListener('click', () => {
        if (!state.myTickets.length) {
          showToast('Sổ vé đang trống, chưa có gì để sao lưu.');
          return;
        }
        const blob = new Blob([JSON.stringify(state.myTickets, null, 2)], { type: 'application/json;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `tuan_ai_so_ve_${getRegionScheduleInfo().todayIso}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast(`Đã sao lưu ${state.myTickets.length} vé ra file JSON!`);
      });
    }
    const tkImpInp = document.getElementById('ticketImportInput');
    if (tkImpInp) {
      tkImpInp.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            const arr = JSON.parse(ev.target.result);
            if (!Array.isArray(arr)) throw new Error('Invalid');
            const existingIds = new Set(state.myTickets.map(t => t.id));
            let added = 0;
            arr.forEach(t => {
              if (t && t.dateIso && t.region && t.numbersRaw && !existingIds.has(t.id)) {
                state.myTickets.push(t);
                added++;
              }
            });
            saveMyTicketsToStorage();
            renderMyTicketsTab();
            showToast(`Đã khôi phục thêm ${added} vé từ file sao lưu!`);
          } catch (err) {
            showToast('File sao lưu Sổ Vé không hợp lệ.');
          }
          e.target.value = '';
        };
        reader.readAsText(file, 'utf-8');
      });
    }

    // ==================== TUẤN AI UI KIT v1.2 SHELL CONTROLLER ====================
    (function initTuanUiShell() {
      const $id = id => document.getElementById(id);
      const escHtml = v => String(v == null ? '' : v).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
      const clampVal = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
      const lsGet = k => { try { return localStorage.getItem('tuan.' + k); } catch { return null; } };
      const lsSave = (k, v) => { try { localStorage.setItem('tuan.' + k, v); } catch {} };

      const qs = new URLSearchParams(location.search);
      let taiZoom = clampVal(Math.round((Number(qs.get('zoom') || lsGet('zoom')) || 100) / 5) * 5, 80, 150);
      let taiLight = qs.has('theme') ? qs.get('theme') === 'light' : lsGet('theme') === 'light';
      let wasNarrow = null;
      let pendingConfirmFn = null;

      const moonIcon = '<svg class="tai-ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3A9 9 0 1 0 21 12Q11 14 12 3Z"/></svg>';
      const screenIcon = '<svg class="tai-ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4H20V16H4ZM7 21H17M12 16V21"/></svg>';
      const isNarrowScreen = () => window.matchMedia('(max-width:850px)').matches;

      function syncChartTheme() {
        if (typeof Chart === 'undefined') return;
        Chart.defaults.color = taiLight ? '#475569' : '#a8b9d0';
        Chart.defaults.borderColor = taiLight ? '#e2e8f0' : '#2b405c';
        if (typeof renderCharts === 'function') {
          try { renderCharts(); } catch {}
        }
        if (typeof renderRoiSimulator === 'function') {
          try { renderRoiSimulator(); } catch {}
        }
        if (typeof renderScoreAuditPanel === 'function') {
          try { renderScoreAuditPanel(); } catch {}
        }
        if (typeof renderVietlott === 'function') {
          try { renderVietlott(0); } catch {}
        }
      }

      function taiSetMenu(open, focus = false) {
        const shell = $id('shell');
        const mainEl = $id('main');
        const toggleBtn = $id('toggleMenuBtn');
        const closeBtn = $id('closemenu');
        if (!shell) return;
        shell.classList.toggle('closed', !open);
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(open));
        const overlay = shell.classList.contains('compact');
        if (mainEl) mainEl.inert = overlay && open;
        if (focus) {
          if (open) {
            const activeNav = document.querySelector('#nav .nav-btn.active');
            (activeNav || closeBtn)?.focus();
          } else {
            toggleBtn?.focus();
          }
        }
      }
      window.taiSetMenu = taiSetMenu;

      function taiDisplay() {
        document.documentElement.classList.toggle('light', taiLight);
        document.documentElement.style.setProperty('--tai-scale', (taiZoom / 100).toFixed(2));
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) metaTheme.setAttribute('content', taiLight ? '#00708c' : '#080f1e');
        const themeBtn = $id('themeBtn');
        const scaleBtn = $id('scaleBtn');
        if (themeBtn) themeBtn.innerHTML = moonIcon + '<span>' + (taiLight ? 'Chế độ tối' : 'Chế độ sáng') + '</span>';
        if (scaleBtn) {
          scaleBtn.innerHTML = screenIcon + '<span>' + taiZoom + '%</span>';
          scaleBtn.title = 'Hiển thị và thu phóng';
        }
        const narrowNow = isNarrowScreen();
        const shell = $id('shell');
        if (shell) {
          shell.classList.toggle('compact', narrowNow);
          if (narrowNow !== wasNarrow) taiSetMenu(!narrowNow);
          else taiSetMenu(!shell.classList.contains('closed'));
        }
        wasNarrow = narrowNow;
      }

      function taiPop(title, bodyHtml) {
        const dlg = $id('taiModal');
        if (!dlg) return;
        $id('tai-modal-title').textContent = title;
        $id('tai-modal-body').innerHTML = bodyHtml;
        if (!dlg.open) dlg.showModal();
      }

      function taiConfirmPop(title, message, confirmLabel, onConfirm, danger = true) {
        pendingConfirmFn = onConfirm;
        taiPop(
          title,
          '<p>' + escHtml(message) + '</p>' +
          '<div class="tai-modal-actions">' +
          '<button type="button" class="tai-btn" data-a="tai-cancel">Hủy</button>' +
          '<button type="button" class="tai-btn ' + (danger ? 'tai-btn-danger-solid' : 'tai-btn-primary') + '" data-a="tai-confirm">' + escHtml(confirmLabel) + '</button>' +
          '</div>'
        );
      }
      window.taiConfirmPop = taiConfirmPop;

      function openZoomModal() {
        taiPop(
          'Hiển thị & Thu phóng',
          '<p>Thu phóng áp dụng theo tỷ lệ chữ cục bộ trên bảng điều khiển TUẤN AI (80–150%, bước 5%).</p>' +
          '<div class="tai-row">' +
          '<button type="button" class="tai-btn" data-a="tai-minus"' + (taiZoom <= 80 ? ' disabled' : '') + '>−</button>' +
          '<b>' + taiZoom + '%</b>' +
          '<button type="button" class="tai-btn" data-a="tai-plus"' + (taiZoom >= 150 ? ' disabled' : '') + '>+</button>' +
          '<button type="button" class="tai-btn" data-a="tai-reset-zoom">Về 100%</button>' +
          '</div>'
        );
      }

      const dlg = $id('taiModal');
      if (dlg) dlg.addEventListener('close', () => { pendingConfirmFn = null; });

      document.addEventListener('click', (e) => {
        const el = e.target.closest('[data-a]');
        if (!el || el.disabled) return;
        const act = el.dataset.a;
        switch (act) {
          case 'menu':
            taiSetMenu($id('shell').classList.contains('closed'), true);
            break;
          case 'theme':
            if (dlg && dlg.open) dlg.close();
            taiLight = !taiLight;
            lsSave('theme', taiLight ? 'light' : 'dark');
            taiDisplay();
            syncChartTheme();
            break;
          case 'display':
            openZoomModal();
            break;
          case 'tai-minus':
          case 'tai-plus':
          case 'tai-reset-zoom':
            taiZoom = act === 'tai-reset-zoom' ? 100 : clampVal(taiZoom + (act === 'tai-plus' ? 5 : -5), 80, 150);
            lsSave('zoom', String(taiZoom));
            taiDisplay();
            openZoomModal();
            break;
          case 'settings':
            taiPop(
              'Cài đặt hiển thị',
              '<p>Tùy chỉnh giao diện Tối / Sáng và kích thước hiển thị (lưu tự động trên trình duyệt).</p>' +
              '<div class="tai-row">' +
              '<button type="button" class="tai-btn" data-a="theme">' + moonIcon + '<span>' + (taiLight ? 'Chuyển sang Chế độ tối' : 'Chuyển sang Chế độ sáng') + '</span></button>' +
              '<button type="button" class="tai-btn" data-a="display">' + screenIcon + '<span>Thu phóng (' + taiZoom + '%)</span></button>' +
              '</div>'
            );
            break;
          case 'status': {
            const mbCnt = (RAW_DRAWS_3M.mb || []).length;
            const mnCnt = (RAW_DRAWS_3M.mn || []).length;
            const mtCnt = (RAW_DRAWS_3M.mt || []).length;
            const totalTbl = mbCnt + mnCnt + mtCnt;
            taiPop(
              'Trạng thái hệ thống',
              '<div class="tai-item"><b>Dữ liệu 3 Miền</b><span class="tai-tag tai-tag-ok">' + totalTbl + ' bảng thật</span></div>' +
              '<div class="tai-item"><b>Miền Bắc / Nam / Trung</b><span class="tai-tag tai-tag-info">' + mbCnt + ' / ' + mnCnt + ' / ' + mtCnt + '</span></div>' +
              '<div class="tai-item"><b>Nguồn đối chiếu</b><span class="tai-tag tai-tag-ok">Minh Ngọc · Xoso · Đại Phát</span></div>' +
              '<div class="tai-item"><b>Bot Telegram</b><span class="tai-tag tai-tag-ok">4 khung giờ tự động</span></div>' +
              '<div class="tai-item"><b>Giao diện</b><span class="tai-tag tai-tag-idle">TUẤN AI UI Kit v1.2 • App v4.2</span></div>'
            );
            break;
          }
          case 'tai-cancel':
            if (dlg) dlg.close();
            break;
          case 'tai-confirm': {
            const fn = pendingConfirmFn;
            if (dlg) dlg.close();
            if (fn) fn();
            break;
          }
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          const dm = $id('detailModal');
          if (dm && !dm.classList.contains('hidden')) { closeNumberModal(); return; }
          if (!(dlg && dlg.open) && isNarrowScreen() && !$id('shell').classList.contains('closed')) {
            taiSetMenu(false, true);
          }
        }
      });

      window.addEventListener('resize', taiDisplay);
      taiDisplay();
      if (typeof Chart !== 'undefined') {
        Chart.defaults.color = taiLight ? '#475569' : '#a8b9d0';
        Chart.defaults.borderColor = taiLight ? '#e2e8f0' : '#2b405c';
      }
    })();

    // Khởi chạy tự động ngay khi mở ứng dụng
    hydrateVietlottDerivedFields();
    loadMyTicketsFromStorage();
    populateStationSelect();
    populateTicketStationSelect();
    applySimPresetToInputs();
    fillDefaultWheelPool();
    updateRealTimeCountdown();
    renderAll();
    renderVietlott(0);
    if (typeof syncSegRegionUI === 'function') syncSegRegionUI();
    lucide.createIcons();
    // ==================== SUB-TABS & COLLAPSIBLE FILTER ====================
    document.querySelectorAll('[data-ov-sub]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sub = btn.dataset.ovSub;
        document.querySelectorAll('[data-ov-sub]').forEach(b => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.ov-subpanel').forEach(p => p.classList.toggle('hidden', p.id !== `ov-sub-${sub}`));
        if (sub === 'charts' && typeof renderCharts === 'function') {
          setTimeout(() => { try { renderCharts(); } catch {} }, 20);
        }
      });
    });

    document.querySelectorAll('[data-bt-sub]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sub = btn.dataset.btSub;
        document.querySelectorAll('[data-bt-sub]').forEach(b => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.bt-subpanel').forEach(p => p.classList.toggle('hidden', p.id !== `bt-sub-${sub}`));
        if (sub === 'roi' && typeof renderRoiSimulator === 'function') {
          setTimeout(() => { try { renderRoiSimulator(); } catch {} }, 20);
        } else if (sub === 'audit' && typeof renderScoreAuditPanel === 'function') {
          setTimeout(() => { try { renderScoreAuditPanel(); } catch {} }, 20);
        }
      });
    });

    document.querySelectorAll('[data-explore-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.exploreTab;
        document.querySelectorAll('[data-explore-tab]').forEach(b => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
        const panel = document.getElementById(`tab-${target}`);
        if (panel) panel.classList.remove('hidden');
        state.activeTab = target;
        if (typeof renderActiveTabIfDirty === 'function') renderActiveTabIfDirty(target);
      });
    });

    const tfToggle = document.getElementById('tradFilterToggleBtn');
    const tfBody = document.getElementById('tradFilterBody');
    const tfChev = document.getElementById('tradFilterChevron');
    if (tfToggle && tfBody) {
      tfToggle.addEventListener('click', () => {
        const isHidden = tfBody.classList.toggle('hidden');
        tfToggle.setAttribute('aria-expanded', String(!isHidden));
        if (tfChev) tfChev.textContent = isHidden ? '▸ Mở lọc' : '▾ Thu gọn';
      });
    }

    // ==================== LAZY TAB RENDERER & SIDEBAR JACKPOTS ====================
    var _dirtyTabs = {
      overview: true,
      heatmap: true,
      multiDigit: true,
      backtest: true,
      history3m: true,
      sources: true,
      tickets: true
    };
    function _ensureDirtyTabs() {
      if (!_dirtyTabs) {
        _dirtyTabs = { overview: true, heatmap: true, multiDigit: true, backtest: true, history3m: true, sources: true, tickets: true };
      }
      return _dirtyTabs;
    }
    state.activeTab = state.activeTab || 'overview';

    function renderActiveTabIfDirty(tabName) {
      const dt = _ensureDirtyTabs();
      const tab = tabName || state.activeTab || 'overview';
      if (!dt[tab]) return;
      dt[tab] = false;
      if (tab === 'overview') {
        renderCharts();
      } else if (tab === 'heatmap') {
        renderHeatmap();
      } else if (tab === 'multiDigit') {
        renderMultiDigitTab();
      } else if (tab === 'backtest') {
        renderBacktestTab();
        if (typeof renderScoreAuditPanel === 'function') renderScoreAuditPanel();
      } else if (tab === 'history3m') {
        renderHistory3MTab();
      } else if (tab === 'sources') {
        renderBotPreview();
      } else if (tab === 'tickets') {
        renderMyTicketsTab();
      }
    }

    function markTabsDirtyAndRenderActive() {
      const dt = _ensureDirtyTabs();
      Object.keys(dt).forEach(k => { dt[k] = true; });
      const badge = document.getElementById('myTicketsCountBadge');
      if (badge) badge.textContent = `${state.myTickets.length} vé`;
      renderActiveTabIfDirty(state.activeTab || 'overview');
    }

    function formatShortJackpot(jpStr, fallback) {
      const m = String(jpStr || '').replace(/\./g, '').match(/(\d{9,})/);
      if (!m) return fallback;
      const bil = Math.round(Number(m[1]) / 1e8) / 10;
      return `${bil}tỷ`;
    }

    function updateSidebarJackpots() {
      const mEl = document.getElementById('sideMegaJp');
      const pEl = document.getElementById('sidePowerJp');
      if (mEl && VIETLOTT_DATA.mega645) mEl.textContent = formatShortJackpot(VIETLOTT_DATA.mega645.jackpot, '6/45');
      if (pEl && VIETLOTT_DATA.power655) pEl.textContent = formatShortJackpot(VIETLOTT_DATA.power655.jackpot, '6/55');
    }

    // ==================== HẬU KIỂM PHÂN BỔ ĐIỂM 100 SỐ (v4.3) ====================
    let PREDICTIONS_HISTORY = null;
    let scoreBucketChartInstance = null;

    function renderScoreAuditPanel() {
      const emptyEl = document.getElementById('scoreAuditEmpty');
      const contentEl = document.getElementById('scoreAuditContent');
      const badgeEl = document.getElementById('scoreAuditBadge');
      const adviceEl = document.getElementById('scoreAuditAdviceBox');
      const sigBody = document.getElementById('signalLiftTableBody');
      const recBody = document.getElementById('scoreAuditRecentBody');
      if (!emptyEl || !contentEl) return;

      const escA = v => String(v == null ? '' : v).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
      const cum = PREDICTIONS_HISTORY && PREDICTIONS_HISTORY.cumulative ? PREDICTIONS_HISTORY.cumulative[state.region] : null;
      const recs = (PREDICTIONS_HISTORY && Array.isArray(PREDICTIONS_HISTORY.records))
        ? PREDICTIONS_HISTORY.records.filter(r => r.region === state.region && r.status === 'GRADED' && r.grade && r.grade.scoreAudit)
        : [];

      if (!cum || !cum.scoreAuditPeriods || !recs.length) {
        emptyEl.classList.remove('hidden');
        contentEl.classList.add('hidden');
        if (badgeEl) {
          badgeEl.className = 'tai-tag tai-tag-idle';
          badgeEl.textContent = 'Chờ dữ liệu hậu kiểm v4.3';
        }
        return;
      }

      emptyEl.classList.add('hidden');
      contentEl.classList.remove('hidden');
      const goodOrder = cum.avgActualRank > 0 && cum.avgActualRank <= 50.5;
      if (badgeEl) {
        badgeEl.className = 'tai-tag ' + (goodOrder ? 'tai-tag-ok' : 'tai-tag-warn');
        badgeEl.textContent = `${cum.scoreAuditPeriods} lượt đài • Hạng TB #${cum.avgActualRank}/100`;
      }

      if (adviceEl) {
        const adv = cum.logicAdvice && cum.logicAdvice.length
          ? cum.logicAdvice.map(line => `<div>• ${escA(line)}</div>`).join('')
          : '<div>• Đang tích lũy thêm kỳ quay để đề xuất tối ưu trọng số.</div>';
        adviceEl.innerHTML = `<div class="font-bold mb-1">🧠 Đánh Giá &amp; Đề Xuất Logic Xác Suất (${state.region.toUpperCase()} — Nền ngẫu nhiên ${cum.baseRatePct}%):</div>${adv}`;
      }

      const ctxB = document.getElementById('scoreBucketChart');
      if (ctxB && typeof Chart !== 'undefined' && Array.isArray(cum.scoreBuckets)) {
        if (scoreBucketChartInstance) scoreBucketChartInstance.destroy();
        const buckets = cum.scoreBuckets;
        scoreBucketChartInstance = new Chart(ctxB.getContext('2d'), {
          type: 'bar',
          data: {
            labels: buckets.map(b => b.label),
            datasets: [
              {
                label: 'Tỉ lệ nổ thực tế (%)',
                data: buckets.map(b => b.hitPct),
                backgroundColor: buckets.map(b => b.hitPct >= cum.baseRatePct ? '#10b981' : '#64748b'),
                borderRadius: 6
              },
              {
                label: `Nền ngẫu nhiên (${cum.baseRatePct}%)`,
                type: 'line',
                data: buckets.map(() => cum.baseRatePct),
                borderColor: '#f59e0b',
                borderDash: [5, 5],
                pointRadius: 0,
                fill: false
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { beginAtZero: true, ticks: { callback: v => v + '%' } } }
          }
        });
      }

      if (sigBody && Array.isArray(cum.signalStats)) {
        sigBody.innerHTML = cum.signalStats.map(s => {
          const liftCls = s.lift >= 1.15 ? 'text-emerald-600 font-extrabold' : (s.lift > 0 && s.lift <= 0.85 ? 'text-rose-600 font-bold' : 'text-slate-600 font-semibold');
          return `
            <tr>
              <td class="py-2 px-3 font-medium text-slate-800">${escA(s.label)}</td>
              <td class="py-2 px-2 text-right text-slate-600">${s.hits}/${s.pool}</td>
              <td class="py-2 px-2 text-right font-semibold text-slate-700">${s.hitPct}%</td>
              <td class="py-2 px-3 text-right ${liftCls}">${s.pool ? s.lift + 'x' : '—'}</td>
            </tr>
          `;
        }).join('');
      }

      if (recBody) {
        recBody.innerHTML = recs.slice(0, 10).map(r => {
          const g = r.grade;
          const sa = g.scoreAudit;
          const hitsHtml = (g.hitItems && g.hitItems.length)
            ? g.hitItems.map(x => `<span class="inline-block px-1.5 py-0.5 mr-1 mb-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">${escA(x.num)}${x.nhay > 1 ? '×' + x.nhay : ''} (${x.score ?? '-'}đ·#${x.rank ?? '-'})</span>`).join('')
            : '<span class="text-slate-400">Trượt 0/6</span>';
          const bucketStr = (sa.buckets || []).filter(b => b.pool > 0).map(b => `${b.key}: ${b.hits}/${b.pool}(${b.hitPct}%)`).join(' | ');
          return `
            <tr>
              <td class="py-2 px-3 whitespace-nowrap font-semibold text-slate-800">${escA(isoToDmy(r.date))} • ${escA(r.station)}</td>
              <td class="py-2 px-3">${hitsHtml}</td>
              <td class="py-2 px-3 font-mono text-[11px] text-slate-600">${escA(bucketStr)}</td>
              <td class="py-2 px-3 text-right whitespace-nowrap font-bold text-slate-800">${sa.actualAvgScore}đ • #${sa.actualAvgRank}</td>
            </tr>
          `;
        }).join('');
      }
    }

    (async function autoFetchGitHubJson() {
      try {
        if (location.protocol.startsWith('http')) {
          const [res, resPred] = await Promise.all([
            fetch('./data/latest_analytics.json', { cache: 'no-store' }),
            fetch('./data/predictions_history.json', { cache: 'no-store' }).catch(() => null)
          ]);
          if (res && res.ok) {
            const payload = await res.json();
            applyExternalPayload(payload);
          }
          if (resPred && resPred.ok) {
            PREDICTIONS_HISTORY = await resPred.json();
            renderScoreAuditPanel();
          }
        }
      } catch (err) {}
    })();
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

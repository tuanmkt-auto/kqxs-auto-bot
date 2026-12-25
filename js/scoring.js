    function isoMinusDays(isoStr, days) {
      const parts = isoStr.split('-').map(Number);
      const dtObj = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
      dtObj.setUTCDate(dtObj.getUTCDate() - (days - 1));
      return dtObj.toISOString().slice(0, 10);
    }

    function countOccurrences(arr) {
      const m = new Map();
      for (let i = 0; i < arr.length; i++) {
        const v = arr[i];
        m.set(v, (m.get(v) || 0) + 1);
      }
      return m;
    }

    function getIsoDow(isoStr) {
      const [y, m, d] = isoStr.split('-').map(Number);
      return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    }

    function detectStructuralSignalsJS(primT2Lists, dailyDbTails) {
      const n = primT2Lists.length;
      if (!n) return { muteHeads: [], muteTails: [], headReboundPct: 85, tailReboundPct: 85, hotDbSums: [4, 8, 6], dueDbSums: [1, 3, 9], lastDbSum: null, mirrorCandidates: [], kepGap: 0, dueKeps: ['00','44','88'], lastDbIsKep: false };
      const lastList = primT2Lists[n - 1] || [];
      const presH = new Set(), presT = new Set();
      const lastCnt = new Map();
      lastList.forEach(s => {
        if (s && s.length === 2) {
          presH.add(s[0]);
          presT.add(s[1]);
          lastCnt.set(s, (lastCnt.get(s) || 0) + 1);
        }
      });
      const muteHeads = [], muteTails = [];
      for (let d = 0; d <= 9; d++) {
        const ds = String(d);
        if (!presH.has(ds)) muteHeads.push(ds);
        if (!presT.has(ds)) muteTails.push(ds);
      }
      let hOpps = 0, hReb = 0, tOpps = 0, tReb = 0;
      for (let i = 0; i < n - 1; i++) {
        const ch = new Set(), nh = new Set(), ct = new Set(), nt = new Set();
        (primT2Lists[i] || []).forEach(s => { if (s.length === 2) { ch.add(s[0]); ct.add(s[1]); } });
        (primT2Lists[i + 1] || []).forEach(s => { if (s.length === 2) { nh.add(s[0]); nt.add(s[1]); } });
        for (let d = 0; d <= 9; d++) {
          const ds = String(d);
          if (!ch.has(ds)) { hOpps++; if (nh.has(ds)) hReb++; }
          if (!ct.has(ds)) { tOpps++; if (nt.has(ds)) tReb++; }
        }
      }
      const headReboundPct = hOpps > 0 ? Math.round((hReb / hOpps) * 1000) / 10 : 84.0;
      const tailReboundPct = tOpps > 0 ? Math.round((tReb / tOpps) * 1000) / 10 : 84.0;

      const sumCnt = new Array(10).fill(0);
      const sumLast = new Array(10).fill(-1);
      dailyDbTails.forEach((db2, idx) => {
        if (db2 && db2.length === 2 && /^\d\d$/.test(db2)) {
          const sm = (parseInt(db2[0], 10) + parseInt(db2[1], 10)) % 10;
          sumCnt[sm] += 1;
          sumLast[sm] = idx;
        }
      });
      const hotDbSums = [0,1,2,3,4,5,6,7,8,9].sort((a,b) => sumCnt[b] - sumCnt[a]).slice(0, 3);
      const dueDbSums = [0,1,2,3,4,5,6,7,8,9].sort((a,b) => ((n - 1 - sumLast[b]) - (n - 1 - sumLast[a]))).slice(0, 3);
      const lastDb = dailyDbTails[n - 1] || '';
      const lastDbSum = (lastDb.length === 2 && /^\d\d$/.test(lastDb)) ? ((parseInt(lastDb[0], 10) + parseInt(lastDb[1], 10)) % 10) : null;

      // Theo dõi chu kỳ Lô Kép Bằng (00, 11, ..., 99) & tín hiệu Kép / Sát kép từ ĐB
      const KEP_LIST = ['00','11','22','33','44','55','66','77','88','99'];
      const kepLast = new Map();
      let lastAnyKepIdx = -1;
      for (let i = 0; i < n; i++) {
        const st = new Set(primT2Lists[i] || []);
        let hasAny = false;
        KEP_LIST.forEach(k => { if (st.has(k)) { kepLast.set(k, i); hasAny = true; } });
        if (hasAny) lastAnyKepIdx = i;
      }
      const kepGap = lastAnyKepIdx >= 0 ? (n - 1 - lastAnyKepIdx) : n;
      const dueKeps = [...KEP_LIST].sort((a, b) => ((n - 1 - (kepLast.get(b) ?? -1)) - (n - 1 - (kepLast.get(a) ?? -1)))).slice(0, 3);
      const lastDbIsKep = lastDb.length === 2 && (lastDb[0] === lastDb[1] || Math.abs(parseInt(lastDb[0], 10) - parseInt(lastDb[1], 10)) === 1);

      // Tìm các cặp lộn đối xứng kích hoạt từ số về 2+ nháy hoặc Giải ĐB kỳ trước
      const mirrorCandidates = [];
      if (lastDb.length === 2 && lastDb[0] !== lastDb[1]) {
        const revDb = lastDb[1] + lastDb[0];
        mirrorCandidates.push({ target: revDb, trigger: `${lastDb} (ĐB)` });
      }
      lastCnt.forEach((cnt, num) => {
        if (cnt >= 2 && num[0] !== num[1]) {
          const rev = num[1] + num[0];
          if (!mirrorCandidates.some(m => m.target === rev)) {
            mirrorCandidates.push({ target: rev, trigger: `${num} (${cnt} nháy)` });
          }
        }
      });

      return { muteHeads, muteTails, headReboundPct, tailReboundPct, hotDbSums, dueDbSums, lastDbSum, mirrorCandidates, kepGap, dueKeps, lastDbIsKep };
    }

    function computeConfidenceIndexJS(scored100, structSig) {
      if (!scored100 || !scored100.length) return { score: 70, tier: 'TRUNG BÌNH', recommendBet: false, spread: 0 };
      const sortedSc = scored100.map(x => x.score).sort((a, b) => b - a);
      const top3Avg = (sortedSc[0] + sortedSc[1] + sortedSc[2]) / 3.0;
      const top6Avg = sortedSc.slice(0, 6).reduce((a, b) => a + b, 0) / 6.0;
      const medianSc = sortedSc[50] || 55;
      const spreadRaw = Math.max(0, top3Avg - medianSc);
      const spread = Math.round(spreadRaw * 10) / 10;
      const topZ = Math.max(0, scored100[0].zScore || 0);
      const roiCnt = scored100.slice(0, 6).filter(x => x.loRoiTag).length;
      const muteCnt = ((structSig && structSig.muteHeads ? structSig.muteHeads.length : 0) + (structSig && structSig.muteTails ? structSig.muteTails.length : 0));
      const muteBonus = Math.min(6.0, muteCnt * 2.5);
      const raw = 0.46 * top6Avg + 1.25 * spreadRaw + 2.6 * topZ + 1.4 * roiCnt + muteBonus;
      const score = Math.min(96, Math.max(38, Math.round(raw)));
      let tier = 'NHIỄU CAO (NÊN NGHỈ KỲ)';
      let recommendBet = false;
      if (score >= 80) { tier = 'TÍN HIỆU MẠNH'; recommendBet = true; }
      else if (score >= 74) { tier = 'ĐỦ CHUẨN VÀO KÈO'; recommendBet = true; }
      return { score, tier, recommendBet, spread, top6Avg: Math.round(top6Avg * 10) / 10 };
    }

    function computeCrossStationMatrixJS(fullByDateMap, scored100, limit = 3) {
      const multiDays = [];
      fullByDateMap.forEach(recs => { if (recs.length >= 2) multiDays.push(recs); });
      if (!multiDays.length) return [];
      const topSet = new Set(scored100.slice(0, 14).map(x => x.num));
      const cntA = new Map(), cntB = new Map(), crossCnt = new Map(), sampleSt = new Map();
      multiDays.forEach(recs => {
        const s1 = recs[0], s2 = recs[1];
        const t1 = Array.from(new Set(s1.t2)).filter(n => topSet.has(n));
        const t2 = Array.from(new Set(s2.t2)).filter(n => topSet.has(n));
        t1.forEach(a => cntA.set(a, (cntA.get(a) || 0) + 1));
        t2.forEach(b => cntB.set(b, (cntB.get(b) || 0) + 1));
        t1.forEach(a => {
          t2.forEach(b => {
            if (a !== b) {
              const k = a < b ? `${a}|${b}` : `${b}|${a}`;
              crossCnt.set(k, (crossCnt.get(k) || 0) + 1);
              sampleSt.set(k, `${s1.st} × ${s2.st}`);
            }
          });
        });
      });
      const nDays = Math.max(1, multiDays.length);
      const out = [];
      crossCnt.forEach((co, k) => {
        const [a, b] = k.split('|');
        const pa = ((cntA.get(a) || 0) + (cntB.get(a) || 0) + 0.5) / (2 * nDays + 1);
        const pb = ((cntA.get(b) || 0) + (cntB.get(b) || 0) + 0.5) / (2 * nDays + 1);
        const pab = (co + 0.2) / (nDays + 1);
        const lift = Math.round((pab / Math.max(1e-6, pa * pb)) * 100) / 100;
        out.push({ pair: `${a} × ${b}`, a, b, coDays: co, lift, stations: sampleSt.get(k) || '2 đài' });
      });
      out.sort((x, y) => (y.coDays - x.coDays) || (y.lift - x.lift));
      return out.slice(0, limit);
    }

    function weightedScore(w, freq, gap, cond, recent, bonus) {
      return Math.min(97, Math.max(20, Math.round(w.wf * freq + w.wg * gap + w.wc * cond + w.wr * recent + bonus)));
    }

    function score2DSlice(dailyT2Lists, dailyT2Sets, dailyDbTails, wNorm, structSigOverride = null, dowInfo = null, tuneFeatures = null) {
      const numPeriods = Math.max(1, dailyT2Lists.length);
      const freqCounter = new Array(100).fill(0);
      const recentRaw = new Array(100).fill(0);
      const recent14 = new Array(100).fill(0);
      const appIdx = Array.from({ length: 100 }, () => []);
      let totalT2Slots = 0;

      // Bạc nhớ Thứ trong tuần (Day-of-Week Seasonality)
      const dowFreq = new Array(100).fill(0);
      let dowCount = 0;
      if (dowInfo && Array.isArray(dowInfo.dates) && dowInfo.targetDow !== undefined) {
        for (let idx = 0; idx < numPeriods; idx++) {
          const iso = dowInfo.dates[idx];
          if (iso && getIsoDow(iso) === dowInfo.targetDow) {
            dowCount += 1;
            const list = dailyT2Lists[idx] || [];
            for (let k = 0; k < list.length; k++) {
              const v = parseInt(list[k], 10);
              if (!isNaN(v) && v >= 0 && v < 100) dowFreq[v] += 1;
            }
          }
        }
      }
      const dowMax = dowCount >= 4 ? Math.max(1, ...dowFreq) : 1;

      // Ma trận chuyển tiếp Markov bậc 1: markovCounts[prev][next]
      const markovCounts = Array.from({ length: 100 }, () => new Uint16Array(100));
      const markovTotals = new Uint16Array(100);
      let repeatOpps = 0, repeatHits = 0;

      for (let idx = 0; idx < numPeriods; idx++) {
        const age = (numPeriods - 1) - idx;
        const decay = Math.exp(-age / 14.0);
        const list = dailyT2Lists[idx];
        totalT2Slots += list.length;
        for (let k = 0; k < list.length; k++) {
          const v = parseInt(list[k], 10);
          if (!isNaN(v) && v >= 0 && v < 100) {
            freqCounter[v] += 1;
            recentRaw[v] += decay;
            if (age < 14) recent14[v] += 1;
          }
        }
        const curInts = [];
        dailyT2Sets[idx].forEach(s => {
          const v = parseInt(s, 10);
          if (!isNaN(v) && v >= 0 && v < 100) {
            appIdx[v].push(idx);
            curInts.push(v);
          }
        });
        if (idx > 0) {
          const prevSet = dailyT2Sets[idx - 1];
          prevSet.forEach(ps => {
            const pv = parseInt(ps, 10);
            if (!isNaN(pv) && pv >= 0 && pv < 100) {
              repeatOpps += 1;
              if (dailyT2Sets[idx].has(ps)) repeatHits += 1;
              if (!dailyT2Sets[numPeriods - 1].has(ps)) return;
              markovTotals[pv] += 1;
              for (let c = 0; c < curInts.length; c++) {
                markovCounts[pv][curInts[c]] += 1;
              }
            }
          });
        }
      }

      const lastDb = dailyDbTails[numPeriods - 1] || '';
      const lastList = dailyT2Lists[numPeriods - 1] || [];
      const lastCountMap = new Array(100).fill(0);
      lastList.forEach(s => {
        const v = parseInt(s, 10);
        if (!isNaN(v) && v >= 0 && v < 100) lastCountMap[v] += 1;
      });
      const lastPrevInts = [];
      (dailyT2Sets[numPeriods - 1] || new Set()).forEach(s => {
        const v = parseInt(s, 10);
        if (!isNaN(v) && v >= 0 && v < 100) lastPrevInts.push(v);
      });

      lastPrevInts.sort((a, b) => a - b);
      const condHits = new Array(100).fill(0);
      let condTotal = 0;
      for (let idx = 1; idx < numPeriods; idx++) {
        const prevDb = dailyDbTails[idx - 1];
        if (prevDb && prevDb === lastDb) {
          condTotal += 1;
          dailyT2Sets[idx].forEach(s => { condHits[parseInt(s, 10)] += 1; });
        }
      }
      if (condTotal < 3 && lastDb.length === 2) {
        for (let idx = 1; idx < numPeriods; idx++) {
          const prevDb = dailyDbTails[idx - 1];
          if (prevDb && prevDb !== lastDb && prevDb[0] === lastDb[0]) {
            condTotal += 1;
            dailyT2Sets[idx].forEach(s => { condHits[parseInt(s, 10)] += 1; });
          }
        }
      }

      // Tính xác suất chuyển tiếp Markov tổng hợp
      const markovProbs = new Float64Array(100);
      let minMk = 1, maxMk = 0;
      for (let i = 0; i < 100; i++) {
        let p = 0.22;
        if (lastPrevInts.length > 0) {
          let sumP = 0;
          for (let k = 0; k < lastPrevInts.length; k++) {
            const pv = lastPrevInts[k];
            sumP += (markovCounts[pv][i] + 0.66) / (markovTotals[pv] + 3.0);
          }
          p = sumP / lastPrevInts.length;
        }
        markovProbs[i] = p;
        if (p < minMk) minMk = p;
        if (p > maxMk) maxMk = p;
      }

      const expectedMu = Math.max(0.5, totalT2Slots / 100.0);
      const expectedSigma = Math.sqrt(expectedMu);
      const empRepeatRate = repeatOpps > 0 ? (repeatHits / repeatOpps) : 0.22;
      const maxRecent = Math.max(1e-6, ...recentRaw);
      const mkSpan = Math.max(0.01, maxMk - minMk);
      const out = [];

      for (let i = 0; i < 100; i++) {
        const num = String(i).padStart(2, '0');
        const fCnt = freqCounter[i];
        const idxs = appIdx[i];
        const gapDays = idxs.length ? (numPeriods - 1 - idxs[idxs.length - 1]) : numPeriods;
        let avgGap = 3;
        if (idxs.length >= 2) {
          const sumDiff = idxs[idxs.length - 1] - idxs[0];
          avgGap = Math.max(2, Math.round(sumDiff / (idxs.length - 1)));
        } else {
          avgGap = Math.max(3, Math.round(numPeriods / Math.max(1, idxs.length + 1)));
        }

        const zScore = Math.round(((fCnt - expectedMu) / expectedSigma) * 100) / 100;
        const sFreq = Math.min(100.0, Math.max(15.0, 58.0 + zScore * 16.0));

        const ratio = gapDays / Math.max(1, avgGap);
        let sGap = 25.0;
        if (ratio <= 1.2) sGap = 55.0 + 40.0 * (ratio / 1.2);
        else if (ratio <= 2.0) sGap = Math.max(30.0, 95.0 - 45.0 * (ratio - 1.2));

        const condPct = Math.round(((condHits[i] + 0.5) / (condTotal + 2.5)) * 100);
        const sCondDb = Math.min(100.0, (condPct / 35.0) * 100.0);
        const mkPct = Math.round(markovProbs[i] * 1000) / 10;
        const sMarkov = 45.0 + 55.0 * ((markovProbs[i] - minMk) / mkSpan);
        const sCond = 0.45 * sCondDb + 0.55 * sMarkov;

        const sEwma = (recentRaw[i] / maxRecent) * 100.0;
        const revNum = num[1] + num[0];
        const revIdx = parseInt(revNum, 10);
        let loRoiBonus = 0;
        const tags = [];
        if (num === lastDb) { loRoiBonus += 14; tags.push('Rơi từ ĐB'); }
        else if (lastCountMap[i] >= 2) { loRoiBonus += 12; tags.push(`Rơi ${lastCountMap[i]} nháy`); }
        else if (lastCountMap[i] === 1 && empRepeatRate >= 0.20) { loRoiBonus += 6; tags.push('Đà rơi 1 kỳ'); }

        const useStruct = (!state.tradFilter || state.tradFilter.boostStructural !== false);
        if (useStruct && structSigOverride) {
          if (revNum !== num && (revNum === lastDb || lastCountMap[revIdx] >= 2)) {
            loRoiBonus += 7.5;
            tags.push(`Cầu lộn ${revNum}`);
          }
          if (structSigOverride.muteHeads && structSigOverride.muteHeads.includes(num[0])) {
            loRoiBonus += 4.5;
            tags.push(`Đầu ${num[0]} câm`);
          }
          if (structSigOverride.muteTails && structSigOverride.muteTails.includes(num[1])) {
            loRoiBonus += 4.5;
            tags.push(`Đuôi ${num[1]} câm`);
          }
        }
        const loRoiTag = tags.slice(0, 2).join(' • ');
        const sRecent = Math.min(100.0, sEwma * 0.86 + loRoiBonus);

        const dowBonus = (dowCount >= 4 && dowFreq[i] >= Math.max(2, dowMax * 0.72)) ? 2.8 : 0;
        if (tuneFeatures) {
          tuneFeatures.push({ num, zScore, freqCount: fCnt, parts: [sFreq, sGap, sCond, sRecent, dowBonus] });
          continue;
        }
        const score = weightedScore(wNorm, sFreq, sGap, sCond, sRecent, dowBonus);
        const isDeepGan = gapDays >= Math.max(12, avgGap * 2);
        const ganFlag = isDeepGan ? ' • Cảnh báo Gan sâu' : '';
        const dowTag = dowBonus > 0 ? ` • Hợp ${VN_DOW_NAMES[dowInfo.targetDow]}` : '';
        const roiStr = loRoiTag ? ` • ${loRoiTag}` : '';
        const zStr = (zScore >= 0 ? '+' : '') + zScore.toFixed(2);

        out.push({
          num,
          mirrorNum: revNum,
          sumMod10: (parseInt(num[0], 10) + parseInt(num[1], 10)) % 10,
          freqCount: fCnt,
          zScore,
          markovPct: mkPct,
          loRoiTag,
          isDeepGan,
          gapDays,
          avgGap,
          condPct,
          recentHits: recent14[i],
          score,
          pinned: false,
          reason: `Z=${zStr} (${fCnt} lần/${numPeriods}kỳ) • Markov ${mkPct}% • Gan ${gapDays}kỳ (TB ${avgGap})${roiStr}${dowTag}${ganFlag}`
        });
      }

      out.sort((a, b) => b.score - a.score || b.zScore - a.zScore || b.freqCount - a.freqCount);
      return out;
    }

    function runWalkForwardAutoTune() {
      const reg = state.region;
      const rawAll = RAW_DRAWS_3M[reg] || [];
      if (!rawAll.length) return;

      let working = rawAll;
      if (state.station && state.station !== 'all') {
        const stList = rawAll.filter(d => d.st === state.station);
        if (stList.length >= 10) working = stList;
      }
      const latestIso = working[working.length - 1].iso;
      const cutoffIso = isoMinusDays(latestIso, state.windowDays);
      const filtered = working.filter(d => d.iso >= cutoffIso);
      const byDate = new Map();
      filtered.forEach(r => {
        if (!byDate.has(r.iso)) byDate.set(r.iso, []);
        byDate.get(r.iso).push(r);
      });
      const dates = Array.from(byDate.keys()).sort();
      const dailyT2L = [], dailyT2S = [], dailyDb = [], dailyPrim = [];
      dates.forEach(iso => {
        const recs = byDate.get(iso);
        const t2 = [];
        let db2 = '';
        recs.forEach(r => {
          t2.push(...r.t2);
          if (!db2 && r.db && r.db.length >= 2) db2 = r.db.slice(-2);
        });
        dailyT2L.push(t2);
        dailyT2S.push(new Set(t2));
        dailyDb.push(db2);
        dailyPrim.push(recs[0].t2);
      });

      const evalStart = Math.max(5, dates.length - 20);
      const evalCnt = Math.max(0, dates.length - evalStart);
      if (evalCnt < 2) {
        showToast('Cần tối thiểu 7 kỳ dữ liệu để chạy Auto-Tune Walk-Forward.');
        return;
      }
      const unitCost = reg === 'mb' ? 23.0 : 14.4;
      const unitPay = reg === 'mb' ? 80.0 : 75.0;

      const grid = [
        { freq: 30, gap: 25, cond: 25, recent: 20, name: 'Cân bằng (30/25/25/20)' },
        { freq: 35, gap: 15, cond: 35, recent: 15, name: 'Z-Score + Markov (35/15/35/15)' },
        { freq: 45, gap: 15, cond: 20, recent: 20, name: 'Tần suất dài hạn (45/15/20/20)' },
        { freq: 20, gap: 20, cond: 40, recent: 20, name: 'Xích Markov & ĐB (20/20/40/20)' },
        { freq: 20, gap: 15, cond: 25, recent: 40, name: 'Đà rơi & Đầu/Đuôi câm (20/15/25/40)' },
        { freq: 25, gap: 40, cond: 20, recent: 15, name: 'Điểm rơi Chu kỳ (25/40/20/15)' },
        { freq: 15, gap: 30, cond: 35, recent: 20, name: 'Chu kỳ + Markov (15/30/35/20)' }
      ];

      let best = grid[0];
      let bestObj = -1e9;
      const holdout = Math.max(1, Math.floor(evalCnt / 4));
      const tuningCount = evalCnt - holdout;

      const periods = [];
      for (let t = evalStart; t < dates.length; t++) {
        const features = [];
        const pSig = detectStructuralSignalsJS(dailyPrim.slice(0, t), dailyDb.slice(0, t));
        const pDow = { dates: dates.slice(0, t), targetDow: getIsoDow(dates[t]) };
        score2DSlice(dailyT2L.slice(0, t), dailyT2S.slice(0, t), dailyDb.slice(0, t), null, pSig, pDow, features);
        periods.push({ features, cnt: countOccurrences(dailyPrim[t]) });
      }
      function evaluate(g, sample) {
        const wNorm = { wf: g.freq / 100, wg: g.gap / 100, wc: g.cond / 100, wr: g.recent / 100 };
        let hitDays = 0, nhaySum = 0;
        for (const { features, cnt } of sample) {
          const ranked = features.map(x => ({ ...x, score: weightedScore(wNorm, ...x.parts) }));
          ranked.sort((a, b) => b.score - a.score || b.zScore - a.zScore || b.freqCount - a.freqCount);
          const nh = ranked.slice(0, 6).reduce((s, x) => s + (cnt.get(x.num) || 0), 0);
          if (nh > 0) { hitDays++; nhaySum += nh; }
        }
        const cost = sample.length * 6 * unitCost;
        const rev = nhaySum * unitPay;
        const roi = Math.round(((rev - cost) / Math.max(1, cost)) * 1000) / 10;
        const hitPct = Math.round((hitDays / sample.length) * 1000) / 10;
        return { roi, hitPct };
      }
      const tuning = periods.slice(0, tuningCount);
      for (const g of grid) {
        const { roi, hitPct } = evaluate(g, tuning);
        const obj = roi * 0.65 + hitPct * 0.35;
        if (obj > bestObj) {
          bestObj = obj;
          best = g;
        }
      }
      const { roi: bestRoi, hitPct: bestHitPct } = evaluate(best, periods.slice(tuningCount));

      state.weights = { freq: best.freq, gap: best.gap, cond: best.cond, recent: best.recent };
      document.getElementById('wFreq').value = best.freq;
      document.getElementById('wGap').value = best.gap;
      document.getElementById('wCond').value = best.cond;
      document.getElementById('wRecent').value = best.recent;
      document.getElementById('wFreqVal').textContent = `${best.freq}%`;
      document.getElementById('wGapVal').textContent = `${best.gap}%`;
      document.getElementById('wCondVal').textContent = `${best.cond}%`;
      document.getElementById('wRecentVal').textContent = `${best.recent}%`;

      renderAll();

      const statusBox = document.getElementById('autoTuneStatusBox');
      if (statusBox) {
        statusBox.classList.remove('hidden');
        statusBox.innerHTML = `⚡ <b>Chọn trọng số trên ${tuningCount} kỳ, kiểm tra riêng ${holdout} kỳ cuối.</b> Cấu hình tối ưu <b>${best.name}</b> đạt tỷ lệ nổ <b>${bestHitPct}%</b>, ROI Lục Thủ <b>${bestRoi >= 0 ? '+' : ''}${bestRoi}%</b>.`;
      }
      showToast(`Đã tối ưu trọng số: ${best.name} (ROI ${bestRoi >= 0 ? '+' : ''}${bestRoi}%)`);
      return { weights: state.weights, roiPct: bestRoi, hitRatePct: bestHitPct, evaluatedPeriods: holdout, tuningPeriods: tuningCount };
    }

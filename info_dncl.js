/* INFO-I LAB v3.5 // 共テ第3問 DNCL空欄デバッグラボ（独立モジュール） */
(function () {
  'use strict';

  const DNCL_STORE_KEY = 'kyote_info_dncl_v1';

  function injectStyle() {
    if (document.getElementById('info-dncl-css')) return;
    const st = document.createElement('style');
    st.id = 'info-dncl-css';
    st.textContent = `
      .dncl-wrap { display:flex; flex-direction:column; gap:12px; }
      .dncl-pills { display:flex; gap:7px; overflow-x:auto; -webkit-overflow-scrolling:touch; padding:2px 2px 8px; }
      .dncl-pill {
        flex:0 0 auto; background:#040911; color:#94a3b8; border:1px solid rgba(148,163,184,0.3);
        border-radius:10px; padding:8px 12px; font-size:0.78rem; font-weight:800; cursor:pointer;
        display:inline-flex; align-items:center; gap:6px; white-space:nowrap; min-height:38px;
      }
      .dncl-pill:hover { color:#f8fafc; border-color:#c084fc; }
      .dncl-pill.active { background:#c084fc; color:#090412; border-color:#c084fc; box-shadow:0 0 14px rgba(192,132,252,0.35); }
      .dncl-pill.mastered:not(.active) { border-color:rgba(0,230,153,0.6); color:#a7f3d0; }
      .dncl-grid { display:grid; grid-template-columns:1.15fr 1fr; gap:12px; align-items:start; }
      @media (max-width:860px) { .dncl-grid { grid-template-columns:1fr; } }
      .dncl-panel {
        background:#040911; border:1px solid rgba(148,163,184,0.25); border-radius:12px; padding:13px;
      }
      .dncl-code {
        background:#020617; border:1px solid rgba(192,132,252,0.35); border-radius:10px;
        padding:10px 8px; font-family:var(--mono); font-size:0.82rem; line-height:1.65; overflow-x:auto;
      }
      .dncl-line {
        display:flex; gap:10px; padding:2px 8px; border-radius:6px; white-space:pre;
        transition:background 0.14s;
      }
      .dncl-line .ln { color:#475569; min-width:22px; text-align:right; user-select:none; }
      .dncl-line .txt { color:#e2e8f0; }
      .dncl-line.is-active { background:rgba(192,132,252,0.24); border-left:3px solid #c084fc; }
      .dncl-line.is-err { background:rgba(255,77,109,0.28); border-left:3px solid #ff4d6d; }
      .dncl-blank {
        display:inline-block; padding:0 6px; border-radius:5px; font-weight:900;
        background:rgba(0,229,255,0.18); border:1px solid #00e5ff; color:#67e8f9;
      }
      .dncl-choices { display:grid; grid-template-columns:1fr 1fr; gap:7px; margin:10px 0; }
      @media (max-width:600px) { .dncl-choices { grid-template-columns:1fr; } }
      .dncl-opt {
        text-align:left; background:#0f172a; color:#e2e8f0; border:1px solid rgba(148,163,184,0.32);
        border-radius:9px; padding:9px 10px; font-family:var(--mono); font-size:0.78rem; font-weight:700;
        cursor:pointer; transition:all 0.14s; line-height:1.45;
      }
      .dncl-opt:hover { border-color:#c084fc; }
      .dncl-opt.selected { border-color:#00e5ff; background:rgba(0,229,255,0.16); color:#fff; box-shadow:0 0 0 1px #00e5ff; }
      .dncl-controls { display:flex; gap:7px; flex-wrap:wrap; align-items:center; margin-top:10px; }
      .dncl-vars { display:flex; gap:7px; flex-wrap:wrap; margin:8px 0; }
      .dncl-var {
        background:#0b1324; border:1px solid rgba(148,163,184,0.28); border-radius:8px;
        padding:5px 9px; font-family:var(--mono); font-size:0.78rem;
      }
      .dncl-var.changed { border-color:#00e699; background:rgba(0,230,153,0.16); }
      .dncl-var span { color:#94a3b8; margin-right:5px; }
      .dncl-var b { color:#fff; }
      .dncl-arr-wrap { display:flex; gap:5px; flex-wrap:wrap; margin:6px 0 8px; }
      .dncl-arr-cell {
        min-width:44px; padding:4px 5px; border-radius:7px; border:1px solid rgba(148,163,184,0.28);
        background:#0b1324; text-align:center; font-family:var(--mono);
      }
      .dncl-arr-cell.hi { border-color:#00e5ff; background:rgba(0,229,255,0.22); }
      .dncl-arr-cell.err { border-color:#ff4d6d; background:rgba(255,77,109,0.28); }
      .dncl-arr-cell .i { display:block; font-size:0.63rem; color:#64748b; }
      .dncl-arr-cell .v { display:block; font-size:0.84rem; font-weight:800; color:#f8fafc; }
      .dncl-verdict {
        margin-top:10px; padding:11px 13px; border-radius:10px; font-size:0.83rem; line-height:1.55;
      }
      .dncl-verdict.ok { background:rgba(0,230,153,0.13); border:1px solid rgba(0,230,153,0.48); color:#d1fae5; }
      .dncl-verdict.bug { background:rgba(255,77,109,0.14); border:1px solid rgba(255,77,109,0.52); color:#ffe4e6; }
      .dncl-verdict.warn { background:rgba(255,176,32,0.14); border:1px solid rgba(255,176,32,0.5); color:#fef3c7; }
      .dncl-out-box {
        background:#020617; border:1px solid rgba(56,189,248,0.28); border-radius:8px;
        padding:8px 10px; font-family:var(--mono); font-size:0.8rem; color:#7dd3fc; margin-top:8px;
      }
      .dncl-hist-wrap { max-height:215px; overflow:auto; margin-top:8px; border:1px solid rgba(148,163,184,0.2); border-radius:8px; }
    `;
    document.head.appendChild(st);
  }

  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[m]));
  }

  function loadProgress() {
    try {
      const r = JSON.parse(localStorage.getItem(DNCL_STORE_KEY) || '{}');
      return (r && typeof r === 'object') ? r : {};
    } catch (e) { return {}; }
  }
  function saveProgress(obj) {
    try { localStorage.setItem(DNCL_STORE_KEY, JSON.stringify(obj)); } catch (e) {}
  }

  /* =========================================================
     全6シナリオ定義（各選択肢ごとに完全なステップ実行履歴を生成）
     ========================================================= */
  const SCENARIOS = [
    {
      id: 'max_init',
      short: '① 最大値の初期値',
      title: '負の気温データから最大値（-1℃）を求める',
      goal: '期待出力：-1（配列 Temp = [-5, -2, -8, -1] の最大値）',
      point: '初期値を 0 にすると全要素が負のとき破綻する！必ず先頭要素 Temp[0] 等で初期化する。',
      chId: 'q3-02',
      options: [
        { id: 'a', label: '[ア] 0  /  [イ] Temp[i] > m', isCorrect: false, bugKind: 'logic',
          diag: '📉 しれっと誤答バグ！初期値 m=0 のせいで、どの気温(-5,-2,-8,-1)も 0 を超えられず、配列に存在しない「0」が最大値として出力された！' },
        { id: 'b', label: '[ア] Temp[0]  /  [イ] Temp[i] > m', isCorrect: true, bugKind: 'ok',
          diag: '✅ 正解！先頭要素 Temp[0] (-5) で初期化したおかげで、負の数だけのデータでも正しく最大値 -1 に更新されたで！' },
        { id: 'c', label: '[ア] Temp[0]  /  [イ] Temp[i] < m', isCorrect: false, bugKind: 'logic',
          diag: '📉 不等号逆バグ！Temp[i] < m にしたせいで、最大値ではなく最小値（-8）を求めてしまった！' },
        { id: 'd', label: '[ア] 0  /  [イ] Temp[i] < m', isCorrect: false, bugKind: 'logic',
          diag: '📉 ダブルミス！初期値 0 かつ不等号も逆やから、最小値（-8）が出力されてしまった！' }
      ],
      getLines(optId) {
        const a = (optId === 'a' || optId === 'd') ? '0' : 'Temp[0]';
        const b = (optId === 'c' || optId === 'd') ? 'Temp[i] < m' : 'Temp[i] > m';
        return [
          'Temp ← [-5, -2, -8, -1]',
          `m ← {{${a}}}`,
          'i を 0 から 3 まで 1 ずつ増やしながら：',
          `  もし {{${b}}} ならば：`,
          '    m ← Temp[i]',
          '表示する(m)'
        ];
      },
      simulate(optId) {
        const Temp = [-5, -2, -8, -1];
        const initZero = (optId === 'a' || optId === 'd');
        const useLt = (optId === 'c' || optId === 'd');
        const steps = [];
        let m = initZero ? 0 : Temp[0];
        steps.push({ line: 0, vars: { i: '-', 'Temp[i]': '-', m: '-' }, arrName: 'Temp', arr: [...Temp], hiIdx: -1, out: [], note: '気温配列 Temp（添字0〜3）を準備' });
        steps.push({ line: 1, vars: { i: '-', 'Temp[i]': '-', m }, changed: ['m'], arrName: 'Temp', arr: [...Temp], hiIdx: initZero ? -1 : 0, out: [], note: `最大値候補 m を ${m} で初期化` });
        for (let i = 0; i < Temp.length; i++) {
          const cond = useLt ? (Temp[i] < m) : (Temp[i] > m);
          steps.push({
            line: 3, vars: { i, 'Temp[i]': Temp[i], m }, changed: ['i', 'Temp[i]'], arrName: 'Temp', arr: [...Temp], hiIdx: i, out: [],
            note: `i=${i}: ${Temp[i]} ${useLt ? '<' : '>'} ${m} は ${cond ? '真(True)' : '偽(False)'}`
          });
          if (cond) {
            m = Temp[i];
            steps.push({
              line: 4, vars: { i, 'Temp[i]': Temp[i], m }, changed: ['m'], arrName: 'Temp', arr: [...Temp], hiIdx: i, out: [],
              note: `条件成立！m を ${m} に上書き更新`
            });
          }
        }
        const status = (optId === 'b') ? 'ok' : 'bug';
        steps.push({ line: 5, vars: { i: '終了', 'Temp[i]': '-', m }, arrName: 'Temp', arr: [...Temp], hiIdx: -1, out: [String(m)], note: `最終結果 ${m} を表示（期待値: -1）`, status });
        return steps;
      }
    },

    {
      id: 'freq_hist',
      short: '② 配列で度数集計',
      title: 'テスト点数 [65, 82, 68, 100] を10点刻みで集計',
      goal: '期待状態：Count[6]=2, Count[8]=1, Count[10]=1（Countの添字は0〜10）',
      point: '10点階級は「整数商 ÷ 10」。100点が入ると添字10まで必要になり、+1などズレると配列範囲外で即クラッシュ！',
      chId: 'q3-02',
      options: [
        { id: 'a', label: '[ア] Score[i] ÷ 10', isCorrect: true, bugKind: 'ok',
          diag: '✅ 正解！65÷10=6, 82÷10=8, 68÷10=6, 100÷10=10 で、100点までエラーなく綺麗に集計できた！' },
        { id: 'b', label: '[ア] Score[i] % 10', isCorrect: false, bugKind: 'logic',
          diag: '📉 演算子ミス！%（余り）を使ったせいで、10の位ではなく「1の位（5, 2, 8, 0）」を集計してしまった！' },
        { id: 'c', label: '[ア] Score[i] ÷ 10 + 1', isCorrect: false, bugKind: 'crash',
          diag: '💥 配列範囲外エラー（IndexError）！100点のとき k = 10 + 1 = 11 になり、存在しない Count[11] にアクセスして強制停止！' },
        { id: 'd', label: '[ア] Score[i]', isCorrect: false, bugKind: 'crash',
          diag: '💥 配列範囲外エラー！点数そのもの（65）を添字にしたため、最初の1人目で Count[65] にアクセスして即クラッシュ！' }
      ],
      getLines(optId) {
        const expr = { a: 'Score[i] ÷ 10', b: 'Score[i] % 10', c: 'Score[i] ÷ 10 + 1', d: 'Score[i]' }[optId];
        return [
          'Score ← [65, 82, 68, 100]',
          'Count ← [0,0,0,0,0,0,0,0,0,0,0]  // 添字0〜10',
          'i を 0 から 3 まで 1 ずつ増やしながら：',
          `  k ← {{${expr}}}`,
          '  Count[k] ← Count[k] + 1',
          '表示する(Count)'
        ];
      },
      simulate(optId) {
        const Score = [65, 82, 68, 100];
        const Count = Array(11).fill(0);
        const steps = [];
        steps.push({ line: 1, vars: { i: '-', 'Score[i]': '-', k: '-' }, arrName: 'Count[0..10]', arr: [...Count], hiIdx: -1, out: [], note: 'Count（添字0〜10）をすべて0で初期化' });
        for (let i = 0; i < Score.length; i++) {
          const sc = Score[i];
          const k = optId === 'a' ? Math.floor(sc / 10) : optId === 'b' ? (sc % 10) : optId === 'c' ? (Math.floor(sc / 10) + 1) : sc;
          steps.push({ line: 3, vars: { i, 'Score[i]': sc, k }, changed: ['i', 'Score[i]', 'k'], arrName: 'Count[0..10]', arr: [...Count], hiIdx: k >= 0 && k < 11 ? k : -1, out: [], note: `i=${i}: Score[${i}]=${sc} → 添字 k = ${k}` });
          if (k < 0 || k >= Count.length) {
            steps.push({
              line: 4, isErr: true, errIdx: -1, status: 'bug',
              vars: { i, 'Score[i]': sc, k: `${k} (範囲外!)` }, changed: ['k'],
              arrName: 'Count[0..10]', arr: [...Count], hiIdx: -1,
              out: [`💥 ERROR: Count[${k}] は存在しません（有効添字 0〜10）`],
              note: `Count[${k}] にアクセスしようとして配列範囲外エラーで異常終了！`
            });
            return steps;
          }
          Count[k]++;
          steps.push({ line: 4, vars: { i, 'Score[i]': sc, k }, arrName: 'Count[0..10]', arr: [...Count], hiIdx: k, out: [], note: `Count[${k}] を +1 して ${Count[k]} に更新` });
        }
        const summary = Count.map((v, idx) => v > 0 ? `[${idx}]=${v}` : null).filter(Boolean).join(', ');
        steps.push({ line: 5, status: optId === 'a' ? 'ok' : 'bug', vars: { i: '終了', 'Score[i]': '-', k: '-' }, arrName: 'Count[0..10]', arr: [...Count], hiIdx: -1, out: [`集計結果: ${summary}`], note: optId === 'a' ? '期待通りの度数分布が完成！' : 'エラーは出ないが、階級ではない場所に加算されてしまった！' });
        return steps;
      }
    },

    {
      id: 'greedy_coin',
      short: '③ 硬貨・貪欲法(÷と%)',
      title: '780円を硬貨 [500, 100, 50, 10] で最小枚数に両替',
      goal: '期待出力：合計 7枚（500×1, 100×2, 50×1, 10×3）',
      point: '「枚数(商 ÷)を取ってから、残額を余り(%)で上書き」の順番が命！逆に書くと上書き後の小さい数で割って枚数0になる。',
      chId: 'q3-02',
      options: [
        { id: 'a', label: '[ア] cnt←rem÷Coin[i]  [イ] rem←rem%Coin[i]', isCorrect: true, bugKind: 'ok',
          diag: '✅ 正解！まず整数商(÷)で枚数を確定し、次に余り(%)で残額を更新する王道パターン。合計7枚でピッタリ！' },
        { id: 'b', label: '[ア] rem←rem%Coin[i]  [イ] cnt←rem÷Coin[i]', isCorrect: false, bugKind: 'logic',
          diag: '📉 代入順逆バグ！先に rem を余りで上書きしたせいで、常に Coin[i] より小さい残額を割ることになり、全硬貨の枚数が 0枚 になった！' },
        { id: 'c', label: '[ア] cnt←rem÷Coin[i]  [イ] rem←rem (更新なし)', isCorrect: false, bugKind: 'logic',
          diag: '📉 残額更新忘れバグ！rem がずっと 780円 のままなので、各硬貨ごとに780円分まるごと数えて合計 101枚 になってしまった！' },
        { id: 'd', label: '[ア] cnt←rem%Coin[i]  [イ] rem←rem÷Coin[i]', isCorrect: false, bugKind: 'logic',
          diag: '📉 ÷と%の取り違え！枚数 cnt に「280」などの余り金額が入り、残額が激減して完全に崩壊した！' }
      ],
      getLines(optId) {
        const map = {
          a: ['cnt ← rem ÷ Coin[i]', 'rem ← rem % Coin[i]'],
          b: ['rem ← rem % Coin[i]', 'cnt ← rem ÷ Coin[i]'],
          c: ['cnt ← rem ÷ Coin[i]', '// rem を更新し忘れ！'],
          d: ['cnt ← rem % Coin[i]', 'rem ← rem ÷ Coin[i]']
        }[optId];
        return [
          'Coin ← [500, 100, 50, 10], rem ← 780, total ← 0',
          'i を 0 から 3 まで 1 ずつ増やしながら：',
          `  {{${map[0]}}}`,
          `  {{${map[1]}}}`,
          '  total ← total + cnt',
          '表示する("合計 " + total + "枚")'
        ];
      },
      simulate(optId) {
        const Coin = [500, 100, 50, 10];
        let rem = 780, total = 0, cnt = 0;
        const used = [0, 0, 0, 0];
        const steps = [];
        steps.push({ line: 0, vars: { i: '-', rem, cnt: '-', total }, arrName: '各硬貨の枚数', arr: [...used], hiIdx: -1, out: [], note: '残額 780円・合計枚数 0 でスタート' });
        for (let i = 0; i < Coin.length; i++) {
          const c = Coin[i];
          if (optId === 'a') {
            cnt = Math.floor(rem / c);
            steps.push({ line: 2, vars: { i, rem, cnt, total }, changed: ['i', 'cnt'], arrName: '各硬貨の枚数', arr: [...used], hiIdx: i, out: [], note: `${c}円玉: ${rem} ÷ ${c} = ${cnt}枚` });
            rem = rem % c;
            steps.push({ line: 3, vars: { i, rem, cnt, total }, changed: ['rem'], arrName: '各硬貨の枚数', arr: [...used], hiIdx: i, out: [], note: `残額を余り ${rem}円 に更新` });
          } else if (optId === 'b') {
            const old = rem;
            rem = rem % c;
            steps.push({ line: 2, vars: { i, rem, cnt, total }, changed: ['i', 'rem'], arrName: '各硬貨の枚数', arr: [...used], hiIdx: i, out: [], note: `先に上書き！${old} % ${c} → rem = ${rem}円` });
            cnt = Math.floor(rem / c);
            steps.push({ line: 3, vars: { i, rem, cnt, total }, changed: ['cnt'], arrName: '各硬貨の枚数', arr: [...used], hiIdx: i, out: [], note: `小さい残額 ${rem} ÷ ${c} = 0枚になってしまう！` });
          } else if (optId === 'c') {
            cnt = Math.floor(rem / c);
            steps.push({ line: 2, vars: { i, rem, cnt, total }, changed: ['i', 'cnt'], arrName: '各硬貨の枚数', arr: [...used], hiIdx: i, out: [], note: `${c}円玉: ${rem} ÷ ${c} = ${cnt}枚` });
            steps.push({ line: 3, vars: { i, rem, cnt, total }, arrName: '各硬貨の枚数', arr: [...used], hiIdx: i, out: [], note: `rem が ${rem}円 のまま減っていない！` });
          } else {
            const old = rem;
            cnt = rem % c;
            steps.push({ line: 2, vars: { i, rem, cnt, total }, changed: ['i', 'cnt'], arrName: '各硬貨の枚数', arr: [...used], hiIdx: i, out: [], note: `余り ${old} % ${c} = ${cnt} を枚数に入れてしまった！` });
            rem = Math.floor(rem / c);
            steps.push({ line: 3, vars: { i, rem, cnt, total }, changed: ['rem'], arrName: '各硬貨の枚数', arr: [...used], hiIdx: i, out: [], note: `商 ${old} ÷ ${c} = ${rem} が残額に！` });
          }
          used[i] = cnt;
          total += cnt;
          steps.push({ line: 4, vars: { i, rem, cnt, total }, changed: ['total'], arrName: '各硬貨の枚数', arr: [...used], hiIdx: i, out: [], note: `total に ${cnt} を加算 → 計 ${total}枚` });
        }
        steps.push({ line: 5, status: optId === 'a' ? 'ok' : 'bug', vars: { i: '終了', rem, cnt, total }, arrName: '各硬貨の枚数', arr: [...used], hiIdx: -1, out: [`合計 ${total}枚（残額 ${rem}円）`], note: `終了！期待出力は「合計 7枚（残額 0円）」` });
        return steps;
      }
    },

    {
      id: 'off_by_one',
      short: '④ ループ境界(範囲外)',
      title: '隣り合う要素の差 Data[i+1] - Data[i] を全出力',
      goal: '期待出力：5, -2, 7（要素数4の配列 Data=[10, 15, 13, 20]）',
      point: '中で Data[i+1] を使うなら、i の上限は「最終添字よりさらに1小さい（要素数 - 2）」で止めないと範囲外エラー！',
      chId: 'q3-01',
      options: [
        { id: 'a', label: '[ア] 0 から 要素数 - 1 (0〜3)', isCorrect: false, bugKind: 'crash',
          diag: '💥 オフバイワン範囲外エラー！i=3 のとき Data[3+1] = Data[4] を読もうとして配列の枠外へ飛び出しクラッシュ！' },
        { id: 'b', label: '[ア] 0 から 要素数 - 2 (0〜2)', isCorrect: true, bugKind: 'ok',
          diag: '✅ 正解！i=0,1,2 の3回だけ回すことで、(0と1)(1と2)(2と3) の3組すべてを安全に計算できた！' },
        { id: 'c', label: '[ア] 1 から 要素数 - 1 (1〜3)', isCorrect: false, bugKind: 'crash',
          diag: '💥 先頭スキップ＆範囲外エラー！1始まりと混同して最初の差(15-10)を飛ばした上、i=3 で Data[4] 参照エラー！' },
        { id: 'd', label: '[ア] 0 から 要素数 - 3 (0〜1)', isCorrect: false, bugKind: 'logic',
          diag: '📉 1回足りないバグ！エラーは出ないけど、最後の組 Data[3]-Data[2] (=7) を計算せず終わってしまった！' }
      ],
      getLines(optId) {
        const rng = { a: '0 から 要素数 - 1', b: '0 から 要素数 - 2', c: '1 から 要素数 - 1', d: '0 から 要素数 - 3' }[optId];
        return [
          'Data ← [10, 15, 13, 20]  // 要素数=4, 添字0〜3',
          `i を {{${rng}}} まで 1 ずつ増やしながら：`,
          '  diff ← Data[i + 1] - Data[i]',
          '  表示する(diff)'
        ];
      },
      simulate(optId) {
        const Data = [10, 15, 13, 20];
        const cfg = { a: [0, 3], b: [0, 2], c: [1, 3], d: [0, 1] }[optId];
        const steps = [];
        const out = [];
        steps.push({ line: 0, vars: { i: '-', 'i+1': '-', diff: '-' }, arrName: 'Data[0..3]', arr: [...Data], hiIdx: -1, out: [], note: '要素数4（添字 0, 1, 2, 3）の配列を準備' });
        for (let i = cfg[0]; i <= cfg[1]; i++) {
          if (i + 1 >= Data.length) {
            steps.push({
              line: 2, isErr: true, status: 'bug',
              vars: { i, 'i+1': `${i + 1} (範囲外!)`, diff: 'ERROR' }, changed: ['i', 'i+1'],
              arrName: 'Data[0..3]', arr: [...Data], hiIdx: i,
              out: [...out, `💥 ERROR: Data[${i + 1}] は存在しません！`],
              note: `i=${i} のとき Data[${i + 1}] にアクセスして配列範囲外エラー！`
            });
            return steps;
          }
          const diff = Data[i + 1] - Data[i];
          steps.push({ line: 2, vars: { i, 'i+1': i + 1, diff }, changed: ['i', 'i+1', 'diff'], arrName: 'Data[0..3]', arr: [...Data], hiIdx: i + 1, out: [...out], note: `Data[${i + 1}](${Data[i + 1]}) - Data[${i}](${Data[i]}) = ${diff}` });
          out.push(String(diff));
          steps.push({ line: 3, vars: { i, 'i+1': i + 1, diff }, arrName: 'Data[0..3]', arr: [...Data], hiIdx: i + 1, out: [...out], note: `${diff} を出力` });
        }
        steps.push({ line: 1, status: optId === 'b' ? 'ok' : 'bug', vars: { i: '終了', 'i+1': '-', diff: '-' }, arrName: 'Data[0..3]', arr: [...Data], hiIdx: -1, out: [...out], note: `ループ終了！出力は [${out.join(', ')}]（期待: [5, -2, 7]）` });
        return steps;
      }
    },

    {
      id: 'double_loop',
      short: '⑤ 二重ループ総当たり',
      title: '4チーム [A, B, C, D] の総当たり全6試合を重複なく数える',
      goal: '期待出力：6試合（A-B, A-C, A-D, B-C, B-D, C-D）',
      point: '重複なしのペア(i, j)は「j を i + 1 から」始める！選択ソートや総当たり戦で共テ超頻出の二重ループ形。',
      chId: 'q3-01',
      options: [
        { id: 'a', label: '[ア] j を i + 1 から 3 まで', isCorrect: true, bugKind: 'ok',
          diag: '✅ 正解！常に i < j となるため、自分自身との対戦も逆順重複もなく、4×3÷2 = 6試合ピッタリ！' },
        { id: 'b', label: '[ア] j を i から 3 まで', isCorrect: false, bugKind: 'logic',
          diag: '📉 自分と対戦バグ！i == j のとき（A vs A など4試合）まで数えてしまい、合計 10試合 になった！' },
        { id: 'c', label: '[ア] j を 0 から 3 まで', isCorrect: false, bugKind: 'logic',
          diag: '📉 全重複バグ！自分対戦＋「A vs B」と「B vs A」の両方を数えてしまい、4×4 = 16試合 になった！' },
        { id: 'd', label: '[ア] j を 1 から 3 まで', isCorrect: false, bugKind: 'logic',
          diag: '📉 固定開始バグ！i=1以降は B vs B や C vs B の重複が発生し、4×3 = 12試合 になった！' }
      ],
      getLines(optId) {
        const inner = { a: 'j を i + 1 から 3 まで', b: 'j を i から 3 まで', c: 'j を 0 から 3 まで', d: 'j を 1 から 3 まで' }[optId];
        return [
          'Team ← ["A", "B", "C", "D"], cnt ← 0',
          'i を 0 から 3 まで 1 ずつ増やしながら：',
          `  {{${inner}}} 1 ずつ増やしながら：`,
          '    cnt ← cnt + 1  // Team[i] vs Team[j]',
          '表示する("合計 " + cnt + "試合")'
        ];
      },
      simulate(optId) {
        const T = ['A', 'B', 'C', 'D'];
        let cnt = 0;
        const pairs = [];
        const steps = [];
        steps.push({ line: 0, vars: { i: '-', j: '-', pair: '-', cnt: 0 }, arrName: 'Team[0..3]', arr: [...T], hiIdx: -1, out: [], note: '4チームの総当たりカウント開始' });
        for (let i = 0; i < 4; i++) {
          const jStart = optId === 'a' ? i + 1 : optId === 'b' ? i : optId === 'c' ? 0 : 1;
          for (let j = jStart; j < 4; j++) {
            cnt++;
            const dup = (i === j) ? '⚠️自分対戦' : (i > j ? '⚠️重複' : '');
            const p = `${T[i]}-${T[j]}${dup}`;
            pairs.push(p);
            steps.push({
              line: 3, vars: { i, j, pair: `${T[i]} vs ${T[j]}`, cnt }, changed: ['j', 'pair', 'cnt'],
              arrName: 'Team[0..3]', arr: [...T], hiIdx: j,
              out: [pairs.join(', ')],
              note: `i=${i}(${T[i]}), j=${j}(${T[j]}) → ${cnt}試合目 ${dup}`
            });
          }
        }
        steps.push({ line: 4, status: optId === 'a' ? 'ok' : 'bug', vars: { i: '終了', j: '-', pair: '-', cnt }, arrName: 'Team[0..3]', arr: [...T], hiIdx: -1, out: [`合計 ${cnt}試合: ${pairs.join(', ')}`], note: `終了！期待は「合計 6試合」` });
        return steps;
      }
    },

    {
      id: 'binary_inf',
      short: '⑥ 二分探索(無限ループ)',
      title: '整列配列 [10, 20, 30, 40, 50, 60] から 60 を二分探索',
      goal: '期待出力：見つかった位置 = 5（A[5] = 60）',
      point: '中央 A[m] はすでにハズレと確認済み！必ず「l ← m + 1 / r ← m - 1」で中央を外さないと無限ループに落ちる！',
      chId: 'q3-03',
      options: [
        { id: 'a', label: '[ア] l ← m + 1  /  [イ] r ← m - 1', isCorrect: true, bugKind: 'ok',
          diag: '✅ 正解！たった3回の比較（m=2 → 4 → 5）で 60 の位置 [5] を確実に発見できた！' },
        { id: 'b', label: '[ア] l ← m  /  [イ] r ← m - 1', isCorrect: false, bugKind: 'infinite',
          diag: '♾️ 無限ループ検知ブレーカー発動！l=4, r=5 のとき m=(4+5)÷2=4 になり、l ← 4 のまま永遠に範囲が縮まらずフリーズした！' },
        { id: 'c', label: '[ア] r ← m - 1  /  [イ] l ← m + 1', isCorrect: false, bugKind: 'logic',
          diag: '📉 更新先が逆バグ！60 は A[m] より大きいのに左半分(r ← m-1)へ絞ってしまい、存在するはずの 60 を見失った！' },
        { id: 'd', label: '[ア] l ← m + 2  /  [イ] r ← m - 2', isCorrect: false, bugKind: 'logic',
          diag: '📉 飛ばしすぎバグ！m=4 の次に l=6 へ飛び越えてしまい、A[5]=60 をチェックせずに「見つからない」と誤判定！' }
      ],
      getLines(optId) {
        const map = {
          a: ['l ← m + 1', 'r ← m - 1'],
          b: ['l ← m', 'r ← m - 1'],
          c: ['r ← m - 1', 'l ← m + 1'],
          d: ['l ← m + 2', 'r ← m - 2']
        }[optId];
        return [
          'A ← [10,20,30,40,50,60], target ← 60, l ← 0, r ← 5',
          'l ≦ r の間繰り返す：',
          '  m ← (l + r) ÷ 2',
          '  もし A[m] == target ならば： 表示(m); 終了',
          `  そうでなくもし A[m] < target ならば： {{${map[0]}}}`,
          `  そうでなければ： {{${map[1]}}}`,
          '表示する("見つからない (-1)")'
        ];
      },
      simulate(optId) {
        const A = [10, 20, 30, 40, 50, 60];
        const target = 60;
        let l = 0, r = 5, loopCnt = 0;
        const steps = [];
        steps.push({ line: 0, vars: { l, r, m: '-', 'A[m]': '-', 回数: 0 }, arrName: 'A[0..5]', arr: [...A], hiIdx: -1, out: [], note: '探索範囲 l=0 〜 r=5 で target=60 を探す' });
        while (l <= r) {
          loopCnt++;
          if (loopCnt > 8) {
            steps.push({
              line: 4, isErr: true, status: 'bug',
              vars: { l, r, m: Math.floor((l + r) / 2), 'A[m]': A[Math.floor((l + r) / 2)], 回数: '♾️停止' },
              arrName: 'A[0..5]', arr: [...A], hiIdx: Math.floor((l + r) / 2),
              out: ['♾️ 無限ループ検知ブレーカー発動！l=4, r=5, m=4 を永遠に繰り返すため強制停止しました'],
              note: 'l ← m だと (4+5)÷2=4 で l が進まず永久ループ！必ず +1 が必要！'
            });
            return steps;
          }
          const m = Math.floor((l + r) / 2);
          steps.push({ line: 2, vars: { l, r, m, 'A[m]': A[m], 回数: loopCnt }, changed: ['m', 'A[m]', '回数'], arrName: 'A[0..5]', arr: [...A], hiIdx: m, out: [], note: `${loopCnt}回目: 中央 m=(${l}+${r})÷2=${m} → A[${m}]=${A[m]}` });
          if (A[m] === target) {
            steps.push({ line: 3, status: 'ok', vars: { l, r, m, 'A[m]': A[m], 回数: loopCnt }, arrName: 'A[0..5]', arr: [...A], hiIdx: m, out: [`🎉 発見！位置 m = ${m} (A[${m}] = 60)`], note: `一致！比較 ${loopCnt}回で発見して終了！` });
            return steps;
          } else if (A[m] < target) {
            if (optId === 'a') l = m + 1;
            else if (optId === 'b') l = m;
            else if (optId === 'c') r = m - 1;
            else l = m + 2;
            steps.push({ line: 4, vars: { l, r, m, 'A[m]': A[m], 回数: loopCnt }, changed: optId === 'c' ? ['r'] : ['l'], arrName: 'A[0..5]', arr: [...A], hiIdx: m, out: [], note: `${A[m]} < 60 なので更新 → 次の範囲 l=${l}, r=${r}` });
          } else {
            if (optId === 'c') l = m + 1;
            else if (optId === 'd') r = m - 2;
            else r = m - 1;
            steps.push({ line: 5, vars: { l, r, m, 'A[m]': A[m], 回数: loopCnt }, changed: optId === 'c' ? ['l'] : ['r'], arrName: 'A[0..5]', arr: [...A], hiIdx: m, out: [], note: `${A[m]} > 60 なので更新 → 次の範囲 l=${l}, r=${r}` });
          }
        }
        steps.push({ line: 6, status: 'bug', vars: { l, r, m: '-', 'A[m]': '-', 回数: loopCnt }, arrName: 'A[0..5]', arr: [...A], hiIdx: -1, out: ['見つからない (-1)'], note: `l(${l}) > r(${r}) で終了。60 が配列にあるのに見落とした！` });
        return steps;
      }
    }
  ];

  function formatCodeLine(raw) {
    return esc(raw).replace(/\{\{(.+?)\}\}/g, (_, inner) => `<span class="dncl-blank">${inner}</span>`);
  }

  function mountLab(mountEl, helpers) {
    if (!mountEl) return;
    injectStyle();
    const sfx = (helpers && typeof helpers.playSfx === 'function') ? helpers.playSfx : function () {};
    const burst = (helpers && typeof helpers.spawnBinaryBurst === 'function') ? helpers.spawnBinaryBurst : function () {};

    let prog = loadProgress();
    let scIdx = 0;
    let optId = SCENARIOS[0].options[0].id;
    let steps = SCENARIOS[0].simulate(optId);
    let stepIdx = 0;

    function recordAchievement(sc, opt) {
      const cur = prog[sc.id] || { ok: false, bug: false };
      let changed = false;
      if (opt.isCorrect && !cur.ok) { cur.ok = true; changed = true; burst(16); }
      if (!opt.isCorrect && !cur.bug) { cur.bug = true; changed = true; }
      prog[sc.id] = cur;
      if (changed) saveProgress(prog);
    }

    function render() {
      const sc = SCENARIOS[scIdx];
      const opt = sc.options.find(o => o.id === optId) || sc.options[0];
      const cur = steps[stepIdx] || steps[0];
      const lines = sc.getLines(opt.id);
      const isEnd = stepIdx >= steps.length - 1;

      const masteredCnt = SCENARIOS.filter(s => prog[s.id] && prog[s.id].ok).length;
      const bugCnt = SCENARIOS.filter(s => prog[s.id] && prog[s.id].bug).length;

      const pillsHtml = SCENARIOS.map((s, idx) => {
        const p = prog[s.id] || {};
        const badges = `${p.ok ? '✅' : ''}${p.bug ? '🐛' : ''}`;
        const cls = ['dncl-pill', idx === scIdx ? 'active' : '', (p.ok && p.bug) ? 'mastered' : ''].filter(Boolean).join(' ');
        return `<button type="button" class="${cls}" data-sc="${idx}">${badges || '💻'} ${esc(s.short)}</button>`;
      }).join('');

      const codeHtml = lines.map((ln, idx) => {
        const cls = ['dncl-line', idx === cur.line ? (cur.isErr ? 'is-err' : 'is-active') : ''].filter(Boolean).join(' ');
        return `<div class="${cls}"><span class="ln">${idx + 1}</span><span class="txt">${formatCodeLine(ln)}</span></div>`;
      }).join('');

      const optsHtml = sc.options.map((o, idx) => `
        <button type="button" class="dncl-opt ${o.id === opt.id ? 'selected' : ''}" data-opt="${o.id}">
          <span style="color:#c084fc;">[${idx + 1}]</span> ${esc(o.label)}
        </button>`).join('');

      const varKeys = Object.keys(cur.vars || {});
      const varsHtml = varKeys.map(k => {
        const chg = Array.isArray(cur.changed) && cur.changed.includes(k);
        return `<div class="dncl-var ${chg ? 'changed' : ''}"><span>${esc(k)}</span><b>${esc(cur.vars[k])}</b></div>`;
      }).join('');

      const arrHtml = Array.isArray(cur.arr) ? `
        <div style="font-family:var(--mono); font-size:0.72rem; color:#94a3b8; margin-top:4px;">${esc(cur.arrName || 'Array')}</div>
        <div class="dncl-arr-wrap">${cur.arr.map((v, i) => {
          const cls = ['dncl-arr-cell', i === cur.hiIdx ? (cur.isErr ? 'err' : 'hi') : ''].filter(Boolean).join(' ');
          return `<div class="${cls}"><span class="i">[${i}]</span><span class="v">${esc(v)}</span></div>`;
        }).join('')}</div>` : '';

      const histRows = steps.slice(0, stepIdx + 1).map((st, idx) => `
        <tr ${idx === stepIdx ? 'style="background:rgba(192,132,252,0.16);"' : ''}>
          <td>${idx}</td>
          <td>${st.line + 1}行</td>
          ${varKeys.map(k => `<td>${esc(st.vars[k])}</td>`).join('')}
        </tr>`).join('');

      let verdictHtml = '';
      if (isEnd) {
        const vCls = opt.isCorrect ? 'ok' : (opt.bugKind === 'crash' || opt.bugKind === 'infinite' ? 'bug' : 'warn');
        verdictHtml = `<div class="dncl-verdict ${vCls}">
          <div style="font-weight:900; margin-bottom:4px;">${opt.isCorrect ? 'PASS // 期待通りに完走！' : 'BUG DETECTED // バグ原因の診断'}</div>
          <div>${esc(opt.diag)}</div>
          <div style="margin-top:6px; padding-top:6px; border-top:1px dashed rgba(255,255,255,0.22); font-size:0.79rem;">💡 共テ鉄則：${esc(sc.point)}</div>
        </div>`;
      }

      mountEl.innerHTML = `<div class="dncl-wrap">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <span class="mono-label">// DNCL_DEBUG_LAB // 第3問 空欄バグ体験エンジン</span>
            <div style="font-size:0.98rem; font-weight:900; color:#fff;">${esc(sc.title)}</div>
            <div style="font-size:0.78rem; color:#94a3b8;">${esc(sc.goal)}</div>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <span class="badge b-good">✅ 正解 ${masteredCnt}/${SCENARIOS.length}</span>
            <span class="badge b-warn">🐛 バグ体験 ${bugCnt}/${SCENARIOS.length}</span>
          </div>
        </div>

        <div class="dncl-pills">${pillsHtml}</div>

        <div class="dncl-grid">
          <div class="dncl-panel">
            <div style="font-family:var(--mono); font-size:0.73rem; color:#c084fc; font-weight:800; margin-bottom:6px;">STEP 1: 空欄に入れる選択肢を選んで実行（わざと間違えてOK！）</div>
            <div class="dncl-code">${codeHtml}</div>
            <div class="dncl-choices">${optsHtml}</div>
            <div class="dncl-controls">
              <button type="button" class="ghost" data-act="prev" ${stepIdx === 0 ? 'disabled' : ''}>← 1行戻す</button>
              <button type="button" class="primary" data-act="next" ${isEnd ? 'disabled' : ''}>▶ 1行実行 (${stepIdx}/${steps.length - 1})</button>
              <button type="button" class="success" data-act="run" ${isEnd ? 'disabled' : ''}>⏩ 最後まで実行</button>
              <button type="button" class="ghost" data-act="reset">↺ 最初</button>
            </div>
            ${verdictHtml}
          </div>

          <div class="dncl-panel">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
              <span style="font-family:var(--mono); font-size:0.73rem; color:#00e5ff; font-weight:800;">STEP 2: ライブ変数ウォッチ ＆ トレース表</span>
              <span class="badge ${cur.isErr ? 'b-bad' : 'b-info'}">行 ${cur.line + 1} 実行中</span>
            </div>
            <div style="background:rgba(15,23,42,0.9); border-left:3px solid ${cur.isErr ? '#ff4d6d' : '#00e5ff'}; border-radius:7px; padding:7px 10px; font-size:0.82rem; color:#f1f5f9;">
              ${esc(cur.note)}
            </div>
            <div class="dncl-vars">${varsHtml}</div>
            ${arrHtml}
            <div class="dncl-out-box"><b>コンソール出力：</b>${cur.out && cur.out.length ? esc(cur.out.join(' / ')) : '（まだ出力なし）'}</div>
            <div class="dncl-hist-wrap">
              <table class="lec-tbl" style="min-width:300px; font-size:0.76rem;">
                <thead><tr><th>#</th><th>行</th>${varKeys.map(k => `<th>${esc(k)}</th>`).join('')}</tr></thead>
                <tbody>${histRows}</tbody>
              </table>
            </div>
          </div>
        </div>
      </div>`;

      mountEl.querySelectorAll('[data-sc]').forEach(btn => btn.addEventListener('click', () => {
        scIdx = Number(btn.getAttribute('data-sc'));
        optId = SCENARIOS[scIdx].options[0].id;
        steps = SCENARIOS[scIdx].simulate(optId);
        stepIdx = 0;
        sfx('blip');
        render();
      }));
      mountEl.querySelectorAll('[data-opt]').forEach(btn => btn.addEventListener('click', () => {
        optId = btn.getAttribute('data-opt');
        steps = SCENARIOS[scIdx].simulate(optId);
        stepIdx = 0;
        sfx('blip');
        render();
      }));
      mountEl.querySelectorAll('[data-act]').forEach(btn => btn.addEventListener('click', () => {
        const act = btn.getAttribute('data-act');
        if (act === 'prev') { stepIdx = Math.max(0, stepIdx - 1); sfx('blip'); }
        else if (act === 'next') {
          stepIdx = Math.min(steps.length - 1, stepIdx + 1);
          if (stepIdx === steps.length - 1) {
            recordAchievement(sc, opt);
            sfx(opt.isCorrect ? 'ok' : 'ng');
          } else sfx('blip');
        } else if (act === 'run') {
          stepIdx = steps.length - 1;
          recordAchievement(sc, opt);
          sfx(opt.isCorrect ? 'ok' : 'ng');
        } else if (act === 'reset') {
          stepIdx = 0; sfx('blip');
        }
        render();
      }));
    }

    render();
  }

  window.INFO_DNCL_LAB = {
    SCENARIOS,
    mount: mountLab
  };
})();

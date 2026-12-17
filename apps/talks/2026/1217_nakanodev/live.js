// FROM ZERO TO "INVITE" feat. Strudel
// 行にカーソルを置いて Cmd+/ でコメントを外し、Ctrl+Enter で反映する。全部止めるのは Ctrl+.
//
// Phase 4 Build-up（1 手順ごとに Ctrl+Enter）
//   1. oh を外す
//   2. Melody の 1 行目を戻し、2 行目を外す（1 行ずつ）
//   3. hh を *16 にする
//   4. Bass の 1 行目を lpf(1200) にする
//   5. hh を *32 にして、sd*16 を外す
// Phase 5 Drop（全部編集してから、小節の頭で Ctrl+Enter）
//   1. sd*16 を戻す
//   2. hh を *16 に戻す
//   3. Bass の 1 行目を戻し、2 行目を外す（1 行ずつ）
//   4. Chords を外す

setcpm(120/4) // 120 BPM、4/4 拍子（1 cycle = 1 小節）

// ── Drums ──
// $: sound("bd*4").bank("RolandTR909")
// $: sound("~ sd ~ sd").bank("RolandTR909")
// $: sound("hh*8").bank("RolandTR909").gain(0.4)
// $: sound("[~ oh]*4").bank("RolandTR909").gain(0.3)
// $: sound("sd*16").bank("RolandTR909").gain(0.3)

// ── Bass ──
// $: note("[~ c2]*4").sound("sawtooth").lpf(500).gain(0.5)
// $: note("<c2*8 ab1*8 eb2*8 bb1*8>").sound("sawtooth").lpf(1200).gain(0.5)

// ── Melody ──
// $: note("c5 eb5 g5 eb5 g5 bb5 g5 eb5").sound("sawtooth").lpf(2000).gain(0.25)
// $: note("c5 eb5 g5 eb5 g5 bb5 g5 eb5").sound("sawtooth").lpf(4000).room(0.4).delay(0.25).gain(0.3)

// ── Chords ──
// $: note("<[c4,eb4,g4] [c4,eb4,ab4] [eb4,g4,bb4] [d4,f4,bb4]>").sound("supersaw").lpf(2500).gain(0.2)

// ── "INVITE" ──
// S$: はソロ。1 行でも外すと、上のパートは全部止まる
// 楽譜の 1 小節 = 1 行（D メジャー、8 分音符 = 1、4 分 = @2、付点 4 分 = @3、2 分 = @4）。最後の ~ は 1 小節休み
// #region popo
const popo = `<
  [a4 a4@2 b4 a4 f#4 a4@2]
  [a4 a4@2 b4 a4 f#4 a4@2]
  [d4 d4 d4 e4 f#4@3 d4]
  [f#4@3 a4 a4@4]
  [d4 d4 d4 e4 f#4@4]
  [d4 d4 d4 e4 f#4@4]
  [e4 e4 e4 d4 e4@2 f#4@2]
  [a4 g4 f#4 e4]
  [a4 a4@2 b4 a4 f#4 a4@2]
  [a4 a4@2 b4 a4 f#4 e4@2]
  d4
  ~
>`
// #endregion popo
// Ctrl+. で止めてから、上から 1 行ずつ外す。止めると 1 小節目から数え直すので、最初の 12 小節（24 秒）が Build-up になる
// S$: sound("bd*4").bank("RolandTR909")
// S$: sound("hh*8").bank("RolandTR909").gain(0.4)
// S$: note("<d2!2 b1!2 g1!2 a1!2 d2!3 ~>").struct("[~ x]*4").sound("sawtooth").lpf(800).gain(0.5)
// S$: sound("<~!8 sd*4 sd*8 sd*16 sd*32 ~!24>").bank("RolandTR909").gain(0.3)
// ↓ 12 小節目までに外せば、13 小節目ちょうどに 1 小節目から鳴る
// S$: note(popo).mask("<0!12 1!24>").sound("square").gain(0.3)
// S$: note(popo).add(note(12)).sound("sawtooth").lpf(3000).delay(0.25).room(0.3).gain(0.15)

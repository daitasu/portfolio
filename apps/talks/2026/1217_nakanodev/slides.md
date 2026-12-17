---
theme: ../../themes/daitasu
colorSchema: dark
themeConfig:
  palette: navy
title: 'FROM ZERO TO "INVITE" feat. Strudel'
description: "2026年12月17日 「中野.dev#1」における登壇資料です。"
talk:
  date: "2026-12-17"
  event: "中野.dev#1"
  eventUrl: ""
fonts:
  sans: Zen Kaku Gothic New
  mono: JetBrains Mono
  weights: "300,400,500,700"
layout: cover
dino: /dj-dino.webp
---

# FROM ZERO TO "INVITE"<br>feat. Strudel
<div>
  <span class="cover-eyebrow">中野.dev#1 ・ 2026.12.17</span>
  <span class="cover-by">@daitasu</span>
</div>

<style>
/* アイコンは背景が黒の画像。screen で重ねて、黒いところを表紙の色になじませる */
:global(.slidev-layout.cover .dino-img) {
  height: 21rem !important;
  bottom: 1rem !important;
  right: 1rem !important;
  mix-blend-mode: screen;
}
</style>

<!--
- 無音のまま始める。表紙と自己紹介で 30 秒以内
- 事前準備: strudel.cc に live.js を貼り、Ctrl+Enter を 1 回押して音声を有効にしておく（音は出ない）
-->

---
layout: intro
---

<div class="flex items-center gap-12">
  <img src="https://avatars.githubusercontent.com/u/28728602" class="w-40 h-40 rounded-full" />
  <div class="text-xl space-y-2">
    <h2 class="!text-2xl">@daitasu</h2>
    <p>Love: TypeScript, Onsen, Kids</p>
    <p>地域コミュニティ主催：<a href="https://tachikawaany.connpass.com/" target="_blank">Tachikawa.any</a> ／ <a href="https://gotanda--ts.connpass.com/" target="_blank">五反田.ts</a></p>
  </div>
</div>

---
title: 中野.dev さん、初イベントおめでとうございます！
---

<NakanoHanabi />

<!--
- ここは全力で明るく。文字が出そろうまで約 3 秒。拍手をもらってから次へ
- 花火は表示している間ずっと続く。連発（スターマイン）は約 10 秒ごと
-->

---

# 中野といえば…

<div class="grid grid-cols-2 gap-6 mt-2 trivia">
<div v-click class="card">
<figure>
  <img :src="$public('/inuyashiki.webp')" alt="中野区役所前にある、犬屋敷を伝える 5 頭の犬の像" />
  <figcaption>写真：中野区観光協会「中野の犬屋敷」</figcaption>
</figure>
<h3>中野駅のあたりは、江戸時代の「犬屋敷」</h3>

- 約 100 ha に、最盛期は 10 万頭以上
- 年間の経費は、今のお金で約 122 億円

</div>
<div v-click class="card">
<figure>
  <img :src="$public('/tsukemen.webp')" alt="つけ汁と麺が別の器に盛られた、つけ麺" />
  <figcaption>写真はイメージ：Douglas Perkins（CC0）</figcaption>
</figure>
<h3>つけ麺は中野生まれ</h3>

- 1955 年、「大勝軒」の「特製もりそば」が始まり
- その店は、今も中野で営業している

</div>
</div>

<p class="src">出典：中野区報 2024 年 2 月 20 日号、中野区教育委員会「中野の犬屋敷」説明板、文藝春秋「『つけ麺』誕生 70 周年」</p>

<!--
- 「中野といえば？」と会場に振ってからクリック
- 犬屋敷: 5 代将軍綱吉の「生類憐みの令」で、野犬を保護した施設。元禄 8（1695）年から 15 年間続いた。像は中野区役所の前にある
- 数字の出どころ: 説明板（中野区教育委員会）「敷地は約三十万坪（百ヘクタール）」「最盛期には十万頭以上」。中野区報 2024/2/20 号「お囲いの1年間の総経費は約122億5,000万円」。区報には「30万頭の犬が飼育されていたという記録も」ともある
- つけ麺: 文藝春秋（北尾トロ、2025/2/14）「つけ麺が初めてメニューとして提供されたのは1955年4月1日。現在も営業を続ける『大勝軒』（中野区中野）」。考案は当時店長の山岸一雄さん
- つけ麺の写真は大勝軒のものではない（権利の自由な写真を使った）
-->

---
layout: center
class: today
---

# 今日は Strudel で<br>音楽をつくります

<div class="today-notes" aria-hidden="true">
<SketchDefs />
<svg class="sk" viewBox="0 0 980 552">
<defs>
<g id="nt-8"><ellipse class="nt-head" cx="-9" cy="26" rx="11.5" ry="8.5" transform="rotate(-22 -9 26)" /><path d="M2 23 V-31 C5 -16 23 -13 17 8" /></g>
<g id="nt-4"><ellipse class="nt-head" cx="-9" cy="26" rx="11.5" ry="8.5" transform="rotate(-22 -9 26)" /><path d="M2 23 V-31" /></g>
<g id="nt-2"><ellipse class="nt-head" cx="-26" cy="26" rx="11.5" ry="8.5" transform="rotate(-22 -26 26)" /><ellipse class="nt-head" cx="18" cy="18" rx="11.5" ry="8.5" transform="rotate(-22 18 18)" /><path d="M-15 23 V-26 L29 -34 V15 M-15 -14 L29 -22" /></g>
</defs>
<g class="sk-ink nt-ink" filter="url(#sketch)">
<g transform="translate(140 138) rotate(-12) scale(1.15)"><use href="#nt-2" class="nt-bob" style="--d: -0.4s" /></g>
<g transform="translate(338 92) rotate(10) scale(0.9)"><use href="#nt-8" class="nt-bob" style="--d: -2.1s" /></g>
<g transform="translate(648 84) rotate(-8)"><use href="#nt-4" class="nt-bob" style="--d: -1.3s" /></g>
<g transform="translate(842 160) rotate(14) scale(1.2)"><use href="#nt-8" class="nt-bob nt-hot" style="--d: -3s" /></g>
<g transform="translate(104 372) rotate(8)"><use href="#nt-8" class="nt-bob" style="--d: -1.8s" /></g>
<g transform="translate(300 452) rotate(-10) scale(0.9)"><use href="#nt-4" class="nt-bob" style="--d: -0.9s" /></g>
<g transform="translate(700 446) rotate(6) scale(1.1)"><use href="#nt-2" class="nt-bob" style="--d: -2.6s" /></g>
<g transform="translate(884 356) rotate(-14) scale(0.9)"><use href="#nt-4" class="nt-bob" style="--d: -3.4s" /></g>
<path d="M226 236 l-16 -7 M224 258 l-18 2 M756 300 l17 6 M758 278 l18 -3 M482 126 v-15 M508 128 l5 -13" />
</g>
</svg>
</div>

<!--
- 一言だけ。「スライドではなく、コードで音を鳴らします」
-->

---

# Strudel とは？

<div class="terms lineage">
<div class="card">
<h3>TidalCycles</h3>

- コードを書き換えながら音楽を鳴らす、**ライブコーディング環境**
- **Haskell** 製。音は SuperCollider と組み合わせて鳴らす

</div>
<div class="lineage-arrow" aria-hidden="true">
<svg viewBox="0 0 24 30" width="24" height="30"><path d="M12 2 V26 M4 18 L12 27 L20 18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
</div>
<div class="card">
<h3>Strudel</h3>

- TidalCycles の **JavaScript** 版（2022 年〜）
- **ブラウザ**だけで動く。[strudel.cc](https://strudel.cc/) を開けば、インストール不要

</div>
</div>

<p class="mt-5 text-xl">書き換えて <b>Ctrl+Enter</b> を押すと、曲を止めずに音が変わる</p>

<!--
- TidalCycles を知らない前提で、左から順に話す。「Haskell と SuperCollider を入れる代わりに、ブラウザを開くだけ」
- 今日の操作は「Cmd+/ でコメントを外して Ctrl+Enter」だけ、と宣言する
-->

---

# 音楽づくりの基本について

<div class="grid grid-cols-2 gap-6 terms">
<div class="card">
<h3>パート：何が鳴るか</h3>

- **Drums**：キック（バスドラム）、スネア、ハイハット。リズムを刻む
- **Bass**：低い音。曲の土台になる
- **Melody**：耳に残る主旋律
- **Chords**：同時に鳴らす和音

</div>
<div class="card">
<h3>展開：いつ盛り上げるか</h3>

- **Build-up**：サビ前の溜め。音を細かく、高くしていく
- **Drop**：一番の盛り上がり。J-POP のサビにあたる

</div>
</div>

<p class="tempo">今日のテンポは 120 BPM（1 分間に 120 拍）。4 拍で 1 小節、1 小節は 2 秒。コードでは <code>setcpm(120/4)</code></p>

<!--
- 30 秒で。前半はパートを 1 つずつ足し、後半は展開を作る、とだけ伝える
- Build-up と Drop は楽器ではなく「場面」の名前、と一言添える
- ここからブラウザも映す。live.js はすべてコメントアウト済み
- 話し終わる前にキックを入れてよい（次のスライドの 1 行目）
-->

---

# Phase 1 ・ Kick & Drums

```js
$: sound("bd*4").bank("RolandTR909")
$: sound("~ sd ~ sd").bank("RolandTR909")
$: sound("hh*8").bank("RolandTR909").gain(0.4)
```

<div class="tight text-lg mt-4">

- `sound("bd")` で音を鳴らす。`.bank()` で音色を TR-909 にそろえる
- `*4` は 1 小節に 4 回。`~` は休符
- `$:` 1 行が 1 パート。行ごとに同時に鳴る

</div>

<!--
00:00〜02:00
1. bd → Ctrl+Enter。4 つ打ちが鳴る
2. sd → 2・4 拍目
3. hh → 8 分刻み
-->

---

# Drums の単語帳

<div class="vocab">
<section>
<h3>音の名前 <code>sound("…")</code></h3>
<dl>
<div><dt>bd</dt><dd>キック</dd></div>
<div><dt>sd</dt><dd>スネア</dd></div>
<div><dt>hh</dt><dd>ハイハット</dd></div>
<div><dt>oh</dt><dd>開いたハイハット</dd></div>
<div><dt>cp</dt><dd>クラップ</dd></div>
<div><dt>rim</dt><dd>リムショット</dd></div>
<div><dt>lt mt ht</dt><dd>タム（低・中・高）</dd></div>
<div><dt>cr</dt><dd>クラッシュ</dd></div>
<div><dt>rd</dt><dd>ライド</dd></div>
</dl>
</section>
<section>
<h3>ドラムマシン <code>.bank("…")</code></h3>
<dl>
<div><dt>RolandTR909</dt></div>
<div><dt>RolandTR808</dt></div>
<div><dt>RolandTR707</dt></div>
<div><dt>AkaiLinn</dt></div>
<div><dt>RhythmAce</dt></div>
<div><dt>ViscoSpaceDrum</dt></div>
</dl>
</section>
<section>
<h3>リズムの記号</h3>
<dl>
<div><dt>bd*4</dt><dd>4 回くり返す</dd></div>
<div><dt>~</dt><dd>休み</dd></div>
<div><dt>[bd bd] sd</dt><dd>1 つ分に詰める</dd></div>
<div><dt>&lt;bd cp&gt;</dt><dd>小節ごとに交代</dd></div>
<div><dt>bd(3,8)</dt><dd>8 つのうち 3 つを均等に</dd></div>
<div><dt>hh*8?</dt><dd>ときどき抜ける</dd></div>
<div><dt>bd*2, hh*4</dt><dd>同時に鳴らす</dd></div>
<div><dt>hh:2</dt><dd>別のサンプル</dd></div>
</dl>
</section>
</div>

<!--
- 音は鳴らしたまま見せる。全部は読まず、2、3 個だけ指さして「こう書くとこう変わる」と伝える
- TR-909 はテクノ、TR-808 はヒップホップでよく聞く音、と一言
-->

---

# Phase 2 ・ Bass

```js
$: note("[~ c2]*4").sound("sawtooth").lpf(500).gain(0.5)
```

<div class="tight text-lg mt-4">

- `note()` で音程を決める。`c2` は低いド
- `sound("sawtooth")` はノコギリ波のシンセ
- `[~ c2]` は 1 拍を 2 つに分けて、後ろだけ鳴らす（裏拍）
- `lpf(500)` は 500 Hz より上を削って、こもった低音にする

</div>

<!--
02:00〜04:00
- Bass の 1 行目だけ外す（2 行目は Drop 用）
- キックと交互に鳴るのを聞かせる
-->

---

# Bass の単語帳

<div class="vocab">
<section>
<h3>音の高さ <code>note("…")</code></h3>
<dl>
<div><dt>c2</dt><dd>音名 + オクターブ</dd></div>
<div><dt>c2 eb2 g2</dt><dd>並べると順に鳴る</dd></div>
<div><dt>48 52 55</dt><dd>数字でも書ける</dd></div>
<div><dt>n("0 2 4").scale("C:minor")</dt><dd>音階の何番目か</dd></div>
</dl>
</section>
<section>
<h3>音を加工する</h3>
<dl>
<div><dt>.lpf(500)</dt><dd>高い音を削る</dd></div>
<div><dt>.hpf(300)</dt><dd>低い音を削る</dd></div>
<div><dt>.gain(0.5)</dt><dd>音量</dd></div>
<div><dt>.distort(2)</dt><dd>歪ませる</dd></div>
<div><dt>.attack(0.1)</dt><dd>ゆっくり立ち上げる</dd></div>
<div><dt>.release(0.3)</dt><dd>余韻を残す</dd></div>
</dl>
</section>
<section>
<h3>値もパターンにできる</h3>
<dl>
<div><dt>.lpf("&lt;400 800 1600&gt;")</dt><dd>小節ごとに変える</dd></div>
<div><dt>.gain("[0.3 1]*4")</dt><dd>強弱をつける</dd></div>
<div><dt>.lpf(sine.range(300, 2000).slow(4))</dt><dd>なめらかに揺らす</dd></div>
</dl>
</section>
</div>

<!--
- 音は鳴らしたまま見せる。全部は読まず、2、3 個だけ指さして「こう書くとこう変わる」と伝える
-->

---

# Phase 3 ・ Melody

```js
$: note("c5 eb5 g5 eb5 g5 bb5 g5 eb5").sound("sawtooth").lpf(2000).gain(0.25)
```

<div class="tight text-lg mt-4">

- 音名 + オクターブで書く。`eb5` は E♭
- 8 音を並べると、1 小節を 8 等分して鳴らす
- ド・ミ♭・ソ・シ♭ だけで Cm7 の響きになる

</div>

<!--
04:00〜06:00
- Melody の 1 行目だけ外す
-->

---

# Melody の単語帳

<div class="vocab">
<section>
<h3>ドレミ <code>note("…")</code></h3>
<dl>
<div><dt>c</dt><dd>ド</dd></div>
<div><dt>d</dt><dd>レ</dd></div>
<div><dt>e</dt><dd>ミ</dd></div>
<div><dt>f</dt><dd>ファ</dd></div>
<div><dt>g</dt><dd>ソ</dd></div>
<div><dt>a</dt><dd>ラ</dd></div>
<div><dt>b</dt><dd>シ</dd></div>
<div><dt>c#</dt><dd>半音上（♯）</dd></div>
<div><dt>eb</dt><dd>半音下（♭）</dd></div>
<div><dt>c4 c5</dt><dd>数字が 1 増えると 1 オクターブ上</dd></div>
</dl>
</section>
<section>
<h3>音色 <code>sound("…")</code></h3>
<dl>
<div><dt>sine</dt><dd>丸い</dd></div>
<div><dt>triangle</dt><dd>やわらかい</dd></div>
<div><dt>square</dt><dd>ピコピコ</dd></div>
<div><dt>sawtooth</dt><dd>鋭い</dd></div>
<div><dt>supersaw</dt><dd>分厚い</dd></div>
<div><dt>piano</dt><dd>ピアノ</dd></div>
<div><dt>gm_xylophone</dt><dd>木琴</dd></div>
<div><dt>gm_voice_oohs</dt><dd>コーラス</dd></div>
<div><dt>gm_synth_strings_1</dt><dd>ストリングス</dd></div>
</dl>
</section>
<section>
<h3>長さ・重ね方・響き</h3>
<dl>
<div><dt>c5@3 eb5</dt><dd>3 つ分のばす</dd></div>
<div><dt>c5!2 eb5</dt><dd>2 回くり返す</dd></div>
<div><dt>[c5,eb5,g5]</dt><dd>同時に鳴らす（和音）</dd></div>
<div><dt>.room(0.5)</dt><dd>残響</dd></div>
<div><dt>.delay(0.25)</dt><dd>やまびこ</dd></div>
<div><dt>.vib(4)</dt><dd>ビブラート</dd></div>
<div><dt>.crush(4)</dt><dd>音を粗くする</dd></div>
</dl>
</section>
</div>

<!--
- 音は鳴らしたまま見せる。全部は読まず、2、3 個だけ指さして「こう書くとこう変わる」と伝える
- sound を書かずに note だけ書くと、triangle で鳴る
-->

---

# Phase 4 ・ Build-up（サビ前の溜め）

```js
$: sound("[~ oh]*4").bank("RolandTR909").gain(0.3)
$: note("c5 eb5 g5 eb5 g5 bb5 g5 eb5").sound("sawtooth").lpf(4000).room(0.4).delay(0.25).gain(0.3)
$: sound("sd*16").bank("RolandTR909").gain(0.3)
```

<div class="tight text-lg mt-4">

- 数字を打ち換える：`hh*8` → `*16` → `*32`、ベースの `lpf(500)` → `lpf(1200)`
- `.room()` は残響、`.delay()` はやまびこ。メソッドチェーンで足すだけ
- 構文エラーになっても、直前の音は鳴り続ける

</div>

<!--
06:00〜08:00
1. oh を外す（裏拍のオープンハイハット）
2. Melody: 1 行目をコメントに戻し、2 行目を外す（1 行ずつ。2 行まとめて Cmd+/ を押すと両方コメントになる）
3. hh を *16 に、ベースの lpf を 1200 に打ち換える
4. 07:30 ごろ: hh を *32 に、sd*16 を外す
-->

---

# Phase 5 ・ Drop（サビ）

```js
$: note("<c2*8 ab1*8 eb2*8 bb1*8>").sound("sawtooth").lpf(1200).gain(0.5)
$: note("<[c4,eb4,g4] [c4,eb4,ab4] [eb4,g4,bb4] [d4,f4,bb4]>").sound("supersaw").lpf(2500).gain(0.2)
```

<div class="tight text-lg mt-4">

- `< >` は 1 小節に 1 つずつ進む。Cm → A♭ → E♭ → B♭ のコード進行になる
- `[c4,eb4,g4]` のようにカンマでつなぐと、同時に鳴る（和音）
- Ctrl+Enter を押すまで音は変わらない。編集を済ませて、小節の頭で押す

</div>

<!--
08:00〜09:00
- 編集だけ先に済ませる: sd*16 をコメントに戻す / hh を *16 に戻す / Bass は 1 行目を戻し 2 行目を外す（1 行ずつ） / Chords を外す
- ロールの終わり、小節の頭で Ctrl+Enter
-->

---

# 最後に、あのメロディを

<div class="grid grid-cols-[2fr_3fr] gap-8 popo">
<div>

<<< @/live.js#popo js

</div>
<div>

```js
S$: note(popo).mask("<0!12 1!24>").sound("square").gain(0.3)
```

<div class="tight text-base mt-4">

- 楽譜の 1 小節を 1 行に書き写す
- `@2` は 2 つ分の長さ。8 分音符を 1 として、4 分音符は `@2`、2 分音符は `@4`
- `S$:` はソロ。1 行外すだけで、ほかのパートが全部止まる
- `.mask("<0!12 1!24>")` で最初の 12 小節は鳴らさない。Build-up の間に仕込んでおける

</div>
</div>
</div>

<!--
09:00〜10:15（Build-up 12 小節 = 24 秒、メロディ 1 周 12 小節 = 24 秒 × 2）
- 09:00 ちょうどに Ctrl+. で Drop を止める（無音で一拍おく）。止めないと小節を数え直さず、メロディが途中から入る
1. キック → ハイハット → ベース → スネアを 1 行ずつ外す（Build-up。スネアは 9 小節目から細かくなる）
2. 12 小節目までに note(popo) を外す → 13 小節目で、メロディが 1 小節目から鳴る
3. メロディの 7 小節目あたりで、1 オクターブ上の行を外す
4. 2 周目の最後、レの全音符が鳴り終わって休みの小節に入ったら Ctrl+. で止める
-->

---

# まとめ

<div class="tight text-2xl mt-8">

- **Strudel** という、ライブコーディング環境がある
- **JavaScript** の上の短い記法（Mini Notation）で、1 行が 1 パートになる
- DJ のように、コードを書き換えて曲調を変えていける

</div>

<!--
- 音は止まっている。ここは 15 秒で
- [strudel.cc](https://strudel.cc/) を開けば、今すぐ同じことができる、と一言添える
-->

---
layout: center
class: closing
---

# FROM ZERO TO <s>"INVITE"</s> <span class="pop"><i>呼</i><i>び</i><i>込</i><i>み</i><i>君</i></span>

<p class="reveal"><b>中野.dev</b> に多くの参加者を<b>集客</b>できますように</p>

<!--
- "INVITE"（呼び込む）の正体は呼び込み君でした、と言ってから下の一文を読む
- 呼び込み君と集客を掛けて締める。「ありがとうございました」は口頭で
-->

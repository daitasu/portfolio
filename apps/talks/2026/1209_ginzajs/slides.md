---
theme: ../../themes/daitasu
colorSchema: light
title: "「ユーザーが決める UI」の書き手に AI が加わった ~ 書き手も描画先も選ばない、1 本の木の設計 ~"
description: "2026年12月9日 「Ginza.js#13」における登壇資料です。"
talk:
  date: "2026-12-09"
  event: "Ginza.js#13"
  eventUrl: ""
fonts:
  sans: Zen Kaku Gothic New
  mono: JetBrains Mono
  weights: "300,400,500,700"
layout: cover
dino: false
---

# 「ユーザーが決める UI」の<br>書き手に AI が加わった
<p class="cover-sub">~ 書き手も描画先も選ばない、1 本の木の設計 ~</p>
<div>
  <span class="cover-eyebrow">Ginza.js#13 ・ 2026.12.09</span>
  <span class="cover-by">@daitasu</span>
</div>


---
layout: intro
---

<div class="flex items-center gap-12">
  <div>
    <img src="https://avatars.githubusercontent.com/u/28728602" class="w-48 h-48 rounded-full" style="box-shadow: var(--dt-shadow-card); background: #fff;" />
    <div class="mt-3 flex gap-3 items-end justify-center">
      <div class="flex flex-col items-center">
        <p>X</p>
        <img :src="$public('/qrcode_x.com.png')" class="mt-1 rounded-1 h-24" />
      </div>
      <div class="flex flex-col items-center">
        <p>Tachikawa.any</p>
        <img :src="$public('/qrcode_discord.png')" class="mt-1 rounded-1 h-24" />
      </div>
    </div>
  </div>
  <div class="text-xl space-y-1.5">
    <h2 class="!text-2xl">自己紹介</h2>
    <div>
      <p>Name:</p>
      <p class="ml-3">@daitasu</p>
    </div>
    <div>
      <p>Favorite:</p>
      <p class="ml-3">TypeScript, Onsen, Dinosaurs</p>
    </div>
    <div>
      <p>Career:</p>
      <p class="ml-3">SIer(2年)　→ Frontend (3年) → EM (4年) → IC</p>
    </div>
    <div>
      <p>Community:</p>
      <a class="ml-3" href="https://tachikawaany.connpass.com/" target="_blank">
        Tachikawa.any
      </a>
      <a class="ml-3" href="https://gotanda--ts.connpass.com/" target="_blank">
        五反田.ts
      </a>
    </div>
  </div>
</div>

---

# プロダクトの UI は誰が決める？

<div class="mt-2 text-lg tight">

- 基本的に、**開発者が決めた UI** をユーザーが使う
- BtoBtoC のプロダクトでは、**中間事業者（クライアント）が UI を組む**場合もある

</div>

<div class="sk-row">
<SketchDefs />
<div class="sk-frame">
<p class="sk-cap">開発者が決める UI</p>
<svg class="sk" style="height: 16.4rem" viewBox="0 2 300 284" role="img" aria-label="開発者が UI を決めてプロダクトを作り、エンドユーザーが使う">
<g class="sk-ink" filter="url(#sketch)">
<circle class="sk-blob" cx="88" cy="40" r="35" />
<g class="sk-hot"><use href="#sk-person" x="76" y="40" /><use href="#sk-laptop" x="99" y="52" /></g>
<use href="#sk-arrow" x="88" y="80" />
<use href="#sk-screen" x="88" y="150" /><rect class="sk-block" x="52" y="141" width="72" height="13" rx="2" /><rect class="sk-block" x="52" y="159" width="33" height="14" rx="2" /><rect class="sk-block" x="91" y="159" width="33" height="14" rx="2" />
<use href="#sk-arrow" x="88" y="186" />
<use href="#sk-people" x="88" y="255" />
</g>
<text class="sk-name" x="150" y="38">開発者</text><text class="sk-note sk-accent" x="150" y="60">UI を決めて、作る</text>
<text class="sk-name" x="150" y="148">プロダクト</text><text class="sk-note" x="150" y="170">決まった UI を出す</text>
<text class="sk-name" x="150" y="252">エンドユーザー</text><text class="sk-note" x="150" y="274">そのまま使う</text>
</svg>
</div>
<div class="sk-frame hot">
<p class="sk-cap">ユーザー（中間事業者）が決める UI<span class="sk-hand">← 今日の話</span></p>
<svg class="sk" style="height: 16.4rem" viewBox="0 2 520 284" role="img" aria-label="開発者は UI を組む道具を作り、中間事業者がプロダクトの上で UI を組み、エンドユーザーが使う">
<g class="sk-ink" filter="url(#sketch)">
<use href="#sk-person" x="76" y="40" /><use href="#sk-laptop" x="99" y="52" />
<use href="#sk-arrow" x="88" y="80" />
<use href="#sk-screen" x="88" y="150" /><g class="sk-hot"><rect class="sk-block" x="52" y="141" width="72" height="13" rx="2" /><rect class="sk-block" x="52" y="159" width="33" height="14" rx="2" /><rect class="sk-block sk-dash" x="91" y="159" width="33" height="14" rx="2" /></g>
<use href="#sk-arrow" x="88" y="186" />
<use href="#sk-people" x="88" y="255" />
<circle class="sk-blob" cx="418" cy="128" r="40" />
<g class="sk-hot"><use href="#sk-shop" x="433" y="130" /><use href="#sk-person" x="398" y="132" />
<path d="M352 150 C330 144 300 156 262 150 M271 143 L261 150 L272 157" /><rect class="sk-block sk-dash" x="296" y="160" width="26" height="12" rx="2" /></g>
</g>
<text class="sk-name" x="150" y="38">開発者</text><text class="sk-note" x="150" y="60">UI を組む道具を作る</text>
<text class="sk-name" x="150" y="148">プロダクト</text>
<text class="sk-note sk-accent" x="307" y="134" text-anchor="middle">UI を組む</text>
<text class="sk-name sk-accent" x="418" y="194" text-anchor="middle">中間事業者</text><text class="sk-sub sk-accent" x="418" y="214" text-anchor="middle">（クライアント）</text>
<text class="sk-name" x="150" y="252">エンドユーザー</text><text class="sk-note" x="150" y="274">事業者が組んだ UI を使う</text>
</svg>
</div>
</div>

---

# 「ユーザーが UI を作る」方法は 2 つあった

<div class="grid grid-cols-2 gap-6 mt-8 roomy">
  <div class="card">
    <div class="card-head"><span class="ico"><ph-squares-four /></span><h3>GUI でブロックを組み立てる</h3></div>
    <p>用意された部品を選んで並べる</p>
    <p class="eg">WordPress のブロックエディタ<br>Shopify のテーマエディタ<br>Google Sites、Microsoft Power Pages</p>
    <p class="row"><ph-check-circle /><span>レイアウトが崩れにくい</span></p>
    <p class="row"><ph-warning-circle class="ng" /><span><strong>作れる画面は、部品の組み合わせが基本</strong></span></p>
  </div>
  <div class="card">
    <div class="card-head"><span class="ico"><ph-code /></span><h3>カスタム HTML を自分で書く</h3></div>
    <p>HTML を自分で書いて、画面に埋め込む</p>
    <p class="eg">WordPress の「カスタム HTML」ブロック<br>Shopify の「カスタム Liquid」<br>Google Sites の埋め込みコード</p>
    <p class="row"><ph-check-circle /><span>自由に作れる</span></p>
    <p class="row"><ph-warning-circle class="ng" /><span><strong>HTML を書ける人が要る</strong></span></p>
  </div>
</div>

---

# どちらも、「デザインを考える」のは事業者

<p class="mt-4 text-lg">中間事業者がいるプロダクトでは、画面のデザインを<strong>事業者が自分で考える</strong>ことになる。</p>

<div class="grid grid-cols-2 gap-6 mt-3">
  <div class="card">
    <div class="card-head"><span class="ico"><ph-squares-four /></span><h3>GUI</h3></div>
    <p>部品はそろっているが、どう並べれば良い画面になるかは自分で考える</p>
    <p class="pills"><span class="pill soft">デザインを考える力</span></p>
  </div>
  <div class="card">
    <div class="card-head"><span class="ico"><ph-code /></span><h3>HTML</h3></div>
    <p>デザインを考えたうえで、それを HTML で書く力も要る</p>
    <p class="pills"><span class="pill soft">デザインを考える力</span><span class="pill soft">HTML を書く力</span></p>
  </div>
</div>

<p class="mt-4 text-base">デザインを本業としない事業者も多い。事業者がやりたいのは、店を開く、商品を売る、情報を届けることである。</p>

<div class="callout" style="margin-top: 1rem;"><span class="ico"><ph-lightbulb /></span><p>デザインを考える作業を、AI が補助するツールが出てきている</p></div>

---

# デザインを AI が補助するツール

<div class="grid grid-cols-2 gap-3 mt-4 tools">
  <div class="card">
    <p class="tool">Sidekick</p>
    <p class="vendor">Shopify</p>
    <p class="desc">テーマを編集する画面で、欲しいブロックを言葉で説明すると、ブロックを生成する</p>
  </div>
  <div class="card">
    <p class="tool">Copilot</p>
    <p class="vendor">Microsoft Power Pages</p>
    <p class="desc">デザインスタジオで、言葉で説明すると、ページやセクション、フォームを追加する</p>
  </div>
  <div class="card">
    <p class="tool">Design Mode</p>
    <p class="vendor">Cursor（旧 visual editor）</p>
    <p class="desc">ブラウザに表示した画面の要素を選び、変更を言葉で指示する</p>
  </div>
  <div class="card">
    <p class="tool">Claude Design</p>
    <p class="vendor">Anthropic Labs</p>
    <p class="desc">会話しながら、プロトタイプやスライドを作る</p>
  </div>
</div>

<p class="mt-3 text-lg">ユーザーが UI を作るときの新しい<strong>書き手</strong>として、AI が加わっていく。</p>

<p class="src">出典: Shopify Help Center「Generating theme blocks with Sidekick in the theme editor」／learn.microsoft.com/power-pages/faqs-design-studio／cursor.com/blog/browser-visual-editor、cursor.com/blog/design-mode／Anthropic「Introducing Claude Design by Anthropic Labs」（2026-04-17）</p>

<style>
.slidev-layout .tools .card { padding: 0.7rem 1.2rem; }
.slidev-layout .tools .card p.tool { display: inline; font-size: 1.15rem; }
.slidev-layout .tools .card p.vendor { display: inline; margin-left: 0.6rem; }
.slidev-layout .tools .card p.desc { margin-top: 0.3rem; font-size: 0.9rem; }
</style>

---
layout: section
---

# UI の<span class="accent">書き手</span>が 3 人になった

<div class="flow mt-10 trio">
  <div>
    <span class="ico"><ph-squares-four /></span>
    <p class="who">GUI で並べる人</p>
  </div>
  <div>
    <span class="ico"><ph-code /></span>
    <p class="who">HTML を書く人</p>
  </div>
  <div class="hot">
    <span class="ico"><ph-sparkle /></span>
    <p class="who">AI</p>
  </div>
</div>

<div class="mt-8 text-lg text-center">
  3 人が作るものを、<strong>同じ 1 つの画面</strong>として保存し、直せるようにしたい
</div>

---

# AI に自由に書かせると、出力を制御できない

<p class="mt-4 text-lg">AI に UI のコードを直接書かせると、<strong>何が出てくるかを制御できない</strong>。</p>

<div class="grid grid-cols-3 gap-4 mt-3">
  <div class="card tile col"><span class="ico"><ph-shuffle /></span><p>生成するたびに結果が変わる</p></div>
  <div class="card tile col"><span class="ico"><ph-palette /></span><p>スタイルがそろわない</p></div>
  <div class="card tile col"><span class="ico"><ph-puzzle-piece /></span><p>用意していない部品を作り出す</p></div>
</div>

<div class="mt-3 text-base tight">

- 事業者が作る画面は、**エンドユーザーがそのまま使う本番の画面**である
  - 事業者の多くは、生成されたコードを読んで確かめられない
  - プロダクト側は、何が生成されるか分からない画面を配信するわけにはいかない

</div>

<div class="callout" style="margin-top: 1rem;"><span class="ico"><ph-warning /></span><p>何が出るかを抑える手段なしに、AI の出力を本番には出せない</p></div>

---
layout: two-cols
---

# json-render というアプローチ

::left::

<div class="mt-4 text-base">

- Vercel Labs の Generative UI フレームワーク
- **AI → JSON → UI**
  - AI に UI のコードは書かせない
  - AI はスキーマに沿った **JSON（spec）だけ**を返す
  - 描画する側は、用意した部品で JSON を描画する
- 何を作るかは AI に任せ、描画のしかたは部品で決める

</div>

<p class="src">参考: <a href="https://github.com/vercel-labs/json-render" target="_blank">https://github.com/vercel-labs/json-render</a></p>

::right::

```json
{
  "root": "card-1",
  "elements": {
    "card-1": {
      "type": "Card",
      "props": { "title": "Revenue" },
      "children": ["button-1"]
    },
    "button-1": {
      "type": "Button",
      "props": { "label": "Refresh" },
      "children": []
    }
  }
}
```

<style>
.slidev-code, .slidev-code * { font-size: 12px !important; line-height: 1.55 !important; }
</style>

---
layout: two-cols
---

# json-render の 3 つの要素

::left::

<div class="mt-4 text-base">

- **catalog**（ガードレール）
  - AI が使ってよい部品と props を Zod で定める
  - AI に渡すプロンプトも catalog から作る
- **registry**（UI 層の分離）
  - 部品の名前を、コンポーネントの実体に対応づける
  - AI には実体のコードを渡さない
- **renderer**（描画基盤）
  - spec を読み、registry の部品で描画する

</div>

::right::

```tsx
// catalog.ts
export const catalog = defineCatalog(schema, {
  components: {
    Card: {
      props: z.object({ title: z.string() }),
      slots: ["default"],
      description: "Container for grouping content",
    },
  },
});

// registry.tsx
export const { registry } = defineRegistry(catalog, {
  components: {
    Card: ({ props, children }) => (
      <div className="card">
        <h3>{props.title}</h3>
        {children}
      </div>
    ),
  },
});

// 描画
<Renderer spec={spec} registry={registry} />
```

<style>
.slidev-code, .slidev-code * { font-size: 10px !important; line-height: 1.45 !important; }
</style>

---

# ただし、「ユーザーが決める UI」にはそのまま使えない

<p class="mt-2 text-base">これは欠点ではなく<strong>目的の違い</strong>である。json-render は「AI がその場で生成する UI」のために作られている。</p>

<div class="mt-2 text-sm tbl">

| 比べる点 | json-render | 今回ねらうこと |
| --- | --- | --- |
| 書き手 | AI が、json-render 独自の JSON（spec）を書く | GUI、HTML、AI の **3 人** |
| 人による修正 | spec からコードへ書き出せる（Code Export）。<br>HTML を spec として受け取る方法は、公式ドキュメントに見当たらない | AI が組んだ画面を**人が開いて直し**、<br>直した結果を同じ形式で保存する |
| 部品の実体 | 描画先ごとにコンポーネントを書く<br>（shadcn と shadcn-svelte は別のパッケージ） | 描画先が増えても、<br>見た目を決める場所は **1 つ**にしたい |

</div>

<p class="mt-2 text-lg">catalog、registry、renderer という分け方はそのまま使える。<br>足りないのは、<strong>書き手が複数いる</strong>という前提である。</p>

---
layout: section
---

# <span class="accent">書き手</span>と<span class="accent">描画先</span>を選ばない<br>描画基盤を考えた

<div class="mt-10 text-xl text-center">
  試作の名前は <strong>tsugiki</strong>（接ぎ木）
</div>

<div class="mt-3 text-base text-center" style="color: var(--dt-text-muted);">
  名前は、別々に育った枝（手書きの HTML と AI の出力）を 1 本の木に接ぐことから取った
</div>

---

# 全体像: 書き手 → 1 本の木 → 描画先

```mermaid {theme: 'neutral', scale: 0.56}
flowchart LR
  subgraph writers["書き手"]
    G["GUI で並べる人"]
    H["HTML を書く人"]
    A["AI"]
  end
  C["カタログで検証"]
  T[("保存する木<br/>hast")]
  E["展開<br/>hast → hast"]
  subgraph readers["描画先"]
    V["Vue"]
    R["React"]
    S["HTML の文字列"]
  end
  G -.-> C
  H -- "HTML" --> C
  A -- "JSON" --> C
  C --> T --> E
  E --> V
  E -.-> R
  E --> S
```

<div class="mt-2 text-base tight">

- 保存する木（AST）を 1 本にして、その前後に**システム境界を 2 つ**引く
  - **書き手と木のあいだ**: 入力の経路は書き手ごとに違うが、どれも同じカタログで検証する
  - **木と描画先のあいだ**: 木を描画用に展開してから、描画先ごとの形に変換する
- 描画する側は、どの書き手が作った木かを区別しない

</div>

<p class="src">点線は、この試作でまだ作っていない経路。試作では、検証をブラウザで行い、木はメモリに持つだけで永続化していない</p>

---

# ディレクトリ構成

<div class="grid grid-cols-5 gap-6 mt-4 items-start">
<div class="col-span-3">

```txt
packages/
├─ tsugiki-catalog/     AI が読むカタログ（Zod）
├─ tsugiki-core/
│  ├─ table.ts          ブロックと HTML 要素の対応表
│  ├─ parseBlocks.ts    AI の JSON → 検証 → hast
│  ├─ parseHtml.ts      HTML → 検証 → hast
│  ├─ printHtml.ts      hast → HTML の文字列
│  └─ expandTree.ts     hast → hast（描画用に展開）
├─ tsugiki-theme/       ブロックごとの見た目
└─ tsugiki-vue/         hast → Vue の要素
apps/
└─ questionnaire/       アンケート作成の画面（デモ）
```

</div>
<div class="col-span-2 text-base tight">

- **書き手と木のあいだ**
  - catalog と、core の parse
- **木と描画先のあいだ**
  - core の expandTree と、theme
- **描画先**
  - vue
- catalog、core、theme は<br>**Vue に依存しない**

</div>
</div>

<style>
.slidev-code, .slidev-code * { font-size: 11px !important; line-height: 1.6 !important; }
</style>

---

# 保存する木を、HTML の AST（hast）にする

<p class="mt-4 text-lg">保存する木に <strong>hast</strong> を使う。hast は HTML を表す AST の仕様で、unified のパッケージが共通して扱う。</p>

<p class="mt-4 text-base" style="color: var(--dt-text-muted);">hast を選んだ理由</p>

<div class="flow mt-1">
  <div>
    <p class="who">手で書いた HTML</p>
    <p class="what">HTML の文字列</p>
  </div>
  <span class="lbl"><span>既存のパーサで<br>そのまま木にできる</span><ph-arrow-right /><ph-arrow-left /><span>HTML の文字列に<br>戻せる</span></span>
  <div class="hot">
    <p class="who">hast</p>
    <p class="what">保存する木</p>
  </div>
  <span class="lbl"><span>変換する処理が<br>既存のパッケージにある</span><ph-arrow-right /></span>
  <div>
    <p class="who">React や Vue の要素</p>
    <p class="what">描画に使う</p>
  </div>
</div>

<div class="mt-6 text-lg">

- AI の出力も、独自の JSON のまま保存せず、**標準の HTML 要素として**木に入れる
  - たとえば `textbox` という部品（ブロック）は、`<input type="text">` として木に入る

</div>

<style>
.flow { align-items: center; }
.flow .who { font-size: 1rem; white-space: nowrap; }
</style>

---

# 2 人の書き手の出力が、同じ木になる

<div class="grid grid-cols-3 gap-3 mt-4">
<div>

**HTML を書く人**

```html
<label>お名前<input
  type="text"
  name="name"
  required></label>
```

</div>
<div>

**AI**

```json
{
  "block": "label",
  "props": {},
  "children": [
    "お名前",
    {
      "block": "textbox",
      "props": {
        "name": "name",
        "required": true
      }
    }
  ]
}
```

</div>
<div>

**保存する木（hast）**

```js
{
  type: "element",
  tagName: "label",
  properties: {},
  children: [
    { type: "text", value: "お名前" },
    {
      type: "element",
      tagName: "input",
      properties: {
        type: "text",
        name: "name",
        required: true
      },
      children: []
    }
  ]
}
```

</div>
</div>

<p class="mt-2 text-base">どちらの経路でも、同じ形の hast を保存する。</p>

<style>
.slidev-code, .slidev-code * { font-size: 10px !important; line-height: 1.45 !important; }
</style>

---
layout: two-cols
---

# カタログと、HTML 要素との対応表

::left::

**tsugiki-catalog**（AI が読む）

```ts
export const TextboxBlockSchema = z.object({
  block: z.literal('textbox'),
  props: z.object({
    name: NameSchema,
    placeholder: z.string().optional(),
    required: z.boolean().default(false),
  }),
});

export const LabelBlockSchema = z.object({
  block: z.literal('label'),
  props: NoPropsSchema,
  // 文言は props ではなく、子のテキストとして持つ
  children: z.array(z.union([
    TextSchema, TextboxBlockSchema,
    CheckboxBlockSchema, SelectBlockSchema,
  ])),
});
```

::right::

**tsugiki-core**（ブロック名 ⇄ HTML 要素）

```ts
export const BLOCK_ELEMENTS:
  Record<BlockName, BlockElement> = {
  textbox: {
    tagName: 'input',
    fixedProperties: { type: 'text' },
    propsSchema: TextboxBlockSchema.shape.props,
  },
  checkbox: {
    tagName: 'input',
    fixedProperties: { type: 'checkbox' },
    propsSchema: CheckboxBlockSchema.shape.props,
  },
  card: {
    tagName: 'tsugiki-card',
    fixedProperties: {},
    propsSchema: CardBlockSchema.shape.props,
  },
  // …
};
```

<style>
.slidev-code, .slidev-code * { font-size: 10px !important; line-height: 1.45 !important; }
</style>

---

# どちらの書き手の出力も、カタログで制限する

<div class="grid grid-cols-2 gap-4 mt-6 rules">
  <div class="card">
    <div class="card-head"><span class="ico"><ph-sparkle /></span><h3>AI</h3></div>
    <p class="row"><span>渡すのは<strong>カタログだけ</strong><small>使ってよいブロックと属性を Zod で定めたもの</small></span></p>
    <p class="row"><span>カタログから、ブロックの種類と props を選ぶ</span></p>
    <p class="row"><span>スキーマから 1 か所でも外れた出力</span><span class="pill solid">木全体を受け取らない</span></p>
  </div>
  <div class="card">
    <div class="card-head"><span class="ico"><ph-code /></span><h3>HTML を書く人</h3></div>
    <p class="row"><span>カタログのブロックと、レイアウト用の要素<small>許可したのは <code>div</code>、<code>strong</code> など</small></span><span class="pill soft">使える</span></p>
    <p class="row"><span>許可していない要素<small><code>script</code> など</small></span><span class="pill solid">木全体を受け取らない</span></p>
    <p class="row"><span>スキーマにない属性<small><code>onclick</code>、<code>style</code> など</small></span><span class="pill line">捨てる</span></p>
  </div>
</div>

<p class="mt-6 text-lg">人は AI より自由に書けてよい。ただし、<strong>木に入るもの</strong>は同じカタログで制限する。</p>

<style>
.slidev-layout .card p.row { margin-top: 0.7rem; align-items: center; font-size: 0.9rem; }
.pill { font-size: 0.75rem; }
.row small { display: block; font-size: 0.8rem; color: var(--dt-text-muted); }
</style>

---

# AI が組んで、人が直す

<div class="flow mt-4">
  <div>
    <p class="who">AI に頼む</p>
    <p class="what">JSON が返る</p>
  </div>
  <span>→</span>
  <div class="hot">
    <p class="who">木にする</p>
    <p class="what">hast として持つ</p>
  </div>
  <span>→</span>
  <div>
    <p class="who">HTML で開く</p>
    <p class="what">木を文字列に戻す</p>
  </div>
  <span>→</span>
  <div>
    <p class="who">人が直す</p>
    <p class="what">HTML を検証する</p>
  </div>
  <span>→</span>
  <div class="hot">
    <p class="who">同じ木に戻る</p>
    <p class="what">木は 1 本のまま</p>
  </div>
</div>

<div class="mt-4"></div>

```ts
type TreeResult = { ok: true; tree: Root } | { ok: false; message: string };

parseBlocks(aiJson);     // AI の JSON を検証して、hast にする
printHtml(tree);         // hast を HTML の文字列にする（人が開く）
parseHtml(editedHtml);   // 人が直した HTML を検証して、hast にする
```

<div class="mt-2 text-base tight">

- AI への指示と生成のやり直しを繰り返す代わりに、**人が HTML を直接直せる**
- 木を HTML の文字列にして、もう一度木に戻すと、**元と同じ木になる**（テストで確かめた）
- ここで直せるのは **HTML を書ける人**である。書けない人が直す経路（GUI の書き手）は、まだ作っていない

</div>

<style>
.flow { gap: 0.4rem; }
.flow > div { padding: 0.9rem 0.4rem; }
.flow .who { font-size: 1rem; white-space: nowrap; }
.flow .what { font-size: 0.75rem; white-space: nowrap; }
.slidev-code, .slidev-code * { font-size: 11px !important; line-height: 1.6 !important; }
</style>

---
layout: two-cols
---

# 複数の要素からなる部品は、カスタム要素 1 つで保存する

::left::

**保存する木**（書き手が見る）

```html
<tsugiki-card title="基本情報">
  <label>お名前<input
    type="text" name="name"></label>
</tsugiki-card>
```

<div class="mt-2 text-sm tight">

- 書き手から見ると、**1 つのブロックは 1 つの要素**である
- カスタム要素も HTML の構文で書けるので、人が開いて直せる

</div>

::right::

**描画する木**（描画の直前に展開する）

```html
<section class="card" role="group"
  aria-label="基本情報">
  <h3 class="card-title">基本情報</h3>
  <label class="label">お名前<input
    class="textbox"
    type="text" name="name"></label>
</section>
```

<div class="mt-2 text-sm tight">

- 展開は **hast を受け取って hast を返す関数**で、React にも Vue にも依存しない
- 展開した木は**保存しない**
  - 保存すると、人が開いた HTML にクラスや描画用の要素が出てしまう

</div>

<style>
.slidev-code, .slidev-code * { font-size: 11px !important; line-height: 1.5 !important; }
</style>

---
layout: two-cols
---

# 見た目は、木から木への展開で決める

::left::

**tsugiki-core**（展開のしかたの型）

```ts
type BlockExpander =
  (element: Element) => ElementContent;
// 文字列はクラスを足す。関数は別の要素に置き換える
type BlockView = string | undefined | BlockExpander;
```

**tsugiki-theme**（ブロックごとの見た目の表）

```ts
export const blockViews:
  Record<BlockName, BlockView> = {
  heading, paragraph, label,
  textbox, checkbox, select,
  option: undefined,
  button: expandButton,
  card: expandCard,
};
```

::right::

**card の展開**

```ts
const expandCard: BlockExpander = (element) => ({
  type: 'element',
  tagName: 'section',
  properties: {
    className: [card],
    role: 'group',
    ariaLabel: String(element.properties.title),
  },
  children: [
    {
      type: 'element',
      tagName: 'h3',
      properties: { className: [cardTitle] },
      children: [{
        type: 'text',
        value: String(element.properties.title),
      }],
    },
    ...element.children, // 子は展開を済ませてある
  ],
});
```

<style>
.slidev-code, .slidev-code * { font-size: 10px !important; line-height: 1.45 !important; }
</style>

---
layout: two-cols
---

# 描画する処理は、木を要素に変換するだけ

::left::

**tsugiki-vue**（中心の処理）

```ts
import { toJsxRuntime } from 'hast-util-to-jsx-runtime';
import { Fragment, jsx, jsxs } from 'vue/jsx-runtime';

export const renderTree = (tree: Root): VNode =>
  toJsxRuntime(tree, {
    Fragment,
    jsx, // 実物は、Vue の Fragment 向けの調整を 1 つ挟む
    jsxs,
    elementAttributeNameCase: 'html',
  });

export const TsugikiTree = defineComponent(
  (props: { tree: Root }) =>
    () => renderTree(props.tree),
  { props: ['tree'] },
);
```

::right::

**アプリ側**

```ts
// 保存する木
const tree = ref<Root>(initialTree);

// 描画の直前に展開する。保存はしない
const expandedTree = computed(() =>
  expandTree(tree.value, blockViews));
```

```html
<TsugikiTree :tree="expandedTree" />
```

<div class="mt-2 text-sm tight">

- 展開を済ませた木には、**標準の HTML 要素しか残らない**
- 描画する処理に、ブロックの名前は出てこない

</div>

<style>
.slidev-code, .slidev-code * { font-size: 10px !important; line-height: 1.45 !important; }
</style>

---

# 描画先について、確かめたのは Vue まで

<p class="mt-4 text-lg">描画する処理は、<strong>ブロックごとのコンポーネントを持たない</strong>。React で同じことができるかは、まだ確かめていない。</p>

<div class="grid grid-cols-2 gap-6 mt-3 text-base">
  <div class="card">
    <div class="card-head"><h3>Vue で描画する処理</h3><span class="pill solid">作った</span></div>
    <p class="row"><ph-check-circle /><span><strong>ブロックの種類を見ない</strong></span></p>
    <p class="row"><ph-check-circle /><span>ブロックごとのコンポーネントを持たない</span></p>
    <p class="row"><ph-check-circle /><span>木の要素を足したり差し替えたりせずに、Vue の要素へ変換する</span></p>
    <p class="row"><ph-flask /><span>木を HTML の文字列にして作った DOM と、Vue で描画した DOM が<strong>一致する</strong>ことを、jsdom の上のテストで確かめた</span></p>
  </div>
  <div class="card">
    <div class="card-head"><h3>React で描画する処理</h3><span class="pill line">まだ作っていない</span></div>
    <p class="row"><ph-flask /><span>JSX ランタイムを差し替えるだけでは足りないことだけ確かめた</span></p>
    <p class="row"><ph-warning-circle class="ng" /><span><code>checked</code> を持つチェックボックスは、クリックしても React がチェックを元に戻す</span></p>
    <p class="row"><ph-warning-circle class="ng" /><span><code>checked</code> を <code>defaultChecked</code> に読み替える処理が要る</span></p>
  </div>
</div>

---
layout: two-cols
---

# 操作は、名前だけを木に入れる

::left::

**木**（保存する）

```html
<button data-action="submit">送信する</button>
<button data-action="reset">入力を消す</button>
```

**tsugiki-catalog**（操作の名前の一覧）

```ts
export const ActionNameSchema = z.enum(['submit', 'reset']);
```

<div class="mt-2 text-sm tight">

- ボタンを押したときに実行する処理を、**操作**と呼ぶ
- 木に関数を入れると、**保存することも、HTML として開くこともできなくなる**
- カタログにない名前は、どちらの書き手が書いても受け取らない

</div>

::right::

**アプリ側**（名前と処理の対応表と、つなぐ処理）

```ts
const actionHandlers: ActionHandlers = {
  submit: (form) => { /* 回答を読む */ },
  reset: (form) => { /* 入力を消す */ },
};

export const dispatchAction = (
  event: Event,
  handlers: ActionHandlers,
): void => {
  const { target, currentTarget: form } = event;
  if (!(target instanceof Element)) return;
  if (!(form instanceof HTMLFormElement)) return;
  const name = ActionNameSchema.safeParse(
    target.closest('[data-action]')
      ?.getAttribute('data-action'),
  );
  if (name.success) handlers[name.data](form);
};
```

<style>
.slidev-code, .slidev-code * { font-size: 10px !important; line-height: 1.45 !important; }
</style>

---

# デモ: アンケート作成ツール

<div class="placeholder mt-4">
  <p>TODO: デモの動画かスクリーンショット<br>（AI への依頼文 / HTML の編集欄 / プレビュー / 保存している hast の 4 つを並べた画面）</p>
</div>

---

# 3 つのねらいは、どこまで届いたか

<div class="mt-4 text-sm tbl">

| ねらい | 試作でできたこと | まだできていないこと |
| --- | --- | --- |
| 書き手を 3 人にする | HTML を書く人と AI の出力が、**同じ木になる** | GUI の書き手 |
| 人が開いて直す | AI が組んだ木を HTML で開き、直すと**同じ木に戻る** | HTML を書けない人が直す経路 |
| 見た目を 1 か所で決める | 展開を 1 か所に書き、**Vue で描画できた** | React での描画 |

</div>

<p class="src">AI の経路は、AI が返す形の JSON を検証に通して確かめた。実際の API を呼んでは確かめていない</p>

<p class="mt-6 text-lg">json-render は、逐次描画とデータバインディングを備えた実用のライブラリである。<br>tsugiki は個人の試作で、json-render を置き換えるものではない。</p>

---

# まだ答えが出ていないこと

<div class="qs mt-6">
  <div class="card">
    <p class="step-no">01</p>
    <p class="step-title">GUI での見せ方</p>
    <p class="step-body">HTML を書く人が足したレイアウト用の要素を、GUI でどう見せるかが決まっていない</p>
  </div>
  <div class="card">
    <p class="step-no">02</p>
    <p class="step-title">繰り返しの中の 1 件に対する操作</p>
    <p class="step-body">「いいね」などを扱えない。どの 1 件に対する操作かを、木にどう持たせるかが決まっていない</p>
  </div>
  <div class="card">
    <p class="step-no">03</p>
    <p class="step-title">データの取得</p>
    <p class="step-body">データを取得する処理と、操作のあとにデータを取り直して展開し直す処理がない</p>
  </div>
  <div class="card">
    <p class="step-no">04</p>
    <p class="step-title">状態を持つ部品</p>
    <p class="step-body">どこに置くかが決まっていない。いまの部品は、どれも状態を持たない要素とクラスだけで描画できる</p>
  </div>
  <div class="card">
    <p class="step-no">05</p>
    <p class="step-title">見た目を変える属性</p>
    <p class="step-body">HTML を書く人に、<code>class</code> のような属性をどこまで許すかが決まっていない</p>
  </div>
  <div class="card">
    <p class="step-no">06</p>
    <p class="step-title">木の保存と、カタログの変更</p>
    <p class="step-body">木を永続化していない。カタログを変えたときに、保存済みの木をどう扱うかも決まっていない</p>
  </div>
</div>

---

# まとめ

<div class="steps mt-6">
  <div>
    <p class="step-no">01</p>
    <p class="step-title">書き手に <strong>AI が加わった</strong></p>
    <p class="step-body">「ユーザーが決める UI」の書き手は、GUI で並べる人、HTML を書く人、AI の 3 人になった</p>
  </div>
  <div>
    <p class="step-no">02</p>
    <p class="step-title">AI の出力は<strong>制限して受け取る</strong></p>
    <p class="step-body">何が出るかを抑える手段なしに、AI の出力を本番には出せない。json-render は、catalog、registry、renderer に分けることでこの問題を解いた</p>
  </div>
  <div>
    <p class="step-no">03</p>
    <p class="step-title"><strong>保存する木を 1 本</strong>にする</p>
    <p class="step-body">書き手ごとの違いは、木に入れる前の検証までに収める。描画先ごとの違いは、木を展開したあとの変換だけにする（確かめたのは Vue だけ）。木を HTML の AST にすると、AI が組んだ画面を人が開いて直せる</p>
  </div>
</div>

<div class="callout" style="max-width: 100%; margin-top: 2rem;"><span class="ico"><ph-tree-structure /></span><p>「だれが書いても同じ木になるか」で、システム境界を考えよう</p></div>

<!--
  手書き風イラストの部品と見た目。デッキの components/ に置き、
  イラストを載せるスライドごとに <SketchDefs /> を 1 回書く。
  部品はどれも原点を中心に、およそ 60×60 の枠に収めて描いてある。
-->
<template>
  <svg class="sk-defs" width="0" height="0" aria-hidden="true">
    <defs>
      <filter id="sketch" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="4" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="3" />
      </filter>
      <g id="sk-person">
        <path class="sk-paper" d="M-17 24 C-17 7 -9 3 0 3 C9 3 17 7 17 24" />
        <circle class="sk-paper" cx="0" cy="-11" r="9" />
      </g>
      <g id="sk-people">
        <g class="sk-back"><use href="#sk-person" x="-22" y="-3" /><use href="#sk-person" x="22" y="-3" /></g>
        <use href="#sk-person" y="3" />
      </g>
      <g id="sk-laptop">
        <rect class="sk-paper" x="-15" y="-10" width="30" height="19" rx="2" />
        <path d="M-20 14 H20 M-4 -4 l-4 4 l4 4 M4 -4 l4 4 l-4 4" />
      </g>
      <g id="sk-screen">
        <rect class="sk-paper" x="-44" y="-30" width="88" height="60" rx="5" />
        <path d="M-44 -17 H44 M-36 -23.5 h.1 M-29 -23.5 h.1 M-22 -23.5 h.1" />
      </g>
      <g id="sk-shop">
        <path class="sk-paper" d="M-19 -6 h38 v26 h-38 z" />
        <path class="sk-paper" d="M-23 -6 l5 -13 h36 l5 13 z" />
        <path d="M-8 -19 v13 M8 -19 v13 M-5 20 v-14 h10 v14" />
      </g>
      <g id="sk-ai">
        <path class="sk-paper" d="M0 -24 C2 -9 9 -2 24 0 C9 2 2 9 0 24 C-2 9 -9 2 -24 0 C-9 -2 -2 -9 0 -24 Z" />
        <path d="M22 -26 v12 M16 -20 h12" />
      </g>
      <g id="sk-arrow">
        <path d="M0 0 C-2 10 2 20 0 32 M-6 24 L0 33 L6 24" />
      </g>
    </defs>
  </svg>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Yomogi&display=swap');

.sk-defs { position: absolute; }

/* 線。部品の中の要素に効かせる規則は、クラス 1 つだけのセレクタで書く
   （確かめてあるのはこの形だけ）。 */
.sk-ink { fill: none; stroke: var(--dt-text, #1a1a1a); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.sk-hot { stroke: var(--dt-accent, #4a90d9); }
.sk-back { stroke: var(--dt-text-muted, #6b7280); }
.sk-paper { fill: var(--dt-bg, #fff); }
.sk-blob { fill: var(--dt-accent-soft, rgba(74, 144, 217, 0.12)); stroke: none; }
.sk-block { fill: var(--dt-border, #e5e7eb); stroke-width: 1.8; }
.sk-hot .sk-block { fill: var(--dt-accent-soft, rgba(74, 144, 217, 0.12)); }
.sk-ink .sk-dash { fill: var(--dt-bg, #fff); stroke-dasharray: 4 4; }

/* 文字。フィルターの外（.sk-ink の外）に置く。 */
.sk-name { font-size: 18px; font-weight: 700; fill: var(--dt-text, #1a1a1a); }
.sk-sub { font-size: 15px; font-weight: 700; fill: var(--dt-text, #1a1a1a); }
.sk-note { font-family: 'Yomogi', cursive; font-size: 16px; word-spacing: -0.35em; fill: var(--dt-text, #1a1a1a); opacity: 0.85; }
.sk-accent { fill: var(--dt-accent, #4a90d9); opacity: 1; }
.sk-hand { font-family: 'Yomogi', cursive; font-weight: 400; word-spacing: -0.35em; }

/* 枠と並べ方。svg の高さはスライドごとに style で決める。 */
svg.sk { display: block; width: auto; overflow: visible; }
.sk-row { display: flex; justify-content: center; gap: 1.5rem; margin-top: 1.3rem; }
.sk-frame { position: relative; padding: 0.9rem 0.6rem 0.2rem; border: 2px solid var(--dt-text-muted, #6b7280); border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px; }
.sk-frame.hot { border-color: var(--dt-accent, #4a90d9); }
.slidev-layout p.sk-cap { position: absolute; top: -0.85rem; left: 1.2rem; margin: 0; padding: 0 0.7rem; background: var(--dt-bg, #fff); font-size: 0.9rem; font-weight: 700; line-height: 1.6; color: var(--dt-text-muted, #6b7280); white-space: nowrap; }
.slidev-layout .sk-frame.hot p.sk-cap { color: var(--dt-accent, #4a90d9); }
.sk-cap .sk-hand { margin-left: 0.6rem; }
.slidev-layout p.sk-label { margin: 0.1rem 0 0.5rem; text-align: center; font-size: 1rem; font-weight: 700; line-height: 1.5; }
</style>

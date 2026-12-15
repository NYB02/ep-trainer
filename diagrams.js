// Crisp vector SVG diagrams faithful to the ЭП (Электронные приборы) exam photos & PDF
window.EP_DIAGRAMS = {
  // 1. Энергетическая диаграмма акцепторного полупроводника (photo_61)
  band_acceptor: `
    <svg viewBox="0 0 360 250" class="ep-svg" role="img" aria-label="Энергетическая диаграмма полупроводника с акцепторным уровнем">
      <defs>
        <marker id="arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Vertical energy axis -->
      <line x1="68" y1="228" x2="68" y2="18" stroke="currentColor" stroke-width="2" marker-end="url(#arr-b)"/>
      <text x="44" y="28" font-family="serif" font-style="italic" font-size="18" fill="currentColor">W</text>

      <!-- Conduction band top label -->
      <text x="80" y="34" font-size="14" font-weight="600" fill="currentColor">Зона проводимости</text>
      <line x1="68" y1="62" x2="295" y2="62" stroke="currentColor" stroke-width="2.2"/>
      <text x="34" y="67" font-family="serif" font-style="italic" font-size="16" fill="currentColor">W<tspan dy="4" font-size="11" font-style="normal">п</tspan></text>

      <!-- Forbidden band label -->
      <text x="168" y="102" text-anchor="middle" font-size="14" fill="currentColor">Запрещенная</text>
      <text x="168" y="120" text-anchor="middle" font-size="14" fill="currentColor">зона</text>

      <!-- Fermi level WFp -->
      <line x1="68" y1="146" x2="258" y2="146" stroke="currentColor" stroke-width="1.8"/>
      <text x="26" y="150" font-family="serif" font-style="italic" font-size="15" fill="currentColor">W<tspan dy="4" font-size="10">Fp</tspan></text>

      <!-- Acceptor level Wa (dashed) -->
      <line x1="68" y1="170" x2="258" y2="170" stroke="currentColor" stroke-width="1.6" stroke-dasharray="7 5"/>
      <text x="36" y="174" font-family="serif" font-style="italic" font-size="15" fill="currentColor">W<tspan dy="4" font-size="10" font-style="normal">а</tspan></text>

      <!-- Valence band top Wv -->
      <line x1="68" y1="196" x2="295" y2="196" stroke="currentColor" stroke-width="2.2"/>
      <text x="36" y="200" font-family="serif" font-style="italic" font-size="15" fill="currentColor">W<tspan dy="4" font-size="10" font-style="normal">в</tspan></text>
      <text x="168" y="232" text-anchor="middle" font-size="14" font-weight="600" fill="currentColor">Валентная зона</text>

      <!-- Electron transition from valence band to Wa -->
      <line x1="92" y1="208" x2="184" y2="208" stroke="currentColor" stroke-width="1.4"/>
      <circle cx="138" cy="208" r="6" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="138" cy="170" r="6" fill="currentColor"/>
      <line x1="138" y1="201" x2="138" y2="180" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-b)"/>

      <!-- Delta Wa dimension -->
      <line x1="230" y1="170" x2="230" y2="196" stroke="currentColor" stroke-width="1.4" marker-start="url(#arr-b)" marker-end="url(#arr-b)"/>
      <text x="190" y="188" font-family="serif" font-size="14" fill="currentColor">Δ<tspan font-style="italic">W</tspan><tspan dy="3" font-size="10">а</tspan></text>

      <!-- Delta W dimension -->
      <line x1="280" y1="65" x2="280" y2="193" stroke="currentColor" stroke-width="1.5" marker-start="url(#arr-b)" marker-end="url(#arr-b)"/>
      <text x="290" y="134" font-family="serif" font-size="16" fill="currentColor">Δ<tspan font-style="italic">W</tspan></text>
    </svg>
  `,

  // 2. Энергетическая диаграмма с областями 1, 2, 3 (photo_71 + PDF#113)
  band_numbered: `
    <svg viewBox="0 0 340 240" class="ep-svg" role="img" aria-label="Энергетическая диаграмма с областями 1, 2 и 3">
      <defs>
        <pattern id="hatch-up" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" stroke-width="1.3" opacity="0.55"/>
        </pattern>
        <pattern id="hatch-dn" width="8" height="8" patternTransform="rotate(-45 0 0)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" stroke-width="1.3" opacity="0.55"/>
        </pattern>
        <marker id="arr-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Axes -->
      <line x1="65" y1="215" x2="65" y2="20" stroke="currentColor" stroke-width="2"/>
      <line x1="65" y1="215" x2="290" y2="215" stroke="currentColor" stroke-width="2"/>
      <text x="34" y="34" font-family="serif" font-style="italic" font-size="22" fill="currentColor">W</text>

      <!-- Region 2 (top hatched - conduction band) -->
      <rect x="66" y="42" width="210" height="54" fill="url(#hatch-up)"/>
      <line x1="65" y1="42" x2="276" y2="42" stroke="currentColor" stroke-width="2.5"/>
      <line x1="65" y1="96" x2="276" y2="96" stroke="currentColor" stroke-width="2.5"/>
      <rect x="152" y="54" width="32" height="30" rx="4" fill="var(--surface-diagram, #fff)"/>
      <text x="168" y="77" text-anchor="middle" font-family="serif" font-style="italic" font-size="24" font-weight="700" fill="currentColor">2</text>

      <!-- Region 3 (middle unhatched - forbidden band) -->
      <text x="96" y="136" font-family="serif" font-style="italic" font-size="24" font-weight="700" fill="currentColor">3</text>
      <line x1="230" y1="101" x2="230" y2="155" stroke="currentColor" stroke-width="1.8" marker-start="url(#arr-n)" marker-end="url(#arr-n)"/>
      <text x="200" y="135" font-family="serif" font-size="20" fill="currentColor" transform="rotate(-90 205 130)">Δ<tspan font-style="italic">W</tspan></text>

      <!-- Region 1 (bottom hatched - valence band) -->
      <rect x="66" y="160" width="210" height="54" fill="url(#hatch-dn)"/>
      <line x1="65" y1="160" x2="276" y2="160" stroke="currentColor" stroke-width="2.5"/>
      <rect x="152" y="172" width="32" height="30" rx="4" fill="var(--surface-diagram, #fff)"/>
      <text x="168" y="195" text-anchor="middle" font-family="serif" font-style="italic" font-size="24" font-weight="700" fill="currentColor">1</text>
    </svg>
  `,

  // 3. ВАХ диодов №1, №2, №3 (PDF p.7 & photo_46)
  diode_vax_3: `
    <svg viewBox="0 0 420 260" class="ep-svg" role="img" aria-label="Вольт-амперные характеристики трех диодов">
      <!-- Grid -->
      <g stroke="currentColor" stroke-opacity="0.16" stroke-width="1">
        <line x1="56" y1="24" x2="386" y2="24"/><line x1="56" y1="54" x2="386" y2="54"/>
        <line x1="56" y1="84" x2="386" y2="84"/><line x1="56" y1="114" x2="386" y2="114"/>
        <line x1="56" y1="144" x2="386" y2="144"/><line x1="56" y1="174" x2="386" y2="174"/>
        <line x1="111" y1="24" x2="111" y2="204"/><line x1="166" y1="24" x2="166" y2="204"/>
        <line x1="221" y1="24" x2="221" y2="204"/><line x1="276" y1="24" x2="276" y2="204"/>
        <line x1="331" y1="24" x2="331" y2="204"/><line x1="386" y1="24" x2="386" y2="204"/>
      </g>
      <!-- Axes -->
      <line x1="56" y1="204" x2="394" y2="204" stroke="currentColor" stroke-width="1.8"/>
      <line x1="56" y1="204" x2="56" y2="16" stroke="currentColor" stroke-width="1.8"/>

      <!-- Y labels (I, mA) -->
      <g font-size="11" fill="currentColor" text-anchor="end">
        <text x="48" y="28">12</text><text x="48" y="58">10</text>
        <text x="48" y="88">8</text><text x="48" y="118">6</text>
        <text x="48" y="148">4</text><text x="48" y="178">2</text>
        <text x="48" y="208">0</text>
      </g>
      <text x="64" y="22" font-size="12" font-weight="600" fill="currentColor">I, мА</text>

      <!-- X labels (U, V) -->
      <g font-size="11" fill="currentColor" text-anchor="middle">
        <text x="56" y="220">0</text><text x="111" y="220">0,2</text>
        <text x="166" y="220">0,4</text><text x="221" y="220">0,6</text>
        <text x="276" y="220">0,8</text><text x="331" y="220">1,0</text>
        <text x="386" y="220">1,2</text>
      </g>
      <text x="396" y="220" font-size="12" font-weight="600" fill="currentColor">U, В</text>

      <!-- Curve №1 (blue, ~0.25V Schottky/Ge) -->
      <path d="M 56 204 L 116 203 Q 130 201 134 180 L 142 32" fill="none" stroke="#2563EB" stroke-width="2.8" stroke-linecap="round"/>
      <!-- Curve №2 (red, ~0.55V Si) -->
      <path d="M 56 204 L 178 203 Q 204 201 212 178 L 226 32" fill="none" stroke="#DC2626" stroke-width="2.8" stroke-linecap="round"/>
      <!-- Curve №3 (green, ~1.1V LED/GaAs) -->
      <path d="M 56 204 L 312 203 Q 344 201 356 178 L 372 32" fill="none" stroke="#16A34A" stroke-width="2.8" stroke-linecap="round"/>

      <!-- Legend -->
      <g font-size="12" font-weight="600" fill="currentColor">
        <line x1="115" y1="244" x2="135" y2="244" stroke="#2563EB" stroke-width="3"/>
        <text x="140" y="248">№1</text>
        <line x1="185" y1="244" x2="205" y2="244" stroke="#DC2626" stroke-width="3"/>
        <text x="210" y="248">№2</text>
        <line x1="255" y1="244" x2="275" y2="244" stroke="#16A34A" stroke-width="3"/>
        <text x="280" y="248">№3</text>
      </g>
    </svg>
  `,

  // 4. Схема включения БТ с общим коллектором (PDF p.2, photo_31, photo_15_34)
  bjt_cc: `
    <svg viewBox="0 0 320 200" class="ep-svg" role="img" aria-label="Схема включения биполярного транзистора">
      <!-- Transistor circle -->
      <circle cx="170" cy="72" r="32" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <!-- Base vertical bar -->
      <line x1="158" y1="54" x2="158" y2="90" stroke="currentColor" stroke-width="3"/>
      <!-- Base lead to top-left terminal -->
      <polyline points="55,72 158,72" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <!-- Top-right emitter (p-n-p arrow pointing TO base) -->
      <line x1="158" y1="62" x2="186" y2="44" stroke="currentColor" stroke-width="2.2"/>
      <polygon points="160,60 175,57 169,48" fill="currentColor"/>
      <polyline points="186,44 186,26 260,26 260,72" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <!-- Bottom-right collector (no arrow) to common bottom rail -->
      <line x1="158" y1="82" x2="186" y2="100" stroke="currentColor" stroke-width="2.2"/>
      <line x1="186" y1="100" x2="186" y2="165" stroke="currentColor" stroke-width="2.2"/>
      <!-- Common bottom bus -->
      <polyline points="55,120 55,165 260,165 260,120" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <!-- Terminals -->
      <circle cx="55" cy="72" r="5" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2.2"/>
      <circle cx="55" cy="120" r="5" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2.2"/>
      <circle cx="260" cy="72" r="5" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2.2"/>
      <circle cx="260" cy="120" r="5" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2.2"/>
    </svg>
  `,

  // 5. Схема включения БТ с общим эмиттером (PDF p.11 Q2)
  bjt_ce: `
    <svg viewBox="0 0 320 200" class="ep-svg" role="img" aria-label="Схема включения биполярного транзистора">
      <circle cx="170" cy="72" r="32" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <line x1="158" y1="54" x2="158" y2="90" stroke="currentColor" stroke-width="3"/>
      <!-- Base lead -->
      <polyline points="55,72 158,72" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <!-- Top-right collector (no arrow) -->
      <line x1="158" y1="62" x2="186" y2="44" stroke="currentColor" stroke-width="2.2"/>
      <polyline points="186,44 186,26 260,26 260,72" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <!-- Bottom-right emitter (p-n-p arrow pointing TO base) to common rail -->
      <line x1="158" y1="82" x2="186" y2="100" stroke="currentColor" stroke-width="2.2"/>
      <polygon points="160,83 175,86 169,95" fill="currentColor"/>
      <line x1="186" y1="100" x2="186" y2="165" stroke="currentColor" stroke-width="2.2"/>
      <!-- Common bottom bus -->
      <polyline points="55,120 55,165 260,165 260,120" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <!-- Terminals -->
      <circle cx="55" cy="72" r="5" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2.2"/>
      <circle cx="55" cy="120" r="5" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2.2"/>
      <circle cx="260" cy="72" r="5" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2.2"/>
      <circle cx="260" cy="120" r="5" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2.2"/>
    </svg>
  `,

  // 6. Режим работы БТ: Насыщение (photo_59, PDF p.10: оба 0,6В вверх на p-n-p)
  bjt_mode_sat: `
    <svg viewBox="0 0 360 190" class="ep-svg" role="img" aria-label="Схема смещения биполярного транзистора">
      <defs>
        <marker id="arr-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Common base p-n-p rotated horizontally (base horizontal bar at bottom) -->
      <circle cx="180" cy="58" r="32" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <line x1="160" y1="70" x2="200" y2="70" stroke="currentColor" stroke-width="3"/>
      <!-- Base down to bottom wire -->
      <line x1="180" y1="70" x2="180" y2="164" stroke="currentColor" stroke-width="2.2"/>
      <circle cx="180" cy="164" r="4" fill="currentColor"/>

      <!-- Left emitter (arrow pointing TO base) -->
      <line x1="168" y1="70" x2="150" y2="42" stroke="currentColor" stroke-width="2.2"/>
      <polygon points="166,68 164,53 155,58" fill="currentColor"/>
      <polyline points="150,42 64,42 64,164 296,164 296,42 210,42" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <!-- Right collector (no arrow) -->
      <line x1="192" y1="70" x2="210" y2="42" stroke="currentColor" stroke-width="2.2"/>

      <!-- Left voltage source 0,6В (arrow UP) -->
      <circle cx="64" cy="105" r="22" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2.2"/>
      <line x1="64" y1="122" x2="64" y2="90" stroke="currentColor" stroke-width="2.4" marker-end="url(#arr-s)"/>
      <text x="94" y="72" font-size="18" font-weight="700" fill="currentColor">0,6В</text>

      <!-- Right voltage source 0,6В (arrow UP) -->
      <circle cx="296" cy="105" r="22" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2.2"/>
      <line x1="296" y1="122" x2="296" y2="90" stroke="currentColor" stroke-width="2.4" marker-end="url(#arr-s)"/>
      <text x="225" y="72" font-size="18" font-weight="700" fill="currentColor">0,6В</text>
    </svg>
  `,

  // 7. Режим работы БТ: Инверсный (PDF p.11 Q1: слева 3В вниз, справа 0,6В вверх на p-n-p)
  bjt_mode_inv: `
    <svg viewBox="0 0 360 190" class="ep-svg" role="img" aria-label="Схема смещения биполярного транзистора">
      <defs>
        <marker id="arr-i" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <circle cx="180" cy="58" r="32" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <line x1="160" y1="70" x2="200" y2="70" stroke="currentColor" stroke-width="3"/>
      <line x1="180" y1="70" x2="180" y2="164" stroke="currentColor" stroke-width="2.2"/>
      <circle cx="180" cy="164" r="4" fill="currentColor"/>

      <!-- Left emitter (arrow pointing TO base) -->
      <line x1="168" y1="70" x2="150" y2="42" stroke="currentColor" stroke-width="2.2"/>
      <polygon points="166,68 164,53 155,58" fill="currentColor"/>
      <polyline points="150,42 64,42 64,164 296,164 296,42 210,42" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <!-- Right collector -->
      <line x1="192" y1="70" x2="210" y2="42" stroke="currentColor" stroke-width="2.2"/>

      <!-- Left voltage source 3В (arrow DOWN) -->
      <circle cx="64" cy="105" r="22" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2.2"/>
      <line x1="64" y1="88" x2="64" y2="120" stroke="currentColor" stroke-width="2.4" marker-end="url(#arr-i)"/>
      <text x="94" y="72" font-size="18" font-weight="700" fill="currentColor">3В</text>

      <!-- Right voltage source 0,6В (arrow UP) -->
      <circle cx="296" cy="105" r="22" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2.2"/>
      <line x1="296" y1="122" x2="296" y2="90" stroke="currentColor" stroke-width="2.4" marker-end="url(#arr-i)"/>
      <text x="225" y="72" font-size="18" font-weight="700" fill="currentColor">0,6В</text>
    </svg>
  `,

  // 8. Структура планарного биполярного p-n-p транзистора (photo_69)
  struct_bjt_pnp: `
    <svg viewBox="0 0 360 195" class="ep-svg" role="img" aria-label="Структура транзистора">
      <!-- Outer p substrate -->
      <rect x="40" y="54" width="280" height="122" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="2"/>
      <!-- Middle n well -->
      <path d="M 85 54 L 85 128 Q 85 138 95 138 L 245 138 Q 255 138 255 128 L 255 54 Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8"/>
      <!-- Inner p emitter -->
      <rect x="122" y="54" width="96" height="36" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="1.8"/>
      <!-- Labels -->
      <text x="170" y="78" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">p</text>
      <text x="170" y="121" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">n</text>
      <text x="170" y="164" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">p</text>
      <!-- 3 ohmic contacts & leads -->
      <g fill="currentColor" stroke="currentColor" stroke-width="2">
        <rect x="155" y="44" width="30" height="10"/>
        <line x1="170" y1="44" x2="170" y2="24"/>
        <circle cx="170" cy="20" r="4" fill="var(--surface-diagram, #fff)"/>

        <rect x="225" y="44" width="24" height="10"/>
        <line x1="237" y1="44" x2="237" y2="24"/>
        <circle cx="237" cy="20" r="4" fill="var(--surface-diagram, #fff)"/>

        <rect x="274" y="44" width="28" height="10"/>
        <line x1="288" y1="44" x2="288" y2="24"/>
        <circle cx="288" cy="20" r="4" fill="var(--surface-diagram, #fff)"/>
      </g>
    </svg>
  `,

  // 9. Структура МДП с индуцированным каналом (PDF p.6 Q1)
  struct_mos_ind: `
    <svg viewBox="0 0 320 200" class="ep-svg" role="img" aria-label="Структура МДП-транзистора">
      <!-- p substrate -->
      <rect x="45" y="52" width="230" height="114" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="2.2"/>
      <!-- n+ islands (no channel between them) -->
      <rect x="75" y="52" width="52" height="44" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
      <rect x="193" y="52" width="52" height="44" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
      <text x="101" y="79" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">n<tspan dy="-6" font-size="13">+</tspan></text>
      <text x="219" y="79" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">n<tspan dy="-6" font-size="13">+</tspan></text>
      <text x="235" y="148" text-anchor="middle" font-size="20" font-weight="700" fill="currentColor">p</text>

      <!-- Oxide dielectric layer -->
      <rect x="115" y="40" width="90" height="12" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="1.6"/>
      <!-- Metal gate -->
      <rect x="122" y="30" width="76" height="10" fill="currentColor"/>
      <line x1="160" y1="30" x2="160" y2="12" stroke="currentColor" stroke-width="2.2"/>
      <!-- Source & drain contacts -->
      <rect x="86" y="42" width="24" height="10" fill="currentColor"/>
      <line x1="98" y1="42" x2="98" y2="18" stroke="currentColor" stroke-width="2.2"/>
      <rect x="210" y="42" width="24" height="10" fill="currentColor"/>
      <line x1="222" y1="42" x2="222" y2="18" stroke="currentColor" stroke-width="2.2"/>
      <!-- Substrate contact -->
      <line x1="145" y1="166" x2="175" y2="166" stroke="currentColor" stroke-width="4"/>
      <line x1="160" y1="166" x2="160" y2="190" stroke="currentColor" stroke-width="2.2"/>
    </svg>
  `,

  // 10. Структура МДП со встроенным каналом (PDF p.6 Q2)
  struct_mos_dep: `
    <svg viewBox="0 0 320 200" class="ep-svg" role="img" aria-label="Структура МДП-транзистора со встроенным каналом">
      <!-- n substrate -->
      <rect x="45" y="52" width="230" height="114" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="2.2"/>
      <!-- Built-in p channel connecting p+ regions -->
      <rect x="127" y="52" width="66" height="16" fill="currentColor" fill-opacity="0.38" stroke="currentColor" stroke-width="1.4"/>
      <!-- p+ islands -->
      <rect x="75" y="52" width="52" height="44" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
      <rect x="193" y="52" width="52" height="44" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
      <text x="101" y="79" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">p<tspan dy="-6" font-size="13">+</tspan></text>
      <text x="219" y="79" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">p<tspan dy="-6" font-size="13">+</tspan></text>
      <text x="235" y="148" text-anchor="middle" font-size="20" font-weight="700" fill="currentColor">n</text>

      <!-- Oxide & Metal gate -->
      <rect x="115" y="40" width="90" height="12" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="1.6"/>
      <rect x="122" y="30" width="76" height="10" fill="currentColor"/>
      <line x1="160" y1="30" x2="160" y2="12" stroke="currentColor" stroke-width="2.2"/>
      <!-- Source & drain contacts -->
      <rect x="86" y="42" width="24" height="10" fill="currentColor"/>
      <line x1="98" y1="42" x2="98" y2="18" stroke="currentColor" stroke-width="2.2"/>
      <rect x="210" y="42" width="24" height="10" fill="currentColor"/>
      <line x1="222" y1="42" x2="222" y2="18" stroke="currentColor" stroke-width="2.2"/>
      <!-- Substrate contact -->
      <line x1="145" y1="166" x2="175" y2="166" stroke="currentColor" stroke-width="4"/>
      <line x1="160" y1="166" x2="160" y2="190" stroke="currentColor" stroke-width="2.2"/>
    </svg>
  `,

  // 11. Структура ПТ с управляющим p-n переходом (PDF p.13 Q2)
  struct_jfet: `
    <svg viewBox="0 0 340 195" class="ep-svg" role="img" aria-label="Структура полевого транзистора с p-n переходом">
      <defs>
        <marker id="arr-j" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- n-channel bar -->
      <rect x="65" y="46" width="210" height="104" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="2.2"/>
      <!-- Top & bottom p-gate regions -->
      <rect x="128" y="46" width="84" height="26" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
      <rect x="128" y="124" width="84" height="26" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
      <!-- Depletion boundaries (dashed) -->
      <path d="M 118 46 L 118 82 L 222 82 L 222 46" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4"/>
      <path d="M 118 150 L 118 114 L 222 114 L 222 150" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4"/>
      <!-- Labels -->
      <text x="170" y="65" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor">p</text>
      <text x="170" y="143" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor">p</text>
      <text x="248" y="138" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">n</text>
      <!-- Channel width W -->
      <line x1="172" y1="84" x2="172" y2="112" stroke="currentColor" stroke-width="1.6" marker-start="url(#arr-j)" marker-end="url(#arr-j)"/>
      <text x="184" y="104" font-family="serif" font-style="italic" font-size="17" font-weight="700" fill="currentColor">w</text>
      <!-- Gate wiring connecting top and bottom p -->
      <polyline points="170,46 170,22 36,22 36,172 170,172 170,150" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="170" y1="22" x2="170" y2="8" stroke="currentColor" stroke-width="2"/>
      <!-- Source / Drain terminals -->
      <line x1="36" y1="98" x2="65" y2="98" stroke="currentColor" stroke-width="2.2"/>
      <line x1="275" y1="98" x2="312" y2="98" stroke="currentColor" stroke-width="2.2"/>
    </svg>
  `,

  // 12. УГО МДП с индуцированным каналом p-типа (PDF p.8 Q1)
  sym_mos_ind_p: `
    <svg viewBox="0 0 180 160" class="ep-svg ep-svg-sm" role="img" aria-label="Условное обозначение транзистора">
      <circle cx="90" cy="80" r="46" fill="none" stroke="currentColor" stroke-width="2.4"/>
      <!-- Insulated gate (left) -->
      <line x1="22" y1="104" x2="68" y2="104" stroke="currentColor" stroke-width="2.4"/>
      <line x1="68" y1="48" x2="68" y2="112" stroke="currentColor" stroke-width="2.8"/>
      <!-- Dashed channel (3 segments = induced) -->
      <line x1="82" y1="48" x2="82" y2="66" stroke="currentColor" stroke-width="3"/>
      <line x1="82" y1="72" x2="82" y2="88" stroke="currentColor" stroke-width="3"/>
      <line x1="82" y1="94" x2="82" y2="112" stroke="currentColor" stroke-width="3"/>
      <!-- Drain, Substrate (arrow OUT = p-channel), Source -->
      <line x1="82" y1="57" x2="152" y2="57" stroke="currentColor" stroke-width="2.4"/>
      <line x1="82" y1="80" x2="152" y2="80" stroke="currentColor" stroke-width="2.4"/>
      <polygon points="118,80 100,72 100,88" fill="currentColor"/>
      <line x1="82" y1="103" x2="152" y2="103" stroke="currentColor" stroke-width="2.4"/>
    </svg>
  `,

  // 13. УГО МДП со встроенным каналом p-типа (photo_26, photo_16_34)
  sym_mos_dep_p: `
    <svg viewBox="0 0 180 160" class="ep-svg ep-svg-sm" role="img" aria-label="Условное обозначение транзистора">
      <circle cx="90" cy="80" r="46" fill="none" stroke="currentColor" stroke-width="2.4"/>
      <!-- Insulated gate (left) -->
      <line x1="22" y1="104" x2="68" y2="104" stroke="currentColor" stroke-width="2.4"/>
      <line x1="68" y1="48" x2="68" y2="112" stroke="currentColor" stroke-width="2.8"/>
      <!-- SOLID channel (built-in) -->
      <line x1="82" y1="48" x2="82" y2="112" stroke="currentColor" stroke-width="3.2"/>
      <!-- Drain, Substrate (arrow OUT = p-channel), Source -->
      <line x1="82" y1="57" x2="152" y2="57" stroke="currentColor" stroke-width="2.4"/>
      <line x1="82" y1="80" x2="152" y2="80" stroke="currentColor" stroke-width="2.4"/>
      <polygon points="118,80 100,72 100,88" fill="currentColor"/>
      <line x1="82" y1="103" x2="152" y2="103" stroke="currentColor" stroke-width="2.4"/>
    </svg>
  `,

  // 14. УГО светодиода (photo_70)
  sym_led: `
    <svg viewBox="0 0 180 150" class="ep-svg ep-svg-sm" role="img" aria-label="Условное обозначение диода">
      <defs>
        <marker id="arr-l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <circle cx="80" cy="82" r="40" fill="none" stroke="currentColor" stroke-width="2.4"/>
      <line x1="22" y1="82" x2="138" y2="82" stroke="currentColor" stroke-width="2.4"/>
      <!-- Diode triangle + bar -->
      <polygon points="62,64 62,100 96,82" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2.4"/>
      <line x1="96" y1="64" x2="96" y2="100" stroke="currentColor" stroke-width="3"/>
      <!-- Two emission arrows pointing out -->
      <line x1="104" y1="48" x2="136" y2="20" stroke="currentColor" stroke-width="2.2" marker-end="url(#arr-l)"/>
      <line x1="118" y1="58" x2="150" y2="30" stroke="currentColor" stroke-width="2.2" marker-end="url(#arr-l)"/>
    </svg>
  `,

  // 15. Сток-затворная характеристика: МДП с индуцированным каналом (photo_23)
  char_mos_ind: `
    <svg viewBox="0 0 320 220" class="ep-svg" role="img" aria-label="Сток-затворная характеристика">
      <defs>
        <marker id="arr-c1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <line x1="58" y1="184" x2="58" y2="24" stroke="currentColor" stroke-width="2" marker-end="url(#arr-c1)"/>
      <line x1="40" y1="184" x2="290" y2="184" stroke="currentColor" stroke-width="2" marker-end="url(#arr-c1)"/>
      <text x="70" y="34" font-size="15" font-weight="600" fill="currentColor">I<tspan dy="3" font-size="11">с</tspan><tspan dy="-3">, мА</tspan></text>
      <text x="260" y="206" font-size="15" font-weight="600" fill="currentColor">+U<tspan dy="3" font-size="11">з.и</tspan></text>
      <text x="42" y="202" font-size="14" fill="currentColor">0</text>
      <!-- Curve starting at threshold Uзи.пор > 0 -->
      <path d="M 118 184 Q 170 164 236 42" fill="none" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/>
      <circle cx="118" cy="184" r="4" fill="#2563EB"/>
      <text x="118" y="206" text-anchor="middle" font-size="14" font-weight="600" fill="currentColor">U<tspan dy="3" font-size="10">з.и. пор</tspan></text>
    </svg>
  `,

  // 16. Сток-затворная характеристика: МДП со встроенным каналом (photo_25, photo_17_34)
  char_mos_dep: `
    <svg viewBox="0 0 320 220" class="ep-svg" role="img" aria-label="Сток-затворная характеристика">
      <defs>
        <marker id="arr-c2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <line x1="160" y1="186" x2="160" y2="24" stroke="currentColor" stroke-width="2" marker-end="url(#arr-c2)"/>
      <line x1="36" y1="186" x2="294" y2="186" stroke="currentColor" stroke-width="2" marker-end="url(#arr-c2)"/>
      <text x="172" y="34" font-size="15" font-weight="600" fill="currentColor">+I<tspan dy="3" font-size="11">с</tspan><tspan dy="-3">, мА</tspan></text>
      <text x="36" y="208" font-size="15" font-weight="600" fill="currentColor">−U<tspan dy="3" font-size="11">з.и</tspan></text>
      <text x="155" y="206" font-size="14" fill="currentColor">0</text>
      <text x="262" y="208" font-size="15" font-weight="600" fill="currentColor">+U<tspan dy="3" font-size="11">з.и</tspan></text>
      <!-- Curve starts in negative U, crosses +Ic axis above 0, rises into positive U -->
      <path d="M 88 186 Q 170 162 248 42" fill="none" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/>
      <circle cx="88" cy="186" r="4" fill="#2563EB"/>
    </svg>
  `,

  // 17. Сток-затворная характеристика: ПТ с управляющим p-n переходом (photo_44)
  char_jfet: `
    <svg viewBox="0 0 320 220" class="ep-svg" role="img" aria-label="Сток-затворная характеристика">
      <defs>
        <marker id="arr-c3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <line x1="256" y1="184" x2="256" y2="24" stroke="currentColor" stroke-width="2" marker-end="url(#arr-c3)"/>
      <line x1="274" y1="184" x2="36" y2="184" stroke="currentColor" stroke-width="2" marker-end="url(#arr-c3)"/>
      <text x="268" y="34" font-size="15" font-weight="600" fill="currentColor">I<tspan dy="3" font-size="11">с</tspan></text>
      <text x="36" y="206" font-size="15" font-weight="600" fill="currentColor">−U<tspan dy="3" font-size="11">зи</tspan></text>
      <text x="262" y="204" font-size="14" fill="currentColor">0</text>
      <!-- Curve only in negative region, ending at Uзи = 0 -->
      <path d="M 96 184 Q 186 168 256 48" fill="none" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/>
      <circle cx="96" cy="184" r="4" fill="#2563EB"/>
      <text x="96" y="206" text-anchor="middle" font-size="14" font-weight="600" fill="currentColor">U<tspan dy="3" font-size="10">зи.отс</tspan></text>
    </svg>
  `,

  // 18. Сток-затворная характеристика с сеткой -8V..+8V (photo_53)
  char_cutoff_grid: `
    <svg viewBox="0 0 380 230" class="ep-svg" role="img" aria-label="Сток-затворная характеристика полевого транзистора">
      <!-- Outer box & grid -->
      <rect x="56" y="20" width="288" height="170" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <g stroke="currentColor" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="3 3">
        <line x1="92" y1="20" x2="92" y2="190"/><line x1="128" y1="20" x2="128" y2="190"/>
        <line x1="164" y1="20" x2="164" y2="190"/><line x1="236" y1="20" x2="236" y2="190"/>
        <line x1="272" y1="20" x2="272" y2="190"/><line x1="308" y1="20" x2="308" y2="190"/>
        <line x1="56" y1="41" x2="344" y2="41"/><line x1="56" y1="62" x2="344" y2="62"/>
        <line x1="56" y1="84" x2="344" y2="84"/><line x1="56" y1="126" x2="344" y2="126"/>
        <line x1="56" y1="147" x2="344" y2="147"/><line x1="56" y1="169" x2="344" y2="169"/>
      </g>
      <!-- Solid mid gridlines (0V and 25mA) -->
      <line x1="200" y1="20" x2="200" y2="190" stroke="currentColor" stroke-width="1.3"/>
      <line x1="56" y1="105" x2="344" y2="105" stroke="currentColor" stroke-width="1.3"/>

      <!-- Labels -->
      <g font-family="monospace" font-size="11" font-weight="600" fill="currentColor">
        <text x="50" y="25" text-anchor="end">50mA</text>
        <text x="50" y="109" text-anchor="end">25mA</text>
        <text x="50" y="191" text-anchor="end">0A</text>
        <text x="56" y="208" text-anchor="middle">-8.0V</text>
        <text x="128" y="208" text-anchor="middle">-4.0V</text>
        <text x="200" y="208" text-anchor="middle">0V</text>
        <text x="272" y="208" text-anchor="middle">4.0V</text>
        <text x="344" y="208" text-anchor="middle">8.0V</text>
      </g>
      <!-- Characteristic curve: 0 from -8V to -4V, rises through ~7mA at 0V to 50mA at ~6.5V -->
      <path d="M 56 190 L 128 190 Q 210 185 316 20" fill="none" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/>
      <circle cx="128" cy="190" r="4.5" fill="#DC2626"/>
    </svg>
  `,

  // === OPTION SYMBOLS FOR SYMBOL-CHOICE QUESTIONS (photo_43 & PDF p.2 Q2) ===
  opt_sym_npn: `
    <svg viewBox="0 0 110 100" class="ep-opt-svg" role="img" aria-label="Символ 1">
      <circle cx="58" cy="50" r="28" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <line x1="48" y1="33" x2="48" y2="67" stroke="currentColor" stroke-width="3"/>
      <line x1="16" y1="50" x2="48" y2="50" stroke="currentColor" stroke-width="2.2"/>
      <line x1="48" y1="42" x2="72" y2="26" stroke="currentColor" stroke-width="2.2"/>
      <line x1="72" y1="26" x2="72" y2="10" stroke="currentColor" stroke-width="2.2"/>
      <line x1="48" y1="58" x2="72" y2="74" stroke="currentColor" stroke-width="2.2"/>
      <line x1="72" y1="74" x2="72" y2="90" stroke="currentColor" stroke-width="2.2"/>
      <!-- n-p-n arrow pointing AWAY from base -->
      <polygon points="71,73 61,61 56,69" fill="currentColor"/>
    </svg>
  `,
  opt_sym_pnp: `
    <svg viewBox="0 0 110 100" class="ep-opt-svg" role="img" aria-label="Символ p-n-p">
      <circle cx="58" cy="50" r="28" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <line x1="48" y1="33" x2="48" y2="67" stroke="currentColor" stroke-width="3"/>
      <line x1="16" y1="50" x2="48" y2="50" stroke="currentColor" stroke-width="2.2"/>
      <line x1="48" y1="42" x2="72" y2="26" stroke="currentColor" stroke-width="2.2"/>
      <line x1="72" y1="26" x2="72" y2="10" stroke="currentColor" stroke-width="2.2"/>
      <line x1="48" y1="58" x2="72" y2="74" stroke="currentColor" stroke-width="2.2"/>
      <line x1="72" y1="74" x2="72" y2="90" stroke="currentColor" stroke-width="2.2"/>
      <!-- p-n-p arrow pointing TO base -->
      <polygon points="50,59 60,71 65,63" fill="currentColor"/>
    </svg>
  `,
  opt_sym_jfet_p: `
    <svg viewBox="0 0 110 100" class="ep-opt-svg" role="img" aria-label="Полевой транзистор p-канал">
      <circle cx="58" cy="50" r="28" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <line x1="56" y1="30" x2="56" y2="70" stroke="currentColor" stroke-width="3"/>
      <polyline points="56,36 74,36 74,12" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <polyline points="56,64 74,64 74,88" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <line x1="18" y1="64" x2="56" y2="64" stroke="currentColor" stroke-width="2.2"/>
      <!-- Arrow pointing LEFT (away from channel) -->
      <polygon points="32,64 44,58 44,70" fill="currentColor"/>
    </svg>
  `,
  opt_sym_jfet_n: `
    <svg viewBox="0 0 110 100" class="ep-opt-svg" role="img" aria-label="Полевой транзистор n-канал">
      <circle cx="58" cy="50" r="28" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <line x1="56" y1="30" x2="56" y2="70" stroke="currentColor" stroke-width="3"/>
      <polyline points="56,36 74,36 74,12" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <polyline points="56,64 74,64 74,88" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <line x1="18" y1="64" x2="56" y2="64" stroke="currentColor" stroke-width="2.2"/>
      <!-- Arrow pointing RIGHT (toward channel) -->
      <polygon points="52,64 40,58 40,70" fill="currentColor"/>
    </svg>
  `,
  opt_sym_thyristor: `
    <svg viewBox="0 0 110 100" class="ep-opt-svg" role="img" aria-label="Тиристор">
      <line x1="55" y1="12" x2="55" y2="88" stroke="currentColor" stroke-width="2.4"/>
      <polygon points="38,68 72,68 55,38" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2.4"/>
      <line x1="36" y1="38" x2="74" y2="38" stroke="currentColor" stroke-width="2.8"/>
      <polyline points="68,38 80,22 92,22" fill="none" stroke="currentColor" stroke-width="2.2"/>
    </svg>
  `,
  opt_sym_triac: `
    <svg viewBox="0 0 110 100" class="ep-opt-svg" role="img" aria-label="Симистор">
      <line x1="32" y1="36" x2="82" y2="36" stroke="currentColor" stroke-width="2.4"/>
      <line x1="32" y1="64" x2="82" y2="64" stroke="currentColor" stroke-width="2.4"/>
      <line x1="57" y1="14" x2="57" y2="36" stroke="currentColor" stroke-width="2.2"/>
      <line x1="57" y1="64" x2="57" y2="86" stroke="currentColor" stroke-width="2.2"/>
      <polygon points="38,36 56,36 47,64" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
      <polygon points="58,64 76,64 67,36" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
      <polyline points="42,64 30,44 20,44" fill="none" stroke="currentColor" stroke-width="2.2"/>
    </svg>
  `,
  opt_sym_mos_ind: `
    <svg viewBox="0 0 110 100" class="ep-opt-svg" role="img" aria-label="МДП транзистор">
      <circle cx="58" cy="50" r="28" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <line x1="20" y1="64" x2="46" y2="64" stroke="currentColor" stroke-width="2.2"/>
      <line x1="46" y1="32" x2="46" y2="68" stroke="currentColor" stroke-width="2.6"/>
      <line x1="55" y1="32" x2="55" y2="41" stroke="currentColor" stroke-width="2.8"/>
      <line x1="55" y1="45" x2="55" y2="55" stroke="currentColor" stroke-width="2.8"/>
      <line x1="55" y1="59" x2="55" y2="68" stroke="currentColor" stroke-width="2.8"/>
      <line x1="55" y1="36" x2="92" y2="36" stroke="currentColor" stroke-width="2.2"/>
      <line x1="55" y1="50" x2="92" y2="50" stroke="currentColor" stroke-width="2.2"/>
      <line x1="55" y1="64" x2="92" y2="64" stroke="currentColor" stroke-width="2.2"/>
      <polygon points="62,50 72,45 72,55" fill="currentColor"/>
    </svg>
  `,

  // === 4 SCHEMATICS FOR "На каком рисунке изображен эмиттерный повторитель?" (photo_87..91) ===
  // Option 1: Ключ с диодом Шоттки (ОЭ)
  sch_schottky_key: `
    <svg viewBox="0 0 360 190" class="ep-sch-svg" role="img" aria-label="Схема 1">
      <!-- Input & Rг -->
      <circle cx="28" cy="95" r="4" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
      <line x1="32" y1="95" x2="55" y2="95" stroke="currentColor" stroke-width="2"/>
      <rect x="55" y="86" width="44" height="18" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="77" y="78" text-anchor="middle" font-size="14" font-weight="600" fill="currentColor">R<tspan dy="3" font-size="10">г</tspan></text>
      <line x1="99" y1="95" x2="178" y2="95" stroke="currentColor" stroke-width="2"/>
      <circle cx="118" cy="95" r="3.5" fill="currentColor"/>

      <!-- Schottky diode VD between base & collector -->
      <polyline points="118,95 118,58 152,58" fill="none" stroke="currentColor" stroke-width="2"/>
      <polygon points="152,48 152,68 172,58" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
      <polyline points="178,48 172,48 172,68 166,68" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <line x1="172" y1="58" x2="210" y2="58" stroke="currentColor" stroke-width="2"/>
      <text x="162" y="40" text-anchor="middle" font-size="14" font-weight="600" fill="currentColor">VD</text>

      <!-- Transistor VT (n-p-n, common emitter) -->
      <circle cx="195" cy="95" r="24" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="185" y1="81" x2="185" y2="109" stroke="currentColor" stroke-width="2.8"/>
      <line x1="178" y1="95" x2="185" y2="95" stroke="currentColor" stroke-width="2"/>
      <line x1="185" y1="88" x2="210" y2="74" stroke="currentColor" stroke-width="2"/>
      <line x1="185" y1="102" x2="210" y2="116" stroke="currentColor" stroke-width="2"/>
      <polygon points="208,115 200,105 196,112" fill="currentColor"/>
      <text x="226" y="102" font-size="15" font-weight="700" fill="currentColor">VT</text>

      <!-- Collector Rк to +Uип and output -->
      <line x1="210" y1="74" x2="210" y2="58" stroke="currentColor" stroke-width="2"/>
      <circle cx="210" cy="58" r="3.5" fill="currentColor"/>
      <rect x="201" y="18" width="18" height="34" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="227" y="42" font-size="14" font-weight="600" fill="currentColor">R<tspan dy="3" font-size="10">к</tspan></text>
      <polyline points="210,18 210,10 264,10" fill="none" stroke="currentColor" stroke-width="2"/>
      <circle cx="268" cy="10" r="3.5" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
      <text x="278" y="18" font-size="14" font-weight="700" fill="currentColor">+U<tspan dy="3" font-size="10">ИП</tspan></text>
      <line x1="210" y1="58" x2="270" y2="58" stroke="currentColor" stroke-width="2"/>
      <circle cx="274" cy="58" r="4" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>

      <!-- Ground rail & emitter grounded -->
      <line x1="210" y1="116" x2="210" y2="162" stroke="currentColor" stroke-width="2"/>
      <circle cx="210" cy="162" r="3.5" fill="currentColor"/>
      <line x1="210" y1="162" x2="210" y2="174" stroke="currentColor" stroke-width="2"/>
      <line x1="196" y1="174" x2="224" y2="174" stroke="currentColor" stroke-width="2.6"/>
      <line x1="28" y1="162" x2="274" y2="162" stroke="currentColor" stroke-width="2"/>
      <circle cx="28" cy="162" r="4" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
      <circle cx="274" cy="162" r="4" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>

      <!-- Uвх / Uвых arrows -->
      <line x1="28" y1="103" x2="28" y2="154" stroke="currentColor" stroke-width="1.3"/>
      <text x="38" y="135" font-size="13" fill="currentColor">U<tspan dy="3" font-size="10">вх</tspan></text>
      <line x1="274" y1="66" x2="274" y2="154" stroke="currentColor" stroke-width="1.3"/>
      <text x="284" y="118" font-size="13" fill="currentColor">U<tspan dy="3" font-size="10">вых</tspan></text>
    </svg>
  `,

  // Option 3 (CORRECT): Эмиттерный повторитель с вольтодобавкой (ОК)
  sch_emitter_follower: `
    <svg viewBox="0 0 380 200" class="ep-sch-svg" role="img" aria-label="Схема эмиттерного повторителя">
      <!-- Source Eг, Rг, C1 -->
      <circle cx="28" cy="134" r="13" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <text x="28" y="139" text-anchor="middle" font-size="14" fill="currentColor">~</text>
      <text x="45" y="146" font-size="12" fill="currentColor">E<tspan dy="2" font-size="9">г</tspan></text>
      <line x1="28" y1="121" x2="28" y2="108" stroke="currentColor" stroke-width="1.8"/>
      <rect x="21" y="76" width="14" height="32" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <text x="40" y="96" font-size="12" fill="currentColor">R<tspan dy="2" font-size="9">г</tspan></text>
      <polyline points="28,76 28,68 68,68" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <!-- C1 -->
      <line x1="68" y1="56" x2="68" y2="80" stroke="currentColor" stroke-width="2.4"/>
      <line x1="75" y1="56" x2="75" y2="80" stroke="currentColor" stroke-width="2.4"/>
      <text x="72" y="50" text-anchor="middle" font-size="12" fill="currentColor">C<tspan dy="2" font-size="9">1</tspan></text>
      <line x1="75" y1="68" x2="184" y2="68" stroke="currentColor" stroke-width="1.8"/>

      <!-- Divider R1, R2, R3 + Bootstrap C -->
      <line x1="94" y1="18" x2="94" y2="34" stroke="currentColor" stroke-width="1.8"/>
      <rect x="87" y="34" width="14" height="30" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <text x="106" y="54" font-size="12" fill="currentColor">R<tspan dy="2" font-size="9">1</tspan></text>
      <line x1="94" y1="64" x2="94" y2="118" stroke="currentColor" stroke-width="1.8"/>
      <rect x="87" y="118" width="14" height="32" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <text x="106" y="138" font-size="12" fill="currentColor">R<tspan dy="2" font-size="9">2</tspan></text>
      <line x1="94" y1="150" x2="94" y2="168" stroke="currentColor" stroke-width="1.8"/>

      <!-- R3 -->
      <circle cx="128" cy="68" r="3" fill="currentColor"/>
      <rect x="121" y="76" width="14" height="28" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <text x="140" y="96" font-size="12" fill="currentColor">R<tspan dy="2" font-size="9">3</tspan></text>
      <line x1="128" y1="68" x2="128" y2="76" stroke="currentColor" stroke-width="1.8"/>
      <line x1="128" y1="104" x2="128" y2="112" stroke="currentColor" stroke-width="1.8"/>
      <line x1="94" y1="112" x2="168" y2="112" stroke="currentColor" stroke-width="1.8"/>
      <!-- Bootstrap C -->
      <line x1="168" y1="100" x2="168" y2="124" stroke="currentColor" stroke-width="2.4"/>
      <line x1="175" y1="100" x2="175" y2="124" stroke="currentColor" stroke-width="2.4"/>
      <text x="172" y="94" text-anchor="middle" font-size="12" fill="currentColor">C</text>
      <line x1="175" y1="112" x2="216" y2="112" stroke="currentColor" stroke-width="1.8"/>

      <!-- Transistor VT (n-p-n, collector directly to +Uип) -->
      <circle cx="200" cy="68" r="22" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="191" y1="55" x2="191" y2="81" stroke="currentColor" stroke-width="2.6"/>
      <line x1="184" y1="68" x2="191" y2="68" stroke="currentColor" stroke-width="2"/>
      <line x1="191" y1="61" x2="216" y2="47" stroke="currentColor" stroke-width="2"/>
      <line x1="191" y1="75" x2="216" y2="89" stroke="currentColor" stroke-width="2"/>
      <polygon points="214,88 206,79 202,85" fill="currentColor"/>
      <text x="228" y="68" font-size="15" font-weight="700" fill="currentColor">VT</text>

      <!-- Collector directly to +Uип rail -->
      <line x1="216" y1="47" x2="216" y2="18" stroke="currentColor" stroke-width="2"/>
      <circle cx="216" cy="18" r="3.5" fill="currentColor"/>
      <line x1="94" y1="18" x2="270" y2="18" stroke="currentColor" stroke-width="2"/>
      <circle cx="274" cy="18" r="3.5" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
      <text x="284" y="24" font-size="14" font-weight="700" fill="currentColor">+U<tspan dy="3" font-size="10">ИП</tspan></text>

      <!-- Emitter resistor Rэ & output C2 -> Rн -->
      <line x1="216" y1="89" x2="216" y2="122" stroke="currentColor" stroke-width="2"/>
      <circle cx="216" cy="112" r="3.5" fill="currentColor"/>
      <rect x="209" y="122" width="14" height="32" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <text x="228" y="144" font-size="13" font-weight="600" fill="currentColor">R<tspan dy="3" font-size="10">э</tspan></text>
      <line x1="216" y1="154" x2="216" y2="168" stroke="currentColor" stroke-width="2"/>

      <!-- C2 & Rн -->
      <line x1="216" y1="112" x2="262" y2="112" stroke="currentColor" stroke-width="1.8"/>
      <line x1="262" y1="100" x2="262" y2="124" stroke="currentColor" stroke-width="2.4"/>
      <line x1="269" y1="100" x2="269" y2="124" stroke="currentColor" stroke-width="2.4"/>
      <text x="266" y="94" text-anchor="middle" font-size="12" fill="currentColor">C<tspan dy="2" font-size="9">2</tspan></text>
      <line x1="269" y1="112" x2="326" y2="112" stroke="currentColor" stroke-width="1.8"/>
      <rect x="293" y="122" width="14" height="32" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="300" y1="112" x2="300" y2="122" stroke="currentColor" stroke-width="1.8"/>
      <line x1="300" y1="154" x2="300" y2="168" stroke="currentColor" stroke-width="1.8"/>
      <text x="312" y="144" font-size="13" font-weight="600" fill="currentColor">R<tspan dy="3" font-size="10">н</tspan></text>
      <text x="336" y="144" font-size="13" font-weight="600" fill="currentColor">U<tspan dy="3" font-size="10">вых</tspan></text>

      <!-- Ground rail -->
      <line x1="28" y1="147" x2="28" y2="168" stroke="currentColor" stroke-width="1.8"/>
      <line x1="28" y1="168" x2="332" y2="168" stroke="currentColor" stroke-width="2"/>
      <circle cx="216" cy="168" r="3.5" fill="currentColor"/>
      <line x1="216" y1="168" x2="216" y2="180" stroke="currentColor" stroke-width="2"/>
      <line x1="202" y1="180" x2="230" y2="180" stroke="currentColor" stroke-width="2.6"/>
    </svg>
  `,

  // Option 4: Усилительный каскад с ОЭ
  sch_common_emitter_amp: `
    <svg viewBox="0 0 360 190" class="ep-sch-svg" role="img" aria-label="Схема каскада с общим эмиттером">
      <!-- ~Uвх & C1 -->
      <circle cx="34" cy="134" r="14" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <text x="34" y="139" text-anchor="middle" font-size="15" fill="currentColor">~</text>
      <text x="53" y="144" font-size="13" fill="currentColor">U<tspan dy="3" font-size="10">вх</tspan></text>
      <polyline points="34,120 34,104 68,104" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="68" y1="90" x2="68" y2="118" stroke="currentColor" stroke-width="2.4"/>
      <line x1="76" y1="90" x2="76" y2="118" stroke="currentColor" stroke-width="2.4"/>
      <text x="72" y="82" text-anchor="middle" font-size="13" fill="currentColor">C1</text>
      <line x1="76" y1="104" x2="146" y2="104" stroke="currentColor" stroke-width="1.8"/>

      <!-- Rб & Rк to +Uип -->
      <line x1="112" y1="104" x2="112" y2="62" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="112" cy="104" r="3.5" fill="currentColor"/>
      <rect x="104" y="28" width="16" height="34" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <text x="125" y="50" font-size="13" font-weight="600" fill="currentColor">R<tspan dy="3" font-size="10">б</tspan></text>
      <line x1="112" y1="28" x2="112" y2="16" stroke="currentColor" stroke-width="1.8"/>

      <rect x="169" y="28" width="16" height="34" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <text x="190" y="50" font-size="13" font-weight="600" fill="currentColor">R<tspan dy="3" font-size="10">к</tspan></text>
      <line x1="177" y1="28" x2="177" y2="16" stroke="currentColor" stroke-width="1.8"/>
      <line x1="112" y1="16" x2="254" y2="16" stroke="currentColor" stroke-width="2"/>
      <circle cx="177" cy="16" r="3.5" fill="currentColor"/>
      <circle cx="258" cy="16" r="3.5" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
      <text x="268" y="22" font-size="14" font-weight="700" fill="currentColor">+U<tspan dy="3" font-size="10">ИП</tspan></text>

      <!-- Transistor VT (n-p-n, emitter grounded) -->
      <circle cx="162" cy="104" r="24" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="152" y1="90" x2="152" y2="118" stroke="currentColor" stroke-width="2.8"/>
      <line x1="146" y1="104" x2="152" y2="104" stroke="currentColor" stroke-width="2"/>
      <line x1="152" y1="96" x2="177" y2="82" stroke="currentColor" stroke-width="2"/>
      <line x1="152" y1="112" x2="177" y2="126" stroke="currentColor" stroke-width="2"/>
      <polygon points="175,125 167,115 163,122" fill="currentColor"/>
      <text x="192" y="106" font-size="15" font-weight="700" fill="currentColor">VT</text>
      <line x1="177" y1="82" x2="177" y2="62" stroke="currentColor" stroke-width="2"/>
      <circle cx="177" cy="76" r="3.5" fill="currentColor"/>

      <!-- C2 & Rн from collector -->
      <line x1="177" y1="76" x2="232" y2="76" stroke="currentColor" stroke-width="1.8"/>
      <line x1="232" y1="62" x2="232" y2="90" stroke="currentColor" stroke-width="2.4"/>
      <line x1="240" y1="62" x2="240" y2="90" stroke="currentColor" stroke-width="2.4"/>
      <text x="236" y="54" text-anchor="middle" font-size="13" fill="currentColor">C2</text>
      <line x1="240" y1="76" x2="312" y2="76" stroke="currentColor" stroke-width="1.8"/>
      <line x1="280" y1="76" x2="280" y2="104" stroke="currentColor" stroke-width="1.8"/>
      <rect x="272" y="104" width="16" height="36" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="280" y1="140" x2="280" y2="164" stroke="currentColor" stroke-width="1.8"/>
      <text x="294" y="128" font-size="13" font-weight="600" fill="currentColor">R<tspan dy="3" font-size="10">н</tspan></text>
      <text x="318" y="128" font-size="13" font-weight="600" fill="currentColor">U<tspan dy="3" font-size="10">вых</tspan></text>

      <!-- Ground rail -->
      <line x1="34" y1="148" x2="34" y2="164" stroke="currentColor" stroke-width="1.8"/>
      <line x1="177" y1="126" x2="177" y2="164" stroke="currentColor" stroke-width="2"/>
      <circle cx="177" cy="164" r="3.5" fill="currentColor"/>
      <line x1="177" y1="164" x2="177" y2="176" stroke="currentColor" stroke-width="2"/>
      <line x1="163" y1="176" x2="191" y2="176" stroke="currentColor" stroke-width="2.6"/>
      <line x1="34" y1="164" x2="314" y2="164" stroke="currentColor" stroke-width="2"/>
    </svg>
  `,

  // Option 5: Ключ с ускоряющим конденсатором C||R (ОЭ)
  sch_rc_speedup_key: `
    <svg viewBox="0 0 360 190" class="ep-sch-svg" role="img" aria-label="Схема ключа с ускоряющей RC-цепочкой">
      <!-- Input, Rг -->
      <circle cx="26" cy="98" r="4" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
      <line x1="30" y1="98" x2="46" y2="98" stroke="currentColor" stroke-width="2"/>
      <rect x="46" y="90" width="36" height="16" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <text x="64" y="82" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">R<tspan dy="2" font-size="10">г</tspan></text>
      <line x1="82" y1="98" x2="112" y2="98" stroke="currentColor" stroke-width="2"/>
      <circle cx="98" cy="98" r="3.5" fill="currentColor"/>

      <!-- Parallel R || C -->
      <rect x="112" y="90" width="36" height="16" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <text x="130" y="82" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">R</text>
      <line x1="148" y1="98" x2="184" y2="98" stroke="currentColor" stroke-width="2"/>
      <circle cx="162" cy="98" r="3.5" fill="currentColor"/>
      <polyline points="98,98 98,54 126,54" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="126" y1="42" x2="126" y2="66" stroke="currentColor" stroke-width="2.4"/>
      <line x1="134" y1="42" x2="134" y2="66" stroke="currentColor" stroke-width="2.4"/>
      <text x="130" y="34" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">C</text>
      <polyline points="134,54 162,54 162,98" fill="none" stroke="currentColor" stroke-width="1.8"/>

      <!-- Transistor VT (n-p-n, emitter grounded) -->
      <circle cx="200" cy="98" r="24" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="190" y1="84" x2="190" y2="112" stroke="currentColor" stroke-width="2.8"/>
      <line x1="184" y1="98" x2="190" y2="98" stroke="currentColor" stroke-width="2"/>
      <line x1="190" y1="91" x2="215" y2="77" stroke="currentColor" stroke-width="2"/>
      <line x1="190" y1="105" x2="215" y2="119" stroke="currentColor" stroke-width="2"/>
      <polygon points="213,118 205,108 201,115" fill="currentColor"/>
      <text x="230" y="104" font-size="15" font-weight="700" fill="currentColor">VT</text>

      <!-- Collector Rк & output -->
      <line x1="215" y1="77" x2="215" y2="62" stroke="currentColor" stroke-width="2"/>
      <circle cx="215" cy="64" r="3.5" fill="currentColor"/>
      <rect x="206" y="24" width="18" height="36" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <text x="230" y="48" font-size="13" font-weight="600" fill="currentColor">R<tspan dy="3" font-size="10">к</tspan></text>
      <polyline points="215,24 215,14 268,14" fill="none" stroke="currentColor" stroke-width="2"/>
      <circle cx="272" cy="14" r="3.5" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
      <text x="282" y="20" font-size="14" font-weight="700" fill="currentColor">+U<tspan dy="3" font-size="10">ИП</tspan></text>
      <line x1="215" y1="64" x2="274" y2="64" stroke="currentColor" stroke-width="2"/>
      <circle cx="278" cy="64" r="4" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>

      <!-- Ground rail -->
      <line x1="215" y1="119" x2="215" y2="162" stroke="currentColor" stroke-width="2"/>
      <circle cx="215" cy="162" r="3.5" fill="currentColor"/>
      <line x1="215" y1="162" x2="215" y2="174" stroke="currentColor" stroke-width="2"/>
      <line x1="201" y1="174" x2="229" y2="174" stroke="currentColor" stroke-width="2.6"/>
      <line x1="26" y1="162" x2="278" y2="162" stroke="currentColor" stroke-width="2"/>
      <circle cx="26" cy="162" r="4" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
      <circle cx="278" cy="162" r="4" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>

      <line x1="26" y1="106" x2="26" y2="154" stroke="currentColor" stroke-width="1.3"/>
      <text x="34" y="138" font-size="13" fill="currentColor">U<tspan dy="3" font-size="10">вх</tspan></text>
      <line x1="278" y1="72" x2="278" y2="154" stroke="currentColor" stroke-width="1.3"/>
      <text x="288" y="122" font-size="13" fill="currentColor">U<tspan dy="3" font-size="10">вых</tspan></text>
    </svg>
  `
};

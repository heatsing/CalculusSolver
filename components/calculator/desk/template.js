export const template = `
<link rel="stylesheet" href="/scientific/desk.css">
<div class="workbench">
<section class="device" aria-label="Scientific keypad">
  <div class="device-head"><h2>Scientific Calculator</h2><div class="solar" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>
  <div class="lcd"><div class="lcd-top"><span><b id="lcd-angle">RAD</b><b id="lcd-fmt">NORM</b><b id="lcd-shift" hidden>SHIFT</b><b id="lcd-alpha" hidden>ALPHA</b><b id="lcd-mem" hidden>M</b><b id="lcd-over" hidden>OVR</b></span><span class="lcd-bars" aria-hidden="true">▂▃▅▆</span></div>
  <input id="expression" aria-label="Scientific expression" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Enter an expression" maxlength="300">
  <output id="answer" aria-label="Scientific result" aria-live="polite">0</output></div>
  <div class="modes"><div class="small-seg" aria-label="Angle units"><button id="rad">RAD</button><button id="deg">DEG</button><button id="grad">GRAD</button></div><div class="small-seg"><button id="format" title="Switch number format">NORM</button></div><button id="history-short" aria-label="Keypad history"><i data-icon="history"></i></button><button id="help" aria-label="Scientific keypad help">?</button></div>
  <div class="device-nav"><div class="pair"><button class="key shift" id="shift">SHIFT</button><button class="key alpha" id="alpha">ALPHA</button></div>
    <div class="direction" aria-label="Cursor and history"><button data-nav="up" aria-label="Previous calculation">▲</button><button data-nav="left" aria-label="Move cursor left">◀</button><button data-nav="right" aria-label="Move cursor right">▶</button><button data-nav="down" aria-label="Next calculation">▼</button></div>
    <div class="pair"><button class="key" id="mode-key" title="Choose an instrument or configure the keypad">MODE</button><button class="key" id="on" title="Turn the keypad on">ON</button></div></div>
  <div class="function-pad" id="functions"></div><div class="number-pad" id="numbers"></div>
</section>
<section class="side" id="tools" aria-label="Scientific tools">
  <nav class="tabs" aria-label="Scientific tool panels"></nav>
  <article class="panel"><div class="panel-head"><h2 id="tool-title">Function graph</h2><span id="tool-glyph" class="tool-glyph" aria-hidden="true">ƒ</span></div><div id="tool-body"></div></article>
</section></div>
<dialog id="manual"><div class="modal-head"><h2>Using the keypad</h2><button aria-label="Close keypad help" id="close" class="icon-btn">×</button></div>
<p>Type an expression or use the keys. Press Enter or = to calculate. Use DEL to edit and AC to clear the display.</p>
<dl><dt>Secondary functions</dt><dd>SHIFT selects the caption above a key. ALPHA selects a letter. Use STO or RCL and pick a register to store or recall a value.</dd>
<dt>Variables</dt><dd>Open Variables, enter a value and press Enter. Use the + beside a variable to insert its name at the keypad cursor. Graphs vary x (and y in 3D) while other saved variables stay constant.</dd>
<dt>Angles and display</dt><dd>RAD, DEG and GRAD apply to keypad, graphs and numerical calculus. S⇔D switches fractions and decimals. ENG uses powers of ten in multiples of three.</dd>
<dt>Navigation</dt><dd>Left and right move the cursor. Up and down recall earlier calculations. Use MODE for the full instrument list and setup.</dd>
<dt>Graphs</dt><dd>Use x in a curve, or x and y in a surface. Drag to rotate a surface. The Integral panel uses numerical integration.</dd></dl></dialog>`;

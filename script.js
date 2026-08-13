/* ===================================================================
   PRECISION LOOP — logic
   Keeps full-precision values alive under rounded display values,
   then proves the loop (÷B then ×B) can close exactly.
   =================================================================== */

const els = {
  numA: document.getElementById('numA'),
  numB: document.getElementById('numB'),
  runBtn: document.getElementById('runBtn'),
  loopDiagram: document.getElementById('loopDiagram'),
  nodeA: document.getElementById('nodeA'),
  nodeDiv: document.getElementById('nodeDiv'),
  nodeMul: document.getElementById('nodeMul'),
  nodeResult: document.getElementById('nodeResult'),
  readoutRounded: document.getElementById('readoutRounded'),
  readoutRoundedDiff: document.getElementById('readoutRoundedDiff'),
  readoutExact: document.getElementById('readoutExact'),
  readoutExactDiff: document.getElementById('readoutExactDiff'),
  gaugeFill: document.getElementById('gaugeFill'),
  gaugeNeedle: document.getElementById('gaugeNeedle'),
  gaugeValue: document.getElementById('gaugeValue'),
  verdict: document.getElementById('verdict'),
  verdictText: document.getElementById('verdictText'),
};

const GAUGE_ARC_LENGTH = 267; // ~ π * radius(85), matches the SVG path
const RUN_ANIMATION_MS = 780; // must roughly match the CSS wire-pulse timing

function formatDisplay(num) {
  return Number(num.toFixed(2)).toString();
}

function formatExact(num) {
  // Show enough decimals to make "full precision" visible and honest
  // about IEEE 754's own floor, without an unreadable wall of digits.
  return num.toFixed(10);
}

function formatDiff(diff) {
  const abs = Math.abs(diff);
  if (abs < 1e-9) return '0 (exact)';
  return (diff > 0 ? '+' : '') + diff.toExponential(4);
}

function runCalculation() {
  const a = parseFloat(els.numA.value);
  const b = parseFloat(els.numB.value);

  if (Number.isNaN(a) || Number.isNaN(b) || b === 0) {
    els.verdict.dataset.state = 'open';
    els.verdictText.textContent = b === 0
      ? 'Division by zero is undefined — pick a non-zero divisor.'
      : 'Enter a valid number for both A and B.';
    return;
  }

  // --- the two paths ---
  const exactDivision = a / b;                       // full precision, never truncated
  const displayDivision = Number(exactDivision.toFixed(2)); // what a human would see & (wrongly) reuse

  const exactMultiply = exactDivision * b;            // correct: multiply the source
  const roundedMultiply = displayDivision * b;         // common bug: multiply the label

  const exactDiff = exactMultiply - a;
  const roundedDiff = roundedMultiply - a;

  // --- populate the loop diagram ---
  els.nodeA.textContent = formatDisplay(a);
  els.nodeDiv.textContent = formatDisplay(exactDivision);
  els.nodeMul.textContent = formatDisplay(roundedMultiply);
  els.nodeResult.textContent = formatDisplay(exactMultiply);

  // --- populate readout cards ---
  els.readoutRounded.textContent = formatDisplay(roundedMultiply);
  els.readoutRoundedDiff.textContent = 'Δ ' + formatDiff(roundedDiff) + ' from A';

  els.readoutExact.textContent = formatExact(exactMultiply);
  els.readoutExactDiff.textContent = 'Δ ' + formatDiff(exactDiff) + ' from A';

  // --- gauge: visualise the rounded path's drift as a fraction of A ---
  const referenceScale = Math.max(Math.abs(a) * 0.05, 1e-6);
  const driftFraction = Math.min(Math.abs(roundedDiff) / referenceScale, 1);
  const angleDeg = -90 + driftFraction * 180;

  els.gaugeNeedle.style.transform = `rotate(${angleDeg}deg)`;
  els.gaugeFill.style.strokeDashoffset = String(GAUGE_ARC_LENGTH * (1 - driftFraction));
  els.gaugeValue.textContent = formatDiff(roundedDiff);

  let gaugeColor = 'var(--accent-cyan)';
  if (driftFraction > 0.35) gaugeColor = 'var(--accent-red)';
  else if (driftFraction > 0.02) gaugeColor = 'var(--accent-amber)';
  els.gaugeFill.style.stroke = gaugeColor;

  // --- verdict ---
  const closed = Math.abs(exactDiff) < 1e-6;
  els.verdict.dataset.state = closed ? 'closed' : 'open';
  els.verdictText.textContent = closed
    ? `Closed loop — the full-precision path returns A exactly (drift ${formatDiff(exactDiff)}).`
    : `Open loop — even the full-precision path drifted by ${formatDiff(exactDiff)}. Check your inputs.`;

  // --- animate the wire pulses, then lock the diagram's color state ---
  const diagram = els.loopDiagram;
  diagram.dataset.state = 'running';
  window.setTimeout(() => {
    diagram.dataset.state = closed ? 'good' : 'bad';
  }, RUN_ANIMATION_MS);
}

els.runBtn.addEventListener('click', runCalculation);

[els.numA, els.numB].forEach((input) => {
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') runCalculation();
  });
});

document.querySelectorAll('.preset').forEach((btn) => {
  btn.addEventListener('click', () => {
    els.numA.value = btn.dataset.a;
    els.numB.value = btn.dataset.b;
    runCalculation();
  });
});

// Run once on load with the default 100 / 3 example so the panel
// never looks empty or unfinished.
runCalculation();
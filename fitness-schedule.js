function showWeek(section, button) {
  document.getElementById('ppl-section').style.display = 'none';
  document.getElementById('muscles-section').style.display = 'none';
  document.getElementById('nutrition-section').style.display = 'none';
  document.getElementById('setypes-section').style.display = 'none';
  document.getElementById(section + '-section').style.display = 'block';

  document.querySelectorAll('.week-btn').forEach((btn) => btn.classList.remove('active'));
  if (button) {
    button.classList.add('active');
  }
}

function calcMacros() {
  const weight = parseFloat(document.getElementById('weight-input').value);
  if (!weight || weight < 20 || weight > 300) {
    document.getElementById('macro-results').innerHTML = '<div style="color:var(--accent);font-style:italic;font-size:11px">Please enter a valid weight (kg)</div>';
    return;
  }

  const proteinG = (1.2 * weight).toFixed(0);
  const carbsG = (2.4 * weight).toFixed(0);
  const fatsG = (0.9 * weight).toFixed(0);
  const proteinK = (proteinG * 4).toFixed(0);
  const carbsK = (carbsG * 4).toFixed(0);
  const fatsK = (fatsG * 9).toFixed(0);
  const total = parseInt(proteinK, 10) + parseInt(carbsK, 10) + parseInt(fatsK, 10);
  const maintenance = Math.round(total + 600);

  document.getElementById('macro-results').innerHTML = `
    <div class="macro-row"><span class="macro-key">Weight</span><span class="macro-val">${weight} kg</span></div>
    <div class="macro-row"><span class="macro-key">Protein</span><span class="macro-val">${proteinG}g → ${proteinK} kcal</span></div>
    <div class="macro-row"><span class="macro-key">Carbs</span><span class="macro-val">${carbsG}g → ${carbsK} kcal</span></div>
    <div class="macro-row"><span class="macro-key">Fats</span><span class="macro-val">${fatsG}g → ${fatsK} kcal</span></div>
    <div class="macro-row" style="border-top:2px solid var(--ink);margin-top:8px;padding-top:8px">
      <span class="macro-key">TOTAL (deficit)</span><span class="macro-val">${total} kcal</span>
    </div>
    <div class="macro-row"><span class="macro-key">Est. Maintenance</span><span class="macro-val">~${maintenance} kcal</span></div>
    <div class="macro-row"><span class="macro-key">Deficit</span><span class="macro-val">~${maintenance - total} kcal</span></div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.week-btn').forEach((button) => {
    button.addEventListener('click', () => {
      showWeek(button.dataset.section, button);
    });
  });

  const calcButton = document.getElementById('calc-macros-btn');
  if (calcButton) {
    calcButton.addEventListener('click', calcMacros);
  }
});
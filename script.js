const dice = document.getElementById('dice');
const rollBtn = document.getElementById('rollBtn');
const resetBtn = document.getElementById('resetBtn');
const resultEl = document.getElementById('result');

rollBtn.addEventListener('click', () => {
  dice.classList.add('roll');
  resultEl.textContent = 'Rolling...';

  setTimeout(() => {
    const n = Math.floor(Math.random() * 6) + 1;
    dice.setAttribute('data-face', String(n));
    dice.classList.remove('roll');
    resultEl.textContent = `You rolled a ${n}! `;
  }, 700);
});

resetBtn.addEventListener('click', () => {
  dice.setAttribute('data-face', '1');
  resultEl.textContent = 'Click “Roll Dice” to roll.';
});

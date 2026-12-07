// Bill Splitter – Part 9 Debug Clinic. All 11 bugs have been fixed.

const tips = [0, 10, 15, 20];
let selectedTip = 0;

const tipBox = document.querySelector('#tips');
const billInput = document.querySelector('#bill');
const peopleInput = document.querySelector('#people');
const result = document.querySelector('#result');

// Create exactly one button for each available tip percentage.
for (let i = 0; i < tips.length; i++) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'tip-btn';
  button.dataset.tip = tips[i];
  button.textContent = `${tips[i]}%`;
  tipBox.append(button);
}

// Use delegation so all tip buttons are handled by one listener.
tipBox.addEventListener('click', (event) => {
  const button = event.target.closest('.tip-btn');
  if (!button) return;

  selectedTip = Number(button.dataset.tip);
  for (const b of tipBox.querySelectorAll('.tip-btn')) {
    b.classList.toggle('selected', b === button);
  }
});

// Return a whole-shilling amount rather than undefined.
const round = (x) => Math.round(x);

const formatKsh = (amount) => `KSh ${amount.toLocaleString('en-KE')}`;

// Calculate the bill without navigating away from the page.
document.querySelector('#split-form').addEventListener('submit', (event) => {
  event.preventDefault();

  const bill = Number(billInput.value);
  const people = Number(peopleInput.value);

  if (people < 1) {
    result.textContent = 'Please enter at least 1 person.';
    return;
  }

  const total = bill + bill * selectedTip / 100;
  const each = round(total / people);

  result.textContent = `Total with ${selectedTip}% tip: ${formatKsh(total)} – each person pays ${formatKsh(each)}`;
});

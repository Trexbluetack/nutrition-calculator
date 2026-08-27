const form = document.querySelector('#calorie-form');
const message = document.querySelector('#form-message');
const resultContent = document.querySelector('#result-content');
const resultStatus = document.querySelector('#result-status');
const bmrValue = document.querySelector('#bmr-value');
const activityValue = document.querySelector('#activity-value');

form.addEventListener('change', (event) => {
  if (event.target.name === 'goal') {
    document.querySelectorAll('.goal-option').forEach((option) => option.classList.toggle('selected', option.querySelector('input').checked));
  }
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const age = Number(document.querySelector('#age').value);
  const weight = Number(document.querySelector('#weight').value);
  const height = Number(document.querySelector('#height').value);
  const sex = document.querySelector('input[name="sex"]:checked').value;
  const activity = Number(document.querySelector('input[name="activity"]:checked').value);
  const goal = document.querySelector('input[name="goal"]:checked').value;

  if (!age || !weight || !height || age < 15 || age > 100 || weight < 25 || height < 100) {
    message.textContent = 'Add realistic age, weight, and height values to continue.';
    return;
  }

  const bmr = (10 * weight) + (6.25 * height) - (5 * age) + (sex === 'male' ? 5 : -161);
  const maintenance = Math.round(bmr * activity);
  const adjustment = goal === 'lose' ? -500 : goal === 'gain' ? 300 : 0;
  const target = Math.max(Math.round((maintenance + adjustment) / 10) * 10, 1200);
  const goalText = goal === 'lose' ? 'calories for a gentle deficit' : goal === 'gain' ? 'calories for a gentle surplus' : 'calories to maintain your weight';

  message.textContent = '';
  resultStatus.textContent = 'Calculated just now';
  resultContent.innerHTML = `<div><p class="result-number">${target.toLocaleString()}</p><p class="result-label">${goalText}</p><p class="result-advice">Use this as a starting point. Watch how your energy, hunger, and weight respond over a few weeks.</p></div>`;
  bmrValue.textContent = `${Math.round(bmr).toLocaleString()} kcal`;
  activityValue.textContent = `${maintenance.toLocaleString()} kcal`;
});

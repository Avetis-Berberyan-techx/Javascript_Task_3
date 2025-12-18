import { counter } from './counter.js';
import { getCounter, increment, reset } from './counter.js';

//getting elements
const currentValue = document.getElementsByClassName('counter__value')[0];
const incrementBtn = document.getElementsByClassName(
  'counter__button--increment'
)[0];
const resetBtn = document.getElementsByClassName('counter__button--reset')[0];
const submitButton = document.getElementById('submit');
const welcomeMessage = document.getElementById('welcome_message');
const error = document.getElementById('error');
// Logic

currentValue.textContent = getCounter();

incrementBtn.addEventListener('click', () => {
  increment();
  currentValue.textContent = getCounter();
});

resetBtn.addEventListener('click', () => {
  reset();
  currentValue.textContent = getCounter();
});

submitButton.addEventListener('click', () => {
  console.log(1111111111111111111);
  let count = getCounter();
  if (count > 2) {
    welcomeMessage.innerHTML = 'Welcome';
    error.innerHTML = '';
    error.style = '';
  } else {
    welcomeMessage.innerHTML = '';
    error.innerHTML = 'Error';
    error.style = `
    color:red;
    border-color:red;
    `;
  }
});

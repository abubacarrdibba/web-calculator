let display = document.getElementById('display');
let historyList = document.getElementById('history-list');
let history = [];

// Store calculation results in history
function addHistory(calculation, result) {
  history.push({ calculation, result });
  updateHistoryDisplay();
}

// Update the history list on the page
function updateHistoryDisplay() {
  historyList.innerHTML = '';  // Clear the history list
  history.forEach((item, index) => {
    let historyItem = document.createElement('li');
    historyItem.textContent = `${item.calculation} = ${item.result}`;
    historyItem.onclick = () => display.value = item.calculation;  // Allow reuse of history
    historyList.appendChild(historyItem);
  });
}

// Clear the display
function clearDisplay() {
  display.value = '';
}

// Append value to the display
function appendToDisplay(value) {
  display.value += value;
}

// Calculate the result and handle errors
function calculateResult() {
  try {
    let result = display.value;

    // Replace math functions with JavaScript equivalents
    result = result.replace(/\^/g, '**');
    result = result.replace(/sqrt/g, 'Math.sqrt');
    result = result.replace(/sin/g, 'Math.sin');
    result = result.replace(/cos/g, 'Math.cos');
    result = result.replace(/tan/g, 'Math.tan');

    let calculatedValue = eval(result);  // Using eval to calculate the result

    display.value = calculatedValue;
    addHistory(result, calculatedValue);  // Store the calculation in history
  } catch (e) {
    display.value = 'Error';
  }
}

// Toggle dark mode
function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
  document.querySelector('.calculator').classList.toggle('dark-mode');
  document.querySelectorAll('button').forEach(button => {
    button.classList.toggle('dark-mode');
  });
  document.getElementById('dark-mode-toggle').classList.toggle('dark-mode');
}

// Clear the history
function clearHistory() {
  history = [];
  updateHistoryDisplay();
}

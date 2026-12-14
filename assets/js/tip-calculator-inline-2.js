function readNumericInput(value) {
  var s = String(value).trim();
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s)) return NaN;
  var n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}

function calculateTip() {
  var bill = readNumericInput(document.getElementById('bill-amount').value);
  var percent = readNumericInput(document.getElementById('tip-percent').value);
  var peopleInput = document.getElementById('people-splitting').value.trim();
  var people = Number(peopleInput);

  if (!Number.isFinite(bill) || !Number.isFinite(percent) || bill < 0 || percent < 0) {
    showError('Enter a valid non-negative bill amount and tip percentage.');
    return;
  }

  if (peopleInput === '' || !Number.isInteger(people) || people < 1) {
    showError('Enter a whole number of people (1 or more).');
    return;
  }
  
  var tipAmount = bill * (percent / 100);
  var totalBill = bill + tipAmount;
  var amountPerPerson = totalBill / people;
  if (!Number.isFinite(tipAmount) || !Number.isFinite(totalBill) || !Number.isFinite(amountPerPerson)) {
    showError('These values are too large to calculate safely. Please enter smaller numbers.');
    return;
  }
  
  var resultHtml = '<div class="result-box"><h3>Tip Amount: $' + tipAmount.toFixed(2) + '</h3>';
  resultHtml += '<p>Total Bill: $' + totalBill.toFixed(2) + '</p>';
  resultHtml += '<p>Per Person (split ' + people + '): $' + amountPerPerson.toFixed(2) + '</p>';
  resultHtml += '<p class="sub-text">Bill: $' + bill.toFixed(2) + ' with ' + percent + '% tip</p></div>';
  
  document.getElementById('tip-result').innerHTML = resultHtml;
  showSuccess('Tip calculated successfully.');
}

function resetTip() {
  document.getElementById('tip-result').innerHTML = '';
  document.getElementById('bill-amount').value = '';
  document.getElementById('tip-percent').value = '';
  document.getElementById('people-splitting').value = '1';
  showSuccess('Form reset.');
}

function showError(msg) {
  alert('Error: ' + msg);
}

function showSuccess(msg) {
  var result = document.getElementById('tip-result');
  if (result) {
    result.style.color = '#2ecc71';
  }
}

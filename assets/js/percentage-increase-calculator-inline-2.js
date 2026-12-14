function readNumericInput(value) {\n  var s = String(value).trim();\n  if (!/^[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:e[+-]?\\d+)?$/i.test(s)) return NaN;\n  var n = Number(s);\n  return Number.isFinite(n) ? n : NaN;\n}\n\nfunction calculatePercentage() {
  var original = readNumericInput(document.getElementById('original-value').value);
  var newVal = readNumericInput(document.getElementById('new-value').value);
  
  if (isNaN(original) || isNaN(newVal) || original === 0) {
    showError('Please enter valid values (original cannot be 0).');
    return;
  }
  
  var change = ((newVal - original) / original) * 100;
  var absChange = Math.abs(change);
  
  var resultHtml = '<div class="result-box"><h3>' + (change >= 0 ? 'Increase' : 'Decrease') + '</h3>';
  resultHtml += '<p>' + absChange.toFixed(2) + '% ' + (change >= 0 ? 'increase' : 'decrease') + '</p>';
  resultHtml += '<p>From: ' + original.toFixed(2) + ' To: ' + newVal.toFixed(2) + '</p>';
  resultHtml += '<p class="sub-text">Percentage change calculation</p></div>';
  
  document.getElementById('percentage-result').innerHTML = resultHtml;
  showSuccess('Percentage change calculated successfully.');
}

function resetPercentage() {
  document.getElementById('percentage-result').innerHTML = '';
  document.getElementById('original-value').value = '';
  document.getElementById('new-value').value = '';
  showSuccess('Form reset.');
}

function showError(msg) {
  alert('Error: ' + msg);
}

function showSuccess(msg) {
  var result = document.getElementById('percentage-result');
  if (result) {
    result.style.color = '#2ecc71';
  }
}

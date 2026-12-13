function calculateTime() {
  var value = parseFloat(document.getElementById('time-value').value);
  var operation = document.getElementById('operation').value;
  var unit = document.getElementById('unit').value;
  
  if (isNaN(value) || value < 0) {
    showError('Please enter a valid time value.');
    return;
  }
  
  var msBase = value * (unit === 'hours' ? 3600000 : unit === 'minutes' ? 60000 : 1000);
  
  var resultMs;
  if (operation === 'add') {
    resultMs = msBase;
  } else {
    resultMs = -msBase;
  }
  
  var totalSeconds = Math.round(resultMs / 1000);
  var hours = Math.floor(Math.abs(totalSeconds) / 3600);
  var minutes = Math.floor((Math.abs(totalSeconds) % 3600) / 60);
  var seconds = Math.abs(totalSeconds) % 60;
  
  var resultHtml = '<div class="result-box"><h3>Result</h3>';
  resultHtml += '<p>' + (operation === 'add' ? 'Added' : 'Subtracted') + ' ' + value + ' ' + unit;
  resultHtml += '<br>' + (hours > 0 ? hours + ' hours ' : '');
  resultHtml += (minutes > 0 ? minutes + ' minutes ' : '');
  resultHtml += (seconds > 0 ? seconds + ' seconds' : '') + '</p>';
  resultHtml += '<p class="sub-text">Operation: ' + operation + '</p></div>';
  
  document.getElementById('time-result').innerHTML = resultHtml;
  showSuccess('Time calculated successfully.');
}

function resetTime() {
  document.getElementById('time-result').innerHTML = '';
  document.getElementById('time-value').value = '';
  document.getElementById('operation').selectedIndex = 0;
  document.getElementById('unit').selectedIndex = 0;
  showSuccess('Form reset.');
}

function showError(msg) {
  alert('Error: ' + msg);
}

function showSuccess(msg) {
  var result = document.getElementById('time-result');
  if (result) {
    result.style.color = '#2ecc71';
  }
}

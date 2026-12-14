function calculateTime() {
  var input = document.getElementById('time-value');
  var value = Number(input.value);
  var unit = document.getElementById('unit').value;
  var result = document.getElementById('time-result');

  if (input.value.trim() === '' || !Number.isFinite(value) || value < 0) {
    showError('Please enter a valid duration of zero or more.');
    input.focus();
    return;
  }

  var totalSeconds = Math.round(value * (unit === 'hours' ? 3600 : unit === 'minutes' ? 60 : 1));
  if (!Number.isSafeInteger(totalSeconds)) {
    showError('This duration is too large to convert accurately. Please enter a smaller value.');
    input.focus();
    return;
  }
  var hours = Math.floor(totalSeconds / 3600);
  var minutes = Math.floor((totalSeconds % 3600) / 60);
  var seconds = totalSeconds % 60;
  var parts = [];
  if (hours) parts.push(hours + ' ' + (hours === 1 ? 'hour' : 'hours'));
  if (minutes) parts.push(minutes + ' ' + (minutes === 1 ? 'minute' : 'minutes'));
  if (seconds || parts.length === 0) parts.push(seconds + ' ' + (seconds === 1 ? 'second' : 'seconds'));

  result.innerHTML =
    '<div class="result-box"><h3>Converted Duration</h3>' +
    '<p>' + parts.join(' ') + '</p>' +
    '<p class="sub-text">Equivalent to ' + totalSeconds.toLocaleString() + ' seconds.</p></div>';
  showSuccess('Duration converted.');
}

function resetTime() {
  document.getElementById('time-result').innerHTML = '';
  document.getElementById('time-value').value = '';
  document.getElementById('unit').selectedIndex = 0;
  showSuccess('Form reset.');
}

function showError(msg) {
  alert('Error: ' + msg);
}

function showSuccess(msg) {
  var result = document.getElementById('time-result');
  if (result) result.style.color = '#2ecc71';
}

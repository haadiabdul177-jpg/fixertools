function calculateDays() {
  var startValue = document.getElementById('start-date').value;
  var endValue = document.getElementById('end-date').value;
  var start = new Date(startValue + 'T00:00:00Z');
  var end = new Date(endValue + 'T00:00:00Z');
  
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    showError('Please enter both dates.');
    return;
  }
  
  var msDiff = Math.abs(end - start);
  var days = Math.round(msDiff / 86400000);
  
  var resultHtml = '<div class="result-box"><h3>' + days + ' days</h3>';
  resultHtml += '<p class="sub-text">Between ' + start.toLocaleDateString(undefined, {timeZone: 'UTC'}) + ' and ' + end.toLocaleDateString(undefined, {timeZone: 'UTC'}) + '</p>';
  var dateRelation = end.getTime() === start.getTime()
    ? 'Both dates are the same'
    : (end > start ? 'End date is later' : 'Start date is later');
  resultHtml += '<div class="details">' + dateRelation + '</div></div>';
  
  document.getElementById('days-result').innerHTML = resultHtml;
  showSuccess('Days calculated successfully.');
}

function resetDays() {
  document.getElementById('days-result').innerHTML = '';
  document.getElementById('start-date').value = '';
  document.getElementById('end-date').value = '';
  showSuccess('Form reset.');
}

function showError(msg) {
  alert('Error: ' + msg);
}

function showSuccess(msg) {
  var result = document.getElementById('days-result');
  if (result) {
    result.style.color = '#2ecc71';
  }
}

function calculateDays() {
  var start = new Date(document.getElementById('start-date').value);
  var end = new Date(document.getElementById('end-date').value);
  
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    showError('Please enter both dates.');
    return;
  }
  
  var msDiff = Math.abs(end - start);
  var days = Math.floor(msDiff / (1000 * 60 * 60 * 24));
  
  var resultHtml = '<div class="result-box"><h3>' + days + ' days</h3>';
  resultHtml += '<p class="sub-text">Between ' + start.toLocaleDateString() + ' and ' + end.toLocaleDateString() + '</p>';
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

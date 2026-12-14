function escapeHtml(value) {
  return String(value).replace(/[&<>\"']/g, function (char) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' })[char];
  });
}

function reverseText() {
  var input = document.getElementById('text-input').value;
  
  if (!input || input.trim() === '') {
    showError('Please enter some text.');
    return;
  }
  
  var reversed = Array.from(input).reverse().join('');
  
  var resultHtml = '<div class="result-box"><h3>Reversed Text</h3>';
  resultHtml += '<p><strong>' + escapeHtml(input) + '</strong></p>';
  resultHtml += '<p>' + escapeHtml(reversed) + '</p>';
  resultHtml += '<p class="sub-text">Original text reversed character by character</p></div>';
  
  document.getElementById('text-result').innerHTML = resultHtml;
  showSuccess('Text reversed successfully.');
}

function resetText() {
  document.getElementById('text-input').value = '';
  document.getElementById('text-result').innerHTML = '';
  showSuccess('Form reset.');
}

function showError(msg) {
  alert('Error: ' + msg);
}

function showSuccess(msg) {
  var result = document.getElementById('text-result');
  if (result) {
    result.style.color = '#2ecc71';
  }
}

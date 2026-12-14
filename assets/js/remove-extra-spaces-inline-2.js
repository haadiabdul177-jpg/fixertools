function escapeHtml(value) {
  return String(value).replace(/[&<>\"']/g, function (char) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' })[char];
  });
}

function cleanText() {
  var input = document.getElementById('text-input').value;
  var removeLeading = document.getElementById('remove-leading').checked;
  var removeTrailing = document.getElementById('remove-trailing').checked;
  var collapseDuplicates = document.getElementById('collapse-duplicates').checked;
  
  if (!input || input.trim() === '') {
    showError('Please enter some text.');
    return;
  }
  
  var result = input;
  
  if (removeLeading) {
    result = result.replace(/^[^\S\r\n]+/gm, '');
  }
  if (removeTrailing) {
    result = result.replace(/[^\S\r\n]+$/gm, '');
  }
  if (collapseDuplicates) {
    result = result.replace(/[^\S\r\n]{2,}/g, ' ');
  }
  
  var resultHtml = '<div class="result-box"><h3>Cleaned Text</h3>';
  resultHtml += '<p><strong>Original:</strong> ' + escapeHtml(input) + '</p>';
  resultHtml += '<p><strong>Cleaned:</strong> ' + escapeHtml(result) + '</p>';
  resultHtml += '<p class="sub-text">Extra spaces removed successfully</p></div>';
  
  document.getElementById('clean-result').innerHTML = resultHtml;
  showSuccess('Text cleaned successfully.');
}

function resetText() {
  document.getElementById('text-input').value = '';
  document.getElementById('remove-leading').checked = true;
  document.getElementById('remove-trailing').checked = true;
  document.getElementById('collapse-duplicates').checked = true;
  document.getElementById('clean-result').innerHTML = '';
  showSuccess('Form reset.');
}

function showError(msg) {
  alert('Error: ' + msg);
}

function showSuccess(msg) {
  var result = document.getElementById('clean-result');
  if (result) {
    result.style.color = '#2ecc71';
  }
}

function removeDuplicates() {
  var input = document.getElementById('text-input').value;
  var caseSensitive = document.getElementById('case-sensitive').checked;
  
  if (!input || input.trim() === '') {
    showError('Please enter some text.');
    return;
  }
  
  var lines = input.split('\n');
  var uniqueLines = [];
  var seen = new Set();
  
  lines.forEach(function(line) {
    var key = caseSensitive ? line : line.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      uniqueLines.push(line);
    }
  });
  
  var result = uniqueLines.join('\n');
  
  var resultHtml = '<div class="result-box"><h3>Unique Text</h3>';
  resultHtml += '<p><strong>Original lines:</strong> ' + lines.length + '</p>';
  resultHtml += '<p><strong>Unique lines:</strong> ' + uniqueLines.length + '</p>';
  resultHtml += '<p><strong>Removed:</strong> ' + (lines.length - uniqueLines.length) + '</p>';
  resultHtml += '<p><strong>Result:</strong></p>';
  resultHtml += '<pre id="unique-result" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre>';
  resultHtml += '<p class="sub-text">Duplicate lines removed successfully</p></div>';
  
  document.getElementById('remove-result').innerHTML = resultHtml;
  document.getElementById('unique-result').textContent = result;
  showSuccess('Duplicates removed successfully.');
}

function resetText() {
  document.getElementById('text-input').value = '';
  document.getElementById('case-sensitive').checked = true;
  document.getElementById('remove-result').innerHTML = '';
  showSuccess('Form reset.');
}

function showError(msg) {
  alert('Error: ' + msg);
}

function showSuccess(msg) {
  var result = document.getElementById('remove-result');
  if (result) {
    result.style.color = '#2ecc71';
  }
}

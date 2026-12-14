function countText() {
  var input = document.getElementById('text-input').value;
  var includeSpaces = document.getElementById('include-spaces').checked;
  var includeParagraphs = document.getElementById('include-paragraphs').checked;

  if (!input || input.trim() === '') {
    showError('Please enter some text.');
    return;
  }

  var words = input.trim().split(/\s+/).length;
  var charsWithSpaces = Array.from(input).length;
  var charsWithoutSpaces = Array.from(input.replace(/\s/g, '')).length;
  var paragraphs = input.split(/\n\s*\n/).filter(function(p) { return p.trim().length > 0; });
  var selectedChars = includeSpaces ? charsWithSpaces : charsWithoutSpaces;
  var resultHtml = '<div class="result-box"><h3>Counting Results</h3>';
  resultHtml += '<p><strong>Words:</strong> ' + words + '</p>';
  resultHtml += '<p><strong>Characters (' + (includeSpaces ? 'with spaces' : 'without spaces') + '):</strong> ' + selectedChars + '</p>';

  if (includeParagraphs) {
    var paragraphCharCounts = paragraphs.map(function(p) {
      return Array.from(includeSpaces ? p : p.replace(/\s/g, '')).length;
    });
    var totalParagraphChars = paragraphCharCounts.reduce(function(total, count) { return total + count; }, 0);
    var averageChars = paragraphCharCounts.length ? (totalParagraphChars / paragraphCharCounts.length).toFixed(1) : '0';
    resultHtml += '<p><strong>Paragraphs:</strong> ' + paragraphs.length + '</p>';
    resultHtml += '<p><strong>Average characters per paragraph:</strong> ' + averageChars + '</p>';
  }

  resultHtml += '<p class="sub-text">Text analytics generated successfully</p></div>';

  document.getElementById('count-result').innerHTML = resultHtml;
  showSuccess('Text counted successfully.');
}

function resetText() {
  document.getElementById('text-input').value = '';
  document.getElementById('include-spaces').checked = true;
  document.getElementById('include-paragraphs').checked = true;
  document.getElementById('count-result').innerHTML = '';
  showSuccess('Form reset.');
}

function showError(msg) {
  alert('Error: ' + msg);
}

function showSuccess(msg) {
  var result = document.getElementById('count-result');
  if (result) {
    result.style.color = '#2ecc71';
  }
}

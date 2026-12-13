function countText() {
  var input = document.getElementById('text-input').value;
  
  if (!input || input.trim() === '') {
    showError('Please enter some text.');
    return;
  }
  
  var words = input.trim().split(/\s+/).length;
  var charsWithSpaces = input.length;
  var charsWithoutSpaces = input.replace(/\s/g, '').length;
  var paragraphs = input.split(/\n\s*\n/).filter(function(p) { return p.trim().length > 0; }).length;
  var charsWithSpacesPerParagraph = paragraphs > 0 ? Math.ceil(charsWithSpaces / paragraphs) : 0;
  var charsWithoutSpacesPerParagraph = paragraphs > 0 ? Math.ceil(charsWithoutSpaces / paragraphs) : 0;
  
  var resultHtml = '<div class="result-box"><h3>Counting Results</h3>';
  resultHtml += '<p><strong>Words:</strong> ' + words + '</p>';
  resultHtml += '<p><strong>Characters (with spaces):</strong> ' + charsWithSpaces + '</p>';
  resultHtml += '<p><strong>Characters (without spaces):</strong> ' + charsWithoutSpaces + '</p>';
  resultHtml += '<p><strong>Paragraphs:</strong> ' + paragraphs + '</p>';
  resultHtml += '<p><strong>Avg. chars per paragraph (with spaces):</strong> ' + charsWithSpacesPerParagraph + '</p>';
  resultHtml += '<p><strong>Avg. chars per paragraph (without spaces):</strong> ' + charsWithoutSpacesPerParagraph + '</p>';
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

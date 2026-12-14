function escapeHtml(value) {
  return String(value).replace(/[&<>\"']/g, function (char) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' })[char];
  });
}

function calculateAgeDifference() {
  var dob1 = new Date(document.getElementById('person1-dob').value);
  var dob2 = new Date(document.getElementById('person2-dob').value);
  var name1 = escapeHtml(document.getElementById('person1-name').value || 'Person 1');
  var name2 = escapeHtml(document.getElementById('person2-name').value || 'Person 2');
  
  if (Number.isNaN(dob1.getTime()) || Number.isNaN(dob2.getTime())) {
    showError('Please enter both dates of birth.');
    return;
  }
  
  var msDiff = Math.abs(dob2 - dob1);
  var years = Math.floor(msDiff / (1000 * 60 * 60 * 24 * 365.25));
  var months = Math.floor((msDiff % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24 * 30.44));
  var days = Math.floor((msDiff % (1000 * 60 * 60 * 24 * 30.44)) / (1000 * 60 * 60 * 24));
  
  var resultHtml = '<div class="result-box"><h3>' + (years > 0 ? years + ' years ' : '') + (months > 0 ? months + ' months ' : '') + days + ' days</h3>';
  resultHtml += '<p class="sub-text">Age difference between ' + name1 + ' and ' + name2 + '</p>';
  resultHtml += '<div class="details">' + (dob1 > dob2 ? name1 + ' is older' : name2 + ' is older') + '</div></div>';
  
  document.getElementById('age-difference-result').innerHTML = resultHtml;
  showSuccess('Age difference calculated successfully.');
}

function resetAgeDifference() {
  document.getElementById('age-difference-result').innerHTML = '';
  document.getElementById('person1-name').value = '';
  document.getElementById('person1-dob').value = '';
  document.getElementById('person2-name').value = '';
  document.getElementById('person2-dob').value = '';
  showSuccess('Form reset.');
}

function showError(msg) {
  alert('Error: ' + msg);
}

function showSuccess(msg) {
  // Simple success feedback
  var result = document.getElementById('age-difference-result');
  if (result) {
    result.style.color = '#2ecc71';
  }
}

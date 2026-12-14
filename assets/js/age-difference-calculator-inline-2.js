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
  
  var earlier = dob1 <= dob2 ? dob1 : dob2;
  var later = dob1 <= dob2 ? dob2 : dob1;

  function clampedDate(year, month, day) {
    var normalized = new Date(Date.UTC(year, month, 1));
    var lastDay = new Date(Date.UTC(normalized.getUTCFullYear(), normalized.getUTCMonth() + 1, 0)).getUTCDate();
    return new Date(Date.UTC(normalized.getUTCFullYear(), normalized.getUTCMonth(), Math.min(day, lastDay)));
  }

  var years = later.getUTCFullYear() - earlier.getUTCFullYear();
  var anniversary = clampedDate(earlier.getUTCFullYear() + years, earlier.getUTCMonth(), earlier.getUTCDate());
  if (anniversary > later) {
    years--;
    anniversary = clampedDate(earlier.getUTCFullYear() + years, earlier.getUTCMonth(), earlier.getUTCDate());
  }

  var months = (later.getUTCFullYear() - anniversary.getUTCFullYear()) * 12 +
    (later.getUTCMonth() - anniversary.getUTCMonth());
  var monthAnchor = clampedDate(anniversary.getUTCFullYear(), anniversary.getUTCMonth() + months, anniversary.getUTCDate());
  if (monthAnchor > later) {
    months--;
    monthAnchor = clampedDate(anniversary.getUTCFullYear(), anniversary.getUTCMonth() + months, anniversary.getUTCDate());
  }
  var days = Math.round((later.getTime() - monthAnchor.getTime()) / 86400000);
  
  var resultHtml = '<div class="result-box"><h3>' + (years > 0 ? years + ' years ' : '') + (months > 0 ? months + ' months ' : '') + days + ' days</h3>';
  resultHtml += '<p class="sub-text">Age difference between ' + name1 + ' and ' + name2 + '</p>';
  var ageOrder = dob1.getTime() === dob2.getTime()
    ? 'Both have the same date of birth'
    : (dob1 < dob2 ? name1 + ' is older' : name2 + ' is older');
  resultHtml += '<div class="details">' + ageOrder + '</div></div>';
  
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

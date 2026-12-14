function readNumericInput(value) {\n  var s = String(value).trim();\n  if (!/^[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:e[+-]?\\d+)?$/i.test(s)) return NaN;\n  var n = Number(s);\n  return Number.isFinite(n) ? n : NaN;\n}\n\nfunction calculateDiscount() {
  var price = readNumericInput(document.getElementById('original-price').value);
  var percent = readNumericInput(document.getElementById('discount-percent').value);
  
  if (isNaN(price) || isNaN(percent) || price < 0 || percent < 0 || percent > 100) {
    showError('Enter a non-negative price and a discount percentage from 0 to 100.');
    return;
  }
  
  var discountAmount = (price * percent) / 100;
  var finalPrice = price - discountAmount;
  
  var resultHtml = '<div class="result-box"><h3>Savings: $' + discountAmount.toFixed(2) + '</h3>';
  resultHtml += '<p>Final Price: $' + finalPrice.toFixed(2) + '</p>';
  resultHtml += '<p class="sub-text">Original Price: $' + price.toFixed(2) + ' with ' + percent + '% discount</p></div>';
  
  document.getElementById('discount-result').innerHTML = resultHtml;
  showSuccess('Discount calculated successfully.');
}

function resetDiscount() {
  document.getElementById('discount-result').innerHTML = '';
  document.getElementById('original-price').value = '';
  document.getElementById('discount-percent').value = '';
  showSuccess('Form reset.');
}

function showError(msg) {
  alert('Error: ' + msg);
}

function showSuccess(msg) {
  var result = document.getElementById('discount-result');
  if (result) {
    result.style.color = '#2ecc71';
  }
}

(function(){
  var $=function(i){return document.getElementById(i)},MAIL='supportfixertools@gmail.com';
  function flash(msg){var o=$('ok');o.textContent=msg;o.classList.add('show')}
  function copy(text,done){
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,fallback)}else fallback();
    function fallback(){var t=document.createElement('textarea');t.value=text;t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(e){}document.body.removeChild(t)}
  }
  $('copyMail').addEventListener('click',function(){var b=this;copy(MAIL,function(){var o=b.textContent;b.textContent='✓ Copied';setTimeout(function(){b.textContent=o},1800)})});
  function build(){
    var n=$('c_name').value.trim(),e=$('c_email'),em=e.value.trim(),t=$('c_topic').value,m=$('c_msg').value.trim(),er=$('err');
    er.classList.remove('show');$('c_msg').classList.remove('bad');e.classList.remove('bad');
    if(!m){er.textContent='Please write a message first.';er.classList.add('show');$('c_msg').classList.add('bad');$('c_msg').focus();return null}
    if(em&&!e.checkValidity()){er.textContent='That email address does not look right. Please check it or leave it empty.';er.classList.add('show');e.classList.add('bad');e.focus();return null}
    var body=m+'\n\n— '+(n||'Anonymous')+(em?' ('+em+')':'');
    if($('c_tech').checked)body+='\n\n---\nBrowser: '+navigator.userAgent+'\nScreen: '+screen.width+'x'+screen.height;
    return {subject:'FixerTools: '+t,body:body};
  }
  $('send').addEventListener('click',function(){
    var d=build();if(!d)return;
    location.href='mailto:'+MAIL+'?subject='+encodeURIComponent(d.subject)+'&body='+encodeURIComponent(d.body);
    flash('Opening your email app… If nothing opens, use “Copy message” and send it to '+MAIL+'.');
  });
  $('copyMsg').addEventListener('click',function(){
    var d=build();if(!d)return;
    copy('To: '+MAIL+'\nSubject: '+d.subject+'\n\n'+d.body,function(){flash('Message copied. Paste it into any email app and send it to '+MAIL+'.')});
  });
})();

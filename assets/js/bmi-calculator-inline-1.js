(function(){
  var form=document.getElementById('calcForm');
  var age=document.getElementById('age');
  var height=document.getElementById('height');
  var weight=document.getElementById('weight');
  var results=document.getElementById('results');
  var messages={
    under:'Your BMI is below the adult healthy range.',
    normal:'Your BMI is within the adult healthy range.',
    over:'Your BMI is above the adult healthy range.',
    obese:'Your BMI is in the adult obesity range.'
  };
  function category(value){
    if(value<18.5)return 'under';
    if(value<25)return 'normal';
    if(value<30)return 'over';
    return 'obese';
  }
  form.addEventListener('submit',function(event){
    event.preventDefault();
    var fields=[{el:age,min:2,max:120,label:'age between 2 and 120 years'},{el:height,min:50,max:250,label:'height between 50 and 250 cm'},{el:weight,min:10,max:300,label:'weight between 10 and 300 kg'}];
    for(var i=0;i<fields.length;i++){
      var f=fields[i],v=f.el.value.trim()===''?NaN:Number(f.el.value);
      if(!Number.isFinite(v)||v<f.min||v>f.max){
        f.el.setCustomValidity('Please enter a valid '+f.label+'.');
        f.el.reportValidity();
        f.el.setCustomValidity('');
        f.el.focus();
        return;
      }
    }
    var ageValue=Number(age.value),heightM=Number(height.value)/100,weightKg=Number(weight.value);
    var bmi=weightKg/(heightM*heightM),cat=category(bmi);
    document.getElementById('bmiVal').textContent=bmi.toFixed(1);
    document.getElementById('bmiCat').textContent=ageValue<18?'Not classified for adults':cat.charAt(0).toUpperCase()+cat.slice(1);
    document.getElementById('bmiMsg').textContent=ageValue<18?'For people under 18, BMI should be interpreted using age- and sex-specific growth charts.':messages[cat];
    var low=18.5*heightM*heightM,high=24.9*heightM*heightM;
    document.getElementById('rRange').textContent=ageValue<18?'Adult range not applicable':low.toFixed(1)+'–'+high.toFixed(1)+' kg';
    results.hidden=false;
    results.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  });
  form.addEventListener('reset',function(){results.hidden=true;});
  document.getElementById('year').textContent=new Date().getFullYear();
  var mb=document.getElementById('menuBtn'),sb=document.getElementById('sidebar'),overlay=document.getElementById('overlay');
  function side(open){document.body.classList.toggle('side-open',open);sb.setAttribute('aria-hidden',String(!open));mb.setAttribute('aria-expanded',String(open));if(!open)mb.focus();}
  mb.addEventListener('click',function(){side(true)});
  document.getElementById('sideClose').addEventListener('click',function(){side(false)});
  overlay.addEventListener('click',function(){side(false)});
  sb.addEventListener('click',function(e){if(e.target.closest('a'))side(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.body.classList.contains('side-open'))side(false)});
})();

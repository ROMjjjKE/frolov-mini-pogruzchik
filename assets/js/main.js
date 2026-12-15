
(function(){
  var b=document.querySelector('[data-burger]'),d=document.querySelector('[data-drawer]');
  if(b&&d){
    var last=null;
    function open(){d.classList.add('is-open');document.body.style.overflow='hidden';
      last=document.activeElement;var x=d.querySelector('a,button');if(x)x.focus();}
    function close(){d.classList.remove('is-open');document.body.style.overflow='';
      if(last&&last.focus)last.focus();}
    b.addEventListener('click',open);
    d.addEventListener('click',function(e){
      if(e.target.closest('[data-close]')||e.target.tagName==='A')close();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.classList.contains('is-open'))close();});
    d.addEventListener('keydown',function(e){
      if(e.key!=='Tab')return;
      var f=d.querySelectorAll('a,button');if(!f.length)return;
      var first=f[0],lastEl=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();lastEl.focus();}
      else if(!e.shiftKey&&document.activeElement===lastEl){e.preventDefault();first.focus();}
    });
  }

  var root=document.querySelector('[data-form]');
  if(root){
    var chips=[].slice.call(root.querySelectorAll('.chip:not(.chip--dist)'));
    var dists=[].slice.call(root.querySelectorAll('.chip--dist'));
    var area=root.querySelector('[data-area]'),place=root.querySelector('[data-place]');
    var big=root.querySelector('[data-big]'),txt=root.querySelector('[data-txt]');
    var btn=root.querySelector('[data-copy]');
    function chosen(){return chips.filter(function(c){return c.classList.contains('is-on');})
      .map(function(c){return c.getAttribute('data-t');});}
    function chosenDist(){var d=dists.filter(function(c){return c.classList.contains('is-on');})[0];
      return d?d.getAttribute('data-d'):'';}
    function plural(n,a,b,c){var n10=n%10,n100=n%100;
      if(n10===1&&n100!==11)return a;if(n10>=2&&n10<=4&&(n100<10||n100>=20))return b;return c;}
    function render(){
      var t=chosen(),lines=[],i;
      var ds=chosenDist();
      if(t.length){lines.push('Здравствуйте! Нужна техника.');lines.push('Задачи: '+t.join(', ')+'.');}
      else lines.push('Здравствуйте! Нужна техника.');
      if(ds)lines.push('Расстояние поездки: '+ds+'.');
      if(area.value.trim())lines.push('Площадь, вес или объём: '+area.value.trim()+'.');
      if(place.value.trim())lines.push('Адрес: '+place.value.trim()+'.');
      if(!t.length&&!ds&&!area.value.trim()&&!place.value.trim())
        lines.push('Подскажите, что нужно сделать — сориентирую по времени и цене.');
      txt.textContent=lines.join('\n');
      if(t.length){
        big.textContent=t.length+' '+plural(t.length,'задача','задачи','задач');
        big.setAttribute('data-state','on');
      }else{
        big.textContent='Выберите задачи';big.removeAttribute('data-state');
      }
    }
    chips.forEach(function(c){c.addEventListener('click',function(){
      var on=chips.filter(function(x){return x.classList.contains('is-on');}).length;
      if(!c.classList.contains('is-on')&&on>=4)return;
      c.classList.toggle('is-on');c.setAttribute('aria-pressed',c.classList.contains('is-on')?'true':'false');
      render();});});
    dists.forEach(function(c){c.addEventListener('click',function(){
      var was=c.classList.contains('is-on');
      dists.forEach(function(x){x.classList.remove('is-on');x.setAttribute('aria-pressed','false');});
      if(!was){c.classList.add('is-on');c.setAttribute('aria-pressed','true');}
      render();});});
    [area,place].forEach(function(el){if(el)el.addEventListener('input',render);});
    if(btn)btn.addEventListener('click',function(){
      var t=txt.textContent;
      function done(){btn.textContent='Скопировано';setTimeout(function(){btn.textContent='Скопировать текст';},1800);}
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,done);}
      else{var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();
        try{document.execCommand('copy');}catch(e){}document.body.removeChild(ta);done();}
    });
    render();
  }
})();

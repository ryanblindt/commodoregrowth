(function(){
  var d=document;d.documentElement.classList.remove('no-js');
  // nav
  var nav=d.querySelector('.nav'),btn=d.querySelector('.menu'),links=d.getElementById('primary-links');
  if(btn&&links){btn.addEventListener('click',function(){var o=links.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');});}
  var onS=function(){if(nav)nav.classList.toggle('scrolled',window.scrollY>8)};window.addEventListener('scroll',onS,{passive:true});onS();
  // reveal
  var els=d.querySelectorAll('.rv');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});els.forEach(function(e){io.observe(e)});}
  else{els.forEach(function(e){e.classList.add('in')});}
  // calculator
  var c=d.getElementById('meeting-math');
  if(c){
    var f=function(n){return '$'+Math.round(n).toLocaleString('en-US')};
    var run=function(){
      var fee=parseFloat(c.fee.value)||0,rate=(parseFloat(c.rate.value)||0)/100,m=parseFloat(c.meetings.value)||0;
      var rev=fee*rate*m,cost=4000+300*m,per=m?rev/m:0;
      d.getElementById('mm-cost').textContent=f(cost);
      d.getElementById('mm-rev').textContent=f(rev);
      d.getElementById('mm-per').textContent=f(per);
      d.getElementById('mm-ratio').textContent=cost?(rev/cost).toFixed(1)+'×':'—';
    };
    c.addEventListener('input',run);c.addEventListener('submit',function(e){e.preventDefault()});run();
  }
  // forms -> /api/lead (Cloudflare Pages Function). Falls back to email if not configured.
  d.querySelectorAll('form[data-lead]').forEach(function(form){
    form.addEventListener('submit',function(ev){
      ev.preventDefault();
      var st=form.querySelector('.status');
      if(!form.checkValidity()){form.reportValidity();return}
      var data={};new FormData(form).forEach(function(v,k){data[k]=v});
      data.form=form.getAttribute('data-lead');data.page=location.pathname;
      st.className='status';st.textContent='Sending…';
      fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
      .then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
      .then(function(){st.className='status ok';st.textContent='Received. We reply within one business day.';form.reset()})
      .catch(function(){st.className='status err';st.innerHTML='This form is not connected yet. Please email <a class="tl" href="mailto:hello@commodoregrowth.com">hello@commodoregrowth.com</a>.'});
    });
  });
  // Cal.com slot: set data-cal-link on #cal-slot (e.g. "commodore/fit-call") to activate the inline embed.
  var slot=d.getElementById('cal-slot');
  if(slot&&slot.dataset.calLink){
    var link=slot.dataset.calLink;
    var ifr=d.createElement('iframe');ifr.src='https://cal.com/'+link+'?embed=true&theme=dark';ifr.title='Book a fit call';ifr.loading='lazy';
    ifr.style.cssText='width:100%;min-height:680px;border:0;border-radius:12px;background:transparent';
    slot.innerHTML='';slot.appendChild(ifr);slot.style.padding='0';slot.style.border='0';
  }
})();

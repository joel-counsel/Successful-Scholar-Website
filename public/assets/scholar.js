const level=new URLSearchParams(location.search).get('level');
if(level){const grade=document.querySelector('select[name=grade]');if(grade&&Array.from(grade.options).some(o=>o.value===level))grade.value=level;}
document.addEventListener('click',e=>{const b=e.target.closest('.ss-menu');if(b){const nav=document.querySelector('.ss-nav');const open=nav.classList.toggle('open');b.setAttribute('aria-expanded',String(open));} });
document.querySelectorAll('.ss-form[data-api]').forEach(form=>{
 const status=form.querySelector('.ss-form-status'),button=form.querySelector('button[type=submit]');
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(!form.reportValidity())return;
  button.disabled=true;status.classList.remove('error');status.textContent='Submitting…';
  try{
   const res=await fetch(form.dataset.api,{method:'POST',body:new FormData(form),credentials:'same-origin'});
   const data=await res.json();if(!res.ok)throw new Error(data.error||'Unable to submit. Please try again.');
   status.textContent=data.message||'Submitted successfully.';if(form.dataset.reset==='true')form.reset();
  }catch(err){status.classList.add('error');status.textContent=err.message||'Unable to submit. Please try again.'}
  finally{button.disabled=false}
 });
});

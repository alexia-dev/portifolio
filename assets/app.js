document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.mobile-menu'),nav=document.querySelector('.nav-links');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}));}
 const current=location.pathname.split('/').pop()||'index.html';
 document.querySelectorAll('.nav-links a').forEach(a=>{if(a.getAttribute('href')===current){a.classList.add('active');a.setAttribute('aria-current','page')}});
 const theme=document.querySelector('.theme-toggle');
 if(theme){const saved=localStorage.getItem('alexia-theme');if(saved==='dark')document.body.classList.add('dark-theme');theme.textContent=document.body.classList.contains('dark-theme')?'☀':'☾';theme.addEventListener('click',()=>{document.body.classList.toggle('dark-theme');const dark=document.body.classList.contains('dark-theme');localStorage.setItem('alexia-theme',dark?'dark':'light');theme.textContent=dark?'☀':'☾';});}
 const search=document.querySelector('#project-search');
 if(search){
 const cards=[...document.querySelectorAll('.project-grid .project-card')], status=document.querySelector('#project-result'), select=document.querySelector('#project-tech'), reset=document.querySelector('#project-reset');
 const normalize=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 const tags=card=>[...card.querySelectorAll('.tag')].map(tag=>tag.textContent.trim());
 [...new Set(cards.flatMap(tags))].sort((a,b)=>a.localeCompare(b)).forEach(tag=>select.add(new Option(tag,tag)));
 function filter(){
  const words=normalize(search.value).split(/\s+/).filter(Boolean), tech=select.value;let count=0;
  cards.forEach(card=>{const text=normalize(card.textContent);const match=words.every(word=>text.includes(word))&&(!tech||tags(card).includes(tech));card.style.display=match?'':'none';card.hidden=!match;if(match)count++});
  status.textContent=count?count+' project'+(count===1?'':'s')+' found':'No matching projects. Try another term or clear the filters.';
 }
 search.addEventListener('input',filter);select.addEventListener('change',filter);
 reset.addEventListener('click',()=>{search.value='';select.value='';filter();search.focus()});filter();
 }
 const form=document.querySelector('#contact-form');
 if(form){form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const subject=encodeURIComponent(data.get('subject')||'Portfolio contact');const body=encodeURIComponent('Name: '+data.get('name')+'\nEmail: '+data.get('email')+'\n\n'+data.get('message'));location.href='mailto:alexiaamendesdev@outlook.com?subject='+subject+'&body='+body;});}
});
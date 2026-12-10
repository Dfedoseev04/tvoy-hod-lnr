'use strict';
const menu=document.querySelector('.menu-btn'),nav=document.querySelector('#navigation');
if(menu&&nav){menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');menu.focus()}})}
const panel=document.querySelector('[data-filter-panel]');
if(panel){let chosen='all';const search=panel.querySelector('input[type=search]'),buttons=panel.querySelectorAll('[data-filter]'),items=panel.querySelectorAll('[data-category]'),empty=panel.querySelector('[data-empty]');
function apply(){const q=(search?.value||'').trim().toLocaleLowerCase('ru');let count=0;items.forEach(item=>{const ok=(chosen==='all'||item.dataset.category.split(' ').includes(chosen))&&item.textContent.toLocaleLowerCase('ru').includes(q);item.hidden=!ok;if(ok)count++});if(empty)empty.hidden=count>0;const status=panel.querySelector('[data-status]');if(status)status.textContent='Найдено: '+count;}
buttons.forEach(b=>b.addEventListener('click',()=>{chosen=b.dataset.filter;buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));apply()}));search?.addEventListener('input',apply);apply();}

'use strict';
document.querySelectorAll('.prophet-library').forEach(function(library){
 const input=library.querySelector('.prophet-search'), items=[...library.querySelectorAll('.prophet-index-item')], status=library.querySelector('.prophet-search-status');
 if(!input||!status)return;
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,'');
 input.addEventListener('input',()=>{
  const term=norm(input.value.trim());
  let count=0;
  items.forEach(item=>{const match=norm(item.dataset.prophetSearch).includes(term);item.hidden=!match;if(match)count++});
  status.textContent=count?count+' profile'+(count===1?'':'s'):'No match. Try another name.';
 });
});

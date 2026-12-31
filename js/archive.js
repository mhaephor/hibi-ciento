// Progressive filtering: all original entries remain visible without JavaScript.
(() => {
 const search=document.querySelector('#search'),cat=document.querySelector('#category');
 if(!search||!cat)return;
 const records=[...document.querySelectorAll('.record')],count=document.querySelector('#count'),empty=document.querySelector('#empty');
 const filter=()=>{const query=search.value.trim().toLowerCase();let n=0;for(const record of records){const show=(!cat.value||record.dataset.category===cat.value)&&record.textContent.toLowerCase().includes(query);record.hidden=!show;if(show)n++;}count.textContent=n+' of '+records.length+' milestones';empty.hidden=n!==0;};
 const requested=new URLSearchParams(location.search).get('category');if([...cat.options].some(option=>option.value===requested))cat.value=requested;
 document.querySelector('.filters').hidden=false;
 search.addEventListener('input',filter);cat.addEventListener('change',filter);document.querySelector('#clear').addEventListener('click',()=>{search.value='';cat.value='';filter();search.focus();});filter();
})();
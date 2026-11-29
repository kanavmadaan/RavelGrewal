'use strict';
(() => {
  const grid=document.getElementById('news-grid'), search=document.getElementById('news-search'), category=document.getElementById('news-category');
  if(!grid||!search||!category)return;
  const cards=[...grid.querySelectorAll('.news-card')], count=document.getElementById('news-count'), empty=document.getElementById('news-empty');
  const update=()=>{
    const term=search.value.trim().toLocaleLowerCase('en-CA'), topic=category.value;
    let visible=0;
    cards.forEach(card=>{
      const show=(!topic||card.dataset.category===topic)&&(!term||card.textContent.toLocaleLowerCase('en-CA').includes(term));
      card.hidden=!show;
      if(show)visible++;
    });
    count.textContent=`${visible} insight${visible===1?'':'s'}`;
    empty.hidden=visible!==0||cards.length===0;
  };
  search.closest('.news-filters').hidden=false;
  search.addEventListener('input',update);category.addEventListener('change',update);update();
})();

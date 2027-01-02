// خريطتي الفلكية: وحدة مستقلة. لنقلها لأي قسم ضع: ${BirthChart.link('btn','خريطتي الفلكية ←')}
window.BirthChart={
  route:'chart',
  link(cls,text){return `<a class="${cls}" href="#${this.route}">${text}</a>`},
  mount(el,back,label){
    el.innerHTML=`<div class="pad"><a href="${back}">‹ ${label}</a></div><iframe title="خريطتي الفلكية" src="birth-chart.html" style="display:block;width:100%;border:0"></iframe>`;
    const f=el.querySelector('iframe'),nav=document.getElementById('nav'),root=document.documentElement;
    f.style.height=Math.max(360,innerHeight-f.getBoundingClientRect().top-(nav?nav.offsetHeight:0))+'px';
    const sync=()=>{try{const d=f.contentDocument;d.documentElement.dataset.theme=root.classList.contains('dark')?'dark':'light';const h=d.querySelector('header');if(h)h.style.display='none'}catch(e){}};
    f.onload=sync;
    if(this.watch)this.watch.disconnect();
    this.watch=new MutationObserver(sync);this.watch.observe(root,{attributeFilter:['class']});
  }
};

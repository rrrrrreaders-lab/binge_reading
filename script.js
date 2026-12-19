// Replace poster filenames, titles, dates, and cast with the verified archive data.
const works = [
  {title:'헤다 가블러', date:'2026.07', filename:'2607_헤다.jpg', color:'#451009', cast:'배우 정보는 추후 포스터 원본을 확인해 추가합니다.'},
  {title:'청혼, 그리고 곰', date:'2026.03', filename:'2603_포스터.jpg', color:'#518b35', cast:'배우 정보는 추후 포스터 원본을 확인해 추가합니다.'},
  {title:'인형의 집 x CGV', date:'2025.12', filename:'2512_인형의집.jpg', color:'#111111', cast:'배우 정보는 추후 포스터 원본을 확인해 추가합니다.'},
  {title:'유령', date:'2025.11', filename:'2511_유령.jpg', color:'#26163a', cast:'배우 정보는 추후 포스터 원본을 확인해 추가합니다.'},
  {title:'갈매기 x CGV', date:'2025.11', filename:'2511_갈매기.jpg.jpg', color:'#111111', cast:'배우 정보는 추후 포스터 원본을 확인해 추가합니다.'},
  {title:'인형의 집', date:'2025.07', filename:'2507_인형의집.jpg', color:'#111111', cast:'배우 정보는 추후 포스터 원본을 확인해 추가합니다.'},
  {title:'갈매기', date:'2025.04', filename:'2504_갈매기.png', color:'#172c72', cast:'배우 정보는 추후 포스터 원본을 확인해 추가합니다.'}
];
const grid=document.querySelector('#work-grid'), dialog=document.querySelector('#work-dialog');
works.forEach((work,i)=>{const card=document.createElement('article');card.className='work-card';card.tabIndex=0;card.innerHTML=`<div class="poster"><div class="poster-fallback" style="background:${work.color}"><span>정주행 프로젝트</span><b>${String(i+1).padStart(2,'0')}</b><span>${work.title} · ${work.date}</span></div><img src="assets/posters/${encodeURIComponent(work.filename)}" alt="${work.title} 포스터" loading="lazy"></div><div class="work-meta"><h3>${work.title}</h3><span>${work.date}</span></div>`;const poster=card.querySelector('.poster img');poster.onload=()=>{poster.previousElementSibling.style.display='none'};poster.onerror=()=>{poster.style.display='none'};const open=()=>{const detailImage=dialog.querySelector('img');if(detailImage){detailImage.style.display='block';detailImage.src=`assets/posters/${encodeURIComponent(work.filename)}`;detailImage.onerror=()=>{detailImage.style.display='none'}}dialog.querySelector('h3').textContent=work.title;dialog.querySelector('.dialog-meta').textContent=work.date;dialog.querySelector('.dialog-cast').textContent=work.cast;dialog.showModal()};card.onclick=open;card.onkeydown=e=>{if(e.key==='Enter')open()};grid.append(card)});
document.querySelector('.close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()};

// Horizontal actor carousel with rocket shaped pagination markers.
const peopleGrid=document.querySelector('#people-grid'), peopleCards=[...peopleGrid.children], pagination=document.querySelector('.people-pagination');
let peoplePage=0;
const visiblePeople=()=>window.innerWidth<=760?2:4;
const pageCount=()=>Math.max(1,Math.ceil(peopleCards.length/visiblePeople()));
function renderPeople(){
  const count=pageCount(); peoplePage=Math.min(peoplePage,count-1);
  peopleGrid.style.setProperty('--people-visible',visiblePeople());
  peopleGrid.style.transform=`translateX(-${peoplePage*100}%)`;
  pagination.innerHTML='';
  for(let i=0;i<count;i++){const b=document.createElement('button');b.className='rocket-page'+(i===peoplePage?' active':'');b.setAttribute('aria-label',`배우 ${i+1}페이지`);b.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19"/><path d="M15 20l2 1m14-1-2 1m-20 7 3 1m25-1-3 1m-12-3c3 0 5 2 5 3s-2 2-5 2-5-1-5-2 2-3 5-3Z"/></svg>';b.onclick=()=>{peoplePage=i;renderPeople()};pagination.append(b)}
}
document.querySelector('.people-prev').onclick=()=>{peoplePage=(peoplePage-1+pageCount())%pageCount();renderPeople()};
document.querySelector('.people-next').onclick=()=>{peoplePage=(peoplePage+1)%pageCount();renderPeople()};
window.addEventListener('resize',renderPeople);renderPeople();

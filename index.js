// 滚动淡入
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('show');
    }
  })
},{threshold:0.1});

reveals.forEach(el => observer.observe(el));

// 返回顶部
const toTopBtn = document.querySelector('.to-top');
window.addEventListener('scroll', ()=>{
  if(window.scrollY > 400){
    toTopBtn.classList.add('show');
  }else{
    toTopBtn.classList.remove('show');
  }
})
toTopBtn.addEventListener('click', ()=>{
  window.scrollTo({top:0,behavior:'smooth'});
})

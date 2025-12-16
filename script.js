// fade in
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add("visible");
      io.unobserve(e.target);
    }
  });
},{threshold:0.2});

document.querySelectorAll(".fade-in").forEach(el=>io.observe(el));

// FAQ toggle
document.querySelectorAll(".faq-question").forEach(q=>{
  q.addEventListener("click",()=>{
    q.parentElement.classList.toggle("active");
  });
});

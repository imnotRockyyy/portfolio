/* ===== SCROLL ANIMATION ===== */

const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
},{
    threshold:0.2
});

document.querySelectorAll("section").forEach(sec=>{
    sec.classList.add("hidden");
    observer.observe(sec);
});

/* ===== CURSOR LIGHT ===== */

const cursor = document.createElement("div");
cursor.classList.add("cursor");
document.body.appendChild(cursor);

document.addEventListener("mousemove",(e)=>{
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});

/* ===== PARALLAX HERO ===== */

window.addEventListener("scroll",()=>{
    const hero = document.querySelector(".hero");
    hero.style.backgroundPositionY =
    window.scrollY * 0.5 + "px";
});

/* ===== CONTACT FORM ===== */

document
.querySelector(".contact-form")
.addEventListener("submit",(e)=>{

    e.preventDefault();

    const name =
    document.querySelector("input").value;

    alert(
      `✨ Cảm ơn ${name}! Tin nhắn đã được gửi.`
    );

    e.target.reset();
});
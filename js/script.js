/*==================================================
            PORTFOLIO SCRIPT
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==============================================
                LOADER
    ==============================================*/

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            loader.style.opacity = "0";

            loader.style.visibility = "hidden";

        }, 800);

    });

    /*==============================================
                AOS
    ==============================================*/

    AOS.init({

        duration: 1000,

        once: true,

        offset: 100,

        easing: "ease-in-out"

    });

});


/*==================================================
            CURSOR GLOW
==================================================*/

const cursorGlow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

    cursorGlow.style.left = e.clientX + "px";

    cursorGlow.style.top = e.clientY + "px";

});


/*==================================================
            SCROLL PROGRESS BAR
==================================================*/

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const percentage = (scrollTop / scrollHeight) * 100;

    progressBar.style.width = percentage + "%";

});


/*==================================================
            SMOOTH SCROLL
==================================================*/

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


/*==================================================
            ACTIVE NAVBAR LINK
==================================================*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/*==================================================
            SCROLL REVEAL
==================================================*/

const revealElements = document.querySelectorAll(".fade-up");

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        const revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/*==================================================
            GO TO TOP BUTTON (Future Ready)
==================================================*/

function scrollToTop() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

/*==================================================
                NAVBAR SCROLL
==================================================*/

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.classList.add("scrolled");

    }

    else{

        header.classList.remove("scrolled");

    }

});


/*==================================================
                MOBILE MENU
==================================================*/

const menuBtn = document.getElementById("menu-btn");

const navMenu = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("show");

    if(navMenu.classList.contains("show")){

        menuBtn.innerHTML='<i class="fa-solid fa-xmark"></i>';

    }

    else{

        menuBtn.innerHTML='<i class="fa-solid fa-bars"></i>';

    }

});


/*==================================================
            CLOSE MENU AFTER CLICK
==================================================*/

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        navMenu.classList.remove("show");

        menuBtn.innerHTML='<i class="fa-solid fa-bars"></i>';

    });

});

/*==================================================
                HERO SECTION
==================================================*/

/*=========================
        TYPING EFFECT
=========================*/

const typingElement = document.querySelector(".typing");

if (typingElement) {

    new Typed(".typing", {

        strings: [

            "Data Scientist",

            "AI/ML Engineer",

            "Deep Learning Enthusiast",

            "NLP Explorer",

            "Python Developer"

        ],

        typeSpeed: 70,

        backSpeed: 45,

        backDelay: 1500,

        loop: true,

        smartBackspace: true

    });

}

/*=========================
        PARALLAX IMAGE
=========================*/

const heroImage = document.querySelector(".image-circle");

document.addEventListener("mousemove", (e) => {

    if (!heroImage) return;

    const x = (window.innerWidth / 2 - e.clientX) / 35;

    const y = (window.innerHeight / 2 - e.clientY) / 35;

    heroImage.style.transform =
        `translate(${x}px, ${y}px)`;

});

/*=========================
        SOCIAL ICON RIPPLE
=========================*/

const socialIcons = document.querySelectorAll(".social-icons a");

socialIcons.forEach(icon => {

    icon.addEventListener("mouseenter", () => {

        icon.style.transform = "translateY(-8px) scale(1.15) rotate(8deg)";

    });

    icon.addEventListener("mouseleave", () => {

        icon.style.transform = "";

    });

});

/*=========================
        HERO BUTTON EFFECT
=========================*/

const heroButtons = document.querySelectorAll(".hero-buttons .btn");

heroButtons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-6px) scale(1.03)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "";

    });

});

/*=========================
        SCROLL INDICATOR
=========================*/

window.addEventListener("scroll", () => {

    const hero = document.querySelector("#home");

    if (!hero) return;

    const opacity = 1 - (window.scrollY / 500);

    hero.style.opacity = Math.max(opacity, 0.35);

});

/*=========================
        HERO ENTRANCE
=========================*/

window.addEventListener("load", () => {

    const heroContent = document.querySelector(".hero-content");

    const heroImage = document.querySelector(".hero-image");

    if (heroContent) {

        heroContent.animate([

            {

                opacity: 0,

                transform: "translateX(-80px)"

            },

            {

                opacity: 1,

                transform: "translateX(0)"

            }

        ], {

            duration: 1200,

            easing: "ease"

        });

    }

    if (heroImage) {

        heroImage.animate([

            {

                opacity: 0,

                transform: "translateX(80px)"

            },

            {

                opacity: 1,

                transform: "translateX(0)"

            }

        ], {

            duration: 1200,

            easing: "ease"

        });

    }

});

/*=========================
        FLOATING TECH ICONS
=========================*/

const floatingIcons = document.querySelectorAll(".floating-icon");

floatingIcons.forEach((icon, index) => {

    icon.animate([

        {

            transform: "translateY(0px)"

        },

        {

            transform: "translateY(-20px)"

        },

        {

            transform: "translateY(0px)"

        }

    ], {

        duration: 2500 + (index * 400),

        iterations: Infinity

    });

});

/*=========================
        HERO IMAGE GLOW
=========================*/

if (heroImage) {

    setInterval(() => {

        heroImage.style.boxShadow =
            "0 0 60px rgba(59,130,246,.35)";

        setTimeout(() => {

            heroImage.style.boxShadow =
                "0 0 30px rgba(139,92,246,.30)";

        }, 900);

    }, 1800);

}

/*=========================
        HERO READY
=========================*/

console.log("✅ Hero Section Loaded Successfully");

/*==================================================
                ABOUT SECTION
==================================================*/

/*=========================
        ANIMATED COUNTERS
=========================*/

const statNumbers = document.querySelectorAll(".stat-card h2");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            const counter = entry.target;

            const targetText = counter.innerText;

            const target = parseInt(targetText.replace(/\D/g,""));

            const suffix = targetText.replace(/[0-9]/g,"");

            let current = 0;

            const increment = Math.ceil(target / 60);

            const updateCounter = () =>{

                current += increment;

                if(current >= target){

                    counter.innerText = target + suffix;

                }

                else{

                    counter.innerText = current + suffix;

                    requestAnimationFrame(updateCounter);

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

},{
    threshold:0.5
});

statNumbers.forEach(counter=>{

    counterObserver.observe(counter);

});


/*=========================
        INFO BOX HOVER
=========================*/

const infoBoxes = document.querySelectorAll(".info-box");

infoBoxes.forEach(box=>{

    box.addEventListener("mouseenter",()=>{

        box.style.transform="translateY(-8px) scale(1.03)";

    });

    box.addEventListener("mouseleave",()=>{

        box.style.transform="translateY(0) scale(1)";

    });

});


/*=========================
        ABOUT IMAGE EFFECT
=========================*/

const aboutCard = document.querySelector(".about-card");

document.addEventListener("mousemove",(e)=>{

    if(!aboutCard) return;

    const rect = aboutCard.getBoundingClientRect();

    const x = e.clientX - rect.left;

    const y = e.clientY - rect.top;

    const rotateX = (y - rect.height/2)/25;

    const rotateY = (rect.width/2 - x)/25;

    aboutCard.style.transform =
    `perspective(1000px)
     rotateX(${rotateX}deg)
     rotateY(${rotateY}deg)`;

});

document.addEventListener("mouseleave",()=>{

    if(aboutCard){

        aboutCard.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg)";

    }

});


/*=========================
        ABOUT REVEAL
=========================*/

const aboutElements = document.querySelectorAll(

".about-card, .about-content, .stat-card"

);

const aboutObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:0.2
});

aboutElements.forEach(el=>{

    el.style.opacity="0";

    el.style.transform="translateY(40px)";

    el.style.transition="all .8s ease";

    aboutObserver.observe(el);

});


/*=========================
        STAT CARD HOVER
=========================*/

const statCards = document.querySelectorAll(".stat-card");

statCards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-12px) scale(1.05)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0) scale(1)";

    });

});


/*=========================
        BUTTON RIPPLE EFFECT
=========================*/

const aboutButton = document.querySelector("#about .btn");

if(aboutButton){

    aboutButton.addEventListener("click",function(e){

        const circle=document.createElement("span");

        const diameter=Math.max(this.clientWidth,this.clientHeight);

        const radius=diameter/2;

        circle.style.width=circle.style.height=`${diameter}px`;

        circle.style.left=`${e.offsetX-radius}px`;

        circle.style.top=`${e.offsetY-radius}px`;

        circle.classList.add("ripple");

        const ripple=this.getElementsByClassName("ripple")[0];

        if(ripple){

            ripple.remove();

        }

        this.appendChild(circle);

    });

}


/*=========================
        ABOUT READY
=========================*/

console.log("✅ About Section Loaded Successfully");

/*==================================================
                SKILLS SECTION
==================================================*/

/*=========================================
        PROGRESS BAR ANIMATION
=========================================*/

const progressBars = document.querySelectorAll(".progress-bar");

const progressObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            const progress = entry.target;

            const value = progress.getAttribute("data-progress");

            progress.style.width = value + "%";

            progressObserver.unobserve(progress);

        }

    });

},{
    threshold:0.4
});

progressBars.forEach(bar=>{

    progressObserver.observe(bar);

});


/*=========================================
        PERCENTAGE COUNT ANIMATION
=========================================*/

const skillCards = document.querySelectorAll(".skill-card");

skillCards.forEach(card=>{

    const percentage = card.querySelector("span");

    const progress = card.querySelector(".progress-bar");

    const finalValue = parseInt(progress.dataset.progress);

    let started = false;

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting && !started){

                started = true;

                let count = 0;

                percentage.innerHTML = "0%";

                const interval = setInterval(()=>{

                    count++;

                    percentage.innerHTML = count + "%";

                    if(count >= finalValue){

                        clearInterval(interval);

                    }

                },18);

            }

        });

    },{

        threshold:0.5

    });

    observer.observe(card);

});


/*=========================================
        CARD TILT EFFECT
=========================================*/

skillCards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateX = (y - rect.height/2)/20;

        const rotateY = (rect.width/2 - x)/20;

        card.style.transform =

        `perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-10px)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform =

        "perspective(1000px) rotateX(0deg) rotateY(0deg)";

    });

});


/*=========================================
        ICON ROTATION
=========================================*/

const skillIcons = document.querySelectorAll(".skill-icon");

skillIcons.forEach(icon=>{

    icon.addEventListener("mouseenter",()=>{

        icon.style.transform="rotate(360deg) scale(1.15)";

    });

    icon.addEventListener("mouseleave",()=>{

        icon.style.transform="rotate(0deg) scale(1)";

    });

});


/*=========================================
        CARD ENTRANCE ANIMATION
=========================================*/

const skillObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:0.2
});

skillCards.forEach((card,index)=>{

    card.style.opacity="0";

    card.style.transform="translateY(60px)";

    card.style.transition=`all .8s ease ${index*0.12}s`;

    skillObserver.observe(card);

});


/*=========================================
        GLOW EFFECT
=========================================*/

skillCards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.boxShadow=

        "0 0 35px rgba(59,130,246,.35)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.boxShadow="";

    });

});


/*=========================================
        SKILL READY
=========================================*/

console.log("✅ Skills Section Loaded Successfully");

/*==================================================
        EXPERIENCE & EDUCATION TIMELINE
==================================================*/

/*=========================================
        TIMELINE REVEAL ANIMATION
=========================================*/

const timelineItems = document.querySelectorAll(".timeline-item");

const timelineObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.25
});

timelineItems.forEach((item,index)=>{

    item.style.opacity="0";

    item.style.transform=index%2===0
        ?"translateX(-80px)"
        :"translateX(80px)";

    item.style.transition="all .8s ease";

    timelineObserver.observe(item);

});

/*=========================================
        APPLY SHOW ANIMATION
=========================================*/

document.addEventListener("scroll",()=>{

    timelineItems.forEach(item=>{

        const top=item.getBoundingClientRect().top;

        const windowHeight=window.innerHeight;

        if(top<windowHeight-120){

            item.style.opacity="1";

            item.style.transform="translateX(0)";

        }

    });

});

/*=========================================
        CARD HOVER EFFECT
=========================================*/

const timelineCards=document.querySelectorAll(".timeline-card");

timelineCards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        const rotateX=(y-rect.height/2)/30;

        const rotateY=(rect.width/2-x)/30;

        card.style.transform=`
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-10px)
        `;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform=`
            perspective(1000px)
            rotateX(0deg)
            rotateY(0deg)
            translateY(0px)
        `;

    });

});

/*=========================================
        TIMELINE DOT GLOW
=========================================*/

const dots=document.querySelectorAll(".timeline-dot");

dots.forEach(dot=>{

    dot.addEventListener("mouseenter",()=>{

        dot.style.boxShadow=`
        0 0 15px #3B82F6,
        0 0 30px #06B6D4,
        0 0 45px #8B5CF6`;

        dot.style.transform="scale(1.4)";

    });

    dot.addEventListener("mouseleave",()=>{

        dot.style.boxShadow="";

        dot.style.transform="scale(1)";

    });

});

/*=========================================
        TAG ANIMATION
=========================================*/

const timelineTags=document.querySelectorAll(".timeline-tags span");

timelineTags.forEach(tag=>{

    tag.addEventListener("mouseenter",()=>{

        tag.style.transform="translateY(-5px) scale(1.08)";

    });

    tag.addEventListener("mouseleave",()=>{

        tag.style.transform="translateY(0) scale(1)";

    });

});

/*=========================================
        LINE ANIMATION
=========================================*/

const timeline=document.querySelector(".timeline-line");

window.addEventListener("scroll",()=>{

    if(!timeline) return;

    const section=document.querySelector("#experience");

    const rect=section.getBoundingClientRect();

    const visible=window.innerHeight-rect.top;

    const total=section.offsetHeight;

    const progress=Math.min(Math.max(visible/total,0),1);

    timeline.style.height=(progress*100)+"%";

});

/*=========================================
        EXPERIENCE READY
=========================================*/

console.log("✅ Experience Timeline Loaded Successfully");

/*==================================================
                PROJECTS SECTION
==================================================*/

/*=========================================
        PROJECT FILTER
=========================================*/

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;

        projectCards.forEach(card => {

            const category = card.dataset.category;

            if(filter === "all" || category === filter){

                card.style.display = "block";

                setTimeout(() => {

                    card.style.opacity = "1";
                    card.style.transform = "scale(1)";

                },100);

            }

            else{

                card.style.opacity = "0";
                card.style.transform = "scale(.8)";

                setTimeout(() => {

                    card.style.display = "none";

                },300);

            }

        });

    });

});

/*=========================================
        SCROLL REVEAL
=========================================*/

const projectObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show-project");

        }

    });

},{
    threshold:.2
});

projectCards.forEach((card,index)=>{

    card.style.opacity="0";
    card.style.transform="translateY(60px)";
    card.style.transition=`all .8s ease ${index*0.15}s`;

    projectObserver.observe(card);

});

/*=========================================
        3D TILT EFFECT
=========================================*/

projectCards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateX = (y - rect.height/2)/25;
        const rotateY = (rect.width/2 - x)/25;

        card.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-12px)
        `;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform = `
        perspective(1000px)
        rotateX(0deg)
        rotateY(0deg)
        translateY(0px)
        `;

    });

});

/*=========================================
        IMAGE HOVER EFFECT
=========================================*/

const projectImages = document.querySelectorAll(".project-image img");

projectImages.forEach(image=>{

    image.addEventListener("mouseenter",()=>{

        image.style.filter="brightness(1.15)";
        image.style.transform="scale(1.08)";

    });

    image.addEventListener("mouseleave",()=>{

        image.style.filter="brightness(1)";
        image.style.transform="scale(1)";

    });

});

/*=========================================
        TECH TAG ANIMATION
=========================================*/

const techTags=document.querySelectorAll(".project-tech span");

techTags.forEach(tag=>{

    tag.addEventListener("mouseenter",()=>{

        tag.style.transform="translateY(-5px) scale(1.08)";

    });

    tag.addEventListener("mouseleave",()=>{

        tag.style.transform="translateY(0) scale(1)";

    });

});

/*=========================================
        BUTTON GLOW
=========================================*/

const projectButtons=document.querySelectorAll(".project-links .btn");

projectButtons.forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.boxShadow="0 0 20px rgba(59,130,246,.45)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.boxShadow="none";

    });

});

/*=========================================
        PARALLAX EFFECT
=========================================*/

window.addEventListener("scroll",()=>{

    const projects=document.querySelector("#projects");

    if(!projects) return;

    const offset=window.pageYOffset;

    projects.style.backgroundPositionY=offset*0.08+"px";

});

/*=========================================
        PROJECT READY
=========================================*/

console.log("✅ Projects Section Loaded Successfully");

/*==================================================
        CERTIFICATIONS & ACHIEVEMENTS
==================================================*/

/*=========================================
        SCROLL REVEAL ANIMATION
=========================================*/

const certificateCards = document.querySelectorAll(".certificate-card");
const achievementCards = document.querySelectorAll(".achievement-card");

const certificationObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show-certificate");

        }

    });

},{
    threshold:0.2
});

[...certificateCards,...achievementCards].forEach((card,index)=>{

    card.style.opacity="0";

    card.style.transform="translateY(60px)";

    card.style.transition=`all .8s ease ${index*0.12}s`;

    certificationObserver.observe(card);

});

/*=========================================
        3D CARD TILT EFFECT
=========================================*/

const allCards=document.querySelectorAll(".certificate-card, .achievement-card");

allCards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        const rotateX=(y-rect.height/2)/30;

        const rotateY=(rect.width/2-x)/30;

        card.style.transform=`
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-12px)
        `;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform=`
        perspective(1000px)
        rotateX(0deg)
        rotateY(0deg)
        translateY(0px)
        `;

    });

});

/*=========================================
        ICON GLOW EFFECT
=========================================*/

const certificateIcons=document.querySelectorAll(".certificate-icon");

certificateIcons.forEach(icon=>{

    icon.addEventListener("mouseenter",()=>{

        icon.style.boxShadow=`
        0 0 20px rgba(59,130,246,.5),
        0 0 40px rgba(139,92,246,.35)`;

        icon.style.transform="rotate(360deg) scale(1.15)";

    });

    icon.addEventListener("mouseleave",()=>{

        icon.style.boxShadow="none";

        icon.style.transform="rotate(0deg) scale(1)";

    });

});

/*=========================================
        ACHIEVEMENT ICON ANIMATION
=========================================*/

const achievementIcons=document.querySelectorAll(".achievement-card i");

achievementIcons.forEach(icon=>{

    icon.addEventListener("mouseenter",()=>{

        icon.style.transform="scale(1.2) rotate(10deg)";

    });

    icon.addEventListener("mouseleave",()=>{

        icon.style.transform="scale(1) rotate(0deg)";

    });

});

/*=========================================
        DATE BADGE EFFECT
=========================================*/

const dates=document.querySelectorAll(".certificate-date");

dates.forEach(date=>{

    date.addEventListener("mouseenter",()=>{

        date.style.transform="scale(1.08)";

        date.style.background="linear-gradient(135deg,#3B82F6,#8B5CF6)";

        date.style.color="#fff";

    });

    date.addEventListener("mouseleave",()=>{

        date.style.transform="scale(1)";

        date.style.background="rgba(59,130,246,.12)";

        date.style.color="";

    });

});

/*=========================================
        PARALLAX EFFECT
=========================================*/

window.addEventListener("scroll",()=>{

    const section=document.querySelector("#certifications");

    if(!section) return;

    const offset=window.pageYOffset;

    section.style.backgroundPositionY=offset*0.06+"px";

});

/*=========================================
        READY
=========================================*/

console.log("✅ Certifications & Achievements Loaded Successfully");

/*==================================================
                FOOTER
==================================================*/

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        backToTop.style.display="flex";

        backToTop.style.alignItems="center";

        backToTop.style.justifyContent="center";

    }

    else{

        backToTop.style.display="none";

    }

});

backToTop.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/* Footer Icons */

document.querySelectorAll(".footer-icons a")
.forEach(icon=>{

    icon.addEventListener("mouseenter",()=>{

        icon.style.transform="translateY(-6px) scale(1.1)";

    });

    icon.addEventListener("mouseleave",()=>{

        icon.style.transform="translateY(0) scale(1)";

    });

});

console.log("✅ Footer Loaded Successfully");
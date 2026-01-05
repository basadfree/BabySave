/* --------------------------------------------------
   main.js – התנהגות כללית של האתר
   כולל: תפריט מובייל, גלילה רכה, אפקטים, פתיחת צ'אט ונגישות
-------------------------------------------------- */


/* --------------------------------------------------
   תפריט מובייל – פתיחה וסגירה
-------------------------------------------------- */

const mobileToggle = document.querySelector(".mobile-menu-toggle");
const navMenu = document.querySelector(".main-nav");

if (mobileToggle) {
  mobileToggle.addEventListener("click", () => {
    navMenu.classList.toggle("nav-open");
  });
}


/* --------------------------------------------------
   גלילה רכה לקישורים פנימיים
-------------------------------------------------- */

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});


/* --------------------------------------------------
   אפקטים עדינים בכניסה (Fade-in on scroll)
-------------------------------------------------- */

const fadeElements = document.querySelectorAll(
  ".section, .problem-item, .safety-item, .benefit-item, .step-item, .pricing-card, .review-item, .faq-item"
);

const fadeInOnScroll = () => {
  fadeElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add("fade-in");
    }
  });
};

window.addEventListener("scroll", fadeInOnScroll);
window.addEventListener("load", fadeInOnScroll);


/* --------------------------------------------------
   כפתור צ'אט – פתיחה
   (בשלב זה רק הדמיה – בהמשך נחבר ל-Tawk.to)
-------------------------------------------------- */

const chatBtn = document.querySelector(".chat-btn");

if (chatBtn) {
  chatBtn.addEventListener("click", () => {
    alert("כאן ייפתח הצ'אט החי (נחבר ל-Tawk.to בהמשך)");
  });
}


/* --------------------------------------------------
   כפתור נגישות – פתיחת תפריט נגישות
   (בשלב זה הדמיה – בהמשך נוסיף פונקציות אמיתיות)
-------------------------------------------------- */

const accessibilityBtn = document.querySelector(".accessibility-btn");

if (accessibilityBtn) {
  accessibilityBtn.addEventListener("click", () => {
    alert("כאן ייפתח תפריט הנגישות (נוסיף פונקציות בהמשך)");
  });
}


/* --------------------------------------------------
   אנימציה עדינה לטקסטים (לא מוגזמת)
-------------------------------------------------- */

document.querySelectorAll("h1, h2, h3").forEach(title => {
  title.style.transition = "0.6s";
  title.style.opacity = "0";
  title.style.transform = "translateY(20px)";
});

window.addEventListener("load", () => {
  document.querySelectorAll("h1, h2, h3").forEach(title => {
    title.style.opacity = "1";
    title.style.transform = "translateY(0)";
  });
});

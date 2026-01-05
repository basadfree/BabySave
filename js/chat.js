/* --------------------------------------------------
   chat.js – מערכת הצ'אט החי באתר
   בשלב זה: הדמיה + הכנה לחיבור אמיתי ל-Tawk.to
-------------------------------------------------- */


/* --------------------------------------------------
   אלמנטים מה-DOM
-------------------------------------------------- */

const chatButton = document.querySelector(".chat-btn");


/* --------------------------------------------------
   פונקציה: פתיחת חלון צ'אט (הדמיה)
   בהמשך נחליף את זה בפתיחת Tawk.to אמיתי
-------------------------------------------------- */

function openChatWindow() {
  // אם בעתיד נטען את Tawk.to, נבדוק אם הוא קיים
  if (window.Tawk_API && typeof window.Tawk_API.maximize === "function") {
    window.Tawk_API.maximize();
    return;
  }

  // הדמיה זמנית
  alert("כאן ייפתח הצ'אט החי (נחבר ל-Tawk.to בהמשך)");
}


/* --------------------------------------------------
   האזנה ללחיצה על כפתור הצ'אט
-------------------------------------------------- */

if (chatButton) {
  chatButton.addEventListener("click", openChatWindow);
}


/* --------------------------------------------------
   טעינת סקריפט Tawk.to (נוסיף בהמשך)
   כאן רק מכינים את המבנה
-------------------------------------------------- */

function loadTawkTo() {
  // בעתיד נוסיף כאן את קוד ההטמעה של Tawk.to
  // לדוגמה:
  //
  // var s1 = document.createElement("script");
  // s1.src = "https://embed.tawk.to/XXXXXXXX/default";
  // s1.async = true;
  // document.body.appendChild(s1);
  //
  // window.Tawk_API = window.Tawk_API || {};
  //
  // אבל כרגע אנחנו משאירים את זה ריק.
}

loadTawkTo();


/* --------------------------------------------------
   אפקט קטן: ריחוף על כפתור הצ'אט
-------------------------------------------------- */

if (chatButton) {
  chatButton.addEventListener("mouseenter", () => {
    chatButton.style.transform = "scale(1.08)";
  });

  chatButton.addEventListener("mouseleave", () => {
    chatButton.style.transform = "scale(1)";
  });
}

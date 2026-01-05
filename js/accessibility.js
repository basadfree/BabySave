/* --------------------------------------------------
   accessibility.js – מערכת נגישות מלאה לאתר
   כולל: הגדלת טקסט, ניגודיות, הדגשת קישורים,
   מצב קריאה, שמירת מצב, איפוס הגדרות
-------------------------------------------------- */


/* --------------------------------------------------
   משתנים גלובליים
-------------------------------------------------- */

let accessibilityState = {
  textSize: 100,        // אחוז גודל טקסט
  highContrast: false,  // ניגודיות גבוהה
  highlightLinks: false,// הדגשת קישורים
  readingMode: false    // מצב קריאה
};


/* --------------------------------------------------
   טעינת מצב שמור (אם קיים)
-------------------------------------------------- */

function loadAccessibilityState() {
  const saved = localStorage.getItem("accessibilityState");
  if (saved) {
    accessibilityState = JSON.parse(saved);
    applyAccessibilityState();
  }
}


/* --------------------------------------------------
   שמירת מצב
-------------------------------------------------- */

function saveAccessibilityState() {
  localStorage.setItem("accessibilityState", JSON.stringify(accessibilityState));
}


/* --------------------------------------------------
   החלת כל ההגדרות על האתר
-------------------------------------------------- */

function applyAccessibilityState() {
  // גודל טקסט
  document.documentElement.style.fontSize = accessibilityState.textSize + "%";

  // ניגודיות גבוהה
  if (accessibilityState.highContrast) {
    document.body.classList.add("high-contrast");
  } else {
    document.body.classList.remove("high-contrast");
  }

  // הדגשת קישורים
  if (accessibilityState.highlightLinks) {
    document.body.classList.add("highlight-links");
  } else {
    document.body.classList.remove("highlight-links");
  }

  // מצב קריאה
  if (accessibilityState.readingMode) {
    document.body.classList.add("reading-mode");
  } else {
    document.body.classList.remove("reading-mode");
  }
}


/* --------------------------------------------------
   פונקציות פעולה
-------------------------------------------------- */

// הגדלת טקסט
function increaseText() {
  if (accessibilityState.textSize < 160) {
    accessibilityState.textSize += 10;
    applyAccessibilityState();
    saveAccessibilityState();
  }
}

// הקטנת טקסט
function decreaseText() {
  if (accessibilityState.textSize > 70) {
    accessibilityState.textSize -= 10;
    applyAccessibilityState();
    saveAccessibilityState();
  }
}

// ניגודיות גבוהה
function toggleContrast() {
  accessibilityState.highContrast = !accessibilityState.highContrast;
  applyAccessibilityState();
  saveAccessibilityState();
}

// הדגשת קישורים
function toggleHighlightLinks() {
  accessibilityState.highlightLinks = !accessibilityState.highlightLinks;
  applyAccessibilityState();
  saveAccessibilityState();
}

// מצב קריאה
function toggleReadingMode() {
  accessibilityState.readingMode = !accessibilityState.readingMode;
  applyAccessibilityState();
  saveAccessibilityState();
}

// איפוס מלא
function resetAccessibility() {
  accessibilityState = {
    textSize: 100,
    highContrast: false,
    highlightLinks: false,
    readingMode: false
  };
  applyAccessibilityState();
  saveAccessibilityState();
}


/* --------------------------------------------------
   יצירת תפריט נגישות צף (דינמי)
-------------------------------------------------- */

function createAccessibilityMenu() {
  const menu = document.createElement("div");
  menu.className = "accessibility-menu";

  menu.innerHTML = `
    <h3>הגדרות נגישות</h3>

    <button onclick="increaseText()">הגדלת טקסט</button>
    <button onclick="decreaseText()">הקטנת טקסט</button>
    <button onclick="toggleContrast()">ניגודיות גבוהה</button>
    <button onclick="toggleHighlightLinks()">הדגשת קישורים</button>
    <button onclick="toggleReadingMode()">מצב קריאה</button>

    <hr>

    <button class="reset-btn" onclick="resetAccessibility()">איפוס הגדרות</button>
  `;

  document.body.appendChild(menu);
}


/* --------------------------------------------------
   פתיחה/סגירה של תפריט הנגישות
-------------------------------------------------- */

const accessibilityBtn = document.querySelector(".accessibility-btn");

if (accessibilityBtn) {
  accessibilityBtn.addEventListener("click", () => {
    document.querySelector(".accessibility-menu").classList.toggle("open");
  });
}


/* --------------------------------------------------
   הפעלה ראשונית
-------------------------------------------------- */

window.addEventListener("load", () => {
  createAccessibilityMenu();
  loadAccessibilityState();
});

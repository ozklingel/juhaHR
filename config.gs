// ═══════════════════════════════════════
//  config.gs — הגדרות קבוצות וספרדשיטים
//  להוסיף קבוצה: שורה אחת בלבד כאן ↓
// ═══════════════════════════════════════

const GROUPS = {
  'פלוגה ב':      '1eS7NKcIja312Eg2d0p5i8pIv71CTQFwUDdLMpmP7Ko8',
  'פלוגת לויתן': '1Izay9yr3uvk3lNIcZMhFlQ8LdDAO-FU6CE-kxoKnJR0', // החלף ב-ID האמיתי
};

const FORM_LINKS = {
  'פלוגה ב':      'https://docs.google.com/forms/d/1GL3-idi4s6n-RMYMiH7l1IOHdhGX7kNCn1np8rNSy4o/prefill',
  'פלוגת לויתן': 'https://docs.google.com/forms/d/e/1FAIpQLSdKIdjzpwFo69Uz7OyXyr9554MHaVnQycj2Nso5Wz8MIop4sQ/viewform',
};

const SHEET_NAME = 'סבב נוכחי'; // שם הגיליון — זהה בכל הקבוצות

function getGroups() {
  return Object.keys(GROUPS);
}
// ═══════════════════════════════════════
//  config.gs — הגדרות קבוצות וספרדשיטים
//  להוסיף קבוצה: שורה אחת בלבד כאן ↓
// ═══════════════════════════════════════

const GROUPS = {
  'פלוגת לויתן': '1Izay9yr3uvk3lNIcZMhFlQ8LdDAO-FU6CE-kxoKnJR0',
   'פלוגה ב': '1eS7NKcIja312Eg2d0p5i8pIv71CTQFwUDdLMpmP7Ko8',
  // 'פלוגה ג': 'SPREADSHEET_ID_HERE',
};

const SHEET_NAME = 'מרץ אפריל'; // שם הגיליון — זהה בכל הקבוצות

function getGroups() {
  return Object.keys(GROUPS);
}
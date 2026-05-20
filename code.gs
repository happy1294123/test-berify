const SHEET_ID = '1uyLONNRBfvp_K0HhLD7PTU59Jbem8HCJk4gRG6bKvnU';
const SHEET_NAME = 'Sheet1';

function doGet(e) {
  const nickname = e.parameter.nickname || '';
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['時間戳記', 'Nickname']);
  }

  sheet.appendRow([
    new Date().toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' }),
    nickname
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ success: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

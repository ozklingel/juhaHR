function sendWhatsApp() {

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("ימים בבסיס");
  const data = sheet.getRange("D2:B").getValues();

  const token = "YOUR_META_TOKEN";
  const phoneNumberId = "YOUR_PHONE_NUMBER_ID";

  data.forEach(row => {
    const phone = row[0];
    if (!phone) return;

    const url = "https://graph.facebook.com/v18.0/" + phoneNumberId + "/messages";

    const payload = {
      messaging_product: "whatsapp",
      to: phone,
      type: "text",
      text: {
        body: "ראה גוחא"
      }
    };

    UrlFetchApp.fetch(url, {
      method: "post",
      headers: {
        Authorization: "Bearer " + token
      },
      contentType: "application/json",
      payload: JSON.stringify(payload)
    });

  });
}
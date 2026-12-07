// Укажи здесь свою почту. Не публикуй этот адрес в открытом доступе.
const RECEIVER_EMAIL = "ТВОЯ_ПОЧТА@example.com";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const answers = Array.isArray(data.answers) ? data.answers : [];
    const body = answers.map((item, index) =>
      `${index + 1}. ${item.question}\n${item.answer || "Ответ не указан"}`
    ).join("\n\n");

    MailApp.sendEmail({
      to: RECEIVER_EMAIL,
      subject: "Новые ответы на вопросы",
      body: `Пришли новые ответы.\nДата отправки: ${data.submittedAt || "не указана"}\n\n${body}`
    });

    return ContentService
      .createTextOutput(JSON.stringify({ok: true}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ok: false, error: String(error)}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

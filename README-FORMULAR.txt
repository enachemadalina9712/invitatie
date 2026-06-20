FORMULAR - EMAIL + GOOGLE SHEETS

Formularul din site trimite pe email la danielnicolescu95@gmail.com prin FormSubmit.
La prima trimitere, FormSubmit poate cere confirmarea adresei de email.

Pentru centralizare automata in Google Sheets, trebuie creat un Google Apps Script pe Sheet-ul vostru si copiat URL-ul de Web App in fisierul script.js, la linia:
const GOOGLE_SCRIPT_URL = '';

Cod Google Apps Script:

function doPost(e) {
  const sheet = SpreadsheetApp.openById('100zYbgZ3QfPDQK3Bq74iBO7KU5Y2BHDr8gh_wVqUfHk').getSheets()[0];
  const data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    new Date(),
    data.nume || '',
    data.confirm_prezenta || '',
    data.cate_persoane || '',
    data.meniu_vegetarian || '',
    data.cazare_locatie || ''
  ]);

  MailApp.sendEmail({
    to: 'danielnicolescu95@gmail.com',
    subject: 'Confirmare invitatie nunta - ' + (data.nume || ''),
    htmlBody:
      '<b>Nume:</b> ' + (data.nume || '') + '<br>' +
      '<b>Confirm prezenta:</b> ' + (data.confirm_prezenta || '') + '<br>' +
      '<b>Cate persoane:</b> ' + (data.cate_persoane || '') + '<br>' +
      '<b>Meniu vegetarian:</b> ' + (data.meniu_vegetarian || '') + '<br>' +
      '<b>Cazare:</b> ' + (data.cazare_locatie || '')
  });

  return ContentService.createTextOutput('OK');
}

Pasi:
1. Deschide Google Sheet-ul.
2. Extensions / Extensii -> Apps Script.
3. Lipeste codul de mai sus.
4. Deploy -> New deployment -> Web app.
5. Execute as: Me. Who has access: Anyone.
6. Copiaza URL-ul si pune-l in script.js la GOOGLE_SCRIPT_URL.

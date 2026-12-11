// Creates the CareBridge user testing Google Form (proposal deliverable D4, Objective 3) and puts it in the WIX2002 G6 Drive folder.
// Run once from script.google.com (function: createCareBridgeTestingForm).
function createCareBridgeTestingForm() {
  var FOLDER_ID = '1r_9XhG3ZYq5CSNyEmseOiJrGUoYbEES5';
  var APP_URL = 'https://xixianteoh.bubbleapps.io/version-test';

  var form = FormApp.create('CareBridge – User Testing & Evaluation Form (Week 11)');
  form.setDescription(
    'CareBridge is a needs-based wishlist and direct pledging web app for welfare homes in Malaysia – ' +
    '"Give what is needed, not what is guessed."\n\n' +
    'This form is part of the WIX2002 Project Management group project (Group 6, Universiti Malaya). ' +
    'It evaluates the CareBridge prototype against our project objective: an average score of at least 8/10 for ' +
    'better resource matching, increased donation visibility and reduced administrative workload.\n\n' +
    'A team member will give you the app link and a few short tasks. Please try each task, then answer the questions. ' +
    'It takes about 10–15 minutes. Your answers are anonymous unless you choose to give your name, and are only used to ' +
    'evaluate and improve the prototype. You can stop at any time.\n\n' +
    'Rating scale: 1 = strongly disagree, 10 = strongly agree.\n\n' +
    'App link: ' + APP_URL);
  form.setProgressBar(true);
  form.setCollectEmail(false);
  form.setConfirmationMessage('Thank you! Your feedback helps us make CareBridge better for welfare homes and donors.');

  var scale10 = function (title, help) {
    return form.addScaleItem().setTitle(title).setHelpText(help || '').setBounds(1, 10)
      .setLabels('Strongly disagree', 'Strongly agree').setRequired(true);
  };
  var TASK_COLS = ['Done without help', 'Done with some help', 'Could not complete', 'Did not try'];

  // ---------- Section 1: About you ----------
  form.addMultipleChoiceItem().setTitle('I agree to take part in this user test and for my anonymous answers to be used in the project report.')
    .setChoiceValues(['Yes, I agree']).setRequired(true);
  form.addMultipleChoiceItem().setTitle('Age group')
    .setChoiceValues(['Below 18', '18–24', '25–34', '35–44', '45–54', '55 and above']).setRequired(true);
  form.addMultipleChoiceItem().setTitle('Which device did you use for the test?')
    .setChoiceValues(['Phone', 'Laptop / desktop', 'Tablet']).setRequired(true);
  var role = form.addMultipleChoiceItem().setTitle('Which role did you test CareBridge as?').setRequired(true);

  // ---------- Section 2: Potential donor ----------
  var donorPage = form.addPageBreakItem().setTitle('Potential donor testing')
    .setHelpText('Please try these tasks:\n' +
      '1) Browse the home directory and filter for urgent needs.\n' +
      '2) Open a home profile and find an item it still needs (needed / pledged / received).\n' +
      '3) Pledge a quantity of that item with a drop-off date and get your pledge number.\n' +
      '4) Check your pledge status under "My pledges" and the notification bell.');
  form.addMultipleChoiceItem().setTitle('Before today, how often did you donate goods (not money) to welfare homes?')
    .setChoiceValues(['Never', 'Once', 'Once or twice a year', 'Several times a year', 'Monthly or more']).setRequired(true);
  form.addCheckboxItem().setTitle('Before CareBridge, how did you usually find out what a welfare home needs?')
    .setChoiceValues(['I didn\'t check, I guessed', 'Home\'s website or social media', 'WhatsApp / phone call to the home', 'Friends or family', 'Walk-in visit'])
    .showOtherOption(true);
  form.addGridItem().setTitle('How did each task go?')
    .setRows(['1. Browse homes and filter urgent needs', '2. Find an item a home still needs', '3. Make a pledge and get a pledge number', '4. Check my pledge status and notifications'])
    .setColumns(TASK_COLS).setRequired(true);
  scale10('[Objective 3 – Resource matching] CareBridge helps me give what a home actually needs instead of guessing.');
  scale10('[Objective 3 – Donation visibility] I can clearly see each home\'s current needs and fulfilment status (needed, pledged, received).');
  scale10('The prioritised wishlist (High / Medium / Low, Urgent tag) helps me decide what to give first.');
  scale10('Making a pledge was quick and easy.');
  scale10('I would consider donating to a home I had not heard of before, because CareBridge shows all homes equally.');
  scale10('I trust that the homes on CareBridge are genuine (they are reviewed by the CareBridge team before they appear).');

  // ---------- Section 3: Welfare home administrator ----------
  var adminPage = form.addPageBreakItem().setTitle('Welfare home administrator testing')
    .setHelpText('Please try these tasks:\n' +
      '1) Add a new need to the wishlist (item, category, quantity, priority).\n' +
      '2) Edit or pause a wishlist item.\n' +
      '3) Accept or decline an incoming pledge.\n' +
      '4) Mark a pledge as received and check that the wishlist quantities update.\n' +
      '5) Update the home profile (photo, address, drop-off hours).');
  form.addTextItem().setTitle('Welfare home name (optional)');
  form.addCheckboxItem().setTitle('How does your home currently tell donors what it needs?')
    .setChoiceValues(['WhatsApp', 'Phone calls', 'Facebook / Instagram', 'Own website wishlist', 'Walk-in donors only'])
    .showOtherOption(true);
  form.addMultipleChoiceItem().setTitle('Roughly how much time do staff spend each week coordinating in-kind donations?')
    .setChoiceValues(['Less than 1 hour', '1–3 hours', '3–5 hours', 'More than 5 hours', 'Not sure']);
  form.addGridItem().setTitle('How did each task go?')
    .setRows(['1. Add a new need', '2. Edit or pause an item', '3. Accept or decline a pledge', '4. Mark a pledge as received', '5. Update the home profile'])
    .setColumns(TASK_COLS).setRequired(true);
  scale10('[Objective 3 – Reduced administrative workload] The pledge-management dashboard would reduce the time and effort we spend handling donations and enquiries.');
  scale10('[Objective 3 – Resource matching] The needs wishlist would help donors bring what we actually need, with less unwanted or excess items.');
  scale10('[Objective 3 – Donation visibility] CareBridge would make our current needs and fulfilment status more visible to donors.');
  scale10('Marking items as received and having the wishlist update automatically is easier than updating WhatsApp posts or spreadsheets.');
  form.addMultipleChoiceItem().setTitle('Would your home use CareBridge to manage in-kind donations?')
    .setChoiceValues(['Yes', 'Maybe', 'No']).setRequired(true);

  // ---------- Section 4: Overall (everyone) ----------
  var finalPage = form.addPageBreakItem().setTitle('Overall feedback');
  scale10('[Objective 3 – Overall satisfaction] Overall, how satisfied are you with CareBridge?', '1 = very dissatisfied, 10 = very satisfied')
    .setLabels('Very dissatisfied', 'Very satisfied');
  scale10('CareBridge was easy to use without instructions.');
  scale10('The app works well on the device I used.');
  scale10('After using CareBridge, I am more aware of giving what is needed instead of what is guessed (reducing wasted donations).');
  form.addMultipleChoiceItem().setTitle('Would you recommend CareBridge to others?')
    .setChoiceValues(['Yes', 'Maybe', 'No']).setRequired(true);
  form.addParagraphTextItem().setTitle('What did you like most about CareBridge?');
  form.addParagraphTextItem().setTitle('What was confusing or difficult?');
  form.addParagraphTextItem().setTitle('Did anything not work as expected (bugs or errors)? Please describe.');
  form.addParagraphTextItem().setTitle('What features or changes would you suggest?');

  // Branching: donors skip the admin section, admins skip the donor section.
  role.setChoices([
    role.createChoice('Potential donor (someone who gives items)', donorPage),
    role.createChoice('Welfare home administrator', adminPage),
  ]);
  adminPage.setGoToPage(finalPage); // after the donor section, jump to Overall

  // Responses go to a Google Sheet in the same folder, for the D4 evaluation report.
  var sheet = SpreadsheetApp.create('CareBridge – User Testing Responses');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  var folder = DriveApp.getFolderById(FOLDER_ID);
  DriveApp.getFileById(form.getId()).moveTo(folder);
  DriveApp.getFileById(sheet.getId()).moveTo(folder);
  Logger.log('Edit: ' + form.getEditUrl());
  Logger.log('Share: ' + form.getPublishedUrl());
  Logger.log('Responses: ' + sheet.getUrl());
}

// One-off fix (11 Dec 2026): remove the video-consent, name and tester ID questions from the already created form.
function removeIntroQuestions() {
  var drop = ['May we include a short clip', 'Name or initials', 'Tester ID'];
  var form = FormApp.openById('1pmvFXRj8h82TkAJu3S92LXLprM2JgV7ujtIO73nr13s');
  form.getItems().forEach(function (it) {
    if (drop.some(function (d) { return it.getTitle().indexOf(d) === 0; })) form.deleteItem(it);
  });
  var sh = SpreadsheetApp.openById('1DtMdJCbC8NRi6UmcUGiLA9aAj5trnw3R7FEaGlPAQKE').getSheets()[0];
  var head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  for (var c = head.length; c >= 1; c--) {
    if (drop.some(function (d) { return String(head[c - 1]).indexOf(d) === 0; })) sh.deleteColumn(c);
  }
  Logger.log(form.getItems().slice(0, 4).map(function (it) { return it.getTitle(); }).join(' | '));
}

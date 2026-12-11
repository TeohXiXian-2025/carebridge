// Creates the CareBridge user testing Google Form and puts it in the WIX2002 G6 Drive folder.
// Run once from script.google.com (function: createCareBridgeTestingForm).
function createCareBridgeTestingForm() {
  var FOLDER_ID = '1r_9XhG3ZYq5CSNyEmseOiJrGUoYbEES5';
  var DONOR_URL = 'https://xixianteoh.bubbleapps.io/version-test';

  var form = FormApp.create('CareBridge – User Testing Feedback Form');
  form.setDescription(
    'Thank you for testing CareBridge, a needs-based wishlist and direct pledging web app for welfare homes in Malaysia ' +
    '("Give what is needed, not what is guessed").\n\n' +
    'This form is part of the WIX2002 Project Management group project (Group 6, Universiti Malaya). ' +
    'A team member will give you the app link and a few short tasks. Please try each task, then answer the questions. ' +
    'It takes about 10–15 minutes.\n\n' +
    'Your answers are only used to evaluate and improve the prototype. You can stop at any time.\n\n' +
    'App link: ' + DONOR_URL);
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
  form.addTextItem().setTitle('Name or initials (optional)');
  form.addMultipleChoiceItem().setTitle('Age group')
    .setChoiceValues(['Below 18', '18–24', '25–34', '35–44', '45–54', '55 and above']).setRequired(true);
  form.addMultipleChoiceItem().setTitle('Which device did you use for the test?')
    .setChoiceValues(['Phone', 'Laptop / desktop', 'Tablet']).setRequired(true);
  var role = form.addMultipleChoiceItem().setTitle('Which role did you test CareBridge as?').setRequired(true);

  // ---------- Section 2: Donor ----------
  var donorPage = form.addPageBreakItem().setTitle('Donor testing')
    .setHelpText('Tasks: 1) Browse the welfare homes and filter for urgent needs. 2) Open a home and find an item it still needs. ' +
      '3) Pledge a quantity of that item with a drop-off date. 4) Check your pledge under "My pledges" and the notification bell.');
  form.addMultipleChoiceItem().setTitle('Before today, how often did you donate goods (not money) to welfare homes?')
    .setChoiceValues(['Never', 'Once', 'Once or twice a year', 'Several times a year', 'Monthly or more']).setRequired(true);
  form.addCheckboxItem().setTitle('Before CareBridge, how did you usually find out what a welfare home needs?')
    .setChoiceValues(['I didn\'t check, I guessed', 'Home\'s website or social media', 'WhatsApp / phone call to the home', 'Friends or family', 'Walk-in visit'])
    .showOtherOption(true);
  form.addGridItem().setTitle('How did each task go?')
    .setRows(['1. Find homes and filter urgent needs', '2. Find an item a home still needs', '3. Make a pledge', '4. Check my pledge and notifications'])
    .setColumns(TASK_COLS).setRequired(true);
  scale10('CareBridge helps me give what a home actually needs instead of guessing.', 'Resource matching');
  scale10('I can clearly see each home\'s current needs and how much is already pledged or received.', 'Donation visibility');
  scale10('Making a pledge was quick and easy.');
  scale10('I trust that the homes listed on CareBridge are genuine.', 'Homes are reviewed by the CareBridge team before they appear.');

  // ---------- Section 3: Welfare home administrator ----------
  var adminPage = form.addPageBreakItem().setTitle('Welfare home administrator testing')
    .setHelpText('Tasks: 1) Add a new need to the wishlist. 2) Edit or pause an item. 3) Accept or decline a pledge. ' +
      '4) Mark a pledge as received and check that the wishlist updates. 5) Update the home profile (address, drop-off hours).');
  form.addCheckboxItem().setTitle('How does your home currently tell donors what it needs?')
    .setChoiceValues(['WhatsApp', 'Phone calls', 'Facebook / Instagram', 'Own website wishlist', 'Walk-in donors only'])
    .showOtherOption(true);
  form.addMultipleChoiceItem().setTitle('Roughly how much time do staff spend each week coordinating in-kind donations?')
    .setChoiceValues(['Less than 1 hour', '1–3 hours', '3–5 hours', 'More than 5 hours', 'Not sure']);
  form.addGridItem().setTitle('How did each task go?')
    .setRows(['1. Add a new need', '2. Edit or pause an item', '3. Accept or decline a pledge', '4. Mark a pledge as received', '5. Update the home profile'])
    .setColumns(TASK_COLS).setRequired(true);
  scale10('CareBridge would reduce the time and effort we spend managing donations.', 'Administrative workload');
  scale10('The wishlist would help donors bring what we actually need.', 'Resource matching');
  scale10('CareBridge would make our current needs more visible to donors.', 'Donation visibility');
  form.addMultipleChoiceItem().setTitle('Would your home use CareBridge to manage donations?')
    .setChoiceValues(['Yes', 'Maybe', 'No']).setRequired(true);

  // ---------- Section 4: Overall ----------
  var finalPage = form.addPageBreakItem().setTitle('Overall feedback');
  scale10('Overall, how satisfied are you with CareBridge?', '1 = very dissatisfied, 10 = very satisfied')
    .setLabels('Very dissatisfied', 'Very satisfied');
  scale10('CareBridge was easy to use without instructions.');
  scale10('The design looks clear and trustworthy.');
  form.addMultipleChoiceItem().setTitle('Would you recommend CareBridge to others?')
    .setChoiceValues(['Yes', 'Maybe', 'No']).setRequired(true);
  form.addParagraphTextItem().setTitle('What did you like most about CareBridge?');
  form.addParagraphTextItem().setTitle('What was confusing or difficult?');
  form.addParagraphTextItem().setTitle('Did anything not work as expected (bugs or errors)? Please describe.');
  form.addParagraphTextItem().setTitle('What features or changes would you suggest?');

  // Branching: donors skip the admin section, admins skip the donor section.
  role.setChoices([role.createChoice('Donor (someone who gives items)', donorPage), role.createChoice('Welfare home administrator', adminPage)]);
  adminPage.setGoToPage(finalPage);   // after the donor section, jump to Overall
  finalPage.setGoToPage(FormApp.PageNavigationType.CONTINUE);

  var file = DriveApp.getFileById(form.getId());
  file.moveTo(DriveApp.getFolderById(FOLDER_ID));
  Logger.log('Edit: ' + form.getEditUrl());
  Logger.log('Share: ' + form.getPublishedUrl());
}

// Study Hub Speaking and Writing tasks (original content). Loaded before the app; merged into SPEAK and WRITE.
// Timings follow the ETS TOEIC Speaking and Writing tests.
(window.SPEAK_DATA = window.SPEAK_DATA || {});
(window.WRITE_DATA = window.WRITE_DATA || {});

Object.assign(window.SPEAK_DATA, {
  // Session 1 diagnostic: Speaking baseline (keep the recordings for Session 12)
  DS1: { task: 'Baseline · Speaking Question 1 · Read a text aloud', prep: 45, speak: 45,
    prompt: 'Read the text below aloud. You have 45 seconds to prepare and 45 seconds to read.',
    text: 'Welcome to the Harbor View Hotel. We hope you enjoy your stay with us. Breakfast is served every morning from six thirty to ten o’clock in the Garden Room on the first floor. Guests can also use our fitness center, swimming pool, and business lounge at no extra charge. If you need a taxi, a restaurant reservation, or directions, please speak to any member of our front desk team.' },
  DS2: { task: 'Baseline · Speaking Question 11 · Express an opinion', prep: 45, speak: 60,
    prompt: 'Some people think employees work better in an office. Others think they work better from home. Which do you think is better, and why? Give specific reasons and examples to support your opinion. You have 45 seconds to prepare and 60 seconds to speak.' }
});

Object.assign(window.WRITE_DATA, {
  // Session 1 diagnostic: Writing baseline (Questions 6–7 style e-mail)
  DW: { title: 'Baseline · Writing Questions 6–7 · Respond to a written request', kind: 'email', minutes: 10,
    prompt: '<p><b>Directions:</b> Read the e-mail. Respond to the e-mail as if you are a new member of the network. In your e-mail, give <b>ONE</b> piece of information about your work and ask <b>TWO</b> questions about the networking evening.</p>' +
      '<div class="mailbox"><p class="hd"><b>From:</b> Laila Hassan, Event Coordinator<br><b>To:</b> New members<br><b>Subject:</b> Welcome to the Doha Business Network</p>' +
      '<p>Thank you for joining the Doha Business Network. Our next networking evening will take place on Thursday, March 12, at the Pearl Conference Center. It is a great chance to meet professionals from many different industries. To help us plan, please reply and tell us a little about yourself.</p><p>Best regards,<br>Laila Hassan</p></div>',
    plain: 'Directions: Read the e-mail. Respond to the e-mail as if you are a new member of the network. In your e-mail, give ONE piece of information about your work and ask TWO questions about the networking evening.\n\nFrom: Laila Hassan, Event Coordinator\nTo: New members\nSubject: Welcome to the Doha Business Network\n\nThank you for joining the Doha Business Network. Our next networking evening will take place on Thursday, March 12, at the Pearl Conference Center. It is a great chance to meet professionals from many different industries. To help us plan, please reply and tell us a little about yourself.\n\nBest regards,\nLaila Hassan',
    reqs: ['Give one piece of information about your work', 'Ask a first question about the networking evening', 'Ask a second question about the networking evening'] }
});

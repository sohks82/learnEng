// 20 daily lessons (4 weeks x 5 days), 5 phrases each, for an aesthetics clinic assistant.
// Edit freely: each lesson needs a title and a list of phrases.
window.LESSONS = [
  // Week 1 — basics
  { week: 1, title: "Welcoming customers", phrases: [
    "Good morning, welcome!",
    "How can I help you?",
    "Do you have an appointment?",
    "May I have your name, please?",
    "Please have a seat."
  ]},
  { week: 1, title: "Numbers and time", phrases: [
    "Your appointment is at three o'clock.",
    "Please wait about ten minutes.",
    "The treatment takes thirty minutes.",
    "It costs one hundred and twenty dollars.",
    "What time is good for you?"
  ]},
  { week: 1, title: "When you don't understand", phrases: [
    "Sorry, I don't understand.",
    "Can you say that again, please?",
    "Please speak slowly.",
    "One moment, please.",
    "Let me ask my colleague."
  ]},
  { week: 1, title: "Face and body", phrases: [
    "Please show me the area.",
    "Is it on your forehead or your cheeks?",
    "Please close your eyes.",
    "Please turn your head to the left.",
    "Please lie on your back."
  ]},
  { week: 1, title: "Talking about skin", phrases: [
    "Do you have dry skin or oily skin?",
    "Do you have any pimples?",
    "I can see some dark spots.",
    "Your skin looks a little red.",
    "Is your skin sensitive?"
  ]},

  // Week 2 — consultation and treatment
  { week: 2, title: "Consultation questions", phrases: [
    "What is your skin concern?",
    "Have you done this treatment before?",
    "Do you have any allergies?",
    "Are you taking any medicine?",
    "Are you pregnant?"
  ]},
  { week: 2, title: "Preparing the customer", phrases: [
    "Please change into this gown.",
    "Please remove your makeup.",
    "Please take off your earrings.",
    "I will clean your face first.",
    "Please put on these eye covers."
  ]},
  { week: 2, title: "During the treatment", phrases: [
    "I'm going to start now.",
    "You may feel a little warm.",
    "It may sting a little.",
    "Is the pressure okay?",
    "Please tell me if it hurts."
  ]},
  { week: 2, title: "Checking comfort", phrases: [
    "Are you comfortable?",
    "Is it too hot?",
    "Do you need a break?",
    "We are almost finished.",
    "Please relax and breathe slowly."
  ]},
  { week: 2, title: "Explaining treatments", phrases: [
    "This is a hydrating facial.",
    "The laser helps with dark spots.",
    "This mask will calm your skin.",
    "The doctor will explain the treatment.",
    "We will put numbing cream on first."
  ]},

  // Week 3 — aftercare, products, booking
  { week: 3, title: "Aftercare", phrases: [
    "Please avoid the sun for one week.",
    "Use sunscreen every day.",
    "Do not wash your face tonight.",
    "Please do not wear makeup tomorrow.",
    "Drink plenty of water."
  ]},
  { week: 3, title: "Normal side effects", phrases: [
    "Some redness is normal.",
    "It will go away in two or three days.",
    "Your skin may feel tight.",
    "Please do not scratch your skin.",
    "If you have any problems, please call us."
  ]},
  { week: 3, title: "Skincare products", phrases: [
    "This serum is good for dry skin.",
    "Use it twice a day, morning and night.",
    "You only need a small amount.",
    "Would you like to try a sample?",
    "This sunscreen feels very light."
  ]},
  { week: 3, title: "Packages and payment", phrases: [
    "We have a package of five sessions.",
    "There is a promotion this month.",
    "How would you like to pay?",
    "Cash or card?",
    "Here is your receipt."
  ]},
  { week: 3, title: "Booking the next visit", phrases: [
    "When would you like to come back?",
    "Your next session is in four weeks.",
    "Is Tuesday okay for you?",
    "We will send you a reminder.",
    "See you next time!"
  ]},

  // Week 4 — phone, problems, team
  { week: 4, title: "On the phone", phrases: [
    "Hello, thank you for calling.",
    "How may I help you?",
    "Let me check the schedule.",
    "Sorry, we are fully booked on Saturday.",
    "Can I have your phone number, please?"
  ]},
  { week: 4, title: "Unhappy customers", phrases: [
    "I'm very sorry about that.",
    "I understand how you feel.",
    "Let me get the manager.",
    "We will help you fix this.",
    "Thank you for telling us."
  ]},
  { week: 4, title: "If a customer feels unwell", phrases: [
    "Are you feeling dizzy?",
    "Please sit down slowly.",
    "I will call the doctor now.",
    "Please stay here, I'll be right back.",
    "Do you feel better now?"
  ]},
  { week: 4, title: "Working with the team", phrases: [
    "The customer is ready.",
    "She has sensitive skin.",
    "The customer has an allergy.",
    "Room two is ready.",
    "Can you help me, please?"
  ]},
  { week: 4, title: "Friendly small talk", phrases: [
    "How is your day?",
    "It's very hot today.",
    "Your skin looks great!",
    "Thank you for coming.",
    "Have a nice day!"
  ]}
];

// Role-play situations: the teacher plays the customer.
window.SCENARIOS = [
  { title: "A new customer walks in", desc: "A new customer comes into the clinic without an appointment and asks about a facial." },
  { title: "Skin consultation", desc: "A customer wants help with pimples and dark spots. The assistant asks about her skin, allergies and past treatments." },
  { title: "Before and during a laser treatment", desc: "A customer is ready for a laser treatment. The assistant prepares her and checks she is comfortable." },
  { title: "Aftercare advice", desc: "A customer has just finished a facial treatment and asks what to do at home." },
  { title: "Products and payment", desc: "A customer asks about a serum and the price of a treatment package, then pays." },
  { title: "Booking by phone", desc: "A customer calls to book an appointment on Saturday, but Saturday is fully booked." },
  { title: "A worried customer", desc: "A customer says her skin is still red two days after a treatment and she is worried." }
];

// Her language. "code" lets the phone read translations aloud if it has that voice.
window.LANGUAGES = [
  { name: "Bengali", code: "bn-BD" },
  { name: "Burmese", code: "my-MM" },
  { name: "Chinese (Mandarin)", code: "zh-CN" },
  { name: "Filipino (Tagalog)", code: "fil-PH" },
  { name: "Hindi", code: "hi-IN" },
  { name: "Indonesian", code: "id-ID" },
  { name: "Japanese", code: "ja-JP" },
  { name: "Khmer", code: "km-KH" },
  { name: "Korean", code: "ko-KR" },
  { name: "Malay", code: "ms-MY" },
  { name: "Nepali", code: "ne-NP" },
  { name: "Portuguese", code: "pt-BR" },
  { name: "Russian", code: "ru-RU" },
  { name: "Spanish", code: "es-ES" },
  { name: "Tamil", code: "ta-IN" },
  { name: "Thai", code: "th-TH" },
  { name: "Ukrainian", code: "uk-UA" },
  { name: "Vietnamese", code: "vi-VN" }
];

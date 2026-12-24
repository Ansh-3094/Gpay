export const contacts = [
  {
    name: "Self transfer",
    upi: "kg",
    mobile: "8849856562",
    color: "blue",
    self: true,
  },
  {
    name: "Darshan 2",
    upi: "darshanap7875-2@okicici",
    mobile: "9426256086",
    color: "pink",
    initials: "D",
  },
  {
    name: "Sunil 🥷",
    fullName: "Sunilbhai Baldevbhai Prajapati",
    upi: "sbp2662005@oksbi",
    mobile: "6352563447",
    // avatar: "/assets/contact-one.png",
    color: "teal",
    initials: "S",
  },
  {
    name: "VRAJ",
    upi: "vraj4598@okicici",
    mobile: "9876506682",
    color: "teal",
    initials: "V",
  },
  {
    name: "Amit",
    upi: "amitprajapati@okaxis",
    mobile: "9876504432",
    // avatar: "/assets/contact-two.png",
    color: "indigo",
    initials: "A",
  },
  {
    name: "Meet",
    upi: "meetrathod89@okhdfcbank",
    mobile: "9876502291",
    // avatar: "/assets/contact-three.png",
    color: "pink",
    initials: "M",
  },
  {
    name: "Tutii",
    upi: "kushalprajapati@okaxis",
    mobile: "9876501192",
    color: "indigo",
    initials: "K",
  },
  {
    name: "Sumit",
    upi: "sumitprajapati@okuco",
    mobile: "9876501234",
    color: "pink",
    initials: "S",
  },
  {
    name: "Dhulaa",
    upi: "dhruvprajapati@icici",
    mobile: "9876501234",
    color: "indigo",
    initials: "D",
  },
  {
    name: "Lalu",
    upi: "prajapatiarya965@oksbi",
    mobile: "98251 60407",
    color: "pink",
    initials: "D",
  },
];

export const mockTransactions = [
  {
    id: "-HISTORY-1001",
    name: "Darshan",
    note: "Payment was declined by your bank",
    amount: 200,
    date: "7 Nov",
    color: "teal",
    status: "failed",
  },
  {
    id: "-HISTORY-1002",
    name: "Darshan",
    note: "Ramayan",
    amount: 200,
    date: "7 Nov",
    color: "teal",
    status: "paid",
  },
];

export const mockBanks = [
  {
    name: "UCO Bank 7300",
    account: "•••• 2020",
    kind: "Savings account",
    balance: 2300,
    logo: "U",
  },
  // {
  //   name: "HDFC Bank",
  //   account: "•••• 5602",
  //   kind: "Savings account",
  //   balance: 18340.25,
  //   logo: "H",
  // },
  // {
  //   name: "Axis Bank",
  //   account: "•••• 4066",
  //   kind: "Savings account",
  //   balance: 9792.0,
  //   logo: "A",
  // },
];

export const billCategories = [
  { title: "Mobile recharge", icon: "phone", path: "/recharge" },
  { title: "Electricity", icon: "bulb", path: "/bills?category=Electricity" },
  {
    title: "DTH / Cable TV",
    icon: "tv",
    path: "/bills?category=DTH%20%2F%20Cable%20TV",
  },
  {
    title: "Credit cards",
    icon: "card",
    path: "/bills?category=Credit%20cards",
  },
  {
    title: "FASTag recharge",
    icon: "car",
    path: "/bills?category=FASTag%20recharge",
  },
  { title: "Google Play", icon: "play", path: "/bills?category=Google%20Play" },
  {
    title: "Gas cylinder",
    icon: "flame",
    path: "/bills?category=Gas%20cylinder",
  },
  {
    title: "Broadband / Landline",
    icon: "wifi",
    path: "/bills?category=Broadband%20%2F%20Landline",
  },
];

export const mockNotifications = [
  {
    title: "Your  rewards are ready",
    description: "Explore a few local sample offers.",
    date: "Today",
    unread: true,
  },
  {
    title: "Balance check available",
    description: "View mock balance details for your sample accounts.",
    date: "Yesterday",
    unread: true,
  },
  {
    title: "Welcome to the payment simulator",
    description: "Every payment action is a local  and will fail by design.",
    date: "12 Oct",
    unread: false,
  },
];

export const mockOffers = [
  {
    brand: "Goibibo",
    title: "Get 15% off",
    details: "Max ₹1,200 discount on your first domestic flight",
    tone: "blue",
  },
  {
    brand: "Flipkart",
    title: "Up to ₹100 cashback",
    details: "A sample offer for this  experience",
    tone: "purple",
  },
  {
    brand: "JioHotstar",
    title: "Enjoy a month on us",
    details: "Redeem this local  reward any time",
    tone: "orange",
  },
];

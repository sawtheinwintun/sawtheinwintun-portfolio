// Order controls the featured projects. The first four appear before expanding.
const projects = [
  {
    id: "internet", name: "AGB Internet", type: "mobile", category: "Internet service",
    description: "I designed the UI and user flows for AGB Internet. The home screen shows how many days are left on a plan and lets customers pay a bill by invoice number. Separate tabs make it easy to find unpaid invoices and download receipts.",
    screens: [["agb-internet-plan.webp","Plan overview"],["agb-internet-invoices.webp","Invoice history"],["agb-internet-receipts.webp","Receipts"]],
    headline: "Service requests and support",
    focus: "Customers can request an availability check for their address, then place and track an order. The Support screen separates open tickets from closed ones so customers can follow up on an issue.",
    moreScreens: [["agb-internet-support.webp","Support tickets"],["agb-internet-survey.webp","Availability check"],["agb-internet-orders.webp","Order status"]],
    url: "https://play.google.com/store/apps/details?id=com.agb.customer.billing", link: "View on Google Play"
  },
  {
    id: "travel", name: "ME Travel Service", type: "mobile", category: "Travel",
    headline: "Plan a trip inside KBZPay",
    description: "ME Travel Service lets travelers browse packages and book with an agent without leaving KBZPay. The mini app supports Burmese, English and Chinese.",
    focus: "The Explore screen puts destinations, prices and trip lengths together. Travelers can compare packages, then switch to the community feed for photos and stories from other people’s trips.",
    screens: [["me-home.webp","Destination search"],["me-packages.webp","Travel packages"],["me-feed.webp","Community feed"]],
    url: "https://www.figma.com/proto/2zhqssXsbxmQEpJyEsDbas/ME_Travel_Services?page-id=1%3A2&node-id=224-13880&p=f&viewport=2244%2C3762%2C0.21&t=Y9Kxndp8VTygRvLY-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=12%3A1135&show-proto-sidebar=1",
    link: "Open Figma prototype"
  },
  {
    id: "smartlink", name: "AGB SmartLINK", type: "mobile", category: "Smart home",
    headline: "One place to manage connected devices",
    description: "AGB SmartLINK brings home devices, sensor readings and alerts together on a phone. People can see what’s online and control individual appliances.",
    focus: "A device list gives a quick status check across the home. Opening a device reveals controls specific to it, from on and off switches to charts of sensor readings.",
    screens: [["smart-devices.jpg","Device list"],["smart-switch.jpg","Switch controls"],["smart-sensors.jpg","Sensor readings"]],
    url: "https://play.google.com/store/apps/details?id=com.agb.iot", link: "View on Google Play"
  },
  {
    id: "motor", name: "Aung Gabar Motor", type: "web", category: "Automotive",
    headline: "From exploring a car to requesting a test drive",
    description: "Aung Gabar Motor’s online showroom helps visitors explore its vehicle range, including electric cars, before visiting a dealer.",
    focus: "Visitors can browse models by brand, look through vehicle details and request a test drive from the website.",
    url: "https://aunggabarmotor.com/", link: "Visit website"
  },
  {
    id: "moali", name: "MOALI E-Library", type: "mobile", category: "Education",
    headline: "Find a book by author or department",
    description: "The Ministry of Agriculture, Livestock and Irrigation’s mobile library makes publications from different departments available to readers on their phones.",
    focus: "The home screen shows book covers for people who prefer to browse. Readers looking for a particular publication can search for an author and open their list of books.",
    screens: [["moali-home.webp","Library home"],["moali-authors.webp","Author search"],["moali-books.webp","Books by author"]],
    url: "https://play.google.com/store/apps/details?id=com.sl.moalielib", link: "View on Google Play"
  },
  {
    id: "agribiz", name: "Agribiz News Journal", type: "web", category: "Publishing",
    headline: "A bilingual agriculture journal",
    description: "Agribiz News brings agricultural reporting to readers in Burmese and English. The website also makes the journal’s e-paper available for free.",
    focus: "Readers can scan headlines by topic or open a full issue in its original page layout.",
    url: "https://agribiznews.com.mm/", link: "Visit website"
  },
  {
    id: "mrtv", name: "MRTV", type: "mobile", category: "Media",
    headline: "Live television and radio on mobile",
    description: "The MRTV app gives viewers access to television, radio and recorded shows in one place. Its interface is available in Burmese and English.",
    focus: "The home screen leads with the live broadcast. Separate program categories let viewers find a particular show, while the live player lets them switch channels.",
    screens: [["mrtv-home.webp","Broadcast home"],["mrtv-shows.webp","Program categories"],["mrtv-live.webp","Live channels"]],
    url: "https://play.google.com/store/apps/details?id=com.govmm.mrtvmobile", link: "View on Google Play"
  },
  {
    id: "copyright", name: "Copyright Registration", type: "web", category: "Public services",
    headline: "Apply for copyright registration online",
    description: "Myanmar’s Copyright Department provides an online application service for creators of literary and artistic works.",
    focus: "The web application supports different types of works so creators can select the category that applies to them and submit their registration.",
    url: "https://crfile.ipd.gov.mm/", link: "Visit website"
  },
  {
    id: "koenawin", name: "KoeNaWin + Dhamma", type: "study", category: "Android app", year: 2026,
    description: "I designed and built a Myanmar-language Android app to guide people through an 81-day Buddhist practice. Each morning, one screen shows what to recite and how many rounds to count.",
    url: "https://www.behance.net/gallery/258842649/KoeNaWin-Dhamma-UXUI-Case-Study",
    medium: true, demo: "assets/koenawin/demo.mp4",
    boards: [
      ["koenawin-01.webp", 1400, 710, "Overview of the KoeNaWin app and its three main screens"],
      ["koenawin-02.webp", 1400, 812, "Design goals, role and tools"],
      ["koenawin-03.webp", 1400, 981, "Nine stages of nine days each in the practice schedule"],
      ["koenawin-04.webp", 1400, 894, "How people lose track of their daily practice"],
      ["koenawin-05.webp", 1400, 1794, "Comparison of three existing apps and insights from public reviews"],
      ["koenawin-06.webp", 1400, 717, "Design assumptions about the people following the practice"],
      ["koenawin-07.webp", 1400, 700, "Principles for clarity, calm and readable Myanmar text"],
      ["koenawin-08.webp", 1400, 1089, "Navigation and flows for starting or resuming a practice"],
      ["koenawin-09.webp", 1400, 3066, "Daily instructions, resuming and restarting after missing a day"],
      ["koenawin-10.webp", 1400, 2233, "Reminders, chant reader and playback controls"],
      ["koenawin-11.webp", 1400, 1369, "Color, typography, icons and reusable components"],
      ["koenawin-12.webp", 1400, 1785, "Building the Figma design in Flutter"],
      ["koenawin-13.webp", 1400, 1473, "Final Android screens for daily practice, chants and talks"],
      ["koenawin-14.webp", 1400, 1065, "Outcome and planned usability tests"]
    ]
  },
  {
    id: "peacock", name: "Peacock Daily Newspaper", type: "study", category: "News website", year: 2025,
    description: "How do readers find the stories they care about in a digital newspaper? This study follows the design from reader research and personas to the layout of the news pages.",
    url: "https://www.behance.net/gallery/226765509/Peacock-Daily-Newspaper-(UIUX-Case-Study)",
    boards: [
      ["peacock-01.webp", 980, 16383, "Peacock Daily Newspaper design process, user flows and interface screens"]
    ]
  }
];

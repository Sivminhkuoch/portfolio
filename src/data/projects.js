export const PROFILE = {
  nameEn: "Kuoch Sivminh",
  nameKh: "គួច ស៊ីវមីញ",
  email: "sivminhkuoch@gmail.com",
  phone: "+855 96 306 8032",
  github: "https://github.com/Sivminhkuoch",
  locationEn: "Phnom Penh, Cambodia",
  locationKh: "រាជធានីភ្នំពេញ ប្រទេសកម្ពុជា",
  cvUrl: "/cv.pdf", // drop your PDF inside public/cv.pdf
};

export const EXPERIENCE = [
  {
    periodEn: "2+ Years · Full-Time",
    periodKh: "២+ ឆ្នាំ · ពេញម៉ោង",
    roleEn: "Full-Stack Web Developer",
    roleKh: "អ្នកអភិវឌ្ឍន៍គេហទំព័រ (Full-Stack Developer)",
    orgEn: "University & Enterprise Systems · Phnom Penh",
    orgKh: "ប្រព័ន្ធគ្រប់គ្រងសាកលវិទ្យាល័យ និងសហគ្រាស · ភ្នំពេញ",
    pointsEn: [
      "Built and maintained core academic and administrative modules for the University Resource Management System (URMS) using PHP, Laravel, MySQL, and JavaScript.",
      "Designed RESTful endpoints, custom modal workflows, search filtering, group finalization, and student transfer dialogs.",
      "Refined enterprise dashboard layouts for clarity and speed, and currently expanding into React, Vue.js, and Inertia.js.",
    ],
    pointsKh: [
      "អភិវឌ្ឍ និងថែទាំម៉ូឌុលស្នូលសម្រាប់ប្រព័ន្ធគ្រប់គ្រងធនធានសាកលវិទ្យាល័យ (URMS) ដោយប្រើ PHP, Laravel, MySQL និង JavaScript។",
      "បង្កើត REST API, Custom Modal, មុខងារស្វែងរក បញ្ចប់ក្រុម និងផ្ទេរនិស្សិត។",
      "កែលម្អ Dashboard UI ឲ្យស្រឡះភ្នែក ងាយស្រួលប្រើ និងកំពុងពង្រីកជំនាញទៅ React, Vue.js និង Inertia.js។",
    ],
  },
];

export const SKILLS = [
  {
    groupEn: "Backend",
    groupKh: "Backend",
    items: [
      { name: "PHP", level: 90 },
      { name: "Laravel", level: 90 },
      { name: "REST APIs", level: 85 },
      { name: "Java (OOP)", level: 75 },
    ],
  },
  {
    groupEn: "Frontend",
    groupKh: "Frontend",
    items: [
      { name: "JavaScript", level: 85 },
      { name: "jQuery", level: 85 },
      { name: "Bootstrap", level: 85 },
      { name: "Tailwind CSS", level: 80 },
      { name: "Vite", level: 40 },
      { name: "React", level: 40 },
    ],
  },
  {
    groupEn: "Database & Tools",
    groupKh: "មូលដ្ឋានទិន្នន័យ & ឧបករណ៍",
    items: [
      { name: "MySQL", level: 90 },
      { name: "Git & GitHub", level: 85 },
      { name: "Hoppscotch", level: 80 },
      { name: "PostgreSQL", level: 75 },
      { name: "Render", level: 75 },
    ],
  },
];

export const PROJECTS = [
  {
    id: "urms",
    featured: true,
    isPrivate: true,
    titleEn: "University Resource Management System (URMS)",
    titleKh: "ប្រព័ន្ធគ្រប់គ្រងធនធានសាកលវិទ្យាល័យ (URMS)",
    tagEn: "Enterprise · Full-Stack",
    tagKh: "ប្រព័ន្ធគ្រប់គ្រង · Full-Stack",
    impactEn: "8+ Core Academic Modules",
    impactKh: "៨+ ម៉ូឌុលស្នូល",
    modules: [
      "Student Group",
      "Term",
      "Daily Schedule",
      "Curriculum",
      "Teacher",
      "Building & Room",
      "Invoice Settings",
      "Student Service Center",
    ],
    summaryEn:
      "Built and maintained core academic and administrative modules for a university management platform.",
    summaryKh:
      "អភិវឌ្ឍ និងថែទាំម៉ូឌុលស្នូលសម្រាប់ការគ្រប់គ្រងការសិក្សា និងរដ្ឋបាលសាកលវិទ្យាល័យ។",
    stack: ["PHP", "Laravel", "MySQL", "JavaScript", "jQuery", "REST API"],
    highlightsEn: [
      "Developed backend models, controllers, and custom modal workflows for Student Group, Term, Daily Schedule, Curriculum, Teacher, Building & Room, Invoice Settings, and Student Service Center.",
      "Implemented member listing, search filtering, group finalization, and student transfer dialogs with clean API integration.",
      "Focused on minimalist, well-spaced enterprise dashboard UI instead of cluttered default styling.",
    ],
    highlightsKh: [
      "អភិវឌ្ឍ Backend Models, Controllers និង Custom Modal សម្រាប់ Student Group, Term, Daily Schedule, Curriculum, Teacher, Building & Room, Invoice Settings និង Student Service Center។",
      "បង្កើតមុខងារស្វែងរក បង្ហាញសមាជិក បញ្ចប់ក្រុម និងផ្ទេរនិស្សិតតាមរយៈ REST API។",
      "រចនា Dashboard UI បែបសាមញ្ញ ស្រឡះភ្នែក និងងាយស្រួលប្រើប្រាស់។",
    ],
    liveUrl: "",
    repoUrl: "https://github.com/Sivminhkuoch",
  },
  {
    id: "e-invitation",
    titleEn: "Khmer Wedding E-Invitation",
    titleKh: "សំបុត្រអាពាហ៍ពិពាហ៍អេឡិចត្រូនិក",
    tagEn: "Frontend · Interactive",
    tagKh: "Frontend · Interactive",
    impactEn: "URL Personalization · KHQR · RSVP",
    impactKh: "បង្ហាញឈ្មោះតាម URL · KHQR · RSVP",
    summaryEn:
      "Interactive digital Khmer wedding invitation with double-door opening animation, 2-day ritual schedule, KHQR gift modal, and URL guest personalization.",
    summaryKh:
      "សំបុត្រអាពាហ៍ពិពាហ៍ឌីជីថលខ្មែរ ដែលមានចលនាបើកទ្វារ របៀបវារៈ២ថ្ងៃ KHQR ចងដៃ និងបង្ហាញឈ្មោះភ្ញៀវតាម URL។",
    stack: ["React", "Vite", "Custom CSS", "lucide-react", "Render"],
    highlightsEn: [
      "Double-door maroon & gold opening transition synced with background audio toggle.",
      "Personalized guest ribbon via ?guest= URL query parameter and persistent RSVP state in localStorage.",
      "2-day traditional Khmer wedding timeline tabs, dress-code swatches, Google Map embed, countdown timer, and photo lightbox.",
    ],
    highlightsKh: [
      "ចលនាបើកទ្វារពណ៌ក្រហម-មាស ភ្ជាប់ជាមួយប៊ូតុងបិទ/បើកតន្ត្រី។",
      "បង្ហាញឈ្មោះភ្ញៀវដោយស្វ័យប្រវត្តិតាម ?guest= និងរក្សាទុក RSVP ក្នុង localStorage។",
      "របៀបវារៈពិធី២ថ្ងៃ ពណ៌សម្លៀកបំពាក់ ផែនទី Google រាប់ថយក្រោយ និង Lightbox រូបភាព។",
    ],
    liveUrl: "https://wedding-invitation.onrender.com", // replace with your exact Render URL
    repoUrl: "https://github.com/Sivminhkuoch",
  },
];
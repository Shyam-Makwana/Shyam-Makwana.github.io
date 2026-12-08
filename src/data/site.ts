export const profile = {
  name: 'Shyam Makwana',
  role: 'Software engineer',
  company: 'Bolster AI',
  email: 'hello@shyammakwana.com',
  resume: 'https://resume.shyammakwana.com',
  github: 'https://github.com/Shyam-Makwana',
  linkedin: 'https://www.linkedin.com/in/shyammakwana',
  description: 'Shyam Makwana is a software engineer at Bolster AI who builds backend systems and web apps. MS in Computer Science from Indiana University.',
  socials: [
    { label: 'GitHub', url: 'https://github.com/Shyam-Makwana' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/shyammakwana' },
    { label: 'LeetCode', url: 'https://leetcode.com/ShyamMakwana' },
    { label: 'X', url: 'https://twitter.com/ShyamMakwana_' },
    { label: 'Instagram', url: 'https://www.instagram.com/_sshyam_' },
  ],
};

export interface Role {
  company: string;
  role: string;
  start: string;
  end?: string;
  summary?: string;
  techs?: string[];
  student?: boolean;
  url?: string;
  docs?: { label: string; href: string }[];
}

// Dates are 'YYYY-MM'. No end means current.
export const roles: Role[] = [
  {
    company: 'Bolster AI', role: 'Software Engineer', start: '2024-06', url: 'https://bolster.ai',
    summary: "I design and maintain the APIs and backend services behind Bolster's cybersecurity platform, which finds phishing and scam sites and gets them taken down.",
    techs: ['TypeScript', 'Python', 'Rust', 'AWS', 'Elasticsearch'],
  },
  {
    company: 'Synopsys', role: 'Software Engineer Intern', start: '2023-05', end: '2023-12', url: 'https://www.synopsys.com/',
    summary: 'Built a full stack dashboard for the cybersecurity team that shows how 250+ internet circuits are used, with charts and maps.',
    techs: ['React', 'TypeScript', 'Python', 'Flask', 'Docker'],
  },
  {
    company: 'Indiana University Bloomington', role: 'Graduate Associate Instructor', start: '2022-08', end: '2024-05', url: 'https://luddy.indiana.edu/',
    summary: 'Taught labs and graded for computer science courses while doing my master’s. Named TA of the Year.',
  },
  {
    company: 'Indian Space Research Organisation (ISRO)', role: 'Software Engineer Intern', start: '2021-12', end: '2022-03', url: 'https://www.isro.gov.in/',
    summary: 'Built a network monitoring web app for the cybersecurity team on my own, with live analytics and device setup.',
    techs: ['React', 'Python', 'C++', 'MySQL'],
    docs: [{ label: 'Certificate', href: '/docs/ISRO_Certificate.pdf' }, { label: 'Project report', href: '/docs/ISRO_Project_Report.pdf' }],
  },
  {
    company: 'Four Clowns', role: 'Software Engineer Intern', start: '2021-05', end: '2021-07',
    summary: 'Built customer facing e-commerce pages and cut page load times by 15%.',
    techs: ['React', 'Redux', 'Java', 'Spring Boot'],
    docs: [{ label: 'Certificate', href: '/docs/FourClowns_Certificate.pdf' }],
  },
  { company: 'Institution of Electronics and Telecommunication Engineers (IETE)', role: "Member of Students' Forum", start: '2019-12', end: '2021-11', url: 'https://www.iete.org/', student: true },
  {
    company: 'CodeChef DDU Chapter', role: 'Executive Team Member', start: '2019-02', end: '2021-06', url: 'https://www.linkedin.com/company/codechef-ddu-chapter/', student: true,
    docs: [{ label: 'Certificate', href: '/docs/CodeChef_DDU_Chapter_Certificate.pdf' }],
  },
];

export type Kind = 'web' | 'ml' | 'systems';
export interface Project {
  title: string;
  short?: string;
  summary: string;
  techs: string[];
  kind: Kind;
  github?: string;
  live?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  { title: 'CyberBank', kind: 'web', featured: true, summary: 'An online bank with accounts, transfers that need approval, disputes and monthly statements, with a demo you can try as a customer, shop, employee or manager.', techs: ['React', 'TypeScript', 'Cloudflare Workers', 'D1', 'Hono'], github: 'https://github.com/Shyam-Makwana/cyberbank', live: 'https://cyberbank.shyammakwana.com' },
  { title: 'BookEasy', kind: 'web', featured: true, summary: 'A hotel booking site where travelers search, book and manage stays with the full price up front, owners run their hotels and admins approve listings.', techs: ['React', 'TypeScript', 'Cloudflare Workers', 'D1', 'Hono'], github: 'https://github.com/Shyam-Makwana/bookeasy', live: 'https://bookeasy.shyammakwana.com' },
  { title: 'FoodSaver', kind: 'web', featured: true, summary: 'Lets caterers, restaurants and families share extra food with NGOs and people nearby, with a live map, pickup requests and a leaderboard.', techs: ['React', 'TypeScript', 'Cloudflare Workers', 'D1', 'Leaflet'], github: 'https://github.com/Shyam-Makwana/foodsaver', live: 'https://foodsaver.shyammakwana.com' },
  { title: 'Home Credit Default Risk', short: 'Home Credit Risk', kind: 'ml', featured: true, summary: 'Machine learning models that predict the probability of a loan default, from data exploration to tuned models.', techs: ['Python', 'Scikit-learn', 'PyTorch', 'TensorFlow', 'Pandas', 'NumPy'], github: 'https://github.com/Shyam-Makwana/Home-Credit-Default-Risk' },
  { title: 'GraphQL Playground', kind: 'web', featured: true, summary: 'A live GraphQL API for game reviews with a playground that has autocomplete, schema docs, history, share links and real mutations.', techs: ['React', 'TypeScript', 'GraphQL', 'GraphQL Yoga', 'Cloudflare Workers'], github: 'https://github.com/Shyam-Makwana/graphql-playground', live: 'https://graphql.shyammakwana.com' },
  { title: 'All In One Compiler', kind: 'systems', featured: true, summary: 'Compiler design tools in the browser: FIRST and FOLLOW, left recursion, left factoring, LL(1) parse tables with traces, a C tokenizer and a small compiler.', techs: ['TypeScript', 'React', 'Compiler design', 'Cloudflare Workers'], github: 'https://github.com/Shyam-Makwana/all-in-one-compiler', live: 'https://compiler.shyammakwana.com' },
  { title: 'Content-Based Book Recommendation System', short: 'Book Recommender', kind: 'ml', summary: 'Finds which books are close to each other by topic and shows the groups as a dendrogram.', techs: ['Python', 'Pandas', 'NLTK', 'Gensim', 'SciPy'], github: 'https://github.com/Shyam-Makwana/Content-Based-Book-Recommendation-System' },
  { title: 'Customer Clustering for Marketing', short: 'Customer Clustering', kind: 'ml', summary: 'Groups unlabelled customers into six clusters with PCA and K-means, then visualizes the result.', techs: ['Python', 'MySQL', 'Django', 'JavaScript'], github: 'https://github.com/Shyam-Makwana/Customer-Clustering-for-marketing-purpose' },
  { title: 'Restaurant Search and Booking Chatbot', short: 'Restaurant Chatbot', kind: 'ml', summary: 'A chatbot that finds restaurants by preference and books or cancels a table.', techs: ['Python', 'RASA', 'MySQL', 'Django'], github: 'https://github.com/Shyam-Makwana/Chatbot-for-Searching-Restaurants-and-Booking-Table' },
  { title: 'Real-time Insights from Social Media Data', short: 'Social Insights', kind: 'ml', summary: 'A deep dive into trending tweets to understand how Twitter data is structured and what it shows.', techs: ['Python', 'JSON', 'Pandas', 'Matplotlib'] },
  { title: 'Grad School Admission Recommendation System', short: 'Admission Advisor', kind: 'ml', summary: 'An expert system in Prolog that suggests US and Canadian graduate schools based on a student profile.', techs: ['Prolog', 'Python', 'JavaScript'] },
  { title: 'Design Patterns', kind: 'systems', summary: 'An interactive guide to 40 design patterns, from the Gang of Four classics to cloud patterns like Circuit Breaker and Saga, with playgrounds you can click, a quiz and code in TypeScript and Java.', techs: ['TypeScript', 'React', 'Java', 'Cloudflare Workers'], github: 'https://github.com/Shyam-Makwana/design-patterns', live: 'https://design-patterns.shyammakwana.com' },
  { title: 'CollegeConnect', kind: 'web', summary: 'An alumni network with a searchable directory, career histories, events with RSVP, a jobs board, mentoring and admin review, with demo logins for students, alumni and admins.', techs: ['React', 'TypeScript', 'Hono', 'D1', 'Cloudflare Workers'], github: 'https://github.com/Shyam-Makwana/collegeconnect', live: 'https://collegeconnect.shyammakwana.com' },
  { title: 'Pokédex', kind: 'web', summary: 'A fast field guide for all 1025 Pokémon with search, filters, stats, evolutions, side by side compare, a team check, a type chart and a quiz.', techs: ['React', 'TypeScript', 'Cloudflare Workers', 'Hono'], github: 'https://github.com/Shyam-Makwana/pokedex', live: 'https://pokedex.shyammakwana.com' },
  { title: 'Corona Map', kind: 'web', summary: 'A week by week record of the COVID-19 pandemic for every country, with a replayable world map, country stories, comparisons and downloadable data.', techs: ['React', 'TypeScript', 'D3', 'Cloudflare Workers'], github: 'https://github.com/Shyam-Makwana/corona-map', live: 'https://corona-map.shyammakwana.com' },
  { title: 'Hangman', kind: 'web', summary: 'A friendly word guessing game with a daily word, categories, hints, snowman and balloon modes, stats and a two player mode.', techs: ['React', 'TypeScript', 'SVG', 'Cloudflare Workers'], github: 'https://github.com/Shyam-Makwana/hangman', live: 'https://hangman.shyammakwana.com' },
  { title: 'Chrome Extension', kind: 'systems', summary: 'Two Chrome extensions: one shows the meaning of any word you select, the other is a popup Tic Tac Toe game.', techs: ['JavaScript', 'CSS', 'HTML'], github: 'https://github.com/Shyam-Makwana/Chrome-Extension' },
  { title: 'Text Utility', kind: 'web', summary: 'Clean up, convert and count text in the browser: change case, sort and dedupe lines, find and replace, encode, compare and chain steps.', techs: ['React', 'TypeScript', 'Cloudflare Workers'], github: 'https://github.com/Shyam-Makwana/text-utility', live: 'https://text.shyammakwana.com' },
  { title: 'E-Commerce Database System', short: 'E-Commerce Database', kind: 'systems', summary: 'ER and schema design, tables, views, procedures and more than 25 queries.', techs: ['MySQL', 'PL/SQL'], github: 'https://github.com/Shyam-Makwana/Database-Management-System' },
];

export const skills = [
  { title: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'Rust', 'Go', 'C++', 'SQL'] },
  { title: 'Backend', items: ['Node.js', 'NestJS', 'Hono', 'Flask', 'Django', 'Spring Boot', 'GraphQL', 'REST APIs'] },
  { title: 'Frontend', items: ['React', 'Astro', 'HTML and CSS', 'D3', 'Leaflet'] },
  { title: 'Data and cloud', items: ['Postgres', 'MySQL', 'Elasticsearch', 'MongoDB', 'AWS', 'Cloudflare Workers', 'Docker', 'CI/CD'] },
  { title: 'Machine learning', items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy'] },
];

export const education = [
  {
    school: 'Indiana University Bloomington', place: 'Bloomington, Indiana', degree: 'Master of Science in Computer Science', years: 'Aug 2022 to May 2024',
    stat: '4.0', statLabel: 'GPA out of 4.0', url: 'https://www.indiana.edu/',
    docs: [{ label: 'Transcript', href: '/docs/IUB_Transcript.pdf' }],
  },
  {
    school: 'Dharmsinh Desai University', place: 'Nadiad, Gujarat', degree: 'Bachelor of Technology in Information Technology', years: 'Aug 2018 to May 2022',
    stat: '9.32', statLabel: 'GPA out of 10, Gold Medalist', url: 'https://ddu.ac.in/',
    docs: [{ label: 'Degree', href: '/docs/DDU_Degree.pdf' }, { label: 'Transcript', href: '/docs/DDU_Transcript.pdf' }, { label: 'Gold medal letter', href: '/docs/DDU_Letter.pdf' }],
  },
  {
    school: 'Divine Buds English School', place: 'Ahmedabad, Gujarat', degree: 'Primary to Higher Secondary, Gujarat Board (GSEB)', years: 'Jul 2006 to Mar 2018',
    stat: '', statLabel: '', url: '', docs: [],
  },
];

export const nav = [
  { label: 'Experience', href: '#experience' },
  { label: 'Apps', href: '#apps' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

// Storage helpers
const STORAGE_KEY = "campus-shelf-books-v1";
const IDENTITY_KEY = "campus-shelf-identity-v1";
const MEETUP_KEY = "campus-shelf-meetup-v1";
const WANTED_KEY = "campus-shelf-wanted-v1";
const PSGITECH_SEEDS_KEY = "campus-shelf-psgitech-samples-v4";
const MONISH_DEMO_KEY = "campus-shelf-monish-samples-v3";
const MONISH_DEMO_BOOK_IDS = new Set([
  "demo-moinsh-book-v1",
  "demo-monish-data-structures-v1",
  "demo-monish-database-systems-v1",
]);
const ADMIN_SESSION_KEY = "campus-shelf-admin-session-v1";
const STUDENT_SESSION_KEY = "campus-shelf-student-session-v1";
const STUDENT_ACCOUNTS_KEY = "campus-shelf-student-accounts-v1";
const REQUEST_NOTIFICATIONS_KEY = "campus-shelf-request-notifications-v1";
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "nibilgovind1";
const DEPARTMENTS = ["Engineering", "Computer Science", "AI & Data Science", "Science", "Commerce", "Life Sciences", "Electrical", "Humanities", "Arts & Design", "Other"];
const STUDY_YEARS = ["1st Year", "2nd Year", "3rd Year", "Final Year"];
const JUNIOR_DEMO_NAME_MIGRATIONS = new Map([
  ["Isha Nair", "Dharun"],
  ["Aarav Kulkarni", "Harish"],
]);
const LEGACY_SAMPLE_WANTED_POST_MIGRATIONS = [
  { title: "Engineering Mathematics", oldName: "Isha Nair", oldContact: "isha.nair@campus.edu", name: "Dharun", contact: "dharun@campus.edu" },
  { title: "Introduction to Algorithms", oldName: "Aarav Kulkarni", oldContact: "aarav.kulkarni@campus.edu", name: "Harish", contact: "harish@campus.edu" },
];
const STUDENT_DEMO_ACCOUNTS = [
  { username: "dharun", password: "dharun123", identity: { role: "junior", name: "Dharun", college: "Greenfield College", department: "Computer Science", year: "1st Year" } },
  { username: "harish", password: "harish123", identity: { role: "junior", name: "Harish", college: "Greenfield College", department: "Computer Science", year: "2nd Year" } },
  { username: "monish", password: "monish123", identity: { role: "senior", name: "Monish", college: "Greenfield College", department: "Computer Science", year: "3rd Year" } },
  { username: "arjun", password: "arjun123", identity: { role: "senior", name: "Arjun Menon", college: "Greenfield College", department: "Engineering", year: "3rd Year" } },
];

const syllabusSubjects = {
  "AI & Data Science": [
    ["Python & Data Analytics", "Python, NumPy, pandas, data cleaning, visualization"],
    ["Statistics & Data Mining", "Probability, inference, data preparation, mining methods"],
    ["Machine Learning", "Supervised learning, model evaluation, feature engineering"],
    ["Deep Learning & AI Applications", "Neural networks, NLP, computer vision, capstone project"],
  ],
  "Computer Science": [
    ["Programming Fundamentals", "C / Python, problem solving, data types"],
    ["Digital Logic & Data Structures", "Logic gates, arrays, stacks, queues"],
    ["Database & Operating Systems", "SQL, normalization, processes, memory"],
    ["Cloud & Software Engineering", "SDLC, APIs, testing, deployment"],
  ],
  Engineering: [
    ["Engineering Mathematics", "Calculus, matrices, differential equations"],
    ["Applied Physics & Mechanics", "Mechanics, waves, material properties"],
    ["Core Engineering Subjects", "Thermodynamics, circuits, manufacturing"],
    ["Project & Professional Practice", "Capstone project, safety, management"],
  ],
  Science: [
    ["Core Sciences", "Mathematics, physics, and chemistry foundations"],
    ["Advanced Laboratory Science", "Experimental methods and instruments"],
    ["Specialization & Research", "Department specialization and lab research"],
    ["Project / Dissertation", "Independent research and viva"],
  ],
  Commerce: [
    ["Accounting & Economics", "Principles of accounts and microeconomics"],
    ["Business & Finance", "Costing, taxation, business law"],
    ["Advanced Accounting", "Auditing, finance, market analysis"],
    ["Entrepreneurship & Project", "Strategy, commerce project, taxation"],
  ],
  "Life Sciences": [
    ["Cell Biology & Chemistry", "Cell structure, biomolecules, biochemistry"],
    ["Genetics & Microbiology", "Inheritance, microbes, physiology"],
    ["Molecular Biology", "Genomics, immunology, biotechnology"],
    ["Research Methods", "Project work and dissertation"],
  ],
  Electrical: [
    ["Circuit Fundamentals", "DC/AC circuits, measurements, electronics"],
    ["Machines & Electromagnetics", "Transformers, motors, fields"],
    ["Power Systems & Control", "Generation, transmission, control systems"],
    ["Power Electronics & Project", "Converters, drives, final project"],
  ],
  Humanities: [
    ["Foundational Humanities", "History, literature, sociology"],
    ["Major Subject Foundations", "Core concepts and critical methods"],
    ["Advanced Studies", "Specialization, fieldwork, research methods"],
    ["Dissertation & Practice", "Independent study and presentation"],
  ],
  "Arts & Design": [
    ["Design Foundations", "Drawing, color, typography, composition"],
    ["Materials & Visual Culture", "Media, craft, history of design"],
    ["Specialized Studio", "Advanced studio practice and portfolio"],
    ["Capstone Portfolio", "Exhibition project and professional practice"],
  ],
  Other: [
    ["Foundation Subjects", "Department foundations and core concepts"],
    ["Intermediate Subjects", "Specialization fundamentals"],
    ["Advanced Subjects", "Specialized theory and practical work"],
    ["Final Project", "Project, internship, and viva"],
  ],
};

const sampleBooks = [
  { title: "Engineering Mathematics", author: "K. A. Stroud", subject: "Mathematics", department: "Engineering", semester: "Year 1 · Semester 2", condition: "Good", mode: "Low-cost", price: 180, note: "A few pencil notes, all pages intact.", donorName: "Arjun Menon", donorContact: "arjun.menon@campus.edu" },
  { title: "Concepts of Physics, Vol. 1", author: "H. C. Verma", subject: "Physics", department: "Engineering", semester: "Year 1 · Semester 1", condition: "Fair", mode: "Free", price: "", note: "Some underlining. Great for problem practice.", donorName: "Meera Nair", donorContact: "meera.nair@campus.edu" },
  { title: "Organic Chemistry", author: "Morrison & Boyd", subject: "Chemistry", department: "Science", semester: "Year 2 · Semester 3", condition: "Good", mode: "Lend", price: "", note: "Happy to lend for the semester. Please return in good shape.", donorName: "Rohan Das", donorContact: "98765 43210" },
  { title: "Introduction to Algorithms", author: "Cormen, Leiserson, Rivest & Stein", subject: "Computer Science", department: "Computer Science", semester: "Year 2 · Semester 4", condition: "New", mode: "Low-cost", price: 350, note: "Unmarked copy; used for one course.", donorName: "Diya Iyer", donorContact: "diya.iyer@campus.edu" },
  { title: "Principles of Economics", author: "N. Gregory Mankiw", subject: "Economics", department: "Commerce", semester: "Year 1 · Semester 2", condition: "Good", mode: "Free", price: "", note: "A few sticky tabs, no highlighting.", donorName: "Kabir Shah", donorContact: "kabir.shah@campus.edu" },
  { title: "Data Structures Using C", author: "Reema Thareja", subject: "Computer Science", department: "Computer Science", semester: "Year 1 · Semester 2", condition: "Fair", mode: "Low-cost", price: 120, note: "Cover is worn; content is complete.", donorName: "Ananya Rao", donorContact: "ananya.rao@campus.edu" },
  { title: "Campbell Biology", author: "Urry, Cain, Wasserman et al.", subject: "Biology", department: "Life Sciences", semester: "Year 1 · Semester 1", condition: "Good", mode: "Lend", price: "", note: "Can lend through the end of term.", donorName: "Nikhil Thomas", donorContact: "nikhil.thomas@campus.edu" },
  { title: "A Textbook of Engineering Drawing", author: "P. J. Shah", subject: "Engineering Drawing", department: "Engineering", semester: "Year 1 · Semester 1", condition: "Good", mode: "Free", price: "", note: "Includes a few extra practice sheets.", donorName: "Ishita Sen", donorContact: "98111 23456" },
  { title: "Operating System Concepts", author: "Silberschatz, Galvin & Gagne", subject: "Computer Science", department: "Computer Science", semester: "Year 3 · Semester 5", condition: "New", mode: "Low-cost", price: 400, note: "No notes or marks.", donorName: "Vikram Patel", donorContact: "vikram.patel@campus.edu" },
  { title: "Fundamentals of Electric Circuits", author: "Charles K. Alexander", subject: "Electrical Engineering", department: "Electrical", semester: "Year 2 · Semester 3", condition: "Fair", mode: "Free", price: "", note: "Older edition but useful for fundamentals.", donorName: "Sara Joseph", donorContact: "sara.joseph@campus.edu" },
  { title: "Indian Polity", author: "M. Laxmikanth", subject: "Political Science", department: "Humanities", semester: "Year 2 · Semester 4", condition: "Good", mode: "Lend", price: "", note: "Please return after your exam.", donorName: "Neil Kulkarni", donorContact: "neil.kulkarni@campus.edu" },
  { title: "Calculus: Early Transcendentals", author: "James Stewart", subject: "Mathematics", department: "Science", semester: "Year 1 · Semester 1", condition: "Good", mode: "Low-cost", price: 220, note: "Light highlighting in two chapters.", donorName: "Tara Bose", donorContact: "tara.bose@campus.edu" },
  { id: "psgitech-sample-programming-c-v1", title: "Programming in C", author: "E. Balagurusamy", subject: "Computer Science", department: "Computer Science", semester: "Year 1 · Semester 1", condition: "Good", mode: "Low-cost", price: 180, note: "Well-kept copy with a few handwritten examples.", donorName: "Kavin Raj", donorContact: "kavin.raj@campus.edu", college: "psgitech" },
  { id: "psgitech-sample-engineering-math-v1", title: "Higher Engineering Mathematics", author: "B. S. Grewal", subject: "Mathematics", department: "Engineering", semester: "Year 1 · Semester 1", condition: "Good", mode: "Free", price: "", note: "Clean copy, available for the semester.", donorName: "Asha Raman", donorContact: "asha.raman@campus.edu", college: "psgitech" },
  { id: "psgitech-sample-basic-electrical-v1", title: "Basic Electrical Engineering", author: "D. P. Kothari", subject: "Electrical Engineering", department: "Electrical", semester: "Year 1 · Semester 2", condition: "Fair", mode: "Low-cost", price: 120, note: "Some highlighting; all chapters are intact.", donorName: "Sanjay Kumar", donorContact: "sanjay.kumar@campus.edu", college: "psgitech" },
  { id: "psgitech-sample-digital-electronics-v1", title: "Digital Logic and Computer Design", author: "M. Morris Mano", subject: "Digital Electronics", department: "Electrical", semester: "Year 2 · Semester 3", condition: "Good", mode: "Low-cost", price: 260, note: "Clean copy with solved examples at the end of chapters.", donorName: "Priya Senthil", donorContact: "priya.senthil@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-thermodynamics-v1", title: "Engineering Thermodynamics", author: "P. K. Nag", subject: "Thermodynamics", department: "Engineering", semester: "Year 2 · Semester 4", condition: "Good", mode: "Lend", price: "", note: "Available for the semester. All pages and formula tables are intact.", donorName: "Rahul S.", donorContact: "rahul.s@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-dbms-v1", title: "Database Management Systems", author: "Raghu Ramakrishnan", subject: "Database Systems", department: "Computer Science", semester: "Year 3 · Semester 5", condition: "New", mode: "Low-cost", price: 340, note: "Used for one lab course and in excellent condition.", donorName: "Nivedha Kumar", donorContact: "nivedha.kumar@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-communication-v1", title: "Electronic Communication Systems", author: "George Kennedy", subject: "Communication Systems", department: "Electrical", semester: "Year 3 · Semester 6", condition: "Fair", mode: "Low-cost", price: 210, note: "Some underlining in the early chapters; diagrams are legible.", donorName: "Arvind M.", donorContact: "arvind.m@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-software-engineering-v1", title: "Software Engineering: A Practitioner’s Approach", author: "Roger S. Pressman", subject: "Software Engineering", department: "Computer Science", semester: "Year 3 · Semester 6", condition: "Good", mode: "Free", price: "", note: "A previous semester copy that can help with project planning.", donorName: "Keerthana R.", donorContact: "keerthana.r@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-machine-design-v1", title: "Design of Machine Elements", author: "V. B. Bhandari", subject: "Machine Design", department: "Engineering", semester: "Final Year · Semester 7", condition: "Good", mode: "Low-cost", price: 300, note: "Light pencil marks, complete with standard design tables.", donorName: "Suresh P.", donorContact: "suresh.p@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-data-communication-v1", title: "Data Communications and Networking", author: "Behrouz A. Forouzan", subject: "Computer Networks", department: "Computer Science", semester: "Year 3 · Semester 5", condition: "Good", mode: "Low-cost", price: 280, note: "Clean copy with a few highlighted networking diagrams.", donorName: "Lokesh Narayanan", donorContact: "lokesh.n@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-automata-v1", title: "Introduction to Automata Theory, Languages, and Computation", author: "John E. Hopcroft", subject: "Theory of Computation", department: "Computer Science", semester: "Year 3 · Semester 6", condition: "Fair", mode: "Lend", price: "", note: "Available for the semester; the worked problems are especially useful.", donorName: "Divya Shankar", donorContact: "divya.s@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-discrete-math-v1", title: "Discrete Mathematical Structures", author: "Tremblay and Manohar", subject: "Discrete Mathematics", department: "Computer Science", semester: "Year 2 · Semester 3", condition: "Good", mode: "Low-cost", price: 190, note: "Only a few solved examples have pencil annotations.", donorName: "Ganesh V.", donorContact: "ganesh.v@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-control-systems-v1", title: "Control Systems Engineering", author: "I. J. Nagrath", subject: "Control Systems", department: "Electrical", semester: "Year 3 · Semester 5", condition: "Good", mode: "Low-cost", price: 260, note: "Complete copy with clear Bode plot practice exercises.", donorName: "Meera Anand", donorContact: "meera.a@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-power-electronics-v1", title: "Power Electronics", author: "P. S. Bimbhra", subject: "Power Electronics", department: "Electrical", semester: "Final Year · Semester 7", condition: "Fair", mode: "Low-cost", price: 230, note: "Older edition, but it covers the syllabus well.", donorName: "Mohan Das", donorContact: "mohan.d@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-ic-engine-v1", title: "Internal Combustion Engines", author: "V. Ganesan", subject: "Thermal Engineering", department: "Engineering", semester: "Year 3 · Semester 6", condition: "Good", mode: "Free", price: "", note: "Used for one course and available to any mechanical student.", donorName: "Harini Prakash", donorContact: "harini.p@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-manufacturing-v1", title: "Manufacturing Technology", author: "P. N. Rao", subject: "Manufacturing", department: "Engineering", semester: "Year 2 · Semester 4", condition: "Good", mode: "Lend", price: "", note: "Includes notes on machining processes and tools.", donorName: "Vishnu K.", donorContact: "vishnu.k@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-ai-v1", title: "Artificial Intelligence: A Modern Approach", author: "Stuart Russell & Peter Norvig", subject: "Artificial Intelligence", department: "AI & Data Science", semester: "Final Year · Semester 8", condition: "New", mode: "Low-cost", price: 450, note: "Unmarked copy bought for an elective and used briefly.", donorName: "Swetha Rajan", donorContact: "swetha.r@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-python-data-analysis-v1", title: "Python for Data Analysis", author: "Wes McKinney", subject: "Data Analytics", department: "AI & Data Science", semester: "Year 2 · Semester 3", condition: "Good", mode: "Low-cost", price: 280, note: "Useful pandas and data-cleaning examples; light notes in the margins.", donorName: "Sanjana R.", donorContact: "sanjana.r@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-practical-statistics-v1", title: "Practical Statistics for Data Scientists", author: "Peter Bruce, Andrew Bruce & Peter Gedeck", subject: "Statistics", department: "AI & Data Science", semester: "Year 2 · Semester 4", condition: "Good", mode: "Lend", price: "", note: "Available through the semester; includes examples for statistical inference.", donorName: "Karthik M.", donorContact: "karthik.m@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-data-mining-v1", title: "Data Mining: Concepts and Techniques", author: "Jiawei Han, Micheline Kamber & Jian Pei", subject: "Data Mining", department: "AI & Data Science", semester: "Year 3 · Semester 5", condition: "Fair", mode: "Low-cost", price: 240, note: "A few highlighted sections on clustering; all pages are intact.", donorName: "Nithya S.", donorContact: "nithya.s@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-hands-on-ml-v1", title: "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow", author: "Aurélien Géron", subject: "Machine Learning", department: "AI & Data Science", semester: "Year 3 · Semester 6", condition: "Good", mode: "Low-cost", price: 420, note: "Clean copy with a few bookmarks for model-training examples.", donorName: "Vignesh P.", donorContact: "vignesh.p@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-deep-learning-v1", title: "Deep Learning", author: "Ian Goodfellow, Yoshua Bengio & Aaron Courville", subject: "Deep Learning", department: "AI & Data Science", semester: "Final Year · Semester 7", condition: "Good", mode: "Lend", price: "", note: "Available for project reference; please return after the semester.", donorName: "Anu Thomas", donorContact: "anu.t@psgitech.edu", college: "psgitech" },
  { id: "psgitech-sample-python-crash-course-v1", title: "Python Crash Course", author: "Eric Matthes", subject: "Python Programming", department: "AI & Data Science", semester: "Year 1 · Semester 2", condition: "New", mode: "Low-cost", price: 300, note: "Barely used, with clear beginner projects for Python practice.", donorName: "Rithika V.", donorContact: "rithika.v@psgitech.edu", college: "psgitech" },
  { id: "demo-moinsh-book-v1", title: "Discrete Mathematics", author: "Kenneth H. Rosen", subject: "Mathematics", department: "Computer Science", semester: "Year 2 · Semester 3", condition: "Good", mode: "Low-cost", price: 200, note: "Clean copy, ready for the next student.", donorName: "Monish", donorContact: "monish@campus.edu", college: "Greenfield College" },
  { id: "demo-monish-data-structures-v1", title: "Data Structures and Algorithms", author: "Michael T. Goodrich", subject: "Computer Science", department: "Computer Science", semester: "Year 2 · Semester 4", condition: "Good", mode: "Low-cost", price: 250, note: "Complete copy with light highlighting in a few chapters.", donorName: "Monish", donorContact: "monish@campus.edu", college: "Greenfield College" },
  { id: "demo-monish-database-systems-v1", title: "Database System Concepts", author: "Abraham Silberschatz", subject: "Computer Science", department: "Computer Science", semester: "Year 2 · Semester 3", condition: "Good", mode: "Low-cost", price: 220, note: "Well-kept copy, available for pickup on campus.", donorName: "Monish", donorContact: "monish@campus.edu", college: "Greenfield College" },
];

const sampleWantedPosts = [
  { title: "Engineering Mathematics", author: "K. A. Stroud", department: "Engineering", semester: "Year 1 · Semester 2", note: "A used copy is perfect. I can collect after class.", requesterName: "Dharun", contact: "dharun@campus.edu" },
  { title: "Introduction to Algorithms", author: "Cormen et al.", department: "Computer Science", semester: "Year 2 · Semester 4", note: "Looking for an affordable copy for this semester.", requesterName: "Harish", contact: "harish@campus.edu" },
  { title: "Principles of Economics", author: "N. Gregory Mankiw", department: "Commerce", semester: "Year 1 · Semester 2", note: "Happy to borrow or buy in good condition.", requesterName: "Dev Shah", contact: "98765 11223" },
];

const state = {
  books: [],
  wanted: [],
  identity: { role: "junior", name: "", college: "", department: "", year: "1st Year" },
  view: "browse",
  editingId: null,
  activeRequestBookId: null,
  filters: { query: "", department: "", year: "", college: null, condition: "" },
};

const appView = document.getElementById("appView");
const studentLogin = document.getElementById("studentLogin");
const nav = document.getElementById("mainNav");
const requestDialog = document.getElementById("requestDialog");
const toast = document.getElementById("toast");
let toastTimer;
let scrollRevealObserver;
let scrollProgressFrame = 0;
let celebrationTimer;
const statAnimationFrames = new WeakMap();

function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `book-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function seedBooks() {
  return sampleBooks.map((book, index) => ({
    ...book,
    college: book.college || "Greenfield College",
    id: book.id || makeId(),
    status: index === 11 ? "Handed over" : index === 8 ? "Reserved" : "Available",
    requests: index === 8
      ? [{ id: makeId(), name: "Ananya Rao", contact: "ananya.rao@campus.edu", message: "Could I pick this up after class?", status: "Accepted", createdAt: new Date().toISOString() }]
      : [],
    createdAt: new Date(Date.now() - index * 3600000).toISOString(),
  }));
}

function seedWantedPosts() {
  return sampleWantedPosts.map((post, index) => ({
    ...post,
    college: "Greenfield College",
    id: makeId(),
    status: "Open",
    createdAt: new Date(Date.now() - index * 3600000).toISOString(),
  }));
}

function loadStorage() {
  try {
    const savedBooks = localStorage.getItem(STORAGE_KEY);
    state.books = savedBooks ? JSON.parse(savedBooks) : seedBooks();
    if (!Array.isArray(state.books)) throw new Error("Saved book data is invalid.");
    if (!savedBooks) saveBooks();
  } catch {
    state.books = seedBooks();
    saveBooks();
    showToast("Sample books were restored because saved data could not be read.", true);
  }

  try {
    if (localStorage.getItem(PSGITECH_SEEDS_KEY) !== "complete") {
      const existingIds = new Set(state.books.map((book) => book.id));
      const missingBooks = seedBooks().filter(
        (book) => book.college === "psgitech" && !existingIds.has(book.id),
      );
      let changed = false;
      const existingAiBook = state.books.find((book) => book.id === "psgitech-sample-ai-v1");
      if (existingAiBook && existingAiBook.department !== "AI & Data Science") {
        existingAiBook.department = "AI & Data Science";
        changed = true;
      }
      if (missingBooks.length) {
        state.books.push(...missingBooks);
        changed = true;
      }
      const saved = !changed || saveBooks();
      if (saved) localStorage.setItem(PSGITECH_SEEDS_KEY, "complete");
    }
  } catch {
    showToast("Could not add the PSGiTech sample books in this browser.", true);
  }

  try {
    if (localStorage.getItem(MONISH_DEMO_KEY) !== "complete") {
      const existingIds = new Set(state.books.map((book) => book.id));
      const missingBooks = seedBooks().filter((book) => MONISH_DEMO_BOOK_IDS.has(book.id)
        && !existingIds.has(book.id));
      let changed = false;
      const existingDiscreteMath = state.books.find((book) => book.id === "demo-moinsh-book-v1");
      if (existingDiscreteMath && (existingDiscreteMath.donorName !== "Monish"
        || existingDiscreteMath.donorContact !== "monish@campus.edu")) {
        existingDiscreteMath.donorName = "Monish";
        existingDiscreteMath.donorContact = "monish@campus.edu";
        changed = true;
      }
      if (missingBooks.length) {
        state.books.push(...missingBooks);
        changed = true;
      }
      const saved = !changed || saveBooks();
      if (saved) localStorage.setItem(MONISH_DEMO_KEY, "complete");
    }
  } catch {
    showToast("Could not add Monish’s demo books in this browser.", true);
  }

  try {
    const savedIdentity = JSON.parse(localStorage.getItem(IDENTITY_KEY) || "null");
    if (savedIdentity) {
      let year = String(savedIdentity.year || "");
      if (!STUDY_YEARS.includes(year)) {
        year = savedIdentity.role === "senior" ? "3rd Year" : "1st Year";
      }
      const savedName = String(savedIdentity.name || "");
      state.identity = {
        role: ["3rd Year", "Final Year"].includes(year) ? "senior" : "junior",
        name: savedIdentity.role === "junior"
          ? JUNIOR_DEMO_NAME_MIGRATIONS.get(savedName) || savedName
          : savedName,
        college: String(savedIdentity.college || ""),
        department: String(savedIdentity.department || ""),
        year,
      };
    }
  } catch {
    localStorage.removeItem(IDENTITY_KEY);
  }
}

function loadWanted() {
  try {
    const savedWanted = localStorage.getItem(WANTED_KEY);
    state.wanted = savedWanted ? JSON.parse(savedWanted) : seedWantedPosts();
    if (!Array.isArray(state.wanted)) throw new Error("Saved wanted-book data is invalid.");
    if (!savedWanted) saveWanted();
    let namesChanged = false;
    for (const post of state.wanted) {
      if (!post || typeof post !== "object") continue;
      const migration = LEGACY_SAMPLE_WANTED_POST_MIGRATIONS.find((candidate) =>
        post.title === candidate.title
        && post.requesterName === candidate.oldName
        && post.contact === candidate.oldContact);
      if (!migration) continue;
      post.requesterName = migration.name;
      post.contact = migration.contact;
      namesChanged = true;
    }
    if (namesChanged) saveWanted();
  } catch {
    state.wanted = seedWantedPosts();
    saveWanted();
    showToast("Sample wanted posts were restored because saved data could not be read.", true);
  }
}

function saveBooks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.books));
    return true;
  } catch {
    showToast("Could not save changes in this browser. Check available storage.", true);
    return false;
  }
}

function saveWanted() {
  try {
    localStorage.setItem(WANTED_KEY, JSON.stringify(state.wanted));
    return true;
  } catch {
    showToast("Could not save wanted-book posts in this browser. Check available storage.", true);
    return false;
  }
}

function saveIdentity() {
  localStorage.setItem(IDENTITY_KEY, JSON.stringify(state.identity));
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function formatRupees(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

function normalized(value) {
  return String(value || "").trim().toLocaleLowerCase();
}

function getOwnedBooks() {
  const name = normalized(state.identity.name);
  const college = normalized(state.identity.college);
  return name ? state.books.filter((book) => normalized(book.donorName) === name
    && (!college || !book.college || normalized(book.college) === college)) : [];
}

function isCurrentSeniorOwner(book) {
  return state.identity.role === "senior" && getOwnedBooks().some((ownedBook) => ownedBook.id === book?.id);
}

function getMyRequests() {
  const name = normalized(state.identity.name);
  if (!name) return [];
  return state.books.flatMap((book) => (book.requests || [])
    .filter((request) => normalized(request.name) === name)
    .map((request) => ({ ...request, book })))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function estimatedSavings() {
  return state.books.reduce((total, book) => {
    if (book.status !== "Handed over") return total;
    if (book.mode === "Low-cost") return total + Math.max(0, 1500 - Number(book.price || 0));
    return total + 1200;
  }, 0);
}

function readRequestNotifications() {
  try {
    return JSON.parse(localStorage.getItem(REQUEST_NOTIFICATIONS_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveRequestNotification(requestId, status) {
  const notifications = readRequestNotifications();
  notifications[requestId] = status;
  try {
    localStorage.setItem(REQUEST_NOTIFICATIONS_KEY, JSON.stringify(notifications));
  } catch {
    // The app remains usable when browser storage is unavailable.
  }
}

function clearRequestNotification(requestId) {
  const notifications = readRequestNotifications();
  delete notifications[requestId];
  try {
    localStorage.setItem(REQUEST_NOTIFICATIONS_KEY, JSON.stringify(notifications));
  } catch {
    // The app remains usable when browser storage is unavailable.
  }
}

function renderStats() {
  animateStat(document.getElementById("sharedCount"), state.books.filter((book) => book.status === "Handed over").length);
  animateStat(document.getElementById("requestCount"), state.books.reduce((total, book) => total + (book.requests || []).length, 0));
  animateStat(document.getElementById("savedAmount"), estimatedSavings(), formatRupees);
}

function animateStat(element, target, formatter = (value) => String(value)) {
  if (!element || Number(element.dataset.statTarget) === target) return;
  const previousFrame = statAnimationFrames.get(element);
  if (previousFrame) cancelAnimationFrame(previousFrame);

  const startValue = Number(element.dataset.statCurrent) || 0;
  element.dataset.statTarget = String(target);
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || document.visibilityState === "hidden" || startValue === target) {
    element.textContent = formatter(target);
    element.dataset.statCurrent = String(target);
    return;
  }

  const startTime = performance.now();
  const duration = 850;
  const update = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    const current = Math.round(startValue + (target - startValue) * eased);
    element.textContent = formatter(current);
    element.dataset.statCurrent = String(current);
    if (progress < 1) {
      statAnimationFrames.set(element, requestAnimationFrame(update));
    } else {
      statAnimationFrames.delete(element);
    }
  };
  statAnimationFrames.set(element, requestAnimationFrame(update));
}

function updateScrollProgress() {
  scrollProgressFrame = 0;
  const progress = document.getElementById("scrollProgress");
  if (progress) {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
    progress.style.transform = `scaleX(${percentage})`;
  }

  const layers = document.querySelectorAll(".hero-art [data-parallax]");
  if (!layers.length) return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    layers.forEach((layer) => layer.style.setProperty("--parallax-y", "0px"));
    return;
  }
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const heroScroll = Math.max(0, -hero.getBoundingClientRect().top);
  layers.forEach((layer) => {
    const speed = Number(layer.dataset.parallax) || 0;
    const offset = Math.min(heroScroll * speed, 24);
    layer.style.setProperty("--parallax-y", `${offset.toFixed(2)}px`);
  });
}

function scheduleScrollProgress() {
  if (scrollProgressFrame) return;
  scrollProgressFrame = requestAnimationFrame(updateScrollProgress);
}

function celebrateHandover() {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const celebration = document.getElementById("celebration");
  if (!celebration) return;
  const colors = ["#2563eb", "#78a5f4", "#aecbff", "#f0c66d", "#8cc9ad"];
  const particles = Array.from({ length: 28 }, (_, index) => {
    const particle = document.createElement("span");
    particle.className = "confetti-piece";
    particle.style.setProperty("--confetti-color", colors[index % colors.length]);
    particle.style.setProperty("--confetti-x", `${Math.round((Math.random() - 0.5) * window.innerWidth * 0.9)}px`);
    particle.style.setProperty("--confetti-turn", `${Math.round((Math.random() - 0.5) * 900)}deg`);
    particle.style.setProperty("--confetti-delay", `${Math.floor(Math.random() * 180)}ms`);
    particle.style.setProperty("--confetti-radius", index % 3 === 0 ? "50%" : "2px");
    return particle;
  });

  window.clearTimeout(celebrationTimer);
  celebration.replaceChildren(...particles);
  celebrationTimer = window.setTimeout(() => celebration.replaceChildren(), 1800);
}

function visibleViews() {
  return state.identity.role === "senior"
    ? [["incoming", "Incoming orders"], ["browse", "Browse books"], ["syllabus", "Syllabus guide"], ["wanted", "Wanted board"], ["donate", "Sell / exchange"], ["listings", "My listings"], ["requests", "My requests"]]
    : [["browse", "Browse books"], ["syllabus", "Syllabus guide"], ["wanted", "Wanted board"], ["requests", "My requests"]];
}

function renderNav() {
  const notifications = readRequestNotifications();
  nav.innerHTML = visibleViews().map(([key, label]) => {
    const showDot = key === "incoming"
      ? getOwnedBooks().some((book) => (book.requests || []).some((request) => request.status === "Pending" && notifications[request.id] === "Pending"))
      : key === "requests"
        ? getMyRequests().some((request) => notifications[request.id])
        : false;
    return `
    <button class="nav-tab ${state.view === key ? "active" : ""}" type="button" data-view="${key}" aria-current="${state.view === key ? "page" : "false"}">${label}${showDot ? '<span class="nav-notification-dot" aria-label="New update"></span>' : ""}</button>
  `}).join("");
  document.getElementById("activeStudentInfo").textContent = `${state.identity.name} · ${state.identity.role === "senior" ? "Senior" : "Junior"}`;
}

function render() {
  const availableViews = visibleViews().map(([key]) => key);
  if (!availableViews.includes(state.view)) state.view = "browse";
  renderNav();
  if (state.identity.role === "senior" && state.view === "incoming") renderIncomingOrders();
  else if (state.view === "browse") renderBrowse();
  else if (state.view === "syllabus") renderSyllabus();
  else if (state.view === "wanted") renderWantedBoard();
  else if (state.view === "donate") renderDonateForm();
  else if (state.view === "listings") renderListings();
  else renderRequests();
  appView.classList.remove("view-enter");
  if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    void appView.offsetWidth;
    appView.classList.add("view-enter");
  }
  setupScrollReveals();
}

function renderIncomingOrders() {
  const incoming = getOwnedBooks().flatMap((book) => (book.requests || [])
    .filter((request) => ["Pending", "Accepted"].includes(request.status))
    .map((request) => ({ book, request })));
  incoming.filter(({ request }) => request.status === "Pending")
    .forEach(({ request }) => clearRequestNotification(request.id));
  renderNav();
  appView.innerHTML = `
    <div class="role-page-heading">
      <div>
        <p class="eyebrow"><span class="eyebrow-dot"></span> SENIOR DASHBOARD</p>
        <h2>Incoming book orders</h2>
        <p>Only requests for your books appear here. Accept an order, then mark the book handed over.</p>
      </div>
      <span class="result-count">${incoming.length} ${incoming.length === 1 ? "order" : "orders"}</span>
    </div>
    ${incoming.length ? `<div class="incoming-order-list">${incoming.map(({ book, request }) => `
      <article class="incoming-order-card">
        <div class="incoming-order-main">
          <span class="subject-chip">${escapeHtml(book.subject || book.department)}</span>
          <h3>${escapeHtml(book.title)}</h3>
          <p>${escapeHtml(book.author)} · ${escapeHtml(book.college || "Greenfield College")}</p>
          <div class="incoming-order-person">
            <strong>${escapeHtml(request.name)}</strong>
            <span>${contactLink(request.contact)}</span>
          </div>
          <p class="incoming-order-message">“${escapeHtml(request.message || "No message added.")}”</p>
        </div>
        <div class="incoming-order-actions ${request.status === "Accepted" ? "incoming-order-accepted" : ""}">
          ${request.status === "Pending" ? `
            <button class="button button-primary button-small" type="button" data-action="accept" data-book-id="${escapeHtml(book.id)}" data-request-id="${escapeHtml(request.id)}">Accept order</button>
            <button class="button button-secondary button-small" type="button" data-action="decline" data-book-id="${escapeHtml(book.id)}" data-request-id="${escapeHtml(request.id)}">Decline</button>
          ` : book.status === "Reserved" ? `
            <span class="request-status accepted">Accepted</span>
            <label class="incoming-meetup">Meetup
              <input class="meetup-input" data-meetup="${escapeHtml(book.id)}" value="${escapeHtml(request.meetup || getMeetup())}" maxlength="80" aria-label="Meetup suggestion">
            </label>
            <button class="button button-primary button-small" type="button" data-action="handover" data-book-id="${escapeHtml(book.id)}">Mark handed over</button>
          ` : `
            <span class="request-status">Handed over</span>
          `}
        </div>
      </article>`).join("")}</div>` : `<div class="empty-state"><div class="empty-icon" aria-hidden="true">✓</div><h3>No incoming orders</h3><p>When a junior requests a book, it will appear here.</p></div>`}
  `;
}

function setupScrollReveals() {
  const targets = document.querySelectorAll(
    ".hero-copy, .hero-art, .stat-card, #appView .section-heading, #appView .filter-bar, #appView .book-card, #appView .wanted-card, #appView .form-panel, #appView .listing-panel, #appView .request-panel, #appView .helper-banner, #appView .empty-state",
  );
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const groupCounts = new Map();

  if (!reduceMotion && "IntersectionObserver" in window && !scrollRevealObserver) {
    scrollRevealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.dataset.reveal = "visible";
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -24px 0px" });
  }

  targets.forEach((element) => {
    if (element.dataset.reveal) return;
    if (reduceMotion || !scrollRevealObserver) {
      element.dataset.reveal = "visible";
      return;
    }

    const parent = element.parentElement;
    const index = groupCounts.get(parent) || 0;
    groupCounts.set(parent, index + 1);
    element.style.setProperty("--reveal-delay", `${Math.min(index * 70, 350)}ms`);
    element.dataset.reveal = "hidden";
    scrollRevealObserver.observe(element);
  });

  if (!reduceMotion && window.matchMedia?.("(pointer: fine)").matches) {
    document.querySelectorAll(".book-card").forEach((card) => {
      if (card.dataset.tiltReady) return;
      card.dataset.tiltReady = "true";
      card.addEventListener("pointermove", (event) => {
        if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
          card.style.transform = "";
          return;
        }
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }
}

function renderSyllabus() {
  const currentIndex = STUDY_YEARS.indexOf(state.identity.year);
  const nextIndex = currentIndex >= 0 && currentIndex < 3 ? currentIndex + 1 : -1;
  const department = state.identity.department || "Computer Science";
  const subjectRows = syllabusSubjects[department] || syllabusSubjects.Other;
  appView.innerHTML = `
    <div class="section-heading">
      <div><h2>Syllabus guide</h2><p>Know the subjects ahead for your department and study year.</p></div>
    </div>
    <div class="helper-banner"><strong>${escapeHtml(department)}</strong> · ${escapeHtml(state.identity.college || "Add your college in the profile bar")} · ${escapeHtml(state.identity.year || "Choose your year")}</div>
    ${nextIndex >= 0 ? `
      <div class="listing-panel syllabus-panel">
        <div class="listing-topline">
          <div><p class="eyebrow">YOUR NEXT YEAR</p><h3 class="listing-title">${STUDY_YEARS[nextIndex]} syllabus</h3></div>
        </div>
        <div class="syllabus-grid">
          ${STUDY_YEARS.slice(0, nextIndex + 1).map((year, index) => `
            <article class="syllabus-card ${index === nextIndex ? "next" : ""}">
              <span>${year}</span>
              <h4>${escapeHtml(subjectRows[index][0])}</h4>
              <p>${escapeHtml(subjectRows[index][1])}</p>
            </article>
          `).join("")}
        </div>
      </div>` : `
      <div class="listing-panel syllabus-panel">
        <div class="listing-topline"><div><p class="eyebrow">FINAL YEAR</p><h3 class="listing-title">Final-year subjects & project</h3></div></div>
        <div class="syllabus-grid">
          ${subjectRows.map((item) => `<article class="syllabus-card"><h4>${escapeHtml(item[0])}</h4><p>${escapeHtml(item[1])}</p></article>`).join("")}
        </div>
      </div>`}
  `;
}

function renderBrowse() {
  const available = state.books.filter((book) => book.status === "Available");
  const departments = [...new Set(available.map((book) => book.department))].sort();
  const colleges = [...new Set(available.map((book) => book.college || "Greenfield College"))].sort();
  const preferredCollege = state.filters.college ?? (
    colleges.includes(state.identity.college) ? state.identity.college : ""
  );
  state.filters.college = preferredCollege;
  appView.innerHTML = `
    <div class="section-heading">
      <div><h2>College book bar</h2><p id="collegeScope">${preferredCollege ? `Buy or exchange course books only within ${escapeHtml(preferredCollege)}.` : "Browse books shared across all college communities."}</p></div>
      <span class="result-count" id="resultCount"></span>
    </div>
    <div class="filter-bar">
      <label class="filter-control search"><span class="search-mark" aria-hidden="true">⌕</span><span class="sr-only">Search title or author</span><input id="searchBooks" type="search" placeholder="Search title or author…" value="${escapeHtml(state.filters.query)}"></label>
      <label class="filter-control"><span class="sr-only">Filter by college</span><select id="filterCollege"><option ${preferredCollege ? "" : "selected"} value="">All colleges</option>${colleges.map((item) => `<option ${preferredCollege === item ? "selected" : ""} value="${escapeHtml(item)}">${escapeHtml(item)}</option>`).join("")}</select></label>
      <label class="filter-control"><span class="sr-only">Filter by department</span><select id="filterDepartment"><option value="">All departments</option>${departments.map((item) => `<option ${state.filters.department === item ? "selected" : ""} value="${escapeHtml(item)}">${escapeHtml(item)}</option>`).join("")}</select></label>
      <label class="filter-control"><span class="sr-only">Filter by study year</span><select id="filterYear"><option value="">All study years</option>${STUDY_YEARS.map((item) => `<option ${state.filters.year === item ? "selected" : ""} value="${item}">${item}</option>`).join("")}</select></label>
      <label class="filter-control"><span class="sr-only">Filter by condition</span><select id="filterCondition"><option value="">Any condition</option>${["New", "Good", "Fair"].map((item) => `<option ${state.filters.condition === item ? "selected" : ""} value="${item}">${item}</option>`).join("")}</select></label>
    </div>
    <div id="bookResults"></div>
  `;
  renderBookResults();
}

function yearFromSemester(semester) {
  if (!semester) return "";
  if (semester.includes("Year 1")) return "1st Year";
  if (semester.includes("Year 2")) return "2nd Year";
  if (semester.includes("Year 3")) return "3rd Year";
  if (semester.includes("Final")) return "Final Year";
  return "";
}

function filteredBooks() {
  const query = normalized(state.filters.query);
  return state.books.filter((book) => book.status === "Available")
    .filter((book) => {
      if (!query) return true;
      const titleAcronym = normalized(book.title).split(/\s+/).map((word) => word[0]).join("");
      return normalized(`${book.title} ${book.author}`).includes(query) || titleAcronym.includes(query);
    })
    .filter((book) => {
      const college = state.filters.college ?? "";
      return !college || (book.college || "Greenfield College") === college;
    })
    .filter((book) => !state.filters.department || book.department === state.filters.department)
    .filter((book) => !state.filters.year || yearFromSemester(book.semester) === state.filters.year)
    .filter((book) => !state.filters.condition || book.condition === state.filters.condition)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function renderWantedBoard() {
  const posts = [...state.wanted].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const openCount = posts.filter((post) => post.status === "Open").length;
  const form = state.identity.role === "junior" ? `
    <form class="form-panel" id="wantedForm" novalidate>
      <div class="form-grid">
        <label class="field-label wide">Book you need<input name="title" maxlength="120" required placeholder="e.g. Data Structures Using C"></label>
        <label class="field-label">Author <span class="field-help">Optional</span><input name="author" maxlength="100" placeholder="Author name"></label>
        <label class="field-label">College<input name="college" maxlength="80" required value="${escapeHtml(state.identity.college)}" placeholder="Your college" readonly></label>
        <label class="field-label">Department<select name="department" required><option value="">Choose department</option>${DEPARTMENTS.map((item) => `<option ${state.identity.department === item ? "selected" : ""} value="${item}">${item}</option>`).join("")}</select></label>
        <label class="field-label">Study year<select name="semester" required><option value="">Choose study year</option>${STUDY_YEARS.map((item) => `<option ${state.identity.year === item ? "selected" : ""} value="${item}">${item}</option>`).join("")}</select></label>
        <label class="field-label">Your name<input name="requesterName" maxlength="60" required value="${escapeHtml(state.identity.name)}" placeholder="Name students will see" readonly></label>
        <label class="field-label">Your contact<input name="contact" maxlength="120" required placeholder="Email or phone"></label>
        <label class="field-label wide">A note for students<textarea name="note" maxlength="200" rows="2" placeholder="Condition, edition, or when you need it…"></textarea></label>
      </div>
      <p class="form-error" id="wantedFormError" role="alert"></p>
      <div class="form-actions"><button class="button button-primary" type="submit">Post wanted book <span aria-hidden="true">→</span></button></div>
    </form>` : `
    <div class="helper-banner"><strong>Looking for something?</strong> Select 1st or 2nd year to post a wanted book.</div>`;
  appView.innerHTML = `
    <div class="section-heading">
      <div><h2>Wanted board</h2><p>See what students need and connect them with a book from your shelf.</p></div>
      <span class="result-count">${openCount} open request${openCount === 1 ? "" : "s"}</span>
    </div>
    <div class="helper-banner"><strong>How it works:</strong> Juniors post the books they need. Seniors can contact them directly using the details shown on open requests.</div>
    ${form}
    <div class="section-heading wanted-results-heading"><div><h3>Students looking for books</h3></div></div>
    ${posts.length
      ? `<div class="wanted-grid">${posts.map(wantedCard).join("")}</div>`
      : emptyState("No requests on the board yet", "Post the first book you need and help 3rd/final-year students know what to share.")}
  `;
}

function wantedCard(post) {
  const isOwner = state.identity.role === "junior"
    && normalized(state.identity.name) === normalized(post.requesterName);
  const canContact = post.status === "Open" && (state.identity.role === "senior" || isOwner);
  const contact = canContact
    ? `<p>Contact: ${contactLink(post.contact)}</p>`
    : state.identity.role === "junior" && !isOwner && post.status === "Open"
      ? "<p>Contact details are available to 3rd/final-year students and the requester.</p>"
      : "";
  const actions = isOwner ? `
    <div class="listing-actions">
      ${post.status === "Open" ? `<button class="button button-secondary button-small" data-action="wanted-found" data-wanted-id="${escapeHtml(post.id)}">Mark found</button>` : ""}
      <button class="button button-danger button-small" data-action="wanted-delete" data-wanted-id="${escapeHtml(post.id)}">Remove</button>
    </div>` : "";
  return `
    <article class="listing-panel wanted-card">
      <div class="listing-topline">
        <div><h3 class="listing-title">${escapeHtml(post.title)}</h3><p class="listing-subtitle">${escapeHtml(post.author || "Author not specified")} · ${escapeHtml(post.department)} · ${escapeHtml(post.semester)}</p></div>
        ${statusPill(post.status)}
      </div>
      <div class="request-info">
        <p>Requested by <strong>${escapeHtml(post.requesterName)}</strong> · ${new Date(post.createdAt).toLocaleDateString()}</p>
        ${post.note ? `<p>${escapeHtml(post.note)}</p>` : ""}
        ${contact}
      </div>
      ${actions}
    </article>
  `;
}

function modeLabel(book) {
  if (book.mode === "Free") return `<span class="mode-price">Free</span>`;
  if (book.mode === "Lend") return `<span class="mode-price lend">Lend</span>`;
  return `<span class="mode-price cost">${formatRupees(book.price)}</span>`;
}

function bookCard(book, index) {
  const canRequest = state.identity.role === "junior" && normalized(state.identity.name) !== normalized(book.donorName);
  const requestButton = canRequest
    ? `<button class="button button-primary button-small" type="button" data-action="request" data-book-id="${escapeHtml(book.id)}">Request this book <span aria-hidden="true">→</span></button>`
    : `<span class="result-count">${state.identity.role === "senior" ? "Select 1st or 2nd year to request" : "Add your name to request"}</span>`;
  const coverLetters = book.title.split(/\s+/).slice(0, 3).map((part) => part[0]).join("").toUpperCase();
  return `
    <article class="book-card">
      <div class="book-cover cover-${index % 5}" aria-hidden="true">
        <span class="cover-shine"></span>
        <span class="cover-subject">${escapeHtml(book.subject)}</span>
        <span class="cover-letters">${escapeHtml(coverLetters)}</span>
        <span class="cover-rule"></span>
        <span class="cover-imprint">CAMPUS<br>EDITION</span>
      </div>
      <div class="book-card-content">
        <div class="book-card-top"><span class="subject-chip">${escapeHtml(book.subject)}</span><span class="condition-chip">${escapeHtml(book.condition)}</span></div>
        <h3>${escapeHtml(book.title)}</h3>
        <p class="book-author">${escapeHtml(book.author)}</p>
        <div class="book-meta"><span>${escapeHtml(book.college || "Greenfield College")}</span><span>${escapeHtml(book.department)}</span><span>${escapeHtml(yearFromSemester(book.semester) || book.semester)}</span></div>
        ${book.note ? `<p class="book-note">${escapeHtml(book.note)}</p>` : ""}
        <div class="book-card-footer"><div>${modeLabel(book)}<span class="donor-caption">Shared by ${escapeHtml(book.donorName)}</span></div>${requestButton}</div>
      </div>
    </article>
  `;
}

function renderBookResults() {
  const results = document.getElementById("bookResults");
  if (!results) return;
  const books = filteredBooks();
  document.getElementById("resultCount").textContent = `${books.length} ${books.length === 1 ? "book" : "books"}`;
  results.innerHTML = books.length
    ? `<div class="book-grid">${books.map((book, index) => bookCard(book, index)).join("")}</div>`
    : `<div class="empty-state"><div class="empty-icon" aria-hidden="true">⌕</div><h3>No books match your search</h3><p>Try another title or clear a filter to see more books.</p></div>`;
  setupScrollReveals();
}

function renderDonateForm(book = null) {
  const editing = Boolean(book);
  const current = book || {
    title: "", author: "", subject: "", department: "", semester: "",
    condition: "Good", mode: "Free", price: "", note: "",
    donorName: state.identity.name, donorContact: "",
  };
  appView.innerHTML = `
    <div class="section-heading"><div><h2>${editing ? "Edit your listing" : "Donate a book"}</h2><p>${editing ? "Update the details students see." : "Share a textbook in under a minute. A clear title and condition go a long way."}</p></div></div>
    <div class="helper-banner"><strong>Quick tip:</strong> Free, lend, and low-cost books all help a classmate get started.</div>
    <form class="form-panel" id="bookForm" novalidate>
      <div class="form-grid">
        <label class="field-label wide">Book title<input name="title" maxlength="120" required value="${escapeHtml(current.title)}" placeholder="e.g. Engineering Mathematics"></label>
        <label class="field-label">Author<input name="author" maxlength="100" required value="${escapeHtml(current.author)}" placeholder="Author name"></label>
        <label class="field-label">Subject<input name="subject" maxlength="60" required value="${escapeHtml(current.subject)}" placeholder="e.g. Calculus"></label>
        <label class="field-label">College<input name="college" maxlength="80" required value="${escapeHtml(current.college || state.identity.college)}" placeholder="Your college" readonly></label>
        <label class="field-label">Department<select name="department" required><option value="">Choose department</option>${DEPARTMENTS.map((item) => `<option ${current.department === item ? "selected" : ""} value="${item}">${item}</option>`).join("")}</select></label>
        <label class="field-label">Study year<select name="semester" required><option value="">Choose study year</option>${STUDY_YEARS.map((item) => `<option ${yearFromSemester(current.semester) === item ? "selected" : ""} value="${item}">${item}</option>`).join("")}</select></label>
        <label class="field-label">Condition<select name="condition" required>${["New", "Good", "Fair"].map((item) => `<option ${current.condition === item ? "selected" : ""}>${item}</option>`).join("")}</select></label>
        <label class="field-label">How would you share it?<select name="mode" id="listingMode" required>${["Free", "Lend", "Low-cost"].map((item) => `<option ${current.mode === item ? "selected" : ""}>${item}</option>`).join("")}</select></label>
        <label class="field-label conditional-price ${current.mode === "Low-cost" ? "" : ""}" id="priceField" ${current.mode === "Low-cost" ? "" : "hidden"}>Price in rupees<input name="price" type="number" min="1" max="100000" step="1" value="${escapeHtml(current.price)}" placeholder="e.g. 150"><span class="field-help">Keep it student-friendly.</span></label>
        <label class="field-label">Your name<input name="donorName" maxlength="60" required value="${escapeHtml(current.donorName)}" placeholder="Name students will see" readonly></label>
        <label class="field-label">Your contact<input name="donorContact" maxlength="120" required value="${escapeHtml(current.donorContact)}" placeholder="Email or phone"></label>
        <label class="field-label wide">Optional note<textarea name="note" maxlength="240" placeholder="Edition, highlights, or a good pickup time…">${escapeHtml(current.note)}</textarea></label>
      </div>
      <p class="form-error" id="bookFormError" role="alert"></p>
      <div class="form-actions"><button class="button button-secondary" type="button" data-action="cancel-edit">Cancel</button><button class="button button-primary" type="submit">${editing ? "Save changes" : "List this book"} <span aria-hidden="true">→</span></button></div>
    </form>
  `;
  const modeSelect = document.getElementById("listingMode");
  modeSelect.addEventListener("change", () => {
    document.getElementById("priceField").hidden = modeSelect.value !== "Low-cost";
  });
}

function statusPill(status) {
  const className = status.toLowerCase().replace(/\s+/g, "-");
  return `<span class="status ${className}">${escapeHtml(status)}</span>`;
}

function contactLink(contact) {
  const value = String(contact || "").trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return `<a href="mailto:${escapeHtml(value)}">${escapeHtml(value)}</a>`;
  const tel = value.replace(/[^\d+]/g, "");
  if (/^\+?\d{7,15}$/.test(tel)) return `<a href="tel:${escapeHtml(tel)}">${escapeHtml(value)}</a>`;
  return escapeHtml(value);
}

function renderListings() {
  const books = getOwnedBooks().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  appView.innerHTML = `
    <div class="section-heading">
      <div><h2>My listings</h2><p>Track your books and respond when someone requests one.</p></div>
      <button class="button button-primary" type="button" data-action="new-listing">+ Donate a book</button>
    </div>
    ${books.length ? `<div class="listing-list">${books.map(listingCard).join("")}</div>` : emptyState("Nothing on your shelf yet", "List a textbook and help someone in the next semester.", "new-listing", "Donate a book")}
  `;
}

function listingCard(book) {
  const pending = (book.requests || []).filter((request) => request.status === "Pending");
  const accepted = (book.requests || []).find((request) => request.status === "Accepted");
  const incoming = pending.length ? `
    <div class="incoming-box">
      <h4>Incoming request${pending.length > 1 ? "s" : ""}</h4>
      ${pending.map((request) => `
        <div class="incoming-request">
          <div class="request-info"><strong>${escapeHtml(request.name)}</strong> · ${contactLink(request.contact)}<p>${escapeHtml(request.message || "No message added.")}</p></div>
          <div class="request-actions"><button class="button button-primary button-small" data-action="accept" data-book-id="${escapeHtml(book.id)}" data-request-id="${escapeHtml(request.id)}">Accept</button><button class="button button-secondary button-small" data-action="decline" data-book-id="${escapeHtml(book.id)}" data-request-id="${escapeHtml(request.id)}">Decline</button></div>
        </div>
      `).join("")}
    </div>` : "";
  const handoff = accepted && book.status !== "Handed over" ? `
    <div class="meetup-card"><strong>Accepted request · ${escapeHtml(accepted.name)}</strong><br>
      Contact: ${contactLink(accepted.contact)}<br>
      Meetup: <input class="meetup-input" data-meetup="${escapeHtml(book.id)}" value="${escapeHtml(accepted.meetup || getMeetup())}" maxlength="80" aria-label="Meetup suggestion">
      <button class="button button-primary button-small" data-action="handover" data-book-id="${escapeHtml(book.id)}">Mark handed over</button>
    </div>` : accepted && book.status === "Handed over"
      ? `<div class="meetup-card"><strong>Handed over to ${escapeHtml(accepted.name)}.</strong> ${contactLink(accepted.contact)}</div>`
      : "";
  const actions = book.status === "Available" ? `
    <div class="listing-actions"><button class="button button-secondary button-small" data-action="edit" data-book-id="${escapeHtml(book.id)}">Edit</button><button class="button button-danger button-small" data-action="delete" data-book-id="${escapeHtml(book.id)}">Delete</button></div>` : "";
  return `
    <article class="listing-panel">
      <div class="listing-topline"><div><h3 class="listing-title">${escapeHtml(book.title)}</h3><p class="listing-subtitle">${escapeHtml(book.author)} · ${escapeHtml(book.department)} · ${modeLabelText(book)}</p></div>${statusPill(book.status)}</div>
      ${incoming}${handoff}${actions}
    </article>
  `;
}

function modeLabelText(book) {
  return book.mode === "Low-cost" ? formatRupees(book.price) : book.mode;
}

function getMeetup() {
  return localStorage.getItem(MEETUP_KEY) || "Library entrance, 4 PM";
}

function emptyState(title, message, action, label) {
  return `<div class="empty-state"><div class="empty-icon" aria-hidden="true">＋</div><h3>${escapeHtml(title)}</h3><p>${escapeHtml(message)}</p>${action ? `<button class="button button-secondary" style="margin-top:13px" data-action="${escapeHtml(action)}">${escapeHtml(label)}</button>` : ""}</div>`;
}

function renderRequests() {
  const requests = getMyRequests();
  requests.forEach((request) => clearRequestNotification(request.id));
  renderNav();
  appView.innerHTML = `
    <div class="section-heading"><div><h2>My requests</h2><p>Keep an eye on the books you’ve asked for.</p></div></div>
    ${requests.length ? `<div class="request-panel">${requests.map((item) => requestRow(item)).join("")}</div>` : emptyState("No requests yet", "Browse available books and request one that fits your next semester.", "browse", "Browse books")}
  `;
}

function requestRow(item) {
  const statusClass = item.status.toLowerCase();
  const handoff = item.status === "Accepted" || item.book.status === "Handed over"
    ? `<div class="meetup-card"><strong>${item.book.status === "Handed over" ? "Handover complete." : "Your book is reserved."}</strong><br>
        Donor: ${escapeHtml(item.book.donorName)} · ${contactLink(item.book.donorContact)}<br>
        Meetup: ${escapeHtml(item.meetup || getMeetup())}</div>` : "";
  return `
    <article class="request-row">
      <div class="request-info"><strong>${escapeHtml(item.book.title)}</strong><p>${escapeHtml(item.book.author)} · Requested ${new Date(item.createdAt).toLocaleDateString()}</p>${item.message ? `<p>“${escapeHtml(item.message)}”</p>` : ""}${handoff}</div>
      <span class="request-status ${statusClass}">${escapeHtml(item.status)}</span>
    </article>
  `;
}

function showToast(message, isError = false) {
  toast.textContent = message;
  toast.classList.toggle("error", isError);
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function isAdminRoute() {
  return window.location.hash.toLowerCase() === "#admin"
    || window.location.pathname.toLowerCase().replace(/\/$/, "") === "/admin"
    || window.location.pathname.toLowerCase().endsWith("/admin.html");
}

function isAdminAuthenticated() {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === "authenticated";
}

function getStudentAccount() {
  const username = normalized(sessionStorage.getItem(STUDENT_SESSION_KEY));
  const customAccounts = getStudentAccounts();
  return [...STUDENT_DEMO_ACCOUNTS, ...customAccounts].find((account) => account.username === username) || null;
}

function getStudentAccounts() {
  try {
    const accounts = JSON.parse(localStorage.getItem(STUDENT_ACCOUNTS_KEY) || "[]");
    return Array.isArray(accounts) ? accounts : [];
  } catch {
    return [];
  }
}

function saveStudentAccounts(accounts) {
  try {
    localStorage.setItem(STUDENT_ACCOUNTS_KEY, JSON.stringify(accounts));
    return true;
  } catch {
    return false;
  }
}

function renderStudentLogin() {
  document.body.classList.add("student-login-mode");
  studentLogin.hidden = false;
  studentLogin.innerHTML = `
    <div class="student-login-wrap">
      <a class="brand login-brand" href="#" aria-label="Campus Shelf home">
        <span class="brand-mark" aria-hidden="true"><span>c</span><span>s</span></span>
        <span class="brand-type">Campus<span class="brand-accent"> Shelf</span><small>BOOK EXCHANGE</small></span>
      </a>
      <p class="eyebrow"><span class="eyebrow-dot"></span> ONE CAMPUS · TWO STUDENT ROLES</p>
      <h1 class="student-login-title">Welcome to Campus Shelf</h1>
      <p class="student-login-copy">Sign in to your account or create a new student account.</p>
      <div class="auth-tabs" role="tablist" aria-label="Account options">
        <button type="button" class="auth-tab active" data-auth-mode="signin" role="tab" aria-selected="true">Sign in</button>
        <button type="button" class="auth-tab" data-auth-mode="signup" role="tab" aria-selected="false">Sign up</button>
      </div>
      <div class="auth-view active" data-auth-view="signin">
        <div class="student-login-grid">
          <form class="student-login-card junior-login-card" id="juniorLoginForm" novalidate>
            <span class="login-role-label">JUNIOR</span>
            <h2>Junior sign in</h2>
            <p>Browse books, request one, and follow your orders.</p>
            <label class="field-label">Username
              <input name="username" autocomplete="username" required>
            </label>
            <label class="field-label">Password
              <input name="password" type="password" autocomplete="current-password" required>
            </label>
            <p class="student-login-error" id="juniorLoginError" role="alert"></p>
            <button class="button button-primary button-full" type="submit">Continue as junior <span aria-hidden="true">→</span></button>
            <p class="demo-login-hint">Demo: <code>dharun / dharun123</code> · <code>harish / harish123</code></p>
          </form>
          <form class="student-login-card senior-login-card" id="seniorLoginForm" novalidate>
            <span class="login-role-label">SENIOR</span>
            <h2>Senior sign in</h2>
            <p>Review incoming orders, share books, and arrange handovers.</p>
            <label class="field-label">Username
              <input name="username" autocomplete="username" required>
            </label>
            <label class="field-label">Password
              <input name="password" type="password" autocomplete="current-password" required>
            </label>
            <p class="student-login-error" id="seniorLoginError" role="alert"></p>
            <button class="button button-primary button-full" type="submit">Continue as senior <span aria-hidden="true">→</span></button>
            <p class="demo-login-hint">Demo: <code>monish / monish123</code> · <code>arjun / arjun123</code></p>
          </form>
        </div>
      </div>
      <div class="auth-view" data-auth-view="signup" hidden>
        <form class="signup-card" id="studentSignupForm" novalidate>
          <div class="signup-heading">
            <div>
              <span class="login-role-label">NEW ACCOUNT</span>
              <h2>Create your student profile</h2>
            </div>
            <p>Accounts are saved only in this browser.</p>
          </div>
          <div class="signup-grid">
            <label class="field-label">Full name
              <input name="name" autocomplete="name" maxlength="60" required>
            </label>
            <label class="field-label">Username
              <input name="username" autocomplete="username" maxlength="40" required>
            </label>
            <label class="field-label">Password
              <input name="password" type="password" autocomplete="new-password" minlength="6" required>
            </label>
            <label class="field-label">College
              <input name="college" maxlength="80" required placeholder="Your college name">
            </label>
            <label class="field-label">Role
              <select name="role" required>
                <option value="junior">Junior</option>
                <option value="senior">Senior</option>
              </select>
            </label>
            <label class="field-label">Department
              <select name="department" required>
                ${DEPARTMENTS.map((department) => `<option value="${department}">${department}</option>`).join("")}
              </select>
            </label>
            <label class="field-label">Study year
              <select name="year" required>
                ${STUDY_YEARS.map((year) => `<option value="${year}">${year}</option>`).join("")}
              </select>
            </label>
          </div>
          <p class="student-login-error" id="signupError" role="alert"></p>
          <button class="button button-primary signup-submit" type="submit">Create account <span aria-hidden="true">→</span></button>
        </form>
      </div>
      <p class="student-login-note">Demo accounts and browser-created accounts are for this prototype only.</p>
    </div>
  `;
}

function renderForCurrentRoute() {
  if (isAdminRoute()) {
    studentLogin.hidden = true;
    document.body.classList.remove("student-login-mode");
    renderAdmin();
  } else {
    document.body.classList.remove("admin-mode", "junior-mode", "senior-mode");
    const account = getStudentAccount();
    if (!account) {
      renderStudentLogin();
      return;
    }
    studentLogin.hidden = true;
    document.body.classList.remove("student-login-mode");
    state.identity = { ...account.identity };
    state.filters.college = account.identity.college;
    render();
  }
}

function renderAdminLogin() {
  appView.innerHTML = `
    <div class="admin-login-wrap">
      <form class="admin-login-card" id="adminLoginForm" novalidate>
        <div class="admin-login-mark" aria-hidden="true">CS</div>
        <p class="eyebrow">CAMPUS SHELF CONTROL</p>
        <h2>Admin sign in</h2>
        <p class="admin-login-copy">Restricted administration area.</p>
        <label class="field-label">Username
          <input name="username" autocomplete="username" required>
        </label>
        <label class="field-label">Password
          <input name="password" type="password" autocomplete="current-password" required>
        </label>
        <p class="form-error" id="adminLoginError" role="alert"></p>
        <button class="button button-primary button-full" type="submit">Sign in <span aria-hidden="true">→</span></button>
      </form>
    </div>
  `;
}

function renderAdmin() {
  studentLogin.hidden = true;
  document.body.classList.remove("student-login-mode");
  document.body.classList.remove("junior-mode", "senior-mode");
  document.body.classList.add("admin-mode");
  document.getElementById("bookIntro")?.classList.add("is-closing");
  if (!isAdminAuthenticated()) {
    renderAdminLogin();
    return;
  }

  const requestCount = state.books.reduce((total, book) => total + (book.requests || []).length, 0);
  const handedOver = state.books.filter((book) => book.status === "Handed over").length;
  appView.innerHTML = `
    <div class="admin-shell">
      <div class="admin-header">
        <div><p class="eyebrow">RESTRICTED AREA</p><h1>Campus administration</h1></div>
        <button class="button button-secondary" type="button" data-action="admin-logout">Sign out</button>
      </div>
      <section class="admin-stats" aria-label="Administration stats">
        <article><strong>${state.books.length}</strong><span>Book listings</span></article>
        <article><strong>${state.wanted.length}</strong><span>Wanted posts</span></article>
        <article><strong>${requestCount}</strong><span>Book requests</span></article>
        <article><strong>${handedOver}</strong><span>Handovers</span></article>
      </section>
      <section class="admin-panel">
        <div class="admin-panel-heading"><div><h2>All listings</h2><p>Moderate every book saved in this browser.</p></div></div>
        ${state.books.length ? `
          <div class="admin-table-wrap"><table class="admin-table">
            <thead><tr><th>Book</th><th>College</th><th>Donor</th><th>Status</th><th><span class="sr-only">Actions</span></th></tr></thead>
            <tbody>${state.books.map((book) => `
              <tr>
                <td><strong>${escapeHtml(book.title)}</strong><span>${escapeHtml(book.author)}</span></td>
                <td>${escapeHtml(book.college || "Greenfield College")}</td>
                <td>${escapeHtml(book.donorName)}</td>
                <td>${statusPill(book.status)}</td>
                <td><button class="button button-danger button-small" type="button" data-action="admin-delete-book" data-book-id="${escapeHtml(book.id)}">Delete</button></td>
              </tr>`).join("")}</tbody>
          </table></div>` : `<div class="empty-state"><h3>No listings</h3><p>There are no books in local storage.</p></div>`}
      </section>
      <section class="admin-panel">
        <div class="admin-panel-heading"><div><h2>Wanted board</h2><p>Review all wanted-book posts.</p></div></div>
        ${state.wanted.length ? `
          <div class="admin-table-wrap"><table class="admin-table">
            <thead><tr><th>Wanted book</th><th>College</th><th>Requester</th><th>Status</th><th><span class="sr-only">Actions</span></th></tr></thead>
            <tbody>${state.wanted.map((post) => `
              <tr>
                <td><strong>${escapeHtml(post.title)}</strong><span>${escapeHtml(post.author || "Author not specified")}</span></td>
                <td>${escapeHtml(post.college || "Greenfield College")}</td>
                <td>${escapeHtml(post.requesterName)}</td>
                <td>${statusPill(post.status)}</td>
                <td><button class="button button-danger button-small" type="button" data-action="admin-delete-wanted" data-wanted-id="${escapeHtml(post.id)}">Delete</button></td>
              </tr>`).join("")}</tbody>
          </table></div>` : `<div class="empty-state"><h3>No wanted posts</h3><p>There are no wanted-book requests.</p></div>`}
      </section>
      <section class="admin-danger-zone">
        <div><h2>Demo data</h2><p>Restore the original sample books and wanted posts.</p></div>
        <button class="button button-danger" type="button" data-action="admin-reset-demo">Reset sample data</button>
      </section>
    </div>
  `;
}

function contactLooksValid(value) {
  const contact = String(value || "").trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) return true;
  const digits = contact.replace(/\D/g, "");
  return /^\+?[\d\s().-]+$/.test(contact) && digits.length >= 7 && digits.length <= 15;
}

function handleBookSubmit(form) {
  const data = new FormData(form);
  const mode = data.get("mode");
  const price = mode === "Low-cost" ? Number(data.get("price")) : "";
  const previousBooks = state.books;
  const error = document.getElementById("bookFormError");
  if (state.identity.role !== "senior") {
    error.textContent = "Select 3rd year or final year to sell or exchange a book.";
    return;
  }
  if (!String(data.get("title")).trim() || !String(data.get("author")).trim() || !String(data.get("subject")).trim()
      || !String(data.get("department")).trim() || !String(data.get("semester")).trim()
      || !String(data.get("college")).trim()) {
    error.textContent = "Add a title, author, subject, college, department, and study year.";
    return;
  }
  if (!String(data.get("donorName")).trim()) {
    error.textContent = "Add your name so students know who listed the book.";
    return;
  }
  if (!contactLooksValid(data.get("donorContact"))) {
    error.textContent = "Enter a valid email address or phone number.";
    return;
  }
  if (mode === "Low-cost" && (!Number.isFinite(price) || price <= 0 || price > 100000)) {
    error.textContent = "Add a price from ₹1 to ₹100,000 for a low-cost listing.";
    return;
  }

  const existing = state.books.find((book) => book.id === state.editingId);
  const book = {
    id: existing?.id || makeId(),
    title: String(data.get("title")).trim(),
    author: String(data.get("author")).trim(),
    subject: String(data.get("subject")).trim(),
    college: String(data.get("college")).trim(),
    department: String(data.get("department")),
    semester: String(data.get("semester")),
    condition: String(data.get("condition")),
    mode: String(mode),
    price,
    note: String(data.get("note") || "").trim(),
    donorName: String(data.get("donorName")).trim(),
    donorContact: String(data.get("donorContact")).trim(),
    status: existing?.status || "Available",
    requests: existing?.requests || [],
    createdAt: existing?.createdAt || new Date().toISOString(),
  };

  if (existing) state.books = state.books.map((item) => item.id === existing.id ? book : item);
  else state.books = [book, ...state.books];

  if (!saveBooks()) {
    state.books = previousBooks;
    return;
  }
  state.editingId = null;
  state.view = "listings";
  showToast(existing ? "Your listing was updated." : "Your book is now on the campus shelf.");
  render();
}

function handleWantedSubmit(form) {
  const data = new FormData(form);
  const title = String(data.get("title") || "").trim();
  const requesterName = state.identity.name.trim();
  const contact = String(data.get("contact") || "").trim();
  const previousWanted = state.wanted;
  const error = document.getElementById("wantedFormError");
  if (state.identity.role !== "junior") {
    error.textContent = "Select 1st or 2nd year to post a wanted book.";
    return;
  }
  if (!title || !requesterName || !String(data.get("department")).trim()
      || !String(data.get("semester")).trim() || !String(data.get("college")).trim()) {
    error.textContent = "Add a book title, your name, college, department, and study year.";
    return;
  }
  if (!contactLooksValid(contact)) {
    error.textContent = "Enter a valid email address or phone number so students can reach you.";
    return;
  }
  if (state.wanted.some((post) => post.status === "Open"
      && normalized(post.requesterName) === normalized(requesterName)
      && normalized(post.title) === normalized(title))) {
    error.textContent = "You already have an open request for this book.";
    return;
  }

  state.wanted = [{
    id: makeId(),
    title,
    author: String(data.get("author") || "").trim(),
    college: String(data.get("college")).trim(),
    department: String(data.get("department")),
    semester: String(data.get("semester")),
    note: String(data.get("note") || "").trim(),
    requesterName,
    contact,
    status: "Open",
    createdAt: new Date().toISOString(),
  }, ...state.wanted];
  if (!saveWanted()) {
    state.wanted = previousWanted;
    return;
  }
  showToast("Your wanted book is now on the board.");
  render();
}

function openRequestDialog(bookId) {
  const book = state.books.find((item) => item.id === bookId);
  if (!book || book.status !== "Available") {
    showToast("This book is no longer available.", true);
    return;
  }
  if (!state.identity.name.trim()) {
    showToast("Sign in with a student demo account before requesting a book.", true);
    return;
  }
  state.activeRequestBookId = bookId;
  document.getElementById("requestBookTitle").textContent = `${book.title} · ${book.author}`;
  const form = document.getElementById("requestForm");
  form.elements.bookId.value = bookId;
  form.elements.name.value = state.identity.name;
  form.elements.contact.value = "";
  form.elements.message.value = "";
  document.getElementById("requestError").textContent = "";
  requestDialog.showModal();
  form.elements.contact.focus();
}

function handleRequestSubmit(form) {
  const data = new FormData(form);
  const name = state.identity.name.trim();
  const contact = String(data.get("contact") || "").trim();
  const book = state.books.find((item) => item.id === String(data.get("bookId")));
  const error = document.getElementById("requestError");
  if (!name) { error.textContent = "Add your name so the donor knows who’s requesting."; return; }
  if (!contactLooksValid(contact)) { error.textContent = "Enter a valid email address or phone number."; return; }
  if (!book || book.status !== "Available") { error.textContent = "Sorry, this book is no longer available."; return; }
  if (normalized(book.donorName) === normalized(name)) { error.textContent = "You can’t request your own listing."; return; }
  const requests = Array.isArray(book.requests) ? book.requests : [];
  if (requests.some((request) => normalized(request.name) === normalized(name) && request.status !== "Declined")) {
    error.textContent = "You already have an active request for this book.";
    return;
  }

  const previousRequests = book.requests;
  const newRequest = {
    id: makeId(),
    name,
    contact,
    message: String(data.get("message") || "").trim(),
    status: "Pending",
    createdAt: new Date().toISOString(),
  };
  book.requests = [...requests, newRequest];
  if (!saveBooks()) {
    book.requests = previousRequests;
    return;
  }
  saveRequestNotification(newRequest.id, "Pending");
  requestDialog.close();
  state.view = "requests";
  showToast("Request sent. The senior will see it in Incoming orders.");
  render();
}

function handleAccept(bookId, requestId) {
  const book = state.books.find((item) => item.id === bookId);
  if (!isCurrentSeniorOwner(book)) {
    showToast("Only the senior who listed this book can accept its requests.", true);
    return;
  }
  if (!book || book.status !== "Available") {
    showToast("Another request has already reserved this book.", true);
    render();
    return;
  }
  const request = book.requests.find((item) => item.id === requestId && item.status === "Pending");
  if (!request) return;
  const previousStatus = book.status;
  const previousRequests = book.requests.map((item) => ({ ...item }));
  request.status = "Accepted";
  request.meetup = getMeetup();
  book.status = "Reserved";
  book.requests.filter((item) => item.id !== request.id && item.status === "Pending")
    .forEach((item) => {
      item.status = "Declined";
      saveRequestNotification(item.id, "Declined");
    });
  if (!saveBooks()) {
    book.status = previousStatus;
    book.requests = previousRequests;
    return;
  }
  saveRequestNotification(request.id, "Accepted");
  showToast("Request accepted. Both students can now see contact details.");
  render();
}

function handleAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action, bookId, requestId } = button.dataset;
  if (action === "request") openRequestDialog(bookId);
  else if (action === "new-listing") {
    state.editingId = null;
    state.view = "donate";
    render();
  } else if (action === "browse") {
    state.view = "browse";
    render();
  } else if (action === "cancel-edit") {
    state.editingId = null;
    state.view = "listings";
    render();
  } else if (action === "edit") {
    const book = state.books.find((item) => item.id === bookId);
    if (book && book.status === "Available") {
      state.editingId = book.id;
      state.view = "donate";
      renderDonateForm(book);
      renderNav();
    }
  } else if (action === "delete") {
    const book = state.books.find((item) => item.id === bookId);
    if (book && window.confirm(`Delete “${book.title}” from your listings?`)) {
      const previousBooks = state.books;
      state.books = state.books.filter((item) => item.id !== book.id);
      if (!saveBooks()) {
        state.books = previousBooks;
        return;
      }
      showToast("Listing deleted.");
      render();
    }
  } else if (action === "accept") handleAccept(bookId, requestId);
  else if (action === "decline") {
    const book = state.books.find((item) => item.id === bookId);
    if (!isCurrentSeniorOwner(book)) {
      showToast("Only the senior who listed this book can decline its requests.", true);
      return;
    }
    const request = book?.requests.find((item) => item.id === requestId && item.status === "Pending");
    if (request) {
      request.status = "Declined";
      if (!saveBooks()) {
        request.status = "Pending";
        return;
      }
      saveRequestNotification(request.id, "Declined");
      showToast("Request declined.");
      render();
    }
  } else if (action === "handover") {
    const book = state.books.find((item) => item.id === bookId);
    if (!isCurrentSeniorOwner(book)) {
      showToast("Only the senior who listed this book can mark it handed over.", true);
      return;
    }
    if (book?.status === "Reserved" && book.requests.some((item) => item.status === "Accepted")) {
      const input = document.querySelector(`[data-meetup="${CSS.escape(bookId)}"]`);
      const accepted = book.requests.find((item) => item.status === "Accepted");
      const previousStatus = book.status;
      const previousMeetup = accepted.meetup;
      const meetup = input?.value.trim();
      if (meetup) accepted.meetup = meetup;
      book.status = "Handed over";
      if (!saveBooks()) {
        book.status = previousStatus;
        accepted.meetup = previousMeetup;
        return;
      }
      let meetupPreferenceSaved = true;
      if (meetup) {
        try {
          localStorage.setItem(MEETUP_KEY, meetup);
        } catch {
          meetupPreferenceSaved = false;
        }
      }
      celebrateHandover();
      saveRequestNotification(accepted.id, "Handed over");
      showToast(meetupPreferenceSaved
        ? "Marked handed over. The book is no longer in Browse."
        : "Book handed over, but the meetup default could not be updated.", !meetupPreferenceSaved);
      render();
    }
  } else if (action === "wanted-found" || action === "wanted-delete") {
    const post = state.wanted.find((item) => item.id === button.dataset.wantedId);
    const isOwner = state.identity.role === "junior"
      && post
      && normalized(post.requesterName) === normalized(state.identity.name);
    if (!isOwner) {
      showToast("Only the student who posted this request can update it.", true);
      return;
    }
    if (action === "wanted-found") {
      if (post.status !== "Open") return;
      post.status = "Found";
      if (!saveWanted()) {
        post.status = "Open";
        return;
      }
      showToast("Marked found. Thanks for using the wanted board.");
    } else {
      const previousWanted = state.wanted;
      state.wanted = state.wanted.filter((item) => item.id !== post.id);
      if (!saveWanted()) {
        state.wanted = previousWanted;
        return;
      }
      showToast("Wanted request removed.");
    }
    render();
  }
}

function handleFilterEvent(event) {
  const target = event.target;
  if (target.id === "searchBooks") state.filters.query = target.value;
  else if (target.id === "filterCollege") {
    state.filters.college = target.value;
    const scope = document.getElementById("collegeScope");
    if (scope) {
      scope.textContent = target.value
        ? `Buy or exchange course books only within ${target.value}.`
        : "Browse books shared across all college communities.";
    }
  }
  else if (target.id === "filterDepartment") state.filters.department = target.value;
  else if (target.id === "filterYear") state.filters.year = target.value;
  else if (target.id === "filterCondition") state.filters.condition = target.value;
  else return;
  renderBookResults();
}

function handleSubmit(event) {
  const form = event.target;
  if (form.id === "juniorLoginForm" || form.id === "seniorLoginForm") {
    event.preventDefault();
    const role = form.id === "seniorLoginForm" ? "senior" : "junior";
    const data = new FormData(form);
    const username = normalized(data.get("username"));
    const password = String(data.get("password") || "");
    const account = [...STUDENT_DEMO_ACCOUNTS, ...getStudentAccounts()].find((item) => item.username === username
      && item.password === password && item.identity.role === role);
    const error = document.getElementById(`${role}LoginError`);
    if (!account) {
      error.textContent = `That username or password does not match a ${role} account.`;
      return;
    }
    sessionStorage.setItem(STUDENT_SESSION_KEY, account.username);
    state.identity = { ...account.identity };
    state.filters.college = account.identity.college;
    state.view = role === "senior" ? "incoming" : "browse";
    state.editingId = null;
    saveIdentity();
    renderForCurrentRoute();
  } else if (form.id === "studentSignupForm") {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const username = normalized(data.get("username"));
    const password = String(data.get("password") || "");
    const college = String(data.get("college") || "").trim();
    const role = String(data.get("role") || "junior");
    const department = String(data.get("department") || "Other");
    const year = String(data.get("year") || "1st Year");
    const error = document.getElementById("signupError");

    if (!name || !username || !password || !college) {
      error.textContent = "Please complete all fields.";
      return;
    }
    if (password.length < 6) {
      error.textContent = "Password must be at least 6 characters.";
      return;
    }
    if ([...STUDENT_DEMO_ACCOUNTS, ...getStudentAccounts()].some((account) => account.username === username)) {
      error.textContent = "That username is already in use.";
      return;
    }

    const account = {
      username,
      password,
      identity: { role, name, college, department, year },
    };
    const accounts = getStudentAccounts();
    accounts.push(account);
    if (!saveStudentAccounts(accounts)) {
      error.textContent = "Could not save this account in your browser.";
      return;
    }
    sessionStorage.setItem(STUDENT_SESSION_KEY, username);
    state.identity = { ...account.identity };
    state.filters.college = college;
    state.view = role === "senior" ? "incoming" : "browse";
    state.editingId = null;
    saveIdentity();
    showToast("Account created. Welcome to Campus Shelf.");
    renderForCurrentRoute();
  } else if (form.id === "adminLoginForm") {
    event.preventDefault();
    const data = new FormData(form);
    const username = String(data.get("username") || "").trim();
    const password = String(data.get("password") || "");
    const error = document.getElementById("adminLoginError");
    if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
      error.textContent = "Incorrect username or password.";
      return;
    }
    sessionStorage.setItem(ADMIN_SESSION_KEY, "authenticated");
    renderAdmin();
  } else if (form.id === "bookForm") {
    event.preventDefault();
    handleBookSubmit(form);
  } else if (form.id === "wantedForm") {
    event.preventDefault();
    handleWantedSubmit(form);
  } else if (form.id === "requestForm") {
    event.preventDefault();
    handleRequestSubmit(form);
  }
}

function handleClick(event) {
  const authTab = event.target.closest("[data-auth-mode]");
  if (authTab) {
    const mode = authTab.dataset.authMode;
    document.querySelectorAll("[data-auth-mode]").forEach((tab) => {
      const active = tab.dataset.authMode === mode;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("[data-auth-view]").forEach((view) => {
      const active = view.dataset.authView === mode;
      view.classList.toggle("active", active);
      view.hidden = !active;
    });
    return;
  }

  if (isAdminRoute()) {
    const adminAction = event.target.closest("[data-action]");
    if (adminAction) {
      const action = adminAction.dataset.action;
      if (action === "admin-logout") {
        sessionStorage.removeItem(ADMIN_SESSION_KEY);
        renderAdmin();
        return;
      }
      if (action === "admin-delete-book") {
        const book = state.books.find((item) => item.id === adminAction.dataset.bookId);
        if (book && window.confirm(`Delete “${book.title}” as an administrator?`)) {
          const previousBooks = state.books;
          state.books = state.books.filter((item) => item.id !== book.id);
          if (!saveBooks()) {
            state.books = previousBooks;
            return;
          }
          showToast("Listing deleted.");
          renderAdmin();
        }
        return;
      }
      if (action === "admin-delete-wanted") {
        const post = state.wanted.find((item) => item.id === adminAction.dataset.wantedId);
        if (post && window.confirm(`Delete the wanted post “${post.title}”?`)) {
          const previousWanted = state.wanted;
          state.wanted = state.wanted.filter((item) => item.id !== post.id);
          if (!saveWanted()) {
            state.wanted = previousWanted;
            return;
          }
          showToast("Wanted post deleted.");
          renderAdmin();
        }
        return;
      }
      if (action === "admin-reset-demo") {
        if (!window.confirm("Reset all books and wanted posts to the original sample data?")) return;
        const previousBooks = state.books;
        const previousWanted = state.wanted;
        state.books = seedBooks();
        state.wanted = seedWantedPosts();
        if (!saveBooks()) {
          state.books = previousBooks;
          state.wanted = previousWanted;
          return;
        }
        if (!saveWanted()) {
          state.books = previousBooks;
          state.wanted = previousWanted;
          saveBooks();
          return;
        }
        localStorage.setItem(PSGITECH_SEEDS_KEY, "complete");
        localStorage.setItem(MONISH_DEMO_KEY, "complete");
        showToast("Demo data restored.");
        renderAdmin();
        return;
      }
    }
  }

  if (event.target.closest("[data-action='student-logout']")) {
    sessionStorage.removeItem(STUDENT_SESSION_KEY);
    state.view = "browse";
    renderForCurrentRoute();
    return;
  }

  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    event.preventDefault();
    state.view = viewButton.dataset.view;
    state.editingId = null;
    render();
    const scrollTarget = viewButton.dataset.scrollTarget;
    if (scrollTarget) {
      requestAnimationFrame(() => {
        document.getElementById(scrollTarget)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    return;
  }
  if (event.target.closest("[data-close-dialog]")) requestDialog.close();
  handleAction(event);
}

function handleWaterRipple(event) {
  if (event.button !== 0 || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  if (!(event.target instanceof Element)) return;
  const target = event.target.closest("button:not(:disabled), a[href], [role='button']");
  if (!target || target.getAttribute("aria-disabled") === "true") return;
  const rippleHostClass = getComputedStyle(target).position === "static"
    ? "water-ripple-host"
    : "water-ripple-host-positioned";

  const bounds = target.getBoundingClientRect();
  const x = event.clientX - bounds.left;
  const y = event.clientY - bounds.top;
  const ripple = document.createElement("span");
  ripple.className = "water-ripple";
  ripple.setAttribute("aria-hidden", "true");
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  ripple.style.setProperty("--water-scale", String(Math.hypot(
    Math.max(x, bounds.width - x),
    Math.max(y, bounds.height - y),
  ) / 5));

  target.classList.add(rippleHostClass);
  target.append(ripple);
  ripple.addEventListener("animationend", () => {
    ripple.remove();
    if (!target.querySelector(".water-ripple")) target.classList.remove(rippleHostClass);
  }, { once: true });
}

function handleMeetupInput(event) {
  const input = event.target.closest("[data-meetup]");
  if (!input) return;
  localStorage.setItem(MEETUP_KEY, input.value);
  const book = state.books.find((item) => item.id === input.dataset.meetup);
  const request = book?.requests.find((item) => item.status === "Accepted");
  if (request) request.meetup = input.value;
  saveBooks();
}

function renderSeasonalEffects() {
  const effects = document.getElementById("seasonalEffects");
  if (!effects) return;

  const month = new Date().getMonth();
  const season = month === 11 || month <= 1
    ? "winter"
    : month <= 4
      ? "spring"
      : month <= 7
        ? "summer"
        : "autumn";
  document.documentElement.dataset.season = season;

  const seasonalContent = {
    winter: { particle: "❄", count: 16 },
    spring: { particle: "✿", count: 12 },
    summer: { particle: "", count: 10 },
    autumn: { particle: "🍂", count: 12 },
  }[season];
  const hero = document.querySelector(".hero");
  hero?.querySelector(".season-lights")?.remove();
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < seasonalContent.count; index += 1) {
    const particle = document.createElement("span");
    particle.className = `season-particle ${season === "summer" ? "summer-mote" : ""}`;
    particle.textContent = seasonalContent.particle;
    particle.style.setProperty("--x", `${(index * 37 + 9) % 100}%`);
    particle.style.setProperty("--y", `${12 + (index * 17) % 78}%`);
    particle.style.setProperty("--drift", `${(index % 2 === 0 ? 1 : -1) * (38 + (index % 5) * 13)}px`);
    particle.style.setProperty("--spin", `${(index % 2 === 0 ? 1 : -1) * (160 + (index % 4) * 90)}deg`);
    particle.style.setProperty("--duration", `${11 + (index % 6) * 1.7}s`);
    particle.style.setProperty("--delay", `${-(index % 12) * 1.15}s`);
    particle.style.setProperty("--size", `${12 + (index % 4) * 4}px`);
    fragment.append(particle);
  }

  if (season === "winter" && hero) {
    const lights = document.createElement("div");
    lights.className = "season-lights";
    for (let index = 0; index < 9; index += 1) {
      const light = document.createElement("span");
      light.className = "season-light";
      light.style.setProperty("--x", `${6 + index * 11}%`);
      light.style.setProperty("--light-delay", `${index * 0.17}s`);
      lights.append(light);
    }
    hero.prepend(lights);
  }

  effects.replaceChildren(fragment);
}

function init() {
  loadStorage();
  loadWanted();
  renderSeasonalEffects();
  const bookIntro = document.getElementById("bookIntro");
  const appShell = document.getElementById("appShell");
  if (bookIntro && isAdminRoute()) {
    bookIntro.classList.add("is-closing");
  } else if (bookIntro && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    appShell?.classList.add("app-hidden");
    bookIntro.classList.add("is-opening");
    window.setTimeout(() => {
      const featuredBook = bookIntro.querySelector(".intro-feature-book");
      if (appShell && featuredBook) {
        const bounds = featuredBook.getBoundingClientRect();
        appShell.style.setProperty("--book-reveal-x", `${bounds.left + bounds.width / 2}px`);
        appShell.style.setProperty("--book-reveal-y", `${bounds.top + bounds.height / 2}px`);
      }
      appShell?.classList.remove("app-hidden");
      appShell?.classList.add("app-emerging");
    }, 2000);
    window.setTimeout(() => {
      appShell?.classList.remove("app-emerging");
      bookIntro.classList.remove("is-opening");
      bookIntro.classList.add("is-closing");
    }, 3000);
  }
  window.addEventListener("scroll", scheduleScrollProgress, { passive: true });
  window.addEventListener("resize", scheduleScrollProgress, { passive: true });
  updateScrollProgress();
  document.addEventListener("pointerdown", handleWaterRipple);
  document.addEventListener("click", handleClick);
  document.addEventListener("submit", handleSubmit);
  document.addEventListener("input", handleFilterEvent);
  document.addEventListener("change", handleFilterEvent);
  document.addEventListener("input", handleMeetupInput);
  document.addEventListener("click", (event) => {
    if (event.target === requestDialog) requestDialog.close();
  });
  window.addEventListener("hashchange", () => {
    renderForCurrentRoute();
  });
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY || event.key === IDENTITY_KEY) {
      loadStorage();
      isAdminRoute() ? renderAdmin() : renderForCurrentRoute();
    }
    if (event.key === WANTED_KEY) {
      loadWanted();
      isAdminRoute() ? renderAdmin() : renderForCurrentRoute();
    }
  });
  if (isAdminRoute()) renderAdmin();
  else {
    const account = getStudentAccount();
    if (account) state.view = account.identity.role === "senior" ? "incoming" : "browse";
    renderForCurrentRoute();
  }
}

init();

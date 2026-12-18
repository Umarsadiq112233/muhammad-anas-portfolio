export const profile = {
  name: "Muhammad Anas",
  role: "AI and Computer Vision Developer",
  location: "Islamabad, Pakistan",
  email: "muhammadanas0642745@gmail.com",
  linkedin: "https://www.linkedin.com/in/muhammad-anas-0710b4362/",
  github: "https://github.com/Anas-745",
  tagline: "Building intelligent solutions with Python, Machine Learning and Computer Vision.",
};

export const nav = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export const skillGroups = [
  { title: "AI / ML", items: ["Python", "Machine Learning", "Deep Learning", "TensorFlow", "Keras", "Scikit-learn", "Data Science"] },
  { title: "Computer Vision", items: ["OpenCV", "MediaPipe", "CNN"] },
  { title: "Programming", items: ["Python", "SQL", "JavaScript", "HTML", "CSS", "C++ (beginner)", "Java (beginner)"] },
  { title: "Data & Tools", items: ["Pandas", "NumPy", "MySQL", "Git / GitHub (basics)"] },
];

export const projects = [
  {
    slug: "sign-language",
    title: "Sign Language Detection System",
    image: "/projects/sign-language.svg",
    alt: "Illustration of a glass hand with tracked landmark points",
    description:
      "Computer-vision system designed to recognize hand gestures from a camera feed and show the word with speech output. I led the AI component: ~9,000 self-collected images across 30 gesture classes, dataset preparation and CNN training. Flutter frontend and backend were built by teammates.",
    stack: ["Python", "OpenCV", "MediaPipe", "TensorFlow / Keras"],
    note: "No independent held-out test accuracy is claimed.",
    featured: true,
  },
  {
    slug: "retail-sales",
    title: "Retail Sales Data Analysis",
    image: "/projects/retail-sales.svg",
    alt: "Illustration of a bar chart showing monthly sales",
    description: "Cleaned and analysed 541,909 UCI retail transactions, handling missing values, duplicates, cancellations and invalid prices. Found £9.75M net revenue, 84.59% UK contribution and November seasonality, with 6 charts and business insights.",
    stack: ["Python", "Pandas", "Matplotlib", "Seaborn"],
  },
  {
    slug: "churn",
    title: "Customer Churn Prediction",
    image: "/projects/tutor.svg",
    alt: "Illustration of a laptop showing an analytics dashboard",
    description: "Churn model on the IBM Telco dataset (7,043 customers) comparing Logistic Regression, Decision Tree and Random Forest. Logistic Regression was chosen via cross-validation, reaching 0.783 recall and 0.841 ROC-AUC on the test set, with a Streamlit app for live churn probability.",
    stack: ["Python", "Scikit-learn", "Pandas", "Streamlit"],
  },
];

export const experience = {
  role: "Data Science Intern",
  org: "Next Gen Learners",
  when: "One-month internship",
  points: [
    "Pandas: duplicate removal, missing-value handling, cleaning and filtering.",
    "NumPy: handling invalid numerical values and data transformations.",
  ],
};

export const education = { degree: "BS Computer Science", school: "Sir Syed CASE Institute of Technology, Islamabad", cgpa: "2.37 / 4.00" };

export const certifications = [
  { name: "Data Science Internship", issuer: "NextGen Learners", date: "Nov 2026", href: "/certificates/nextgen-data-science.webp", thumb: "/certificates/nextgen-data-science.webp" },
  { name: "AWS Academy Cloud Foundations", issuer: "AWS Academy", date: "11 Jun 2026", href: "/certificates/aws-cloud-foundations.pdf", thumb: "/certificates/aws-cloud-foundations.jpg" },
  { name: "Introduction to Artificial Intelligence", issuer: "Simplilearn (SkillUp)", date: "11 Dec 2026", href: "https://simpli.app.link/kaMG1uQgX8b" },
  { name: "Cyber Threat Intelligence for Beginners", issuer: "Simplilearn (SkillUp)", date: "17 Dec 2026", href: "https://simpli.app.link/ao5Tzo8bX8b" },
];

export const services = [
  { title: "AI / ML Solutions", text: "Model training and evaluation with TensorFlow / Keras and scikit-learn." },
  { title: "Computer Vision", text: "Gesture and image recognition with OpenCV and MediaPipe." },
  { title: "Web Development", text: "Learning and utility websites with Python, MySQL, JavaScript, HTML and CSS." },
  { title: "Data Preparation", text: "Image datasets plus cleaning and preprocessing with Pandas and NumPy." },
];

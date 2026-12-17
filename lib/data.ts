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
    slug: "tutor",
    title: "Tutor Learning Website",
    image: "/projects/tutor.svg",
    alt: "Illustration of a laptop showing a learning dashboard",
    description: "Learning platform with login/signup, a student dashboard, Python, C++ and ML course areas, placement and topic quizzes, and progression after passing.",
    stack: ["Python", "MySQL", "JavaScript", "HTML / CSS"],
  },
  {
    slug: "bird-game",
    title: "Bird Game",
    image: "/projects/bird.svg",
    alt: "Illustration of a 2D game scene with a bird",
    description: "A small 2D game built with Python and Pygame, with keyboard-controlled player movement.",
    stack: ["Python", "Pygame"],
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
  { name: "Data Science", issuer: "Next Gen Learners", date: "Nov 2026" },
  { name: "AWS Academy Cloud Foundations", issuer: "AWS Academy", date: "11 Jun 2026" },
  { name: "Introduction to AI", issuer: "Simplilearn", date: "" },
];

export const services = [
  { title: "AI / ML Solutions", text: "Model training and evaluation with TensorFlow / Keras and scikit-learn." },
  { title: "Computer Vision", text: "Gesture and image recognition with OpenCV and MediaPipe." },
  { title: "Web Development", text: "Learning and utility websites with Python, MySQL, JavaScript, HTML and CSS." },
  { title: "Data Preparation", text: "Image datasets plus cleaning and preprocessing with Pandas and NumPy." },
];

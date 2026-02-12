// image imports
import reactImg from "../assets/courses/react.webp";
import nodeImg from "../assets/courses/node.webp";
import mernImg from "../assets/courses/mern.webp";
import uiuxImg from "../assets/courses/uiux.webp";
import webImg from "../assets/courses/web.webp";
import jsImg from "../assets/courses/js.webp";
import pythonImg from "../assets/courses/python.webp";
import dsaImg from "../assets/courses/dsa.webp";
import gitImg from "../assets/courses/git.webp";
import careerImg from "../assets/courses/career.webp";

const courses = [
  {
    id: "react-basics",
    title: "React Basics",
    type: "Course",
    duration: "4 Weeks",
    description: "Learn the fundamentals of React including components, props, and state.",
    details:
      "This course introduces React from scratch and helps you build real-world components.",
    link: "https://react.dev/learn",
    image: reactImg
  },
  {
    id: "node-express",
    title: "Node & Express",
    type: "Course",
    duration: "5 Weeks",
    description: "Build backend APIs using Node.js and Express.",
    details:
      "You’ll learn REST APIs, authentication, and database integration.",
    link: "https://nodejs.org/en/learn",
    image: nodeImg
  },
  {
    id: "fullstack-mern",
    title: "Full-Stack MERN",
    type: "Course",
    duration: "8 Weeks",
    description: "Become a full-stack developer using MongoDB, Express, React, and Node.",
    details:
      "Hands-on project based learning with real-world architecture.",
    link: "https://www.mongodb.com/mern-stack",
    image: mernImg
  },
  {
    id: "uiux-design",
    title: "UI/UX Design Workshop",
    type: "Workshop",
    duration: "2 Days",
    description: "Learn UI/UX fundamentals and Figma basics.",
    details:
      "A fast-paced workshop focused on usability, wireframes, and prototypes.",
    link: "https://www.figma.com/resources/learn-design/",
    image: uiuxImg
  },
  {
    id: "web-design",
    title: "Modern Web Design",
    type: "Course",
    duration: "3 Weeks",
    description: "Design beautiful, responsive websites using modern CSS.",
    details:
      "Flexbox, Grid, animations, and responsive design techniques.",
    link: "https://developer.mozilla.org/en-US/docs/Learn/CSS",
    image: webImg
  },
  {
    id: "javascript-master",
    title: "JavaScript Mastery",
    type: "Course",
    duration: "6 Weeks",
    description: "Master JavaScript from basics to advanced concepts.",
    details:
      "Closures, async/await, ES6+, and problem-solving.",
    link: "https://javascript.info/",
    image: jsImg
  },
  {
    id: "python-basics",
    title: "Python for Beginners",
    type: "Course",
    duration: "4 Weeks",
    description: "Start programming with Python.",
    details:
      "Syntax, loops, functions, and real examples.",
    link: "https://docs.python.org/3/tutorial/",
    image: pythonImg
  },
  {
    id: "data-structures",
    title: "Data Structures & Algorithms",
    type: "Course",
    duration: "6 Weeks",
    description: "Learn DSA for interviews and problem solving.",
    details:
      "Arrays, stacks, queues, trees, and graphs.",
    link: "https://www.geeksforgeeks.org/data-structures/",
    image: dsaImg
  },
  {
    id: "git-github",
    title: "Git & GitHub Workshop",
    type: "Workshop",
    duration: "1 Day",
    description: "Learn version control with Git and GitHub.",
    details:
      "Hands-on workshop covering real team workflows.",
    link: "https://docs.github.com/en/get-started",
    image: gitImg
  },
  {
    id: "career-bootcamp",
    title: "Career Prep Bootcamp",
    type: "Workshop",
    duration: "3 Days",
    description: "Prepare for tech jobs with mock interviews.",
    details:
      "Resume review, interviews, and career guidance.",
    link: "https://www.linkedin.com/learning/",
    image: careerImg
  }
];

export default courses;

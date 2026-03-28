import {
  FaPython, FaBrain, FaChartBar, FaDatabase,
  FaDocker, FaTools, FaGitAlt, FaReact, FaNodeJs, FaServer
} from 'react-icons/fa';
import { SiDjango } from 'react-icons/si';

export const projects = [
  {
    id: 1,
    title: 'NewsPulse – News Platform for Nepal 🇳🇵',
    description:
      'A centralized, intelligent platform for posting, broadcasting, and recommending news, featuring role-based dashboards, sentiment analysis, live streaming, and AI-powered personalization.',
    tech: ['React.js', 'Django', 'PostgreSQL', 'Tailwind CSS', 'TextBlob', 'YouTube API', 'JWT', 'OAuth 2.0'],
    github: 'https://www.linkedin.com/posts/surendra-giri-4823b830b_excited-to-share-my-final-year-project-activity-7331573866365894656--nvp?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAE7nR6IBYim8PhNH0tdBtMORvYR06FUfU04',
    live: null,
    image: '/images/newspulse.png',
    gradient: 'from-violet-600 to-cyan-500',
    category: 'fullstack',
  },
  {
    id: 2,
    title: 'Twitter Trend Prediction',
    description:
      'Conducted EDA, sentiment analysis, and model training (Logistic Regression, Random Forest, SVM, KNN) to predict Twitter trends with high accuracy.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    github: 'https://github.com/Surendra-G/Artificial-Intelligence-Machine-Learning-Project',
    live: null,
    image: '/images/twitter.png',
    gradient: 'from-blue-500 to-indigo-600',
    category: 'ml',
  },
  {
    id: 3,
    title: 'Car Price Prediction',
    description:
      'Solved a regression problem using Linear Regression and Random Forest. Performed feature engineering and model evaluation to predict car prices accurately.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib'],
    github: 'https://github.com/Surendra-G/Artificial-Intelligence-Machine-Learning-Project',
    live: null,
    image: '/images/car.png',
    gradient: 'from-orange-500 to-red-500',
    category: 'ml',
  },
  {
    id: 4,
    title: 'Coronary Heart Disease Prediction',
    description:
      'Developed a classification model using Logistic Regression and Decision Tree to predict the likelihood of heart disease based on patient data.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Seaborn'],
    github: 'https://github.com/Surendra-G/Artificial-Intelligence-Machine-Learning-Project',
    live: null,
    image: '/images/heart.png',
    gradient: 'from-red-500 to-pink-600',
    category: 'ml',
  },
  {
    id: 5,
    title: 'News Headline Text Classification',
    description:
      'Built RNN, LSTM, and LSTM with GloVe models to classify headlines into categories like Sports, Tech, and Education. LSTM+GloVe achieved best accuracy.',
    tech: ['Python', 'TensorFlow', 'NLTK', 'Keras'],
    github: 'https://github.com/Surendra-G/Artificial-Intelligence-Machine-Learning-Project',
    live: null,
    image: '/images/news_headline.png',
    gradient: 'from-violet-500 to-purple-700',
    category: 'dl',
  },
  {
    id: 6,
    title: 'Flower Image Classification',
    description:
      'Classified flower images using CNNs and transfer learning (VGG16). Used augmentation and fine-tuning for improved generalization and reduced training time.',
    tech: ['Python', 'TensorFlow', 'OpenCV', 'Keras', 'VGG16'],
    github: 'https://github.com/Surendra-G/Artificial-Intelligence-Machine-Learning-Project',
    live: null,
    image: null,
    gradient: 'from-green-400 to-emerald-600',
    category: 'dl',
  },
];

export const experience = [
  {
    id: 1,
    role: 'Full Stack Developer (Junior)',
    company: 'Zero Infinity Info Tech',
    period: 'January 2026 – March 2026',
    emoji: '💼',
    description:
      'Building full-stack web applications using React, Node.js, Express.js, MongoDB and Tailwind CSS. Delivered multiple client projects with a focus on performance and user experience.',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
  },
  {
    id: 2,
    role: 'Backend Developer (Academic)',
    company: 'Herald College Kathmandu',
    period: '2025 (3 months)',
    emoji: '🎓',
    description:
      'Developed backend systems for web applications using Node.js, Express.js, and MySQL. Implemented RESTful APIs, authentication, and database management.',
    tags: ['Node.js', 'Express.js', 'MySQL', 'RESTful APIs', 'JWT', 'OAuth 2.0'],
  },
];

// Each skill stores the Icon *component class* (not a JSX instance) so this
// file can remain a plain .js file without needing JSX transformation.
export const skills = [
  { name: 'Python', Icon: FaPython, color: '#3776AB' },
  { name: 'Django', Icon: SiDjango, color: '#092E20' },
  { name: 'AI & ML', Icon: FaBrain, color: '#7c3aed' },
  { name: 'Data Science', Icon: FaChartBar, color: '#8b5cf6' },
  { name: 'SQL', Icon: FaDatabase, color: '#F59E0B' },
  { name: 'Docker', Icon: FaDocker, color: '#2496ED' },
  { name: 'CI/CD', Icon: FaTools, color: '#EC4899' },
  { name: 'Git & GitHub', Icon: FaGitAlt, color: '#F05032' },
  { name: 'React.js', Icon: FaReact, color: '#61DAFB' },
  { name: 'Node.js', Icon: FaNodeJs, color: '#339933' },
  { name: 'Express.js', Icon: FaServer, color: '#68D391' },
];

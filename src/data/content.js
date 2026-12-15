import heroTeacher from '../assets/images/hero-teacher.jpg';
import aboutTeaching from '../assets/images/about-teaching.jpg';
import parent1 from '../assets/images/parent-1.jpg';
import parent2 from '../assets/images/parent-2.jpg';
import parent3 from '../assets/images/parent-3.jpg';

export const siteConfig = {
  brandName: 'LearnWithMirah',
  tagline: 'Fun Learning. Brighter Future.',
  location: 'Selangor, Malaysia',
  whatsappNumber: '60183282590',
  email: 'hello@learnwithmirah.com',
  footerTagline: 'Learn • Grow • Excel',
};

export const navLinks = [
  { label: 'About Me', href: '#about' },
  { label: 'Teaching Style', href: '#teaching' },
  { label: 'Subjects', href: '#subjects' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  greeting: "Hi, I'm Mirah!",
  titleLine1: 'Fun Learning.',
  titleLine2: 'Brighter Future.',
  description:
    "A passionate and dedicated teacher offering personalised tuition for kids. Let's make learning enjoyable, build confidence, and achieve great results together!",
  partnerNote: 'Your Kids Learning Partner!',
  image: heroTeacher,
  imageAlt: 'Mirah in graduation attire, LearnWithMirah teacher',
};

export const about = {
  label: 'About Me',
  heading: "Hello! I'm Mirah",
  bio: "I'm a dedicated educator who believes every child can thrive with the right guidance. With a warm, patient approach, I create a safe space where kids feel confident to ask questions, explore ideas, and grow at their own pace.",
  highlights: [
    'Patient & Friendly',
    'Personalised Learning',
    'Focus on Confidence',
  ],
  quote:
    'Learning should be fun, not stressful. Together, we can achieve more!',
  image: aboutTeaching,
  imageAlt: 'Mirah helping a child with their studies',
};

export const teachingHighlights = {
  label: 'Teaching Highlights',
  heading: 'Why Choose Me?',
  description:
    'Every lesson is thoughtfully designed to keep your child engaged, motivated, and progressing with confidence.',
  items: [
    {
      id: 'interactive',
      title: 'Interactive & Fun Lessons',
      description:
        'Games, stories, and hands-on activities that make every topic stick.',
      icon: 'lightbulb',
    },
    {
      id: 'personalised',
      title: 'Personalised Approach',
      description:
        'Lessons tailored to your child’s pace, strengths, and learning style.',
      icon: 'chart',
    },
    {
      id: 'confidence',
      title: 'Build Confidence',
      description:
        'Gentle encouragement that helps shy learners find their voice.',
      icon: 'heart',
    },
    {
      id: 'progress',
      title: 'Track Progress',
      description:
        'Clear updates so you always know how your child is improving.',
      icon: 'trophy',
    },
  ],
};

export const subjects = {
  label: 'Subjects',
  heading: 'What I Teach?',
  subtitle: 'Primary & Lower Secondary',
  list: [
    'Mathematics',
    'English',
    'Science',
    'Bahasa Melayu',
    'and more...',
  ],
};

export const testimonials = {
  label: 'Happy Parents',
  heading: 'What Parents Say',
  items: [
    {
      id: 1,
      name: 'Puan Aini',
      location: 'Shah Alam',
      avatar: parent1,
      rating: 5,
      quote:
        'Cikgu Mirah is so patient with my son. He used to dread maths, but now he looks forward to every lesson. Highly recommended! (Sample review)',
    },
    {
      id: 2,
      name: 'Encik Hafiz',
      location: 'Petaling Jaya',
      avatar: parent2,
      rating: 5,
      quote:
        'My daughter’s English has improved so much. Mirah makes learning fun and always keeps us updated on her progress. (Sample review)',
    },
    {
      id: 3,
      name: 'Puan Siti',
      location: 'Subang Jaya',
      avatar: parent3,
      rating: 5,
      quote:
        'Warm, professional, and truly cares about the kids. Our son’s confidence has grown week by week. Thank you, Cikgu Mirah! (Sample review)',
    },
  ],
};

export const contact = {
  heading: "Let's Get Started!",
  description:
    'Book a lesson today and give your child the best learning experience.',
  buttonLabel: 'Contact Me',
};

export const getWhatsAppUrl = (message) => {
  const text = encodeURIComponent(
    message ||
      `Hi Mirah! I'd like to book a lesson with ${siteConfig.brandName}.`
  );
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
};

const TALK_DATA = [
    {
        id: 'talk1',
        title: 'The Future of AI in Everyday Life',
        speakers: ['Dr. Anya Sharma'],
        category: ['AI', 'Future Tech'],
        duration: 60,
        description: 'Exploring the transformative impact of artificial intelligence on our daily routines and work environments.'
    },
    {
        id: 'talk2',
        title: 'Building Scalable Web Services with Node.js',
        speakers: ['Ben Carter', 'Sophia Lee'],
        category: ['Web Development', 'Node.js', 'Backend'],
        duration: 60,
        description: 'A deep dive into best practices for developing high-performance and scalable web services using Node.js.'
    },
    {
        id: 'talk3',
        title: 'Frontend Frameworks: React vs. Vue',
        speakers: ['Carlos Rodriguez'],
        category: ['Frontend', 'JavaScript'],
        duration: 60,
        description: 'A comparative analysis of the leading frontend JavaScript frameworks, helping you choose the right one for your project.'
    },
    {
        id: 'lunch',
        title: 'Lunch Break',
        speakers: [],
        category: ['Break'],
        duration: 60,
        description: 'Enjoy a delicious lunch and network with fellow attendees!',
        isBreak: true
    },
    {
        id: 'talk4',
        title: 'Cybersecurity Essentials for Developers',
        speakers: ['Dr. Emily Chen'],
        category: ['Security', 'Development'],
        duration: 60,
        description: 'Understanding common security vulnerabilities and how to build secure applications from the ground up.'
    },
    {
        id: 'talk5',
        title: 'Data Science with Python: Beyond the Basics',
        speakers: ['David Kim'],
        category: ['Data Science', 'Python', 'Machine Learning'],
        duration: 60,
        description: 'Advanced techniques and libraries for data manipulation, analysis, and visualization in Python.'
    },
    {
        id: 'talk6',
        title: 'DevOps and CI/CD Pipelines',
        speakers: ['Grace Hopper', 'Frank Green'],
        category: ['DevOps', 'CI/CD'],
        duration: 60,
        description: 'Implementing continuous integration and continuous delivery pipelines for efficient software deployment.'
    }
];

const START_TIME_HOUR = 10; // 10 AM
const START_TIME_MINUTE = 0; // 00 minutes
const TRANSITION_DURATION = 10; // 10 minutes between talks
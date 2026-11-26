
export const articles = [
  {
    id: 1,
    slug: 'getting-started-with-react',
    title: 'Getting Started with React: A Beginner’s Guide',
    excerpt:
      'Learn the fundamentals of React, understand components, JSX, props, and state, and build your first interactive application.',
    author: {
      name: 'Alex Morgan',
      role: 'Frontend Developer',
      avatar: 'https://i.pravatar.cc/150?img=12',
    },
    category: 'React',
    tags: ['React', 'JavaScript', 'Frontend'],
    coverImage:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200',
    publishedAt: '2026-11-20',
    readingTime: 8,
    featured: true,
    
    content: [
      {
        heading: 'What is React?',
        paragraphs: [
          'React is a JavaScript library used to build interactive user interfaces. It allows developers to create reusable components and manage application data efficiently.',
          'React is widely used for building modern web applications, from simple websites to complex platforms.',
        ],
      },
      {
        heading: 'Understanding Components',
        paragraphs: [
          'Components are the building blocks of a React application. Each component represents a reusable part of the user interface.',
          'For example, a website can contain separate Header, Footer, Navbar, and ArticleCard components.',
        ],
      },
      {
        heading: 'Your First Steps',
        paragraphs: [
          'Start by learning JSX, functional components, props, and state. Once you understand these concepts, you can begin building interactive applications.',
        ],
      },
      {
        heading: 'Creating Your First Component',
        blocks: [
          {
            type: 'paragraph',
            text: 'A functional component is a JavaScript function that returns JSX. Here is a simple example:',
          },
          {
            type: 'code',
            language: 'jsx',
            code: `function Welcome() {
      return (
        <h1>Hello, React!</h1>
      );
    }

    export default Welcome;`,
          },
          {
            type: 'paragraph',
            text: 'You can reuse this component anywhere in your React application by importing it.',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Create a JavaScript function.',
              'Return JSX from the function.',
              'Export the component.',
              'Import and reuse it in another component.',
            ],
          },
        ],
      },
    ],

  },

  {
    id: 2,
    slug: 'javascript-es6-features',
    title: '10 JavaScript ES6 Features Every Developer Should Know',
    excerpt:
      'Explore modern JavaScript features including arrow functions, destructuring, template literals, promises, and more.',
    author: {
      name: 'Sarah Wilson',
      role: 'JavaScript Developer',
      avatar: 'https://i.pravatar.cc/150?img=47',
    },
    category: 'JavaScript',
    tags: ['JavaScript', 'ES6', 'Programming'],
    coverImage:
      'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=1200',
    publishedAt: '2026-11-18',
    readingTime: 10,
    featured: true,
    content: [
      {
        heading: 'Introduction to ES6',
        paragraphs: [
          'ECMAScript 2015, commonly known as ES6, introduced several improvements to JavaScript.',
          'These features make code easier to write, read, and maintain.',
        ],
      },
      {
        heading: 'Arrow Functions',
        paragraphs: [
          'Arrow functions provide a shorter syntax for writing functions. They also handle the this keyword differently from traditional functions.',
        ],
      },
      {
        heading: 'Destructuring and Template Literals',
        paragraphs: [
          'Destructuring makes it easier to extract values from arrays and objects. Template literals allow developers to create strings using embedded expressions.',
        ],
      },
    ],
  },

  {
    id: 3,
    slug: 'understanding-rest-apis',
    title: 'Understanding REST APIs: A Practical Introduction',
    excerpt:
      'Discover how REST APIs work, explore HTTP methods, and learn how frontend applications communicate with servers.',
    author: {
      name: 'David Chen',
      role: 'Full Stack Developer',
      avatar: 'https://i.pravatar.cc/150?img=11',
    },
    category: 'Web Development',
    tags: ['REST API', 'HTTP', 'Web Development'],
    coverImage:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200',
    publishedAt: '2026-11-15',
    readingTime: 7,
    featured: true,
    content: [
      {
        heading: 'What is a REST API?',
        paragraphs: [
          'A REST API allows different software applications to communicate over HTTP using a consistent set of principles.',
          'Frontend applications commonly use APIs to retrieve, create, update, and delete information.',
        ],
      },
      {
        heading: 'Common HTTP Methods',
        paragraphs: [
          'GET retrieves data, POST creates resources, PUT or PATCH updates resources, and DELETE removes resources.',
        ],
      },
      {
        heading: 'Using APIs in React',
        paragraphs: [
          'React applications can communicate with APIs using the native fetch function or libraries such as Axios.',
        ],
      },
    ],
  },

  {
    id: 4,
    slug: 'css-flexbox-complete-guide',
    title: 'CSS Flexbox: The Complete Layout Guide',
    excerpt:
      'Master CSS Flexbox and learn how to create flexible, responsive layouts without complicated positioning.',
    author: {
      name: 'Emily Johnson',
      role: 'UI Developer',
      avatar: 'https://i.pravatar.cc/150?img=44',
    },
    category: 'CSS',
    tags: ['CSS', 'Flexbox', 'Responsive Design'],
    coverImage:
      'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=1200',
    publishedAt: '2026-11-12',
    readingTime: 6,
    featured: true,
    content: [
      {
        heading: 'Introduction to Flexbox',
        paragraphs: [
          'CSS Flexbox is a layout system designed to arrange elements along a row or column.',
          'It makes alignment, spacing, and responsive layouts easier to manage.',
        ],
      },
      {
        heading: 'Flex Container Properties',
        paragraphs: [
          'Properties such as display, flex-direction, justify-content, align-items, and flex-wrap control how child elements are arranged.',
        ],
      },
      {
        heading: 'Building Responsive Layouts',
        paragraphs: [
          'Combining Flexbox with media queries helps create layouts that adapt to different screen sizes.',
        ],
      },
    ],
  },

  {
    id: 5,
    slug: 'git-and-github-for-beginners',
    title: 'Git and GitHub for Beginners: A Practical Guide',
    excerpt:
      'Understand version control, learn essential Git commands, and discover how to manage projects using GitHub.',
    author: {
      name: 'Michael Brown',
      role: 'Software Engineer',
      avatar: 'https://i.pravatar.cc/150?img=13',
    },
    category: 'Developer Tools',
    tags: ['Git', 'GitHub', 'Developer Tools'],
    coverImage:
      'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=1200',
    publishedAt: '2026-11-10',
    readingTime: 9,
    featured: false,
    content: [
      {
        heading: 'What is Version Control?',
        paragraphs: [
          'Version control helps developers track changes to source code and collaborate with other developers.',
        ],
      },
      {
        heading: 'Essential Git Commands',
        paragraphs: [
          'Commands such as git init, git add, git commit, git status, git push, and git pull are important parts of everyday development.',
        ],
      },
      {
        heading: 'Working with GitHub',
        paragraphs: [
          'GitHub provides an online platform for hosting Git repositories, reviewing code, and collaborating on software projects.',
        ],
      },
    ],
  },

  {
    id: 6,
    slug: 'responsive-web-design-principles',
    title: 'Responsive Web Design: Principles and Best Practices',
    excerpt:
      'Learn how to design websites that look and work beautifully on desktops, tablets, and mobile devices.',
    author: {
      name: 'Olivia Smith',
      role: 'Frontend Engineer',
      avatar: 'https://i.pravatar.cc/150?img=45',
    },
    category: 'Web Development',
    tags: ['Responsive Design', 'CSS', 'Frontend'],
    coverImage:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200',
    publishedAt: '2026-11-08',
    readingTime: 8,
    featured: false,
    content: [
      {
        heading: 'What is Responsive Design?',
        paragraphs: [
          'Responsive web design ensures that websites adapt to different screen sizes and devices.',
        ],
      },
      {
        heading: 'Mobile-First Approach',
        paragraphs: [
          'A mobile-first approach starts with smaller screens and progressively enhances the layout for larger devices.',
        ],
      },
      {
        heading: 'Responsive Design Techniques',
        paragraphs: [
          'Flexible layouts, CSS media queries, responsive images, and relative units help create adaptable websites.',
        ],
      },
    ],
  },
];

// Get all unique article categories
export const articleCategories = [
  ...new Set(articles.map((article) => article.category)),
];

// Get all unique article tags
export const articleTags = [
  ...new Set(articles.flatMap((article) => article.tags)),
];

// Get an article using its slug
export function getArticleBySlug(slug) {
  return articles.find((article) => article.slug === slug);
}

// Get featured articles
export function getFeaturedArticles() {
  return articles.filter((article) => article.featured).slice(0, 4);
}

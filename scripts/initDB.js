// Database initialization script
const mongoose = require("mongoose");
const User = require("../models/User");
const Course = require("../models/Course");
const Quiz = require("../models/Quiz");
const connectDB = require("../config/db");

async function initializeDB() {
  try {
    await connectDB();
    
    // Create admin user
    const adminExists = await User.findOne({ email: "admin@skillovia.com" });
    if (!adminExists) {
      const admin = new User({
        username: "admin",
        email: "admin@skillovia.com",
        password: "admin123",
        role: "admin"
      });
      await admin.save();
      console.log("✅ Admin user created (email: admin@skillovia.com, password: admin123)");
    } else {
      console.log("ℹ️ Admin user already exists");
    }

    // Create courses
    const courses = [
      {
        title: "Artificial Intelligence",
        description: "Master AI and machine learning from fundamentals to advanced concepts. Learn neural networks, deep learning, NLP, and computer vision. Build real-world AI projects and understand the future of technology.",
        category: "AI",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
        roadmap: [
          { title: "Introduction to AI", description: "Understanding what AI is, its history, applications, and impact on modern technology. Learn about different types of AI and their use cases.", order: 1 },
          { title: "Python Basics for AI", description: "Learn Python programming fundamentals essential for AI development. Cover variables, data structures, functions, and libraries like NumPy and Pandas.", order: 2 },
          { title: "Mathematics for AI", description: "Essential math concepts: linear algebra, calculus, statistics, and probability. These are the foundation of machine learning algorithms.", order: 3 },
          { title: "Machine Learning Fundamentals", description: "Introduction to ML algorithms: supervised learning, unsupervised learning, regression, classification, and clustering techniques.", order: 4 },
          { title: "Neural Networks & Deep Learning", description: "Deep dive into neural networks, backpropagation, activation functions, and deep learning frameworks like TensorFlow and PyTorch.", order: 5 },
          { title: "Natural Language Processing", description: "Working with text data, NLP techniques, sentiment analysis, language models, and building chatbots.", order: 6 },
          { title: "Computer Vision", description: "Image processing, object detection, facial recognition, and working with visual data using convolutional neural networks.", order: 7 },
          { title: "AI Projects & Deployment", description: "Build real-world AI projects, deploy models, and learn about MLOps practices for production AI systems.", order: 8 }
        ]
      },
      {
        title: "Web Development",
        description: "Build modern, responsive web applications with HTML, CSS, JavaScript, and popular frameworks. Learn frontend and backend development to become a full-stack developer.",
        category: "Web Development",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80",
        roadmap: [
          { title: "HTML Fundamentals", description: "Learn HTML5 structure, semantics, forms, tables, and best practices for creating accessible web pages.", order: 1 },
          { title: "CSS Styling & Layout", description: "Master CSS3, Flexbox, Grid, animations, responsive design, and modern CSS frameworks for beautiful web designs.", order: 2 },
          { title: "JavaScript Basics", description: "Programming fundamentals with JavaScript: variables, functions, arrays, objects, DOM manipulation, and ES6+ features.", order: 3 },
          { title: "Advanced JavaScript", description: "Async programming, promises, async/await, closures, modules, and modern JavaScript patterns.", order: 4 },
          { title: "React Framework", description: "Build modern UIs with React: components, hooks, state management, routing, and building single-page applications.", order: 5 },
          { title: "Node.js Backend", description: "Server-side development with Node.js, Express.js, RESTful APIs, authentication, and database integration.", order: 6 },
          { title: "Database Integration", description: "Working with MongoDB, SQL databases, ORMs, and managing data in web applications.", order: 7 },
          { title: "Full Stack Projects", description: "Build complete web applications, deploy to cloud platforms, and learn DevOps practices for web development.", order: 8 }
        ]
      },
      {
        title: "Cloud Computing",
        description: "Learn cloud platforms like AWS, Azure, and GCP for building scalable applications. Master cloud services, DevOps, containers, and infrastructure as code.",
        category: "Cloud Computing",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
        roadmap: [
          { title: "Cloud Fundamentals", description: "Understanding cloud computing concepts, service models (IaaS, PaaS, SaaS), deployment models, and cloud architecture patterns.", order: 1 },
          { title: "AWS Basics", description: "Getting started with Amazon Web Services: EC2, S3, RDS, Lambda, and core AWS services for building scalable applications.", order: 2 },
          { title: "Azure Fundamentals", description: "Microsoft Azure platform overview: virtual machines, storage, databases, and Azure services for enterprise solutions.", order: 3 },
          { title: "Cloud Storage & Databases", description: "Managing data in the cloud: object storage, managed databases, data lakes, and backup strategies.", order: 4 },
          { title: "Containerization", description: "Docker and Kubernetes basics: containerizing applications, orchestration, and managing containerized workloads.", order: 5 },
          { title: "DevOps in Cloud", description: "CI/CD pipelines, infrastructure as code, monitoring, logging, and automation in cloud environments.", order: 6 },
          { title: "Cloud Security", description: "Securing cloud infrastructure: IAM, encryption, network security, compliance, and best practices for cloud security.", order: 7 },
          { title: "Cloud Architecture & Best Practices", description: "Designing scalable, cost-effective cloud architectures, optimization strategies, and real-world cloud projects.", order: 8 }
        ]
      }
    ];

    for (const courseData of courses) {
      const existingCourse = await Course.findOne({ title: courseData.title });
      if (!existingCourse) {
        const course = new Course(courseData);
        await course.save();
        console.log(`✅ Course created: ${courseData.title}`);
        
        // Create quiz for each course
        const quizData = getQuizData(courseData.category, course._id);
        const existingQuiz = await Quiz.findOne({ courseId: course._id });
        if (!existingQuiz) {
          const quiz = new Quiz(quizData);
          await quiz.save();
          console.log(`✅ Quiz created for: ${courseData.title}`);
        } else {
          // Update existing quiz
          await Quiz.findOneAndUpdate({ courseId: course._id }, quizData, { upsert: true });
          console.log(`✅ Quiz updated for: ${courseData.title}`);
        }
      } else {
        // Update existing course with new data
        await Course.findOneAndUpdate(
          { title: courseData.title },
          { 
            description: courseData.description,
            category: courseData.category,
            image: courseData.image,
            roadmap: courseData.roadmap
          },
          { new: true }
        );
        console.log(`✅ Course updated: ${courseData.title}`);
        
        // Update or create quiz
        const quizData = getQuizData(courseData.category, existingCourse._id);
        await Quiz.findOneAndUpdate(
          { courseId: existingCourse._id },
          quizData,
          { upsert: true, new: true }
        );
        console.log(`✅ Quiz updated for: ${courseData.title}`);
      }
    }

    console.log("✅ Database initialization complete!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error initializing database:", error);
    process.exit(1);
  }
}

function getQuizData(category, courseId) {
  const quizzes = {
    "AI": {
      courseId: courseId,
      title: "AI Fundamentals Quiz",
      questions: [
        {
          question: "What is Artificial Intelligence?",
          options: [
            "A type of computer",
            "The simulation of human intelligence by machines",
            "A programming language",
            "A database system"
          ],
          correctAnswer: 1,
          explanation: "AI is the simulation of human intelligence by machines, especially computer systems."
        },
        {
          question: "What is Machine Learning?",
          options: [
            "A subset of AI that enables machines to learn from data",
            "A type of database",
            "A programming language",
            "An operating system"
          ],
          correctAnswer: 0,
          explanation: "Machine Learning is a subset of AI that enables machines to learn from data without being explicitly programmed."
        },
        {
          question: "What is a Neural Network?",
          options: [
            "A type of database",
            "A computing system inspired by biological neural networks",
            "A programming framework",
            "A cloud service"
          ],
          correctAnswer: 1,
          explanation: "Neural networks are computing systems inspired by biological neural networks that constitute animal brains."
        },
        {
          question: "Which Python library is commonly used for machine learning?",
          options: [
            "Django",
            "Flask",
            "Scikit-learn",
            "React"
          ],
          correctAnswer: 2,
          explanation: "Scikit-learn is a popular Python library for machine learning algorithms and data analysis."
        },
        {
          question: "What is Deep Learning?",
          options: [
            "A type of database",
            "A subset of machine learning using neural networks with multiple layers",
            "A programming language",
            "A web framework"
          ],
          correctAnswer: 1,
          explanation: "Deep Learning is a subset of machine learning that uses neural networks with multiple layers to learn and make decisions."
        },
        {
          question: "What is Natural Language Processing (NLP)?",
          options: [
            "A database technology",
            "A field of AI focused on enabling computers to understand human language",
            "A programming paradigm",
            "A cloud service"
          ],
          correctAnswer: 1,
          explanation: "NLP is a field of AI that focuses on enabling computers to understand, interpret, and generate human language."
        },
        {
          question: "What is supervised learning?",
          options: [
            "Learning without any data",
            "Learning from labeled training data",
            "Learning only from images",
            "Learning without algorithms"
          ],
          correctAnswer: 1,
          explanation: "Supervised learning is a type of machine learning where the algorithm learns from labeled training data to make predictions."
        },
        {
          question: "What is TensorFlow?",
          options: [
            "A database system",
            "An open-source machine learning framework by Google",
            "A web browser",
            "A cloud platform"
          ],
          correctAnswer: 1,
          explanation: "TensorFlow is an open-source machine learning framework developed by Google for building and training neural networks."
        }
      ]
    },
    "Web Development": {
      courseId: courseId,
      title: "Web Development Basics Quiz",
      questions: [
        {
          question: "What does HTML stand for?",
          options: [
            "Hypertext Markup Language",
            "High-level Text Markup Language",
            "Hyperlink and Text Markup Language",
            "Home Tool Markup Language"
          ],
          correctAnswer: 0,
          explanation: "HTML stands for Hypertext Markup Language, the standard markup language for web pages."
        },
        {
          question: "What does CSS stand for?",
          options: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style Sheets",
            "Colorful Style Sheets"
          ],
          correctAnswer: 1,
          explanation: "CSS stands for Cascading Style Sheets, used for styling HTML elements."
        },
        {
          question: "What is JavaScript used for?",
          options: [
            "Styling web pages",
            "Adding interactivity and dynamic behavior to web pages",
            "Creating databases",
            "Designing layouts"
          ],
          correctAnswer: 1,
          explanation: "JavaScript is used to add interactivity, dynamic behavior, and functionality to web pages."
        },
        {
          question: "What is React?",
          options: [
            "A database",
            "A JavaScript library for building user interfaces",
            "A programming language",
            "A cloud service"
          ],
          correctAnswer: 1,
          explanation: "React is a JavaScript library developed by Facebook for building user interfaces, especially single-page applications."
        },
        {
          question: "What is Node.js?",
          options: [
            "A database system",
            "A JavaScript runtime built on Chrome's V8 engine for server-side development",
            "A CSS framework",
            "A browser extension"
          ],
          correctAnswer: 1,
          explanation: "Node.js is a JavaScript runtime that allows you to run JavaScript on the server side, built on Chrome's V8 engine."
        },
        {
          question: "What is the purpose of RESTful API?",
          options: [
            "To style web pages",
            "To create communication standards between web services",
            "To store data",
            "To design layouts"
          ],
          correctAnswer: 1,
          explanation: "RESTful API (Representational State Transfer) is an architectural style for designing networked applications and creating communication standards."
        },
        {
          question: "What is MongoDB?",
          options: [
            "A CSS framework",
            "A NoSQL document database",
            "A JavaScript library",
            "A cloud platform"
          ],
          correctAnswer: 1,
          explanation: "MongoDB is a NoSQL document database that stores data in flexible, JSON-like documents."
        },
        {
          question: "What is Express.js?",
          options: [
            "A database",
            "A minimal and flexible Node.js web application framework",
            "A programming language",
            "A browser"
          ],
          correctAnswer: 1,
          explanation: "Express.js is a fast, unopinionated, minimalist web framework for Node.js used to build web applications and APIs."
        }
      ]
    },
    "Cloud Computing": {
      courseId: courseId,
      title: "Cloud Computing Fundamentals Quiz",
      questions: [
        {
          question: "What is Cloud Computing?",
          options: [
            "A type of computer hardware",
            "Delivery of computing services over the internet",
            "A programming language",
            "A database system"
          ],
          correctAnswer: 1,
          explanation: "Cloud computing is the delivery of computing services including servers, storage, databases, networking, software, and analytics over the internet."
        },
        {
          question: "What does AWS stand for?",
          options: [
            "Amazon Web Services",
            "Advanced Web Systems",
            "Automated Web Solutions",
            "Application Web Services"
          ],
          correctAnswer: 0,
          explanation: "AWS stands for Amazon Web Services, Amazon's cloud computing platform."
        },
        {
          question: "What is a main advantage of cloud computing?",
          options: [
            "Higher cost",
            "Scalability and flexibility",
            "Limited storage",
            "Slow performance"
          ],
          correctAnswer: 1,
          explanation: "Scalability and flexibility are major advantages of cloud computing, allowing businesses to scale resources up or down as needed."
        },
        {
          question: "What is IaaS?",
          options: [
            "Infrastructure as a Service",
            "Internet as a Service",
            "Integration as a Service",
            "Information as a Service"
          ],
          correctAnswer: 0,
          explanation: "IaaS (Infrastructure as a Service) provides virtualized computing resources over the internet."
        },
        {
          question: "What is Docker?",
          options: [
            "A database",
            "A platform for developing, shipping, and running applications in containers",
            "A programming language",
            "A cloud provider"
          ],
          correctAnswer: 1,
          explanation: "Docker is a platform that uses containerization to package applications and their dependencies into containers for easy deployment."
        },
        {
          question: "What is Kubernetes?",
          options: [
            "A database system",
            "An open-source container orchestration platform",
            "A programming language",
            "A web framework"
          ],
          correctAnswer: 1,
          explanation: "Kubernetes is an open-source container orchestration platform for automating deployment, scaling, and management of containerized applications."
        },
        {
          question: "What is CI/CD?",
          options: [
            "A database technology",
            "Continuous Integration and Continuous Deployment - automated software development practices",
            "A programming paradigm",
            "A cloud storage service"
          ],
          correctAnswer: 1,
          explanation: "CI/CD stands for Continuous Integration and Continuous Deployment, practices that automate the software development and deployment process."
        },
        {
          question: "What is the benefit of using cloud storage?",
          options: [
            "Limited accessibility",
            "Scalable storage, accessibility from anywhere, and automatic backups",
            "Higher costs",
            "Slower performance"
          ],
          correctAnswer: 1,
          explanation: "Cloud storage provides scalable storage, accessibility from anywhere with an internet connection, automatic backups, and cost-effectiveness."
        }
      ]
    }
  };

  return quizzes[category] || quizzes["AI"];
}

initializeDB();


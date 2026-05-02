require('dotenv').config();
const mongoose = require('mongoose');

async function addQuizzes() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const db = mongoose.connection.db;

    // Get course IDs
    const python = await db.collection('courses').findOne({ title: 'Python Programming' });
    const sql = await db.collection('courses').findOne({ title: 'SQL and Databases' });
    const wordpress = await db.collection('courses').findOne({ title: 'WordPress Development' });

    const quizzes = [
        {
            courseId: python._id,
            title: "Python Programming Quiz",
            questions: [
                {
                    question: "What is the correct way to create a variable in Python?",
                    options: ["var x = 5", "x = 5", "int x = 5", "declare x = 5"],
                    correctAnswer: 1,
                    explanation: "In Python, variables are created by simply assigning a value using = without any type declaration."
                },
                {
                    question: "Which of the following is used to define a function in Python?",
                    options: ["function", "def", "func", "define"],
                    correctAnswer: 1,
                    explanation: "The 'def' keyword is used to define a function in Python."
                },
                {
                    question: "What is the output of print(type(5.0))?",
                    options: ["<class 'int'>", "<class 'float'>", "<class 'double'>", "<class 'number'>"],
                    correctAnswer: 1,
                    explanation: "5.0 is a floating point number, so type() returns <class 'float'>."
                },
                {
                    question: "Which data structure uses key-value pairs in Python?",
                    options: ["List", "Tuple", "Dictionary", "Set"],
                    correctAnswer: 2,
                    explanation: "Dictionaries in Python store data in key-value pairs using curly braces {}."
                },
                {
                    question: "What does OOP stand for?",
                    options: ["Object Oriented Programming", "Order Of Processing", "Output Oriented Programming", "Object Only Programming"],
                    correctAnswer: 0,
                    explanation: "OOP stands for Object Oriented Programming — a programming paradigm based on objects and classes."
                },
                {
                    question: "Which keyword is used to handle exceptions in Python?",
                    options: ["catch", "except", "error", "handle"],
                    correctAnswer: 1,
                    explanation: "Python uses 'except' (not 'catch' like Java/JavaScript) to handle exceptions in try/except blocks."
                },
                {
                    question: "What is the correct way to import a module in Python?",
                    options: ["include math", "import math", "require math", "using math"],
                    correctAnswer: 1,
                    explanation: "The 'import' keyword is used to import modules in Python. Example: import math"
                },
                {
                    question: "Which loop is used when the number of iterations is unknown?",
                    options: ["for loop", "while loop", "do-while loop", "foreach loop"],
                    correctAnswer: 1,
                    explanation: "A while loop runs as long as a condition is true, making it ideal when the number of iterations is unknown."
                }
            ]
        },
        {
            courseId: sql._id,
            title: "SQL and Databases Quiz",
            questions: [
                {
                    question: "What does SQL stand for?",
                    options: ["Structured Query Language", "Simple Query Language", "Standard Query Logic", "Sequential Query Language"],
                    correctAnswer: 0,
                    explanation: "SQL stands for Structured Query Language — used to manage and query relational databases."
                },
                {
                    question: "Which SQL command is used to retrieve data from a database?",
                    options: ["GET", "FETCH", "SELECT", "RETRIEVE"],
                    correctAnswer: 2,
                    explanation: "The SELECT statement is used to retrieve data from one or more tables in a database."
                },
                {
                    question: "Which clause is used to filter records in SQL?",
                    options: ["HAVING", "WHERE", "FILTER", "LIMIT"],
                    correctAnswer: 1,
                    explanation: "The WHERE clause is used to filter records based on specific conditions."
                },
                {
                    question: "What type of JOIN returns all rows from both tables?",
                    options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN"],
                    correctAnswer: 3,
                    explanation: "FULL OUTER JOIN returns all rows from both tables, with NULL where there is no match."
                },
                {
                    question: "Which SQL function counts the number of rows?",
                    options: ["SUM()", "TOTAL()", "COUNT()", "NUM()"],
                    correctAnswer: 2,
                    explanation: "COUNT() is an aggregate function that returns the number of rows matching a condition."
                },
                {
                    question: "What is a PRIMARY KEY in SQL?",
                    options: ["A key that can have duplicate values", "A unique identifier for each record", "A foreign key reference", "An encrypted password field"],
                    correctAnswer: 1,
                    explanation: "A PRIMARY KEY uniquely identifies each record in a table and cannot contain NULL or duplicate values."
                },
                {
                    question: "Which command is used to add a new record to a table?",
                    options: ["ADD", "INSERT INTO", "UPDATE", "CREATE"],
                    correctAnswer: 1,
                    explanation: "INSERT INTO is used to add new records to a table. Example: INSERT INTO users (name) VALUES ('John')"
                },
                {
                    question: "What does normalization in databases mean?",
                    options: ["Making all data uppercase", "Organizing data to reduce redundancy", "Encrypting sensitive data", "Backing up the database"],
                    correctAnswer: 1,
                    explanation: "Normalization is the process of organizing a database to reduce data redundancy and improve data integrity."
                }
            ]
        },
        {
            courseId: wordpress._id,
            title: "WordPress Development Quiz",
            questions: [
                {
                    question: "What programming language is WordPress built on?",
                    options: ["Python", "JavaScript", "PHP", "Ruby"],
                    correctAnswer: 2,
                    explanation: "WordPress is built on PHP, a server-side scripting language, and uses MySQL for the database."
                },
                {
                    question: "What is a WordPress theme?",
                    options: ["A plugin that adds functionality", "A template that controls the appearance of a website", "A database backup", "A security feature"],
                    correctAnswer: 1,
                    explanation: "A WordPress theme controls the visual appearance and layout of a website without affecting its content."
                },
                {
                    question: "What is a WordPress plugin?",
                    options: ["A theme variation", "Software that extends WordPress functionality", "A type of post", "A database table"],
                    correctAnswer: 1,
                    explanation: "WordPress plugins are pieces of software that add specific features or functionality to a WordPress website."
                },
                {
                    question: "What is the difference between Posts and Pages in WordPress?",
                    options: ["There is no difference", "Posts are time-based content, Pages are static content", "Pages are for admins only", "Posts cannot have images"],
                    correctAnswer: 1,
                    explanation: "Posts are time-stamped blog entries shown in reverse chronological order. Pages are static content like About or Contact."
                },
                {
                    question: "Which file is the main template file in a WordPress theme?",
                    options: ["style.css", "functions.php", "index.php", "header.php"],
                    correctAnswer: 2,
                    explanation: "index.php is the main template file that WordPress uses as a fallback when no other template file exists."
                },
                {
                    question: "What is WooCommerce?",
                    options: ["A WordPress theme", "An eCommerce plugin for WordPress", "A hosting service", "A page builder"],
                    correctAnswer: 1,
                    explanation: "WooCommerce is a free eCommerce plugin for WordPress that allows you to sell products and services online."
                },
                {
                    question: "What does the functions.php file do in WordPress?",
                    options: ["Styles the theme", "Adds features and functionality to a theme", "Stores database credentials", "Handles user login"],
                    correctAnswer: 1,
                    explanation: "functions.php acts like a plugin for your theme — it adds features, registers menus, enqueues scripts and more."
                },
                {
                    question: "What is a child theme in WordPress?",
                    options: ["A smaller version of a theme", "A theme that inherits from a parent theme without modifying it", "A mobile-only theme", "A theme for subpages"],
                    correctAnswer: 1,
                    explanation: "A child theme inherits all functionality of a parent theme, allowing you to customize safely without losing changes on updates."
                }
            ]
        }
    ];

    for (const quiz of quizzes) {
        // Check if quiz already exists
        const existing = await db.collection('quizzes').findOne({ courseId: quiz.courseId });
        if (existing) {
            console.log(`⏭ Quiz already exists for: ${quiz.title}`);
            continue;
        }
        await db.collection('quizzes').insertOne(quiz);
        console.log(`✅ Added: ${quiz.title}`);
    }

    console.log('✅ All quizzes added!');
    process.exit(0);
}

addQuizzes().catch(console.error);
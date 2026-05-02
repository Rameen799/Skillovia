require('dotenv').config();
const mongoose = require('mongoose');

async function updateRoadmaps() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const db = mongoose.connection.db;

    const pythonRoadmap = [
        {
            title: "Core Syntax & Mental Model",
            description: "Start by understanding how Python thinks: Variables, data types (int, float, str, bool), input/output, basic operators and type casting. Focus on writing small scripts instead of memorizing syntax.",
            order: 1,
            completed: false
        },
        {
            title: "Control Flow",
            description: "This is where logic comes in: if, elif, else, for and while loops, break, continue, pass. Practice by solving small logic problems like a number guessing game.",
            order: 2,
            completed: false
        },
        {
            title: "Data Structures",
            description: "Python's strength is here: Lists, tuples, sets, dictionaries, indexing, slicing and list comprehensions. These are heavily used in real projects — master them early.",
            order: 3,
            completed: false
        },
        {
            title: "Functions & Modularity",
            description: "Learn to structure code: Defining functions, parameters and return values, lambda functions, scope (local vs global). Start organizing your code into reusable blocks.",
            order: 4,
            completed: false
        },
        {
            title: "File Handling & Error Handling",
            description: "Move beyond basic scripts: Reading and writing files, working with CSV and JSON, exceptions (try, except, finally). This is where programs become practical.",
            order: 5,
            completed: false
        },
        {
            title: "Object-Oriented Programming (OOP)",
            description: "Understand how large systems are built: Classes and objects, inheritance, encapsulation, polymorphism, __init__ and methods. Not every project needs OOP, but you need to understand it.",
            order: 6,
            completed: false
        },
        {
            title: "Libraries & Ecosystem",
            description: "Leverage Python's real power: Standard library (math, datetime, os), install packages using pip. Explore key libraries: Data (NumPy, Pandas), Web (Flask, Django), Automation (Selenium).",
            order: 7,
            completed: false
        },
        {
            title: "Projects & Specialization",
            description: "Pick a path: Web development (build APIs or websites), Data analysis (analyze datasets, dashboards), Automation (scripts for repetitive tasks), AI/ML (start with Scikit-learn). Start small, then increase complexity.",
            order: 8,
            completed: false
        }
    ];

    const sqlRoadmap = [
        {
            title: "Database Fundamentals",
            description: "Understand how data is structured: What is a database, DBMS vs RDBMS, tables, rows, columns, primary keys, foreign keys and relationships (1-1, 1-many, many-many).",
            order: 1,
            completed: false
        },
        {
            title: "Basic SQL Queries",
            description: "Retrieve data from a database: SELECT, FROM, WHERE, ORDER BY, LIMIT, Aliases (AS) and basic operators (=, >, <, LIKE).",
            order: 2,
            completed: false
        },
        {
            title: "Filtering & Logical Operations",
            description: "Extract precise datasets: AND, OR, NOT, IN, BETWEEN, LIKE, IS NULL, IS NOT NULL. Master these to get exactly the data you need.",
            order: 3,
            completed: false
        },
        {
            title: "Joins (Critical Skill)",
            description: "Combine data from multiple tables: INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL JOIN and Self joins. This is the most important real-world SQL skill.",
            order: 4,
            completed: false
        },
        {
            title: "Aggregation & Grouping",
            description: "Analyze and summarize data: COUNT(), SUM(), AVG(), MIN(), MAX(), GROUP BY and HAVING. Essential for reporting and analytics.",
            order: 5,
            completed: false
        },
        {
            title: "Advanced Queries",
            description: "Solve complex problems efficiently: Subqueries, correlated queries, EXISTS, CASE WHEN and Common Table Expressions (CTE).",
            order: 6,
            completed: false
        },
        {
            title: "Database Design & Normalization",
            description: "Design scalable clean databases: ER diagrams, normal forms (1NF, 2NF, 3NF, BCNF) and denormalization when needed.",
            order: 7,
            completed: false
        },
        {
            title: "Performance & Administration",
            description: "Work like a production-level developer: Indexing, query optimization, transactions (ACID properties), backup and recovery, security basics.",
            order: 8,
            completed: false
        }
    ];

    const wordpressRoadmap = [
        {
            title: "WordPress Fundamentals",
            description: "Understand how WordPress works: What is WordPress, installation (local and hosting), dashboard navigation, posts, pages, categories, themes vs plugins.",
            order: 1,
            completed: false
        },
        {
            title: "Themes & Customization",
            description: "Customize design safely: Installing themes, using the Customizer, child themes and basic theme structure.",
            order: 2,
            completed: false
        },
        {
            title: "Plugin Ecosystem",
            description: "Extend functionality without coding: What are plugins, installing and configuring plugins, popular plugins for SEO, security and forms.",
            order: 3,
            completed: false
        },
        {
            title: "Core Web Skills",
            description: "Gain control over UI and layout: HTML, CSS, JavaScript basics, responsive design and browser inspection tools.",
            order: 4,
            completed: false
        },
        {
            title: "Theme Development",
            description: "Build custom themes from scratch: Template hierarchy, files (index.php, single.php, page.php), The Loop, functions.php and enqueue scripts/styles.",
            order: 5,
            completed: false
        },
        {
            title: "Advanced WordPress Development",
            description: "Build dynamic scalable sites: Custom Post Types (CPT), Custom Taxonomies, Custom Fields (ACF), Hooks (actions and filters) and REST API basics.",
            order: 6,
            completed: false
        },
        {
            title: "E-Commerce with WooCommerce",
            description: "Build full online stores: Using WooCommerce, products, payments, shipping, customizing store pages, hooks and extensions.",
            order: 7,
            completed: false
        },
        {
            title: "Optimization & Deployment",
            description: "Deliver production-ready websites: Performance (caching, image optimization), security (hardening, backups), SEO basics, deployment to live hosting and debugging.",
            order: 8,
            completed: false
        }
    ];

    const updates = [
        { title: "Python Programming", roadmap: pythonRoadmap },
        { title: "SQL and Databases", roadmap: sqlRoadmap },
        { title: "WordPress Development", roadmap: wordpressRoadmap }
    ];

    for (const update of updates) {
        const result = await db.collection('courses').updateOne(
            { title: update.title },
            { $set: { roadmap: update.roadmap } }
        );
        if (result.modifiedCount > 0) {
            console.log(`✅ Updated: ${update.title}`);
        } else {
            console.log(`❌ Not found: ${update.title}`);
        }
    }

    console.log('✅ All roadmaps updated!');
    process.exit(0);
}

updateRoadmaps().catch(console.error);
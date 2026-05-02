require('dotenv').config();
const mongoose = require('mongoose');

async function addRoadmapImages() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const db = mongoose.connection.db;

    const updates = [
        { title: "Python Programming", roadmapImage: "/images/roadmaps/python.png" },
        { title: "SQL and Databases", roadmapImage: "/images/roadmaps/sql.png" },
        { title: "Artificial Intelligence", roadmapImage: "/images/roadmaps/ai.png" },
        { title: "WordPress Development", roadmapImage: "/images/roadmaps/wordpress.png" },
        { title: "Cloud Computing", roadmapImage: "/images/roadmaps/cloud.png" },
        { title: "Web Development", roadmapImage: "/images/roadmaps/webdev.png" }
    ];

    for (const update of updates) {
        const result = await db.collection('courses').updateOne(
            { title: update.title },
            { $set: { roadmapImage: update.roadmapImage } }
        );
        if (result.modifiedCount > 0) {
            console.log(`✅ Updated: ${update.title}`);
        } else {
            console.log(`❌ Not found: ${update.title}`);
        }
    }

    console.log('✅ Done!');
    process.exit(0);
}

addRoadmapImages().catch(console.error);
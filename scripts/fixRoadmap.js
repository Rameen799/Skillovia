require('dotenv').config();
const mongoose = require('mongoose');
const Course = require('../models/Course');

async function fixRoadmap() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const courses = await Course.find();
    
    for (const course of courses) {
        let needsUpdate = false;
        const fixedRoadmap = course.roadmap.map(item => {
            // Corrupted character object like {"0":"S","1":"Q","2":"L"}
            if (item && typeof item === 'object' && !item.title && item['0']) {
                const str = Object.keys(item)
                    .filter(k => !isNaN(k))
                    .sort((a,b) => Number(a)-Number(b))
                    .map(k => item[k])
                    .join('');
                needsUpdate = true;
                return { title: str, description: '', completed: false };
            }
            // Already proper object with title
            if (item && item.title) {
                return item;
            }
            // Plain string
            if (typeof item === 'string') {
                needsUpdate = true;
                return { title: item, description: '', completed: false };
            }
            return item;
        });

        if (needsUpdate) {
            course.roadmap = fixedRoadmap;
            await course.save();
            console.log(`✅ Fixed: ${course.title}`);
        } else {
            console.log(`⏭ Skipped: ${course.title} (already correct)`);
        }
    }

    console.log('✅ All done!');
    process.exit(0);
}

fixRoadmap().catch(console.error);
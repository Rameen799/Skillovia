// Courses page functionality
//const API_BASE = '';

let currentUser = null;

// Check auth and load courses
async function init() {
    const auth = await checkAuth();
    if (!auth.authenticated) {
        window.location.href = '/login';
        return;
    }
    currentUser = auth.user;
    await loadCourses();
}

// Load all courses
async function loadCourses() {
    try {
        const response = await fetch(`${API_BASE}/api/courses/`);
        const data = await response.json();
        
        if (data.success) {
            displayCourses(data.courses);
        } else {
            document.getElementById('courses-container').innerHTML = 
                '<p class="error-message">Failed to load courses</p>';
        }
    } catch (error) {
        console.error('Error loading courses:', error);
        document.getElementById('courses-container').innerHTML = 
            '<p class="error-message">Error loading courses. Please try again.</p>';
    }
}

// Display courses
function displayCourses(courses) {
    const container = document.getElementById('courses-container');
    
    if (courses.length === 0) {
        container.innerHTML = '<p class="loading">No courses available. Please check back later.</p>';
        return;
    }

    container.innerHTML = courses.map(course => {
        // Get course image or use default
        const courseImage = course.image || getDefaultCourseImage(course.title);
        const courseIcon = getCourseIcon(course.category || getCategoryFromTitle(course.title));
        
        return `
        <div class="course-card" style="position: relative; overflow: hidden;">
            ${courseImage ? `
                <div class="course-image-container" style="width: 100%; height: 200px; overflow: hidden; border-radius: 8px 8px 0 0; margin: -2rem -2rem 1rem -2rem;">
                    <img src="${courseImage}" alt="${course.title}" 
                         style="width: 100%; height: 100%; object-fit: cover; background: linear-gradient(135deg, rgba(0,212,255,0.2), rgba(139,92,246,0.2));"
                         onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div style="display: none; width: 100%; height: 100%; background: linear-gradient(135deg, rgba(0,212,255,0.3), rgba(139,92,246,0.3)); align-items: center; justify-content: center; font-size: 4rem;">
                        ${courseIcon}
                    </div>
                </div>
            ` : `
                <div class="course-icon" style="font-size: 4rem; margin-bottom: 1rem;">${courseIcon}</div>
            `}
            <h3 style="color: var(--neon-cyan); margin-bottom: 0.5rem;">${course.title}</h3>
            <p style="color: var(--text-secondary); margin-bottom: 1rem; min-height: 60px;">
                ${course.description || 'Start your learning journey with this comprehensive course.'}
            </p>
            <button class="btn btn-primary" onclick="startCourse('${course._id}')" style="width: 100%;">
                Start Learning →
            </button>
        </div>
        `;
    }).join('');
}

// Get default course image based on title
function getDefaultCourseImage(title) {
    const images = {
        'AI': '/images/ai.jpg',
        'Artificial Intelligence': '/images/ai.jpg',
        'Web Development': '/images/webdev.jpg',
        'Cloud Computing': '/images/cloud.jpg'
    };
    return images[title] || null;
}

// Get category from title if not set
function getCategoryFromTitle(title) {
    if (title.toLowerCase().includes('ai') || title.toLowerCase().includes('artificial')) return 'AI';
    if (title.toLowerCase().includes('web')) return 'Web Development';
    if (title.toLowerCase().includes('cloud')) return 'Cloud Computing';
    return 'General';
}

// Get course icon
function getCourseIcon(category) {
    const icons = {
        'AI': '🤖',
        'Web Development': '💻',
        'Cloud Computing': '☁️'
    };
    return icons[category] || '📚';
}

// Start course
async function startCourse(courseId) {
    try {
        const response = await fetch(`${API_BASE}/api/courses/${courseId}/start`, {
            method: 'POST',
            credentials: 'include'
        });
        
        const data = await response.json();
        
        if (data.success) {
            window.location.href = `/dashboard?course=${courseId}`;
        } else {
            alert(data.message || 'Failed to start course');
        }
    } catch (error) {
        console.error('Error starting course:', error);
        alert('Error starting course. Please try again.');
    }
}

// Initialize on page load
init();


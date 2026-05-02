// Dashboard functionality
//const API_BASE = '';

let currentUser = null;
let currentCourse = null;
let dashboardStats = null;

// Initialize dashboard
async function init() {
    const auth = await checkAuth();
    if (!auth.authenticated) {
        window.location.href = '/login';
        return;
    }
    
    currentUser = auth.user;
    document.getElementById('user-name').textContent = `Welcome, ${currentUser.username}`;
    
    await loadDashboardStats();
    setupTabs();
    setupChatbot();
    
    // Get course ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('course');
    
    if (courseId) {
        await loadCourse(courseId);
        // Automatically switch to roadmap tab and show the course
        setTimeout(() => {
            const roadmapTab = document.querySelector('[data-tab="roadmap"]');
            if (roadmapTab) {
                roadmapTab.click();
            }
            loadRoadmap();
        }, 500);
    }
}

// Setup tabs
function setupTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Remove active class from all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to selected
            btn.classList.add('active');
            document.getElementById(tabId).classList.add('active');
            
            // Load tab content
            if (tabId === 'roadmap') {
                loadRoadmap();
            } else if (tabId === 'quiz') {
                loadQuiz();
            } else if (tabId === 'progress') {
                loadProgress();
            }
        });
    });
}

// Load dashboard stats
async function loadDashboardStats() {
    try {
        const response = await fetch(`${API_BASE}/api/progress/dashboard-stats`, {
            credentials: 'include'
        });
        const data = await response.json();
        
        if (data.success) {
            dashboardStats = data.stats;
            displayStats(data.stats);
            displayMyCourses(data.stats.progress);
        }
    } catch (error) {
        console.error('Error loading dashboard stats:', error);
    }
}

// Display stats
function displayStats(stats) {
    document.getElementById('total-courses').textContent = stats.totalCourses;
    document.getElementById('completed-courses').textContent = stats.completedCourses;
    document.getElementById('total-quizzes').textContent = stats.totalQuizzes;
    document.getElementById('avg-score').textContent = `${stats.avgScore}%`;
}

// Display my courses
function displayMyCourses(progress) {
    const container = document.getElementById('my-courses-list');
    
    if (!progress || progress.length === 0) {
        container.innerHTML = '<p>No courses enrolled yet. <a href="/courses">Browse courses</a></p>';
        return;
    }
    
    container.innerHTML = progress.map(p => `
        <div class="course-card">
            <h3>${p.courseId.title}</h3>
            <p>Category: ${p.courseId.category || 'General'}</p>
            <p>Progress: ${p.percent}%</p>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${p.percent}%">${p.percent}%</div>
            </div>
            <div style="margin-top: 1rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
                <button class="btn btn-primary" onclick="selectCourse('${p.courseId._id}')">
                    View Roadmap
                </button>
                <button class="btn btn-secondary" onclick="selectCourseForQuiz('${p.courseId._id}')">
                    Take Quiz
                </button>
            </div>
        </div>
    `).join('');
}

// Load course
async function loadCourse(courseId) {
    try {
        const response = await fetch(`${API_BASE}/api/courses/${courseId}`, {
            credentials: 'include'
        });
        const data = await response.json();
        
        if (data.success) {
            currentCourse = data.course;
        }
    } catch (error) {
        console.error('Error loading course:', error);
    }
}

// Select course
async function selectCourse(courseId) {
    await loadCourse(courseId);
    await loadDashboardStats(); // Refresh stats to get updated progress
    
    // Update URL without reload
    const newUrl = `/dashboard?course=${courseId}`;
    window.history.pushState({ courseId }, '', newUrl);
    
    // Update chatbot welcome message if on chatbot tab
    const chatbotTab = document.querySelector('[data-tab="chatbot"]');
    if (chatbotTab && chatbotTab.classList.contains('active')) {
        const chatMessages = document.getElementById('chat-messages');
        if (chatMessages && chatMessages.children.length === 1) {
            chatMessages.innerHTML = '';
            const welcomeMsg = currentCourse 
                ? `Hello! I'm your learning assistant for ${currentCourse.title}. How can I help you today?`
                : 'Hello! I\'m your learning assistant. How can I help you today?';
            addChatMessage('bot', welcomeMsg);
        }
    }
    
    // Switch to roadmap tab
    const roadmapTab = document.querySelector('[data-tab="roadmap"]');
    if (roadmapTab) {
        roadmapTab.click();
    }
    loadRoadmap();
}

// Select course for quiz
async function selectCourseForQuiz(courseId) {
    await loadCourse(courseId);
    await loadDashboardStats();
    
    // Update URL without reload
    const newUrl = `/dashboard?course=${courseId}`;
    window.history.pushState({ courseId }, '', newUrl);
    
    // Switch to quiz tab
    const quizTab = document.querySelector('[data-tab="quiz"]');
    if (quizTab) {
        quizTab.click();
    }
    loadQuiz();
}

// Load roadmap
async function loadRoadmap() {
    const container = document.getElementById('roadmap-container');
    
    if (!currentCourse) {
        // If no course selected, show message with course selector
        if (dashboardStats && dashboardStats.progress && dashboardStats.progress.length > 0) {
            container.innerHTML = `
                <p style="margin-bottom: 1rem;">Select a course to view its roadmap:</p>
                <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                    ${dashboardStats.progress.map(p => `
                        <button class="btn btn-primary" onclick="selectCourse('${p.courseId._id}')">
                            ${p.courseId.title}
                        </button>
                    `).join('')}
                </div>
            `;
        } else {
            container.innerHTML = '<p>Select a course from "My Courses" to view its roadmap</p>';
        }
        return;
    }
    
    const progress = dashboardStats?.progress?.find(p => p.courseId._id === currentCourse._id);
    const completedItems = progress?.completedRoadmapItems || [];
    
    if (!currentCourse.roadmap || currentCourse.roadmap.length === 0) {
        container.innerHTML = '<p>Roadmap coming soon for this course</p>';
        return;
    }
    
    // Update header with course name
    const roadmapHeader = document.getElementById('roadmap-header');
    if (roadmapHeader) {
        roadmapHeader.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
                <span style="color: var(--neon-cyan); font-size: 1.2rem; font-weight: bold;">
                    ${currentCourse.title}
                </span>
                <span style="color: var(--text-secondary);">
                    Progress: ${progress ? progress.percent : 0}%
                </span>
            </div>
        `;
    }
    console.log('First item:', JSON.stringify(currentCourse.roadmap[0]));

    // Show roadmap infographic if available

    if (currentCourse.roadmapImage) {
    infographicHTML = `
        <div style="margin-bottom: 1.5rem;">
            <button onclick="document.getElementById('roadmap-modal').style.display='flex'"
                style="background: rgba(0,212,255,0.1);
                       border: 1px solid rgba(0,212,255,0.3);
                       color: var(--neon-cyan);
                       padding: 0.6rem 1.2rem;
                       border-radius: 8px;
                       cursor: pointer;
                       font-size: 0.9rem;
                       transition: all 0.3s;">
                📊 View Full Roadmap Infographic
            </button>
        </div>

        <!-- Modal -->
        <div id="roadmap-modal" 
             onclick="if(event.target===this)this.style.display='none'"
             style="display:none; position:fixed; inset:0; 
                    background:rgba(0,0,0,0.85); z-index:9999;
                    align-items:center; justify-content:center; padding:1rem;">
            <div style="position:relative; max-width:90vw; max-height:90vh;">
                <button onclick="document.getElementById('roadmap-modal').style.display='none'"
                    style="position:absolute; top:-40px; right:0;
                           background:transparent; border:none;
                           color:white; font-size:1.5rem; cursor:pointer;">
                    ✕ Close
                </button>
                <img src="${currentCourse.roadmapImage}"
                     alt="${currentCourse.title} Roadmap"
                     style="max-width:100%; max-height:85vh; 
                            object-fit:contain; border-radius:8px;">
            </div>
        </div>
    `;
}
container.innerHTML = infographicHTML + currentCourse.roadmap.map((item, index) => {
   
        const isCompleted = completedItems.includes(index);
        return `
            <div class="roadmap-item ${isCompleted ? 'completed' : ''}">
                <div class="roadmap-item-number">${index + 1}</div>
                <div style="flex: 1;">
            
                <h4>${item?.title ?? item?.name ?? item}</h4>

                    <p style="color: var(--text-secondary); margin-top: 0.5rem;">${item.description || ''}</p>
                </div>
                ${isCompleted ? 
                    '<span style="color: var(--neon-cyan); font-weight: bold;">✓ Completed</span>' : 
                    `<button class="btn btn-primary" onclick="completeRoadmapItem(${index})" style="padding: 0.5rem 1rem; font-size: 0.9rem;">Mark Complete</button>`
                }
            </div>
        `;
    }).join('');
}

// Complete roadmap item
async function completeRoadmapItem(itemIndex) {
    if (!currentCourse) return;
    
    try {
        const response = await fetch(`${API_BASE}/api/progress/update`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({
                courseId: currentCourse._id,
                completedRoadmapItem: itemIndex
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            await loadDashboardStats(); // Refresh stats
            loadRoadmap(); // Reload roadmap
        }
    } catch (error) {
        console.error('Error completing roadmap item:', error);
        alert('Error updating progress. Please try again.');
    }
}

// Load quiz
async function loadQuiz() {
    const container = document.getElementById('quiz-container');
    
    if (!currentCourse) {
        // If no course selected, show message with course selector
        if (dashboardStats && dashboardStats.progress && dashboardStats.progress.length > 0) {
            container.innerHTML = `
                <p style="margin-bottom: 1rem;">Select a course to take a quiz:</p>
                <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                    ${dashboardStats.progress.map(p => `
                        <button class="btn btn-primary" onclick="selectCourseForQuiz('${p.courseId._id}')">
                            ${p.courseId.title}
                        </button>
                    `).join('')}
                </div>
            `;
        } else {
            container.innerHTML = '<p>Select a course from "My Courses" to take a quiz</p>';
        }
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/api/quiz/course/${currentCourse._id}`, {
            credentials: 'include'
        });
        const data = await response.json();
        
        if (data.success && data.quiz) {
            displayQuiz(data.quiz);
        } else {
            container.innerHTML = '<p>No quiz available for this course yet</p>';
        }
    } catch (error) {
        console.error('Error loading quiz:', error);
        container.innerHTML = '<p>Error loading quiz. Please try again.</p>';
    }
}

// Display quiz
function displayQuiz(quiz) {
    const container = document.getElementById('quiz-container');
    let selectedAnswers = {};
    
    container.innerHTML = `
        <div style="margin-bottom: 1.5rem;">
            <h3>${quiz.title}</h3>
            <p style="color: var(--text-secondary);">Course: ${currentCourse ? currentCourse.title : ''}</p>
        </div>
        <form id="quiz-form">
            ${quiz.questions.map((q, qIndex) => `
                <div class="quiz-question">
                    <h4>${qIndex + 1}. ${q.question}</h4>
                    ${q.options.map((option, oIndex) => `
                        <div class="quiz-option" onclick="selectAnswer(${qIndex}, ${oIndex})">
                            <input type="radio" name="q${qIndex}" value="${oIndex}" id="q${qIndex}_${oIndex}">
                            <label for="q${qIndex}_${oIndex}">${option}</label>
                        </div>
                    `).join('')}
                </div>
            `).join('')}
            <button type="submit" class="btn btn-primary">Submit Quiz</button>
        </form>
    `;
    
    // Handle form submission
    document.getElementById('quiz-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const answers = [];
        quiz.questions.forEach((q, index) => {
            const selected = document.querySelector(`input[name="q${index}"]:checked`);
            answers.push(selected ? parseInt(selected.value) : -1);
        });
        
        await submitQuiz(quiz._id, currentCourse._id, answers);
    });
}

// Select answer
function selectAnswer(questionIndex, answerIndex) {
    const radio = document.getElementById(`q${questionIndex}_${answerIndex}`);
    radio.checked = true;
    
    // Update UI
    const question = radio.closest('.quiz-question');
    question.querySelectorAll('.quiz-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    radio.closest('.quiz-option').classList.add('selected');
}

// Submit quiz
async function submitQuiz(quizId, courseId, answers) {
    try {
        const response = await fetch(`${API_BASE}/api/quiz/submit`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({ quizId, courseId, answers })
        });
        
        const data = await response.json();
        
        if (data.success) {
            displayQuizResults(data);
            await loadDashboardStats(); // Refresh stats
        }
    } catch (error) {
        console.error('Error submitting quiz:', error);
        alert('Error submitting quiz. Please try again.');
    }
}

// Display quiz results
function displayQuizResults(result) {
    const container = document.getElementById('quiz-container');
    container.innerHTML = `
        <div class="quiz-result">
            <h3>Quiz Results</h3>
            <p>Score: ${result.score} / ${result.totalQuestions}</p>
            <p>Percentage: ${result.percentage}%</p>
            <h4>Answers:</h4>
            ${result.answers.map((ans, index) => `
                <div style="margin: 1rem 0; padding: 1rem; background: var(--bg-card); border-radius: 5px;">
                    <p><strong>Question ${index + 1}:</strong> ${ans.isCorrect ? '✓ Correct' : '✗ Incorrect'}</p>
                    ${ans.explanation ? `<p>${ans.explanation}</p>` : ''}
                </div>
            `).join('')}
            <button class="btn btn-primary" onclick="loadQuiz()">Retake Quiz</button>
        </div>
    `;
}

// Load progress
async function loadProgress() {
    const container = document.getElementById('progress-container');
    
    try {
        const [progressRes, statsRes] = await Promise.all([
            fetch(`${API_BASE}/api/progress/user`, { credentials: 'include' }),
            fetch(`${API_BASE}/api/progress/dashboard-stats`, { credentials: 'include' })
        ]);
        
        const progressData = await progressRes.json();
        const statsData = await statsRes.json();
        
        if (progressData.success && progressData.progress.length > 0) {
            const avgScore = statsData.stats?.avgScore || 0;
            const totalQuizzes = statsData.stats?.totalQuizzes || 0;

            // Smart suggestion logic
            let suggestionHTML = '';
            if (totalQuizzes === 0) {
                suggestionHTML = `
                    <div style="background: rgba(0,212,255,0.08); border: 1px solid rgba(0,212,255,0.2);
                                border-radius: 10px; padding: 1.2rem; margin-bottom: 1.5rem; display:flex; gap:1rem; align-items:flex-start;">
                        <span style="font-size:1.8rem;">🎯</span>
                        <div>
                            <p style="color: var(--neon-cyan); font-weight:600; margin-bottom:0.3rem;">Ready to test yourself?</p>
                            <p style="color: var(--text-secondary); font-size:0.9rem;">You haven't taken any quizzes yet. Head to the Quiz tab and test your knowledge!</p>
                        </div>
                    </div>`;
            } else if (avgScore < 40) {
                suggestionHTML = `
                    <div style="background: rgba(255,80,80,0.08); border: 1px solid rgba(255,80,80,0.25);
                                border-radius: 10px; padding: 1.2rem; margin-bottom: 1.5rem; display:flex; gap:1rem; align-items:flex-start;">
                        <span style="font-size:1.8rem;">⚠️</span>
                        <div>
                            <p style="color: #ff6b6b; font-weight:600; margin-bottom:0.3rem;">You need to improve — avg score: ${avgScore}%</p>
                            <p style="color: var(--text-secondary); font-size:0.9rem;">Your quiz scores are low. Go back to the roadmap, revisit completed topics, and retake the quizzes. Consistency is key!</p>
                        </div>
                    </div>`;
            } else if (avgScore < 70) {
                suggestionHTML = `
                    <div style="background: rgba(255,180,0,0.08); border: 1px solid rgba(255,180,0,0.25);
                                border-radius: 10px; padding: 1.2rem; margin-bottom: 1.5rem; display:flex; gap:1rem; align-items:flex-start;">
                        <span style="font-size:1.8rem;">📈</span>
                        <div>
                            <p style="color: #ffd166; font-weight:600; margin-bottom:0.3rem;">Good progress — avg score: ${avgScore}%</p>
                            <p style="color: var(--text-secondary); font-size:0.9rem;">You're on the right track! Keep completing roadmap steps and retaking quizzes to push your score above 70%.</p>
                        </div>
                    </div>`;
            } else if (avgScore < 90) {
                suggestionHTML = `
                    <div style="background: rgba(0,255,136,0.08); border: 1px solid rgba(0,255,136,0.25);
                                border-radius: 10px; padding: 1.2rem; margin-bottom: 1.5rem; display:flex; gap:1rem; align-items:flex-start;">
                        <span style="font-size:1.8rem;">🚀</span>
                        <div>
                            <p style="color: #00ff88; font-weight:600; margin-bottom:0.3rem;">Great work — avg score: ${avgScore}%</p>
                            <p style="color: var(--text-secondary); font-size:0.9rem;">You're doing really well! Complete the remaining roadmap steps and aim for 90%+ to master this course.</p>
                        </div>
                    </div>`;
            } else {
                suggestionHTML = `
                    <div style="background: rgba(0,212,255,0.08); border: 1px solid rgba(0,212,255,0.25);
                                border-radius: 10px; padding: 1.2rem; margin-bottom: 1.5rem; display:flex; gap:1rem; align-items:flex-start;">
                        <span style="font-size:1.8rem;">🏆</span>
                        <div>
                            <p style="color: var(--neon-cyan); font-weight:600; margin-bottom:0.3rem;">Outstanding — avg score: ${avgScore}%</p>
                            <p style="color: var(--text-secondary); font-size:0.9rem;">Excellent work! You're mastering this material. Consider exploring the next course or building a real project with your skills!</p>
                        </div>
                    </div>`;
            }

            container.innerHTML = suggestionHTML + progressData.progress.map(p => `
                <div class="progress-item">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
                        <h3 style="color: var(--neon-cyan);">${p.courseId.title}</h3>
                        <span style="font-size: 1.2rem; font-weight:700; color: ${
                            p.percent === 100 ? '#00ff88' : 
                            p.percent >= 50 ? '#ffd166' : 
                            'var(--neon-blue)'
                        }">${p.percent}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${p.percent}%">
                            ${p.percent > 10 ? p.percent + '%' : ''}
                        </div>
                    </div>
                    <p style="margin-top: 0.5rem; color: var(--text-secondary); font-size:0.85rem;">
                        Last accessed: ${new Date(p.lastAccessed).toLocaleDateString()}
                        ${p.percent === 100 ? ' 🎉 Completed!' : ''}
                    </p>
                </div>
            `).join('');
        } else {
            container.innerHTML = `
                <div style="text-align:center; padding:2rem; color: var(--text-secondary);">
                    <p style="font-size:3rem; margin-bottom:1rem;">📚</p>
                    <p>No progress yet. <a href="/courses" style="color:var(--neon-blue)">Browse courses</a> and start learning!</p>
                </div>`;
        }
    } catch (error) {
        console.error('Error loading progress:', error);
        container.innerHTML = '<p>Error loading progress. Please try again.</p>';
    }
}

// Setup chatbot
function setupChatbot() {
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const chatMessages = document.getElementById('chat-messages');
    
    if (!chatInput || !sendBtn) return;
    
    // Add welcome message
    const welcomeMsg = currentCourse 
        ? `Hello! I'm your learning assistant for ${currentCourse.title}. How can I help you today?`
        : 'Hello! I\'m your learning assistant. Select a course to get course-specific help, or ask me anything about learning!';
    addChatMessage('bot', welcomeMsg);
    
    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

// Send message
async function sendMessage() {
    const chatInput = document.getElementById('chat-input');
    const message = chatInput.value.trim();
    
    if (!message) return;
    
    addChatMessage('user', message);
    chatInput.value = '';
    
    // Show typing indicator
    const chatMessages = document.getElementById('chat-messages');
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'chat-message bot';
    typingIndicator.id = 'typing-indicator';
    typingIndicator.innerHTML = '<em>Typing...</em>';
    chatMessages.appendChild(typingIndicator);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    try {
        const response = await fetch(`${API_BASE}/api/chatbot/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({ 
                message, 
                courseId: currentCourse?._id 
            })
        });
        
        const data = await response.json();
        
        // Remove typing indicator
        const indicator = document.getElementById('typing-indicator');
        if (indicator) indicator.remove();
        
        if (data.success) {
            // Format the reply (preserve line breaks)
            const formattedReply = data.reply.replace(/\n/g, '<br>');
            addChatMessage('bot', formattedReply);
        } else {
            addChatMessage('bot', 'Sorry, I encountered an error. Please try again.');
        }
    } catch (error) {
        console.error('Error sending message:', error);
        const indicator = document.getElementById('typing-indicator');
        if (indicator) indicator.remove();
        addChatMessage('bot', 'Sorry, I encountered an error. Please try again.');
    }
}

// Add chat message
function addChatMessage(sender, text) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    messageDiv.innerHTML = text; // Use innerHTML to support formatted text
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Initialize on page load
init();


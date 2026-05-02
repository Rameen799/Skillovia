// Admin dashboard functionality
const API_BASE = '';

// Initialize admin dashboard
async function init() {
    const auth = await checkAuth();
    if (!auth.authenticated) {
        window.location.href = '/login';
        return;
    }
    
    if (auth.user.role !== 'admin') {
        window.location.href = '/dashboard';
        return;
    }
    
    document.getElementById('user-name').textContent = `Welcome, ${auth.user.username}`;
    await loadAdminStats();
    await loadUsers();
}

// Load admin stats
async function loadAdminStats() {
    try {
        const response = await fetch(`${API_BASE}/api/admin/stats`, {
            credentials: 'include'
        });
        const data = await response.json();
        
        if (data.success) {
            document.getElementById('total-users').textContent = data.stats.totalUsers;
            document.getElementById('active-users').textContent = data.stats.activeUsers;
            document.getElementById('total-courses').textContent = data.stats.totalCourses;
            document.getElementById('quiz-attempts').textContent = data.stats.totalQuizAttempts;
        }
    } catch (error) {
        console.error('Error loading admin stats:', error);
    }
}

// Load users
async function loadUsers() {
    try {
        const response = await fetch(`${API_BASE}/api/admin/users`, {
            credentials: 'include'
        });
        const data = await response.json();
        
        if (data.success) {
            displayUsers(data.users);
        }
    } catch (error) {
        console.error('Error loading users:', error);
        document.getElementById('users-table-body').innerHTML = 
            '<tr><td colspan="6">Error loading users</td></tr>';
    }
}

// Display users
function displayUsers(users) {
    const tbody = document.getElementById('users-table-body');
    
    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6">No users found</td></tr>';
        return;
    }
    
    tbody.innerHTML = users.map(user => `
        <tr>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td>
                <span style="color: ${user.role === 'admin' ? 'var(--neon-cyan)' : 'var(--text-secondary)'}">
                    ${user.role}
                </span>
            </td>
            <td>${user.coursesEnrolled || 0}</td>
            <td>${user.quizzesCompleted || 0}</td>
            <td>${new Date(user.lastActive).toLocaleDateString()}</td>
        </tr>
    `).join('');
}

// Initialize on page load
init();


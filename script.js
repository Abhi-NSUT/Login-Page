// Check if user is already logged in
window.onload = function() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
        showProfile(user);
    }
};

// Initialize notes in localStorage if not exists
function initializeNotes() {
    if (!localStorage.getItem('notes')) {
        localStorage.setItem('notes', JSON.stringify([]));
    }
}

// Get all notes
function getNotes() {
    return JSON.parse(localStorage.getItem('notes') || '[]');
}

// Save notes to localStorage
function saveNotes(notes) {
    localStorage.setItem('notes', JSON.stringify(notes));
    updateNoteCount();
}

// Update note count in UI
function updateNoteCount() {
    const notes = getNotes();
    document.getElementById('noteCount').textContent = notes.length;
}

// Handle Google Sign-In callback
function handleCredentialResponse(response) {
    // Decode JWT token to get user info
    const userInfo = parseJwt(response.credential);
    
    const user = {
        name: userInfo.name,
        email: userInfo.email,
        photo: userInfo.picture,
        method: 'Google'
    };
    
    // Save user to localStorage
    localStorage.setItem('user', JSON.stringify(user));
    
    // Show profile
    showProfile(user);
}

// Demo login function
function demoLogin() {
    const user = {
        name: 'Demo User',
        email: 'demo@example.com',
        photo: 'https://ui-avatars.com/api/?name=Demo+User&background=667eea&color=fff&size=200',
        method: 'Demo'
    };
    
    // Save user to localStorage
    localStorage.setItem('user', JSON.stringify(user));
    
    // Show profile
    showProfile(user);
}

// Show profile card
function showProfile(user) {
    document.getElementById('loginCard').style.display = 'none';
    document.getElementById('profileCard').style.display = 'block';
    
    // Update profile information
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userEmail').textContent = user.email;
    document.getElementById('userPhoto').src = user.photo;
    document.getElementById('loginMethod').textContent = user.method;
    
    // Initialize notes
    initializeNotes();
    displayNotes();
}

// Logout function
function logout() {
    // Clear user from localStorage (keep notes)
    localStorage.removeItem('user');
    
    // Sign out from Google
    if (typeof google !== 'undefined' && google.accounts && google.accounts.id) {
        google.accounts.id.disableAutoSelect();
    }
    
    // Hide add note form if open
    hideAddNoteForm();
    
    // Show login card
    document.getElementById('profileCard').style.display = 'none';
    document.getElementById('loginCard').style.display = 'block';
}

// Show add note form
function showAddNoteForm() {
    document.getElementById('addNoteForm').style.display = 'block';
    document.getElementById('noteTitle').focus();
}

// Hide add note form
function hideAddNoteForm() {
    document.getElementById('addNoteForm').style.display = 'none';
    document.getElementById('noteTitle').value = '';
    document.getElementById('noteContent').value = '';
}

// Save a new note
function saveNote() {
    const title = document.getElementById('noteTitle').value.trim();
    const content = document.getElementById('noteContent').value.trim();
    
    if (!title && !content) {
        alert('Please enter a title or content for your note');
        return;
    }
    
    const notes = getNotes();
    const newNote = {
        id: Date.now(),
        title: title || 'Untitled Note',
        content: content,
        timestamp: new Date().toISOString()
    };
    
    notes.unshift(newNote); // Add to beginning of array
    saveNotes(notes);
    displayNotes();
    hideAddNoteForm();
}

// Delete a note
function deleteNote(noteId) {
    if (!confirm('Are you sure you want to delete this note?')) {
        return;
    }
    
    const notes = getNotes();
    const filteredNotes = notes.filter(note => note.id !== noteId);
    saveNotes(filteredNotes);
    displayNotes();
}

// Display all notes
function displayNotes() {
    const notes = getNotes();
    const notesList = document.getElementById('notesList');
    
    if (notes.length === 0) {
        notesList.innerHTML = `
            <div class="empty-notes">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                    <path d="M16 8H48C50.2091 8 52 9.79086 52 12V52C52 54.2091 50.2091 56 48 56H16C13.7909 56 12 54.2091 12 52V12C12 9.79086 13.7909 8 16 8Z" stroke="#CBD5E0" stroke-width="3"/>
                    <path d="M20 20H44M20 28H44M20 36H36" stroke="#CBD5E0" stroke-width="3" stroke-linecap="round"/>
                </svg>
                <p>No notes yet</p>
                <p class="empty-subtitle">Click "Add Note" to create your first note</p>
            </div>
        `;
    } else {
        notesList.innerHTML = notes.map(note => `
            <div class="note-item">
                <div class="note-header">
                    <h4 class="note-title">${escapeHtml(note.title)}</h4>
                    <div class="note-actions">
                        <button class="note-delete-btn" onclick="deleteNote(${note.id})" title="Delete note">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                <path d="M3.75 4.5H14.25M7.5 8.25V12.75M10.5 8.25V12.75M4.5 4.5L5.25 14.25C5.25 14.6478 5.40804 15.0294 5.68934 15.3107C5.97064 15.592 6.35218 15.75 6.75 15.75H11.25C11.6478 15.75 12.0294 15.592 12.3107 15.3107C12.592 15.0294 12.75 14.6478 12.75 14.25L13.5 4.5M6.75 4.5V3C6.75 2.80109 6.82902 2.61032 6.96967 2.46967C7.11032 2.32902 7.30109 2.25 7.5 2.25H10.5C10.6989 2.25 10.8897 2.32902 11.0303 2.46967C11.171 2.61032 11.25 2.80109 11.25 3V4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                    </div>
                </div>
                ${note.content ? `<div class="note-content">${escapeHtml(note.content)}</div>` : ''}
                <div class="note-timestamp">${formatTimestamp(note.timestamp)}</div>
            </div>
        `).join('');
    }
    
    updateNoteCount();
}

// Format timestamp for display
function formatTimestamp(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined 
    });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Helper function to parse JWT token
function parseJwt(token) {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        
        return JSON.parse(jsonPayload);
    } catch (e) {
        console.error('Error parsing JWT:', e);
        return {};
    }
}

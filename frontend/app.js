// Global variables
let currentUser = null;
let currentToken = null;
let currentDocument = null;
let websocket = null;

// API Base URL
const API_BASE = 'http://localhost:8080';

// DOM Elements
const authSection = document.getElementById('auth-section');
const appSection = document.getElementById('app-section');
const userInfo = document.getElementById('user-info');
const usernameDisplay = document.getElementById('username-display');
const statusMessage = document.getElementById('status-message');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
    setupWebSocket();
});

// Authentication Functions
function checkAuthStatus() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (token && user) {
        currentToken = token;
        currentUser = JSON.parse(user);
        showApp();
        loadDocuments();
    } else {
        showAuth();
    }
}

function showAuth() {
    authSection.classList.remove('hidden');
    appSection.classList.add('hidden');
    userInfo.classList.add('hidden');
}

function showApp() {
    authSection.classList.add('hidden');
    appSection.classList.remove('hidden');
    userInfo.classList.remove('hidden');
    usernameDisplay.textContent = `Welcome, ${currentUser.username}!`;
}

function showLogin() {
    document.getElementById('login-tab').classList.add('active');
    document.getElementById('register-tab').classList.remove('active');
    document.getElementById('login-form').classList.remove('hidden');
    document.getElementById('register-form').classList.add('hidden');
}

function showRegister() {
    document.getElementById('register-tab').classList.add('active');
    document.getElementById('login-tab').classList.remove('active');
    document.getElementById('register-form').classList.remove('hidden');
    document.getElementById('login-form').classList.add('hidden');
}

async function handleLogin(event) {
    event.preventDefault();

    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    try {
        const response = await fetch(`${API_BASE}/api/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        });

        if (response.ok) {
            const data = await response.json();
            currentToken = data.token;
            currentUser = { username };

            localStorage.setItem('token', currentToken);
            localStorage.setItem('user', JSON.stringify(currentUser));

            showMessage('Login successful!', 'success');
            showApp();
            loadDocuments();
        } else {
            showMessage('Login failed. Please check your credentials.', 'error');
        }
    } catch (error) {
        showMessage('Network error. Please try again.', 'error');
    }
}

async function handleRegister(event) {
    event.preventDefault();

    const username = document.getElementById('reg-username').value;
    const email = document.getElementById('reg-email').value;
    const firstName = document.getElementById('reg-firstname').value;
    const lastName = document.getElementById('reg-lastname').value;
    const password = document.getElementById('reg-password').value;

    try {
        const response = await fetch(`${API_BASE}/api/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username,
                password,
                email,
                firstName,
                lastName,
            }),
        });

        if (response.ok) {
            showMessage('Registration successful! Please login.', 'success');
            showLogin();
        } else {
            showMessage('Registration failed. Please try again.', 'error');
        }
    } catch (error) {
        showMessage('Network error. Please try again.', 'error');
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    currentToken = null;
    currentUser = null;
    currentDocument = null;
    showAuth();
    showMessage('Logged out successfully.', 'info');
}

// Document Functions
async function loadDocuments() {
    try {
        const response = await fetch(`${API_BASE}/api/documents`, {
            headers: {
                'Authorization': `Bearer ${currentToken}`,
            },
        });

        if (response.ok) {
            const documents = await response.json();
            displayDocuments(documents);
        } else {
            showMessage('Failed to load documents.', 'error');
        }
    } catch (error) {
        showMessage('Network error while loading documents.', 'error');
    }
}

function displayDocuments(documents) {
    const documentsList = document.getElementById('documents-list');
    documentsList.innerHTML = '';

    if (documents.length === 0) {
        documentsList.innerHTML = '<p style="padding: 1rem; color: #666;">No documents yet. Create your first document!</p>';
        return;
    }

    documents.forEach(doc => {
        const docElement = document.createElement('div');
        docElement.className = 'document-item';
        docElement.onclick = () => loadDocument(doc.id);

        docElement.innerHTML = `
            <h4>${doc.title}</h4>
            <p>${doc.content ? doc.content.substring(0, 50) + '...' : 'Empty document'}</p>
        `;

        documentsList.appendChild(docElement);
    });
}

async function loadDocument(id) {
    try {
        const response = await fetch(`${API_BASE}/api/documents/${id}`, {
            headers: {
                'Authorization': `Bearer ${currentToken}`,
            },
        });

        if (response.ok) {
            currentDocument = await response.json();
            displayDocument(currentDocument);

            // Update active document in sidebar
            document.querySelectorAll('.document-item').forEach(item => {
                item.classList.remove('active');
            });
            event.target.closest('.document-item').classList.add('active');
        } else {
            showMessage('Failed to load document.', 'error');
        }
    } catch (error) {
        showMessage('Network error while loading document.', 'error');
    }
}

function displayDocument(document) {
    document.getElementById('document-title').textContent = document.title;
    document.getElementById('document-editor').value = document.content || '';
}

async function createDocument(event) {
    event.preventDefault();

    const title = document.getElementById('doc-title').value;
    const content = document.getElementById('doc-content').value;

    try {
        const response = await fetch(`${API_BASE}/api/documents`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${currentToken}`,
            },
            body: JSON.stringify({ title, content }),
        });

        if (response.ok) {
            const newDoc = await response.json();
            showMessage('Document created successfully!', 'success');
            hideCreateModal();
            loadDocuments();
            loadDocument(newDoc.id);
        } else {
            showMessage('Failed to create document.', 'error');
        }
    } catch (error) {
        showMessage('Network error while creating document.', 'error');
    }
}

async function saveDocument() {
    if (!currentDocument) {
        showMessage('No document selected.', 'error');
        return;
    }

    const content = document.getElementById('document-editor').value;

    try {
        const response = await fetch(`${API_BASE}/api/documents/${currentDocument.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${currentToken}`,
            },
            body: JSON.stringify({ content }),
        });

        if (response.ok) {
            showMessage('Document saved successfully!', 'success');
            currentDocument.content = content;
        } else {
            showMessage('Failed to save document.', 'error');
        }
    } catch (error) {
        showMessage('Network error while saving document.', 'error');
    }
}

async function showVersionHistory() {
    if (!currentDocument) {
        showMessage('No document selected.', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/api/versions/${currentDocument.id}/history`, {
            headers: {
                'Authorization': `Bearer ${currentToken}`,
            },
        });

        if (response.ok) {
            const versions = await response.json();
            displayVersionHistory(versions);
            document.getElementById('history-modal').classList.remove('hidden');
        } else {
            showMessage('Failed to load version history.', 'error');
        }
    } catch (error) {
        showMessage('Network error while loading version history.', 'error');
    }
}

function displayVersionHistory(versions) {
    const versionList = document.getElementById('version-list');
    versionList.innerHTML = '';

    if (versions.length === 0) {
        versionList.innerHTML = '<p>No version history available.</p>';
        return;
    }

    versions.forEach(version => {
        const versionElement = document.createElement('div');
        versionElement.className = 'version-item';

        const timestamp = new Date(version.timestamp).toLocaleString();

        versionElement.innerHTML = `
            <h4>Version ${version.id}</h4>
            <p>Edited by: ${version.editedBy}</p>
            <small>${timestamp}</small>
        `;

        versionList.appendChild(versionElement);
    });
}

// Modal Functions
function showCreateDocument() {
    document.getElementById('create-modal').classList.remove('hidden');
    document.getElementById('doc-title').focus();
}

function hideCreateModal() {
    document.getElementById('create-modal').classList.add('hidden');
    document.getElementById('doc-title').value = '';
    document.getElementById('doc-content').value = '';
}

function hideHistoryModal() {
    document.getElementById('history-modal').classList.add('hidden');
}

// WebSocket Functions
function setupWebSocket() {
    // WebSocket connection for real-time collaboration
    // This would connect to the document editing service
    console.log('WebSocket setup ready for real-time collaboration');
}

// Utility Functions
function showMessage(message, type) {
    const statusDiv = document.getElementById('status-message');
    statusDiv.textContent = message;
    statusDiv.className = `status-message ${type}`;
    statusDiv.classList.remove('hidden');

    setTimeout(() => {
        statusDiv.classList.add('hidden');
    }, 3000);
}

// Auto-save functionality (optional)
let autoSaveTimer;
document.getElementById('document-editor').addEventListener('input', function() {
    clearTimeout(autoSaveTimer);
    autoSaveTimer = setTimeout(() => {
        if (currentDocument) {
            saveDocument();
        }
    }, 2000); // Auto-save after 2 seconds of inactivity
});

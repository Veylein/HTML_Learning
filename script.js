// -------------------------------------------------------------
// MOCK DATABASE & CONFIGURATION
// -------------------------------------------------------------

/* 
   Since browsers cannot write to files on your computer (for security),
   we use a JavaScript object to simulate a database.
   
   In a real-world app, this data would live on a server (like AWS or Azure)
   and be accessed via an API (Application Programming Interface).
*/
const mockDatabase = {
    users: {
        // Default user for testing
        // key: "username", value: object with password and progress
        "admin": { password: "admin", progress: 0 } 
    }
};

/* 
   We also use the browser's "localStorage" to save data 
   so it persists even if you refresh the page.
   
   JSON.parse() converts a string back into a JavaScript Object.
   localStorage.getItem() retrieves the string by its key.
*/
const savedData = JSON.parse(localStorage.getItem('htmlMasterClass_users'));
if (savedData) {
    mockDatabase.users = savedData; // Restore saved users if found
}

// -------------------------------------------------------------
// LESSON CONTENT
// -------------------------------------------------------------

/* 
   An Array of Objects representing our curriculum.
   Each object has a title and HTML content to display.
*/
const lessons = [
    {
        title: "Lesson 1: The Skeleton",
        content: `
            <h3>Understanding HTML Structure</h3>
            <p>Every HTML file starts with a basic structure. Think of it like a human body scheme.</p>
            <div class="code-block">
&lt;!DOCTYPE html&gt; <!-- Tells browser this is HTML5 -->
&lt;html&gt;         <!-- The root of everything -->
  &lt;head&gt;       <!-- Hidden info (metadata) -->
  &lt;/head&gt;
  &lt;body&gt;       <!-- Visible content -->
  &lt;/body&gt;
&lt;/html&gt;
            </div>
            <p><strong>Your Task:</strong> Memorize these 4 main tags!</p>
        `
    },
    {
        title: "Lesson 2: Heading & Paragraphs",
        content: `
            <h3>Text Basics</h3>
            <p>Headings range from h1 (largest) to h6. Paragraphs use the &lt;p&gt; tag.</p>
            <div class="code-block">
&lt;h1&gt;Main Title&lt;/h1&gt;
&lt;h2&gt;Subtitle&lt;/h2&gt;
&lt;p&gt;This is a normal paragraph of text.&lt;/p&gt;
            </div>
        `
    },
    {
        title: "Lesson 3: Linking & Images",
        content: `
            <h3>Connecting the Web</h3>
            <p>The "a" tag (anchor) links to other pages. Valid images use the "img" tag.</p>
            <div class="code-block">
&lt;a href="https://google.com"&gt;Go to Google&lt;/a&gt;
&lt;img src="image.jpg" alt="Description"&gt;
            </div>
            <p>Note: Images capture attention, but alt text is vital for accessibility.</p>
        `
    }
];

// -------------------------------------------------------------
// APP STATE (Variables that track what's happening NOW)
// -------------------------------------------------------------

let currentUser = null; // Stores the username of the logged-in person

// -------------------------------------------------------------
// DOM ELEMENTS (References to HTML tags)
// -------------------------------------------------------------

// document.getElementById() finds an HTML element by its ID attribute.
const loginScreen = document.getElementById('auth-screen');
const dashboardScreen = document.getElementById('dashboard-screen');
const usernameInput = document.getElementById('username-input');
const passwordInput = document.getElementById('password-input');
const messageBox = document.getElementById('auth-message');

const lessonArea = document.getElementById('lesson-area');
const progressBar = document.getElementById('user-progress');
const progressText = document.getElementById('progress-text');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');


// -------------------------------------------------------------
// FUNCTIONS (Logic & Actions)
// -------------------------------------------------------------

/* 
   Function to Save Data
   Takes our 'mockDatabase' object, turns it into a transparent string (JSON.stringify),
   and saves it to the browser's storage.
*/
function saveToStorage() {
    localStorage.setItem('htmlMasterClass_users', JSON.stringify(mockDatabase.users));
}

/* 
   Function to Handle Login
   1. Get values from inputs.
   2. Check if user exists in our 'database'.
   3. Check if password matches.
   4. If success, show dashboard.
*/
function login() {
    const user = usernameInput.value;
    const pass = passwordInput.value;

    if (mockDatabase.users[user] && mockDatabase.users[user].password === pass) {
        // Success: Set current user and update UI
        currentUser = user;
        showDashboard();
    } else {
        // Failure: Show error message
        messageBox.textContent = "Invalid username or password!";
        messageBox.style.color = "red";
    }
}

/* 
   Function to Handle Signup
   1. Check if user already exists.
   2. If not, create a new entry in 'mockDatabase'.
   3. Save to localStorage.
   4. Log them in immediately.
*/
function signup() {
    const user = usernameInput.value;
    const pass = passwordInput.value;

    if (!user || !pass) {
        messageBox.textContent = "Please fill in both fields.";
        return;
    }

    if (mockDatabase.users[user]) {
        messageBox.textContent = "User already exists! Please log in.";
    } else {
        // Create new user object
        mockDatabase.users[user] = {
            password: pass,
            progress: 0 // Start data at lesson 0
        };
        saveToStorage(); // Persist changes
        
        currentUser = user;
        messageBox.textContent = "Account created! Logging in...";
        messageBox.style.color = "green";
        
        // setTimeout delays code execution (1000ms = 1 second)
        setTimeout(showDashboard, 1000);
    }
}

/* 
   Function to Switch Views (Login -> Dashboard)
   Manipulates the 'style.display' property to hide/show elements.
*/
function showDashboard() {
    loginScreen.style.display = 'none';      // Hide login
    dashboardScreen.style.display = 'block'; // Show dashboard
    
    document.getElementById('welcome-msg').textContent = `Welcome, ${currentUser}!`;
    loadLesson(); // Load the content for the user's current step
    updateProgressUI();
}

/* 
   Function to Load Lesson Content
   Uses the user's progress index to find the correct lesson object from our 'lessons' array.
*/
function loadLesson() {
    // Get the current progress index (e.g., 0, 1, 2)
    const currentStep = mockDatabase.users[currentUser].progress;
    
    // Ensure we don't go out of bounds (past the last lesson)
    if (currentStep < lessons.length) {
        const lesson = lessons[currentStep];
        
        // Inject HTML content dynamically
        // innerHTML allows inserting actual HTML tags, not just text
        lessonArea.innerHTML = `
            <h2>${lesson.title}</h2>
            <div>${lesson.content}</div>
        `;
        
        // Disable 'Previous' button if on first lesson
        prevBtn.disabled = (currentStep === 0);
        
        // Change 'Next' button text if on last lesson
        if (currentStep === lessons.length - 1) {
            nextBtn.textContent = "Finish Course";
        } else {
            nextBtn.textContent = "Next Lesson";
        }
    } else {
        // Course completed view
        lessonArea.innerHTML = `
            <h2>🎉 Course Completed!</h2>
            <p>You are now an HTML Master!</p>
        `;
        nextBtn.style.display = 'none';
        prevBtn.disabled = false;
    }
}

/* 
   Function to Update Progress Bar
   Calculates percentage based on (current step / total lessons).
   
   If you have 3 lessons:
   - Start (0): 0%
   - Done 1 (1): 33%
   - Done 2 (2): 66%
   - Finished (3): 100%
*/
function updateProgressUI() {
    // Current step can be 0 to lessons.length
    const currentStep = mockDatabase.users[currentUser].progress;
    const total = lessons.length;
    
    // Safety check to avoid dividing by zero
    if (total === 0) return;
    
    const Percentage = Math.round((currentStep / total) * 100);
    
    // Update the <progress> element and the text span
    progressBar.value = Percentage;
    progressText.textContent = `${Percentage}%`;
}

/* 
   Navigation Functions (Next / Prev)
   Increments or decrements the user's progress index.
*/
function nextLesson() {
    const userObj = mockDatabase.users[currentUser];
    
    // Only increment if not already finished
    if (userObj.progress < lessons.length) {
        userObj.progress++; // Add 1 to progress
        saveToStorage();    // Save immediately
        loadLesson();       // Reload view
        updateProgressUI(); // Update bar
    }
}

function prevLesson() {
    const userObj = mockDatabase.users[currentUser];
    
    // Only decrement if greater than 0
    if (userObj.progress > 0) {
        userObj.progress--; // Subtract 1
        saveToStorage();
        loadLesson();
        updateProgressUI();
        
        // If we came back from "Finished" state, ensure button is visible
        nextBtn.style.display = 'inline-block';
    }
}

// -------------------------------------------------------------
// EVENT LISTENERS (Connecting clicks to code)
// -------------------------------------------------------------

// Attach the 'click' event to our buttons
document.getElementById('login-btn').addEventListener('click', login);
document.getElementById('signup-btn').addEventListener('click', signup);
document.getElementById('logout-btn').addEventListener('click', () => {
    // Arrow function for simple logout logic
    location.reload(); // Refreshes the page to reset state
});

prevBtn.addEventListener('click', prevLesson);
nextBtn.addEventListener('click', nextLesson);

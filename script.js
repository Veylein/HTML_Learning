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
// LESSON CONTENT & CURRICULUM
// -------------------------------------------------------------

/* 
   HTML CURRICULUM
*/
const htmlLessons = [
    {
        title: "HTML Lesson 1: The Bare Bones",
        content: `
            <h3>Every Website Needs a Skeleton</h3>
            <p>Just like humans, websites have a skeleton. It's called HTML (HyperText Markup Language).</p>
            <p>Every HTML file follows this strict structure:</p>
            <ol>
                <li><strong>&lt;!DOCTYPE html&gt;</strong>: Tells the computer "This is a website".</li>
                <li><strong>&lt;html&gt;</strong>: The root container for everything.</li>
                <li><strong>&lt;head&gt;</strong>: Invisible settings (like the title).</li>
                <li><strong>&lt;body&gt;</strong>: Visible content (everything you see on screen).</li>
            </ol>
            <p><strong>👉 Challenge:</strong> Look at the code editor. It's missing the <code>body</code> tag! Add the body tag and type "Hello World" inside it, then click RUN.</p>
        `,
        defaultCode: `<!DOCTYPE html>
<html>
<head>
    <title>My First Site</title>
</head>

<!-- Add the body tag below this line! -->

</html>`
    },
    {
        title: "HTML Lesson 2: Headings & Hierarchy",
        content: `
            <h3>Making Headlines</h3>
            <p>Search engines love headings. They help organize your content.</p>
            <ul>
                <li><strong>&lt;h1&gt;</strong>: The Main Title (Use only once per page!)</li>
                <li><strong>&lt;h2&gt;</strong>: Major section headings</li>
                <li><strong>&lt;h6&gt;</strong>: The smallest heading</li>
            </ul>
            <p><strong>👉 Challenge:</strong> Convert the plain text in the editor into an <code>h1</code> and an <code>h2</code>.</p>
        `,
        defaultCode: `<!DOCTYPE html>
<html>
<body>

    I should be a big H1 title!
    
    I should be a smaller H2 subtitle.

</body>
</html>`
    },
    {
        title: "HTML Lesson 3: The Almighty Paragraph",
        content: `
            <h3>Writing Text</h3>
            <p>You can't just type text anywhere. It needs to live inside a paragraph tag: <code>&lt;p&gt;</code>.</p>
            <p>Browsers ignore extra spaces and new lines in your code unless you use tags.</p>
            <p><strong>👉 Challenge:</strong> Wrap the song lyrics in the editor with <code>&lt;p&gt;</code> tags so they appear on separate lines.</p>
        `,
        defaultCode: `<!DOCTYPE html>
<html>
<body>

    This is the first line of the song.
    This is the second line (it should be below).
    This is the third line.

</body>
</html>`
    },
    {
        title: "HTML Lesson 4: Links (The 'HT' in HTML)",
        content: `
            <h3>HyperText Means Links</h3>
            <p>The web is a web because everything is connected. We connect pages using the Anchor tag: <code>&lt;a&gt;</code>.</p>
            <p>Format: <code>&lt;a href="url"&gt;Click Me&lt;/a&gt;</code></p>
            <ul>
                <li><strong>href</strong>: "Hypertext Reference" (Where the link goes).</li>
            </ul>
            <p><strong>👉 Challenge:</strong> Create a link to "https://google.com" that says "Search Here".</p>
        `,
        defaultCode: `<!DOCTYPE html>
<html>
<body>

    <h1>Link Master</h1>
    
    <!-- Create your link below -->
    

</body>
</html>`
    },
    {
        title: "HTML Lesson 5: Images",
        content: `
            <h3>A Picture paints 1000 words</h3>
            <p>We use the <code>&lt;img&gt;</code> tag to show images. It's special because it doesn't have a closing tag! It's "self-closing".</p>
            <p>Attributes needed:</p>
            <ul>
                <li><strong>src</strong>: Source (URL of the image).</li>
                <li><strong>alt</strong>: Alternate text (For screen readers or if image fails).</li>
            </ul>
            <p><strong>👉 Challenge:</strong> Add an image using this URL: <code>https://placehold.co/200x200</code></p>
        `,
        defaultCode: `<!DOCTYPE html>
<html>
<body>

    <h1>My Cool Image</h1>
    
    <!-- Add your image tag below -->
    

</body>
</html>`
    },
    {
        title: "HTML Lesson 6: Lists",
        content: `
            <h3>Order vs Chaos</h3>
            <p>HTML has two main types of lists:</p>
            <ol>
                <li><strong>&lt;ul&gt;</strong>: Unordered List (Bullet points)</li>
                <li><strong>&lt;ol&gt;</strong>: Ordered List (Numbers 1, 2, 3...)</li>
            </ol>
            <p>Inside both, you use <strong>&lt;li&gt;</strong> (List Item) for the actual points.</p>
            <p><strong>👉 Challenge:</strong> Create a bulleted list of your 3 favorite foods.</p>
        `,
        defaultCode: `<!DOCTYPE html>
<html>
<body>

    <h1>My Favorite Foods</h1>
    
    <!-- Create an Unordered List (ul) here -->
    

</body>
</html>`
    },
    {
        title: "HTML Lesson 7: Inputs & Buttons",
        content: `
            <h3>User Interaction</h3>
            <p>Websites aren't just for reading. We want users to type stuff!</p>
            <ul>
                <li><code>&lt;input type="text"&gt;</code>: A text box.</li>
                <li><code>&lt;button&gt;Click Me&lt;/button&gt;</code>: A clickable button.</li>
            </ul>
            <p><strong>👉 Challenge:</strong> Create a login form with a username input and a "Login" button.</p>
        `,
        defaultCode: `<!DOCTYPE html>
<html>
<body>

    <h1>Login Page</h1>
    
    <label>Username:</label>
    <!-- Add input here -->
    
    <!-- Add button here -->

</body>
</html>`
    },
    {
        title: "HTML Final Project: Your Personal Page",
        content: `
            <h3>Put it all together!</h3>
            <p>You've learned structure, text, links, images, lists, and basic interactions.</p>
            <p><strong>👉 Final Challenge:</strong> Build a mini "About Me" page in the editor.</p>
            <ul>
                <li>A main heading with your name.</li>
                <li>A photo (use a placeholder url).</li>
                <li>A short bio paragraph.</li>
                <li>A list of your hobbies.</li>
            </ul>
            <p>Once you finish this, you are ready for CSS!</p>
        `,
        defaultCode: `<!DOCTYPE html>
<html>
<body>

    <!-- Go wild! smooth sailing from here. -->
    

</body>
</html>`
    }
];

/* 
   CSS CURRICULUM
   Loaded after HTML is finished.
*/
const cssLessons = [
    {
        title: "CSS Lesson 1: What is CSS?",
        content: `
            <h3>Making things Beautiful</h3>
            <p>HTML is the skeleton. <strong>CSS (Cascading Style Sheets)</strong> is the skin and clothes.</p>
            <p>We select elements and apply style rules to them.</p>
            <p>In this course, we will use the <code>&lt;style&gt;</code> tag inside the <code>&lt;head&gt;</code> to write our CSS.</p>
            <p><strong>👉 Challenge:</strong> Look at the code. The <code>h1</code> is selected and colored red. Change the color to <code>blue</code> and run it.</p>
        `,
        defaultCode: `<!DOCTYPE html>
<html>
<head>
<style>
/* This is CSS */
h1 {
    color: red;
}
</style>
</head>
<body>

    <h1>Make me Blue!</h1>

</body>
</html>`
    },
    {
        title: "CSS Lesson 2: Selecting by ID",
        content: `
            <h3>Being Specific</h3>
            <p>Sometimes you only want to style ONE specific element, not all of them.</p>
            <p>We use an <strong>ID</strong> for this. In CSS, we select IDs with a hash symbol (<code>#</code>).</p>
            <div class="code-block">#my-id { color: green; }</div>
            <p><strong>👉 Challenge:</strong> There is a paragraph with <code>id="special"</code>. Write a CSS rule to make its background color yellow.</p>
        `,
        defaultCode: `<!DOCTYPE html>
<html>
<head>
<style>
/* Add your CSS rule for #special here */


</style>
</head>
<body>

    <p>I am normal.</p>
    <p id="special">I am special! Make my background yellow.</p>
    <p>I am normal too.</p>

</body>
</html>`
    },
    {
        title: "CSS Lesson 3: Classes",
        content: `
            <h3>The Power of Classes</h3>
            <p>If you want to style a GROUP of elements, use a <strong>class</strong>.</p>
            <p>In CSS, we select classes with a dot (<code>.</code>).</p>
            <div class="code-block">.highlight { font-weight: bold; }</div>
            <p><strong>👉 Challenge:</strong> Select the class <code>.card</code> and give it a border: <code>1px solid black</code>.</p>
        `,
        defaultCode: `<!DOCTYPE html>
<html>
<head>
<style>
/* Style the .card class below */


</style>
</head>
<body>

    <div class="card">I am card 1</div>
    <div class="card">I am card 2</div>

</body>
</html>`
    },
    {
        title: "CSS Final: The Box Model",
        content: `
            <h3>Everything is a Box</h3>
            <p>In CSS, every element is a box. It has:</p>
            <ul>
                <li><strong>Padding</strong>: Space INSIDE the box.</li>
                <li><strong>Border</strong>: The edge of the box.</li>
                <li><strong>Margin</strong>: Space OUTSIDE the box.</li>
            </ul>
            <p><strong>👉 Final Challenge:</strong> Make the <code>div</code> look like a button.</p>
            <ul>
                <li>Background color: blue</li>
                <li>Text color: white</li>
                <li>Padding: 10px</li>
            </ul>
        `,
        defaultCode: `<!DOCTYPE html>
<html>
<head>
<style>
div {
    display: inline-block;
    /* Add your styles here */
    
}
</style>
</head>
<body>

    <div>Make me a button</div>

</body>
</html>`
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

// Editor Elements
const codeEditor = document.getElementById('code-editor');
const codePreview = document.getElementById('code-preview');
const runBtn = document.getElementById('run-btn');


// -------------------------------------------------------------
// FUNCTIONS (Logic & Actions)
// -------------------------------------------------------------

/* 
   Function to Run Code
   Takes the text from the textarea and injects it into the iframe.
*/
function runCode() {
    const code = codeEditor.value;
    
    // Access the document inside the iframe
    const iframeDoc = codePreview.contentDocument || codePreview.contentWindow.document;
    
    // Open, write, and close the document to render HTML
    iframeDoc.open();
    iframeDoc.write(code);
    iframeDoc.close();
}

/* 
   Function to Save Data
*/
function saveToStorage() {
    localStorage.setItem('htmlMasterClass_users', JSON.stringify(mockDatabase.users));
}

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
        
        // Load the default code into the editor for this lesson
        codeEditor.value = lesson.defaultCode;
        runCode(); // Automatically run it so the preview matches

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

// When user clicks Run, execute the code
runBtn.addEventListener('click', runCode);

// Also run code when user presses Ctrl+Enter in the textarea (Pro feature!)
codeEditor.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'Enter') {
        runCode();
    }
});

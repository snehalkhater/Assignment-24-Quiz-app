const questions = [
    {
        question: "Which language is known as the 'language of the web'?",
        options: ["Python", "JavaScript", "Java", "C++"],
        answer: "JavaScript"
    },
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which of these is a compiled language?",
        options: ["Python", "JavaScript", "C++", "Ruby"],
        answer: "C++"
    },
    {
        question: "What does CSS stand for?",
        options: ["Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets", "Creative Style Sheets"],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which language is primarily used for data science?",
        options: ["Java", "Python", "C#", "Swift"],
        answer: "Python"
    },
    {
        question: "What is the extension of a Python file?",
        options: [".py", ".python", ".pyc", ".pyw"],
        answer: ".py"
    },
    {
        question: "Which company developed Java?",
        options: ["Microsoft", "Apple", "Sun Microsystems", "Google"],
        answer: "Sun Microsystems"
    },
    {
        question: "What is the correct syntax for a 'for' loop in Python?",
        options: ["for i in range(5):", "for (i=0; i<5; i++)", "for i = 1 to 5", "foreach i in range(5)"],
        answer: "for i in range(5):"
    },
    {
        question: "Which language is used for iOS app development?",
        options: ["Java", "Kotlin", "Swift", "C#"],
        answer: "Swift"
    },
    {
        question: "What does SQL stand for?",
        options: ["Structured Query Language", "Strong Query Language", "Standard Query Language", "Structured Question Language"],
        answer: "Structured Query Language"
    },
    {
        question: "Which of these is a functional programming language?",
        options: ["Java", "Lisp", "C", "Pascal"],
        answer: "Lisp"
    },
    {
        question: "What is the latest version of ECMAScript (as of 2024)?",
        options: ["ES5", "ES6", "ES15", "ES2024"],
        answer: "ES2024"
    },
    {
        question: "Which language is most used for backend web development?",
        options: ["JavaScript", "PHP", "Python", "All of the above"],
        answer: "All of the above"
    },
    {
        question: "What does IDE stand for?",
        options: ["Integrated Development Environment", "Internal Device Editor", "Interactive Data Exchange", "Intelligent Design Engine"],
        answer: "Integrated Development Environment"
    },
    {
        question: "Which of these is a dynamically typed language?",
        options: ["Java", "C++", "Python", "C#"],
        answer: "Python"
    },
    {
        question: "What is the correct way to comment in Java?",
        options: ["# comment", "// comment", "<!-- comment -->", "\" comment \""],
        answer: "// comment"
    },
    {
        question: "Which language is primarily used for Android development?",
        options: ["Swift", "Kotlin", "Python", "Ruby"],
        answer: "Kotlin"
    },
    {
        question: "What does API stand for?",
        options: ["Application Programming Interface", "Advanced Programming Integration", "Application Program Instruction", "Automated Programming Interface"],
        answer: "Application Programming Interface"
    },
    {
        question: "Which framework is used with JavaScript for frontend development?",
        options: ["Django", "Flask", "React", "Spring"],
        answer: "React"
    },
    {
        question: "What is the correct syntax for a function in JavaScript?",
        options: ["function myFunc() {}", "def myFunc():", "void myFunc() {}", "func myFunc()"],
        answer: "function myFunc() {}"
    },
    {
        question: "Which language uses 'def' keyword to define functions?",
        options: ["Java", "Python", "JavaScript", "C++"],
        answer: "Python"
    },
    {
        question: "What does OOP stand for?",
        options: ["Object Oriented Programming", "Object Only Programming", "Ordered Output Programming", "Optimized Operating Procedure"],
        answer: "Object Oriented Programming"
    },
    {
        question: "Which of these is NOT a programming language?",
        options: ["Go", "Rust", "Flutter", "Kotlin"],
        answer: "Flutter"
    },
    {
        question: "What is the correct syntax for variable declaration in JavaScript?",
        options: ["var x = 5;", "x = 5;", "declare x = 5;", "x: int = 5;"],
        answer: "var x = 5;"
    },
    {
        question: "Which language is known for its simplicity and readability?",
        options: ["C++", "Python", "Java", "Assembly"],
        answer: "Python"
    },
    {
        question: "What does npm stand for?",
        options: ["Node Package Manager", "Network Package Manager", "New Project Manager", "Node Programming Module"],
        answer: "Node Package Manager"
    },
    {
        question: "Which database language is used to query data?",
        options: ["Python", "SQL", "JavaScript", "Ruby"],
        answer: "SQL"
    },
    {
        question: "What is the correct way to create a class in Python?",
        options: ["class MyClass():", "class MyClass {}", "Class MyClass:", "object MyClass()"],
        answer: "class MyClass():"
    },
    {
        question: "Which language is developed by Microsoft?",
        options: ["Java", "Python", "C#", "Go"],
        answer: "C#"
    },
    {
        question: "What does Git stand for?",
        options: ["Global Information Tracker", "Great Integration Tool", "Group Internet Transfer", "Graphical Interface Terminal"],
        answer: "Global Information Tracker"
    },
    {
        question: "Which of these is a template engine for Node.js?",
        options: ["EJS", "Jinja2", "Blade", "Twig"],
        answer: "EJS"
    },
    {
        question: "What is the correct syntax for an if statement in Python?",
        options: ["if (x > 5):", "if x > 5:", "if x > 5 then:", "if x > 5 {"],
        answer: "if x > 5:"
    },
    {
        question: "Which language is used for system programming?",
        options: ["Python", "JavaScript", "C", "Ruby"],
        answer: "C"
    },
    {
        question: "What does JSON stand for?",
        options: ["JavaScript Object Notation", "Java Serialization Object Name", "JavaScript Online Network", "Java Script Object Navigation"],
        answer: "JavaScript Object Notation"
    },
    {
        question: "Which framework is used with Python for web development?",
        options: ["Spring", "Django", "Laravel", "Express"],
        answer: "Django"
    },
    {
        question: "What is the correct way to return a value in a function?",
        options: ["return value;", "return (value);", "yield value;", "exit value;"],
        answer: "return value;"
    },
    {
        question: "Which language is used for machine learning?",
        options: ["Java", "Python", "C++", "JavaScript"],
        answer: "Python"
    },
    {
        question: "What does CLI stand for?",
        options: ["Command Line Interface", "Compiled Language Interface", "Client Library Interface", "Code Language Interpreter"],
        answer: "Command Line Interface"
    },
    {
        question: "Which of these is a NoSQL database?",
        options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"],
        answer: "MongoDB"
    },
    {
        question: "What is the correct syntax for creating a list in Python?",
        options: ["list = []", "list = {}", "list = ()", "list = <>"],
        answer: "list = []"
    },
    {
        question: "Which language is primarily used for game development?",
        options: ["Python", "Java", "C#", "Ruby"],
        answer: "C#"
    },
    {
        question: "What does REST stand for?",
        options: ["Representational State Transfer", "Remote Essential State Transfer", "Resource Essential System Transfer", "Representational Service Transfer"],
        answer: "Representational State Transfer"
    },
    {
        question: "Which of these is a static typing language?",
        options: ["Python", "JavaScript", "Java", "Ruby"],
        answer: "Java"
    },
    {
        question: "What is the correct way to create a dictionary in Python?",
        options: ["dict = {}", "dict = []", "dict = ()", "dict = <>"],
        answer: "dict = {}"
    },
    {
        question: "Which language is used for concurrent programming?",
        options: ["Python", "Go", "JavaScript", "Ruby"],
        answer: "Go"
    },
    {
        question: "What does DOM stand for?",
        options: ["Document Object Model", "Data Object Management", "Database Object Model", "Document Organization Module"],
        answer: "Document Object Model"
    },
    {
        question: "Which framework is used with JavaScript for backend development?",
        options: ["Django", "Flask", "Express", "Spring"],
        answer: "Express"
    },
    {
        question: "What is the correct syntax for a while loop in Python?",
        options: ["while (x > 5):", "while x > 5:", "while x > 5 {", "while [x > 5]:"],
        answer: "while x > 5:"
    },
    {
        question: "Which language is developed by Google?",
        options: ["Go", "Python", "Java", "C++"],
        answer: "Go"
    },
    {
        question: "What does HTTP stand for?",
        options: ["HyperText Transfer Protocol", "High Transfer Text Protocol", "Home Tool Transfer Protocol", "Hypertext Transmission Protocol"],
        answer: "HyperText Transfer Protocol"
    }
]
export default questions

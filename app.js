// ==========================================
// MS TECH - MAIN JAVASCRIPT
// ==========================================

// Get HTML elements by ID
const $ = id => document.getElementById(id);

// Display current year
if ($("year")) {
  $("year").textContent = new Date().getFullYear();
}

// ==========================================
// MOBILE NAVIGATION
// ==========================================

if ($("menuToggle") && $("mainNav")) {
  $("menuToggle").addEventListener("click", () => {
    $("mainNav").classList.toggle("open");
  });

  $("mainNav").querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      $("mainNav").classList.remove("open");
    });
  });
}

// ==========================================
// QUIZ ARENA - QUESTION BANK
// ==========================================

const bank = {
  Sports: [
    [
      "How many players are on a football team on the field?",
      ["9", "10", "11", "12"],
      2
    ],
    [
      "Which sport uses a bat and ball?",
      ["Football", "Cricket", "Hockey", "Swimming"],
      1
    ],
    [
      "How many rings are in the Olympic symbol?",
      ["4", "5", "6", "7"],
      1
    ],
    [
      "Which country won the first Cricket World Cup?",
      ["India", "Australia", "West Indies", "England"],
      2
    ],
    [
      "Which sport is played at Wimbledon?",
      ["Tennis", "Football", "Basketball", "Badminton"],
      0
    ]
  ],

  Movies: [
    [
      "Which industry is famous for Hindi movies?",
      ["Hollywood", "Bollywood", "Kollywood", "Sandalwood"],
      1
    ],
    [
      "Who directs a movie?",
      ["Director", "Editor", "Singer", "Viewer"],
      0
    ],
    [
      "What is a movie script?",
      ["A camera", "The written story and dialogue", "A ticket", "A poster"],
      1
    ],
    [
      "Which award is associated with Indian cinema?",
      ["Oscar", "Filmfare", "Grammy", "Pulitzer"],
      1
    ],
    [
      "What does CGI stand for?",
      [
        "Computer Generated Imagery",
        "Creative Graphic Internet",
        "Cinema Generated Images",
        "Computer General Interface"
      ],
      0
    ]
  ],

  Music: [
    [
      "Which instrument has black and white keys?",
      ["Guitar", "Piano", "Drum", "Flute"],
      1
    ],
    [
      "What is a person who sings called?",
      ["Dancer", "Singer", "Painter", "Actor"],
      1
    ],
    [
      "Which instrument usually has six strings?",
      ["Guitar", "Drum", "Piano", "Tabla"],
      0
    ],
    [
      "What is the speed of music called?",
      ["Tempo", "Volume", "Pitch", "Echo"],
      0
    ],
    [
      "Which device is commonly used to record sound?",
      ["Microphone", "Monitor", "Mouse", "Scanner"],
      0
    ]
  ],

  Science: [
    [
      "What is the chemical symbol for water?",
      ["CO2", "H2O", "O2", "NaCl"],
      1
    ],
    [
      "Which organ pumps blood around the body?",
      ["Brain", "Heart", "Lungs", "Kidney"],
      1
    ],
    [
      "What force pulls objects towards Earth?",
      ["Magnetism", "Gravity", "Friction", "Electricity"],
      1
    ],
    [
      "Which planet is closest to the Sun?",
      ["Venus", "Earth", "Mercury", "Mars"],
      2
    ],
    [
      "What is the boiling point of water at sea level?",
      ["50°C", "75°C", "100°C", "150°C"],
      2
    ]
  ]
};
// ==========================================
// QUIZ ARENA - REMAINING CATEGORIES
// ==========================================

Object.assign(bank, {

  Technology: [
    [
      "What does CPU stand for?",
      ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing Unit"],
      0
    ],
    [
      "Which device is used to store data?",
      ["Monitor", "Hard disk", "Keyboard", "Mouse"],
      1
    ],
    [
      "What does URL stand for?",
      ["Uniform Resource Locator", "Universal Record Link", "User Reference Link", "Uniform Read Language"],
      0
    ],
    [
      "Which is an operating system?",
      ["Python", "Windows", "HTML", "Google"],
      1
    ],
    [
      "What does Wi-Fi help us do?",
      ["Print documents", "Connect wirelessly to a network", "Charge a laptop", "Create folders"],
      1
    ]
  ],

  AI: [
    [
      "What does AI stand for?",
      ["Automatic Internet", "Artificial Intelligence", "Advanced Information", "Artificial Internet"],
      1
    ],
    [
      "Which is an example of AI?",
      ["Smart voice assistant", "Simple pencil", "Paper book", "Wall clock"],
      0
    ],
    [
      "What is machine learning?",
      ["Computer hardware", "Learning from data", "A web browser", "A keyboard"],
      1
    ],
    [
      "Which field helps computers understand human language?",
      ["NLP", "HTML", "CSS", "SQL"],
      0
    ],
    [
      "What is a chatbot?",
      ["A program that communicates with users", "A computer cable", "A storage device", "A printer"],
      0
    ]
  ],

  Nature: [
    [
      "Which is the largest animal on Earth?",
      ["Elephant", "Blue whale", "Giraffe", "Shark"],
      1
    ],
    [
      "What do plants absorb from the atmosphere?",
      ["Oxygen only", "Carbon dioxide", "Nitrogen only", "Hydrogen"],
      1
    ],
    [
      "Which gas do humans need to breathe?",
      ["Oxygen", "Carbon dioxide", "Helium", "Methane"],
      0
    ],
    [
      "What is the main source of energy for Earth?",
      ["Moon", "Sun", "Wind", "Ocean"],
      1
    ],
    [
      "Which part of a plant absorbs water?",
      ["Flower", "Leaf", "Root", "Fruit"],
      2
    ]
  ],

  Space: [
    [
      "Which planet is known as the Red Planet?",
      ["Venus", "Mars", "Jupiter", "Saturn"],
      1
    ],
    [
      "What is at the centre of our solar system?",
      ["Earth", "Moon", "Sun", "Mars"],
      2
    ],
    [
      "Which is Earth's natural satellite?",
      ["Sun", "Moon", "Venus", "Jupiter"],
      1
    ],
    [
      "Which planet is the largest in our solar system?",
      ["Earth", "Jupiter", "Mars", "Mercury"],
      1
    ],
    [
      "What is the name of our galaxy?",
      ["Andromeda", "Milky Way", "Whirlpool", "Sombrero"],
      1
    ]
  ],

  History: [
    [
      "Who was the first Prime Minister of India?",
      ["Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel", "Subhas Chandra Bose"],
      1
    ],
    [
      "In which year did India become independent?",
      ["1945", "1947", "1950", "1952"],
      1
    ],
    [
      "Who is known as the Father of the Nation in India?",
      ["Jawaharlal Nehru", "Mahatma Gandhi", "B. R. Ambedkar", "Bhagat Singh"],
      1
    ],
    [
      "Where is the Taj Mahal located?",
      ["Delhi", "Mumbai", "Agra", "Jaipur"],
      2
    ],
    [
      "Who was the first President of India?",
      ["Dr. Rajendra Prasad", "A. P. J. Abdul Kalam", "S. Radhakrishnan", "Zakir Husain"],
      0
    ]
  ],

  "General Knowledge": [
    [
      "What is the capital of India?",
      ["Mumbai", "New Delhi", "Bengaluru", "Chennai"],
      1
    ],
    [
      "What is the national animal of India?",
      ["Lion", "Tiger", "Elephant", "Peacock"],
      1
    ],
    [
      "How many days are there in a leap year?",
      ["365", "366", "364", "360"],
      1
    ],
    [
      "Which is the largest ocean in the world?",
      ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean", "Arctic Ocean"],
      2
    ],
    [
      "What is the currency of Japan?",
      ["Dollar", "Yen", "Euro", "Rupee"],
      1
    ]
  ]

});
// ==========================================
// QUIZ ARENA - COMPLETE FUNCTIONALITY
// ==========================================

let quiz = {
    questions: [],
    index: 0,
    score: 0,
    answered: false
};

// Start Quiz
if ($("startQuiz")) {

    $("startQuiz").addEventListener("click", () => {

        const category = $("quizCategory").value;

        let selectedQuestions = [];

        // All categories
        if (category.toLowerCase() === "all") {

            selectedQuestions = Object.values(bank).flat();

        } else {

            const matchedCategory = Object.keys(bank).find(
                key => key.toLowerCase() === category.toLowerCase()
            );

            if (matchedCategory) {
                selectedQuestions = bank[matchedCategory];
            }

        }

        if (selectedQuestions.length === 0) {

            alert("No questions available for this category.");
            return;

        }

        // Shuffle questions
        quiz.questions = [...selectedQuestions].sort(
            () => Math.random() - 0.5
        );

        quiz.index = 0;
        quiz.score = 0;
        quiz.answered = false;

        $("quizArea").classList.remove("empty");

        showQuestion();

    });

}


// Display Question
function showQuestion() {

    const area = $("quizArea");

    const question = quiz.questions[quiz.index];

    if (!question) return;

    area.innerHTML = "";

    // Progress
    const progress = document.createElement("p");

    progress.textContent =
        `QUESTION ${quiz.index + 1} / ${quiz.questions.length}`;

    progress.style.color = "#b7ff32";

    // Score
    const score = document.createElement("p");

    score.textContent = `SCORE: ${quiz.score}`;

    score.style.color = "#b7ff32";

    // Question
    const heading = document.createElement("h2");

    heading.textContent = question[0];

    // Options
    const options = document.createElement("div");

    options.style.display = "grid";
    options.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
    options.style.gap = "12px";
    options.style.marginTop = "20px";

    const feedback = document.createElement("p");

    feedback.style.marginTop = "20px";

    feedback.setAttribute("aria-live", "polite");

    const labels = ["A", "B", "C", "D"];

    // Create options
    question[1].forEach((option, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "answer-option";

        button.style.background = "#050505";
        button.style.color = "#ffffff";
        button.style.border = "1px solid #b7ff32";
        button.style.borderRadius = "9px";
        button.style.padding = "15px";
        button.style.minHeight = "60px";
        button.style.textAlign = "left";
        button.style.cursor = "pointer";

        const label = document.createElement("strong");

        label.textContent = labels[index] + ". ";
        label.style.color = "#b7ff32";

        button.appendChild(label);
        button.appendChild(document.createTextNode(option));

        button.addEventListener("click", () => {

            if (quiz.answered) return;

            quiz.answered = true;

            const correctAnswer = question[2];

            if (index === correctAnswer) {

                quiz.score++;

                feedback.textContent =
                    "🙌🎉 Correct! Excellent work!";

                feedback.style.color = "#b7ff32";

            } else {

                feedback.textContent =
                    `🚫😔 Incorrect! Correct answer: ${labels[correctAnswer]}. ${question[1][correctAnswer]}`;

                feedback.style.color = "#ff4444";

            }

            score.textContent = `SCORE: ${quiz.score}`;

            options.querySelectorAll("button").forEach(
                (answerButton, i) => {

                    answerButton.disabled = true;

                    if (i === correctAnswer) {

                        answerButton.style.border =
                            "2px solid #b7ff32";

                    }

                    if (i === index && i !== correctAnswer) {

                        answerButton.style.border =
                            "2px solid #ff4444";

                    }

                }
            );

            nextButton.disabled = false;

        });

        options.appendChild(button);

    });

    // Next button
    const nextButton = document.createElement("button");

    nextButton.className = "button";
    nextButton.textContent = "Next Question →";
    nextButton.disabled = true;

    nextButton.style.marginTop = "20px";
    nextButton.style.display = "block";
    nextButton.style.marginLeft = "auto";

    nextButton.addEventListener("click", () => {

        quiz.index++;

        if (quiz.index < quiz.questions.length) {

            quiz.answered = false;

            showQuestion();

        } else {

            showQuizResult();

        }

    });

    // Add everything to quiz area
    area.appendChild(progress);
    area.appendChild(score);
    area.appendChild(heading);
    area.appendChild(options);
    area.appendChild(feedback);
    area.appendChild(nextButton);

}


// Quiz Result
function showQuizResult() {

    const area = $("quizArea");

    area.innerHTML = "";

    const heading = document.createElement("h2");

    heading.textContent = "🎉 Quiz Completed!";

    const result = document.createElement("h3");

    result.textContent =
        `Your Final Score: ${quiz.score} / ${quiz.questions.length}`;

    result.style.color = "#b7ff32";

    const restart = document.createElement("button");

    restart.className = "button";
    restart.textContent = "Play Again";

    restart.addEventListener("click", () => {

        $("startQuiz").click();

    });

    area.appendChild(heading);
    area.appendChild(result);
    area.appendChild(restart);

}
// ==========================================
// SST - SOFT SKILLS TRAINING
// ==========================================

const brainBank = {

  "Critical Thinking": [
    [
      "What is critical thinking?",
      ["Memorising everything", "Analysing information carefully", "Guessing answers", "Avoiding problems"],
      1
    ],
    [
      "What should you do before making a decision?",
      ["Ignore facts", "Think about available information", "Follow everyone", "Decide randomly"],
      1
    ],
    [
      "Which skill helps identify problems?",
      ["Critical thinking", "Sleeping", "Guessing", "Avoiding"],
      0
    ],
    [
      "What is the best way to evaluate information?",
      ["Believe everything", "Check reliable sources", "Ignore evidence", "Follow rumours"],
      1
    ],
    [
      "Why should we question assumptions?",
      ["To create confusion", "To understand facts better", "To waste time", "To avoid learning"],
      1
    ],
    [
      "What is evidence?",
      ["A random guess", "Information supporting a claim", "An opinion only", "A rumour"],
      1
    ],
    [
      "What should you do when information conflicts?",
      ["Ignore both", "Compare reliable evidence", "Choose randomly", "Stop thinking"],
      1
    ],
    [
      "Which approach improves critical thinking?",
      ["Asking meaningful questions", "Avoiding questions", "Copying answers", "Making assumptions"],
      0
    ],
    [
      "What is logical reasoning?",
      ["Thinking using facts and logic", "Guessing without facts", "Following emotions only", "Avoiding decisions"],
      0
    ],
    [
      "What is the goal of critical thinking?",
      ["To argue with everyone", "To make well-reasoned judgments", "To memorise opinions", "To avoid responsibility"],
      1
    ]
  ],

  "Logical Reasoning": [
    [
      "What is logical reasoning?",
      ["Thinking systematically", "Guessing randomly", "Ignoring facts", "Copying others"],
      0
    ],
    [
      "Which comes next: 2, 4, 6, 8, ?",
      ["9", "10", "11", "12"],
      1
    ],
    [
      "If all roses are flowers, what are roses?",
      ["Animals", "Flowers", "Trees", "Birds"],
      1
    ],
    [
      "Which number is different: 2, 4, 6, 9, 8?",
      ["2", "4", "9", "8"],
      2
    ],
    [
      "If today is Monday, what day comes after two days?",
      ["Tuesday", "Wednesday", "Thursday", "Friday"],
      1
    ],
    [
      "Complete the pattern: 5, 10, 15, 20, ?",
      ["22", "25", "30", "35"],
      1
    ],
    [
      "Which is the opposite of increase?",
      ["Grow", "Decrease", "Expand", "Improve"],
      1
    ],
    [
      "If A is taller than B and B is taller than C, who is tallest?",
      ["A", "B", "C", "Cannot say"],
      0
    ],
    [
      "Which shape has three sides?",
      ["Square", "Triangle", "Circle", "Rectangle"],
      1
    ],
    [
      "What helps solve logical problems?",
      ["Step-by-step thinking", "Random guessing", "Ignoring details", "Rushing"],
      0
    ]
  ],

  "Problem Solving": [
    [
      "What is the first step in solving a problem?",
      ["Understand the problem", "Ignore it", "Blame someone", "Guess the answer"],
      0
    ],
    [
      "What should you do when your first solution fails?",
      ["Give up", "Try another approach", "Ignore the problem", "Blame others"],
      1
    ],
    [
      "What is brainstorming?",
      ["Generating ideas", "Avoiding ideas", "Copying work", "Stopping discussion"],
      0
    ],
    [
      "Why is planning important?",
      ["It wastes time", "It provides direction", "It creates confusion", "It avoids responsibility"],
      1
    ],
    [
      "What is the best way to solve a complex problem?",
      ["Break it into smaller parts", "Ignore details", "Rush immediately", "Avoid teamwork"],
      0
    ],
    [
      "What should you do after solving a problem?",
      ["Check the result", "Forget everything", "Create another problem", "Ignore the outcome"],
      0
    ],
    [
      "Which skill helps find different solutions?",
      ["Creativity", "Carelessness", "Procrastination", "Anger"],
      0
    ],
    [
      "What is a root cause?",
      ["The main reason behind a problem", "A temporary solution", "A random idea", "A final result"],
      0
    ],
    [
      "Why should solutions be evaluated?",
      ["To check their effectiveness", "To waste time", "To avoid action", "To create confusion"],
      0
    ],
    [
      "What is an effective problem solver?",
      ["Someone who analyses and takes action", "Someone who ignores problems", "Someone who blames others", "Someone who avoids decisions"],
      0
    ]
  ],

  "Decision Making": [
    [
      "What is decision making?",
      ["Choosing between alternatives", "Avoiding choices", "Copying others", "Guessing randomly"],
      0
    ],
    [
      "What should you consider before making a decision?",
      ["Possible outcomes", "Only opinions", "Rumours", "Nothing"],
      0
    ],
    [
      "What is a priority?",
      ["Something important", "Something unnecessary", "A random activity", "A distraction"],
      0
    ],
    [
      "Why should decisions be based on facts?",
      ["To improve accuracy", "To create confusion", "To avoid thinking", "To waste time"],
      0
    ],
    [
      "What is the result of poor decision making?",
      ["Better planning", "Possible negative outcomes", "Guaranteed success", "No consequences"],
      1
    ],
    [
      "What does evaluating alternatives mean?",
      ["Comparing available choices", "Ignoring choices", "Avoiding responsibility", "Choosing randomly"],
      0
    ],
    [
      "Which skill supports good decision making?",
      ["Critical thinking", "Carelessness", "Procrastination", "Guessing"],
      0
    ],
    [
      "What should you do after making a decision?",
      ["Take appropriate action", "Ignore it", "Avoid responsibility", "Forget the plan"],
      0
    ],
    [
      "Why is time management useful in decision making?",
      ["It helps meet deadlines", "It creates delays", "It avoids planning", "It removes choices"],
      0
    ],
    [
      "What is a responsible decision?",
      ["A choice made after considering consequences", "A random choice", "A copied choice", "An uninformed choice"],
      0
    ]
  ],

  "Creative Thinking": [
    [
      "What is creative thinking?",
      ["Developing new ideas", "Copying everything", "Avoiding questions", "Following routines only"],
      0
    ],
    [
      "Which activity encourages creativity?",
      ["Brainstorming", "Ignoring ideas", "Avoiding challenges", "Memorising only"],
      0
    ],
    [
      "What is innovation?",
      ["Introducing useful new ideas", "Repeating mistakes", "Avoiding changes", "Ignoring problems"],
      0
    ],
    [
      "Why is creativity important?",
      ["It helps find new solutions", "It stops learning", "It creates unnecessary problems", "It avoids teamwork"],
      0
    ],
    [
      "What encourages creative thinking?",
      ["Curiosity", "Fear of questions", "Avoiding learning", "Copying answers"],
      0
    ],
    [
      "What is brainstorming used for?",
      ["Generating different ideas", "Stopping discussion", "Avoiding solutions", "Rejecting all ideas"],
      0
    ],
    [
      "Which is an example of creative thinking?",
      ["Finding a new way to solve a problem", "Repeating the same mistake", "Ignoring feedback", "Avoiding challenges"],
      0
    ],
    [
      "How can creativity improve?",
      ["By practising and exploring", "By avoiding new experiences", "By refusing feedback", "By copying others"],
      0
    ],
    [
      "What does thinking outside the box mean?",
      ["Considering different approaches", "Following one method only", "Avoiding ideas", "Ignoring evidence"],
      0
    ],
    [
      "What is the purpose of creative problem solving?",
      ["Finding useful and original solutions", "Creating confusion", "Avoiding decisions", "Repeating problems"],
      0
    ]
  ]

};
// ==========================================
// SST - ADDITIONAL 4 CATEGORIES
// ==========================================

Object.assign(brainBank, {

  "Time Management": [
    ["What is time management?", ["Using time effectively", "Wasting time", "Avoiding work", "Delaying tasks"], 0],
    ["What should you do first when planning your day?", ["Set priorities", "Play games", "Ignore deadlines", "Avoid planning"], 0],
    ["What is a deadline?", ["The final time to complete a task", "A holiday", "A meeting place", "A break"], 0],
    ["Which tool helps organize tasks?", ["To-do list", "Random notes", "Social media", "Games"], 0],
    ["What is procrastination?", ["Delaying important tasks", "Completing tasks early", "Planning work", "Managing time"], 0],
    ["Why should you prioritize tasks?", ["To complete important work first", "To avoid work", "To waste time", "To create confusion"], 0],
    ["What is multitasking?", ["Doing multiple tasks at once", "Doing no work", "Sleeping", "Avoiding deadlines"], 0],
    ["What helps reduce distractions?", ["Focusing on one task", "Checking notifications constantly", "Avoiding schedules", "Delaying work"], 0],
    ["Why are breaks important?", ["They help refresh the mind", "They waste all time", "They stop learning", "They create delays"], 0],
    ["What is a good time-management habit?", ["Planning tasks in advance", "Ignoring deadlines", "Postponing everything", "Working without priorities"], 0]
  ],

  "Collaboration & Teamwork": [
    ["What is teamwork?", ["Working together toward a common goal", "Working against others", "Avoiding communication", "Working without a goal"], 0],
    ["What is collaboration?", ["Sharing ideas and working together", "Ignoring teammates", "Avoiding discussions", "Working separately always"], 0],
    ["Why is trust important in a team?", ["It improves cooperation", "It creates confusion", "It stops communication", "It wastes time"], 0],
    ["What should you do when a teammate needs help?", ["Offer support", "Ignore them", "Blame them", "Avoid them"], 0],
    ["What is a team leader's responsibility?", ["Guide and support the team", "Control everything unfairly", "Ignore members", "Stop teamwork"], 0],
    ["How should disagreements be handled?", ["Discuss respectfully", "Start arguments", "Ignore everyone", "Blame others"], 0],
    ["What makes a team successful?", ["Cooperation and communication", "Competition within the team", "Lack of planning", "Ignoring responsibilities"], 0],
    ["Why should team members share ideas?", ["To find better solutions", "To create problems", "To avoid work", "To stop discussions"], 0],
    ["What does responsibility mean in teamwork?", ["Completing your assigned tasks", "Blaming others", "Avoiding duties", "Ignoring deadlines"], 0],
    ["What is the benefit of teamwork?", ["Combining different skills", "Reducing cooperation", "Avoiding ideas", "Creating isolation"], 0]
  ],

  "Communication Skills": [
    ["What is effective communication?", ["Sharing information clearly", "Speaking without listening", "Ignoring others", "Using confusing words"], 0],
    ["What is active listening?", ["Paying attention to the speaker", "Interrupting constantly", "Ignoring the speaker", "Changing the topic"], 0],
    ["Which is an example of non-verbal communication?", ["Body language", "Email text", "Written report", "Printed document"], 0],
    ["Why is eye contact useful?", ["It can show attention", "It stops communication", "It creates confusion", "It replaces listening"], 0],
    ["What should you do when someone is speaking?", ["Listen carefully", "Interrupt repeatedly", "Ignore them", "Use your phone"], 0],
    ["What makes an email professional?", ["Clear and polite language", "Unclear sentences", "Rude words", "No subject"], 0],
    ["What is feedback?", ["Information about performance", "A random argument", "A distraction", "An unrelated topic"], 0],
    ["Why should communication be clear?", ["To avoid misunderstandings", "To create confusion", "To waste time", "To avoid teamwork"], 0],
    ["What is written communication?", ["Sending information through writing", "Speaking face to face", "Using gestures only", "Listening silently"], 0],
    ["How should you respond to feedback?", ["Listen and learn", "Become defensive immediately", "Ignore everything", "Blame others"], 0]
  ],

  "Leadership Skills": [
    ["What is leadership?", ["Guiding and motivating people", "Controlling everyone", "Avoiding responsibility", "Ignoring goals"], 0],
    ["What is a good quality of a leader?", ["Honesty", "Carelessness", "Unfairness", "Irresponsibility"], 0],
    ["Why is decision making important for leaders?", ["It helps guide the team", "It creates confusion", "It avoids responsibility", "It stops progress"], 0],
    ["What should a leader do when a team faces a problem?", ["Help find a solution", "Blame everyone", "Ignore the issue", "Leave the team"], 0],
    ["What is delegation?", ["Assigning tasks to team members", "Doing nothing", "Avoiding responsibility", "Ignoring tasks"], 0],
    ["Why should leaders communicate clearly?", ["To provide direction", "To confuse members", "To avoid teamwork", "To stop progress"], 0],
    ["What is motivation?", ["Encouraging people to achieve goals", "Discouraging people", "Avoiding work", "Creating fear"], 0],
    ["How should a leader handle mistakes?", ["Learn and improve", "Hide every mistake", "Blame others", "Ignore the problem"], 0],
    ["What is accountability?", ["Taking responsibility for actions", "Avoiding duties", "Blaming others", "Ignoring results"], 0],
    ["What makes a leader effective?", ["Communication, responsibility and teamwork", "Anger and unfairness", "Ignoring feedback", "Avoiding decisions"], 0]
  ]

});
// ==========================================
// CODING LAB - INTERACTIVE LEARNING SYSTEM
// ==========================================

const lessons = {

    HTML: {
        Beginner: {
            title: "HTML Fundamentals",
            introduction: "HTML stands for HyperText Markup Language. It creates the structure of webpages.",
            topics: [
                {
                    title: "Introduction to HTML",
                    content: "HTML is used to create the structure of websites.",
                    code: `<!DOCTYPE html>
<html>
<head>
    <title>My Website</title>
</head>
<body>
    <h1>Hello World</h1>
    <p>Welcome to MS TECH</p>
</body>
</html>`,
                    lines: [
                        "DOCTYPE declares HTML5.",
                        "html contains the webpage.",
                        "head contains webpage information.",
                        "title sets the browser tab title.",
                        "body contains visible content.",
                        "h1 creates a main heading.",
                        "p creates a paragraph."
                    ],
                    output: "Hello World\nWelcome to MS TECH",
                    practice: "Create a webpage with your name as a heading."
                },
                {
                    title: "HTML Headings and Paragraphs",
                    content: "HTML provides six heading levels, from h1 to h6.",
                    code: `<h1>Main Heading</h1>
<h2>Second Heading</h2>
<h3>Third Heading</h3>
<p>This is a paragraph.</p>`,
                    lines: [
                        "h1 creates the largest heading.",
                        "h2 creates a second-level heading.",
                        "h3 creates a third-level heading.",
                        "p creates a paragraph."
                    ],
                    output: "A webpage with three headings and one paragraph.",
                    practice: "Create a webpage with one heading and two paragraphs."
                }
            ]
        },

        Intermediate: {
            title: "HTML Intermediate",
            introduction: "Learn links, images, lists and forms.",
            topics: [{
                title: "Links and Images",
                content: "Links connect webpages and images display pictures.",
                code: `<a href="https://example.com">Visit Website</a>

<img src="photo.jpg" alt="Sample Photo">`,
                lines: [
                    "a creates a hyperlink.",
                    "href specifies the link destination.",
                    "img displays an image.",
                    "src specifies the image location.",
                    "alt provides alternative text."
                ],
                output: "A clickable link and an image.",
                practice: "Create a webpage with one link and one image."
            }]
        },

        Advanced: {
            title: "Advanced HTML",
            introduction: "Learn semantic HTML and modern webpage structure.",
            topics: [{
                title: "Semantic HTML",
                content: "Semantic tags describe the purpose of webpage sections.",
                code: `<header>MS TECH</header>
<nav>Home | About</nav>
<main>
    <section>
        <h2>About Us</h2>
        <p>Learn and build.</p>
    </section>
</main>
<footer>Copyright MS TECH</footer>`,
                lines: [
                    "header represents introductory content.",
                    "nav contains navigation links.",
                    "main contains the main content.",
                    "section groups related content.",
                    "footer contains closing information."
                ],
                output: "A webpage with meaningful sections.",
                practice: "Create a portfolio using semantic HTML tags."
            }]
        }
    },

    CSS: {
        Beginner: {
            title: "CSS Fundamentals",
            introduction: "CSS stands for Cascading Style Sheets. It controls webpage appearance.",
            topics: [{
                title: "Your First CSS",
                content: "CSS styles HTML elements using selectors and properties.",
                code: `body {
    background-color: black;
    color: white;
    font-family: Arial;
}

h1 {
    color: lime;
}`,
                lines: [
                    "body selects the webpage body.",
                    "background-color changes the background.",
                    "color changes text colour.",
                    "font-family changes the font.",
                    "h1 selects main headings."
                ],
                output: "Black background with white text and green headings.",
                practice: "Create a black webpage with a green heading."
            }]
        },

        Intermediate: {
            title: "CSS Intermediate",
            introduction: "Learn selectors, spacing and Flexbox.",
            topics: [{
                title: "CSS Box Model",
                content: "The box model contains content, padding, border and margin.",
                code: `.card {
    width: 250px;
    padding: 20px;
    border: 2px solid lime;
    margin: 15px;
}`,
                lines: [
                    "width sets element width.",
                    "padding creates inner spacing.",
                    "border creates an outline.",
                    "margin creates outer spacing."
                ],
                output: "A card with spacing and a green border.",
                practice: "Create a card with padding, margin and border."
            }]
        },

        Advanced: {
            title: "Advanced CSS",
            introduction: "Learn Grid and responsive layouts.",
            topics: [{
                title: "CSS Grid",
                content: "CSS Grid creates layouts using rows and columns.",
                code: `.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}`,
                lines: [
                    "display: grid activates CSS Grid.",
                    "grid-template-columns defines columns.",
                    "repeat(3, 1fr) creates three equal columns.",
                    "gap creates spacing."
                ],
                output: "A layout with three equal columns.",
                practice: "Create a three-column card layout."
            }]
        }
    },

    JavaScript: {
        Beginner: {
            title: "JavaScript Fundamentals",
            introduction: "JavaScript makes webpages interactive.",
            topics: [{
                title: "Variables",
                content: "Variables store information.",
                code: `let name = "Student";
const age = 18;

console.log(name);
console.log(age);`,
                lines: [
                    "let creates a variable.",
                    "const creates a variable that cannot be reassigned.",
                    "console.log displays information."
                ],
                output: "Student\n18",
                practice: "Create variables for your name and favourite subject."
            }]
        },

        Intermediate: {
            title: "JavaScript Intermediate",
            introduction: "Learn functions and reusable code.",
            topics: [{
                title: "Functions",
                content: "Functions are reusable blocks of code.",
                code: `function greet(name) {
    return "Welcome " + name;
}

console.log(greet("Student"));`,
                lines: [
                    "function defines a function.",
                    "name is a parameter.",
                    "return sends back a result.",
                    "The function call executes it."
                ],
                output: "Welcome Student",
                practice: "Create a function that adds two numbers."
            }]
        },

        Advanced: {
            title: "Advanced JavaScript",
            introduction: "Learn classes and object-oriented programming.",
            topics: [{
                title: "JavaScript Classes",
                content: "Classes provide a structure for creating objects.",
                code: `class Student {
    constructor(name) {
        this.name = name;
    }

    introduce() {
        return "Hello " + this.name;
    }
}

const student = new Student("Alex");
console.log(student.introduce());`,
                lines: [
                    "class defines a class.",
                    "constructor initializes an object.",
                    "this refers to the current object.",
                    "introduce is a method.",
                    "new creates an object."
                ],
                output: "Hello Alex",
                practice: "Create a Car class with brand and model properties."
            }]
        }
    },

    Python: {
        Beginner: {
            title: "Python Fundamentals",
            introduction: "Python is a beginner-friendly language used in AI, automation and software development.",
            topics: [
                {
                    title: "Introduction to Python",
                    content: "The print() function displays information.",
                    code: `print("Hello World")
print("Welcome to MS TECH")`,
                    lines: [
                        "print() displays information.",
                        "Text is written inside quotation marks.",
                        "Each print statement produces output."
                    ],
                    output: "Hello World\nWelcome to MS TECH",
                    practice: "Write a program that displays your name."
                },
                {
                    title: "Variables and Data Types",
                    content: "Variables store values such as text and numbers.",
                    code: `name = "Student"
age = 18
marks = 85.5
is_student = True

print(name)
print(age)
print(marks)
print(is_student)`,
                    lines: [
                        "name stores a string.",
                        "age stores an integer.",
                        "marks stores a float.",
                        "is_student stores a Boolean value."
                    ],
                    output: "Student\n18\n85.5\nTrue",
                    practice: "Create variables for your name, age and marks."
                }
            ]
        },

        Intermediate: {
            title: "Python Intermediate",
            introduction: "Learn conditions, loops and functions.",
            topics: [
                {
                    title: "If and Else",
                    content: "Conditional statements help programs make decisions.",
                    code: `marks = 75

if marks >= 40:
    print("Pass")
else:
    print("Fail")`,
                    lines: [
                        "marks stores the score.",
                        "if checks a condition.",
                        ">= means greater than or equal to.",
                        "else handles the alternative.",
                        "Indentation defines code blocks."
                    ],
                    output: "Pass",
                    practice: "Write a program to check whether a number is positive or negative."
                },
                {
                    title: "Loops",
                    content: "Loops repeat instructions.",
                    code: `for number in range(1, 6):
    print(number)`,
                    lines: [
                        "for starts a loop.",
                        "range(1, 6) generates numbers from 1 to 5.",
                        "print displays each number."
                    ],
                    output: "1\n2\n3\n4\n5",
                    practice: "Print numbers from 1 to 10."
                }
            ]
        },

        Advanced: {
            title: "Advanced Python",
            introduction: "Learn object-oriented programming.",
            topics: [{
                title: "Classes and Objects",
                content: "Classes define objects containing data and methods.",
                code: `class Student:
    def __init__(self, name):
        self.name = name

    def introduce(self):
        print("Hello", self.name)

student = Student("Alex")
student.introduce()`,
                lines: [
                    "class defines a class.",
                    "__init__ initializes an object.",
                    "self refers to the current object.",
                    "introduce is a method.",
                    "Student() creates an object."
                ],
                output: "Hello Alex",
                practice: "Create an Employee class with name and salary properties."
            }]
        }
    },

    C: {
        Beginner: {
            title: "C Programming Fundamentals",
            introduction: "C is a general-purpose programming language.",
            topics: [{
                title: "First C Program",
                content: "A C program commonly starts from the main function.",
                code: `#include <stdio.h>

int main() {
    printf("Hello World");
    return 0;
}`,
                lines: [
                    "#include includes standard input/output functions.",
                    "int main() is the main function.",
                    "printf displays output.",
                    "return 0 indicates successful completion."
                ],
                output: "Hello World",
                practice: "Write a C program to display your name."
            }]
        },

        Intermediate: {
            title: "C Intermediate",
            introduction: "Learn conditions and loops.",
            topics: [{
                title: "If and Else",
                content: "Conditions allow programs to make decisions.",
                code: `#include <stdio.h>

int main() {
    int marks = 75;

    if (marks >= 40) {
        printf("Pass");
    } else {
        printf("Fail");
    }

    return 0;
}`,
                lines: [
                    "int declares an integer.",
                    "if checks a condition.",
                    ">= compares values.",
                    "else handles the alternative.",
                    "printf displays the result."
                ],
                output: "Pass",
                practice: "Write a C program to check even or odd."
            }]
        },

        Advanced: {
            title: "Advanced C",
            introduction: "Learn pointers and memory concepts.",
            topics: [{
                title: "Pointers",
                content: "A pointer stores the memory address of another variable.",
                code: `#include <stdio.h>

int main() {
    int number = 10;
    int *ptr = &number;

    printf("%d", *ptr);

    return 0;
}`,
                lines: [
                    "number stores an integer.",
                    "int *ptr declares a pointer.",
                    "&number obtains its address.",
                    "*ptr accesses the stored value."
                ],
                output: "10",
                practice: "Create a pointer and display the value of a variable."
            }]
        }
    },

    "C++": {
        Beginner: {
            title: "C++ Fundamentals",
            introduction: "C++ supports procedural and object-oriented programming.",
            topics: [{
                title: "First C++ Program",
                content: "cout displays output.",
                code: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello World";
    return 0;
}`,
                lines: [
                    "#include <iostream> includes input/output tools.",
                    "using namespace std allows standard names.",
                    "int main() is the main function.",
                    "cout displays output.",
                    "return 0 ends the program."
                ],
                output: "Hello World",
                practice: "Write a C++ program to display your name."
            }]
        },

        Intermediate: {
            title: "C++ Intermediate",
            introduction: "Learn conditions and loops.",
            topics: [{
                title: "If and Else",
                content: "Conditional statements help make decisions.",
                code: `#include <iostream>
using namespace std;

int main() {
    int marks = 75;

    if (marks >= 40) {
        cout << "Pass";
    } else {
        cout << "Fail";
    }

    return 0;
}`,
                lines: [
                    "int declares an integer.",
                    "if checks a condition.",
                    ">= compares values.",
                    "else runs when the condition is false.",
                    "cout displays output."
                ],
                output: "Pass",
                practice: "Write a C++ program to find the largest of two numbers."
            }]
        },

        Advanced: {
            title: "Advanced C++",
            introduction: "Learn object-oriented programming.",
            topics: [{
                title: "Classes and Objects",
                content: "A class defines properties and methods. An object is created from a class.",
                code: `#include <iostream>
using namespace std;

class Student {
public:
    string name;

    void introduce() {
        cout << "Hello " << name;
    }
};

int main() {
    Student s;
    s.name = "Alex";
    s.introduce();

    return 0;
}`,
                lines: [
                    "class defines a class.",
                    "public makes members accessible.",
                    "string stores text.",
                    "introduce is a member function.",
                    "Student s creates an object."
                ],
                output: "Hello Alex",
                practice: "Create a Car class with a brand property."
            }]
        }
    },

    Java: {
        Beginner: {
            title: "Java Fundamentals",
            introduction: "Java is an object-oriented programming language.",
            topics: [{
                title: "First Java Program",
                content: "Java programs use classes and the main method.",
                code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}`,
                lines: [
                    "public class Main declares a class.",
                    "main is the program entry point.",
                    "String[] args receives command-line arguments.",
                    "System.out.println displays output."
                ],
                output: "Hello World",
                practice: "Write a Java program that displays your name."
            }]
        },

        Intermediate: {
            title: "Java Intermediate",
            introduction: "Learn conditions and loops.",
            topics: [{
                title: "If and Else",
                content: "Conditional statements execute code based on conditions.",
                code: `public class Main {
    public static void main(String[] args) {
        int marks = 75;

        if (marks >= 40) {
            System.out.println("Pass");
        } else {
            System.out.println("Fail");
        }
    }
}`,
                lines: [
                    "int declares an integer.",
                    "if checks a condition.",
                    ">= compares values.",
                    "else handles the alternative.",
                    "println displays output."
                ],
                output: "Pass",
                practice: "Write a Java program to check even or odd."
            }]
        },

        Advanced: {
            title: "Advanced Java",
            introduction: "Learn classes and object-oriented programming.",
            topics: [{
                title: "Classes and Objects",
                content: "Classes define the structure of objects.",
                code: `class Student {
    String name;

    Student(String name) {
        this.name = name;
    }

    void introduce() {
        System.out.println("Hello " + name);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Alex");
        s.introduce();
    }
}`,
                lines: [
                    "class defines a class.",
                    "String stores text.",
                    "Student(String name) is a constructor.",
                    "this.name refers to the object's property.",
                    "new creates an object."
                ],
                output: "Hello Alex",
                practice: "Create an Employee class with a name property."
            }]
        }
    }
};


// ==========================================
// CODING LAB - DISPLAY LESSONS
// ==========================================

function escapeLessonHTML(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


function renderLesson() {

    const language = $("languageSelect")?.value;
    const level = $("codingLevel")?.value;
    const panel = $("lessonPanel");

    if (!panel) return;

    const lesson = lessons[language]?.[level];

    if (!lesson) {
        panel.innerHTML = "<p>Lesson not available.</p>";
        return;
    }

    panel.innerHTML = `
        <div class="coding-lesson">

            <h2>${escapeLessonHTML(lesson.title)}</h2>

            <p>${escapeLessonHTML(lesson.introduction)}</p>

            ${lesson.topics.map((topic, index) => `
                <article class="lesson-card">

                    <h3>${index + 1}. ${escapeLessonHTML(topic.title)}</h3>

                    <p>${escapeLessonHTML(topic.content)}</p>

                    <h4>Example Code</h4>

                    <pre><code>${escapeLessonHTML(topic.code)}</code></pre>

                    <h4>Important Lines Explained</h4>

                    <ul>
                        ${topic.lines.map(line => `
                            <li>${escapeLessonHTML(line)}</li>
                        `).join("")}
                    </ul>

                    <h4>Expected Output</h4>

                    <pre><code>${escapeLessonHTML(topic.output)}</code></pre>

                    <div class="practice-box">
                        <h4>Practice Task</h4>
                        <p>${escapeLessonHTML(topic.practice)}</p>
                    </div>

                </article>
            `).join("")}

        </div>
    `;

    panel.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// ==========================================
// START LEARNING BUTTON
// ==========================================

if ($("startLearning")) {
    $("startLearning").addEventListener("click", renderLesson);
}
// ==========================================
// STUDY HUB - EDUCATION LEVEL, COURSE & SUBJECT
// ==========================================

(() => {

    const studyCourses = {
        School: [
            "Class 10",
            "Class 11",
            "Class 12"
        ],

        UG: [
            "BCA",
            "BBA",
            "B.Sc",
            "B.Com",
            "B.Tech"
        ],

        PG: [
            "MCA",
            "MBA",
            "M.Sc",
            "M.Com"
        ],

        Other: [
            "CSC"
        ]
    };

    const studySubjects = {
        "Class 10": [
            "English",
            "Mathematics",
            "Science",
            "Social Science",
            "Computer Science"
        ],

        "Class 11": [
            "English",
            "Mathematics",
            "Physics",
            "Chemistry",
            "Biology",
            "Computer Science",
            "Accountancy",
            "Business Studies",
            "Economics"
        ],

        "Class 12": [
            "English",
            "Mathematics",
            "Physics",
            "Chemistry",
            "Biology",
            "Computer Science",
            "Accountancy",
            "Business Studies",
            "Economics"
        ],

        BCA: [
            "Programming in C",
            "Programming in C++",
            "Python Programming",
            "Java Programming",
            "Database Management System",
            "Computer Networks",
            "Operating Systems",
            "Data Structures",
            "Web Development"
        ],

        BBA: [
            "Principles of Management",
            "Business Economics",
            "Financial Accounting",
            "Marketing Management",
            "Human Resource Management",
            "Business Communication",
            "Business Statistics"
        ],

        "B.Sc": [
            "Mathematics",
            "Physics",
            "Chemistry",
            "Computer Science",
            "Statistics",
            "Biology"
        ],

        "B.Com": [
            "Financial Accounting",
            "Business Law",
            "Corporate Accounting",
            "Business Economics",
            "Income Tax",
            "Cost Accounting"
        ],

        "B.Tech": [
            "Engineering Mathematics",
            "Engineering Physics",
            "Engineering Chemistry",
            "Programming Fundamentals",
            "Basic Electrical Engineering",
            "Engineering Graphics",
            "Environmental Studies"
        ],

        MCA: [
            "Advanced Programming",
            "Data Structures",
            "Database Management System",
            "Operating Systems",
            "Computer Networks",
            "Software Engineering",
            "Artificial Intelligence"
        ],

        MBA: [
            "Management Principles",
            "Marketing Management",
            "Financial Management",
            "Human Resource Management",
            "Business Analytics",
            "Operations Management",
            "Business Economics"
        ],

        "M.Sc": [
            "Advanced Mathematics",
            "Advanced Physics",
            "Advanced Chemistry",
            "Computer Science",
            "Research Methodology"
        ],

        "M.Com": [
            "Advanced Financial Accounting",
            "Corporate Finance",
            "Business Research",
            "Advanced Taxation",
            "Financial Management"
        ],

        CSC: [
            "Computer Fundamentals",
            "Computer Applications",
            "Digital Literacy"
        ]
    };

    // Study Hub HTML elements
    const departmentSelect = document.getElementById("departmentSelect");
    const courseSelect = document.getElementById("courseSelect");
    const subjectSelect = document.getElementById("subjectSelect");
    const studyPanel = document.getElementById("studyPanel");
    const loadStudyButton = document.getElementById("loadStudy");
    const downloadStudyButton = document.getElementById("downloadStudy");

    // Check required elements
    if (
        !departmentSelect ||
        !courseSelect ||
        !subjectSelect ||
        !studyPanel ||
        !loadStudyButton ||
        !downloadStudyButton
    ) {
        console.error("MS TECH Study Hub: One or more HTML elements are missing.");
        return;
    }

    // Available PDF materials
    const studyMaterials = {
        "Class 12": {
            "Mathematics": [
                {
                    title: "MS_TECH_Class_12_Mathematics_.pdf",
                   file: "assets/study-materials/MS_TECH_Class_12_Mathematics.pdf"
                }
            ]
        }
    };

    // Reset subject dropdown
    function resetSubjects() {

        subjectSelect.innerHTML =
            '<option value="">Select Subject</option>';

    }

    // Reset Study Hub panel
    function resetStudyPanel(message) {

        studyPanel.innerHTML = `
            <div class="empty">
                <h3>${message}</h3>
                <p>Select your options to explore available study materials.</p>
            </div>
        `;

        downloadStudyButton.disabled = true;

    }

    // Populate course dropdown
    function populateCourses() {

        const selectedDepartment = departmentSelect.value;

        courseSelect.innerHTML =
            '<option value="">Select Class / Course</option>';

        resetSubjects();

        const courses = studyCourses[selectedDepartment] || [];

        courses.forEach(course => {

            const option = document.createElement("option");

            option.value = course;
            option.textContent = course;

            courseSelect.appendChild(option);

        });

        resetStudyPanel("Select Your Class or Course");

    }

    // Populate subject dropdown
    function populateSubjects() {

        const selectedCourse = courseSelect.value;

        resetSubjects();

        const subjects = studySubjects[selectedCourse] || [];

        subjects.forEach(subject => {

            const option = document.createElement("option");

            option.value = subject;
            option.textContent = subject;

            subjectSelect.appendChild(option);

        });

        resetStudyPanel("Select Your Subject");

    }

    // Education level change
    departmentSelect.addEventListener("change", populateCourses);

    // Course change
    courseSelect.addEventListener("change", populateSubjects);

    // Populate courses immediately when the page loads
    populateCourses();

    // Load materials
    loadStudyButton.addEventListener("click", () => {

        const selectedDepartment = departmentSelect.value;
        const selectedCourse = courseSelect.value;
        const selectedSubject = subjectSelect.value;

        if (!selectedDepartment || !selectedCourse || !selectedSubject) {

            alert("Please select your education level, class or course, and subject.");

            return;

        }

        const materials =
            studyMaterials[selectedCourse]?.[selectedSubject] || [];

        if (materials.length === 0) {

            studyPanel.innerHTML = `
                <div class="empty">
                    <h3>${selectedCourse} — ${selectedSubject}</h3>
                    <p>No study materials available yet.</p>
                    <p>MS TECH will add new study materials soon.</p>
                </div>
            `;

            downloadStudyButton.disabled = true;

            return;

        }

        studyPanel.innerHTML = `
            <h3>Available Study Materials</h3>
            <p>Select a PDF to download.</p>

            ${materials.map((material, index) => `
                <label style="
                    display:flex;
                    align-items:center;
                    gap:12px;
                    margin:18px 0;
                    padding:15px;
                    background:#101712;
                    border:1px solid #263329;
                    border-radius:8px;
                    cursor:pointer;
                ">

                    <input
                        type="radio"
                        name="selectedStudyMaterial"
                        value="${index}"
                    >

                    <span>${material.title}</span>

                </label>
            `).join("")}
        `;

        downloadStudyButton.disabled = true;

    });

    // Enable download after selecting a material
    studyPanel.addEventListener("change", (event) => {

        if (event.target.name === "selectedStudyMaterial") {

            downloadStudyButton.disabled = false;

        }

    });

    // Download selected PDF
    downloadStudyButton.addEventListener("click", () => {

        const selected = studyPanel.querySelector(
            'input[name="selectedStudyMaterial"]:checked'
        );

        if (!selected) {

            alert("Please select a study material first.");

            return;

        }

        const selectedCourse = courseSelect.value;
        const selectedSubject = subjectSelect.value;

        const materials =
            studyMaterials[selectedCourse]?.[selectedSubject] || [];

        const material = materials[Number(selected.value)];

        if (!material) {

            alert("Study material not found.");

            return;

        }

        const link = document.createElement("a");

        link.href = material.file;
        link.download = material.file.split("/").pop();

        document.body.appendChild(link);

        link.click();

        link.remove();

    });

})();
// ==========================================
// DISPLAY SELECTED CAREER ROADMAP
// ==========================================
// ==========================================
// CAREER BUILDER DATA
// ==========================================

const careers = [
    {

        title: "Frontend Developer",
        duration: "6–8 months",
        skills: ["HTML", "CSS", "JavaScript", "React"],
        steps: [
            "Learn HTML fundamentals",
            "Learn CSS and responsive design",
            "Master JavaScript",
            "Learn React",
            "Build portfolio projects"
        ]
    },
    {
        title: "Backend Developer",
        duration: "8–10 months",
        skills: ["Python", "Java", "SQL", "APIs"],
        steps: [
            "Learn Python or Java",
            "Study databases and SQL",
            "Learn backend frameworks",
            "Understand APIs",
            "Build backend projects"
        ]
    },
    {
        title: "Full Stack Developer",
        duration: "10–12 months",
        skills: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
        steps: [
            "Learn HTML and CSS",
            "Master JavaScript",
            "Learn React",
            "Learn Node.js",
            "Build full-stack projects"
        ]
    },
    {
        title: "AI Engineer",
        duration: "10–12 months",
        skills: ["Python", "Mathematics", "Machine Learning", "AI"],
        steps: [
            "Learn Python",
            "Study mathematics and statistics",
            "Learn machine learning",
            "Explore deep learning",
            "Build AI projects"
        ]
    },
    {
        title: "Data Analyst",
        duration: "6–8 months",
        skills: ["Excel", "SQL", "Python", "Power BI"],
        steps: [
            "Learn Excel",
            "Master SQL",
            "Learn Python for data analysis",
            "Explore Power BI",
            "Build data analysis projects"
        ]
    },
    {
        title: "Cybersecurity Analyst",
        duration: "8–12 months",
        skills: ["Networking", "Linux", "Security Fundamentals"],
        steps: [
            "Learn computer networking",
            "Study Linux fundamentals",
            "Understand cybersecurity concepts",
            "Learn defensive security tools",
            "Complete practice projects"
        ]
    }
        ,
    {
        title: "Software Engineer",
        duration: "8–12 months",
        skills: ["Python", "Java", "DSA", "SQL", "Git"],
        steps: [
            "Learn programming fundamentals",
            "Master data structures and algorithms",
            "Learn object-oriented programming",
            "Study databases and SQL",
            "Build software projects",
            "Practise coding interviews"
        ]
    },
    {
        title: "Android Developer",
        duration: "8–12 months",
        skills: ["Kotlin", "Android Studio", "Java", "APIs"],
        steps: [
            "Learn Kotlin fundamentals",
            "Understand Android Studio",
            "Learn Android UI development",
            "Study APIs and databases",
            "Build Android applications"
        ]
    },
    {
        title: "Cloud Engineer",
        duration: "8–12 months",
        skills: ["Linux", "Networking", "AWS", "Azure"],
        steps: [
            "Learn computer networking",
            "Study Linux fundamentals",
            "Understand cloud computing",
            "Practise with cloud platforms",
            "Build cloud projects"
        ]
    },
    {
        title: "DevOps Engineer",
        duration: "8–12 months",
        skills: ["Linux", "Git", "Docker", "CI/CD", "Cloud"],
        steps: [
            "Learn Linux and networking",
            "Master Git and GitHub",
            "Learn scripting",
            "Understand Docker",
            "Study CI/CD pipelines",
            "Build deployment projects"
        ]
    },
    {
        title: "Machine Learning Engineer",
        duration: "10–14 months",
        skills: ["Python", "Statistics", "Machine Learning", "SQL"],
        steps: [
            "Learn Python",
            "Study mathematics and statistics",
            "Learn data analysis",
            "Study machine learning algorithms",
            "Build ML projects"
        ]
    },
    {
        title: "Data Scientist",
        duration: "10–12 months",
        skills: ["Python", "Statistics", "SQL", "Machine Learning"],
        steps: [
            "Learn Python",
            "Study statistics",
            "Master SQL",
            "Learn data visualisation",
            "Study machine learning",
            "Build data science projects"
        ]
    },
    {
        title: "Data Engineer",
        duration: "8–12 months",
        skills: ["Python", "SQL", "Databases", "Cloud"],
        steps: [
            "Learn Python",
            "Master SQL",
            "Understand databases",
            "Study data pipelines",
            "Learn cloud data services",
            "Build data engineering projects"
        ]
    },
    {
        title: "QA Automation Engineer",
        duration: "6–9 months",
        skills: ["Python", "Java", "Testing", "Selenium"],
        steps: [
            "Learn programming fundamentals",
            "Understand software testing",
            "Study test case design",
            "Learn automation testing",
            "Practise Selenium",
            "Build testing projects"
        ]
    },
    {
        title: "UI/UX Designer",
        duration: "6–9 months",
        skills: ["Figma", "UI Design", "UX Research", "Prototyping"],
        steps: [
            "Learn design fundamentals",
            "Study user experience",
            "Learn Figma",
            "Create wireframes",
            "Design prototypes",
            "Build a design portfolio"
        ]
    },
    {
        title: "Business Analyst",
        duration: "6–9 months",
        skills: ["Excel", "SQL", "Power BI", "Communication"],
        steps: [
            "Learn business fundamentals",
            "Master Excel",
            "Learn SQL",
            "Study data analysis",
            "Practise Power BI",
            "Build business analysis projects"
        ]
    },
    {
        title: "Product Manager",
        duration: "9–12 months",
        skills: ["Product Strategy", "Communication", "Analytics", "Planning"],
        steps: [
            "Understand product management",
            "Learn user research",
            "Study product planning",
            "Understand project management",
            "Learn product analytics",
            "Create a sample product plan"
        ]
    },
    {
        title: "IT Support Engineer",
        duration: "4–8 months",
        skills: ["Computer Hardware", "Networking", "Windows", "Linux"],
        steps: [
            "Learn computer fundamentals",
            "Understand operating systems",
            "Study networking basics",
            "Learn troubleshooting",
            "Practise technical support scenarios",
            "Build a troubleshooting portfolio"
        ]
    }
];
function renderCareers() {

    const careerSelect = $("careerSelect");
    const careerGrid = $("careerGrid");
    const startButton = $("startCareerBtn");

    if (!careerSelect || !careerGrid || !startButton) {
        return;
    }

    // Add all careers to dropdown
    careerSelect.innerHTML = `
        <option value="">Select Your Career</option>
        ${careers.map((career, index) => `
            <option value="${index}">
                ${career.title}
            </option>
        `).join("")}
    `;

    // Show selected career when START is clicked
    startButton.addEventListener("click", () => {

        const selectedIndex = careerSelect.value;

        if (selectedIndex === "") {
            alert("Please select a career first.");
            return;
        }

        const career = careers[Number(selectedIndex)];

        careerGrid.innerHTML = `

            <div class="career-card">

                <h3>${career.title}</h3>

                <p>
                    <strong>Estimated learning time:</strong>
                    ${career.duration}
                </p>

                <h4>Required Skills</h4>

                <p>${career.skills.join(" • ")}</p>

                <h4>Learning Roadmap</h4>

                <ol>
                    ${career.steps.map(step => `
                        <li>${step}</li>
                    `).join("")}
                </ol>

                <button class="btn btn-primary" id="changeCareerBtn">
                    CHANGE CAREER
                </button>

            </div>

        `;

        // Change career button
        $("changeCareerBtn").addEventListener("click", () => {

            careerSelect.value = "";
            careerGrid.innerHTML = "";

        });

    });

}

// Initialize career selector
// ==========================================
// PART 10 - CONTACT FORM
// ==========================================

const contactForm = $("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = $("contactName")?.value.trim();
    const email = $("contactEmail")?.value.trim();
    const message = $("contactMessage")?.value.trim();

    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    const subject = encodeURIComponent(
      "MS TECH Website Contact"
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:shaiksaif142143@gmail.com?subject=${subject}&body=${body}`;
  });
}

// ==========================================
// PART 10 - INITIALIZATION
// ==========================================

renderCareers();

console.log("MS TECH website JavaScript loaded successfully.");
// ==========================================
// MS TECH - SST FUNCTIONALITY
// ==========================================

const sstState = {
    questions: [],
    index: 0,
    score: 0,
    answered: false,
    category: "all",
    level: "all"
};

// Get SST questions
function getSSTQuestions(category) {

    if (category === "all") {
        return Object.entries(brainBank).flatMap(([name, questions]) =>
            questions.map(question => ({
                data: question,
                category: name
            }))
        );
    }

    const categoryMap = {
        "Teamwork": "Collaboration & Teamwork",
        "Collaboration Skills": "Collaboration & Teamwork"
    };

    const selectedCategory = categoryMap[category] || category;

    return (brainBank[selectedCategory] || []).map(question => ({
        data: question,
        category: selectedCategory
    }));
}


// Start SST challenge
function startSST() {

    const categoryElement = $("brainCategory");
    const levelElement = $("brainLevel");
    const area = $("brainArea");

    if (!categoryElement || !levelElement || !area) return;

    const category = categoryElement.value;
    const level = levelElement.value;

    let questions = getSSTQuestions(category);

    if (questions.length === 0) {
        area.textContent = "No questions available for this category.";
        return;
    }

    questions = [...questions].sort(() => Math.random() - 0.5);

    sstState.questions = questions.slice(0, 10);
    sstState.index = 0;
    sstState.score = 0;
    sstState.answered = false;
    sstState.category = category;
    sstState.level = level;

    showSSTQuestion();
}
// SST feedback sound
function playSSTSound(type) {

    const AudioContext =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContext) return;

    const audio = new AudioContext();

    if (audio.state === "suspended") {
        audio.resume();
    }

    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.connect(gain);
    gain.connect(audio.destination);

    if (type === "correct") {
        oscillator.frequency.value = 880;
    } else {
        oscillator.frequency.value = 220;
    }

    oscillator.type = "sine";

    gain.gain.setValueAtTime(0.5, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audio.currentTime + 0.4
    );

    oscillator.start();
    oscillator.stop(audio.currentTime + 0.25);

    oscillator.onended = () => audio.close();
}

// Display SST question
// Display SST question
function showSSTQuestion() {

    const area = $("brainArea");
    const current = sstState.questions[sstState.index];

    if (!area || !current) return;

    const question = current.data;
// Randomly shuffle answer options
const shuffledOptions = question[1]
    .map((text, originalIndex) => ({
        text,
        originalIndex
    }))
    .sort(() => Math.random() - 0.5);

// Find the correct answer's new position
const correctAnswer = shuffledOptions.findIndex(
    option => option.originalIndex === question[2]
);
    area.innerHTML = "";

    // Main question card
    const card = document.createElement("div");
    card.className = "sst-question-card";

    card.style.background = "#050505";
    card.style.border = "1px solid #b7ff32";
    card.style.borderRadius = "16px";
    card.style.padding = "30px";
    card.style.color = "#ffffff";
    card.style.width = "100%";
    card.style.boxSizing = "border-box";

    // Top information
    const topInfo = document.createElement("div");

    topInfo.style.display = "flex";
    topInfo.style.justifyContent = "flex-end";
    topInfo.style.gap = "25px";
    topInfo.style.flexWrap = "wrap";
    topInfo.style.color = "#b7ff32";
    topInfo.style.fontWeight = "bold";
    topInfo.style.marginBottom = "25px";

    const progress = document.createElement("span");

    progress.textContent =
        `QUESTION ${sstState.index + 1}/${sstState.questions.length}`;

    const score = document.createElement("span");

    score.textContent = `SCORE: ${sstState.score}`;

    topInfo.appendChild(progress);
    topInfo.appendChild(score);

    // Level
    const level = document.createElement("p");

    level.textContent = `Level: ${sstState.level}`;

    level.style.color = "#b7ff32";
    level.style.fontSize = "14px";

    // Question
    const heading = document.createElement("h2");

    heading.textContent = question[0];

    heading.style.fontSize = "clamp(22px, 3vw, 32px)";
    heading.style.fontWeight = "bold";
    heading.style.lineHeight = "1.5";
    heading.style.margin = "20px 0 30px";
    heading.style.color = "#ffffff";

    // Answer options
    const options = document.createElement("div");

    options.className = "answer-options";

    options.style.display = "grid";
    options.style.gridTemplateColumns =
        "repeat(2, minmax(0, 1fr))";
    options.style.gap = "15px";
    options.style.width = "100%";

    const labels = ["A", "B", "C", "D"];

    const feedback = document.createElement("p");

    feedback.className = "feedback";
    feedback.setAttribute("aria-live", "polite");

    feedback.style.marginTop = "20px";
    feedback.style.color = "#b7ff32";
    if (navigator.vibrate) {
    navigator.vibrate(100);
}

    // Next question button
    const nextContainer = document.createElement("div");

    nextContainer.style.display = "flex";
    nextContainer.style.justifyContent = "flex-end";
    nextContainer.style.marginTop = "25px";

    const nextButton = document.createElement("button");

    nextButton.className = "button";
    nextButton.textContent = "Next Question →";
    nextButton.disabled = true;

    // Build layout
    card.appendChild(topInfo);
    card.appendChild(level);
    card.appendChild(heading);
    card.appendChild(options);
    card.appendChild(feedback);

    nextContainer.appendChild(nextButton);
    card.appendChild(nextContainer);

    area.appendChild(card);

    // Create four answer buttons
    shuffledOptions.forEach((option, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "answer-option";

        button.style.background = "#050505";
        button.style.color = "#ffffff";
        button.style.border = "1px solid #b7ff32";
        button.style.borderRadius = "10px";
        button.style.padding = "20px";
        button.style.minHeight = "75px";
        button.style.width = "100%";
        button.style.textAlign = "left";
        button.style.fontSize = "16px";
        button.style.cursor = "pointer";

        const label = document.createElement("strong");

        label.textContent = labels[index] + ". ";
        label.style.color = "#b7ff32";
        label.style.fontSize = "19px";

        button.appendChild(label);
        button.appendChild(document.createTextNode(option.text));
        button.addEventListener("click", () => {

            if (sstState.answered) return;

            sstState.answered = true;

           if (index === correctAnswer) {

    sstState.score++;

    feedback.textContent = "🙌🎉 Correct! Excellent work!";
    playSSTSound("correct");

if (navigator.vibrate) {
    navigator.vibrate(100);
}

    feedback.style.color = "#b7ff32";

    // Correct answer vibration
    if (navigator.vibrate) {
        navigator.vibrate(100);
    }

} else {

    feedback.textContent =
        `🚫😔 Wrong answer! Correct answer: ${labels[correctAnswer]}. ${shuffledOptions[correctAnswer].text}`;

    feedback.style.color = "#ff4444";
    if (navigator.vibrate) {
    navigator.vibrate([150, 100, 150]);
}// ==========================================
    playSSTSound("wrong");

if (navigator.vibrate) {
    navigator.vibrate([150, 100, 150]);
}

    // Wrong answer vibration
    if (navigator.vibrate) {
        navigator.vibrate([150, 100, 150]);
    }

}
            score.textContent = `SCORE: ${sstState.score}`;

            options.querySelectorAll("button").forEach(
                (answerButton, i) => {

                    answerButton.disabled = true;

                    if (i === correctAnswer) {
                        answerButton.style.border = "2px solid #b7ff32";
                        answerButton.style.background = "#102510";
                    }

                    if (i === index && i !== correctAnswer) {
                        answerButton.style.border = "2px solid #ff3333";
                    }

                }
            );

            nextButton.disabled = false;

        });

        options.appendChild(button);

    });

    // Next question
    nextButton.addEventListener("click", () => {

        if (!sstState.answered) return;

        sstState.index++;

        if (sstState.index < sstState.questions.length) {

            sstState.answered = false;
            showSSTQuestion();

        } else {

            showSSTResult();

        }

    });

}


// Display final result
function showSSTResult() {

    const area = $("brainArea");

    if (!area) return;

    area.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "SST Challenge Completed!";

    const result = document.createElement("h3");
    result.textContent =
        `Your score: ${sstState.score} / ${sstState.questions.length}`;

    const message = document.createElement("p");

    message.textContent =
        sstState.score >= 8
            ? "Excellent work! Keep developing your soft skills."
            : sstState.score >= 5
                ? "Good effort! Keep practising."
                : "Keep learning. Practice will help you improve.";

    const restart = document.createElement("button");
    restart.className = "button";
    restart.textContent = "Try again";

    restart.addEventListener("click", startSST);

    area.appendChild(heading);
    area.appendChild(result);
    area.appendChild(message);
    area.appendChild(restart);
}
// CONNECT SST START BUTTON
document.addEventListener("DOMContentLoaded", function () {

    const startBrainButton = document.getElementById("startBrain");

    if (startBrainButton) {
        startBrainButton.addEventListener("click", function () {
            startSST();
        });
    }

});
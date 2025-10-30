// Data for courses and their videos with extended HTML quiz
const courses = [
  {
    id: 'html',
    title: 'HTML Basics',
    videoUrl: 'https://www.youtube.com/embed/3JluqTojuME',
    quiz: [
      { question: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'Hyperlink Text Mark Language', 'Home Tool Markup Language'], answer: 0 },
      { question: 'Choose the correct HTML element for the largest heading:', options: ['<heading>', '<h6>', '<h1>'], answer: 2 },
      { question: 'The <a> tag in HTML is used for?', options: ['Creating links', 'Inserting images', 'Making lists'], answer: 0 },
      { question: 'The attribute to open a link in a new tab is?', options: ['target="_blank"', 'href', 'rel="new"'], answer: 0 },
      { question: 'Which tag inserts a line break?', options: ['<lb>', '<br>', '<break>'], answer: 1 },
      { question: 'What does the <img> tag require?', options: ['src attribute', 'href attribute', 'alt attribute required'], answer: 0 },
      { question: 'The semantic element for the page footer is?', options: ['<bottom>', '<footer>', '<section>'], answer: 1 },
      { question: 'Which element defines a paragraph?', options: ['<p>', '<para>', '<pg>'], answer: 0 },
      { question: 'Which tag is used for unordered lists?', options: ['<ul>', '<ol>', '<li>'], answer: 0 },
      { question: 'Which tag correctly inserts a comment?', options: ['<!-- comment -->', '// comment', '/* comment */'], answer: 0 },
      { question: 'To create a dropdown menu you use?', options: ['<select>', '<dropdown>', '<menu>'], answer: 0 },
      { question: 'The <div> tag is used for?', options: ['Page division', 'Hyperlinks', 'Headings'], answer: 0 },
      { question: 'How do you create a checkbox?', options: ['<input type="checkbox">', '<checkbox>', '<input checkbox>'], answer: 0 },
      { question: 'Which tag is used to embed an external page?', options: ['<iframe>', '<embed>', '<external>'], answer: 0 },
      { question: 'The correct way to make a numbered list...', options: ['<ol>', '<ul>', '<list>'], answer: 0 },
      { question: 'What attribute is used to specify image alternate text?', options: ['alt', 'src', 'title'], answer: 0 },
      { question: 'Use which tag for defining the main content of a document?', options: ['<main>', '<content>', '<section>'], answer: 0 },
      { question: 'To define a table header, use?', options: ['<th>', '<td>', '<tr>'], answer: 0 },
      { question: 'The <head> section contains?', options: ['Metadata', 'Page content', 'Footer info'], answer: 0 },
      { question: 'How to include a CSS file?', options: ['<link rel="stylesheet" href="file.css">', '<css src="file.css">', '<style src="file.css">'], answer: 0 }
    ]
  },
  {
    id: 'css',
    title: 'CSS Styling',
    videoUrl: 'https://www.youtube.com/embed/tgbNymZ7vqY',
    quiz: [
      { question: 'What does CSS stand for?', options: ['Computer Style Sheets', 'Creative Style Sheets', 'Cascading Style Sheets'], answer: 2 },
      { question: 'Which HTML attribute is used to define inline styles?', options: ['class', 'style', 'font'], answer: 1 }
    ]
  },
  {
    id: 'js',
    title: 'JavaScript Fundamentals',
    videoUrl: 'https://www.youtube.com/embed/XbKpANBsenI',
    quiz: [
      { question: 'Inside which HTML element do we put the JavaScript?', options: ['<js>', '<script>', '<javascript>'], answer: 1 },
      { question: 'How do you write "Hello World" in an alert box?', options: ['msg("Hello World")', 'alert("Hello World")', 'msgBox("Hello World")'], answer: 1 }
    ]
  }
];

let selectedCourse = null;
let currentQuestionIndex = 0;
let score = 0;

const courseListEl = document.querySelector('.course-list');
const videoPlayer = document.getElementById('videoPlayer');
const contentSection = document.getElementById('content-section');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const quizProgress = document.getElementById('quizProgress');
const scoreBoard = document.getElementById('scoreBoard');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const feedbackMessage = document.getElementById('feedbackMessage');

function loadCourses() {
  courses.forEach(course => {
    const courseDiv = document.createElement('div');
    courseDiv.classList.add('course');
    courseDiv.textContent = course.title;
    courseDiv.setAttribute('tabindex', '0');
    courseDiv.setAttribute('role', 'listitem');
    courseDiv.addEventListener('click', () => selectCourse(course.id));
    courseDiv.addEventListener('keypress', (e) => {
      if(e.key === 'Enter' || e.key === ' ') {
        selectCourse(course.id);
      }
    });
    courseListEl.appendChild(courseDiv);
  });
}

function selectCourse(courseId) {
  if (selectedCourse && selectedCourse.id === courseId) return;

  selectedCourse = courses.find(c => c.id === courseId);
  currentQuestionIndex = 0;
  score = 0;
  scoreBoard.hidden = true;
  feedbackMessage.classList.remove('show');
  feedbackMessage.innerHTML = '';

  document.querySelectorAll('.course').forEach(cEl => {
    cEl.classList.toggle('selected', cEl.textContent === selectedCourse.title);
  });

  videoPlayer.src = selectedCourse.videoUrl;
  contentSection.style.display = 'block';
  showQuestion();
}

function showQuestion() {
  const questionData = selectedCourse.quiz[currentQuestionIndex];
  questionText.textContent = questionData.question;

  quizProgress.textContent = `Question ${currentQuestionIndex + 1} of ${selectedCourse.quiz.length}`;

  optionsContainer.innerHTML = '';
  questionData.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.textContent = opt;
    btn.setAttribute('aria-pressed', 'false');
    btn.disabled = false;
    btn.classList.remove('pop-up', 'shake', 'correct', 'wrong');
    btn.addEventListener('click', () => selectOption(idx));
    optionsContainer.appendChild(btn);
  });

  prevBtn.disabled = currentQuestionIndex === 0;
  nextBtn.disabled = currentQuestionIndex === (selectedCourse.quiz.length - 1);
  feedbackMessage.classList.remove('show');
  feedbackMessage.innerHTML = '';
}

function showFeedback(message, icon, isPositive) {
  feedbackMessage.innerHTML = `<span class="feedback-icon">${icon}</span> ${message}`;
  feedbackMessage.classList.add('show');
  if (!isPositive) {
    feedbackMessage.querySelector('.feedback-icon').classList.add('shake-icon');
  }
  setTimeout(() => {
    feedbackMessage.classList.remove('show');
    feedbackMessage.innerHTML = '';
  }, 2000);
}

function selectOption(selectedIdx) {
  const questionData = selectedCourse.quiz[currentQuestionIndex];
  const buttons = optionsContainer.querySelectorAll('button');

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    btn.classList.remove('pop-up', 'shake'); // reset animations

    if (idx === questionData.answer) {
      btn.classList.add('correct', 'pop-up');
      btn.setAttribute('aria-pressed', 'true');
    }
    if (idx === selectedIdx && idx !== questionData.answer) {
      btn.classList.add('wrong', 'shake');
      btn.setAttribute('aria-pressed', 'true');
    }
  });

  if (selectedIdx === questionData.answer) {
    score++;
    showFeedback('Correct! 🎉', '✅', true);
  } else {
    showFeedback('Wrong answer! Try better! 😔', '❌', false);
  }
}

prevBtn.addEventListener('click', () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    showQuestion();
  }
});

nextBtn.addEventListener('click', () => {
  if (currentQuestionIndex < selectedCourse.quiz.length - 1) {
    currentQuestionIndex++;
    showQuestion();
  } else {
    endQuiz();
  }
});

function endQuiz() {
  quizProgress.textContent = '';
  questionText.textContent = '';
  optionsContainer.innerHTML = '';
  prevBtn.disabled = true;
  nextBtn.disabled = true;

  feedbackMessage.classList.remove('show');
  feedbackMessage.innerHTML = '';

  scoreBoard.hidden = false;
  scoreBoard.textContent = `Quiz Completed! Your Score: ${score} / ${selectedCourse.quiz.length}`;

  // Store progress in localStorage
  saveProgress(selectedCourse.id, score);
  markCompletedCourses();
}

// Save and load progress
function saveProgress(courseId, score) {
  const allProgress = JSON.parse(localStorage.getItem('quizProgress')) || {};
  allProgress[courseId] = score;
  localStorage.setItem('quizProgress', JSON.stringify(allProgress));
}

function loadProgress() {
  const allProgress = JSON.parse(localStorage.getItem('quizProgress')) || {};
  return allProgress;
}

// For visual feedback: mark courses with completed scores
function markCompletedCourses() {
  const progress = loadProgress();
  document.querySelectorAll('.course').forEach(cEl => {
    const courseTitle = cEl.textContent.replace(/ ✅ \(Score:.*$/, ''); // Remove prior marks
    const course = courses.find(c => c.title === courseTitle);
    if (course && progress[course.id] !== undefined) {
      cEl.textContent = `${courseTitle} ✅ (Score: ${progress[course.id]}/${course.quiz.length})`;
    }
  });
}

loadCourses();
markCompletedCourses();



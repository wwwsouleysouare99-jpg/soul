const courses = [
  {
    id: "grade-6", title: "6th Grade Math", short: "Grade 6", icon: "6", color: "lilac", level: "MIDDLE SCHOOL",
    description: "Build a strong foundation with numbers, expressions, and geometry.",
    lessons: [
      { title: "Ratios & unit rates", intro: "A ratio compares two quantities. A unit rate tells you how much of one quantity there is for exactly one unit of another.", example: "If 3 notebooks cost $6, the unit rate is $6 ÷ 3 = $2 per notebook. Divide both parts of a ratio by the same number to find an equivalent ratio.", video: ["3 : 6", "÷ 3", "1 : 2", "$2 each"], question: "Four granola bars cost $10. What is the unit price?", answers: ["$2.50 per bar", "$4 per bar", "$6 per bar", "$40 per bar"], correct: 0, explain: "Divide the total cost by the number of bars: $10 ÷ 4 = $2.50 per bar." },
      { title: "Fractions & decimals", intro: "Fractions and decimals are two ways to write parts of a whole. You can compare them by converting to the same form.", example: "To find ¾ of 20, first divide 20 by 4 to get 5, then multiply by 3. So ¾ of 20 is 15.", video: ["¾ of 20", "20 ÷ 4", "5 × 3", "= 15"], question: "What is ⅖ written as a decimal?", answers: ["0.25", "0.4", "2.5", "0.04"], correct: 1, explain: "Divide the numerator by the denominator: 2 ÷ 5 = 0.4." },
      { title: "Expressions & variables", intro: "A variable is a letter that stands for a number. An expression combines numbers, variables, and operations.", example: "In 4x + 3, the coefficient 4 means four groups of x. If x = 2, substitute it in: 4(2) + 3 = 11.", video: ["4x + 3", "x = 2", "4(2) + 3", "= 11"], question: "Evaluate 3n + 2 when n = 4.", answers: ["14", "18", "20", "9"], correct: 0, explain: "Substitute 4 for n: 3 × 4 + 2 = 12 + 2 = 14." },
      { title: "Area & surface area", intro: "Area measures the space inside a flat shape. Surface area is the total area covering every face of a three-dimensional shape.", example: "A rectangle 7 cm long and 4 cm wide has area 7 × 4 = 28 cm². Remember to use square units.", video: ["7 cm", "4 cm", "7 × 4", "28 cm²"], question: "A rectangle is 8 m long and 3 m wide. What is its area?", answers: ["11 m²", "22 m²", "24 m²", "24 m"], correct: 2, explain: "Area = length × width = 8 × 3 = 24 square meters." }
    ]
  },
  {
    id: "grade-7", title: "7th Grade Math", short: "Grade 7", icon: "7", color: "peach", level: "MIDDLE SCHOOL",
    description: "Make sense of proportions, rational numbers, and chance.",
    lessons: [
      { title: "Proportional relationships", intro: "Two quantities are proportional when their ratio stays constant. That constant is called the constant of proportionality.", example: "If y = 5x, then y ÷ x is always 5. When x = 3, y = 5 × 3 = 15.", video: ["y = 5x", "x = 3", "5 × 3", "y = 15"], question: "If 4 tickets cost $28, what is the cost per ticket?", answers: ["$4", "$7", "$24", "$112"], correct: 1, explain: "$28 divided by 4 tickets gives a constant rate of $7 per ticket." },
      { title: "Operations with negatives", intro: "Rational numbers include fractions and negative numbers. Keep track of signs as you add, subtract, multiply, and divide.", example: "Subtracting a negative is the same as adding: 8 − (−3) = 8 + 3 = 11.", video: ["8 − (−3)", "subtract a negative", "becomes addition", "= 11"], question: "What is −6 + 10?", answers: ["−16", "−4", "4", "16"], correct: 2, explain: "Starting at −6 and moving 10 units right lands at 4." },
      { title: "Expressions & equations", intro: "Use inverse operations to solve an equation while keeping both sides balanced.", example: "For 3x + 4 = 19, subtract 4 from both sides to get 3x = 15, then divide by 3. So x = 5.", video: ["3x + 4 = 19", "− 4 both sides", "3x = 15", "x = 5"], question: "Solve 2x − 3 = 11.", answers: ["4", "7", "14", "−7"], correct: 1, explain: "Add 3 to get 2x = 14, then divide both sides by 2: x = 7." },
      { title: "Probability & sampling", intro: "Probability describes how likely an event is. A sample is a smaller group used to learn about a larger population.", example: "A bag has 3 red and 2 blue marbles. The chance of picking red is 3 out of 5, or ⅗.", video: ["3 red", "2 blue", "3 out of 5", "P(red) = ⅗"], question: "A fair coin is flipped. What is the probability of heads?", answers: ["0", "¼", "½", "1"], correct: 2, explain: "A fair coin has two equally likely outcomes, so P(heads) = 1/2." }
    ]
  },
  {
    id: "grade-8", title: "8th Grade Math", short: "Grade 8", icon: "8", color: "mint", level: "MIDDLE SCHOOL",
    description: "Explore linear equations, functions, and the Pythagorean theorem.",
    lessons: [
      { title: "Linear equations", intro: "A linear equation has a variable raised only to the first power. Solve it by isolating the variable using inverse operations.", example: "For 2x + 5 = 13, subtract 5 from both sides, then divide by 2. That gives x = 4.", video: ["2x + 5 = 13", "− 5 both sides", "2x = 8", "x = 4"], question: "Solve 5x − 6 = 19.", answers: ["3", "5", "13", "25"], correct: 1, explain: "Add 6 to both sides to get 5x = 25. Divide by 5: x = 5." },
      { title: "Functions & slope", intro: "A function pairs each input with exactly one output. The slope describes how much the output changes when the input increases by one.", example: "For y = 2x + 1, the slope is 2 and the y-intercept is 1. If x goes up by 1, y goes up by 2.", video: ["y = 2x + 1", "slope = 2", "intercept = 1", "rise 2, run 1"], question: "In y = 3x − 4, what is the slope?", answers: ["−4", "3", "4", "−3"], correct: 1, explain: "In slope-intercept form y = mx + b, the coefficient m is the slope. Here, m = 3." },
      { title: "Systems of equations", intro: "A system is a pair of equations. Its solution is the point that makes both equations true.", example: "If y = x + 1 and y = 5, substitute 5 for y: 5 = x + 1, so x = 4. The solution is (4, 5).", video: ["y = x + 1", "y = 5", "5 = x + 1", "(4, 5)"], question: "If y = 2x and y = 8, what is x?", answers: ["2", "4", "6", "16"], correct: 1, explain: "Set the expressions equal: 2x = 8. Divide by 2 to get x = 4." },
      { title: "The Pythagorean theorem", intro: "For a right triangle, the squares of the two shorter sides add up to the square of the hypotenuse: a² + b² = c².", example: "If the legs are 3 and 4, then c² = 9 + 16 = 25, so the hypotenuse is c = 5.", video: ["3² + 4²", "9 + 16", "c² = 25", "c = 5"], question: "A right triangle has legs 5 and 12. What is its hypotenuse?", answers: ["13", "17", "60", "169"], correct: 0, explain: "5² + 12² = 25 + 144 = 169. The square root of 169 is 13." }
    ]
  },
  {
    id: "algebra-1", title: "Algebra 1", short: "Algebra 1", icon: "x", color: "blue", level: "HIGH SCHOOL",
    description: "Learn to model patterns with equations, graphs, and functions.",
    lessons: [
      { title: "Solving linear equations", intro: "Use inverse operations to isolate the variable. Whatever you do to one side of an equation, do to the other.", example: "Solve 3x − 7 = 11: add 7 to both sides (3x = 18), then divide by 3. So x = 6.", video: ["3x − 7 = 11", "+ 7 both sides", "3x = 18", "x = 6"], question: "Solve 4x + 9 = 25.", answers: ["4", "7", "8.5", "16"], correct: 0, explain: "Subtract 9 to get 4x = 16, then divide by 4. x = 4." },
      { title: "Graphing linear functions", intro: "A linear function can be written y = mx + b. The slope m gives the rate of change, and b is where the line crosses the y-axis.", example: "For y = −2x + 3, start at (0, 3). The slope −2 means move down 2 and right 1 to get another point.", video: ["y = −2x + 3", "start at (0, 3)", "down 2", "right 1"], question: "What is the y-intercept of y = 4x − 2?", answers: ["4", "−2", "2", "−4"], correct: 1, explain: "In y = mx + b, the constant b is the y-intercept. Here b = −2." },
      { title: "Systems of linear equations", intro: "Solve a system by finding the values that satisfy both equations. Substitution works well when one variable is already isolated.", example: "For y = x + 2 and y = 8, substitute: 8 = x + 2, so x = 6. The lines intersect at (6, 8).", video: ["y = x + 2", "y = 8", "8 = x + 2", "(6, 8)"], question: "If y = 3x and y = 12, what is x?", answers: ["3", "4", "9", "36"], correct: 1, explain: "Set 3x equal to 12, then divide by 3. x = 4." },
      { title: "Quadratic equations", intro: "Quadratics include a squared variable, like ax² + bx + c = 0. When possible, factor and use the zero-product property.", example: "x² − 5x + 6 = 0 factors into (x − 2)(x − 3) = 0, so x = 2 or x = 3.", video: ["x² − 5x + 6", "(x − 2)(x − 3)", "x − 2 = 0", "x = 2 or 3"], question: "Which numbers solve x² − 9 = 0?", answers: ["3 only", "−3 only", "−3 and 3", "9 and −9"], correct: 2, explain: "x² = 9, so x can be either 3 or −3. Both square to 9." }
    ]
  },
  {
    id: "algebra-2", title: "Algebra 2", short: "Algebra 2", icon: "²", color: "yellow", level: "HIGH SCHOOL",
    description: "Go further with polynomials, exponentials, logarithms, and trigonometry.",
    lessons: [
      { title: "Polynomial operations", intro: "A polynomial is a sum of terms with nonnegative whole-number exponents. Combine like terms and use distribution to multiply.", example: "(x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6.", video: ["(x + 2)(x + 3)", "x² + 3x + 2x + 6", "combine like terms", "x² + 5x + 6"], question: "Simplify (x + 1)(x + 4).", answers: ["x² + 5x + 4", "x² + 4x + 1", "2x + 5", "x² + 5"], correct: 0, explain: "Multiply each term: x² + 4x + x + 4. Combine 4x + x to get x² + 5x + 4." },
      { title: "Exponential functions", intro: "An exponential function has the variable in the exponent, such as y = a · bˣ. The base b determines growth or decay.", example: "For y = 3 · 2ˣ, when x increases by 1, y doubles. If x = 2, y = 3 · 2² = 12.", video: ["y = 3 · 2ˣ", "x = 2", "3 · 2²", "y = 12"], question: "For f(x) = 5 · 2ˣ, what is f(3)?", answers: ["13", "30", "40", "80"], correct: 2, explain: "Substitute 3: 5 · 2³ = 5 · 8 = 40." },
      { title: "Logarithms", intro: "A logarithm answers the question: to what power must the base be raised to get a number? logᵦ(x) = y means bʸ = x.", example: "log₂(8) = 3 because 2³ = 8. A logarithm is the inverse operation of exponentiation.", video: ["log₂(8) = ?", "2 to what power", "2³ = 8", "answer: 3"], question: "What is log₁₀(100)?", answers: ["1", "2", "10", "100"], correct: 1, explain: "10² = 100, so log₁₀(100) = 2." },
      { title: "Right-triangle trigonometry", intro: "Sine, cosine, and tangent relate an angle in a right triangle to ratios of its sides: SOH-CAH-TOA.", example: "For angle θ, sin(θ) = opposite ÷ hypotenuse. If the opposite side is 3 and the hypotenuse is 5, sin(θ) = ⅗.", video: ["sin(θ)", "opposite side", "÷ hypotenuse", "3 ÷ 5 = 0.6"], question: "Which ratio defines cosine?", answers: ["opposite ÷ hypotenuse", "opposite ÷ adjacent", "adjacent ÷ hypotenuse", "hypotenuse ÷ adjacent"], correct: 2, explain: "CAH: cosine equals the adjacent side divided by the hypotenuse." }
    ]
  }
];

const icons = { "grade-6": "◒", "grade-7": "⌁", "grade-8": "△", "algebra-1": "ƒ", "algebra-2": "∑" };
const progressKey = "soul-progress-v1";
let progress = loadProgress();
let activeCourse = null;
let activeLesson = 0;
let selectedAnswer = null;
let videoTimer = null;
let videoStep = 0;

const page = document.querySelector("#page-content");
const nav = document.querySelector("#course-nav");

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(progressKey) || "{}");
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

function completed(course) {
  const saved = progress[course.id];
  return Array.isArray(saved) ? saved.filter((index) => Number.isInteger(index) && index >= 0 && index < course.lessons.length) : [];
}

function firstIncomplete(course) {
  const done = completed(course);
  const index = course.lessons.findIndex((_, lessonIndex) => !done.includes(lessonIndex));
  return index < 0 ? 0 : index;
}

function saveProgress() {
  localStorage.setItem(progressKey, JSON.stringify(progress));
  updateHeader();
}

function updateHeader() {
  const count = courses.reduce((sum, course) => sum + completed(course).length, 0);
  document.querySelector("#streak-count").textContent = count;
  document.querySelector("#breadcrumb-course").textContent = activeCourse ? activeCourse.short : "Overview";
  renderNav();
}

function renderNav() {
  nav.innerHTML = courses.map((course) => {
    const done = completed(course).length;
    return `<button class="nav-course ${activeCourse?.id === course.id ? "active" : ""}" data-course="${course.id}">
      <span class="course-icon ${course.color}">${course.icon}</span>
      <span class="nav-course-text">${course.short}<small>${course.level === "MIDDLE SCHOOL" ? "Middle school" : "High school"}</small></span>
      ${done === course.lessons.length ? '<span class="nav-check" aria-label="Course completed">✓</span>' : ""}
    </button>`;
  }).join("");
}

function openCourse(id) {
  activeCourse = courses.find((course) => course.id === id) || null;
  activeLesson = activeCourse ? firstIncomplete(activeCourse) : 0;
  selectedAnswer = null;
  stopVideo();
  render();
}

function render() {
  updateHeader();
  if (!activeCourse) {
    renderHome();
    return;
  }
  renderCourse();
}

function renderHome() {
  const overallDone = courses.reduce((sum, course) => sum + completed(course).length, 0);
  const totalLessons = courses.reduce((sum, course) => sum + course.lessons.length, 0);
  const suggested = courses.find((course) => completed(course).length < course.lessons.length) || courses[0];
  const suggestedLesson = suggested.lessons[firstIncomplete(suggested)];
  page.innerHTML = `
    <section class="welcome">
      <div class="welcome-copy">
        <div class="eyebrow">YOUR MATH JOURNEY</div>
        <h1>Hey there, learner<span style="color:#7657dc">.</span></h1>
        <p class="subhead">Big ideas start with small steps. Pick a course and let’s make math click.</p>
      </div>
      <div class="welcome-art" aria-hidden="true"><div class="art-orbit"></div><div class="art-orbit two"></div><div class="art-dot"></div></div>
    </section>
    <div class="course-section-title"><h2>Your courses</h2><span class="section-caption">${overallDone} of ${totalLessons} lessons complete</span></div>
    <section class="course-grid" aria-label="Your courses">
      ${courses.map((course) => {
        const done = completed(course).length;
        const percent = Math.round(done / course.lessons.length * 100);
        return `<button class="course-card" data-course="${course.id}">
          <div class="card-top"><span class="card-icon ${course.color}">${icons[course.id]}</span><span class="card-tag">${course.level}</span></div>
          <h3>${course.title}</h3><p>${course.lessons.length} bite-sized lessons · video + practice</p>
          <div class="card-bottom"><div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div><span class="progress-label">${percent}%</span><span class="card-open">→</span></div>
        </button>`;
      }).join("")}
    </section>
    <section class="continue-card">
      <div class="continue-info"><span class="play-bubble">▶</span><div><h3>${overallDone ? "Ready for your next little win?" : "A great place to start"}</h3><p>${suggested.title} <span style="padding:0 4px">·</span> ${suggestedLesson.title}</p></div></div>
      <button class="primary-btn" data-course="${suggested.id}">Start learning <span aria-hidden="true">→</span></button>
    </section>`;
}

function renderCourse() {
  const course = activeCourse;
  const lesson = course.lessons[activeLesson];
  const done = completed(course);
  const percent = Math.round(done.length / course.lessons.length * 100);
  const unitTitle = course.id === "algebra-2" ? "Functions & expressions" : course.id === "grade-8" ? "Equations & functions" : "Core concepts";
  page.innerHTML = `
    <section class="course-heading">
      <div><div class="eyebrow">${course.level} · ${course.short.toUpperCase()}</div><h1>${course.title}</h1>
      <p class="subhead">${course.description}</p><div class="course-meta"><span>${course.lessons.length} lessons</span><span>Video explainers</span><span>Self-assessments</span></div></div>
      <div class="course-progress"><span>${done.length} / ${course.lessons.length} complete</span><div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div></div>
    </section>
    <div class="lesson-layout">
      <section class="lesson-main">
        <div class="video-card" aria-label="Interactive video lesson">
          <div class="video-stage" id="video-stage">
            <div class="video-topline"><span>SOUL STUDY STUDIO</span><span class="video-pill">✦ LESSON VIDEO</span></div>
            <div class="video-content">
              <div class="video-visual" id="video-visual" aria-live="polite">${lesson.video[0]}<small>Let’s break it down</small></div>
              <div class="video-copy"><h3>${lesson.title}</h3><p id="video-caption">A clear, step-by-step explanation. Press play when you're ready.</p></div>
            </div>
            <div class="video-controls">
              <button class="video-play" id="video-play" aria-label="Play video">▶</button>
              <span class="video-time" id="video-time">0:00 / 0:${String(lesson.video.length * 3).padStart(2, "0")}</span>
              <div class="video-progress"><div class="video-progress-fill" id="video-progress-fill"></div></div>
              <span class="video-pill">CC</span>
            </div>
          </div>
        </div>
        <article class="lesson-body">
          <div class="lesson-title-row"><div><div class="lesson-number">LESSON ${String(activeLesson + 1).padStart(2, "0")} · ${course.short.toUpperCase()}</div><h2>${lesson.title}</h2></div></div>
          <p class="lesson-intro">${lesson.intro}</p>
          <div class="lesson-example"><strong>Let’s see it in action</strong><p>${lesson.example}</p></div>
        </article>
        <section class="assessment" aria-labelledby="assessment-title">
          <div class="assessment-head"><span class="assessment-icon">✓</span><h3 id="assessment-title">Quick self-check</h3><span>One question · no pressure</span></div>
          <p class="question">${lesson.question}</p>
          <div class="answer-list">${lesson.answers.map((answer, index) => `<button class="answer-option" data-answer="${index}"><span class="answer-letter">${String.fromCharCode(65 + index)}</span>${answer}</button>`).join("")}</div>
          <div class="feedback" id="feedback" role="status" aria-live="polite"></div>
          <div class="assessment-footer"><small>Choose an answer, then check your work.</small><button class="primary-btn" id="check-answer" data-next="false">Check answer</button></div>
        </section>
      </section>
      <aside class="lesson-sidebar">
        <div class="unit-header"><h3>${unitTitle}</h3><span>${done.length}/${course.lessons.length}</span></div>
        <div class="topic-list" aria-label="Lessons">
          ${course.lessons.map((topic, index) => `<button class="topic-item ${index === activeLesson ? "active" : ""} ${done.includes(index) ? "completed" : ""}" data-lesson="${index}">
            <span class="topic-check">${done.includes(index) ? "✓" : index + 1}</span><span>${topic.title}<span class="topic-duration">~5 min · Video + check</span></span></button>`).join("")}
        </div>
      </aside>
    </div>`;
  document.querySelector("#video-play").addEventListener("click", toggleVideo);
  document.querySelectorAll(".answer-option").forEach((option) => option.addEventListener("click", () => selectAnswer(Number(option.dataset.answer))));
  const checkButton = document.querySelector("#check-answer");
  checkButton.addEventListener("click", () => {
    if (checkButton.dataset.next === "true") {
      if (activeLesson < activeCourse.lessons.length - 1) {
        activeLesson += 1;
        selectedAnswer = null;
        render();
      } else {
        activeCourse = null;
        render();
      }
      return;
    }
    checkAnswer();
  });
  document.querySelectorAll(".topic-item").forEach((topic) => topic.addEventListener("click", () => {
    activeLesson = Number(topic.dataset.lesson);
    selectedAnswer = null;
    stopVideo();
    render();
  }));
}

function selectAnswer(index) {
  selectedAnswer = index;
  document.querySelectorAll(".answer-option").forEach((option) => {
    option.classList.toggle("selected", Number(option.dataset.answer) === index);
    option.classList.remove("incorrect");
  });
  const feedback = document.querySelector("#feedback");
  feedback.className = "feedback";
  feedback.textContent = "";
}

function checkAnswer() {
  if (selectedAnswer === null) {
    const feedback = document.querySelector("#feedback");
    feedback.textContent = "Choose an answer first — you can always change it.";
    feedback.className = "feedback show try-again";
    return;
  }
  const lesson = activeCourse.lessons[activeLesson];
  const feedback = document.querySelector("#feedback");
  if (selectedAnswer === lesson.correct) {
    feedback.textContent = `That’s right! ${lesson.explain}`;
    feedback.className = "feedback show good";
    const done = completed(activeCourse);
    if (!done.includes(activeLesson)) {
      progress[activeCourse.id] = [...done, activeLesson];
      saveProgress();
      const topic = document.querySelector(`.topic-item[data-lesson="${activeLesson}"]`);
      topic?.classList.add("completed");
      topic?.querySelector(".topic-check") && (topic.querySelector(".topic-check").textContent = "✓");
      document.querySelector(".unit-header span").textContent = `${completed(activeCourse).length}/${activeCourse.lessons.length}`;
      const progressFill = document.querySelector(".course-progress .progress-fill");
      if (progressFill) progressFill.style.width = `${Math.round(completed(activeCourse).length / activeCourse.lessons.length * 100)}%`;
      const progressText = document.querySelector(".course-progress > span");
      if (progressText) progressText.textContent = `${completed(activeCourse).length} / ${activeCourse.lessons.length} complete`;
    }
    document.querySelectorAll(".answer-option").forEach((option) => {
      option.disabled = true;
      if (Number(option.dataset.answer) === lesson.correct) option.classList.add("correct");
    });
    const checkButton = document.querySelector("#check-answer");
    checkButton.dataset.next = "true";
    checkButton.textContent = activeLesson < activeCourse.lessons.length - 1 ? "Next lesson →" : "Back to courses →";
  } else {
    feedback.textContent = "Not quite — give it another try. " + lesson.explain;
    feedback.className = "feedback show try-again";
    document.querySelector(`.answer-option[data-answer="${selectedAnswer}"]`)?.classList.add("incorrect");
  }
}

function toggleVideo() {
  if (videoTimer) {
    clearInterval(videoTimer);
    videoTimer = null;
    document.querySelector("#video-stage").classList.remove("is-playing");
    document.querySelector("#video-visual").classList.remove("playing");
    document.querySelector("#video-play").textContent = "▶";
    document.querySelector("#video-play").setAttribute("aria-label", "Play video");
    return;
  }
  const stage = document.querySelector("#video-stage");
  const button = document.querySelector("#video-play");
  const lesson = activeCourse.lessons[activeLesson];
  videoStep = 0;
  document.querySelector("#video-visual").innerHTML = `${lesson.video[0]}<small>Step 1 of ${lesson.video.length}</small>`;
  document.querySelector("#video-progress-fill").style.width = "0%";
  document.querySelector("#video-time").textContent = `0:00 / 0:${String(lesson.video.length * 3).padStart(2, "0")}`;
  stage.classList.add("is-playing");
  document.querySelector("#video-visual").classList.add("playing");
  button.textContent = "Ⅱ";
  button.setAttribute("aria-label", "Pause video");
  document.querySelector("#video-caption").textContent = "Follow each step as the idea comes together.";
  videoTimer = setInterval(() => {
    if (videoStep >= lesson.video.length - 1) {
      clearInterval(videoTimer);
      videoTimer = null;
      stage.classList.remove("is-playing");
      document.querySelector("#video-visual").classList.remove("playing");
      button.textContent = "▶";
      button.setAttribute("aria-label", "Play video");
      document.querySelector("#video-progress-fill").style.width = "100%";
      document.querySelector("#video-time").textContent = `0:${String(lesson.video.length * 3).padStart(2, "0")} / 0:${String(lesson.video.length * 3).padStart(2, "0")}`;
      document.querySelector("#video-caption").textContent = "Nice work — replay anytime to review the steps.";
      return;
    }
    videoStep += 1;
    const index = videoStep;
    document.querySelector("#video-visual").innerHTML = `${lesson.video[index]}<small>Step ${index + 1} of ${lesson.video.length}</small>`;
    document.querySelector("#video-progress-fill").style.width = `${(index + 1) / lesson.video.length * 100}%`;
    document.querySelector("#video-time").textContent = `0:${String((index + 1) * 3).padStart(2, "0")} / 0:${String(lesson.video.length * 3).padStart(2, "0")}`;
  }, 1400);
}

function stopVideo() {
  if (videoTimer) clearInterval(videoTimer);
  videoTimer = null;
  videoStep = 0;
  const stage = document.querySelector("#video-stage");
  if (stage) stage.classList.remove("is-playing");
  const visual = document.querySelector("#video-visual");
  if (visual) visual.classList.remove("playing");
  const button = document.querySelector("#video-play");
  if (button) {
    button.textContent = "▶";
    button.setAttribute("aria-label", "Play video");
  }
}

nav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-course]");
  if (button) openCourse(button.dataset.course);
});
page.addEventListener("click", (event) => {
  const button = event.target.closest("[data-course]");
  if (button) openCourse(button.dataset.course);
});
document.querySelector("#home-link").addEventListener("click", (event) => {
  event.preventDefault();
  activeCourse = null;
  stopVideo();
  render();
});
render();

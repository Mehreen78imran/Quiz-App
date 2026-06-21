
  (function() {
    // ---------- QUESTION BANK ----------
    const questionBank = {
      web: [
        { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "None"], correct: 0 },
        { q: "Which CSS property changes text color?", options: ["color", "font-color", "text-color", "background"], correct: 0 },
        { q: "What is the correct HTML tag for a line break?", options: ["<br>", "<break>", "<lb>", "<newline>"], correct: 0 },
        { q: "Which language is used for styling web pages?", options: ["HTML", "CSS", "JavaScript", "PHP"], correct: 1 },
        { q: "What does the 'alt' attribute in <img> do?", options: ["Alternative text", "Image source", "Tooltip", "Width"], correct: 0 },
        { q: "Which HTML tag is used for an unordered list?", options: ["<ul>", "<ol>", "<list>", "<li>"], correct: 0 },
        { q: "What is the default display of a div?", options: ["block", "inline", "flex", "grid"], correct: 0 },
        { q: "Which CSS property controls spacing between elements?", options: ["margin", "padding", "border", "spacing"], correct: 0 },
        { q: "What is the smallest heading tag?", options: ["<h6>", "<h1>", "<h3>", "<h2>"], correct: 0 },
        { q: "Which attribute is used to link CSS?", options: ["rel", "href", "src", "link"], correct: 0 }
      ],
      js: [
        { q: "Which keyword declares a variable in JS?", options: ["var", "let", "const", "All of them"], correct: 3 },
        { q: "What is the output of typeof null?", options: ["object", "null", "undefined", "number"], correct: 0 },
        { q: "Which method adds an element to the end of an array?", options: ["push()", "pop()", "shift()", "unshift()"], correct: 0 },
        { q: "What does '===' do?", options: ["Strict equality", "Abstract equality", "Assignment", "Type conversion"], correct: 0 },
        { q: "Which is a JavaScript framework?", options: ["React", "Angular", "Vue", "All"], correct: 3 },
        { q: "What is the output of 2 + '2'?", options: ["'22'", "4", "NaN", "undefined"], correct: 0 },
        { q: "Which method converts JSON to object?", options: ["JSON.parse()", "JSON.stringify()", "eval()", "Object.from()"], correct: 0 },
        { q: "What is closure?", options: ["Function with access to outer scope", "A loop", "A variable", "A class"], correct: 0 },
        { q: "Which loop runs at least once?", options: ["do-while", "while", "for", "for-in"], correct: 0 },
        { q: "What is the correct way to write a function?", options: ["function myFunc()", "myFunc: function()", "() => {}", "Both A & C"], correct: 3 }
      ],
      cyber: [
        { q: "What does VPN stand for?", options: ["Virtual Private Network", "Very Personal Network", "Virtual Public Network", "Verified Private Network"], correct: 0 },
        { q: "Which is a common phishing attack?", options: ["Email spoofing", "DDoS", "Malware", "SQL injection"], correct: 0 },
        { q: "What is ransomware?", options: ["Malware that encrypts files", "Virus that steals passwords", "Trojan", "Worm"], correct: 0 },
        { q: "What is the purpose of a firewall?", options: ["Filter network traffic", "Accelerate internet", "Encrypt data", "Store passwords"], correct: 0 },
        { q: "What is social engineering?", options: ["Manipulating people", "Hacking networks", "Writing malware", "Encryption"], correct: 0 },
        { q: "Which protocol is used for secure web browsing?", options: ["HTTPS", "HTTP", "FTP", "SSH"], correct: 0 },
        { q: "What is a zero-day vulnerability?", options: ["Unknown exploit", "Old bug", "Patchable issue", "Hardware flaw"], correct: 0 },
        { q: "What is the main goal of cybersecurity?", options: ["Protect data", "Increase speed", "Design networks", "Build apps"], correct: 0 },
        { q: "What is two-factor authentication?", options: ["Second verification step", "Two passwords", "Two users", "Encryption"], correct: 0 },
        { q: "What is a DDoS attack?", options: ["Overwhelming traffic", "Data breach", "Phishing", "Malware"], correct: 0 }
      ],
      gk: [
        { q: "What is the capital of France?", options: ["Paris", "London", "Berlin", "Madrid"], correct: 0 },
        { q: "Which planet is known as the Red Planet?", options: ["Mars", "Venus", "Jupiter", "Saturn"], correct: 0 },
        { q: "What is the largest ocean?", options: ["Pacific", "Atlantic", "Indian", "Arctic"], correct: 0 },
        { q: "How many continents are there?", options: ["7", "6", "5", "8"], correct: 0 },
        { q: "Which animal is known as the King of the Jungle?", options: ["Lion", "Tiger", "Elephant", "Gorilla"], correct: 0 },
        { q: "What is the boiling point of water?", options: ["100°C", "90°C", "120°C", "80°C"], correct: 0 },
        { q: "Which is the longest river?", options: ["Nile", "Amazon", "Yangtze", "Mississippi"], correct: 0 },
        { q: "What is the tallest mountain?", options: ["Everest", "K2", "Kangchenjunga", "Lhotse"], correct: 0 },
        { q: "Which is the smallest country?", options: ["Vatican City", "Monaco", "Nauru", "San Marino"], correct: 0 },
        { q: "What is the currency of Japan?", options: ["Yen", "Won", "Yuan", "Ringgit"], correct: 0 }
      ]
    };

    // ---------- APP STATE ----------
    let currentCategory = 'web';
    let questions = [];
    let currentIndex = 0;
    let score = 0;
    let timer = 15;
    let timerInterval = null;
    let isAnswerSelected = false;
    let highScore = 0;

    // DOM refs
    const mainArea = document.getElementById('mainArea');
    const startScreen = document.getElementById('startScreen');
    const questionArea = document.getElementById('questionArea');
    const resultScreen = document.getElementById('resultScreen');
    const categoryBadge = document.getElementById('categoryBadge');
    const timerDisplay = document.getElementById('timerDisplay');
    const scoreDisplay = document.getElementById('scoreDisplay');
    const progressFill = document.getElementById('progressFill');
    const questionText = document.getElementById('questionText');
    const optionsContainer = document.getElementById('optionsContainer');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const questionCounter = document.getElementById('questionCounter');
    const finalScore = document.getElementById('finalScore');
    const totalQuestionsResult = document.getElementById('totalQuestionsResult');
    const highScoreResult = document.getElementById('highScoreResult');
    const highScoreDisplay = document.getElementById('highScoreDisplay');
    const categorySelector = document.getElementById('categorySelector');
    const shuffleCheck = document.getElementById('shuffleCheck');
    const startQuizBtn = document.getElementById('startQuizBtn');
    const retryBtn = document.getElementById('retryBtn');
    const homeBtn = document.getElementById('homeBtn');

    // ---------- UTILS ----------
    function shuffleArray(arr) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }

    function loadHighScore() {
      const stored = localStorage.getItem('quizHighScore');
      highScore = stored ? parseInt(stored, 10) : 0;
      highScoreDisplay.textContent = highScore;
    }
    function updateHighScore(newScore) {
      if (newScore > highScore) {
        highScore = newScore;
        localStorage.setItem('quizHighScore', String(highScore));
        highScoreDisplay.textContent = highScore;
      }
    }

    // ---------- RENDER QUESTIONS ----------
    function renderQuestion() {
      if (!questions.length) return;
      const q = questions[currentIndex];
      questionText.textContent = q.q;
      optionsContainer.innerHTML = '';
      q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = String.fromCharCode(65 + idx) + '. ' + opt;
        btn.dataset.index = idx;
        btn.addEventListener('click', () => handleOptionClick(idx));
        optionsContainer.appendChild(btn);
      });
      // update counter & progress
      questionCounter.textContent = `${currentIndex+1} / ${questions.length}`;
      progressFill.style.width = `${((currentIndex+1) / questions.length) * 100}%`;
      scoreDisplay.textContent = `🏆 ${score} / ${questions.length}`;
      // enable/disable prev/next
      prevBtn.disabled = (currentIndex === 0);
      // reset answer flag
      isAnswerSelected = false;
      // highlight any previously selected answer? we clear styles.
      document.querySelectorAll('.option-btn').forEach(b => {
        b.classList.remove('correct', 'wrong', 'selected-correct', 'disabled-opt');
      });
      // if question was already answered? we track per question via a map
      if (answeredMap.has(currentIndex)) {
        const ans = answeredMap.get(currentIndex);
        isAnswerSelected = true;
        const btns = document.querySelectorAll('.option-btn');
        btns.forEach((b, i) => {
          b.classList.add('disabled-opt');
          if (i === ans.selected) {
            if (ans.selected === q.correct) {
              b.classList.add('correct');
            } else {
              b.classList.add('wrong');
            }
          }
          if (i === q.correct && ans.selected !== q.correct) {
            b.classList.add('correct'); // show correct
          }
        });
        // if answered, disable next? no, let it be enabled.
      }
      // if timer running clear and restart
      resetTimer();
      startTimer();
      // update category badge
      const catNames = { web:'Web Dev', js:'JavaScript', cyber:'Cybersecurity', gk:'General' };
      categoryBadge.textContent = catNames[currentCategory] || 'General';
    }

    // ---------- HANDLE OPTION CLICK ----------
    const answeredMap = new Map(); // index -> { selected, correct }

    function handleOptionClick(idx) {
      if (isAnswerSelected) return;
      const q = questions[currentIndex];
      const btns = document.querySelectorAll('.option-btn');
      // mark all disabled
      btns.forEach(b => b.classList.add('disabled-opt'));
      // highlight selected
      const selectedBtn = btns[idx];
      const isCorrect = (idx === q.correct);
      if (isCorrect) {
        selectedBtn.classList.add('correct');
        score++;
      } else {
        selectedBtn.classList.add('wrong');
        // highlight correct
        btns[q.correct].classList.add('correct');
      }
      // store answer
      answeredMap.set(currentIndex, { selected: idx, correct: q.correct });
      isAnswerSelected = true;
      // update score display
      scoreDisplay.textContent = `🏆 ${score} / ${questions.length}`;
      // stop timer
      stopTimer();
      // if last question, enable next as "finish"? we handle in next click.
    }

    // ---------- TIMER ----------
    function startTimer() {
      timer = 15;
      timerDisplay.textContent = `⏱️ ${timer}`;
      stopTimer();
      timerInterval = setInterval(() => {
        timer--;
        timerDisplay.textContent = `⏱️ ${timer}`;
        if (timer <= 0) {
          stopTimer();
          // auto select wrong if not answered
          if (!isAnswerSelected) {
            const btns = document.querySelectorAll('.option-btn');
            btns.forEach(b => b.classList.add('disabled-opt'));
            const q = questions[currentIndex];
            // highlight correct
            btns[q.correct].classList.add('correct');
            // mark as answered (but no score)
            answeredMap.set(currentIndex, { selected: -1, correct: q.correct });
            isAnswerSelected = true;
            // update display
            scoreDisplay.textContent = `🏆 ${score} / ${questions.length}`;
          }
        }
      }, 1000);
    }

    function resetTimer() {
      stopTimer();
      timer = 15;
      timerDisplay.textContent = `⏱️ ${timer}`;
    }

    function stopTimer() {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
    }

    // ---------- NAVIGATION ----------
    function goToPrev() {
      if (currentIndex > 0) {
        currentIndex--;
        renderQuestion();
      }
    }

    function goToNext() {
      if (currentIndex < questions.length - 1) {
        currentIndex++;
        renderQuestion();
      } else {
        // finish quiz
        finishQuiz();
      }
    }

    function finishQuiz() {
      stopTimer();
      // show result
      questionArea.style.display = 'none';
      resultScreen.style.display = 'block';
      finalScore.textContent = score;
      totalQuestionsResult.textContent = questions.length;
      updateHighScore(score);
      highScoreResult.textContent = `🏅 High score: ${highScore}`;
    }

    // ---------- START QUIZ ----------
    function startQuiz() {
      // get selected category
      const activeCat = document.querySelector('.cat-btn.active');
      if (activeCat) currentCategory = activeCat.dataset.cat;
      // load questions
      let raw = [...questionBank[currentCategory]];
      if (shuffleCheck.checked) {
        raw = shuffleArray(raw);
      }
      questions = raw;
      currentIndex = 0;
      score = 0;
      answeredMap.clear();
      // reset UI
      startScreen.style.display = 'none';
      questionArea.style.display = 'block';
      resultScreen.style.display = 'none';
      scoreDisplay.textContent = `🏆 0 / ${questions.length}`;
      renderQuestion();
    }

    // ---------- RESET TO HOME ----------
    function goHome() {
      stopTimer();
      startScreen.style.display = 'block';
      questionArea.style.display = 'none';
      resultScreen.style.display = 'none';
      // reset progress
      progressFill.style.width = '0%';
      timerDisplay.textContent = '⏱️ 15';
      loadHighScore();
    }

    // ---------- EVENT LISTENERS ----------
    // category selector
    categorySelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-btn');
      if (!btn) return;
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });

    startQuizBtn.addEventListener('click', startQuiz);
    retryBtn.addEventListener('click', startQuiz);
    homeBtn.addEventListener('click', goHome);

    prevBtn.addEventListener('click', goToPrev);
    nextBtn.addEventListener('click', goToNext);

    // keyboard support: arrow keys
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' && !prevBtn.disabled) prevBtn.click();
      if (e.key === 'ArrowRight') nextBtn.click();
    });

    // ---------- INIT ----------
    loadHighScore();
    // default category active
    document.querySelector('.cat-btn[data-cat="web"]').classList.add('active');
    // show highscore
    highScoreDisplay.textContent = highScore;
  })();
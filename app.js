// ===== NAVIGATION =====
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.section).classList.add('active');
    });
});


// ===== FLASHCARDS =====
let currentCards = [...flashcardsData];
let currentCardIndex = 0;
let knownCount = 0;
let isFlipped = false;

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function filterCards() {
    const category = document.getElementById('category-filter').value;
    currentCards = category === 'all' 
        ? [...flashcardsData] 
        : flashcardsData.filter(c => c.category === category);
    currentCardIndex = 0;
    knownCount = 0;
    updateCard();
}

function updateCard() {
    if (currentCards.length === 0) return;
    const card = currentCards[currentCardIndex];
    document.getElementById('card-front-text').textContent = card.front;
    document.getElementById('card-back-text').textContent = card.back;
    document.getElementById('card-counter').textContent = 
        `${currentCardIndex + 1} / ${currentCards.length}`;
    document.getElementById('cards-known').textContent = `Kan: ${knownCount}`;
    // Reset flip
    isFlipped = false;
    document.getElementById('flashcard').classList.remove('flipped');
}

document.getElementById('flip-card').addEventListener('click', () => {
    isFlipped = !isFlipped;
    document.getElementById('flashcard').classList.toggle('flipped');
});

document.getElementById('flashcard').addEventListener('click', () => {
    isFlipped = !isFlipped;
    document.getElementById('flashcard').classList.toggle('flipped');
});


document.getElementById('next-card').addEventListener('click', () => {
    currentCardIndex = (currentCardIndex + 1) % currentCards.length;
    updateCard();
});

document.getElementById('prev-card').addEventListener('click', () => {
    currentCardIndex = (currentCardIndex - 1 + currentCards.length) % currentCards.length;
    updateCard();
});

document.getElementById('shuffle-btn').addEventListener('click', () => {
    shuffleArray(currentCards);
    currentCardIndex = 0;
    knownCount = 0;
    updateCard();
});

document.getElementById('mark-correct').addEventListener('click', () => {
    knownCount++;
    currentCardIndex = (currentCardIndex + 1) % currentCards.length;
    updateCard();
});

document.getElementById('mark-wrong').addEventListener('click', () => {
    currentCardIndex = (currentCardIndex + 1) % currentCards.length;
    updateCard();
});

document.getElementById('category-filter').addEventListener('change', filterCards);

// Keyboard navigation for flashcards
document.addEventListener('keydown', (e) => {
    const flashcardsSection = document.getElementById('flashcards');
    if (!flashcardsSection.classList.contains('active')) return;
    if (e.key === 'ArrowRight') document.getElementById('next-card').click();
    if (e.key === 'ArrowLeft') document.getElementById('prev-card').click();
    if (e.key === ' ') { e.preventDefault(); document.getElementById('flip-card').click(); }
});

// Initialize flashcards
updateCard();


// ===== QUIZ =====
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let quizResults = [];

function startQuiz(limit) {
    const category = document.getElementById('quiz-category').value;
    let pool = category === 'all' 
        ? [...quizData] 
        : quizData.filter(q => q.category === category);
    shuffleArray(pool);
    quizQuestions = limit ? pool.slice(0, Math.min(limit, pool.length)) : pool;
    quizIndex = 0;
    quizScore = 0;
    quizAnswered = false;
    quizResults = [];
    document.getElementById('quiz-start-screen').style.display = 'none';
    document.getElementById('quiz-question-screen').style.display = 'block';
    document.getElementById('quiz-result-screen').style.display = 'none';
    showQuestion();
}

function showQuestion() {
    if (quizIndex >= quizQuestions.length) {
        showResults();
        return;
    }
    const q = quizQuestions[quizIndex];
    document.getElementById('quiz-counter').textContent = 
        `Fråga ${quizIndex + 1} av ${quizQuestions.length}`;
    document.getElementById('quiz-question').textContent = q.question;
    const progressPct = ((quizIndex) / quizQuestions.length) * 100;
    document.getElementById('quiz-progress-bar').style.width = progressPct + '%';
    
    const optionsDiv = document.getElementById('quiz-options');
    optionsDiv.innerHTML = '';
    quizAnswered = false;
    document.getElementById('quiz-next').style.display = 'none';
    
    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.textContent = opt;
        btn.addEventListener('click', () => selectAnswer(i));
        optionsDiv.appendChild(btn);
    });
}


function selectAnswer(index) {
    if (quizAnswered) return;
    quizAnswered = true;
    const q = quizQuestions[quizIndex];
    const options = document.querySelectorAll('.quiz-option');
    
    if (index === q.correct) {
        options[index].classList.add('correct');
        quizScore++;
        quizResults.push({question: q.question, correct: true, yourAnswer: q.options[index], rightAnswer: q.options[q.correct]});
    } else {
        options[index].classList.add('wrong');
        options[q.correct].classList.add('correct');
        quizResults.push({question: q.question, correct: false, yourAnswer: q.options[index], rightAnswer: q.options[q.correct]});
    }
    document.getElementById('quiz-next').style.display = 'inline-block';
}

function showResults() {
    document.getElementById('quiz-question-screen').style.display = 'none';
    document.getElementById('quiz-result-screen').style.display = 'block';
    const pct = Math.round((quizScore / quizQuestions.length) * 100);
    document.getElementById('result-score').textContent = pct + '%';
    document.getElementById('quiz-progress-bar').style.width = '100%';
    
    const circle = document.getElementById('result-circle');
    circle.className = 'result-circle';
    if (pct >= 80) circle.classList.add('great');
    else if (pct >= 50) circle.classList.add('ok');
    else circle.classList.add('poor');
    
    let text = '';
    if (pct >= 90) text = 'Fantastiskt! Du är redo för provet!';
    else if (pct >= 70) text = 'Bra jobbat! Repetera det du missade.';
    else if (pct >= 50) text = 'Helt ok, men du behöver plugga mer.';
    else text = 'Du behöver repetera materialet mer. Använd flashcards!';
    document.getElementById('result-text').textContent = text;
    
    // Show wrong answers
    const detailsDiv = document.getElementById('result-details');
    detailsDiv.innerHTML = '<h4>Frågor du missade:</h4>';
    const wrong = quizResults.filter(r => !r.correct);
    if (wrong.length === 0) {
        detailsDiv.innerHTML += '<p>Inga! Perfekt!</p>';
    } else {
        wrong.forEach(r => {
            detailsDiv.innerHTML += `<div class="wrong-answer">
                <p><strong>${r.question}</strong></p>
                <p>Ditt svar: <span class="wrong-text">${r.yourAnswer}</span></p>
                <p>Rätt svar: <span class="correct-text">${r.rightAnswer}</span></p>
            </div>`;
        });
    }
}


document.getElementById('start-quiz').addEventListener('click', () => startQuiz(10));
document.getElementById('start-quiz-all').addEventListener('click', () => startQuiz(null));
document.getElementById('quiz-next').addEventListener('click', () => {
    quizIndex++;
    showQuestion();
});
document.getElementById('quiz-restart').addEventListener('click', () => {
    document.getElementById('quiz-start-screen').style.display = 'block';
    document.getElementById('quiz-question-screen').style.display = 'none';
    document.getElementById('quiz-result-screen').style.display = 'none';
});

// ===== TIMELINE =====
function renderTimeline() {
    const container = document.getElementById('timeline-container');
    container.innerHTML = '';
    fullTimeline.forEach((item, i) => {
        const div = document.createElement('div');
        div.className = `timeline-item ${i % 2 === 0 ? 'left' : 'right'}`;
        div.innerHTML = `
            <div class="timeline-content">
                <span class="timeline-year">${item.year}</span>
                <p>${item.event}</p>
            </div>
        `;
        container.appendChild(div);
    });
}
renderTimeline();

// ===== CONCEPTS =====
function renderConcepts(filter = '') {
    const container = document.getElementById('concepts-grid');
    container.innerHTML = '';
    const filtered = conceptsData.filter(c => 
        filter === '' || 
        c.term.toLowerCase().includes(filter.toLowerCase()) ||
        c.definition.toLowerCase().includes(filter.toLowerCase()) ||
        c.category.toLowerCase().includes(filter.toLowerCase())
    );
    filtered.forEach(concept => {
        const div = document.createElement('div');
        div.className = 'concept-card';
        div.innerHTML = `
            <span class="concept-category">${concept.category}</span>
            <h4>${concept.term}</h4>
            <p>${concept.definition}</p>
        `;
        container.appendChild(div);
    });
}
renderConcepts();

document.getElementById('concept-search').addEventListener('input', (e) => {
    renderConcepts(e.target.value);
});


// ===== CONNECTIONS =====
function renderConnections() {
    const container = document.getElementById('connections-container');
    container.innerHTML = '';
    connectionsData.forEach(conn => {
        const div = document.createElement('div');
        div.className = 'connection-card';
        div.innerHTML = `
            <h3 class="connection-title">${conn.title}</h3>
            <div class="connection-content">${conn.content}</div>
        `;
        container.appendChild(div);
    });
}
renderConnections();

// ===== SUMMARY =====
function renderSummary() {
    const container = document.getElementById('summary-container');
    container.innerHTML = '';
    summaryData.forEach(item => {
        const div = document.createElement('div');
        div.className = 'summary-card';
        div.innerHTML = `
            <div class="summary-header" onclick="this.parentElement.classList.toggle('open')">
                <span class="summary-icon">${item.icon}</span>
                <h3>${item.title}</h3>
                <span class="summary-toggle">&#9660;</span>
            </div>
            <div class="summary-body">${item.content}</div>
        `;
        container.appendChild(div);
    });
}
renderSummary();

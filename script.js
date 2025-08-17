document.addEventListener('DOMContentLoaded', function() {
    const quizContainer = document.getElementById('quiz');
    const prevBtn = document.getElementById('prev');
    const nextBtn = document.getElementById('next');
    const submitBtn = document.getElementById('submit');
    const revealAllBtn = document.getElementById('reveal-all');
    const hideAllBtn = document.getElementById('hide-all');
    const printBtn = document.getElementById('print');
    const scoreEl = document.getElementById('score');
    const progressEl = document.getElementById('progress');
    
    let currentQuestion = 0;
    let score = 0;
    let userAnswers = Array(questions.length).fill(null);
    
    // Initialize quiz
    function buildQuiz() {
        quizContainer.innerHTML = '';
        
        const question = questions[currentQuestion];
        const questionEl = document.createElement('div');
        questionEl.className = 'question';
        
        const questionHTML = `
            <h3>${currentQuestion + 1}. ${question.question}</h3>
            <div class="options">
                ${question.options.map((option, index) => `
                    <div class="option" data-index="${index}">
                        ${String.fromCharCode(97 + index)}. ${option}
                    </div>
                `).join('')}
            </div>
            <div class="explanation">
                <strong>Explanation:</strong> ${question.explanation}
            </div>
        `;
        
        questionEl.innerHTML = questionHTML;
        quizContainer.appendChild(questionEl);
        
        // Highlight selected answer if exists
        if (userAnswers[currentQuestion] !== null) {
            const options = questionEl.querySelectorAll('.option');
            options[userAnswers[currentQuestion]].classList.add('selected');
        }
        
        // Update progress
        progressEl.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
        updateScore();
        
        // Set button states
        prevBtn.disabled = currentQuestion === 0;
        nextBtn.disabled = currentQuestion === questions.length - 1;
    }
    
    // Event listeners for options
    quizContainer.addEventListener('click', function(e) {
        const optionEl = e.target.closest('.option');
        if (!optionEl) return;
        
        const questionEl = optionEl.closest('.question');
        const allOptions = questionEl.querySelectorAll('.option');
        const selectedIndex = parseInt(optionEl.dataset.index);
        
        // Remove selected class from all options
        allOptions.forEach(opt => opt.classList.remove('selected'));
        
        // Add selected class to clicked option
        optionEl.classList.add('selected');
        
        // Store user answer
        userAnswers[currentQuestion] = selectedIndex;
        
        // Check if answer is correct
        const isCorrect = selectedIndex === questions[currentQuestion].correctAnswer;
        if (isCorrect) {
            optionEl.classList.add('correct');
        } else {
            optionEl.classList.add('incorrect');
            // Highlight correct answer
            allOptions[questions[currentQuestion].correctAnswer].classList.add('correct');
        }
        
        // Show explanation
        questionEl.querySelector('.explanation').classList.add('show');
        
        updateScore();
    });
    
    // Navigation buttons
    prevBtn.addEventListener('click', function() {
        if (currentQuestion > 0) {
            currentQuestion--;
            buildQuiz();
        }
    });
    
    nextBtn.addEventListener('click', function() {
        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            buildQuiz();
        }
    });
    
    // Submit button
    submitBtn.addEventListener('click', function() {
        const unanswered = userAnswers.filter(a => a === null).length;
        if (unanswered > 0) {
            if (!confirm(`You have ${unanswered} unanswered questions. Submit anyway?`)) {
                return;
            }
        }
        
        // Calculate final score
        score = userAnswers.reduce((total, answer, index) => {
            return total + (answer === questions[index].correctAnswer ? 1 : 0);
        }, 0);
        
        alert(`Quiz completed! Your score: ${score}/${questions.length}`);
    });
    
    // Control buttons
    revealAllBtn.addEventListener('click', function() {
        document.querySelectorAll('.explanation').forEach(el => {
            el.classList.add('show');
        });
    });
    
    hideAllBtn.addEventListener('click', function() {
        document.querySelectorAll('.explanation').forEach(el => {
            el.classList.remove('show');
        });
    });
    
    printBtn.addEventListener('click', function() {
        window.print();
    });
    
    // Update score display
    function updateScore() {
        const answered = userAnswers.filter(a => a !== null).length;
        const correct = userAnswers.reduce((total, answer, index) => {
            return total + (answer === questions[index].correctAnswer ? 1 : 0);
        }, 0);
        scoreEl.textContent = `Score: ${correct}/${answered}`;
    }
    
    // Initialize
    buildQuiz();
});
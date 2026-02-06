// Quiz state
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let selectedAnswer = null;
let quizMode = '';

// Screen navigation
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function showHome() {
    showScreen('homeScreen');
    resetQuiz();
}

function showUnitSelection() {
    showScreen('unitScreen');
}

// Confirm exit during quiz
function confirmExit() {
    if (confirm('Are you sure you want to exit? Your progress will be lost.')) {
        showHome();
    }
}

// Quiz initialization
function startRandomQuiz() {
    quizMode = 'random';
    currentQuestions = shuffleArray([...allQuestions]);
    startQuiz();
}

function startUnitQuiz(unitNumber) {
    quizMode = `unit-${unitNumber}`;
    currentQuestions = allQuestions.filter(q => q.unit === unitNumber);
    
    if (currentQuestions.length === 0) {
        alert(`Unit ${unitNumber} questions not available yet!`);
        return;
    }
    
    startQuiz();
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    selectedAnswer = null;
    
    showScreen('quizScreen');
    displayQuestion();
}

function retryQuiz() {
    if (quizMode === 'random') {
        startRandomQuiz();
    } else {
        const unitNumber = parseInt(quizMode.split('-')[1]);
        startUnitQuiz(unitNumber);
    }
}

// Display question
function displayQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    
    // Update progress
    document.getElementById('questionNumber').textContent = 
        `Question ${currentQuestionIndex + 1}/${currentQuestions.length}`;
    
    document.getElementById('unitInfo').textContent = 
        quizMode === 'random' ? `Unit ${question.unit}` : `Unit ${question.unit}`;
    
    const progress = ((currentQuestionIndex) / currentQuestions.length) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    
    // Display question
    document.getElementById('questionText').textContent = question.question;
    
    // Shuffle options
    const shuffledOptions = question.options.map((opt, idx) => ({text: opt, originalIndex: idx}));
    shuffleArrayInPlace(shuffledOptions);
    
    // Display options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    shuffledOptions.forEach((option, displayIndex) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option.text;
        optionDiv.onclick = () => selectOption(option.originalIndex, displayIndex);
        optionDiv.dataset.displayIndex = displayIndex;
        optionsContainer.appendChild(optionDiv);
    });
    
    // Reset next button
    document.getElementById('nextBtn').disabled = true;
    selectedAnswer = null;
}

// Handle option selection
function selectOption(originalIndex, displayIndex) {
    if (selectedAnswer !== null) return; // Already answered
    
    selectedAnswer = originalIndex;
    const question = currentQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    
    // Disable all options
    options.forEach(opt => opt.classList.add('disabled'));
    
    // Show correct/wrong
    if (originalIndex === question.correct) {
        options[displayIndex].classList.add('correct');
        score += 1;
        correctAnswers++;
    } else {
        options[displayIndex].classList.add('wrong');
        // Find and highlight the correct answer
        options.forEach((opt, idx) => {
            const optText = opt.textContent;
            if (optText === question.options[question.correct]) {
                opt.classList.add('correct');
            }
        });
        wrongAnswers++;
    }
    
    // Update score display
    document.getElementById('score').textContent = score;
    
    // Enable next button
    document.getElementById('nextBtn').disabled = false;
}

// Next question
function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < currentQuestions.length) {
        displayQuestion();
    } else {
        showResults();
    }
}

// Show results
function showResults() {
    const totalQuestions = currentQuestions.length;
    const percentage = Math.round((score / totalQuestions) * 100);
    
    document.getElementById('finalScore').textContent = `${score}/${totalQuestions}`;
    
    let message = '';
    if (percentage >= 90) {
        message = '🔥 Outstanding! You\'re ready for the exam!';
    } else if (percentage >= 75) {
        message = '👍 Great job! Keep practicing!';
    } else if (percentage >= 60) {
        message = '👌 Good effort! Review and try again!';
    } else {
        message = '💪 Keep practicing! You\'ll get better!';
    }
    
    document.getElementById('scoreMessage').textContent = message;
    document.getElementById('correctCount').textContent = correctAnswers;
    document.getElementById('wrongCount').textContent = wrongAnswers;
    document.getElementById('accuracy').textContent = `${percentage}%`;
    
    showScreen('resultsScreen');
}

// Reset quiz
function resetQuiz() {
    currentQuestions = [];
    currentQuestionIndex = 0;
    score = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    selectedAnswer = null;
    quizMode = '';
}

// Utility function to shuffle array
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Shuffle array in place
function shuffleArrayInPlace(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    showHome();
});

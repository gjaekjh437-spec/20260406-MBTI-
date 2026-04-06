const questions = [
    {
        question: "어떤 상황에서 더 편안함을 느끼나요?",
        answers: ["사람들과 어울릴 때", "혼자 있을 때", "작업에 집중할 때"]
    },
    {
        question: "결정을 내릴 때 주로 어떤 방식으로 하나요?",
        answers: ["감정에 따라", "논리적으로", "상황을 고려해서"]
    },
    {
        question: "어떤 일을 할 때 더 흥미를 느끼나요?",
        answers: ["새로운 사람 만나기", "새로운 지식 배우기", "문제를 해결하기"]
    },
    {
        question: "대화를 할 때 주로 어떤 스타일인가요?",
        answers: ["상대방의 감정을 고려함", "사실에 집중함", "상황을 이야기함"]
    },
    {
        question: "미래에 대해 생각할 때 어떤가요?",
        answers: ["상상하는 걸 좋아함", "계획을 세우는 걸 좋아함", "현재에 집중함"]
    },
    {
        question: "어떤 환경에서 더 잘 작업하나요?",
        answers: ["조용한 곳", "사람들이 있는 곳", "자유로운 곳"]
    },
    {
        question: "어떤 활동이 더 좋나요?",
        answers: ["여행", "독서", "취미 활동"]
    },
    {
        question: "문제를 해결할 때 주로 어떤 방법을 사용하나요?",
        answers: ["팀과 함께 논의", "혼자서 생각", "직관적으로"]
    },
    {
        question: "어떤 유형의 사람과 잘 어울리나요?",
        answers: ["사교적인 사람", "조용한 사람", "사람에게 관심이 많은 사람"]
    },
    {
        question: "어떤 종류의 영화가 더 좋나요?",
        answers: ["로맨스", "다큐멘터리", "액션"]
    }
];

const results = {
    "ENFJ": "당신은 ENFJ 타입입니다! 캐릭터: 주인공",
    "INFP": "당신은 INFP 타입입니다! 캐릭터: 서브 캐릭터",
    "INTJ": "당신은 INTJ 타입입니다! 캐릭터: 악당",
    "ESFP": "당신은 ESFP 타입입니다! 캐릭터: 조력자"
};

let currentQuestionIndex = 0;
let userAnswers = [];

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextButton = document.getElementById("next-button");
const regressButton = document.getElementById("regress-button");
const resultContainer = document.getElementById("result-container");
const resultElement = document.getElementById("result");
const restartButton = document.getElementById("restart-button");

function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;
    answersElement.innerHTML = "";

    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.innerText = answer;
        button.classList.add("answer-button");
        button.addEventListener("click", () => selectAnswer(index));
        answersElement.appendChild(button);
    });
}

function selectAnswer(answerIndex) {
    userAnswers.push(answerIndex);
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const mbtiType = determineMBTI();
    resultElement.innerText = results[mbtiType];
    resultContainer.classList.remove("hidden");
    document.getElementById("quiz-container").classList.add("hidden");
}

function determineMBTI() {
    // 간단한 로직으로 MBTI 유형 결정 (실제 MBTI 결정 로직은 더 복잡함)
    const score = userAnswers.reduce((a, b) => a + b, 0);
    if (score < 10) return "ENFJ";
    else if (score < 20) return "INFP";
    else if (score < 30) return "INTJ";
    else return "ESFP";
}

nextButton.addEventListener("click", showQuestion);
regressButton.addEventListener("click", () => {
    currentQuestionIndex = 0;
    userAnswers = [];
    resultContainer.classList.add("hidden");
    document.getElementById("quiz-container").classList.remove("hidden");
    showQuestion();
});
restartButton.addEventListener("click", () => {
    currentQuestionIndex = 0;
    userAnswers = [];
    resultContainer.classList.add("hidden");
    document.getElementById("quiz-container").classList.remove("hidden");
    showQuestion();
});

// 초기화
showQuestion();
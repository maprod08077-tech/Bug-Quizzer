const questions = [
    {
        question: "แมลงชนิดใดที่มีปีก?",
        answers: [
            { text: "มด", correct: false },
            { text: "ยุง", correct: true },
            { text: "ปลวกงาน", correct: false },
            { text: "แมงมุม", correct: false }
        ]
    },
    {
        question: "ผีเสื้อเกิดจากตัวอ่อนชนิดใด?",
        answers: [
            { text: "ดักแด้", correct: false },
            { text: "หนอนผีเสื้อ", correct: true },
            { text: "ตัวเต็มวัย", correct: false },
            { text: "ไข่", correct: false }
        ]
    },
    {
        question: "แมลงที่สามารถเปล่งเสียงร้องได้คือ?",
        answers: [
            { text: "แมลงสาบ", correct: false },
            { text: "จิ้งหรีด", correct: true },
            { text: "ผึ้ง", correct: false },
            { text: "ด้วง", correct: false }
        ]
    },
    {
        question: "แมลงชนิดใดต่อไปนี้มีเหล็กใน?",
        answers: [
            { text: "ผีเสื้อ", correct: false },
            { text: "ผึ้ง", correct: true },
            { text: "แมลงเต่าทอง", correct: false },
            { text: "แมลงปอ", correct: false }
        ]
    },
    {
        question: "ผึ้งตัวใดมีหน้าที่วางไข่?",
        answers: [
            { text: "ผึ้งงาน", correct: false },
            { text: "ผึ้งทหาร", correct: false },
            { text: "ผึ้งนางพญา", correct: true },
            { text: "ผึ้งโดรน", correct: false }
        ]
    },
    {
        question: "ด้วงปีกแข็งอยู่ในอันดับแมลงใด?",
        answers: [
            { text: "Coleoptera", correct: true },
            { text: "Lepidoptera", correct: false },
            { text: "Diptera", correct: false },
            { text: "Orthoptera", correct: false }
        ]
    },
    ({
        question: "แมลงปอใช้ส่วนใดในการจับเหยื่อ?",
        answers: [
            { text: "ขา", correct: false },
            { text: "ปีก", correct: false },
            { text: "กรามล่าง", correct: true },
            { text: "หนวด", correct: false }
        ]
    }),
    {
        question: "มดสื่อสารกันด้วยวิธีใด?",
        answers: [
            { text: "ร้องเสียง", correct: false },
            { text: "ส่งกลิ่นฟีโรโมน", correct: true },
            { text: "กัดกัน", correct: false },
            { text: "เต้นรำ", correct: false }
        ]
    },
    {
        question: "ด้วงดําดินมักกินอะไรเป็นอาหารหลัก?",
        answers: [
            { text: "พืชสด", correct: false },
            { text: "ใบไม้แห้งและซากพืช", correct: true },
            { text: "น้ำหวาน", correct: false },
            { text: "เลือดสัตว์", correct: false }
        ]
    },
    {
        question: "แมลงใดที่มีวงจรชีวิตแบบไม่สมบูรณ์?",
        answers: [
            { text: "ผีเสื้อ", correct: false },
            { text: "แมลงปอ", correct: true },
            { text: "ด้วง", correct: false },
            { text: "ผึ้ง", correct: false }
        ]
    },
    {
        question: "ส่วนใดของแมลงที่ใช้รับกลิ่น?",
        answers: [
            { text: "ขา", correct: false },
            { text: "ปีก", correct: false },
            { text: "หนวด", correct: true },
            { text: "กราม", correct: false }
        ]
    },
    {
        question: "แมลงบางชนิดลอกคราบเพื่ออะไร?",
        answers: [
            { text: "ขยายขนาดร่างกาย", correct: true },
            { text: "ผสมพันธุ์", correct: false },
            { text: "บินได้ดีขึ้น", correct: false },
            { text: "หาอาหาร", correct: false }
        ]
    },
    {
        question: "ด้วงอะไรที่มีชื่อเสียงในการกินไม้?",
        answers: [
            { text: "ด้วงหนวดยาว", correct: true },
            { text: "ด้วงกว่าง", correct: false },
            { text: "ด้วงมูลสัตว์", correct: false },
            { text: "ด้วงเต่าทอง", correct: false }
        ]
    },
    {
        question: "แมลงชนิดใดต่อไปนี้ดูดเลือดสัตว์เลี้ยงลูกด้วยนม?",
        answers: [
            { text: "กวางผา", correct: false },
            { text: "เหา", correct: false },
            { text: "หมัด", correct: true },
            { text: "หนอนผีเสื้อ", correct: false }
        ]
    },
    {
        question: "ผิวของผีเสื้อปกคลุมด้วยอะไร?",
        answers: [
            { text: "ขน", correct: false },
            { text: "เกล็ดเล็กๆ", correct: true },
            { text: "เมือกลื่น", correct: false },
            { text: "หนังแข็ง", correct: false }
        ]
    },
    {
        question: "จิ้งหรีดร้องเพลงโดยใช้ส่วนใด?",
        answers: [
            { text: "หนวดถูปีก", correct: false },
            { text: "ปีกถูปีก", correct: true },
            { text: "เท้าถูปีก", correct: false },
            { text: "หางถูพื้น", correct: false }
        ]
    },
    {
        question: "แมลงชนิดใดขึ้นชื่อว่าช่วยผสมเกสรพืชมากที่สุด?",
        answers: [
            { text: "ตัวเรือด", correct: false },
            { text: "ยุง", correct: false },
            { text: "ผึ้ง", correct: true },
            { text: "แมลงวัน", correct: false }
        ]
    },
    {
        question: "คนมักเลี้ยงแมลงอะไรเพื่อเอาไหม?",
        answers: [
            { text: "ด้วง", correct: false },
            { text: "จั๊กจั่น", correct: false },
            { text: "หนอนไหม", correct: true },
            { text: "ด้วงมูลสัตว์", correct: false }
        ]
    },
    {
        question: "แมลงชนิดใดต่อไปนี้เป็นศัตรูพืชที่สำคัญของข้าว?",
        answers: [
            { text: "ด้วงงวง", correct: false },
            { text: "เพลี้ยกระโดดสีน้ำตาล", correct: true },
            { text: "ผีเสื้อกลางคืน", correct: false },
            { text: "มด", correct: false }
        ]
    },
    {
        question: "คำว่า \"Metamorphosis\" ในแมลงหมายถึงอะไร?",
        answers: [
            { text: "การบินอพยพ", correct: false },
            { text: "การผสมพันธุ์", correct: false },
            { text: "การเปลี่ยนรูปร่างในวงจรชีวิต", correct: true },
            { text: "การดักจับเหยื่อ", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `คุณได้คะแนน ${score} / ${questions.length}`;
    nextButton.innerHTML = "เล่นอีกครั้ง";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();
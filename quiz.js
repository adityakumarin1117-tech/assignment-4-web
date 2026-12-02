/*
Project Name: JavaScript Quiz Game
Lab: JavaScript Assignment
Student Name: Aditya Kumar
Section: D - CSE Core
*/

// 1. Create an array of quiz questions and answers

const quizQuestions = [
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },

    {
        question: "What does CSS stand for?",
        answer: "cascading style sheets"
    },

    {
        question: "Which language is used for web development?",
        answer: "javascript"
    },

    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: "let"
    },

    {
        question: "Which symbol is used for comments in JavaScript (single line)?",
        answer: "//"
    }
];


// 2. Create a function to run the quiz

function runQuiz() {

    // 3. Initialize score
    let score = 0;

    // 4. Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // 5. Take input from the user
        let userAnswer = prompt(quizQuestions[i].question);

        // 6. Convert input to lowercase and remove extra spaces
        userAnswer = (userAnswer || "").toLowerCase().trim();

        // 7. Check the answer
        if (userAnswer === quizQuestions[i].answer) {

            score++;

            // 8. Correct answer feedback
            alert("Correct Answer! Well Done.");

        } else {

            // Wrong answer feedback
            alert(
                "Wrong Answer!\nCorrect Answer: " +
                quizQuestions[i].answer
            );

        }
    }

    // 9. Display final score
    alert(
        "Quiz Completed!\n\nYour Score: " +
        score + " / " + quizQuestions.length
    );

}


// 10. Start the quiz
runQuiz();

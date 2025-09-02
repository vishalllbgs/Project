
    const quiz = [
      {
        q: "1. What is the capital of France?",
        options: ["Berlin", "Paris", "Rome", "Madrid"],
        answer: 1
      },
      {
        q: "2. 2 + 2 = ?",
        options: ["3", "4", "5", "22"],
        answer: 2
      },
      {
        q: "3. Which language runs in a browser?",
        options: ["Python", "Java", "C++", "JavaScript"],
        answer: 3
      }
    ];

    let current = 0;
    let score = 0;

    function loadQuestion() {
      if (current >= quiz.length) {
        document.getElementById("question").textContent = "Quiz Completed!";
        document.getElementById("options").innerHTML = "";
        document.getElementById("score").textContent = "Your Score: " + score;
        return;
      }

      document.getElementById("question").textContent = quiz[current].q;
      const opts = quiz[current].options.map((opt, i) => 
        `<button onclick="checkAnswer(${i})">${opt}</button>`
      ).join("");
      document.getElementById("options").innerHTML = opts;
    }

    function checkAnswer(index) {
      if (index === quiz[current].answer) score++;
      current++;
      loadQuestion();
    }

    loadQuestion();
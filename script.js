const questions = [
      {
        kicker: "First things first",
        title: "What kind of date sounds fun?",
        hint: "Pick the vibe that feels most like you.",
        options: [
          ["Cozy café catch-up"],
          ["A sunset stroll"],
          ["Games and good laughs"],
          ["A little food trip"]
        ]
      },
      {
        kicker: "Let's make it ours",
        title: "What should we do together?",
        hint: "No big plans needed - just a little quality time.",
        options: [
          ["Walk and talk"],
          ["Take cute photos"],
          ["Explore somewhere new"],
          ["Play a game together"]
        ]
      },
      {
        kicker: "The important question",
        title: "What are we craving?",
        hint: "There are no wrong answers when snacks are involved.",
        options: [
          ["Something savory"],
          ["Comfort-food favorites"],
          ["Drinks and dessert"],
          ["Surprise me!"]
        ]
      },
      {
        kicker: "Getting ready",
        title: "What's our outfit vibe?",
        hint: "Whatever makes you feel comfortable and cute.",
        options: [
          ["Comfy and casual"],
          ["A little dressed up"],
          ["Relaxed and simple"],
          ["I'll let you choose"]
        ]
      },
      {
        kicker: "One last thing",
        title: "How should we end our date?",
        hint: "Let's finish the day with a little something sweet.",
        options: [
          ["One last dessert"],
          ["A quiet evening walk"],
          ["One last cute photo"],
          ["Keep talking, no rush"]
        ]
      }
    ];

    const answers = Array(questions.length).fill(null);
    let currentStep = 0;

    const invitation = document.getElementById("invitation");
    const quiz = document.getElementById("quiz");
    const complete = document.getElementById("complete");
    const questionTitle = document.getElementById("question-title");
    const questionHint = document.getElementById("question-hint");
    const questionKicker = document.getElementById("question-kicker");
    const optionsContainer = document.getElementById("options");
    const nextButton = document.getElementById("next-button");
    const backButton = document.getElementById("back-button");
    const progressCopy = document.getElementById("progress-copy");
    const progress = document.querySelector(".progress");
    const progressFill = document.getElementById("progress-fill");
    const note = document.getElementById("invite-note");
    function renderQuestion() {
      const question = questions[currentStep];
      questionKicker.textContent = question.kicker;
      questionTitle.textContent = question.title;
      questionHint.textContent = question.hint;
      progressCopy.textContent = `Question ${currentStep + 1} of ${questions.length}`;
      progress.setAttribute("aria-valuenow", String(currentStep + 1));
      progressFill.style.width = `${((currentStep + 1) / questions.length) * 100}%`;
      optionsContainer.replaceChildren();

      question.options.forEach(([label]) => {
        const option = document.createElement("button");
        option.type = "button";
        option.className = "option";
        option.setAttribute("aria-pressed", String(answers[currentStep] === label));
        const text = document.createElement("span");
        text.textContent = label;
        option.append(text);
        option.addEventListener("click", () => {
          answers[currentStep] = label;
          renderQuestion();
          optionsContainer.querySelector('[aria-pressed="true"]').focus();
        });
        optionsContainer.appendChild(option);
      });

      backButton.hidden = currentStep === 0;
      nextButton.disabled = !answers[currentStep];
      nextButton.textContent = currentStep === questions.length - 1 ? "See our plan" : "Next";
    }

    function showSummary() {
      const summary = document.getElementById("summary");
      summary.replaceChildren();
      const labels = ["Date vibe", "Our activity", "Food & drinks", "Outfit vibe", "The sweet ending"];
      answers.forEach((answer, index) => {
        const row = document.createElement("div");
        row.className = "summary-row";
        const label = document.createElement("span");
        label.className = "summary-label";
        label.textContent = labels[index];
        const value = document.createElement("span");
        value.className = "summary-answer";
        value.textContent = answer;
        row.append(label, value);
        summary.appendChild(row);
      });
      quiz.hidden = true;
      complete.hidden = false;
      document.getElementById("complete-title").focus();
    }

    document.getElementById("yes-button").addEventListener("click", () => {
      invitation.hidden = true;
      complete.hidden = true;
      quiz.hidden = false;
      currentStep = 0;
      renderQuestion();
      questionTitle.focus();
    });

    document.getElementById("no-button").addEventListener("click", () => {
      note.textContent = "No worries - thanks for being honest. Nothing will move forward. If you change your mind, the invitation is still here.";
    });

    nextButton.addEventListener("click", () => {
      if (!answers[currentStep]) return;
      if (currentStep === questions.length - 1) {
        showSummary();
        return;
      }
      currentStep += 1;
      renderQuestion();
      questionTitle.focus();
    });

    backButton.addEventListener("click", () => {
      if (currentStep === 0) return;
      currentStep -= 1;
      renderQuestion();
      questionTitle.focus();
    });

    document.getElementById("edit-button").addEventListener("click", () => {
      currentStep = 0;
      complete.hidden = true;
      quiz.hidden = false;
      renderQuestion();
      questionTitle.focus();
    });


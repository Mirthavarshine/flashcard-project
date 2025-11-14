document.addEventListener("DOMContentLoaded", function () {
  
  const cards = [
    {
      question: "Which keyword declares a block-scoped variable?",
      options: ["var", "let", "function", "class"],
      correctIndex: 1,
      explanation: "'let' declares a block-scoped variable. 'var' is function-scoped."
    },
    {
      question: "Which method parses a JSON string to object?",
      options: ["JSON.stringify()", "JSON.parse()", "parseJSON()", "toObject()"],
      correctIndex: 1,
      explanation: "JSON.parse() converts a JSON string into a JavaScript object."
    },
    {
      question: "What does DOM stand for?",
      options: ["Document Object Model", "Data Object Model", "Display Object Model", "Document Oriented Model"],
      correctIndex: 0,
      explanation: "DOM stands for Document Object Model — the page structure JS can access."
    }
  ];

  let current = 0;

 
  const flashcard = document.getElementById("flashcard");
  const qEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const backCorrect = document.getElementById("correct-answer");
  const backExpl = document.getElementById("explanation");
  const progressEl = document.getElementById("progress");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");

  function renderCard()
   {
 
    flashcard.classList.remove("flipped");
    optionsEl.innerHTML = "";
    backCorrect.textContent = "";
    backExpl.textContent = "";

    const card = cards[current];
    qEl.textContent = card.question;
    progressEl.textContent = `Question ${current + 1} of ${cards.length}`;

    
    card.options.forEach((opt, i) => {
      const b = document.createElement("button");
      b.className = "option-btn";
      b.textContent = opt;
      b.disabled = false;

      b.addEventListener("click", function () 
      {
        handleChoice(b, i);
      });

      optionsEl.appendChild(b);
    });

    
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === cards.length - 1;
  }

  function handleChoice(button, chosenIndex)
   {
    const card = cards[current];

    
    const allButtons = optionsEl.querySelectorAll("button");
    allButtons.forEach(btn => btn.disabled = true);

    if (chosenIndex === card.correctIndex) 
      {
      
      button.classList.add("correct");
      
      backCorrect.textContent = card.options[card.correctIndex];
      backExpl.textContent = card.explanation;
     
    }
     else 
      {

      button.classList.add("wrong");
      backCorrect.textContent = card.options[card.correctIndex];
      backExpl.textContent = card.explanation;
    
      setTimeout(() => {
        flashcard.classList.add("flipped");
      }, 400);
    }
  }

 
  prevBtn.addEventListener("click", function () 
  {
    if (current > 0) {
      current--;
      renderCard();
    }
  });

  nextBtn.addEventListener("click", function () 
  {
    if (current < cards.length - 1) 
      {
      current++;
      renderCard();
    }
  });

 
  renderCard();
});


const months = [
  {
    number: "01",
    name: "December 2025",
    title: "The Beginning Again",
    memory: "We started talking, and suddenly there was so much excitement again. Endless conversations, late-night talks, laughter, and the fun of having each other to talk to."
  },
  {
    number: "02",
    name: "January 2026",
    title: "Getting Closer",
    memory: "We started becoming more comfortable with each other. Little by little, we grew closer and made more space for each other in our everyday lives."
  },
  {
    number: "03",
    name: "February 2026",
    title: "A Little Bit of Everything",
    memory: "We were both sick, had a few disagreements, and still kept going. Not everything was perfect, but we were still thriving in our own way."
  },
  {
    number: "04",
    name: "March 2026",
    title: "The Ticket",
    memory: "I bought my ticket to Nepal. Suddenly, something that had felt so far away started becoming real."
  },
  {
    number: "05",
    name: "April 2026",
    title: "Counting the Days",
    memory: "The excitement kept growing. We were getting closer to the moment we had been waiting for."
  },
  {
    number: "06",
    name: "May 2026",
    title: "Finally Together",
    memory: "After so much waiting, we finally met in person. All the excitement, anticipation, and conversations became real memories."
  },
  {
    number: "07",
    name: "June 2026",
    title: "Our Little Adventures",
    memory: "Spending time together, having fun, laughing, and enjoying the moments that we had waited so long for."
  },
  {
    number: "08",
    name: "July 2026",
    title: "More Memories",
    memory: "Another month of being together, enjoying the little things, and creating memories to look back on."
  },
  {
    number: "09",
    name: "August 2026",
    title: "Miles Apart",
    memory: "Distance became part of our everyday lives again. We continued learning how to keep each other close even when we were far away."
  },
  {
    number: "10",
    name: "September 2026",
    title: "Learning Each Other",
    memory: "We kept getting to know each other better. Long distance wasn't always easy, but we continued finding ways to stay connected."
  },
  {
    number: "11",
    name: "October 2026",
    title: "Another Chapter",
    memory: "More conversations, more little moments, and more lessons about understanding each other."
  },
  {
    number: "12",
    name: "November 2026",
    title: "Looking Back",
    memory: "A month to reflect on everything we experienced, everything we learned, and all the memories we made."
  },
  {
    number: "13",
    name: "December 2026",
    title: "One Year of Us",
    memory: "One year since December 7, 2025. A whole year of moments, memories, laughter, challenges, and a story that will always be part of our lives."
  }
];

const monthsContainer = document.getElementById("months-container");

months.forEach(month => {
  const card = document.createElement("article");
  card.className = "month-card";

  const number = document.createElement("p");
  number.className = "month-number";
  number.textContent = `Memory ${month.number}`;

  const heading = document.createElement("h3");
  heading.textContent = month.name;

  const title = document.createElement("strong");
  title.textContent = month.title;

  const paragraph = document.createElement("p");
  paragraph.textContent = month.memory;

  card.append(number, heading, title, paragraph);
  monthsContainer.appendChild(card);
});

// Quiz
const questions = [
  {
    question: "When did we officially get back together?",
    answers: ["December 7, 2025", "January 1, 2025", "May 2026", "December 2024"],
    correct: 0
  },
  {
    question: "Where did we first meet?",
    answers: ["At a restaurant", "At school in Nepal", "Online", "At a party"],
    correct: 1
  },
  {
    question: "When did we finally meet in person?",
    answers: ["March 2026", "April 2026", "May 2026", "June 2026"],
    correct: 2
  }
];

let currentQuestion = 0;

function showQuestion() {
  const q = questions[currentQuestion];

  document.getElementById("question").textContent = q.question;
  document.getElementById("game-result").textContent = "";
  document.getElementById("next-question").hidden = true;

  const answers = document.getElementById("answers");
  answers.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.textContent = answer;

    button.addEventListener("click", () => {
      const result = document.getElementById("game-result");

      if (index === q.correct) {
        result.textContent = "Correct! You remember us. ♡";
      } else {
        result.textContent = "Oops! Try remembering our story. ♡";
      }

      answers.querySelectorAll("button").forEach(btn => {
        btn.disabled = true;
      });

      document.getElementById("next-question").hidden = false;
    });

    answers.appendChild(button);
  });
}

document.getElementById("next-question").addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion >= questions.length) {
    currentQuestion = 0;
  }

  showQuestion();
});

showQuestion();

// Random reasons
const reasons = [
  "Because of the way you make ordinary conversations memorable.",
  "Because our late-night talks became some of my favorite memories.",
  "Because you have been part of so many chapters of my life.",
  "Because there is always something to laugh about with you.",
  "Because even the little moments matter.",
  "Because our story is uniquely ours."
];

document.getElementById("reason-button").addEventListener("click", () => {
  const random = Math.floor(Math.random() * reasons.length);
  document.getElementById("reason-result").textContent = reasons[random];
});

// Open When letters
const letters = {
  miss: "If you're missing me, remember all the little moments we shared. Distance doesn't erase the memories we made. Sending you the biggest hug. ♡",
  sad: "It's okay to have difficult days. Take a breath, be kind to yourself, and remember that you deserve happiness and peace.",
  happy: "I hope you enjoy every bit of your happiness. Never stop smiling, laughing, and celebrating the little things.",
  fight: "Even when we disagree, I hope we remember to listen, understand, and treat each other with kindness."
};

document.querySelectorAll(".envelope").forEach(envelope => {
  envelope.addEventListener("click", () => {
    const key = envelope.dataset.letter;
    const letterBox = document.getElementById("open-letter");

    letterBox.textContent = letters[key];
    letterBox.hidden = false;
    letterBox.scrollIntoView({ behavior: "smooth", block: "center" });
  });
});

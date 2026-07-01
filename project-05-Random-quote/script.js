const quotes = [
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
  },
  {
    text: "Code is like humor. When you have to explain it, it’s bad.",
    author: "Cory House",
  },
  {
    text: "Make it work, make it right, make it fast.",
    author: "Kent Beck",
  },
  {
    text: "Clean code always looks like it was written by someone who cares.",
    author: "Michael Feathers",
  },
  {
    text: "Of course, it’s boxing; but it’s also programming. Software is a great combination between artistry and engineering.",
    author: "Bill Gates",
  },
  {
    text: "Knowledge is power.",
    author: "Francis Bacon",
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "Simplicity is the soul of efficiency.",
    author: "Austin Freeman",
  },
  {
    text: "Before software can be reusable it first has to be usable.",
    author: "Ralph Johnson",
  },
  {
    text: "There are only two hard things in Computer Science: cache invalidation and naming things.",
    author: "Phil Karlton",
  },
  {
    text: "In order to be irreplaceable one must always be different.",
    author: "Coco Chanel",
  },
  {
    text: "What one man can do in one week, two men can do in two weeks.",
    author: "Fred Brooks",
  },
  {
    text: "Programming isn't about what you know; it's about what you can figure out.",
    author: "Chris Pine",
  },
  {
    text: "Just because something doesn’t do what you planned it to do doesn’t mean it’s useless.",
    author: "Thomas Edison",
  },
  {
    text: "Confusion is part of programming.",
    author: "Felienne Hermans",
  },
  {
    text: "The standard you walk past is the standard you accept.",
    author: "David Morrison",
  },
  {
    text: "Talk is cheap. Show me the code.",
    author: "Linus Torvalds",
  },
  {
    text: "Programs must be written for people to read, and only incidentally for machines to execute.",
    author: "Harold Abelson",
  },
  {
    text: "You miss 100% of the shots you don't take.",
    author: "Wayne Gretzky",
  },
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
  },
];

const quoteDisplay = document.getElementById("quote");
const authorDisplay = document.getElementById("author");
const button = document.querySelector("button");
function generateQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];

  quoteDisplay.textContent = `"${randomQuote.text}"`;
  authorDisplay.textContent = `— ${randomQuote.author}`;
}

button.addEventListener("click", generateQuote);

generateQuote();

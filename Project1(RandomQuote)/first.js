const quotes = [
    "Stay hungry, stay foolish.",
    "Life is what happens when you're busy making other plans.",
    "Do or do not. There is no try.",
    "The only limit to our realization of tomorrow is our doubts of today.",
    "Keep calm and carry on.",
    "In the middle of every difficulty lies opportunity.",
    "Believe you can and you're halfway there.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "Your time is limited, don't waste it living someone else's life.",
    "What you get by achieving your goals is not as important as what you become by achieving your goals.",
    "Dream big and dare to fail.",
    "The best way to predict the future is to create it.",
    "Hardships often prepare ordinary people for an extraordinary destiny.",
    "Don't watch the clock; do what it does. Keep going.",
    "Push yourself, because no one else is going to do it for you.",
    "Great things never come from comfort zones.",
    "If you’re going through hell, keep going.",
    "Discipline is the bridge between goals and accomplishment.",
    "Success usually comes to those who are too busy to be looking for it.",
    "It always seems impossible until it’s done."
];

const button=document.querySelector('button');
const quote=document.querySelector('h1');

button.addEventListener('click',()=>{
    const index=Math.floor(Math.random()*20);
    quote.textContent=quotes[index];
})

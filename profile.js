// Predefined Array of Objects containing Quote Data
const quotes = [
    {
        text: "Success is the sum of small efforts repeated daily.",
        author: "Robert Collier"
    },
    {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Strive not to be a success, but rather to be of value.",
        author: "Albert Einstein"
    },
    {
        text: "It always seems impossible until it's done.",
        author: "Nelson Mandela"
    },
    {
        text: "Your time is limited, so don't waste it living someone else's life.",
        author: "Steve Jobs"
    }
];

// Array of vibrant background colors for Bonus Feature
const backgroundColors = [
    "blue", "gray", "#2c7a7b", "#4c51bf", "#b7791f", "#2f855a", "#9b2c2c"
];

// DOM Elements Selection
const quoteText = document.getElementById("quote");
const quoteAuthor = document.getElementById("author");
const newQuoteBtn = document.getElementById("new-quote-btn");
const copyBtn = document.getElementById("copy-btn");

// Global Variable to prevent consecutive duplicate quotes
let lastIndex = -1;

// Core Function: Generate and Render Random Quote
function generateQuote() {
    let randomIndex;
    
    // Ensure the new random quote isn't identical to the one currently displayed
    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === lastIndex);
    
    lastIndex = randomIndex;
    
    const randomQuote = quotes[randomIndex];
    
    
    quoteText.textContent = `"${randomQuote.text}"`;
    quoteAuthor.textContent = `- ${randomQuote.author}`;
    
    // Bonus Feature: Change page background color dynamically
    changeBackgroundColor();
}

function changeBackgroundColor() {
    const colorIndex = Math.floor(Math.random() * backgroundColors.length);
    document.body.style.backgroundColor = backgroundColors[colorIndex];
}


async function copyToClipboard() {
    const textToCopy = `${quoteText.textContent} ${quoteAuthor.textContent}`;
    try {
        await navigator.clipboard.writeText(textToCopy);
        
        // Brief visual indicator feedback
        const originalText = copyBtn.textContent;
        copyBtn.textContent = "✅ Copied!";
        copyBtn.disabled = true;
        
        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.disabled = false;
        }, 1500);
    } catch (err) {
        console.error("Failed to copy text: ", err);
    }
}

// Event Listeners
newQuoteBtn.addEventListener("click", generateQuote);
copyBtn.addEventListener("click", copyToClipboard);

// Initial Load Event Execution
document.addEventListener("DOMContentLoaded", generateQuote);
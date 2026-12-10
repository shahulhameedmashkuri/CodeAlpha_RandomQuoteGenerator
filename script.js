// Quote Database

const quotes = [
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt",
        category: "Motivation"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan",
        category: "Motivation"
    },
    {
        text: "Great things never come from comfort zones.",
        author: "Unknown",
        category: "Motivation"
    },
    {
        text: "Success is the sum of small efforts repeated daily.",
        author: "Robert Collier",
        category: "Success"
    },
    {
        text: "Success usually comes to those who are too busy to be looking for it.",
        author: "Henry David Thoreau",
        category: "Success"
    },
    {
        text: "Your future depends on what you do today.",
        author: "Mahatma Gandhi",
        category: "Life"
    },
    {
        text: "Life is what happens when you're busy making other plans.",
        author: "John Lennon",
        category: "Life"
    },
    {
        text: "Education is the most powerful weapon which you can use to change the world.",
        author: "Nelson Mandela",
        category: "Education"
    },
    {
        text: "The beautiful thing about learning is that nobody can take it away from you.",
        author: "B.B. King",
        category: "Education"
    },
    {
        text: "The secret of getting ahead is getting started.",
        author: "Mark Twain",
        category: "Success"
    },
    {
        text: "It always seems impossible until it's done.",
        author: "Nelson Mandela",
        category: "Motivation"
    },
    {
        text: "Live as if you were to die tomorrow. Learn as if you were to live forever.",
        author: "Mahatma Gandhi",
        category: "Life"
    }
];

// Application Variables

let currentQuote = null;

let favorites = JSON.parse(
    localStorage.getItem("favoriteQuotes")
) || [];

let quoteCount = Number(
    localStorage.getItem("quoteCount")
) || 0;

let filteredQuotes = [...quotes];


// Display Quote

function displayQuote(quote, countView = true) {

    currentQuote = quote;

    document.getElementById("quote").textContent =
        `"${quote.text}"`;

    document.getElementById("author").textContent =
        `- ${quote.author}`;

    document.getElementById("quoteCategory").textContent =
        quote.category;

    if (countView) {

        quoteCount++;

        localStorage.setItem("quoteCount", quoteCount);

        document.getElementById("quoteCount").textContent =
            quoteCount;
    }
}


// Random Quote

function newQuote() {

    if (filteredQuotes.length === 0) {

        alert("No quotes available!");

        return;
    }

    const randomIndex = Math.floor(
        Math.random() * filteredQuotes.length
    );

    displayQuote(filteredQuotes[randomIndex]);
}


// Category Filter

function filterQuotes() {

    const category =
        document.getElementById("category").value;

    document.getElementById("searchInput").value = "";

    filteredQuotes = category === "All"
        ? [...quotes]
        : quotes.filter(q => q.category === category);

    newQuote();
}


// Search Quotes

function searchQuotes() {

    const searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const category =
        document.getElementById("category").value;

    const categoryQuotes = category === "All"
        ? quotes
        : quotes.filter(q => q.category === category);

    const results = categoryQuotes.filter(q =>
        q.text.toLowerCase().includes(searchValue) ||
        q.author.toLowerCase().includes(searchValue)
    );

    filteredQuotes = results;

    if (results.length === 0) {

        currentQuote = null;

        document.getElementById("quote").textContent =
            "No matching quotes found.";

        document.getElementById("author").textContent = "";

        document.getElementById("quoteCategory").textContent = "";

        return;
    }

    displayQuote(results[0], false);
}


// Copy Quote

async function copyQuote() {

    if (!currentQuote) {

        alert("Please select a quote first!");

        return;
    }

    const text =
        `"${currentQuote.text}" - ${currentQuote.author}`;

    try {

        await navigator.clipboard.writeText(text);

        alert("Quote copied successfully!");

    } catch (error) {

        alert("Copy is not supported in this browser.");
    }
}


// Share Quote

async function shareQuote() {

    if (!currentQuote) {

        alert("Please select a quote first!");

        return;
    }

    const text =
        `"${currentQuote.text}" - ${currentQuote.author}`;

    if (navigator.share) {

        try {

            await navigator.share({
                title: "Inspirational Quote",
                text: text
            });

        } catch (error) {

            console.log("Sharing cancelled or unavailable.");
        }

    } else {

        alert("Sharing is not supported in this browser.");
    }
}


// Add Favorite

function addFavorite() {

    if (!currentQuote) {

        alert("Please select a quote first!");

        return;
    }

    const exists = favorites.some(
        q => q.text === currentQuote.text
    );

    if (exists) {

        alert("This quote is already in favorites!");

        return;
    }

    favorites.push(currentQuote);

    localStorage.setItem(
        "favoriteQuotes",
        JSON.stringify(favorites)
    );

    displayFavorites();

    alert("Added to favorites!");
}


// Display Favorites

function displayFavorites() {

    const container =
        document.getElementById("favorites");

    container.innerHTML = "";

    if (favorites.length === 0) {

        const message = document.createElement("p");

        message.className = "empty-message";

        message.textContent = "No favorite quotes yet.";

        container.appendChild(message);

        return;
    }

    favorites.forEach((quote, index) => {

        const item = document.createElement("div");

        const text = document.createElement("p");

        text.textContent =
            `"${quote.text}" - ${quote.author}`;

        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.onclick = () => removeFavorite(index);

        item.appendChild(text);

        item.appendChild(removeButton);

        container.appendChild(item);
    });
}


// Remove Favorite

function removeFavorite(index) {

    favorites.splice(index, 1);

    localStorage.setItem(
        "favoriteQuotes",
        JSON.stringify(favorites)
    );

    displayFavorites();
}


// Daily Quote

function displayDailyQuote() {

    const today = new Date();

    const startOfYear = new Date(today.getFullYear(), 0, 0);

    const dayNumber = Math.floor(
        (today - startOfYear) / (1000 * 60 * 60 * 24)
    );

    const dailyIndex = dayNumber % quotes.length;

    const daily = quotes[dailyIndex];

    document.getElementById("dailyQuote").textContent =
        `"${daily.text}"`;

    document.getElementById("dailyAuthor").textContent =
        `- ${daily.author}`;
}


// Initial Setup

document.getElementById("newQuoteBtn").addEventListener(
    "click", newQuote
);

document.getElementById("copyBtn").addEventListener(
    "click", copyQuote
);

document.getElementById("favoriteBtn").addEventListener(
    "click", addFavorite
);

document.getElementById("shareBtn").addEventListener(
    "click", shareQuote
);

document.getElementById("category").addEventListener(
    "change", filterQuotes
);

document.getElementById("searchInput").addEventListener(
    "input", searchQuotes
);

document.getElementById("quoteCount").textContent =
    quoteCount;

displayDailyQuote();

displayFavorites();

newQuote();
// News data - in a real app, this would come from an API
const newsData = {
    breaking: [
        {
            id: 1,
            title: "Global Summit Addresses Climate Change Concerns",
            excerpt: "World leaders gather to discuss urgent measures against rising global temperatures and environmental challenges.",
            category: "politics",
            image: "https://source.unsplash.com/random/600x400/?politics",
            author: "John Smith",
            time: "2 hours ago"
        },
        {
            id: 2,
            title: "New AI Breakthrough Revolutionizes Healthcare Diagnostics",
            excerpt: "Researchers develop an AI system that can detect diseases with unprecedented accuracy.",
            category: "technology",
            image: "https://source.unsplash.com/random/600x400/?technology",
            author: "Sarah Johnson",
            time: "5 hours ago"
        },
        {
            id: 3,
            title: "National Team Secures Championship After Dramatic Final",
            excerpt: "In a thrilling match that went into overtime, the underdog team clinched victory with a last-minute goal.",
            category: "sports",
            image: "https://source.unsplash.com/random/600x400/?sports",
            author: "Mike Williams",
            time: "1 day ago"
        }
    ],
    latest: [
        {
            id: 4,
            title: "Stock Markets Reach All-Time High Amid Economic Recovery",
            excerpt: "Investors celebrate as major indices break records following positive economic indicators.",
            category: "business",
            image: "https://source.unsplash.com/random/600x400/?business",
            author: "Emma Davis",
            time: "3 hours ago"
        },
        {
            id: 5,
            title: "Breakthrough in Cancer Research Offers New Hope",
            excerpt: "Scientists discover a novel approach to targeting cancer cells while sparing healthy tissue.",
            category: "health",
            image: "https://source.unsplash.com/random/600x400/?health",
            author: "Dr. Lisa Chen",
            time: "6 hours ago"
        },
        {
            id: 6,
            title: "Award-Winning Film Director Announces New Project",
            excerpt: "The acclaimed filmmaker reveals details about an upcoming movie featuring an all-star cast.",
            category: "entertainment",
            image: "https://source.unsplash.com/random/600x400/?entertainment",
            author: "Alex Turner",
            time: "1 day ago"
        }
    ]
};

// DOM elements
const breakingNewsContainer = document.getElementById('breaking-news');
const latestNewsContainer = document.getElementById('latest-news');

// Function to create a news card
function createNewsCard(article) {
    return `
        <article class="news-card">
            <img src="${article.image}" alt="${article.title}" class="news-image">
            <div class="news-content">
                <span class="news-category ${article.category}">${article.category.charAt(0).toUpperCase() + article.category.slice(1)}</span>
                <h3 class="news-title">${article.title}</h3>
                <p class="news-excerpt">${article.excerpt}</p>
                <div class="news-meta">
                    <span>${article.time}</span>
                    <span>By ${article.author}</span>
                </div>
            </div>
        </article>
    `;
}

// Function to populate news sections
function populateNews() {
    // Add loading state
    breakingNewsContainer.innerHTML = '<div class="loading">Loading breaking news...</div>';
    latestNewsContainer.innerHTML = '<div class="loading">Loading latest news...</div>';
    
    // Simulate API delay
    setTimeout(() => {
        // Populate breaking news
        breakingNewsContainer.innerHTML = '';
        newsData.breaking.forEach(article => {
            breakingNewsContainer.innerHTML += createNewsCard(article);
        });
        
        // Populate latest news
        latestNewsContainer.innerHTML = '';
        newsData.latest.forEach(article => {
            latestNewsContainer.innerHTML += createNewsCard(article);
        });
        
        // Animate cards after they're added to DOM
        animateNewsCards();
    }, 1000);
}

// Function to animate news cards
function animateNewsCards() {
    const newsCards = document.querySelectorAll('.news-card');
    
    newsCards.forEach((card, index) => {
        // Add transition delay for staggered animation
        card.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        
        // Trigger animation
        setTimeout(() => {
            card.classList.add('visible');
        }, 100);
    });
}

// Mobile menu toggle
function setupMobileMenu() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    
    mobileMenu.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
}

// Initialize the website
function init() {
    console.log('NewsDaily website initialized!');
    
    // Populate news
    populateNews();
    
    // Setup mobile menu
    setupMobileMenu();
    
    // Add scroll event listener for additional animations
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero');
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
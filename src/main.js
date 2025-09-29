import './style.css';
import { createPage } from './layout.js';
import { HomePage } from './pages/home.js';
import { ServicesPage } from './pages/services.js';
import { AboutPage } from './pages/about.js';
import { NotaryPage } from './pages/notary.js';
import { BusinessPage } from './pages/business.js';
import { IndividualPage } from './pages/individual.js';
import { LegalisationPage } from './pages/legalisation.js';
import { RegulationsPage } from './pages/regulations.js';
import { ContactPage } from './pages/contact.js';
import { animateCounters } from './functions/counter.js';
import { setupMobileMenu } from './functions/menu.js';

function renderPage() {
    const path = window.location.hash.slice(1) || '/';
    let content = '';

    switch (path) {
        case '/':
            content = HomePage();
            break;
        case '/services':
            content = ServicesPage();
            break;
        case '/about':
            content = AboutPage();
            break;
        case '/notary':
            content = NotaryPage();
            break;
        case '/individual':
            content = IndividualPage();
            break;
        case '/business':
            content = BusinessPage();
            break;
        case '/legalisation':
            content = LegalisationPage();
            break;
        case '/regulations':
            content = RegulationsPage();
            break;
        case '/contact':
            content = ContactPage();
            break;
        default:
            content = `<h1>Page Not Found</h1>`;
    }

    // Render the new page content
    document.getElementById('app').innerHTML = createPage(content);
    
    window.scrollTo(0, 0);

    setupMobileMenu(); 

    // After rendering the content, check which page was loaded and
    // run the counter animation if it's the "About" page.
    if (path === '/about' || path === '/services') {
        animateCounters();
    }
}

// Function to update URL without reloading
function navigateTo(url) {
    window.location.hash = url;
}

// Attach event listeners for client-side navigation
document.addEventListener('DOMContentLoaded', () => {
    document.body.addEventListener('click', (event) => {
        if (event.target.matches('[data-link]')) {
            event.preventDefault();
            navigateTo(event.target.getAttribute('href'));
        }
    });
});

// Listen for hash changes and update page
window.addEventListener('hashchange', renderPage);

// Initial page render
renderPage();
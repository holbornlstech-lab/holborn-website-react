// In a new file, e.g., 'mobile-menu.js'
export function setupMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const sideMenu = document.getElementById('side-menu');
    const closeMenu = document.getElementById('close-menu');

    if (menuToggle && sideMenu && closeMenu) {
        menuToggle.addEventListener('click', () => {
            sideMenu.classList.remove('hidden');
        });

        closeMenu.addEventListener('click', () => {
            sideMenu.classList.add('hidden');
        });

        // Optional: Close the menu when a link is clicked
        sideMenu.querySelectorAll('a[data-link]').forEach(link => {
            link.addEventListener('click', () => {
                sideMenu.classList.add('hidden');
            });
        });
    }
}
export function Header() {
  const currentPath = window.location.hash; // Get current path
  console.log(currentPath)
  return `
    <nav class="bg-white py-6 px-6 shadow-sm">
      <div class="max-w-7xl mx-auto flex justify-between items-center">
        <a href="/" data-link>
          <img src="/assets/logo.png" alt="Holborn" class="h-8">
        </a>

        <button id="menu-toggle" class="lg:hidden block text-gray-600 focus:outline-none">
          <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
          </svg>
        </button>

        <div id="desktop-menu" class="hidden text-sm lg:flex flex-col lg:flex-row lg:space-x-6 lg:items-center">
          <a href="/" data-link class="menu-item ${currentPath === '#/' ? 'text-maroon-900' : 'text-gray-600'} block py-2 lg:py-0">HOME</a>
          <a href="/about" data-link class="menu-item ${currentPath === '#/about' ? 'text-maroon-900' : 'text-gray-600'} block py-2 lg:py-0">ABOUT</a>
          <div class="relative group">
            <a href="/services" data-link class="menu-item ${['#/notary', '#/individual', '#/business', '#/services'].includes(currentPath) ? 'text-maroon-900' : 'text-gray-600'} block py-2 lg:py-0 focus:outline-none">SERVICES</a>
            <div class="absolute hidden group-hover:block bg-white shadow-lg py-2 w-48 mt-0 rounded-md z-50">
              <a href="/notary" data-link class="block px-4 py-2 text-gray-800 hover:bg-gray-100 ${currentPath === '#/notary' ? 'text-maroon-900' : ''}">NOTARY</a>
              <a href="/individual" data-link class="block px-4 py-2 text-gray-800 hover:bg-gray-100 ${currentPath === '#/individual' ? 'text-maroon-900' : ''}">INDIVIDUAL</a>
              <a href="/business" data-link class="block px-4 py-2 text-gray-800 hover:bg-gray-100 ${currentPath === '#/business' ? 'text-maroon-900' : ''}">BUSINESS</a>
            </div>
          </div>
          <a href="/legalisation" data-link class="menu-item ${currentPath === '#/legalisation' ? 'text-maroon-900' : 'text-gray-600'} block py-2 lg:py-0">LEGALISATION</a>
          <a href="/regulations" data-link class="menu-item ${currentPath === '#/regulations' ? 'text-maroon-900' : 'text-gray-600'} block py-2 lg:py-0">REGULATIONS</a>
          <a href="/contact" data-link class="menu-item ${currentPath === '#/contact' ? 'text-maroon-900' : 'text-gray-600'} block py-2 lg:py-0">CONTACT</a>
        </div>
      </div>
    </nav>

    <!-- Side Navigation Menu (Mobile Menu) -->
    <div id="side-menu" class="fixed inset-0 bg-gray-900 font-bold bg-opacity-75 z-50 hidden">
      <div class="flex justify-end p-4">
        <button id="close-menu" class="text-white text-2xl">×</button>
      </div>
      <div class="flex flex-col items-center text-white text-lg">
 <a href="/" data-link class="menu-item ${currentPath === '#/' ? 'text-maroon-900' : 'text-white'} block py-2 lg:py-0">HOME</a>
          <a href="/about" data-link class="menu-item ${currentPath === '#/about' ? 'text-maroon-900' : 'text-white'} block py-2 lg:py-0">ABOUT</a>
          <a href="/services" data-link class="menu-item ${currentPath === '#/services' ? 'text-maroon-900' : 'text-white'} block py-2 lg:py-0">SERVICES</a>
          <a href="/notary" data-link class="menu-item ${currentPath === '#/notary' ? 'text-maroon-900' : 'text-white'} block py-2 lg:py-0">NOTARY</a>
          <a href="/individual" data-link class="menu-item ${currentPath === '#/individual' ? 'text-maroon-900' : 'text-white'} block py-2 lg:py-0">INDIVIDUAL</a>
          <a href="/business" data-link class="menu-item ${currentPath === '#/business' ? 'text-maroon-900' : 'text-white'} block py-2 lg:py-0">BUSINESS</a>
          <a href="/legalisation" data-link class="menu-item ${currentPath === '#/legalisation' ? 'text-maroon-900' : 'text-white'} block py-2 lg:py-0">LEGALISATION</a>
          <a href="/regulations" data-link class="menu-item ${currentPath === '#/regulations' ? 'text-maroon-900' : 'text-white'} block py-2 lg:py-0">REGULATIONS</a>
          <a href="/contact" data-link class="menu-item ${currentPath === '#/contact' ? 'text-maroon-900' : 'text-white'} block py-2 lg:py-0">CONTACT</a>
      </div>
    </div>
  `;
}

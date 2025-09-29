export function Footer() {
  return `
    <footer>
      <!-- Top Section with Call-to-Action -->
      <div class="bg-footer-gradient text-white py-12">
        <div class="max-w-7xl mx-auto px-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-center">
            <div class="">
              <h3 class="text-3xl sm:text-4xl md:text-4xl tracking-wider font-bold mb-2">GET YOUR DOCUMENTS</h3>
              <h3 class="text-3xl sm:text-4xl md:text-4xl tracking-wider font-bold mb-8">NOTARIZED IN MINUTES</h3>
              <!-- Added mailto link for potential action, but typically a phone link is used here -->
              <a href="tel:02072052020" class="bg-white text-red-700 px-6 py-2 rounded-lg font-bold text-base sm:text-lg inline-block">CALL NOW!</a>
            </div>
            <div class="text-right">
              <a href="tel:02072052020" class="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 block no-underline text-white hover:text-gray-200">0207 205 2020</a>
              <div class="text-xl sm:text-2xl font-bold mb-4">5 DAYS A WEEK</div>
              <div class="text-base sm:text-lg tracking-wider mb-4">Office Hours: 9:00 AM - 5:30 PM</div>
              <div class="text-base sm:text-lg tracking-wider mb-4">Pre-Book appointments: 11:00 AM to 5:00 PM</div>
              <div class="text-base sm:text-lg tracking-wider mb-4">Please call and Confirm before coming</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Section with Quick Links and Logo -->
      <div class="bg-navy-900 text-white py-12">
        <div class="max-w-7xl mx-auto px-6">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 justify-between">
            
            <div class="md:col-span-1">
              <a href="/" data-link>
                <img src="/assets/logo-white.svg" alt="Holborn Notary" class="h-14 mb-4">
              </a>
              <p class="text-gray-300 text-sm/7">
                A Notary is a secular lawyer and a legal officer of ancient standing. Holborn notary is a one-stop place for all kinds of Notarial Services and Consular assistance.
              </p>
            </div>

            <!-- Quick Links -->
            <div class="md:col-span-1">
              <h3 class="font-bold text-lg">Quick Links</h3>
              <div class="w-12 h-1 bg-yellow-500 my-2"></div>
              <ul class="space-y-2 text-gray-300">
                <!-- Links updated with data-link and correct href -->
                <li><a href="/about" data-link class="hover:text-yellow-500">About Us</a></li>
                <li><a href="/services" data-link class="hover:text-yellow-500">Services</a></li>
                <li><a href="/contact" data-link class="hover:text-yellow-500">Contact</a></li>
              </ul>
            </div>
            
            <!-- Useful Links -->
            <div class="md:col-span-1">
              <h3 class="font-bold text-lg">Useful Links</h3>
              <div class="w-12 h-1 bg-yellow-500 my-2"></div>
              <ul class="space-y-2 text-gray-300">
                <!-- Links updated with data-link and correct href -->
                <li><a href="/regulations" data-link class="hover:text-yellow-500">Privacy Policy</a></li>
                <li><a href="/regulations" data-link class="hover:text-yellow-500">Terms and Conditions</a></li>
              </ul>
            </div>

          </div>

          <!-- Copyright -->
          <div class="border-t border-gray-700 mt-10 pt-4 text-center text-gray-400 text-sm">
            Copyright © 2016–2025 All Rights Reserved | Holborn Notary
          </div>
        </div>
      </div>
    </footer>
  `;
}
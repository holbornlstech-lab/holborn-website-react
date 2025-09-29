export function ContactPage() {
    return ` 
      <header class="relative h-[350px] bg-[url('/assets/contact.jpg')] bg-cover bg-center">
          <div class="absolute inset-0 bg-black/50 flex items-center justify-center text-center px-4">
              <div class="text-white">
                  <h1 class="text-3xl md:text-4xl font-bold mb-2">CONTACT</h1>
                  <p class="text-sm md:text-base tracking-wide">Get in touch with us for any inquiries or support</p>
              </div>
          </div>
      </header>
      <main class="py-6 leading-8 px-6">
          <section class="mt-16 mb-16 max-w-7xl mx-auto px-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div class="relative w-full overflow-hidden" style="padding-top: 150%;">
                          <iframe 
                              src="https://docs.google.com/forms/d/e/1FAIpQLScwWHEH08IIaLrm_uED-nWFBmfyHhFcnfMmYIJbGXhf8E82aA/viewform?embedded=true" 
                              class="absolute top-0 left-0 w-full h-full" 
                              frameborder="0" 
                              marginheight="0" 
                              marginwidth="0"
                          >
                              Loading…
                          </iframe>
                      </div>

                  <div class="grid grid-cols-1 gap-6 md:grid-cols-1">
                      <div class="bg-navy-900 text-white p-8 rounded-lg shadow-lg">
                          <i class="fa-solid fa-location-dot text-yellow-500 text-5xl mb-4"></i>
                          <h2 class="text-xl font-bold text-yellow-500 mb-2">Postal Address</h2>
                          <div class="text-sm">
                              <p class="leading-relaxed">Holborn Notary</p>
                              <p class="leading-relaxed">Aviation House</p>
                              <p class="leading-relaxed">125 Kingsway</p>
                              <p class="leading-relaxed">London WC2B 6NH</p>
                              <p class="leading-relaxed">Right Opposite to Holborn Station</p>
                          </div>
                      </div>
                      
                      <div class="bg-navy-900 text-white p-8 rounded-lg shadow-lg">
                          <i class="fa-solid fa-phone text-yellow-500 text-5xl mb-4"></i>
                          <h2 class="text-xl font-bold text-yellow-500 mb-2">Phone</h2>
                          <div class="text-sm">
                              <p class="leading-relaxed">0207 205 2020</p>
                              <p class="leading-relaxed">0777 400 2244</p>
                              <p class="leading-relaxed">(Text after office hours)</p>
                          </div>
                      </div>
                      
                      <div class="bg-navy-900 text-white p-8 rounded-lg shadow-lg">
                          <i class="fa-solid fa-envelope text-yellow-500 text-5xl mb-4"></i>
                          <h2 class="text-xl font-bold text-yellow-500 mb-2">Email</h2>
                          <div class="text-sm">
                              <p class="leading-relaxed">info@holbornnotary.com</p>
                          </div>
                      </div>
                  </div>
              </div>
          </section>
      </main>
    `;
}
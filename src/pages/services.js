export function ServicesPage() {
    return ` 
      <header class="relative h-[350px] bg-[url('/assets/services.jpg')] bg-cover bg-center">
          <div class="absolute inset-0 bg-black/50 flex items-center justify-center text-center px-4">
                <div class="text-white">
                   <h1 class="text-3xl md:text-4xl font-bold mb-2">Our Services</h1>
                    <p class="text-sm md:text-base tracking-wide">
                     Our notaries strive to authenticate your documents promptly and provide a smooth service.
                  </p>
                </div>
          </div>
       </header>
       <main class="py-6 leading-8 px-6 bg-gray-100">
          <section class="text-white py-16 -mx-6 px-6">
              <div class="max-w-7xl mx-auto text-center">
                <h2 class="text-2xl text-navy-900 font-bold mb-12">WE PROVIDE YOU WITH THE BEST</h2>
                <!-- Responsive grid layout -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <!-- Notary Section -->
                    <div class="bg-white p-8 rounded-lg">
                      <div class="text-red-500 text-4xl mb-4">⚖️</div>
                      <h3 class="font-bold mb-4 text-black">Notary</h3>
                      <p class="text-sm leading-8 text-black">A Notary is a special lawyer and a legal officer of ancient
                          standing. The main functions of Notaries or the Notary services provided by Notaries include firstly
                          the preparation and execution of legal documents to use abroad, including preparing the authenticity
                          of deeds and writings.</p>
                    </div>
                    <!-- Individual Section -->
                    <div class="bg-white p-8 rounded-lg">
                      <div class="text-red-500 text-4xl mb-4">👤</div>
                      <h3 class="font-bold mb-4 text-black">Individual</h3>
                      <p class="text-sm leading-8 text-black">We help you with your personalized documentation faster and more
                          efficiently. Moreover, we offer individual services like Marriage Certificates, Document Translation
                          Services, Certified Copy Documents, Statutory Declarations, Drafting and Execution of Power of
                          Attorney, and many more.</p>
                    </div>
                    <!-- Business Section -->
                    <div class="bg-white p-8 rounded-lg">
                      <div class="text-red-500 text-4xl mb-4">💼</div>
                      <h3 class="font-bold mb-4 text-black">Business</h3>
                      <p class="text-sm leading-8 text-black">We will help you through all your business legalization
                          procedures if you are a corporate client, you should submit the documentation as per government rules.
                          We can help you through all the documentation procedures, including Certificates of Good Standing,
                          affidavits, and Statutory Declarations, and Notarial Certificates.</p>
                    </div>
                </div>
              </div>
          </section>
          <section class="bg-navy-900 text-white py-16 -mx-6 px-6 -mb-16">
         <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 sm:grid-cols-1 gap-6">
            <div>
               <h2 class="text-xl text-yellow-900 font-bold mb-4 text-red-600">WHY CHOOSE US</h2>
               <h1 class="text-2xl text-white font-bold mb-10">WE ARE COMMITTED TO PROVIDING THE BEST FOR OUR CLIENTS</h1>
               <p class="text-white leading-8">
                  He regularly advises both companies and individuals and can assist with all kinds of Notarisations for
                  international transactions and foreign documents. Kumar regularly advises on Multi-Jurisdictional Contracts
                  and documents and also appears before all courts in various matters including International Law,
                  Immigration, Civil, Family, and Crime. His wide-ranging Notarial Practice has been spread over a mix of
                  corporate and individual clients. His impressive client list includes Multinational Corporations, Foreign
                  Embassies and Missions in the UK, Top Design houses, TV and Movie Production companies, Premier League
                  Footballers, Actors, and High Commissions located in the UK.
               </p>
            </div>
            <div class="grid grid-cols-2 gap-4">

               <div class="flex flex-col items-center justify-center">
                  <i class="fa-regular fa-file text-yellow-900 mb-4 text-6xl"></i>
                  <div class="flex items-baseline text-4xl font-bold text-white mb-2">
                     <span class="counter " data-final="10000">0</span>
                     <span>+</span>
                  </div>
                  <p class="text-white text-base md:text-lg">Documents Notarised</p>
               </div>
               <div class="flex flex-col items-center justify-center">
                  <i class="fa-solid fa-globe text-yellow-900 mb-4 text-6xl"></i>
                  <div class="flex items-baseline text-4xl font-bold text-white mb-2">
                     <span class="counter " data-final="5000">0</span>
                     <span>+</span>
                  </div>
                  <p class="text-white text-base md:text-lg">Trusted Clients</p>
               </div>

            </div>
            <div class="grid grid-cols-2 gap-4">


            </div>
      </section>
      </main>
    `}
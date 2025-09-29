export function HomePage() {
    return `
        <header class="relative h-[500px] bg-[url('/assets/home/home-banner.webp')] bg-cover bg-center">
          <div class="absolute inset-0 bg-black/50 flex items-center justify-center">
          </div>
          
          <img src="/assets/home/20YEars.png" alt="25 Years Logo" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem]">
        </header>

        <main class="py-6 leading-8 px-6">
          <section class="mt-16 mb-16 max-w-7xl mx-auto text-justify">
              <h1 class="text-2xl text-navy-900 font-bold mb-10">Notary Public in London-Holborn Notary</h1>
              <p class="text-gray-600 mb-10">
                Holborn Notary public is located in Central London and is regulated by the Facultive Office of the Archbishop
                of Canterbury. We are a member of the Notaries Society. Holborn Notary is a one stop practice for all kinds of
                Notarial and Consular assistance. We offer same day and out of office hours appointments. We can also attend
                your premises.
              </p>

              <h2 class="text-xl text-maroon-900 font-bold mb-10 text-red-600">Why do you need a notary?</h2>
              <p class="text-gray-600 mb-10">
                A Notary Public in England and Wales is a lawyer authorised to be a professional witness. He can therefore
                validate execution of contracts, agreements, facts or documents. His such certification is recognized in other
                countries. When submitting certain documents from one country to another country it maybe a requirement that
                the same be authenticated, certified, notarised etc. by a Notary Public. You are likely in need of Notary
                Public for a wide variety of services like buying or selling property abroad, Setting up a company branch
                office, statutory declarations, affidavits, statements, powers of attorney and tax declarations being some
                examples.
              </p>
          </section>

          <section class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 items-center justify-center">
              <div class="flex justify-center">
                <img src="/assets/home-section-1.webp" alt="Document signing" class="rounded-lg shadow-lg w-full md:w-4/5">
              </div>
              <div>
                <h1 class="text-2xl text-navy-900 font-bold mb-6">Why should You choose Holborn Notary?</h1>
                <ul class="space-y-4">
                    <li class="flex items-start">
                      <span style="font-size: 16px; color: green;" class="mr-4">✅</span>
                      <span>We offer free consultations and can offer a quick turnaround</span>
                    </li>
                    <li class="flex items-start">
                      <span style="font-size: 16px; color: green;" class="mr-4">✅</span>
                      <span>We are easily accessible and located in Central London</span>
                    </li>
                    <li class="flex items-start">
                      <span style="font-size: 16px; color: green;" class="mr-4">✅</span>
                      <span>We will provide you with complete and comprehensive legal advice and full price information prior
                          to proceeding with the matter</span>
                    </li>
                    <li class="flex items-start">
                      <span style="font-size: 16px; color: green;" class="mr-4">✅</span>
                      <span>We serve both individuals and corporate clients and can visit you if you are unable to
                          travel</span>
                    </li>
                    <li class="flex items-start">
                      <span style="font-size: 16px; color: green;" class="mr-4">✅</span>
                      <span>We are an end to end provider of notary services including Apostille, legalisations and courier of
                          documents to anywhere in the world</span>
                    </li>
                </ul>
              </div>
          </section>


          <section class="bg-navy-900 text-white py-16 -mx-6 px-6">
              <div class="max-w-7xl mx-auto text-center">
                <h2 class="text-2xl font-bold mb-12">WE PROVIDE YOU WITH THE BEST</h2>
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


          <section class="max-w-7xl mx-auto py-16">
              <h2 class="text-2xl text-navy-900 font-bold text-center mb-12">WHAT OUR CLIENTS SAY</h2>
              <!-- Responsive grid layout -->
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Testimonial 1 -->
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <p class="mb-4">Very friendly and helpful. Office in a convenient location to pleasure. Competent, efficient
                      and reasonably priced.</p>
                    <div class="flex items-center text-yellow-400 mb-2">★★★★★</div>
                    <div class="font-bold">Absar</div>
                </div>
                <!-- Testimonial 2 -->
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <p class="mb-4">Great place to get notary public service at all time. Quick response, affordable and very
                      satisfactory. I highly recommend.</p>
                    <div class="flex items-center text-yellow-400 mb-2">★★★★★</div>
                    <div class="font-bold">Miza Nabil</div>
                </div>
                <!-- Testimonial 3 -->
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <p class="mb-4">I went to Holborn Notary with documents for selling a property abroad. They did a great job,
                      putting me at ease, and explaining.</p>
                    <div class="flex items-center text-yellow-400 mb-2">★★★★★</div>
                    <div class="font-bold">Helen Gilbert</div>
                </div>
              </div>
          </section>

        </main>
    `;
  }
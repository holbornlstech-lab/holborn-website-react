export function AboutPage() {
   return `
      <header class="relative h-[350px] bg-[url('/assets/about/about-banner.jpg')] bg-cover bg-center">
         <div class="absolute inset-0 bg-black/50 flex items-center justify-center text-center px-4">
               <div class="text-white">
                  <h1 class="text-3xl md:text-4xl font-bold mb-2">ABOUT US</h1>
                  <p class="text-sm md:text-base tracking-wide">
                     Leverage the power of a streamlined, cost-effective, and international notary public service that prioritises your needs.
                  </p>
               </div>
         </div>
      </header>
      <main class="py-16 px-6 leading-8">
         <section
         class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mt-10 mb-16 items-center justify-center px-[4rem] text-justify   ">
        <div class="flex justify-center items-center text-center mx-auto ">
    <img src="/assets/about/about-section-1.jpg" alt="Document signing"
         class="rounded-lg shadow-lg w-full md:w-full h-auto max-w-full">
</div>


         <div class="col-span-2 ">
            <h2 class="text-xl text-maroon-900 font-bold mb-8 text-red-600">WELCOME TO HOLBORN NOTARY?</h2>
            <h1 class="text-2xl text-navy-900 font-bold mb-10">WE ARE YOUR TRUSTED NOTARY PUBLIC IN LONDON</h1>
            <p class="text-gray-600 mb-8 leading-8">We are an affordable and fast Notary Public's practice located in Central
               London. We assist you with all kinds of document notarisation including attestation and execution of contracts,
               powers of attorney, export documents, affidavits, statements and all other documents of an international
               character. We assist with individuals and corporates and provide are a full service Notary Practice.</p>
            <p class="text-gray-600 mb-8 leading-8">We provide services for:</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
               <div class="text-gray-600 font-bold leading-8"><span><i class="fa-solid fa-feather mr-4"
                        style="font-size: 26px; color: #03570f;"></i></span>Notarisation</div>
               <div class="text-gray-600 font-bold leading-8"><span><i class="fa-solid fa-user mr-4"
                        style="font-size: 26px; color: #03570f;"></i></span>Individual Documents</div>
               <div class="text-gray-600 font-bold leading-8"><span><i class="fa-solid fa-business-time mr-4"
                        style="font-size: 26px; color: #03570f;"></i></span>Business Documents</div>
            </div>
            <p class="text-gray-600 leading-8">Kurupath Sathyanath Sreekumar is an International law lawyer, qualified in
               multiple jurisdictions. He is a Barrister at Law and Notary Public in England and Wales. He has been in
               practice as a lawyer since 1996. He read English, Sociology, History, Economics, and Political Science,
               majoring in Law at the University of Mangalore prior to qualifying as an Advocate in India in 1996. He
               qualified as a Solicitor in 2003 and after obtaining a Post Graduate Diploma in Notarial Practice from the
               University of Cambridge he qualified as a Notary in 2008 . He was called to the Bar at Middle Temple in 2015.
            </p>
         </div>
      </section>
      <section
  class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mt-10 mb-16 items-start">

  <div class="md:col-span-1">
    <div class="flex gap-3 items-start">
      <span class="text-yellow-500 text-8xl font-serif">”</span>
      <p class="text-3xl font-bold text-[#001F5F] leading-tight text-left">
        Our <span class="">25+ Years</span> of Experience in law enables us to assist you in quickly
        and effectively solving your legal matters.
      </p>
    </div>
  </div>

  <div class="md:col-span-2">
    <p class="text-gray-600 leading-8 text-justify">
      He regularly advises both companies and individuals and can assist with all kinds of Notarisations for international transactions and foreign documents. Kumar regularly advises on Multi-Jurisdictional Contracts and documents and also appears before all courts in various matters including International Law, Immigration, Civil, Family, and Crime. His wide-ranging Notarial Practice has been spread over a mix of corporate and individual clients. His impressive client list includes Multinational Corporations. Foreign Embassies and Mission in UK, Top Design houses, TV and Movie Production companies, Premier League Footballers, Actors and High Commissions located in the UK.
    </p>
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
      <script>
      document.addEventListener('DOMContentLoaded', () => {
        const counters = document.querySelectorAll('.counter');
      
        const animateCounter = (counter) => {
          const finalValue = parseInt(counter.getAttribute('data-final'), 10);
          const duration = 2000;
          let startValue = 0;
          const increment = finalValue / (duration / 10);
      
          const counterInterval = setInterval(() => {
            startValue += increment;
            if (startValue >= finalValue) {
              counter.textContent = finalValue.toLocaleString();
              clearInterval(counterInterval);
            } else {
              counter.textContent = Math.round(startValue).toLocaleString();
            }
          }, 10);
        };
      
        counters.forEach(counter => {
          animateCounter(counter);
        });
      });
      </script>


    `
}
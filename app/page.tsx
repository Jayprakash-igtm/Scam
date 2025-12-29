// 'use client';

// import { useEffect } from 'react';

// export default function ContactPage() {
//   const handleTelegramClick = () => {

//  if (window.fbq) {
//       window.fbq('trackCustom', 'TelegramClick');
//     }

//     window.open('https://t.me/DIZZYPAY', '_blank');
//   };

//   const handleWhatsAppClick = () => {

// if (window.fbq) {
//       window.fbq('trackCustom', 'WhatsAppClick');
//     }

//     window.open('https://wa.me/+447367085818', '_blank');
//   };

//   // Meta Pixel: inject script on client side
//   useEffect(() => {
//     const script = document.createElement('script');
//     script.type = 'text/javascript';
//     script.text = "!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?" +
//       "n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;" +
//       "t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');" +
//       "fbq('init', '1996662957573826');fbq('track', 'PageView');";
//     document.head.appendChild(script);

//     const noscript = document.createElement('noscript');
//     noscript.innerHTML = '<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=1996662957573826&ev=PageView&noscript=1" />';
//     document.body.appendChild(noscript);

//     return () => {
//       if (document.head.contains(script)) document.head.removeChild(script);
//       if (document.body.contains(noscript)) document.body.removeChild(noscript);
//     };
//   }, []);

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Header */}
//       <header className="bg-black">
//         <div className="flex items-center justify-between px-8 py-6">
//           <div className="flex items-center gap-4">
//             <div className="w-14 h-14 rounded-full bg-purple-400 opacity-60"></div>
//             <div>
//               <h1 className="text-white text-3xl font-bold">REX PAYZ</h1>
//               <p className="text-purple-200 text-sm">Payment Gateway</p>
//             </div>
//           </div>
//           <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-semibold transition-colors">
//             Join Telegram
//           </button>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="flex flex-col items-center justify-center px-6 py-20">
//         <h2 className="text-4xl md:text-6xl font-bold text-gray-900 text-center mb-16">
//           Get in Touch Instantly
//         </h2>

//         {/* Contact Buttons */}
//         <div className="flex flex-col sm:flex-row gap-6 mb-12">
//           <button 
//             onClick={handleTelegramClick}
//             className="flex items-center gap-3 bg-cyan-400 hover:bg-cyan-500 text-white px-10 py-5 rounded-full text-lg font-bold shadow-lg transition-all transform hover:scale-105">
//             <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//               <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/>
//             </svg>
//             TELEGRAM CONTACT NOW !!!!
//           </button>

//           <button 
//             onClick={handleWhatsAppClick}
//             className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-10 py-5 rounded-full text-lg font-bold shadow-lg transition-all transform hover:scale-105">
//             <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//               <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
//             </svg>
//             WHATSAPP CONTACT NOW !!!
//           </button>
//         </div>

//         {/* Subtitle Text */}
//         <p className="text-gray-600 text-center text-lg max-w-2xl mb-16">
//           Reach out to us instantly for support, inquiries, or partnership opportunities. Were here to help 24/7!
//         </p>

//         {/* What's Next Section */}
//         <div className="w-full max-w-4xl mt-12">
//           <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">What's Next?</h3>
//           <div className="grid md:grid-cols-3 gap-6">
//             <div className="bg-gray-50 p-6 rounded-lg text-center">
//               <div className="text-4xl mb-4">💬</div>
//               <h4 className="text-xl font-semibold mb-2">Get Support</h4>
//               <p className="text-gray-600">Our team is ready to assist you with any questions or issues</p>
//             </div>
//             <div className="bg-gray-50 p-6 rounded-lg text-center">
//               <div className="text-4xl mb-4">🤝</div>
//               <h4 className="text-xl font-semibold mb-2">Partner With Us</h4>
//               <p className="text-gray-600">Explore partnership opportunities and grow together</p>
//             </div>
//             <div className="bg-gray-50 p-6 rounded-lg text-center">
//               <div className="text-4xl mb-4">🚀</div>
//               <h4 className="text-xl font-semibold mb-2">Start Today</h4>
//               <p className="text-gray-600">Begin your journey with our payment gateway solutions</p>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }

'use client';

export default function ContactPage() {

  // 🔹 Unified Lead tracking (best practice)
  
  const trackLead = (channel:string ) => {
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'Lead', { channel });
    }
  };

  const handleTelegramClick = () => {
    trackLead('Telegram');
    window.open('https://t.me/DIZZYPAY', '_blank');
  };

  const handleWhatsAppClick = () => {
    trackLead('WhatsApp');
    // ❗ Correct WhatsApp URL (NO + sign)
    window.open('https://wa.me/447367085818', '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-black">
        <div className="flex items-center justify-between px-8 py-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-purple-400 opacity-60"></div>
            <div>
              <h1 className="text-white text-3xl font-bold">REX PAYZ</h1>
              <p className="text-purple-200 text-sm">Payment Gateway</p>
            </div>
          </div>
          <button
            onClick={handleTelegramClick}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-semibold transition-colors"
          >
            Join Telegram
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center px-6 py-20">
        <h2 className="text-4xl md:text-6xl font-bold text-gray-900 text-center mb-16">
          Get in Touch Instantly
        </h2>

        {/* Contact Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 mb-12">
          <button
            onClick={handleTelegramClick}
            className="flex items-center gap-3 bg-cyan-400 hover:bg-cyan-500 text-white px-10 py-5 rounded-full text-lg font-bold shadow-lg transition-all transform hover:scale-105"
          >
            TELEGRAM CONTACT NOW !!!
          </button>

          <button
            onClick={handleWhatsAppClick}
            className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-10 py-5 rounded-full text-lg font-bold shadow-lg transition-all transform hover:scale-105"
          >
            WHATSAPP CONTACT NOW !!!
          </button>
        </div>

        {/* Subtitle Text */}
        <p className="text-gray-600 text-center text-lg max-w-2xl mb-16">
          Reach out to us instantly for support, inquiries, or partnership opportunities.
          We’re here to help 24/7!
        </p>

        {/* What's Next Section */}
        <div className="w-full max-w-4xl mt-12">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">
            What's Next?
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-4xl mb-4">💬</div>
              <h4 className="text-xl font-semibold mb-2">Get Support</h4>
              <p className="text-gray-600">
                Our team is ready to assist you with any questions or issues
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-4xl mb-4">🤝</div>
              <h4 className="text-xl font-semibold mb-2">Partner With Us</h4>
              <p className="text-gray-600">
                Explore partnership opportunities and grow together
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-4xl mb-4">🚀</div>
              <h4 className="text-xl font-semibold mb-2">Start Today</h4>
              <p className="text-gray-600">
                Begin your journey with our payment gateway solutions
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/**
 * Template Name: Kite Beach Paddle Board Rental - v1.0
 * Template URL: https://zohirs.com
 * Author: Zohir
 */

(function () {
  "use strict";

  // Set current year in footer
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // WhatsApp booking function
  function bookNow() {
    const phoneNumber = "971556929829";
    const message = encodeURIComponent("Hi, I'd like to book a paddle board at Kite Beach.");
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }

  // Attach click listeners to all booking buttons
  const buttons = document.querySelectorAll(".btn-book");
  buttons.forEach((btn) => {
    if (btn) {
      btn.addEventListener("click", bookNow);
    }
  });

  // Optional: Add support for direct call on mobile
  const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
  phoneLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (/Mobi|Android/i.test(navigator.userAgent)) {
        gtag('event', 'click', { event_category: 'Contact', event_label: 'Call Now' }); // Optional analytics
      }
    });
  });

})();
// events.js - centralize event listeners for the JustBuy MERN app

// Category selection (replaces inline onclick="setCategory('...')")
document.addEventListener('DOMContentLoaded', function () {
  // Attach listeners to elements with class 'cat'
  const catElements = document.querySelectorAll('.cat');
  catElements.forEach(el => {
    const category = el.getAttribute('data-category') || el.textContent.trim();
    el.addEventListener('click', function (e) {
      e.preventDefault();
      // Assuming setCategory function is defined globally (e.g., in cd.js)
      if (typeof setCategory === 'function') {
        setCategory(category, el);
      }
    });
  });

  // Checkout button
  const checkoutBtn = document.querySelector('a.btn[onclick]');
  if (checkoutBtn) {
    checkoutBtn.removeAttribute('onclick');
    checkoutBtn.addEventListener('click', function (e) {
      e.preventDefault();
      if (typeof saveTotal === 'function') {
        saveTotal();
      }
      // Navigate to simple-checkout.html after saving total
      window.location.href = 'simple-checkout.html';
    });
  }
});

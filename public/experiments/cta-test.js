/*
Hypothesis:
Changing the CTA label from "Add to cart" to "Buy now" may increase purchase intent
and improve click-through rate on product actions.
*/

(function runCtaTest() {
  var ctaButtons = document.querySelectorAll('[data-exp-cta-button="true"]');

  ctaButtons.forEach(function (button) {
    button.textContent = 'Buy now';
    button.classList.add('ring-2', 'ring-offset-2', 'ring-blue-300');
  });
})();

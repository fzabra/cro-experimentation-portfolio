/*
Hypothesis:
Emphasizing price visually can improve value perception and increase
conversion on product and cart pages.
*/

(function runPriceHighlightTest() {
  var prices = document.querySelectorAll('[data-exp-price="true"]');

  prices.forEach(function (price) {
    price.classList.add('text-yellow-900', 'px-2', 'py-1', 'rounded', 'bg-red-200' , 'shadow-lg');
  });
})();

/*
Hypothesis:
Showing scarcity messaging (e.g. "Only 5 items left") can create urgency
and increase add-to-cart actions.
*/

(function runScarcityTest() {
  var productCards = document.querySelectorAll('article');

  productCards.forEach(function (card) {
    var existingBadge = card.querySelector('[data-exp-scarcity="true"]');
    if (!existingBadge) {
      var badge = document.createElement('span');
      badge.setAttribute('data-exp-scarcity', 'true');
      badge.textContent = 'Only 5 items left';
      badge.className = 'inline-flex rounded-full bg-rose-100 px-3 py-1 text-xs font-medium text-rose-700';
      card.appendChild(badge);
    }
  });
})();

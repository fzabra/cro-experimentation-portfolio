/*
Hypothesis:
Adding social proof ("people bought this") increases trust and can lift
add-to-cart and checkout completion rates.
*/

(function runSocialProofTest() {
  var titles = document.querySelectorAll('h1, h2');

  titles.forEach(function (title) {
    if (title.querySelector('[data-exp-social-proof="true"]')) return;

    var badge = document.createElement('span');
    badge.setAttribute('data-exp-social-proof', 'true');
    badge.textContent = '1,200 shoppers bought this week';
    badge.className = 'ml-2 inline-flex rounded-full bg-sky-100 px-2 py-1 text-xs font-medium text-sky-700';

    title.appendChild(badge);
  });
})();

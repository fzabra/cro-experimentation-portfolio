/*
Hypothesis:
A visible free shipping banner can reduce friction and improve conversion rates,
especially for users hesitating on shipping costs.
*/

(function runFreeShippingBannerTest() {
  var main = document.querySelector('main');
  if (!main) return;

  var existingBanner = document.querySelector('[data-exp-shipping-banner="true"]');
  if (existingBanner) {
    existingBanner.textContent = 'Today only: Free shipping on every order';
    return;
  }

  var banner = document.createElement('div');
  banner.setAttribute('data-exp-shipping-banner', 'true');
  banner.className = 'mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800';
  banner.textContent = 'Today only: Free shipping on every order';

  main.prepend(banner);
})();

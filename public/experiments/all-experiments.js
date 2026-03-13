(function runAllExperiments() {
  var scripts = [
    '/experiments/cta-test.js',
    '/experiments/scarcity-test.js',
    '/experiments/free-shipping-banner.js',
    '/experiments/social-proof-badge.js',
    '/experiments/price-highlight-experiment.js'
  ];

  scripts.forEach(function (src) {
    var s = document.createElement('script');
    s.src = src;
    document.body.appendChild(s);
  });
})();

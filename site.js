// If a photo hasn't been uploaded yet, show a labeled placeholder instead of a broken image.
(function () {
  function placeholder(img) {
    var box = document.createElement('div');
    box.className = 'ph';
    var ar = getComputedStyle(img).aspectRatio;
    if (ar && ar !== 'auto') box.style.aspectRatio = ar;
    box.textContent = 'add photo: ' + img.getAttribute('src');
    img.replaceWith(box);
  }
  document.querySelectorAll('img').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) placeholder(img);
    else img.addEventListener('error', function () { placeholder(img); });
  });
})();

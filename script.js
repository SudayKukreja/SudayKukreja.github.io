// Image links open in an overlay. Without JavaScript they open the image itself.
var zoom = document.getElementById('zoom');

document.querySelectorAll('a.shot').forEach(function (link) {
  link.addEventListener('click', function (event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    var picture = zoom.querySelector('img');
    picture.src = link.getAttribute('href');
    picture.alt = link.querySelector('img').alt;
    zoom.showModal();
  });
});

zoom.addEventListener('click', function (event) {
  if (event.target.tagName !== 'IMG') zoom.close();
});

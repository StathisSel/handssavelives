/* Προβολή φωτογραφιών σε μεγάλο μέγεθος στα άρθρα των νέων */
(function () {
  const box = document.getElementById('nwBox');
  const big = box.querySelector('img');
  const photos = [...document.querySelectorAll('.nw-photo')];
  let current = 0;
  const show = (i) => {
    current = (i + photos.length) % photos.length;
    const img = photos[current].querySelector('img');
    big.src = img.src;
    big.alt = img.alt;
  };
  photos.forEach((b, i) => b.addEventListener('click', () => { show(i); box.showModal(); }));
  box.querySelector('.nw-x').addEventListener('click', () => box.close());
  box.querySelector('.nw-prev').addEventListener('click', () => show(current - 1));
  box.querySelector('.nw-next').addEventListener('click', () => show(current + 1));
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
  if (photos.length < 2) box.querySelectorAll('.nw-prev,.nw-next').forEach((b) => b.remove());
})();

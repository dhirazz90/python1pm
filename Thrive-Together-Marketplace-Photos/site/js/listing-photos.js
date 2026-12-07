/* Photos shared by the marketplace, seller shops and seller dashboard. */
(function () {
  'use strict';

  var categoryPhotos = {
    'Furniture': 'dining-chair',
    'Home and kitchen': 'kettle-and-mugs',
    'Clothing': 'winter-coat',
    'Books': 'paperback-books',
    'Garden': 'spider-plant',
    'Bikes and toys': 'bicycle',
    'Marketplace': 'yoga-mat'
  };

  var itemPhotos = {
    'oak coffee table': 'coffee-table',
    'solid oak coffee table': 'coffee-table',
    'kids balance bike': 'balance-bike',
    'crime and thriller paperbacks': 'paperback-books',
    'ceramic plant pots (set of 3)': 'ceramic-pots',
    'vintage wool blanket': 'wool-blanket'
  };

  // Browser-saved listings may still use the previous category label.
  function normalizeCategory(category) {
    return category === 'Wellbeing and hobbies' || category === 'Hobbies and fitness'
      ? 'Marketplace' : category;
  }

  function album(item) {
    var photos = Array.isArray(item.photos) ? item.photos.filter(Boolean) : [];
    return photos.length ? photos : item.photo ? [item.photo] : [];
  }

  function show(img, item, note, photo, alt) {
    var source = photo || album(item)[0];
    var title = (item.t || '').toLowerCase().trim().replace(/['’]/g, '').replace(/\s+/g, ' ');
    var itemPhoto = Object.hasOwn(itemPhotos, title) && itemPhotos[title];
    var category = normalizeCategory(item.c);
    var categoryPhoto = Object.hasOwn(categoryPhotos, category) && categoryPhotos[category];
    var example = item.photoFile || 'images/market/' + (itemPhoto || categoryPhoto || 'donation-box') + '.jpg';

    function showExample() {
      img.onerror = null;
      note.hidden = false;
      img.alt = '';
      img.src = example;
    }

    if (!source) {
      showExample();
      return;
    }
    note.hidden = true;
    img.alt = alt || '';
    img.onerror = showExample;
    img.src = source;
  }

  window.TTListingPhotos = { album: album, show: show, normalizeCategory: normalizeCategory };
})();

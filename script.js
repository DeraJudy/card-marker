
/* ==========================================
   BATCH 4: Live preview and design switching
   ========================================== */

// 1. Grab the elements we need from the page
const toInput = document.getElementById('toInput');
const greetSelect = document.getElementById('greetSelect');
const messageSelect = document.getElementById('messageSelect');
const fromInput = document.getElementById('fromInput');

const card = document.getElementById('card');
const cardTo = document.getElementById('cardTo');
const cardTitle = document.getElementById('cardTitle');
const cardMessage = document.getElementById('cardMessage');
const cardFrom = document.getElementById('cardFrom');

// 2. Thirty different messages for each greeting
const greetingMessages = {
  'Merry Christmas': [
    'May your Christmas be wrapped in love, filled with laughter and sprinkled with unforgettable moments.',
    'Wishing you a beautiful Christmas filled with warmth, kindness and the people who make life special.',
    'May the joy of Christ’s birth bring peace to your heart and blessings to your home.',
    'I hope your Christmas is as wonderful as the happiness you bring to those around you.',
    'May your home be filled with cheerful moments, meaningful memories and plenty of Christmas magic.',
    'Sending you love and warm wishes for a Christmas that leaves your heart full and your spirit refreshed.',
    'May this special season remind you how loved, valued and appreciated you truly are.',
    'Wishing you peaceful moments, happy surprises and countless reasons to smile this Christmas.',
    'May the light of Christmas shine brightly on your path and bring hope to every new day.',
    'Have a truly wonderful Christmas filled with love, gratitude and beautiful memories.',
    'May your table be full, your heart be light and your home be filled with laughter this Christmas.',
    'Thinking of you this Christmas and wishing you all the happiness your heart can hold.',
    'May the peace of Christmas stay with you long after the decorations come down.',
    'Wishing you a cosy Christmas full of good food, good company and good cheer.',
    'May the gift of Jesus fill your life with hope, love and lasting joy.',
    'You make every season brighter. Merry Christmas and thank you for being you!',
    'May this Christmas bring you rest for your body, peace for your mind and joy for your soul.',
    'Wishing you the simple joys of Christmas: warm hugs, sweet treats and happy hearts.',
    'May every carol you hear remind you how blessed and loved you are.',
    'Merry Christmas! May your year end on a beautiful note and the next begin with joy.',
    'May the spirit of giving fill your heart and the spirit of love fill your home.',
    'Wishing you a Christmas that feels like a warm hug from the people you love most.',
    'May the star that shone over Bethlehem guide you to peace, joy and every good thing.',
    'Sending you love, light and a sleigh full of blessings this Christmas.',
    'May your Christmas be merry, your heart be grateful and your days be blessed.',
    'Hope Santa is kind to you and the new year is even kinder. Merry Christmas!',
    'May the love of family and the joy of friendship make this Christmas unforgettable.',
    'Wishing you a calm, happy and blessed Christmas with the people who matter most.',
    'May the wonder of Christmas fill your heart the way it did when you were a child.',
    'From my heart to yours, Merry Christmas and many blessings in the year ahead.'
  ],

  'Happy Holidays': [
    'Wishing you a joyful holiday season filled with laughter, rest and wonderful memories.',
    'May the holidays bring you time to recharge, reconnect and enjoy the people who matter most.',
    'Sending warm wishes for days filled with happiness, kindness and little moments of magic.',
    'May this holiday season leave you with a grateful heart and beautiful memories to treasure.',
    'Here’s to peaceful days, cheerful gatherings and all the good things this season can bring.',
    'Wishing you comfort, happiness and plenty of reasons to celebrate throughout the holidays.',
    'May your holidays be bright, your worries be few and your days be full of joy.',
    'I hope this season brings fresh hope, renewed energy and wonderful moments with loved ones.',
    'May every day of the holidays offer something lovely to remember.',
    'Sending you my best wishes for a relaxing, love-filled and truly happy holiday season.',
    'May your holidays be filled with late mornings, good meals and great company.',
    'Wishing you a season of rest, laughter and moments that make your heart smile.',
    'Happy holidays! May this season give you everything you need to start the new year strong.',
    'May the holidays wrap you in warmth and fill your days with simple pleasures.',
    'Wishing you cosy nights, happy gatherings and a heart full of gratitude.',
    'May this season bring you closer to the people you love and the things that bring you joy.',
    'Enjoy every moment of this holiday season. You deserve all the happiness it brings.',
    'Wishing you safe travels, happy reunions and a wonderful holiday season.',
    'May your holidays be merry, your home be warm and your heart be at peace.',
    'Here’s to slowing down, taking a breath and enjoying the beauty of the season.',
    'May the holidays sprinkle your life with joy and leave you with sweet memories.',
    'Sending you good wishes, good vibes and good cheer for the holidays.',
    'May your holiday season be filled with gifts of love, laughter and friendship.',
    'Wishing you a holiday season as bright and lovely as you are.',
    'May the end of this year bring you peace and the start of the next bring you joy.',
    'Happy holidays to you and your family. May your days be full of love and light.',
    'May you find time to rest, reasons to laugh and people to celebrate with.',
    'Wishing you all the comfort and happiness the holiday season can bring.',
    'May this holiday season be the start of something wonderful for you.',
    'Warm wishes and happy thoughts for a holiday season you’ll always remember.'
  ],

  "Season's Greetings": [
    'Season’s greetings! May this special time bring peace, happiness and renewed hope to you and yours.',
    'Wishing you a season filled with kindness, meaningful connections and moments worth remembering.',
    'May the warmth of the season brighten your home and bring joy to your heart.',
    'Sending heartfelt wishes for good health, peace and happiness throughout this festive season.',
    'May this season be a beautiful reminder of life’s blessings and the people who make it meaningful.',
    'Wishing you comfort in your home, joy in your heart and hope for the days ahead.',
    'May the festive season bring wonderful memories and fresh reasons to be thankful.',
    'Here’s wishing you a peaceful celebration and a bright beginning to everything that lies ahead.',
    'May love surround you, laughter find you and happiness stay with you this season.',
    'Warmest wishes to you and your loved ones for a beautiful festive season.',
    'Season’s greetings and best wishes for happiness, health and peace all year long.',
    'May the beauty of the season fill your heart with gratitude and your home with joy.',
    'Wishing you a festive season full of warmth, cheer and wonderful company.',
    'May this season bring you rest, renewal and reasons to celebrate.',
    'Sending you the warmest greetings of the season and every good wish for the new year.',
    'May the spirit of the season bring you closer to the people who matter most.',
    'Wishing you joy that lasts beyond the season and peace that fills every day.',
    'May the festive lights remind you that brighter days are always ahead.',
    'Season’s greetings! Thank you for the kindness you bring into the world.',
    'May your season be merry, your celebrations be joyful and your year end well.',
    'Wishing you good cheer, good health and good friends this festive season.',
    'May the gifts of this season be love, laughter and the company of those you hold dear.',
    'Sending heartfelt greetings and wishing you a season full of beautiful surprises.',
    'May this special time of year fill your heart with hope and your life with blessings.',
    'Wishing you a season of togetherness and a new year of wonderful possibilities.',
    'May the joy of the season stay with you through every day of the year ahead.',
    'Warm greetings to you and your family. May your home be full of love and laughter.',
    'May the festive season bring you comfort, joy and plenty of happy moments.',
    'Wishing you a gentle, joyful season and a bright and happy new year.',
    'With warm thoughts and best wishes for a wonderful season and a happy new year.'
  ],

  'Merry & Bright': [
    'May your days sparkle with happiness and your heart shine with the warmth of the season.',
    'Wishing you bright moments, happy memories and a little extra magic wherever you go.',
    'May laughter light up your home and love make every moment feel special.',
    'Here’s to a season full of cheerful surprises, beautiful memories and brighter days ahead.',
    'May your celebrations be colourful, your heart be light and your happiness shine all year.',
    'Sending sunshine, joy and warm thoughts to make your festive season extra special.',
    'May every little moment bring a reason to smile and every new day bring fresh hope.',
    'Wishing you a bright season surrounded by wonderful people and unforgettable memories.',
    'May the magic of the season fill your days with wonder and your heart with gratitude.',
    'Keep shining, keep smiling and have a wonderfully merry and bright celebration!',
    'May your season twinkle like fairy lights and glow with love and laughter.',
    'Wishing you a holiday that sparkles with joy and shines with happy memories.',
    'May your days be merry, your nights be bright and your heart be full.',
    'Here’s to twinkling lights, glowing hearts and a season full of cheer.',
    'May your smile be as bright as the Christmas lights and your joy just as warm.',
    'Wishing you a season full of glitter, giggles and good times.',
    'May every day of this season bring a new reason to celebrate.',
    'You light up every room, so have the brightest, merriest season ever!',
    'May your heart be merry and your path be bright, today and always.',
    'Sending you a sparkle of joy and a sprinkle of magic this festive season.',
    'May your celebrations be loud with laughter and bright with love.',
    'Wishing you a season as cheerful as a cup of hot chocolate on a cold night.',
    'May the lights of the season brighten your days and warm your heart.',
    'Stay merry, stay bright and let your joy shine for everyone to see.',
    'May this season bring colour to your days and sparkle to your dreams.',
    'Wishing you a dazzling season and a brilliant year ahead.',
    'May your holidays shine with happy moments and glow with warm memories.',
    'Here’s to a merry heart, a bright smile and a season full of fun.',
    'May joy be your decoration and love be your brightest light this season.',
    'Have the merriest, brightest and happiest season you’ve ever had!'
  ],

  'Joy to the World': [
    'May the joy announced at Christ’s birth fill your home with peace and your heart with hope.',
    'May the message of Christmas remind us that love, grace and kindness are gifts worth sharing.',
    'Wishing you a season overflowing with joy, a heart anchored in peace and a home filled with love.',
    'May the joy of the Lord be your strength today and throughout the coming year.',
    'May this season bring people together and inspire us to share kindness wherever we go.',
    'Let your heart rejoice in the blessings of today and the hope of tomorrow.',
    'May the good news of great joy bring comfort, courage and peace to you and your family.',
    'Wishing you a celebration filled with gratitude, generosity and the beauty of togetherness.',
    'May joy find its way into every corner of your home this Christmas season.',
    'May the world around you be brighter because of the love and joy you share.',
    'Joy to the world, the Lord has come! May His love fill your heart this Christmas.',
    'May the birth of our Saviour bring new hope and lasting joy into your life.',
    'Wishing you the joy that only Christ can give and the peace that passes all understanding.',
    'May your heart sing with joy as we celebrate the greatest gift of all.',
    'Let every heart prepare Him room, and may your heart overflow with joy this season.',
    'May the joy of Christmas be your song and the love of God be your strength.',
    'Wishing you a Christmas full of praise, thanksgiving and heavenly joy.',
    'May the light that came into the world shine brightly in your life.',
    'Rejoice! Unto us a Child is born. May His joy be yours this Christmas.',
    'May the angels’ song of peace and goodwill echo in your heart all season long.',
    'Wishing you joy in your home, peace in your heart and grace in every step.',
    'May the joy of Christmas morning stay with you throughout the year.',
    'Heaven and nature sing, and so may your heart this Christmas season.',
    'May the Prince of Peace bless your home with joy, love and harmony.',
    'Wishing you a season of worship, wonder and overflowing joy.',
    'May God’s greatest gift fill your life with joy that never fades.',
    'Let joy ring out in your home, and may your heart be glad this Christmas.',
    'May the wonder of the manger fill you with hope, joy and gratitude.',
    'Wishing you the joy of the shepherds, the wonder of the wise men and the peace of the season.',
    'May you carry the joy of Christmas into every day of the coming year.'
  ],

  'Happy New Year': [
    'May the New Year open doors to beautiful opportunities, meaningful growth and lasting happiness.',
    'Wishing you twelve months of good health, peace, progress and countless reasons to celebrate.',
    'May the year ahead bring fresh beginnings, answered prayers and wonderful memories.',
    'Here’s to new possibilities, renewed strength and the courage to make your dreams happen.',
    'May each new day bring you closer to your goals and fill your life with purpose and joy.',
    'Wishing you success in your plans, peace in your heart and love in every season.',
    'May the New Year be kinder, brighter and filled with blessings beyond your expectations.',
    'Cheers to fresh starts, valuable lessons and exciting adventures in the year ahead.',
    'May you find reasons to smile, strength to overcome challenges and people to share the journey with.',
    'Wishing you a prosperous, peaceful and truly wonderful New Year!',
    'Happy New Year! May this be the year your hard work pays off in amazing ways.',
    'May the coming year bring you good health, true happiness and steady progress.',
    'New year, new blessings! May every month bring you something to be thankful for.',
    'Wishing you a year full of growth, good friends and great memories.',
    'May the new year bring you peace in your mind, joy in your heart and success in your hands.',
    'Here’s to leaving the old behind and stepping boldly into a beautiful new year.',
    'May this year surprise you with good news and fill your life with good people.',
    'Wishing you a year of answered prayers, open doors and new beginnings.',
    'May all your dreams take flight and all your plans come to life in the new year.',
    'Happy New Year! May your days be full of purpose and your nights full of peace.',
    'May the new year bring you strength for every challenge and joy in every victory.',
    'Wishing you twelve months of happiness, fifty-two weeks of fun and 365 days of blessings.',
    'May this new chapter of your life be your best one yet.',
    'Cheers to a year of laughter, love and making beautiful memories together.',
    'May the new year bring you more reasons to smile and fewer reasons to worry.',
    'Wishing you a fresh start, a happy heart and a wonderful year ahead.',
    'May God guide your steps and bless your plans throughout the new year.',
    'Here’s to new goals, new adventures and new reasons to be grateful.',
    'May the year ahead be filled with good health, good fortune and good times.',
    'Happy New Year to you and your family. May it be your happiest year yet!'
  ]
};

// 3. Update messages when a greeting is selected
function updateMessagesForGreeting(greeting) {
  const messages = greetingMessages[greeting];

  if (!messages) return;

  messageSelect.innerHTML = '';

  messages.forEach((message) => {
    const option = document.createElement('option');
    option.textContent = message;
    messageSelect.appendChild(option);
  });

  const customOption = document.createElement('option');
  customOption.value = 'custom';
  customOption.textContent = 'Write my own...';
  messageSelect.appendChild(customOption);

  messageInput.hidden = true;
  cardMessage.textContent = messages[0];
}

// 4. Live preview
toInput.addEventListener('input', () => {
  cardTo.textContent = toInput.value;
});

fromInput.addEventListener('input', () => {
  cardFrom.textContent = fromInput.value;
});

// 5. Greeting selection
greetSelect.addEventListener('change', () => {
  if (greetSelect.value === 'custom') {
    greetInput.hidden = false;
    greetInput.focus();
    cardTitle.textContent = greetInput.value;
    return;
  }

  greetInput.hidden = true;
  cardTitle.textContent = greetSelect.value;
  updateMessagesForGreeting(greetSelect.value);
});

// 6. Message selection
messageSelect.addEventListener('change', () => {
  if (messageSelect.value === 'custom') {
    messageInput.hidden = false;
    messageInput.focus();
    cardMessage.textContent = messageInput.value;
  } else {
    messageInput.hidden = true;
    cardMessage.textContent = messageSelect.value;
  }
});

// 7. Design buttons
const designButtons = document.querySelectorAll('.design-btn');

designButtons.forEach((button) => {
  const theme = button.dataset.theme;

  const drawing = card.querySelector('.decor-' + theme);
  const mini = document.createElement('div');
  mini.className = 'mini-card ' + theme;
  mini.appendChild(drawing.cloneNode(true));
  button.prepend(mini);

  button.addEventListener('click', () => {
    card.className = 'card ' + theme;

    designButtons.forEach((b) => b.classList.remove('active'));
    button.classList.add('active');
  });
});

// 8. Custom greeting and message fields
const greetInput = document.getElementById('greetInput');
const messageInput = document.getElementById('messageInput');
const surpriseBtn = document.getElementById('surpriseBtn');

greetInput.addEventListener('input', () => {
  cardTitle.textContent = greetInput.value;
});

messageInput.addEventListener('input', () => {
  cardMessage.textContent = messageInput.value;
});

// 9. Load messages for the initial greeting
updateMessagesForGreeting(greetSelect.value);

// 10. Surprise me
surpriseBtn.addEventListener('click', () => {
  const greetingOptions = Array.from(greetSelect.options)
    .filter((option) => option.value !== 'custom');

  const randomGreeting = greetingOptions[
    Math.floor(Math.random() * greetingOptions.length)
  ];

  greetSelect.value = randomGreeting.value;
  greetSelect.dispatchEvent(new Event('change'));

  const messageCount = messageSelect.options.length - 1;

  messageSelect.selectedIndex = Math.floor(
    Math.random() * messageCount
  );

  messageSelect.dispatchEvent(new Event('change'));
});

// 11. Shrink the words when a long message would spill out of the card
const cardText = document.getElementById('cardText');

function fitCardText() {
  const style = getComputedStyle(card);
  const room = card.clientHeight
    - parseFloat(style.paddingTop)
    - parseFloat(style.paddingBottom);

  // Start at full size, then step down until everything fits
  let scale = 1;
  cardText.style.setProperty('--text-scale', scale);

  while (cardText.offsetHeight > room && scale > 0.4) {
    scale -= 0.04;
    cardText.style.setProperty('--text-scale', scale.toFixed(2));
  }
}

// Re-fit whenever any of the words change...
new MutationObserver(fitCardText).observe(cardText, {
  childList: true,
  characterData: true,
  subtree: true
});

// ...when the design changes (each design has a different frame)...
designButtons.forEach((button) => {
  button.addEventListener('click', fitCardText);
});

// ...and once the handwriting fonts have loaded
// (older phones don't have document.fonts, so we fall back to "ready now"
// instead of crashing the whole page)
const fontsReady = (document.fonts && document.fonts.ready) || Promise.resolve();
fontsReady.then(fitCardText);
fitCardText();

// 12. Site counters (visits, downloads, shares)
// Uses Abacus, a free counter service, so everyone sees the same totals.
const COUNTER_URL = 'https://abacus.jasoncameron.dev';
const COUNTER_NAMESPACE = 'xmas-cards-82b987892efa';

const statEls = {
  visits: document.getElementById('statVisits'),
  downloads: document.getElementById('statDownloads'),
  shares: document.getElementById('statShares')
};

function showStat(key, value) {
  statEls[key].textContent = Number(value).toLocaleString();
}

// action is 'hit' (add one) or 'get' (just read)
async function counter(action, key) {
  try {
    const res = await fetch(`${COUNTER_URL}/${action}/${COUNTER_NAMESPACE}/${key}`);
    if (res.status === 404) return showStat(key, 0); // nobody has done it yet
    if (!res.ok) return;
    const data = await res.json();
    showStat(key, data.value);
  } catch (err) {
    // Counter service unreachable: the card maker still works
  }
}

// Count a visit once per browser session, so refreshing doesn't add more
// (some in-app and private browsers block storage and throw an error,
// so we guard it to keep the rest of the page working)
let alreadyCounted = false;
try {
  alreadyCounted = !!sessionStorage.getItem('counted-visit');
  sessionStorage.setItem('counted-visit', 'yes');
} catch (err) {
  // Storage blocked: just count the visit
}
counter(alreadyCounted ? 'get' : 'hit', 'visits');
counter('get', 'downloads');
counter('get', 'shares');

// 13. Turn the card into a PNG image
// html2canvas is big, so it's only loaded when a picture is needed.
// It comes from this site first; if that fails, from a backup CDN.
let html2canvasLoading = null;

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

function loadHtml2canvas() {
  if (window.html2canvas) return Promise.resolve();
  if (!html2canvasLoading) {
    html2canvasLoading = loadScript('vendor/html2canvas.min.js')
      .catch(() => loadScript('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js'))
      .catch((err) => {
        html2canvasLoading = null; // let the next tap try again
        throw err;
      });
  }
  return html2canvasLoading;
}

async function makeCardImage() {
  await Promise.all([fontsReady, loadHtml2canvas()]);
  fitCardText();

  const canvas = await html2canvas(card, {
    scale: 3,
    backgroundColor: null,
    logging: false,
    // Skip the 5 hidden designs: much faster on phones
    ignoreElements: (el) =>
      el.classList.contains('decor') && getComputedStyle(el).display === 'none'
  });

  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}

function saveImage(blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = 'christmas-card.png';
  link.href = url;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// 14. Download button
const downloadBtn = document.getElementById('downloadBtn');

downloadBtn.addEventListener('click', async () => {
  downloadBtn.disabled = true;
  downloadBtn.textContent = 'Making your card...';

  try {
    saveImage(await makeCardImage());
    counter('hit', 'downloads');
  } catch (err) {
    alert('Sorry, the card could not be made. Please try again.');
  }

  downloadBtn.disabled = false;
  downloadBtn.textContent = 'Download card';
});

// 15. Share on WhatsApp
// Phones only open the share menu straight after a tap. Drawing the card
// takes a few seconds on a phone, which is too long, so we draw it ahead
// of time (whenever the card changes) and share it the moment you tap.
const shareBtn = document.getElementById('shareBtn');
const shareLabel = shareBtn.lastChild; // the text after the icon
const canShareFiles = !!(navigator.canShare && window.File);

let readyFile = null;      // the finished picture, if it matches the card
let preparing = null;      // the drawing in progress, if any
let prepareTimer = null;

function setShareLabel(text) {
  shareLabel.textContent = ' ' + text;
}

function shareText() {
  const siteLink = location.href.split('#')[0];
  return `${cardTitle.textContent}! I made you a card 🎄 Make your own: ${siteLink}`;
}

function prepareShareFile() {
  const job = makeCardImage().then((blob) => {
    const file = new File([blob], 'christmas-card.png', { type: 'image/png' });
    if (preparing === job) readyFile = file; // ignore if the card changed meanwhile
    return file;
  });
  preparing = job;
  return job;
}

// When the card changes, throw away the old picture and draw a new one
// once the person stops typing for a moment
function cardChanged() {
  readyFile = null;
  preparing = null;
  if (!canShareFiles) return;
  clearTimeout(prepareTimer);
  prepareTimer = setTimeout(prepareShareFile, 1200);
}

new MutationObserver(cardChanged).observe(cardText, {
  childList: true,
  characterData: true,
  subtree: true
});
designButtons.forEach((button) => button.addEventListener('click', cardChanged));
fontsReady.then(cardChanged);

// Desktop, or a phone that can't share pictures: download the card and
// open WhatsApp with the message, so they can attach the picture there
async function shareByDownload(waWindow) {
  const blob = await makeCardImage();
  saveImage(blob);
  const waUrl = 'https://wa.me/?text=' + encodeURIComponent(shareText());
  if (waWindow) waWindow.location = waUrl;
  else location.href = waUrl;
  counter('hit', 'shares');
  setTimeout(() => {
    alert('Your card was downloaded. Attach it in the WhatsApp chat.');
  }, 300);
}

async function shareNow(file) {
  try {
    await navigator.share({ files: [file], text: shareText() });
    counter('hit', 'shares');
    setShareLabel('Share on WhatsApp');
  } catch (err) {
    if (err.name === 'AbortError') {
      // They closed the share menu: nothing wrong
      setShareLabel('Share on WhatsApp');
    } else if (err.name === 'NotAllowedError') {
      // The browser wanted a fresh tap; the picture is ready, so one more tap works
      setShareLabel('Ready! Tap to send');
    } else {
      setShareLabel('Share on WhatsApp');
      await shareByDownload(null);
    }
  }
}

shareBtn.addEventListener('click', async () => {
  // Phone with the picture already drawn: open the share menu right away
  if (canShareFiles && readyFile && navigator.canShare({ files: [readyFile] })) {
    shareNow(readyFile);
    return;
  }

  // Phone that can share pictures, but the picture isn't ready yet:
  // finish drawing it, then ask for one more tap
  if (canShareFiles) {
    shareBtn.disabled = true;
    setShareLabel('Getting it ready...');
    try {
      const file = readyFile || await (preparing || prepareShareFile());
      readyFile = file;
      if (navigator.canShare({ files: [file] })) {
        setShareLabel('Ready! Tap to send');
      } else {
        setShareLabel('Share on WhatsApp');
        await shareByDownload(null);
      }
    } catch (err) {
      setShareLabel('Share on WhatsApp');
      alert('Sorry, the card could not be made. Please try again.');
    }
    shareBtn.disabled = false;
    return;
  }

  // Desktop: open the WhatsApp tab now (during the click, so it isn't
  // blocked as a pop-up), then fill it in once the card is downloaded
  const waWindow = window.open('', '_blank');
  shareBtn.disabled = true;
  setShareLabel('Getting it ready...');
  try {
    await shareByDownload(waWindow);
  } catch (err) {
    if (waWindow) waWindow.close();
    alert('Sorry, the card could not be made. Please try again.');
  }
  shareBtn.disabled = false;
  setShareLabel('Share on WhatsApp');
});

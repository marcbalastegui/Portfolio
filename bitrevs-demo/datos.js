// Lo que el perfil de BitRevs pide a la base de datos, aquí con datos fijos: nada se guarda ni sale de esta página.
const setting = (key, fallback) => fallback;
const viewHref = () => '';
const brViewAs = async () => null, brViewShown = () => {}, compareMediaTiebreak = (a, b) => a.title.localeCompare(b.title);
const getMyPublicProfile = async () => ({ username: 'marc', privacy: 'public' });
const getPublishedArticles = async () => [], saveUserProfileToDB = async () => {};
const brRenderScrollRow = (box, items, card) => { box.innerHTML = items.map(card).join(''); };
const brAlert = async text => { const n = document.getElementById('demo-aviso'); n.textContent = text; clearTimeout(brAlert.t); brAlert.t = setTimeout(() => { n.textContent = ''; }, 4000); };
const safeImg = u => (/^(img\/[\w-]+\.jpg$|data:image\/(png|jpe?g|gif|webp|avif);)/i.test(String(u || '')) ? esc(u) : '');
const IMAGE_SIZES = { cover: 600, photo: 500, avatar: 400, frame: 1280, banner: 1600 };
const RATING_PALETTES = {
    classic:  { name: 'Clásica',  colors: ['#FF66CC', '#B129FF', '#3366FF', '#66CC33', '#FFD11A', '#FF8533', '#FF3333', '#996600', '#4D4D4D'] },
    traffic:  { name: 'Semáforo', colors: ['#047857', '#059669', '#16A34A', '#65A30D', '#CA8A04', '#EA580C', '#DC2626', '#B91C1C', '#7F1D1D'] },
    cool:     { name: 'Fríos',    colors: ['#7C3AED', '#6D28D9', '#4338CA', '#1D4ED8', '#0369A1', '#0E7490', '#0F766E', '#475569', '#334155'] },
    sunset:   { name: 'Atardecer', colors: ['#BE185D', '#DB2777', '#E11D48', '#EA580C', '#D97706', '#CA8A04', '#A16207', '#78350F', '#44403C'] },
    mono:     { name: 'Monocromo', colors: ['#000000', '#1F1F1F', '#333333', '#474747', '#595959', '#6B6B6B', '#7A7A7A', '#8A8A8A', '#9A9A9A'] },
};
function esc(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
function resizeImageToDataURL(source, maxSize = IMAGE_SIZES.cover, quality = 0.85) {
    return new Promise((resolve, reject) => {
        const isString = typeof source === 'string';
        const src = isString ? source : URL.createObjectURL(source);
        const img = new Image();
        img.onload = () => {
            if (!isString) URL.revokeObjectURL(src);
            const scale  = Math.min(1, maxSize / Math.max(img.naturalWidth, img.naturalHeight));
            const width  = Math.max(1, Math.round(img.naturalWidth  * scale));
            const height = Math.max(1, Math.round(img.naturalHeight * scale));
            const canvas = document.createElement('canvas');
            canvas.width = width; canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';            // JPEG no tiene transparencia
            ctx.fillRect(0, 0, width, height);
            ctx.drawImage(img, 0, 0, width, height);
            const result = canvas.toDataURL('image/jpeg', quality);
            if (isString && scale === 1 && result.length >= source.length) resolve(source);
            else resolve(result);
        };
        img.onerror = () => {
            if (!isString) URL.revokeObjectURL(src);
            reject(new Error('No se pudo leer la imagen'));
        };
        img.src = src;
    });
}
function formatRating(rating) {
    const r = parseFloat(rating);
    if (isNaN(r)) return "";
    if (setting('display.decimals', 'auto') === 'always') return r.toFixed(1);
    return Number.isInteger(r) ? r.toString() : r.toFixed(1);
}
function getColorByRating(rating, paletteId = setting('display.palette', 'classic')) {
    const c = (RATING_PALETTES[paletteId] || RATING_PALETTES.classic).colors;
    const r = parseFloat(rating);
    if (isNaN(r) || r === 0) return c[8];
    if (r === 10) return c[0];
    if (r >= 9)   return c[1];
    if (r >= 8)   return c[2];
    if (r >= 7)   return c[3];
    if (r >= 6)   return c[4];
    if (r >= 5)   return c[5];
    if (r >= 4)   return c[6];
    if (r >= 2)   return c[7];
    return c[8];
}

const DEMO_ALBUMS = [
 {
  "id": "silk-sonic",
  "title": "An Evening With Silk Sonic",
  "artist": "Bruno Mars",
  "year": "2021",
  "rating": 8.9,
  "coverBase64": "img/silk-sonic.jpg"
 },
 {
  "id": "nwts",
  "title": "Nothing Was The Same",
  "artist": "Drake",
  "year": "2013",
  "rating": 8.8,
  "coverBase64": "img/nwts.jpg"
 },
 {
  "id": "yeezus",
  "title": "Yeezus",
  "artist": "Kanye West",
  "year": "2013",
  "rating": 8.2,
  "coverBase64": "img/yeezus.jpg"
 },
 {
  "id": "pablo",
  "title": "The Life Of Pablo",
  "artist": "Kanye West",
  "year": "2016",
  "rating": 8.9,
  "coverBase64": "img/pablo.jpg"
 },
 {
  "id": "blonde",
  "title": "Blonde",
  "artist": "Frank Ocean",
  "year": "2016",
  "rating": 9.7,
  "coverBase64": "img/blonde.jpg"
 },
 {
  "id": "channel-orange",
  "title": "channel ORANGE",
  "artist": "Frank Ocean",
  "year": "2012",
  "rating": 9.1,
  "coverBase64": "img/channel-orange.jpg"
 },
 {
  "id": "son-of-spergy",
  "title": "Son Of Spergy",
  "artist": "Daniel Caesar",
  "year": "2025",
  "rating": 9.0,
  "coverBase64": "img/son-of-spergy.jpg"
 },
 {
  "id": "take-care",
  "title": "Take Care",
  "artist": "Drake",
  "year": "2011",
  "rating": 9.7,
  "coverBase64": "img/take-care.jpg"
 },
 {
  "id": "case-study",
  "title": "CASE STUDY 01",
  "artist": "Daniel Caesar",
  "year": "2019",
  "rating": 8.1,
  "coverBase64": "img/case-study.jpg"
 },
 {
  "id": "never-enough",
  "title": "Never Enough",
  "artist": "Daniel Caesar",
  "year": "2023",
  "rating": 8.7,
  "coverBase64": "img/never-enough.jpg"
 },
 {
  "id": "college-dropout",
  "title": "The College Dropout",
  "artist": "Kanye West",
  "year": "2004",
  "rating": 8.9,
  "coverBase64": "img/college-dropout.jpg"
 },
 {
  "id": "dawn-fm",
  "title": "Dawn FM",
  "artist": "The Weeknd",
  "year": "2022",
  "rating": 8.9,
  "coverBase64": "img/dawn-fm.jpg"
 },
 {
  "id": "after-hours",
  "title": "After Hours",
  "artist": "The Weeknd",
  "year": "2020",
  "rating": 8.7,
  "coverBase64": "img/after-hours.jpg"
 },
 {
  "id": "igor",
  "title": "IGOR",
  "artist": "Tyler, The Creator",
  "year": "2019",
  "rating": 8.8,
  "coverBase64": "img/igor.jpg"
 },
 {
  "id": "graduation",
  "title": "Graduation",
  "artist": "Kanye West",
  "year": "2007",
  "rating": 8.8,
  "coverBase64": "img/graduation.jpg"
 },
 {
  "id": "house-of-balloons",
  "title": "House Of Balloons",
  "artist": "The Weeknd",
  "year": "2011",
  "rating": 8.9,
  "coverBase64": "img/house-of-balloons.jpg"
 },
 {
  "id": "utopia",
  "title": "UTOPIA",
  "artist": "Travis Scott",
  "year": "2023",
  "rating": 8.2,
  "coverBase64": "img/utopia.jpg"
 },
 {
  "id": "iyrtitl",
  "title": "If You're Reading This It's Too Late",
  "artist": "Drake",
  "year": "2015",
  "rating": 8.5,
  "coverBase64": "img/iyrtitl.jpg"
 },
 {
  "id": "trying-times",
  "title": "Trying Times",
  "artist": "James Blake",
  "year": "2026",
  "rating": 8.4,
  "coverBase64": "img/trying-times.jpg"
 },
 {
  "id": "bully",
  "title": "BULLY",
  "artist": "Kanye West",
  "year": "2026",
  "rating": 7.4,
  "coverBase64": "img/bully.jpg"
 },
 {
  "id": "nostalgia-ultra",
  "title": "Nostalgia, Ultra",
  "artist": "Frank Ocean",
  "year": "2011",
  "rating": 8.6,
  "coverBase64": "img/nostalgia-ultra.jpg"
 },
 {
  "id": "flower-boy",
  "title": "Flower Boy",
  "artist": "Tyler, The Creator",
  "year": "2017",
  "rating": 7.0,
  "coverBase64": "img/flower-boy.jpg"
 },
 {
  "id": "late-registration",
  "title": "Late Registration",
  "artist": "Kanye West",
  "year": "2005",
  "rating": 8.7,
  "coverBase64": "img/late-registration.jpg"
 },
 {
  "id": "mbdtf",
  "title": "My Beautiful Dark Twisted Fantasy",
  "artist": "Kanye West",
  "year": "2010",
  "rating": 8.7,
  "coverBase64": "img/mbdtf.jpg"
 }
];
const DEMO_MOVIES = [
 {
  "id": "shawshank",
  "title": "The Shawshank Redemption",
  "director": "Frank Darabont",
  "year": "1994",
  "rating": 10.0,
  "coverBase64": "img/shawshank.jpg"
 },
 {
  "id": "oldboy",
  "title": "Oldboy",
  "director": "Park Chan-wook",
  "year": "2003",
  "rating": 10.0,
  "coverBase64": "img/oldboy.jpg"
 },
 {
  "id": "ciudad-de-dios",
  "title": "Ciudad de Dios",
  "director": "Fernando Meirelles",
  "year": "2002",
  "rating": 10.0,
  "coverBase64": "img/ciudad-de-dios.jpg"
 },
 {
  "id": "truman",
  "title": "The Truman Show",
  "director": "Peter Weir",
  "year": "1998",
  "rating": 9.5,
  "coverBase64": "img/truman.jpg"
 },
 {
  "id": "waves",
  "title": "Waves",
  "director": "Trey Edward Shults",
  "year": "2019",
  "rating": 9.8,
  "coverBase64": "img/waves.jpg"
 },
 {
  "id": "moonlight",
  "title": "Moonlight",
  "director": "Barry Jenkins",
  "year": "2016",
  "rating": 8.7,
  "coverBase64": "img/moonlight.jpg"
 },
 {
  "id": "drive",
  "title": "Drive",
  "director": "Nicolas Winding Refn",
  "year": "2011",
  "rating": 8.7,
  "coverBase64": "img/drive.jpg"
 },
 {
  "id": "memento",
  "title": "Memento",
  "director": "Christopher Nolan",
  "year": "2000",
  "rating": 9.2,
  "coverBase64": "img/memento.jpg"
 }
];
const DEMO_PROFILES = {
 "marc": {
  "userName": "MarcBalas",
  "bio": "Creador de BitRevs",
  "accentColor": "#e9ab53",
  "avatarData": "img/marc.jpg",
  "style": {
   "bg": {
    "type": "color",
    "c1": "#a1ac6a"
   },
   "canvas": {
    "on": true,
    "items": [
     {
      "id": "m1",
      "type": "avatar",
      "x": 353,
      "y": 0,
      "w": 130,
      "h": 130,
      "shape": "circle"
     },
     {
      "id": "m2",
      "type": "name",
      "x": 499,
      "y": 30,
      "w": 461,
      "h": 81,
      "size": 72,
      "font": "playfair",
      "color": ""
     },
     {
      "id": "m3",
      "type": "bio",
      "x": 497,
      "y": 111,
      "w": 288,
      "h": 29,
      "size": 20
     },
     {
      "id": "m4",
      "type": "text",
      "x": 115,
      "y": 132,
      "w": 255,
      "h": 69,
      "size": 21,
      "font": "playfair",
      "italic": true,
      "text": "La esperanza puede volver loco a un hombre",
      "by": "Ellis Redding"
     },
     {
      "id": "m5",
      "type": "cover",
      "x": 114,
      "y": 214,
      "w": 238,
      "h": 356,
      "ref": {
       "store": "movies",
       "id": "shawshank"
      }
     },
     {
      "id": "m6",
      "type": "cover",
      "x": 375,
      "y": 182,
      "w": 64,
      "h": 64,
      "ref": {
       "store": "albums",
       "id": "silk-sonic"
      }
     },
     {
      "id": "m7",
      "type": "cover",
      "x": 450,
      "y": 176,
      "w": 71,
      "h": 71,
      "ref": {
       "store": "albums",
       "id": "nwts"
      }
     },
     {
      "id": "m8",
      "type": "cover",
      "x": 375,
      "y": 259,
      "w": 59,
      "h": 59,
      "ref": {
       "store": "albums",
       "id": "yeezus"
      }
     },
     {
      "id": "m9",
      "type": "cover",
      "x": 440,
      "y": 259,
      "w": 81,
      "h": 81,
      "ref": {
       "store": "albums",
       "id": "pablo"
      }
     },
     {
      "id": "m10",
      "type": "cover",
      "x": 532,
      "y": 163,
      "w": 176,
      "h": 176,
      "ref": {
       "store": "albums",
       "id": "blonde"
      }
     },
     {
      "id": "m11",
      "type": "cover",
      "x": 718,
      "y": 230,
      "w": 109,
      "h": 109,
      "ref": {
       "store": "albums",
       "id": "channel-orange"
      }
     },
     {
      "id": "m12",
      "type": "cover",
      "x": 382,
      "y": 350,
      "w": 142,
      "h": 142,
      "ref": {
       "store": "albums",
       "id": "never-enough"
      }
     },
     {
      "id": "m13",
      "type": "cover",
      "x": 532,
      "y": 350,
      "w": 176,
      "h": 176,
      "ref": {
       "store": "albums",
       "id": "take-care"
      }
     },
     {
      "id": "m14",
      "type": "cover",
      "x": 719,
      "y": 350,
      "w": 109,
      "h": 109,
      "ref": {
       "store": "albums",
       "id": "son-of-spergy"
      }
     },
     {
      "id": "m15",
      "type": "cover",
      "x": 453,
      "y": 501,
      "w": 71,
      "h": 71,
      "ref": {
       "store": "albums",
       "id": "dawn-fm"
      }
     },
     {
      "id": "m16",
      "type": "cover",
      "x": 718,
      "y": 470,
      "w": 85,
      "h": 85,
      "ref": {
       "store": "albums",
       "id": "college-dropout"
      }
     },
     {
      "id": "m17",
      "type": "cover",
      "x": 530,
      "y": 537,
      "w": 97,
      "h": 97,
      "ref": {
       "store": "albums",
       "id": "igor"
      }
     },
     {
      "id": "m18",
      "type": "cover",
      "x": 638,
      "y": 536,
      "w": 71,
      "h": 71,
      "ref": {
       "store": "albums",
       "id": "graduation"
      }
     },
     {
      "id": "m19",
      "type": "cover",
      "x": 718,
      "y": 566,
      "w": 42,
      "h": 42,
      "ref": {
       "store": "albums",
       "id": "house-of-balloons"
      }
     },
     {
      "id": "m20",
      "type": "cover",
      "x": 444,
      "y": 580,
      "w": 80,
      "h": 80,
      "ref": {
       "store": "albums",
       "id": "after-hours"
      }
     },
     {
      "id": "m21",
      "type": "cover",
      "x": 446,
      "y": 667,
      "w": 141,
      "h": 141,
      "ref": {
       "store": "albums",
       "id": "utopia"
      }
     },
     {
      "id": "m22",
      "type": "cover",
      "x": 639,
      "y": 616,
      "w": 187,
      "h": 187,
      "ref": {
       "store": "albums",
       "id": "iyrtitl"
      }
     },
     {
      "id": "m23",
      "type": "cover",
      "x": 844,
      "y": 129,
      "w": 238,
      "h": 356,
      "ref": {
       "store": "movies",
       "id": "oldboy"
      }
     },
     {
      "id": "m24",
      "type": "text",
      "x": 844,
      "y": 505,
      "w": 252,
      "h": 69,
      "size": 21,
      "font": "playfair",
      "italic": true,
      "text": "Ríe y el mundo reirá contigo, llora y llorarás solo",
      "by": "Ella Wheeler Wilcox"
     }
    ]
   }
  }
 },
 "carlos": {
  "userName": "@carlos.met",
  "bio": "",
  "accentColor": "#e9ab53",
  "avatarData": null,
  "style": {
   "bg": {
    "type": "color",
    "c1": "#ffffff"
   },
   "canvas": {
    "on": true,
    "items": [
     {
      "id": "kidq4g7wv",
      "type": "name",
      "x": 56,
      "y": 36,
      "w": 700,
      "h": 51,
      "size": 46,
      "color": "",
      "bold": true
     },
     {
      "id": "k64fysva4",
      "type": "image",
      "x": 56,
      "y": 97,
      "w": 212,
      "h": 343,
      "image": "img/c-niebla.jpg",
      "shape": "square",
      "fx": 50,
      "fy": 50
     },
     {
      "id": "kh82e3hf3",
      "type": "image",
      "x": 116,
      "y": 291,
      "w": 240,
      "h": 209,
      "image": "img/c-megafono.jpg",
      "shape": "square",
      "fx": 50,
      "fy": 50
     },
     {
      "id": "k6dofccey",
      "type": "text",
      "x": 565,
      "y": 321,
      "w": 460,
      "h": 40,
      "size": 32,
      "color": "",
      "bold": true,
      "text": "live how you want",
      "italic": false
     },
     {
      "id": "kt2a7wk71",
      "type": "text",
      "x": 595,
      "y": 351,
      "w": 460,
      "h": 40,
      "size": 32,
      "color": "#5164f0",
      "bold": true,
      "text": "live how you want",
      "italic": false
     },
     {
      "id": "kh6idxwib",
      "type": "text",
      "x": 625,
      "y": 381,
      "w": 460,
      "h": 40,
      "size": 32,
      "color": "#5164f0",
      "bold": true,
      "text": "live how you want",
      "italic": false
     },
     {
      "id": "kvdb03hqv",
      "type": "text",
      "x": 655,
      "y": 411,
      "w": 460,
      "h": 40,
      "size": 32,
      "color": "#000000",
      "bold": true,
      "text": "live how you want",
      "italic": false
     },
     {
      "id": "kowfx7vjd",
      "type": "text",
      "x": 685,
      "y": 441,
      "w": 460,
      "h": 40,
      "size": 32,
      "color": "",
      "bold": true,
      "text": "live how you want",
      "italic": false
     },
     {
      "id": "k1brpvyc8",
      "type": "text",
      "x": 715,
      "y": 471,
      "w": 460,
      "h": 40,
      "size": 32,
      "color": "",
      "bold": true,
      "text": "live how you want",
      "italic": false
     },
     {
      "id": "k5vnbditr",
      "type": "cover",
      "x": 635,
      "y": 48,
      "w": 220,
      "h": 220,
      "ref": {
       "store": "albums",
       "id": "trying-times"
      }
     },
     {
      "id": "kmlvzbuec",
      "type": "text",
      "x": 674,
      "y": 281,
      "w": 460,
      "h": 40,
      "size": 32,
      "color": "#51f064",
      "bold": true,
      "text": "i don't want to hear",
      "italic": true
     },
     {
      "id": "kpahgbxy1",
      "type": "text",
      "x": 674,
      "y": 241,
      "w": 460,
      "h": 40,
      "size": 32,
      "color": "#51f064",
      "bold": true,
      "text": "i don't want to hear",
      "italic": true
     },
     {
      "id": "kq0oyhikj",
      "type": "text",
      "x": 674,
      "y": 201,
      "w": 460,
      "h": 40,
      "size": 32,
      "color": "#51f064",
      "bold": true,
      "text": "i don't want to hear",
      "italic": true
     },
     {
      "id": "k56cd28pg",
      "type": "image",
      "x": 286,
      "y": 172,
      "w": 240,
      "h": 209,
      "image": "img/c-campo.jpg",
      "shape": "square",
      "fx": 50,
      "fy": 50
     },
     {
      "id": "kyp1ezyd4",
      "type": "image",
      "x": 380,
      "y": 36,
      "w": 240,
      "h": 209,
      "image": "img/c-retrato.jpg",
      "shape": "square",
      "fx": 50,
      "fy": 50
     },
     {
      "id": "k8b6yqdtn",
      "type": "image",
      "x": 1085,
      "y": 201,
      "w": 95,
      "h": 299,
      "image": "img/c-gorro.jpg",
      "shape": "square",
      "fx": 50,
      "fy": 50
     },
     {
      "id": "kjxil8ywd",
      "type": "image",
      "x": 972,
      "y": 201,
      "w": 95,
      "h": 299,
      "image": "img/c-gorro.jpg",
      "shape": "square",
      "fx": 0,
      "fy": 49
     }
    ]
   }
  }
 }
};
const getUserProfileFromDB = async () => structuredClone(DEMO_PROFILES.marc);
const getAllAlbumsFromDB = async () => DEMO_ALBUMS;
const getAllItemsFromDB = async store => (store === 'movies' ? DEMO_MOVIES : []);

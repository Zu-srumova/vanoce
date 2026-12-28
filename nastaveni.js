/* Veřejná část nastavení. Texty, fotky a zvuk jsou zamčené v souboru zamcene-fotky.js. */
window.NASTAVENI = {
  /* Kolik dárků leží pod stromečkem (počet fotek + jeden s poukazem). */
  pocetDarku: 8,
  /* Obrázky dárků v pořadí: zadní řada zleva, pak přední řada zleva.
     „obrys“ říká, kde je dárek na dotyk – průhledné rohy tak nezakrývají dárek za ním. */
  obrazkyDarku: [
    { src: 'img/darek-4.webp',
      obrys: 'polygon(0% 25.2%, 17.4% 3.7%, 23.8% 0%, 83.8% 0%, 100% 27.3%, 97.8% 82.3%, 96.2% 86.0%, 78.2% 93.1%, 47.4% 100%, 19.0% 92.0%, 0.6% 83.7%, 0% 40.9%)' },
    { src: 'img/darek-2.webp',
      obrys: 'polygon(0% 31.7%, 11.6% 6.9%, 18.6% 1.7%, 79.0% 0%, 85.2% 0.2%, 100% 31.4%, 98.8% 85.8%, 83.8% 92.0%, 54.4% 100%, 47.0% 100%, 12.2% 91.1%, 1.8% 86.7%)' },
    { src: 'img/darek-8.webp',
      obrys: 'polygon(0% 25.8%, 13.4% 3.0%, 20.8% 0%, 74.2% 0%, 79.8% 0.1%, 100% 26.8%, 100% 41.9%, 98.6% 80.7%, 72.6% 92.4%, 48.2% 100%, 2.2% 80.1%, 0% 38.1%)' },
    { src: 'img/darek-5.webp',
      obrys: 'polygon(0% 25.5%, 17.6% 3.5%, 23.6% 0%, 83.8% 0%, 100% 27.5%, 100% 40.5%, 97.6% 84.7%, 78.0% 93.0%, 47.4% 100%, 2.0% 84.9%, 0.4% 83.1%, 0% 41.3%)' },
    { src: 'img/darek-9.webp',
      obrys: 'polygon(0% 32.1%, 14.2% 10.7%, 25.8% 2.0%, 72.8% 0%, 89.0% 9.6%, 100% 75.0%, 100% 98.4%, 91.4% 100%, 50.2% 100%, 5.2% 86.8%, 2.4% 83.3%, 0% 45.8%)' },
    { src: 'img/darek-7.webp',
      obrys: 'polygon(0% 32.4%, 14.8% 6.2%, 25.6% 0%, 79.8% 3.0%, 83.2% 4.3%, 100% 27.5%, 100% 39.3%, 98.8% 81.6%, 82.2% 92.5%, 62.8% 100%, 29.4% 94.1%, 1.8% 85.5%)' },
    { src: 'img/darek-1.webp',
      obrys: 'polygon(0% 31.0%, 23.2% 0.9%, 25.8% 0%, 73.6% 0%, 77.4% 0%, 100% 31.6%, 96.6% 82.7%, 77.8% 92.1%, 46.6% 100%, 19.4% 91.6%, 2.0% 82.1%, 0% 43.1%)' },
    { src: 'img/darek-6.webp',
      obrys: 'polygon(0% 28.0%, 7.2% 7.5%, 18.4% 0%, 83.0% 0%, 93.6% 9.2%, 100% 28.9%, 100% 43.9%, 96.4% 94.7%, 91.6% 100%, 7.8% 100%, 4.4% 96.5%, 0% 43.2%)' }
  ],
  /* Hlasitost zvuku na pozadí, 0 až 1. */
  hlasitost: 0.7
};

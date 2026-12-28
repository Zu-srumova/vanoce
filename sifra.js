/* Zamykání a odemykání souborů heslem.
   AES-256-GCM, klíč se z hesla odvozuje přes PBKDF2 (SHA-256).
   Používá to stránka (odemknutí) i nástroj zamknout-darek.html (zamknutí). */
(function (global) {
  'use strict';

  var ITERACE = 600000;
  var subtle = global.crypto && global.crypto.subtle;

  /* Heslo se před použitím zjednoduší: malá písmena, bez háčků a čárek,
     bez mezer. Babička tak může napsat "Zlatá Rybka" i "zlatarybka". */
  function normalizuj(heslo) {
    return String(heslo || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/\s+/g, '');
  }

  function naBase64(bajty) {
    var text = '';
    var krok = 0x8000;
    for (var i = 0; i < bajty.length; i += krok) {
      text += String.fromCharCode.apply(null, bajty.subarray(i, i + krok));
    }
    return btoa(text);
  }

  function zBase64(b64) {
    var text = atob(b64);
    var bajty = new Uint8Array(text.length);
    for (var i = 0; i < text.length; i++) bajty[i] = text.charCodeAt(i);
    return bajty;
  }

  function odvodKlic(heslo, sul, iterace) {
    var enc = new TextEncoder();
    return subtle
      .importKey('raw', enc.encode(normalizuj(heslo)), 'PBKDF2', false, ['deriveKey'])
      .then(function (zaklad) {
        return subtle.deriveKey(
          { name: 'PBKDF2', salt: sul, iterations: iterace, hash: 'SHA-256' },
          zaklad,
          { name: 'AES-GCM', length: 256 },
          false,
          ['encrypt', 'decrypt']
        );
      });
  }

  /* soubory: [{ nazev, typ, bajty: Uint8Array }]  ->  objekt pro tajne.js */
  function zamkni(soubory, heslo) {
    var sul = global.crypto.getRandomValues(new Uint8Array(16));
    return odvodKlic(heslo, sul, ITERACE).then(function (klic) {
      return Promise.all(
        soubory.map(function (s) {
          var hlavicka = new TextEncoder().encode(JSON.stringify({ nazev: s.nazev, typ: s.typ }));
          var balik = new Uint8Array(4 + hlavicka.length + s.bajty.length);
          new DataView(balik.buffer).setUint32(0, hlavicka.length);
          balik.set(hlavicka, 4);
          balik.set(s.bajty, 4 + hlavicka.length);
          var iv = global.crypto.getRandomValues(new Uint8Array(12));
          return subtle.encrypt({ name: 'AES-GCM', iv: iv }, klic, balik).then(function (sifra) {
            return { iv: naBase64(iv), data: naBase64(new Uint8Array(sifra)) };
          });
        })
      ).then(function (zamcene) {
        return { v: 1, iterace: ITERACE, sul: naBase64(sul), soubory: zamcene };
      });
    });
  }

  /* Vrátí [{ nazev, typ, bajty }]. Při špatném hesle promise selže. */
  function odemkni(tajne, heslo) {
    return odvodKlic(heslo, zBase64(tajne.sul), tajne.iterace).then(function (klic) {
      return Promise.all(
        tajne.soubory.map(function (s) {
          return subtle
            .decrypt({ name: 'AES-GCM', iv: zBase64(s.iv) }, klic, zBase64(s.data))
            .then(function (buf) {
              var balik = new Uint8Array(buf);
              var delka = new DataView(buf).getUint32(0);
              var hlavicka = JSON.parse(new TextDecoder().decode(balik.subarray(4, 4 + delka)));
              return { nazev: hlavicka.nazev, typ: hlavicka.typ, bajty: balik.subarray(4 + delka) };
            });
        })
      );
    });
  }

  global.Sifra = {
    podporovano: !!subtle,
    normalizuj: normalizuj,
    zamkni: zamkni,
    odemkni: odemkni
  };
})(typeof window !== 'undefined' ? window : globalThis);

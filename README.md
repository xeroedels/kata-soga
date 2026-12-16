# Kata Soga

Game tebak kata bahasa Indonesia bergaya Wordle, dengan tampilan bertema **Batik Soga** (cokelat hangat, krem, dan mustard). Dibuat dengan HTML, CSS, dan JavaScript biasa, tanpa framework dan tanpa library.

**Main sekarang:** [https://xeroedels.github.io/kata-soga/](https://xeroedels.github.io/kata-soga/)

## Cara bermain

Tebak kata 5 huruf dalam 6 kesempatan. Tiap tebakan harus berupa kata yang ada di daftar.

- 🟩 **Hijau**: huruf ada di kata dan posisinya tepat
- 🟨 **Mustard**: huruf ada di kata, tapi posisinya salah
- 🟫 **Cokelat**: huruf tidak ada di kata

Setelah menang atau kalah, tekan **Mulai Ulang** untuk main lagi. Modenya tanpa batas, jadi kamu bisa main sebanyak yang kamu mau.

## Fitur

- Tanpa batas, dengan kata acak dari 920 kata sehari-hari
- Kata yang sudah keluar tidak diulang sampai semua kata habis dimainkan
- 9.028 kata 5 huruf yang dianggap valid sebagai tebakan
- Progres tersimpan otomatis, jadi aman kalau halaman ter-refresh di tengah ronde
- Tombol **Bagikan hasil** yang menyalin kotak emoji untuk ditempel ke grup chat
- Popup cara bermain untuk pemain baru
- Animasi flip, getar saat kata tidak valid, dan lompat saat menang
- Bisa dimainkan lewat keyboard laptop maupun keyboard di layar HP

## Menjalankan di komputer sendiri

Tidak perlu instalasi apa pun.

1. Unduh atau *clone* repositori ini.
2. Buka `index.html` di browser.

Kalau memakai VS Code, ekstensi **Live Server** juga bisa dipakai.

## Struktur proyek

```
kata-soga/
├── index.html    # kerangka halaman dan popup cara bermain
├── style.css     # tampilan dan animasi, semua warna ada di :root
├── game.js       # logika permainan
├── words.js      # daftar kata valid untuk tebakan (WORDS)
└── answers.js    # daftar kata jawaban (ANSWERS)
```

Urutan pemuatan script di `index.html` penting: `words.js` dan `answers.js` harus dimuat sebelum `game.js`.

## Mengubah tampilan

Semua warna ada di blok `:root` paling atas `style.css`. Mengganti delapan variabel di sana sudah cukup untuk mengubah seluruh tema.

## Daftar kata

- **Kata tebakan yang valid** disaring dari [geovedi/indonesian-wordlist](https://github.com/geovedi/indonesian-wordlist), yaitu hanya kata 5 huruf a-z. README repositori tersebut menyebut daftarnya sebagai public domain. Daftar itu berasal dari beberapa sumber lama dan isinya belum dikurasi, jadi masih ada kata yang kurang lazim.
- **Kata jawaban** dipilih dari daftar tersebut berdasarkan seberapa sering kata itu dipakai dalam teks bahasa Indonesia, lalu nama orang, nama tempat, singkatan, bentuk tidak baku, dan kata kasar dibuang.

Kalau menemukan kata jawaban yang kurang pas, hapus barisnya dari `answers.js`.

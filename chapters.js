const CHAPTERS = [
  {
    id: "tajuk1",
    title: "Tajuk 1: Nombor dan Operasi",
    guided: [
      {
        question: "Langkah 1: Nyatakan 604 819 dalam perkataan.",
        formula: "Asingkan 3 digit dari kanan → Kumpulan Ribu (604) | Kumpulan Sa (819)",
        steps: [
          "Baca 3 digit di hadapan sebagai 'Enam ratus empat ribu'.",
          "Baca 3 digit di belakang sebagai 'lapan ratus sembilan belas'.",
          "Gabungkan kedua-dua bahagian tersebut."
        ],
        options: [
          "Enam ratus empat ribu lapan ratus sembilan belas",
          "Enam puluh empat ribu lapan ratus sembilan belas",
          "Enam ratus empat puluh ribu lapan ratus sembilan",
          "Enam ratus empat ribu lapan ratus sembilan puluh"
        ],
        answer: 0,
        explanation: "604 819 dibaca sebagai Enam ratus empat ribu lapan ratus sembilan belas."
      },
      {
        question: "Langkah 2: Apakah nilai tempat bagi digit 8 dalam nombor 384 512?",
        formula: "3 (Ratus ribu) | 8 (Puluh ribu) | 4 (Ribu) | 5 (Ratus) | 1 (Puluh) | 2 (Sa)",
        steps: [
          "Susun digit dari kanan ke kiri: Sa, Puluh, Ratus, Ribu, Puluh ribu, Ratus ribu.",
          "Digit 8 berada pada kedudukan kelima dari kanan.",
          "Kedudukan kelima ialah nilai tempat Puluh ribu."
        ],
        options: ["Ribu", "Puluh ribu", "Ratus ribu", "Ratus"],
        answer: 1,
        explanation: "Digit 8 berada pada nilai tempat Puluh ribu (nilai digit 80,000)."
      },
      {
        question: "Langkah 3: Cerakinkan 509 418 mengikut nilai digit.",
        formula: "Cerakin Nilai Digit = Tambah semua nilai nombor (abaikan digit 0)",
        steps: [
          "5 ratus ribu = 500,000",
          "0 puluh ribu = 0 (boleh diabaikan)",
          "9 ribu = 9,000, 4 ratus = 400, 1 puluh = 10, 8 sa = 8."
        ],
        options: [
          "500,000 + 90,000 + 400 + 10 + 8",
          "500,000 + 9,000 + 400 + 10 + 8",
          "50,000 + 9,000 + 400 + 18",
          "500,000 + 9,000 + 410 + 8"
        ],
        answer: 1,
        explanation: "509 418 = 500,000 + 9,000 + 400 + 10 + 8."
      },
      {
        question: "Langkah 4: Manakah antara nombor berikut ialah nombor perdana?",
        formula: "Nombor Perdana = Nombor > 1 yang hanya boleh dibahagi tepat dengan 1 dan dirinya sendiri",
        steps: [
          "21 boleh dibahagi dengan 3 dan 7 (bukan perdana).",
          "27 boleh dibahagi dengan 3 dan 9 (bukan perdana).",
          "29 hanya boleh dibahagi tepat dengan 1 dan 29."
        ],
        options: ["21", "27", "29", "33"],
        answer: 2,
        explanation: "29 ialah nombor perdana kerana tiada nombor lain selain 1 dan 29 dapat membahaginya tanpa baki."
      },
      {
        question: "Langkah 5: Lengkapkan pola nombor: 120 400, 120 800, 121 200, _______",
        formula: "Cari beza antara dua nombor bersebelahan: 120 800 − 120 400 = +400",
        steps: [
          "Perhatikan nombor semakin bertambah (tertib menaik).",
          "Setiap langkah bertambah sebanyak 400.",
          "121 200 + 400 = 121 600."
        ],
        options: ["121 400", "121 500", "121 600", "122 000"],
        answer: 2,
        explanation: "Pola menaik empat ratus-empat ratus (+400): 121 200 + 400 = 121 600."
      },
      {
        question: "Langkah 6: Bundarkan 674 820 kepada puluh ribu terdekat.",
        formula: "Digit kanan: 0–4 (Miskin: kekal) | 5–9 (Kaya: +1)",
        steps: [
          "Kenal pasti digit puluh ribu iaitu 7.",
          "Lihat digit di sebelah kanannya (ribu) iaitu 4.",
          "4 ialah digit miskin, jadi 7 kekal dan semua digit di kanan menjadi 0 → 670,000."
        ],
        options: ["670,000", "680,000", "675,000", "700,000"],
        answer: 0,
        explanation: "Digit ribu ialah 4 (< 5), maka 674 820 dibundarkan menjadi 670,000."
      },
      {
        question: "Langkah 7: Hitung 500 000 − 148 625.",
        formula: "Susun nilai tempat dari kanan ke kiri dan kumpul semula",
        steps: [
          "Susun 500 000 di atas dan 148 625 di bawah mengikut lajur.",
          "Pinjam dari ratus ribu sehingga ke rumah sa.",
          "Jawapan akhir ialah 351 375."
        ],
        options: ["351 375", "352 375", "361 375", "451 375"],
        answer: 0,
        explanation: "500 000 − 148 625 = 351 375."
      },
      {
        question: "Langkah 8: Hitung 620,000 ÷ 100.",
        formula: "Bahagi 100 = Potong dua sifar (0) di belakang nombor",
        steps: [
          "Nombor 100 mempunyai dua sifar.",
          "Potong dua sifar di hujung 620,000.",
          "Baki nombor ialah 6,200."
        ],
        options: ["620", "6,200", "62,000", "62"],
        answer: 1,
        explanation: "620,000 ÷ 100 = 6,200."
      },
      {
        question: "Langkah 9: Hitung 25,000 + 1,200 × 4.",
        formula: "Hukum KuDaBaTaTo / BODMAS: Selesaikan Darab (×) sebelum Tambah (+)",
        steps: [
          "Selesaikan operasi darab dahulu: 1,200 × 4 = 4,800.",
          "Kemudian tambahkan dengan 25,000.",
          "25,000 + 4,800 = 29,800."
        ],
        options: ["104,800", "29,800", "26,200", "30,800"],
        answer: 1,
        explanation: "Darab didahulukan: 25,000 + 4,800 = 29,800."
      },
      {
        question: "Langkah 10: Cari nilai anu k bagi k − 150 = 400.",
        formula: "Gunakan operasi songsang (terbalik): Tolak (−) pindah menjadi Tambah (+)",
        steps: [
          "Untuk mencari nombor asal sebelum ditolak, tambahkan 400 dengan 150.",
          "k = 400 + 150",
          "k = 550."
        ],
        options: ["250", "450", "550", "650"],
        answer: 2,
        explanation: "k = 400 + 150 = 550."
      }
    ],
    quiz: [
      { question: "1. Tulis 'Sembilan ratus dua puluh ribu tujuh puluh tiga' dalam angka.", options: ["920 703", "920 073", "902 073", "920 730"], answer: 1, explanation: "920 ribu dan 073 sa = 920 073." },
      { question: "2. Nyatakan nilai digit bagi digit 5 dalam nombor 519 040.", options: ["5,000", "50,000", "500,000", "500"], answer: 2, explanation: "Digit 5 di tempat ratus ribu = 500,000." },
      { question: "3. Cerakinkan 740 826 mengikut nilai digit.", options: ["700,000 + 4,000 + 800 + 20 + 6", "700,000 + 40,000 + 800 + 20 + 6", "70,000 + 40,000 + 800 + 26", "700,000 + 40,000 + 8,000 + 20 + 6"], answer: 1, explanation: "740 826 = 700,000 + 40,000 + 800 + 20 + 6." },
      { question: "4. Manakah antara berikut merupakan nombor perdana?", options: ["15", "21", "37", "39"], answer: 2, explanation: "37 hanya boleh dibahagi tepat dengan 1 dan 37." },
      { question: "5. Senaraikan semua nombor perdana di antara 40 hingga 50.", options: ["41, 43, 47", "41, 45, 47", "43, 47, 49", "41, 43, 49"], answer: 0, explanation: "45 bahagi 5 dan 49 bahagi 7, jadi hanya 41, 43, 47." },
      { question: "6. Lengkapkan pola nombor: 345 100, 345 400, ________, 346 000", options: ["345 500", "345 600", "345 700", "345 800"], answer: 2, explanation: "Pola menaik +300: 345 400 + 300 = 345 700." },
      { question: "7. Bundarkan 846 590 kepada puluh ribu terdekat.", options: ["840,000", "850,000", "847,000", "800,000"], answer: 1, explanation: "Digit ribu ialah 6 (≥ 5), bundar naik ke 850,000." },
      { question: "8. Bundarkan 495 210 kepada ratus ribu terdekat.", options: ["400,000", "490,000", "500,000", "495,000"], answer: 2, explanation: "Digit puluh ribu ialah 9 (≥ 5), bundar naik ke 500,000." },
      { question: "9. Hitung: 428 650 + 194 785 =", options: ["613 435", "623 435", "623 335", "523 435"], answer: 1, explanation: "428 650 + 194 785 = 623 435." },
      { question: "10. Hitung: 800 000 − 364 812 =", options: ["435 188", "445 188", "436 188", "535 188"], answer: 0, explanation: "800 000 − 364 812 = 435 188." },
      { question: "11. Hitung: 24 680 × 15 =", options: ["360,200", "370,200", "370,000", "369,200"], answer: 1, explanation: "24 680 × 15 = 370,200." },
      { question: "12. Hitung: 648 960 ÷ 12 =", options: ["54,080", "54,800", "5,408", "54,008"], answer: 0, explanation: "648 960 ÷ 12 = 54,080." },
      { question: "13. Hitung: 180 000 − 24 500 × 6 =", options: ["933,000", "33,000", "43,000", "155,500"], answer: 1, explanation: "24 500 × 6 = 147,000; 180,000 − 147,000 = 33,000." },
      { question: "14. Cari nilai m: m + 45,200 = 120,000", options: ["74,800", "75,800", "84,800", "165,200"], answer: 0, explanation: "m = 120,000 − 45,200 = 74,800." },
      { question: "15. Cari nilai y: y ÷ 16 = 4,250", options: ["64,000", "68,000", "72,000", "265"], answer: 1, explanation: "y = 4,250 × 16 = 68,000." },
      { question: "16. Hitung: (45,600 + 18,400) ÷ 8 =", options: ["7,000", "8,000", "8,500", "47,900"], answer: 1, explanation: "Kurungan dahulu: 64,000 ÷ 8 = 8,000." },
      { question: "17. Apakah hasil tambah nombor perdana terkecil dan nombor perdana terbesar di bawah 20?", options: ["20", "21", "22", "19"], answer: 1, explanation: "Terkecil = 2; terbesar bawah 20 = 19. 2 + 19 = 21." },
      { question: "18. Antara nombor berikut, yang manakah menjadi 400,000 apabila dibundarkan kepada ratus ribu terdekat?", options: ["349,999", "352,100", "450,000", "461,200"], answer: 1, explanation: "352,100 mempunyai digit puluh ribu 5, dibundar naik ke 400,000." },
      { question: "19. Kilang A menghasilkan 245,800 kotak jus pada Januari dan meningkat 38,500 kotak pada Februari. Hitung jumlah kotak jus kedua-dua bulan itu.", options: ["284,300", "520,100", "530,100", "491,600"], answer: 2, explanation: "Februari = 284,300; Jumlah = 245,800 + 284,300 = 530,100." },
      { question: "20. Sebanyak 650,000 risalah dicetak; 410,000 diagih ke KL dan bakinya diagih sama banyak ke 15 buah sekolah. Berapa risalah diterima setiap sekolah?", options: ["15,000", "16,000", "18,000", "24,000"], answer: 1, explanation: "Baki = 240,000; Setiap sekolah = 240,000 ÷ 15 = 16,000." }
    ]
  },
  {
    id: "tajuk2",
    title: "Tajuk 2: Pecahan, Perpuluhan dan Peratus",
    guided: [
      {
        question: "Langkah 1: Hitung 3/4 × 20.",
        formula: "Darab pengangka dengan nombor bulat, kemudian bahagi dengan penyebut",
        steps: [
          "Potong silang 20 dengan penyebut 4: 20 ÷ 4 = 5.",
          "Darabkan pengangka 3 dengan 5: 3 × 5 = 15.",
          "Jawapannya ialah 15."
        ],
        options: ["12", "15", "16", "60"],
        answer: 1,
        explanation: "3/4 × 20 = 3 × 5 = 15."
      },
      {
        question: "Langkah 2: Hitung 2 1/5 × 15.",
        formula: "Tukar nombor bercampur kepada pecahan tak wajar dahulu: (5 × 2 + 1) / 5 = 11/5",
        steps: [
          "Tukarkan 2 1/5 menjadi pecahan tak wajar iaitu 11/5.",
          "Potong silang 15 dengan penyebut 5: 15 ÷ 5 = 3.",
          "Darabkan 11 × 3 = 33."
        ],
        options: ["30", "31", "33", "35"],
        answer: 2,
        explanation: "2 1/5 × 15 = 11/5 × 15 = 11 × 3 = 33."
      },
      {
        question: "Langkah 3: Hitung 2/3 × 4/5.",
        formula: "Pengangka × Pengangka dan Penyebut × Penyebut",
        steps: [
          "Darab pengangka: 2 × 4 = 8.",
          "Darab penyebut: 3 × 5 = 15.",
          "Gabungkan menjadi 8/15."
        ],
        options: ["6/8", "8/15", "10/12", "8/8"],
        answer: 1,
        explanation: "2/3 × 4/5 = (2 × 4)/(3 × 5) = 8/15."
      },
      {
        question: "Langkah 4: Hitung 1 1/2 × 3/4.",
        formula: "Tukar 1 1/2 menjadi 3/2 sebelum mendarab",
        steps: [
          "Tukar 1 1/2 = 3/2.",
          "Darabkan 3/2 × 3/4 = 9/8.",
          "Tukarkan pecahan tak wajar 9/8 kepada nombor bercampur: 1 1/8."
        ],
        options: ["1 1/4", "1 1/8", "1 3/8", "9/6"],
        answer: 1,
        explanation: "3/2 × 3/4 = 9/8 = 1 1/8."
      },
      {
        question: "Langkah 5: Bundarkan 4.687 kepada dua tempat perpuluhan.",
        formula: "Lihat digit ke-3 selepas titik perpuluhan: 0–4 (kekal) | 5–9 (+1)",
        steps: [
          "Digit ke-2 selepas titik ialah 8 (perseratus).",
          "Digit ke-3 ialah 7 (≥ 5, kategori kaya).",
          "Tambah 1 pada 8 menjadi 9 → Jawapan: 4.69."
        ],
        options: ["4.68", "4.69", "4.70", "4.60"],
        answer: 1,
        explanation: "Digit perseribu ialah 7 (≥ 5), maka 4.687 dibundarkan menjadi 4.69."
      },
      {
        question: "Langkah 6: Hitung 14.5 − 6.28.",
        formula: "Luruskan titik perpuluhan dalam satu lajur tegak dan tambah 0 di belakang",
        steps: [
          "Tulis 14.5 sebagai 14.50 supaya sama dua tempat perpuluhan.",
          "Tolak dari kanan ke kiri: 14.50 − 6.28.",
          "Jawapannya ialah 8.22."
        ],
        options: ["8.22", "8.32", "8.28", "7.22"],
        answer: 0,
        explanation: "14.50 − 6.28 = 8.22."
      },
      {
        question: "Langkah 7: Hitung 3.485 × 100.",
        formula: "Darab 100 = Gerakkan titik perpuluhan 2 langkah ke KANAN",
        steps: [
          "Nombor 100 mempunyai 2 sifar.",
          "Gerakkan titik perpuluhan pada 3.485 sebanyak 2 tempat ke kanan.",
          "Jawapannya ialah 348.5."
        ],
        options: ["34.85", "348.5", "3,485", "0.3485"],
        answer: 1,
        explanation: "3.485 × 100 = 348.5."
      },
      {
        question: "Langkah 8: Hitung 45.6 ÷ 100.",
        formula: "Bahagi 100 = Gerakkan titik perpuluhan 2 langkah ke KIRI",
        steps: [
          "Nombor 100 mempunyai 2 sifar.",
          "Gerakkan titik perpuluhan pada 45.6 sebanyak 2 tempat ke kiri.",
          "Letak 0 di hadapan titik → Jawapan: 0.456."
        ],
        options: ["4.56", "0.456", "0.0456", "4,560"],
        answer: 1,
        explanation: "45.6 ÷ 100 = 0.456."
      },
      {
        question: "Langkah 9: Tukarkan 1 3/5 kepada peratus.",
        formula: "Tukar kepada pecahan tak wajar, kemudian darab dengan 100%",
        steps: [
          "Tukarkan 1 3/5 menjadi pecahan tak wajar: 8/5.",
          "Darabkan dengan 100%: 8/5 × 100%.",
          "100 ÷ 5 = 20, kemudian 8 × 20% = 160%."
        ],
        options: ["135%", "150%", "160%", "175%"],
        answer: 2,
        explanation: "1 3/5 = 8/5 × 100% = 160%."
      },
      {
        question: "Langkah 10: Hitung 35% daripada 200.",
        formula: "Tukar peratus kepada pecahan per 100 dan 'daripada' kepada darab (×)",
        steps: [
          "Tulis 35% sebagai 35/100.",
          "Darabkan dengan 200: 35/100 × 200.",
          "Potong dua sifar: 35 × 2 = 70."
        ],
        options: ["35", "65", "70", "75"],
        answer: 2,
        explanation: "35/100 × 200 = 35 × 2 = 70."
      }
      ],
          quiz: [
      { question: "1. Hitung: 5/8 × 32 =", options: ["15", "20", "24", "25"], answer: 1, explanation: "5 × (32 ÷ 8) = 5 × 4 = 20." },
      { question: "2. Hitung: 3 1/4 × 12 =", options: ["36", "37", "39", "42"], answer: 2, explanation: "13/4 × 12 = 13 × 3 = 39." },
      { question: "3. Hitung: 3/7 × 2/5 =", options: ["5/12", "6/35", "5/35", "6/12"], answer: 1, explanation: "(3 × 2)/(7 × 5) = 6/35." },
      { question: "4. Hitung 4/9 × 3/8 dalam bentuk termudah.", options: ["12/72", "1/6", "1/4", "2/9"], answer: 1, explanation: "12/72 dibahagi 12 = 1/6." },
      { question: "5. Hitung: 2 1/3 × 3/4 =", options: ["1 1/4", "1 1/2", "1 3/4", "2 1/4"], answer: 2, explanation: "7/3 × 3/4 = 7/4 = 1 3/4." },
      { question: "6. Bundarkan 18.496 kepada dua tempat perpuluhan.", options: ["18.49", "18.50", "18.40", "19.00"], answer: 1, explanation: "Digit ke-3 ialah 6 (≥ 5), 49 naik menjadi 50 → 18.50." },
      { question: "7. Bundarkan 7.0439 kepada tiga tempat perpuluhan.", options: ["7.043", "7.044", "7.040", "7.050"], answer: 1, explanation: "Digit ke-4 ialah 9 (≥ 5), 3 naik menjadi 4 → 7.044." },
      { question: "8. Hitung: 24.6 + 8.75 − 11.482 =", options: ["21.868", "21.968", "22.868", "20.868"], answer: 0, explanation: "33.35 − 11.482 = 21.868." },
      { question: "9. Hitung: 6.48 × 7 =", options: ["44.36", "45.36", "45.26", "42.36"], answer: 1, explanation: "6.48 × 7 = 45.36." },
      { question: "10. Hitung: 0.945 × 1,000 =", options: ["9.45", "94.5", "945", "9,450"], answer: 2, explanation: "Gerak titik 3 tempat ke kanan = 945." },
      { question: "11. Hitung: 58.4 ÷ 8 =", options: ["7.2", "7.3", "7.4", "6.3"], answer: 1, explanation: "58.4 ÷ 8 = 7.3." },
      { question: "12. Hitung: 312.5 ÷ 100 =", options: ["31.25", "3.125", "0.3125", "3,125"], answer: 1, explanation: "Gerak titik 2 tempat ke kiri = 3.125." },
      { question: "13. Tukarkan 2 3/4 kepada peratus.", options: ["234%", "250%", "275%", "280%"], answer: 2, explanation: "11/4 × 100% = 11 × 25% = 275%." },
      { question: "14. Tukarkan 145% kepada nombor bercampur dalam bentuk termudah.", options: ["1 45/100", "1 9/20", "1 4/5", "1 1/2"], answer: 1, explanation: "145/100 = 1 45/100 = 1 9/20." },
      { question: "15. Hitung 65% daripada 420.", options: ["263", "273", "283", "253"], answer: 1, explanation: "65/100 × 420 = 273." },
      { question: "16. Puan Siti membeli 4 1/2 kg tepung dan menggunakan 2/3 daripadanya untuk membuat kek. Berapa kg tepung digunakan?", options: ["2 kg", "2 1/2 kg", "3 kg", "3 1/2 kg"], answer: 2, explanation: "2/3 × 9/2 = 3 kg." },
      { question: "17. Panjang seutas reben ialah 18.6 m dan dipotong kepada 12 bahagian sama panjang. Berapa m setiap bahagian?", options: ["1.45 m", "1.55 m", "1.65 m", "1.50 m"], answer: 1, explanation: "18.6 ÷ 12 = 1.55 m." },
      { question: "18. Terdapat 350 orang murid di dewan. 40% ialah lelaki. Hitung bilangan murid perempuan.", options: ["140", "200", "210", "240"], answer: 2, explanation: "Perempuan = 60% × 350 = 210 orang." },
      { question: "19. Harga asal beg ialah RM 120. Selepas diskaun 15%, berapakah harga baharu beg itu?", options: ["RM 18", "RM 102", "RM 105", "RM 108"], answer: 1, explanation: "Diskaun = RM 18; Harga baharu = RM 120 − RM 18 = RM 102." },
      { question: "20. Tangki ada 85.5 L air. Sebanyak 28.75 L dan 19.4 L digunakan, kemudian 30.8 L diisi semula. Berapa L air sekarang?", options: ["67.15 L", "68.15 L", "69.15 L", "37.35 L"], answer: 1, explanation: "85.5 − 28.75 − 19.4 + 30.8 = 68.15 L." }
    ]
  },
  {
    id: "tajuk3",
    title: "Tajuk 3: Wang",
    guided: [
      {
        question: "Langkah 1: Hitung RM 245,800.50 + RM 138,450.75.",
        formula: "Luruskan titik perpuluhan sen (2 tempat perpuluhan) dan tulis simbol RM",
        steps: [
          "Susun kedua-dua nilai wang secara menegak mengikut titik perpuluhan.",
          "Tambah bahagian sen dahulu: 50 sen + 75 sen = 125 sen (RM 1.25).",
          "Tambah bahagian ringgit: RM 245,800 + RM 138,450 + RM 1.25 = RM 384,251.25."
        ],
        options: ["RM 384,251.25", "RM 383,251.25", "RM 384,151.25", "RM 374,251.25"],
        answer: 0,
        explanation: "RM 245,800.50 + RM 138,450.75 = RM 384,251.25."
      },
      {
        question: "Langkah 2: Hitung RM 48,650.40 ÷ 12.",
        formula: "Bahagi nilai wang seperti nombor perpuluhan dan kekalkan kedudukan titik sen",
        steps: [
          "Bahagi 48 dengan 12 = 4.",
          "Bahagi 650 dengan 12 = 54 baki 2 (200 sen + 40 sen = 240 sen).",
          "240 sen ÷ 12 = 20 sen → Jawapan: RM 4,054.20."
        ],
        options: ["RM 4,054.20", "RM 4,540.20", "RM 4,050.20", "RM 405.42"],
        answer: 0,
        explanation: "RM 48,650.40 ÷ 12 = RM 4,054.20."
      },
      {
        question: "Langkah 3: Hitung RM 50,000 − RM 3,250 × 8.",
        formula: "Hukum KuDaBaTaTo / BODMAS: Selesaikan Darab (×) sebelum Tolak (−)",
        steps: [
          "Selesaikan operasi darab dahulu: RM 3,250 × 8 = RM 26,000.",
          "Kemudian tolakkan daripada RM 50,000.",
          "RM 50,000 − RM 26,000 = RM 24,000."
        ],
        options: ["RM 374,000", "RM 24,000", "RM 26,000", "RM 46,750"],
        answer: 1,
        explanation: "Darab didahulukan: RM 50,000 − RM 26,000 = RM 24,000."
      },
      {
        question: "Langkah 4: Apakah perbezaan utama antara Simpanan dengan Pelaburan?",
        formula: "Simpanan = Risiko rendah & pulangan tetap | Pelaburan = Berisiko & pulangan berpotensi tinggi",
        steps: [
          "Simpanan bank dijamin selamat tetapi kadar faedahnya rendah.",
          "Pelaburan (saham/amanah saham) boleh memberi dividen tinggi tetapi nilainya boleh naik atau turun.",
          "Pilih pernyataan yang tepat menerangkan ciri kedua-duanya."
        ],
        options: [
          "Simpanan tiada risiko dengan pulangan rendah; pelaburan berisiko tetapi pulangan berpotensi lebih tinggi",
          "Simpanan memberi pulangan lebih tinggi berbanding pelaburan",
          "Pelaburan dijamin tidak akan mengalami sebarang kerugian",
          "Simpanan dan pelaburan mempunyai tahap risiko yang sama"
        ],
        answer: 0,
        explanation: "Simpanan lebih selamat dengan pulangan rendah, manakala pelaburan mempunyai risiko untuk pulangan lebih tinggi."
      },
      {
        question: "Langkah 5: Encik Hafiz menyimpan RM 10,000 dengan faedah mudah 3% setahun selama 2 tahun. Hitung jumlah faedah mudahnya.",
        formula: "Faedah Mudah = Simpanan Asal × Kadar Faedah (%) × Tempoh (Tahun)",
        steps: [
          "Faedah setahun = RM 10,000 × 3/100 = RM 300.",
          "Untuk 2 tahun = RM 300 × 2 = RM 600.",
          "Jumlah faedah mudah ialah RM 600."
        ],
        options: ["RM 300", "RM 600", "RM 609", "RM 10,600"],
        answer: 1,
        explanation: "Faedah mudah = RM 10,000 × 3% × 2 tahun = RM 600."
      },
      {
        question: "Langkah 6: Simpanan RM 10,000 diberi faedah kompaun 3% setahun. Berapakah baki simpanan pada akhir Tahun ke-2?",
        formula: "Faedah Kompaun = Faedah dikira atas (Simpanan Asal + Faedah Terkumpul)",
        steps: [
          "Tahun 1: RM 10,000 × 3% = RM 300 → Baki Tahun 1 = RM 10,300.",
          "Tahun 2: RM 10,300 × 3% = RM 309.",
          "Baki akhir Tahun 2 = RM 10,300 + RM 309 = RM 10,609."
        ],
        options: ["RM 10,600", "RM 10,609", "RM 10,309", "RM 10,900"],
        answer: 1,
        explanation: "Tahun 1 = RM 10,300; Faedah Tahun 2 (3% × RM 10,300) = RM 309; Baki = RM 10,609."
      },
      {
        question: "Langkah 7: Apakah maksud 'Kredit' dalam pengurusan kewangan?",
        formula: "Kredit = Beli dahulu, bayar kemudian | Hutang = Wang dipinjam yang wajib dibayar balik",
        steps: [
          "Kemudahan kad kredit atau pinjaman membolehkan pembelian dibuat sekarang.",
          "Pembeli akan membayar secara ansuran atau pada tarikh bil ditetapkan.",
          "Oleh itu, kredit bermaksud kemudahan menangguhkan bayaran."
        ],
        options: [
          "Kemudahan membeli barang dahulu dan membayarnya kemudian",
          "Wang tunai percuma yang diberikan oleh pihak bank",
          "Potongan harga semasa jualan murah",
          "Harta benda yang dimiliki sepenuhnya tanpa pinjaman"
        ],
        answer: 0,
        explanation: "Kredit ialah kemudahan membeli barang atau perkhidmatan dahulu dan membayarnya kemudian."
      },
      {
        question: "Langkah 8: Harga tunai motosikal ialah RM 6,800. Secara kredit, deposit ialah RM 800 dan ansuran RM 280 selama 24 bulan. Hitung harga kredit.",
        formula: "Harga Kredit = Deposit + (Bayaran Bulanan × Bilangan Bulan)",
        steps: [
          "Jumlah ansuran 24 bulan = RM 280 × 24 = RM 6,720.",
          "Tambahkan dengan deposit RM 800.",
          "RM 800 + RM 6,720 = RM 7,520."
        ],
        options: ["RM 6,720", "RM 7,520", "RM 7,080", "RM 7,600"],
        answer: 1,
        explanation: "Harga kredit = RM 800 + (RM 280 × 24) = RM 7,520."
      },
      {
        question: "Langkah 9: Harga kos komputer riba ialah RM 3,450 dan dijual pada harga RM 4,120. Hitung keuntungannya.",
        formula: "Untung = Harga Jual − Harga Kos",
        steps: [
          "Pastikan Harga Jual lebih tinggi daripada Harga Kos.",
          "Tolakkan RM 4,120 − RM 3,450.",
          "Keuntungan ialah RM 670."
        ],
        options: ["RM 570", "RM 670", "RM 770", "RM 630"],
        answer: 1,
        explanation: "Untung = RM 4,120 − RM 3,450 = RM 670."
      },
      {
        question: "Langkah 10: Aset Encik Danial bernilai RM 113,500 manakala liabilitinya ialah RM 39,050. Hitung nilai bersih hartanya.",
        formula: "Nilai Bersih = Jumlah Aset (Harta) − Jumlah Liabiliti (Hutang)",
        steps: [
          "Aset ialah harta yang dimiliki (RM 113,500).",
          "Liabiliti ialah tanggungan hutang (RM 39,050).",
          "RM 113,500 − RM 39,050 = RM 74,450."
        ],
        options: ["RM 74,450", "RM 84,450", "RM 152,550", "RM 73,450"],
        answer: 0,
        explanation: "Nilai bersih = RM 113,500 − RM 39,050 = RM 74,450."
     }
    ],
          quiz: [
      { question: "1. Hitung: RM 384,650.45 + RM 219,875.80 =", options: ["RM 604,526.25", "RM 603,526.25", "RM 604,426.25", "RM 594,526.25"], answer: 0, explanation: "RM 384,650.45 + RM 219,875.80 = RM 604,526.25." },
      { question: "2. Hitung: RM 900,000 − RM 462,815.35 =", options: ["RM 437,184.65", "RM 438,184.65", "RM 537,184.65", "RM 437,284.65"], answer: 0, explanation: "RM 900,000.00 − RM 462,815.35 = RM 437,184.65." },
      { question: "3. Hitung: RM 34,850.60 × 18 =", options: ["RM 627,310.80", "RM 626,310.80", "RM 627,300.80", "RM 617,310.80"], answer: 0, explanation: "RM 34,850.60 × 18 = RM 627,310.80." },
      { question: "4. Hitung: RM 745,200 ÷ 24 =", options: ["RM 31,050", "RM 31,500", "RM 30,150", "RM 32,050"], answer: 0, explanation: "RM 745,200 ÷ 24 = RM 31,050." },
      { question: "5. Hitung: RM 125,000 + RM 18,450 × 15 =", options: ["RM 2,151,750", "RM 401,750", "RM 391,750", "RM 276,750"], answer: 1, explanation: "RM 18,450 × 15 = RM 276,750; + RM 125,000 = RM 401,750." },
      { question: "6. Encik Hafiz menyimpan RM 20,000 dengan faedah mudah 4% setahun. Hitung faedah selepas 1 tahun.", options: ["RM 400", "RM 800", "RM 8,000", "RM 20,800"], answer: 1, explanation: "RM 20,000 × 4/100 × 1 = RM 800." },
      { question: "7. Puan Aminah melabur RM 50,000 dengan pulangan mudah 5% setahun. Berapa jumlah wangnya selepas 3 tahun?", options: ["RM 7,500", "RM 52,500", "RM 57,500", "RM 55,000"], answer: 2, explanation: "Faedah 3 tahun = RM 7,500; Jumlah = RM 50,000 + RM 7,500 = RM 57,500." },
      { question: "8. Simpanan RM 8,000 diberi faedah kompaun 5% setahun. Hitung faedah pada tahun pertama.", options: ["RM 400", "RM 420", "RM 800", "RM 8,400"], answer: 0, explanation: "RM 8,000 × 5/100 = RM 400." },
      { question: "9. Berdasarkan Soalan 8, berapakah baki simpanan pada akhir tahun kedua?", options: ["RM 8,800", "RM 8,820", "RM 8,420", "RM 8,840"], answer: 1, explanation: "Tahun 1 = RM 8,400; Faedah Tahun 2 (5% × RM 8,400) = RM 420; Baki = RM 8,820." },
      { question: "10. Manakah antara berikut merupakan contoh liabiliti (hutang)?", options: ["Wang tunai di bank", "Rumah yang habis dibayar", "Baki pinjaman kereta", "Simpanan tetap"], answer: 2, explanation: "Baki pinjaman kereta ialah tanggungan hutang (liabiliti)." },
      { question: "11. Harga tunai sofa ialah RM 4,500. Secara kredit, deposit ialah RM 500 dan ansuran RM 200 selama 24 bulan. Hitung harga kredit.", options: ["RM 4,800", "RM 5,300", "RM 5,000", "RM 5,500"], answer: 1, explanation: "RM 500 + (RM 200 × 24) = RM 5,300." },
      { question: "12. Berdasarkan Soalan 11, berapakah beza harga antara pembelian secara kredit dengan tunai?", options: ["RM 300", "RM 500", "RM 800", "RM 1,000"], answer: 2, explanation: "RM 5,300 − RM 4,500 = RM 800." },
      { question: "13. Peniaga membeli barang pada harga kos RM 1,280 dan menjualnya pada harga RM 1,150. Nyatakan untung atau ruginya.", options: ["Untung RM 130", "Rugi RM 130", "Rugi RM 230", "Untung RM 230"], answer: 1, explanation: "Harga kos > harga jual, maka rugi RM 1,280 − RM 1,150 = RM 130." },
      { question: "14. Harga asal televisyen ialah RM 4,800. Selepas diskaun 20%, berapakah harga televisyen itu?", options: ["RM 960", "RM 3,840", "RM 3,940", "RM 4,600"], answer: 1, explanation: "Diskaun = RM 960; Harga baharu = RM 4,800 − RM 960 = RM 3,840." },
      { question: "15. Encik Razak membeli barangan bernilai RM 650 dan menerima rebat tunai RM 35. Berapa bayaran bersihnya?", options: ["RM 615", "RM 625", "RM 685", "RM 605"], answer: 0, explanation: "RM 650 − RM 35 = RM 615." },
      { question: "16. Syarikat Maju ada modal RM 850,000. Ia membeli 3 buah van berharga RM 145,000 sebuah dan belanja RM 92,400 ubah suai. Berapa baki modal?", options: ["RM 322,600", "RM 415,000", "RM 612,600", "RM 312,600"], answer: 0, explanation: "Van = RM 435,000; Baki = RM 850,000 − RM 435,000 − RM 92,400 = RM 322,600." },
      { question: "17. Harga tunai peti sejuk ialah RM 3,200. Deposit RM 500 dan baki dibayar dalam 12 bulan dengan faedah 6% setahun ke atas baki. Hitung ansuran bulanan.", options: ["RM 225.00", "RM 238.50", "RM 240.00", "RM 266.67"], answer: 1, explanation: "Baki = RM 2,700; Faedah = RM 162; Jumlah = RM 2,862 ÷ 12 = RM 238.50." },
      { question: "18. Puan Nora menyimpan RM 30,000 selama 2 tahun dengan faedah kompaun 4% setahun. Hitung jumlah faedah diperoleh.", options: ["RM 2,400", "RM 2,448", "RM 1,248", "RM 32,448"], answer: 1, explanation: "Tahun 1 = RM 1,200; Tahun 2 (4% × RM 31,200) = RM 1,248; Jumlah faedah = RM 2,448." },
      { question: "19. Kedai membeli 15 set sofa dengan kos RM 37,500 dan menjual kesemuanya pada harga RM 2,950 setiap set. Hitung jumlah keuntungan.", options: ["RM 6,750", "RM 44,250", "RM 5,750", "RM 7,750"], answer: 0, explanation: "Jualan = RM 2,950 × 15 = RM 44,250; Untung = RM 44,250 − RM 37,500 = RM 6,750." },
      { question: "20. Aset: simpanan RM 48,500 & kereta RM 65,000. Liabiliti: pinjaman kereta RM 34,200 & kad kredit RM 4,850. Hitung nilai bersih.", options: ["RM 74,450", "RM 79,300", "RM 113,500", "RM 39,050"], answer: 0, explanation: "Aset = RM 113,500; Liabiliti = RM 39,050; Nilai bersih = RM 74,450." }
    ]
  },
      {
    id: "tajuk4",
    title: "Tajuk 4: Masa dan Waktu",
    guided: [
      {
        question: "Langkah 1: Hitung tempoh masa dari jam 0845 hingga jam 1520 pada hari yang sama.",
        formula: "Tempoh Masa = Masa Tamat − Masa Mula (1 jam = 60 minit)",
        steps: [
          "Susun dalam bentuk lazim Jam dan Minit: 15 jam 20 minit − 8 jam 45 minit.",
          "20 minit tidak cukup tolak 45 minit; pinjam 1 jam (60 minit) daripada 15 jam → 14 jam 80 minit.",
          "80 minit − 45 minit = 35 minit; 14 jam − 8 jam = 6 jam → Jawapan: 6 jam 35 minit."
        ],
        options: ["6 jam 35 minit", "7 jam 25 minit", "6 jam 75 minit", "7 jam 35 minit"],
        answer: 0,
        explanation: "14 jam 80 minit − 8 jam 45 minit = 6 jam 35 minit."
      },
      {
        question: "Langkah 2: Hitung tempoh masa dari pukul 10:30 malam hari Isnin hingga pukul 6:15 pagi hari Selasa.",
        formula: "Pecahkan pengiraan kepada dua bahagian: Sebelum 12:00 tengah malam + Selepas 12:00 tengah malam",
        steps: [
          "Dari 10:30 malam hingga 12:00 tengah malam = 1 jam 30 minit.",
          "Dari 12:00 tengah malam hingga 6:15 pagi = 6 jam 15 minit.",
          "Jumlahkan: 1 jam 30 minit + 6 jam 15 minit = 7 jam 45 minit."
        ],
        options: ["7 jam 45 minit", "8 jam 15 minit", "6 jam 45 minit", "7 jam 15 minit"],
        answer: 0,
        explanation: "1 jam 30 minit + 6 jam 15 minit = 7 jam 45 minit."
      },
      {
        question: "Langkah 3: Hitung bilangan hari dari 14 Mac 2026 hingga 25 Mac 2026 (termasuk kedua-dua tarikh).",
        formula: "Bilangan Hari = (Tarikh Akhir − Tarikh Mula) + 1 hari",
        steps: [
          "Tolakkan tarikh: 25 − 14 = 11 hari.",
          "Tambah 1 kerana tarikh mula (14 Mac) turut dikira.",
          "11 + 1 = 12 hari."
        ],
        options: ["11 hari", "12 hari", "13 hari", "10 hari"],
        answer: 1,
        explanation: "(25 − 14) + 1 = 12 hari."
      },
      {
        question: "Langkah 4: Tukarkan 3/4 jam kepada minit.",
        formula: "1 jam = 60 minit | Pecahan Jam → Minit: Darab dengan 60",
        steps: [
          "Darabkan 3/4 dengan 60 minit.",
          "Potong silang: 60 ÷ 4 = 15.",
          "3 × 15 = 45 minit."
        ],
        options: ["30 minit", "40 minit", "45 minit", "50 minit"],
        answer: 2,
        explanation: "3/4 × 60 minit = 45 minit."
      },
      {
        question: "Langkah 5: Tukarkan 2.5 hari kepada jam.",
        formula: "1 hari = 24 jam | Perpuluhan Hari → Jam: Darab dengan 24",
        steps: [
          "2 hari = 2 × 24 jam = 48 jam.",
          "0.5 hari (setengah hari) = 0.5 × 24 jam = 12 jam.",
          "48 jam + 12 jam = 60 jam."
        ],
        options: ["50 jam", "54 jam", "60 jam", "62 jam"],
        answer: 2,
        explanation: "2.5 × 24 jam = 60 jam."
      },
      {
        question: "Langkah 6: Tukarkan 1 2/3 tahun kepada bulan.",
        formula: "1 tahun = 12 bulan | Tahun → Bulan: Darab dengan 12",
        steps: [
          "Tukarkan 1 2/3 menjadi pecahan tak wajar iaitu 5/3.",
          "Darabkan 5/3 dengan 12 bulan.",
          "12 ÷ 3 = 4, kemudian 5 × 4 = 20 bulan."
        ],
        options: ["16 bulan", "18 bulan", "20 bulan", "24 bulan"],
        answer: 2,
        explanation: "5/3 × 12 bulan = 20 bulan."
      },
      {
        question: "Langkah 7: Tukarkan 3.4 dekad kepada tahun.",
        formula: "1 dekad = 10 tahun | Dekad → Tahun: Darab dengan 10",
        steps: [
          "Darabkan 3.4 dengan 10.",
          "Gerakkan titik perpuluhan 1 tempat ke kanan.",
          "Jawapannya ialah 34 tahun."
        ],
        options: ["34 tahun", "304 tahun", "3.4 tahun", "43 tahun"],
        answer: 0,
        explanation: "3.4 × 10 tahun = 34 tahun."
      },
      {
        question: "Langkah 8: Tukarkan 1 3/4 abad kepada tahun.",
        formula: "1 abad = 100 tahun | Abad → Tahun: Darab dengan 100",
        steps: [
          "1 abad = 100 tahun.",
          "3/4 abad = 3/4 × 100 = 75 tahun.",
          "100 + 75 = 175 tahun."
        ],
        options: ["134 tahun", "150 tahun", "175 tahun", "180 tahun"],
        answer: 2,
        explanation: "1 3/4 × 100 tahun = 175 tahun."
      },
      {
        question: "Langkah 9: Hitung 4 jam 40 minit + 3 jam 35 minit.",
        formula: "Jika jumlah minit ≥ 60, tolak 60 minit dan tambah 1 pada bahagian jam",
        steps: [
          "Tambah minit: 40 minit + 35 minit = 75 minit.",
          "Tambah jam: 4 jam + 3 jam = 7 jam.",
          "Tukar 75 minit = 1 jam 15 minit → 7 jam + 1 jam 15 minit = 8 jam 15 minit."
        ],
        options: ["7 jam 75 minit", "8 jam 15 minit", "8 jam 25 minit", "7 jam 15 minit"],
        answer: 1,
        explanation: "7 jam 75 minit = 8 jam 15 minit."
      },
      {
        question: "Langkah 10: Hitung 3 × (2 dekad 6 tahun).",
        formula: "1 dekad = 10 tahun | Tukar lebihan 10 tahun menjadi 1 dekad",
        steps: [
          "Darab bahagian tahun: 6 tahun × 3 = 18 tahun.",
          "Darab bahagian dekad: 2 dekad × 3 = 6 dekad.",
          "Tukar 18 tahun = 1 dekad 8 tahun → 6 dekad + 1 dekad 8 tahun = 7 dekad 8 tahun."
        ],
        options: ["6 dekad 18 tahun", "7 dekad 8 tahun", "8 dekad 8 tahun", "7 dekad 6 tahun"],
        answer: 1,
        explanation: "6 dekad 18 tahun = 7 dekad 8 tahun."
      }
      ],
          quiz: [
      { question: "1. Hitung tempoh masa dari jam 0920 hingga jam 1650 pada hari yang sama.", options: ["6 jam 30 minit", "7 jam 30 minit", "7 jam 20 minit", "8 jam 30 minit"], answer: 1, explanation: "16 jam 50 minit − 9 jam 20 minit = 7 jam 30 minit." },
      { question: "2. Hitung tempoh masa dari pukul 8:40 pagi hingga pukul 2:15 petang.", options: ["5 jam 25 minit", "5 jam 35 minit", "6 jam 35 minit", "6 jam 25 minit"], answer: 1, explanation: "14 jam 15 minit − 8 jam 40 minit = 5 jam 35 minit." },
      { question: "3. Sebuah bas bertolak pada pukul 11:15 malam hari Jumaat dan tiba pada pukul 5:45 pagi hari Sabtu. Hitung tempoh perjalanan.", options: ["5 jam 30 minit", "6 jam 30 minit", "6 jam 45 minit", "7 jam 30 minit"], answer: 1, explanation: "45 minit (sebelum 12 tgh mlm) + 5 jam 45 minit = 6 jam 30 minit." },
      { question: "4. Hitung bilangan hari dari 18 April hingga 5 Mei pada tahun yang sama (termasuk kedua-dua tarikh).", options: ["17 hari", "18 hari", "19 hari", "16 hari"], answer: 1, explanation: "April ada 30 hari: (30 − 18 + 1) + 5 = 13 + 5 = 18 hari." },
      { question: "5. Tukarkan 2/5 jam kepada minit.", options: ["12 minit", "20 minit", "24 minit", "30 minit"], answer: 2, explanation: "2/5 × 60 minit = 24 minit." },
      { question: "6. Tukarkan 1.75 jam kepada jam dan minit.", options: ["1 jam 75 minit", "1 jam 45 minit", "1 jam 35 minit", "1 jam 50 minit"], answer: 1, explanation: "0.75 × 60 = 45 minit → 1 jam 45 minit." },
      { question: "7. Tukarkan 1 5/6 hari kepada jam.", options: ["36 jam", "40 jam", "44 jam", "46 jam"], answer: 2, explanation: "11/6 × 24 jam = 11 × 4 = 44 jam." },
      { question: "8. Tukarkan 0.65 abad kepada tahun.", options: ["6.5 tahun", "65 tahun", "650 tahun", "60.5 tahun"], answer: 1, explanation: "0.65 × 100 tahun = 65 tahun." },
      { question: "9. Tukarkan 4 1/2 dekad kepada tahun.", options: ["41 tahun", "42 tahun", "45 tahun", "50 tahun"], answer: 2, explanation: "4.5 × 10 tahun = 45 tahun." },
      { question: "10. Tukarkan 2.25 tahun kepada bulan.", options: ["24 bulan", "25 bulan", "27 bulan", "30 bulan"], answer: 2, explanation: "2.25 × 12 bulan = 27 bulan." },
      { question: "11. Hitung: 5 jam 45 minit + 2 jam 50 minit =", options: ["7 jam 35 minit", "8 jam 35 minit", "8 jam 25 minit", "7 jam 95 minit"], answer: 1, explanation: "7 jam 95 minit = 8 jam 35 minit." },
      { question: "12. Hitung: 9 hari 8 jam − 4 hari 19 jam =", options: ["4 hari 13 jam", "5 hari 13 jam", "4 hari 11 jam", "5 hari 11 jam"], answer: 0, explanation: "8 hari 32 jam − 4 hari 19 jam = 4 hari 13 jam." },
      { question: "13. Hitung: 6 tahun 9 bulan + 4 tahun 7 bulan =", options: ["10 tahun 4 bulan", "11 tahun 4 bulan", "11 tahun 6 bulan", "10 tahun 16 bulan"], answer: 1, explanation: "10 tahun 16 bulan = 11 tahun 4 bulan." },
      { question: "14. Hitung: 8 dekad 3 tahun − 3 dekad 7 tahun =", options: ["4 dekad 6 tahun", "5 dekad 6 tahun", "4 dekad 4 tahun", "5 dekad 4 tahun"], answer: 0, explanation: "7 dekad 13 tahun − 3 dekad 7 tahun = 4 dekad 6 tahun." },
      { question: "15. Hitung: 4 × (1 hari 9 jam) =", options: ["4 hari 12 jam", "5 hari 12 jam", "5 hari 6 jam", "6 hari 12 jam"], answer: 1, explanation: "4 hari 36 jam = 5 hari 12 jam." },
      { question: "16. Hitung: (14 jam 24 minit) ÷ 6 =", options: ["2 jam 14 minit", "2 jam 24 minit", "2 jam 4 minit", "2 jam 34 minit"], answer: 1, explanation: "14 jam ÷ 6 = 2 jam baki 2 jam (120 minit); (120 + 24) ÷ 6 = 24 minit." },
      { question: "17. Hitung: (13 tahun 4 bulan) ÷ 5 =", options: ["2 tahun 6 bulan", "2 tahun 8 bulan", "2 tahun 4 bulan", "3 tahun 2 bulan"], answer: 1, explanation: "13 tahun ÷ 5 = 2 tahun baki 3 tahun (36 bulan); (36 + 4) ÷ 5 = 8 bulan." },
      { question: "18. Hitung: 2.5 jam + 45 minit = ________ minit.", options: ["175 minit", "185 minit", "195 minit", "205 minit"], answer: 2, explanation: "2.5 jam = 150 minit; 150 + 45 = 195 minit." },
      { question: "19. Usia sebuah bangunan bersejarah ialah 1 abad 45 tahun. Usia sebuah jambatan pula 38 tahun lebih muda daripada bangunan itu. Hitung usia jambatan itu.", options: ["1 abad 7 tahun", "1 abad 17 tahun", "97 tahun", "1 abad 83 tahun"], answer: 0, explanation: "145 tahun − 38 tahun = 107 tahun = 1 abad 7 tahun." },
      { question: "20. Projek pembinaan mengambil masa 3 1/4 tahun dan siap 5 bulan lebih awal daripada jadual. Berapa lama tempoh sebenar projek itu?", options: ["2 tahun 8 bulan", "2 tahun 10 bulan", "3 tahun 8 bulan", "2 tahun 9 bulan"], answer: 1, explanation: "3 1/4 tahun = 39 bulan; 39 − 5 = 34 bulan = 2 tahun 10 bulan." }
    ]
  },
  {
    id: "tajuk5",
    title: "Tajuk 5: Panjang, Jisim dan Isi Padu Cecair",
    guided: [
      {
        question: "Langkah 1: Tukarkan 3.8 cm kepada mm.",
        formula: "1 cm = 10 mm | cm → mm: Darab 10 (gerak titik 1 tempat ke kanan)",
        steps: [
          "Darabkan 3.8 dengan 10.",
          "Gerakkan titik perpuluhan 1 langkah ke kanan.",
          "Jawapannya ialah 38 mm."
        ],
        options: ["0.38 mm", "38 mm", "380 mm", "3,800 mm"],
        answer: 1,
        explanation: "3.8 cm × 10 = 38 mm."
      },
      {
        question: "Langkah 2: Tukarkan 2 3/4 m kepada cm.",
        formula: "1 m = 100 cm | m → cm: Darab 100",
        steps: [
          "2 m = 2 × 100 cm = 200 cm.",
          "3/4 m = 3/4 × 100 cm = 75 cm.",
          "200 cm + 75 cm = 275 cm."
        ],
        options: ["234 cm", "250 cm", "275 cm", "280 cm"],
        answer: 2,
        explanation: "2 3/4 × 100 cm = 275 cm."
      },
      {
        question: "Langkah 3: Tukarkan 4,650 m kepada km dalam bentuk perpuluhan.",
        formula: "1 km = 1,000 m | m → km: Bahagi 1,000 (gerak titik 3 tempat ke kiri)",
        steps: [
          "Bahagi 4,650 dengan 1,000.",
          "Gerakkan titik perpuluhan 3 langkah ke kiri: 4.650.",
          "Sifar di hujung boleh digugurkan → Jawapan: 4.65 km."
        ],
        options: ["46.5 km", "4.65 km", "0.465 km", "4.065 km"],
        answer: 1,
        explanation: "4,650 m ÷ 1,000 = 4.65 km."
      },
      {
        question: "Langkah 4: Hitung 4.2 km + 1 3/5 km dalam unit m.",
        formula: "Tukarkan semua ukuran kepada unit meter (m) terlebih dahulu sebelum menambah",
        steps: [
          "4.2 km = 4.2 × 1,000 m = 4,200 m.",
          "1 3/5 km = 8/5 × 1,000 m = 1,600 m.",
          "4,200 m + 1,600 m = 5,800 m."
        ],
        options: ["5,500 m", "5,800 m", "5,600 m", "6,800 m"],
        answer: 1,
        explanation: "4,200 m + 1,600 m = 5,800 m."
      },
      {
        question: "Langkah 5: Tukarkan 6.08 kg kepada g.",
        formula: "1 kg = 1,000 g | kg → g: Darab 1,000 (gerak titik 3 tempat ke kanan)",
        steps: [
          "Darabkan 6.08 dengan 1,000.",
          "Gerakkan titik perpuluhan 3 langkah ke kanan (tambah satu sifar di belakang).",
          "Jawapannya ialah 6,080 g."
        ],
        options: ["608 g", "6,080 g", "6,800 g", "60,800 g"],
        answer: 1,
        explanation: "6.08 kg × 1,000 = 6,080 g."
      },
      {
        question: "Langkah 6: Tukarkan 3,500 g kepada kg dalam nombor bercampur termudah.",
        formula: "1 kg = 1,000 g | g → kg: Bahagi 1,000",
        steps: [
          "3,500 g ÷ 1,000 = 3 500/1000 kg.",
          "Permudahkan pecahan 500/1000 dengan membahagi 500 → 1/2.",
          "Jawapannya ialah 3 1/2 kg."
        ],
        options: ["3 1/5 kg", "3 1/2 kg", "3 1/4 kg", "3 3/4 kg"],
        answer: 1,
        explanation: "3,500 g = 3 500/1000 kg = 3 1/2 kg."
      },
      {
        question: "Langkah 7: Hitung 5 × 1.45 kg dalam unit g.",
        formula: "Darab seperti biasa dahulu, kemudian tukarkan kg kepada g (× 1,000)",
        steps: [
          "1.45 kg × 5 = 7.25 kg.",
          "Tukarkan 7.25 kg kepada g: 7.25 × 1,000.",
          "Jawapannya ialah 7,250 g."
        ],
        options: ["725 g", "7,025 g", "7,250 g", "7,500 g"],
        answer: 2,
        explanation: "5 × 1.45 kg = 7.25 kg = 7,250 g."
      },
      {
        question: "Langkah 8: Tukarkan 4 2/5 liter kepada ml.",
        formula: "1 liter = 1,000 ml | liter → ml: Darab 1,000",
        steps: [
          "4 liter = 4,000 ml.",
          "2/5 liter = 2/5 × 1,000 ml = 400 ml.",
          "4,000 ml + 400 ml = 4,400 ml."
        ],
        options: ["4,200 ml", "4,250 ml", "4,400 ml", "4,500 ml"],
        answer: 2,
        explanation: "4 2/5 × 1,000 ml = 4,400 ml."
      },
      {
        question: "Langkah 9: Hitung 9.6 liter ÷ 8 dalam unit ml.",
        formula: "Bahagi dahulu dalam liter atau tukar kepada ml (9,600 ml) sebelum membahagi",
        steps: [
          "Tukarkan 9.6 liter kepada ml: 9.6 × 1,000 = 9,600 ml.",
          "Bahagikan dengan 8: 9,600 ml ÷ 8.",
          "Jawapannya ialah 1,200 ml."
        ],
        options: ["120 ml", "1,200 ml", "1,020 ml", "1,400 ml"],
        answer: 1,
        explanation: "9,600 ml ÷ 8 = 1,200 ml."
      },
      {
        question: "Langkah 10: Hitung 6.5 liter − 2,850 ml + 1 1/4 liter dalam unit liter.",
        formula: "Samakan semua unit kepada liter (1,000 ml = 1 liter)",
        steps: [
          "2,850 ml ÷ 1,000 = 2.85 liter.",
          "1 1/4 liter = 1.25 liter.",
          "6.5 − 2.85 + 1.25 = 4.9 liter."
        ],
        options: ["4.8 liter", "4.9 liter", "5.1 liter", "4.6 liter"],
        answer: 1,
        explanation: "6.5 − 2.85 + 1.25 = 4.9 liter."
      }
       ],
          quiz: [
      { question: "1. Tukarkan 7.4 cm kepada mm.", options: ["0.74 mm", "74 mm", "740 mm", "704 mm"], answer: 1, explanation: "7.4 × 10 = 74 mm." },
      { question: "2. Tukarkan 4 1/2 m kepada cm.", options: ["412 cm", "420 cm", "450 cm", "405 cm"], answer: 2, explanation: "4.5 × 100 = 450 cm." },
      { question: "3. Tukarkan 8,250 m kepada km.", options: ["82.5 km", "8.25 km", "0.825 km", "8.025 km"], answer: 1, explanation: "8,250 ÷ 1,000 = 8.25 km." },
      { question: "4. Hitung: 3.6 km + 2 1/4 km = ________ m.", options: ["5,750 m", "5,850 m", "5,650 m", "6,850 m"], answer: 1, explanation: "3,600 m + 2,250 m = 5,850 m." },
      { question: "5. Hitung: 9 m − 345 cm = ________ cm.", options: ["555 cm", "655 cm", "565 cm", "545 cm"], answer: 0, explanation: "900 cm − 345 cm = 555 cm." },
      { question: "6. Hitung: 6 × 2.35 km = ________ km.", options: ["12.1 km", "14.1 km", "14.01 km", "13.1 km"], answer: 1, explanation: "6 × 2.35 = 14.1 km." },
      { question: "7. Hitung: 18.4 m ÷ 8 = ________ cm.", options: ["23 cm", "230 cm", "203 cm", "2,300 cm"], answer: 1, explanation: "18.4 m = 1,840 cm; 1,840 ÷ 8 = 230 cm." },
      { question: "8. Tukarkan 4.09 kg kepada g.", options: ["409 g", "4,090 g", "4,900 g", "40,900 g"], answer: 1, explanation: "4.09 × 1,000 = 4,090 g." },
      { question: "9. Tukarkan 6,750 g kepada kg dalam nombor bercampur.", options: ["6 1/4 kg", "6 1/2 kg", "6 3/4 kg", "6 3/5 kg"], answer: 2, explanation: "6,750/1,000 = 6 3/4 kg." },
      { question: "10. Hitung: 5 1/5 kg + 2,450 g = ________ kg.", options: ["7.45 kg", "7.65 kg", "7.55 kg", "8.65 kg"], answer: 1, explanation: "5.2 kg + 2.45 kg = 7.65 kg." },
      { question: "11. Hitung: 8.4 kg − 3 3/4 kg = ________ g.", options: ["4,650 g", "4,750 g", "5,650 g", "4,550 g"], answer: 0, explanation: "8,400 g − 3,750 g = 4,650 g." },
      { question: "12. Hitung: 9 × 1 2/5 kg = ________ kg.", options: ["11.6 kg", "12.6 kg", "12.4 kg", "13.6 kg"], answer: 1, explanation: "9 × 1.4 kg = 12.6 kg." },
      { question: "13. Hitung: 15.6 kg ÷ 12 = ________ g.", options: ["130 g", "1,200 g", "1,300 g", "1,400 g"], answer: 2, explanation: "15,600 g ÷ 12 = 1,300 g." },
      { question: "14. Tukarkan 3 3/10 liter kepada ml.", options: ["330 ml", "3,030 ml", "3,300 ml", "3,500 ml"], answer: 2, explanation: "3.3 × 1,000 = 3,300 ml." },
      { question: "15. Tukarkan 5,800 ml kepada liter dalam nombor bercampur.", options: ["5 4/5 liter", "5 3/5 liter", "5 2/5 liter", "5 1/2 liter"], answer: 0, explanation: "5,800/1,000 = 5 8/10 = 5 4/5 liter." },
      { question: "16. Hitung: 7.2 liter − 3,650 ml = ________ ml.", options: ["3,550 ml", "3,650 ml", "4,550 ml", "3,450 ml"], answer: 0, explanation: "7,200 ml − 3,650 ml = 3,550 ml." },
      { question: "17. Hitung: 4 × 2 3/4 liter = ________ liter.", options: ["10 liter", "11 liter", "12 liter", "9 liter"], answer: 1, explanation: "4 × 11/4 = 11 liter." },
      { question: "18. Hitung: 14.4 liter ÷ 9 = ________ ml.", options: ["160 ml", "1,400 ml", "1,600 ml", "1,800 ml"], answer: 2, explanation: "14,400 ml ÷ 9 = 1,600 ml." },
      { question: "19. Jisim 6 kampit beras yang sama ialah 31.5 kg. Berapakah jisim, dalam g, bagi 2 kampit beras itu?", options: ["5,250 g", "10,500 g", "10,250 g", "15,750 g"], answer: 1, explanation: "1 kampit = 31.5 ÷ 6 = 5.25 kg; 2 kampit = 10.5 kg = 10,500 g." },
      { question: "20. Sebotol jus mengandungi 2.4 liter. Air itu dituang sama banyak ke dalam 8 gelas. Berapa ml jus dalam setiap gelas?", options: ["30 ml", "250 ml", "300 ml", "350 ml"], answer: 2, explanation: "2,400 ml ÷ 8 = 300 ml." }
    ]
  },
      {
    id: "tajuk6",
    title: "Tajuk 6: Ruang",
    guided: [
      {
        question: "Langkah 1: Nyatakan bilangan sisi, bucu, dan penjuru bagi sebuah pentagon sekata.",
        formula: "Pentagon = 5 sisi | Heksagon = 6 sisi | Heptagon = 7 sisi | Oktagon = 8 sisi",
        steps: [
          "Pentagon sekata mempunyai 5 sisi lurus yang sama panjang dan 5 bucu.",
          "Formula bilangan penjuru poligon = n(n − 3) ÷ 2.",
          "Bagi n = 5: 5(5 − 3) ÷ 2 = (5 × 2) ÷ 2 = 5 penjuru."
        ],
        options: [
          "5 sisi, 5 bucu, 5 penjuru",
          "5 sisi, 5 bucu, 2 penjuru",
          "6 sisi, 6 bucu, 9 penjuru",
          "5 sisi, 5 bucu, 10 penjuru"
        ],
        answer: 0,
        explanation: "Pentagon sekata mempunyai 5 sisi, 5 bucu, dan 5 penjuru."
      },
      {
        question: "Langkah 2: Hitung hasil tambah sudut pedalaman bagi sebuah heksagon sekata.",
        formula: "Hasil Tambah Sudut Pedalaman = (n − 2) × 180° (n = bilangan sisi)",
        steps: [
          "Heksagon mempunyai 6 sisi (n = 6).",
          "Masukkan dalam formula: (6 − 2) × 180° = 4 × 180°.",
          "4 × 180° = 720°."
        ],
        options: ["540°", "720°", "900°", "1,080°"],
        answer: 1,
        explanation: "Heksagon (6 sisi): (6 − 2) × 180° = 4 × 180° = 720°."
      },
      {
        question: "Langkah 3: Berapakah nilai satu sudut pedalaman bagi sebuah oktagon sekata?",
        formula: "Satu Sudut Pedalaman Poligon Sekata = [(n − 2) × 180°] ÷ n",
        steps: [
          "Oktagon mempunyai 8 sisi (n = 8).",
          "Hasil tambah sudut pedalaman = (8 − 2) × 180° = 6 × 180° = 1,080°.",
          "Bahagi dengan 8 bucu: 1,080° ÷ 8 = 135°."
        ],
        options: ["108°", "120°", "135°", "140°"],
        answer: 2,
        explanation: "[(8 − 2) × 180°] ÷ 8 = 1,080° ÷ 8 = 135°."
      },
      {
        question: "Langkah 4: Gabungan bentuk terdiri daripada segi empat sama bersisi 6 cm yang bercantum dengan segi tiga sama sisi bersisi 6 cm. Hitung perimeter gabungan bentuk itu.",
        formula: "Perimeter = Jumlah panjang semua sisi LUAR sahaja (jangan kira garisan cantuman di dalam)",
        steps: [
          "Segi empat sama mempunyai 3 sisi luar (1 sisi bercantum di dalam): 3 × 6 cm = 18 cm.",
          "Segi tiga sama sisi mempunyai 2 sisi luar (1 sisi bercantum di dalam): 2 × 6 cm = 12 cm.",
          "Jumlah perimeter luar = 18 cm + 12 cm = 30 cm."
        ],
        options: ["30 cm", "36 cm", "42 cm", "24 cm"],
        answer: 0,
        explanation: "Hanya 5 sisi luar dikira: 5 × 6 cm = 30 cm."
      },
      {
        question: "Langkah 5: Hitung luas segi empat tepat berukuran panjang 12 cm dan lebar 5 cm.",
        formula: "Luas Segi Empat Tepat / Segi Empat Sama = Panjang × Lebar",
        steps: [
          "Kenal pasti panjang = 12 cm dan lebar = 5 cm.",
          "Darabkan: 12 cm × 5 cm.",
          "Jawapannya ialah 60 cm²."
        ],
        options: ["34 cm²", "60 cm²", "17 cm²", "120 cm²"],
        answer: 1,
        explanation: "Luas = 12 cm × 5 cm = 60 cm²."
      },
      {
        question: "Langkah 6: Hitung luas sebuah segi tiga yang mempunyai tapak 10 cm dan tinggi 8 cm.",
        formula: "Luas Segi Tiga = 1/2 × Tapak × Tinggi",
        steps: [
          "Masukkan nilai tapak = 10 cm dan tinggi = 8 cm.",
          "1/2 × 10 cm × 8 cm = 5 × 8.",
          "Jawapannya ialah 40 cm²."
        ],
        options: ["80 cm²", "40 cm²", "18 cm²", "36 cm²"],
        answer: 1,
        explanation: "Luas segi tiga = 1/2 × 10 × 8 = 40 cm²."
      },
      {
        question: "Langkah 7: Gabungan dua bentuk terdiri daripada segi empat sama bersisi 5 cm dan segi empat tepat 8 cm × 4 cm. Hitung jumlah luas gabungan bentuk itu.",
        formula: "Luas Gabungan Bentuk = Luas Bentuk A + Luas Bentuk B",
        steps: [
          "Luas Bentuk A (segi empat sama) = 5 cm × 5 cm = 25 cm².",
          "Luas Bentuk B (segi empat tepat) = 8 cm × 4 cm = 32 cm².",
          "Jumlah luas = 25 cm² + 32 cm² = 57 cm²."
        ],
        options: ["57 cm²", "47 cm²", "62 cm²", "52 cm²"],
        answer: 0,
        explanation: "25 cm² + 32 cm² = 57 cm²."
      },
      {
        question: "Langkah 8: Hitung isi padu sebuah kubus yang mempunyai panjang sisi 4 cm.",
        formula: "Isi Padu Kubus = Sisi × Sisi × Sisi",
        steps: [
          "Semua sisi kubus adalah sama panjang iaitu 4 cm.",
          "4 cm × 4 cm × 4 cm = 16 × 4.",
          "Jawapannya ialah 64 cm³."
        ],
        options: ["12 cm³", "16 cm³", "48 cm³", "64 cm³"],
        answer: 3,
        explanation: "Isi padu kubus = 4 × 4 × 4 = 64 cm³."
      },
      {
        question: "Langkah 9: Hitung isi padu sebuah kuboid berukuran panjang 9 cm, lebar 5 cm, dan tinggi 3 cm.",
        formula: "Isi Padu Kuboid = Panjang × Lebar × Tinggi",
        steps: [
          "Darabkan ketiga-tiga ukuran: 9 cm × 5 cm × 3 cm.",
          "9 × 5 = 45; kemudian 45 × 3 = 135.",
          "Jawapannya ialah 135 cm³."
        ],
        options: ["17 cm³", "45 cm³", "135 cm³", "145 cm³"],
        answer: 2,
        explanation: "Isi padu kuboid = 9 × 5 × 3 = 135 cm³."
      },
      {
        question: "Langkah 10: Sebuah kubus bersisi 3 cm diletakkan di atas sebuah kuboid berukuran 8 cm × 4 cm × 5 cm. Hitung jumlah isi padu gabungan pepejal itu.",
        formula: "Isi Padu Gabungan Pepejal = Isi Padu Pepejal A + Isi Padu Pepejal B",
        steps: [
          "Isi padu kubus = 3 cm × 3 cm × 3 cm = 27 cm³.",
          "Isi padu kuboid = 8 cm × 4 cm × 5 cm = 160 cm³.",
          "Jumlah isi padu = 27 cm³ + 160 cm³ = 187 cm³."
        ],
        options: ["187 cm³", "169 cm³", "197 cm³", "177 cm³"],
        answer: 0,
        explanation: "27 cm³ + 160 cm³ = 187 cm³."
      }
    ],
         quiz: [
      { question: "1. Namakan poligon sekata yang mempunyai 7 sisi lurus sama panjang.", options: ["Heksagon", "Heptagon", "Oktagon", "Pentagon"], answer: 1, explanation: "Poligon sekata 7 sisi ialah Heptagon." },
      { question: "2. Berapakah bilangan penjuru bagi sebuah heksagon sekata?", options: ["6", "8", "9", "12"], answer: 2, explanation: "n(n − 3) ÷ 2 = 6(6 − 3) ÷ 2 = 18 ÷ 2 = 9 penjuru." },
      { question: "3. Hitung hasil tambah sudut pedalaman bagi sebuah pentagon sekata.", options: ["360°", "540°", "720°", "900°"], answer: 1, explanation: "(5 − 2) × 180° = 3 × 180° = 540°." },
      { question: "4. Berapakah nilai satu sudut pedalaman bagi sebuah heksagon sekata?", options: ["108°", "120°", "135°", "144°"], answer: 1, explanation: "720° ÷ 6 = 120°." },
      { question: "5. Hitung hasil tambah sudut pedalaman bagi sebuah heptagon sekata.", options: ["720°", "900°", "1,080°", "1,260°"], answer: 1, explanation: "(7 − 2) × 180° = 5 × 180° = 900°." },
      { question: "6. Dua buah segi empat sama bersisi 7 cm dicantumkan sebelah-menyebelah membentuk segi empat tepat. Hitung perimeter gabungan bentuk itu.", options: ["42 cm", "49 cm", "56 cm", "28 cm"], answer: 0, explanation: "Panjang = 14 cm, lebar = 7 cm → Perimeter = 2(14 + 7) = 42 cm." },
      { question: "7. Sebidang kad berbentuk segi empat tepat 15 cm × 8 cm dipotong keluar satu penjuru berbentuk segi empat sama 3 cm × 3 cm. Berapakah perimeter baki kad itu?", options: ["40 cm", "46 cm", "52 cm", "43 cm"], answer: 1, explanation: "Potongan di penjuru tidak mengubah jumlah panjang sisi luar: 2(15 + 8) = 46 cm." },
      { question: "8. Sebuah segi tiga sama kaki dengan tapak 6 cm dan sisi 5 cm dicantumkan pada sisi 6 cm sebuah segi empat sama bersisi 6 cm. Hitung perimeter gabungan.", options: ["28 cm", "34 cm", "30 cm", "22 cm"], answer: 0, explanation: "3 sisi segi empat sama (3 × 6 = 18 cm) + 2 sisi segi tiga (5 + 5 = 10 cm) = 28 cm." },
      { question: "9. Hitung luas segi tiga bersudut tegak dengan tapak 14 cm dan tinggi 9 cm.", options: ["63 cm²", "126 cm²", "46 cm²", "72 cm²"], answer: 0, explanation: "1/2 × 14 × 9 = 63 cm²." },
      { question: "10. Gabungan bentuk terdiri daripada segi empat sama bersisi 8 cm dan segi tiga bertapak 8 cm serta tinggi 6 cm. Hitung jumlah luasnya.", options: ["88 cm²", "112 cm²", "64 cm²", "96 cm²"], answer: 0, explanation: "Luas segi empat sama = 64 cm²; Luas segi tiga = 1/2 × 8 × 6 = 24 cm²; Jumlah = 88 cm²." },
      { question: "11. Sebuah segi empat tepat berukuran 16 cm × 10 cm mempunyai lubang berbentuk segi empat sama bersisi 4 cm di tengahnya. Hitung luas kawasan berlorek.", options: ["144 cm²", "160 cm²", "176 cm²", "156 cm²"], answer: 0, explanation: "160 cm² − 16 cm² = 144 cm²." },
      { question: "12. Perimeter sebuah segi empat sama ialah 36 cm. Hitung luas segi empat sama itu.", options: ["81 cm²", "72 cm²", "144 cm²", "64 cm²"], answer: 0, explanation: "Sisi = 36 ÷ 4 = 9 cm; Luas = 9 × 9 = 81 cm²." },
      { question: "13. Hitung isi padu sebuah kubus bersisi 6 cm.", options: ["36 cm³", "108 cm³", "216 cm³", "180 cm³"], answer: 2, explanation: "6 × 6 × 6 = 216 cm³." },
      { question: "14. Isi padu sebuah kuboid ialah 240 cm³. Jika panjangnya 10 cm dan lebarnya 6 cm, berapakah tingginya?", options: ["3 cm", "4 cm", "5 cm", "6 cm"], answer: 1, explanation: "Tinggi = 240 ÷ (10 × 6) = 240 ÷ 60 = 4 cm." },
      { question: "15. Dua buah kubus yang sama bersisi 5 cm dicantumkan. Hitung jumlah isi padu gabungan pepejal itu.", options: ["125 cm³", "250 cm³", "375 cm³", "150 cm³"], answer: 1, explanation: "2 × (5 × 5 × 5) = 2 × 125 = 250 cm³." },
      { question: "16. Gabungan pepejal terdiri daripada kuboid A (10 cm × 4 cm × 5 cm) dan kuboid B (6 cm × 4 cm × 3 cm). Hitung jumlah isi padunya.", options: ["272 cm³", "200 cm³", "72 cm³", "262 cm³"], answer: 0, explanation: "200 cm³ + 72 cm³ = 272 cm³." },
      { question: "17. Luas tapak sebuah kuboid ialah 45 cm² dan tingginya ialah 7 cm. Hitung isi padu kuboid itu.", options: ["315 cm³", "305 cm³", "325 cm³", "295 cm³"], answer: 0, explanation: "Isi padu = Luas tapak × Tinggi = 45 × 7 = 315 cm³." },
      { question: "18. Sebuah kotak kuboid berukuran 12 cm × 8 cm × 6 cm diisi penuh dengan kubus kecil bersisi 2 cm. Berapa biji kubus kecil dapat dimuatkan?", options: ["64", "72", "84", "96"], answer: 1, explanation: "Isi padu kotak = 576 cm³; Isi padu 1 kubus = 8 cm³; 576 ÷ 8 = 72 biji." },
      { question: "19. Pak Ali memagar kebun berbentuk segi empat tepat 25 m × 18 m dengan 2 lapis dawai. Berapakah jumlah panjang dawai diperlukan?", options: ["86 m", "172 m", "450 m", "900 m"], answer: 1, explanation: "Perimeter = 2(25 + 18) = 86 m; 2 lapis = 86 × 2 = 172 m." },
      { question: "20. Sebuah akuarium berukuran 50 cm × 30 cm × 40 cm diisi air sehingga 3/4 penuh. Hitung isi padu air, dalam cm³, di dalam akuarium itu.", options: ["60,000 cm³", "45,000 cm³", "40,000 cm³", "50,000 cm³"], answer: 1, explanation: "Isi padu penuh = 60,000 cm³; 3/4 × 60,000 = 45,000 cm³." }
    ]
  },
      {
    id: "tajuk7",
    title: "Tajuk 7: Koordinat, Nisbah dan Kadaran",
    guided: [
      {
        question: "Langkah 1: Nyatakan koordinat bagi titik P yang berada 4 unit ke kanan dari asalan dan 6 unit ke atas.",
        formula: "Koordinat = (x, y) → Baca paksi mengufuk (x) dahulu, kemudian paksi mencancang (y)",
        steps: [
          "Paksi mengufuk (x) = 4 unit ke kanan.",
          "Paksi mencancang (y) = 6 unit ke atas.",
          "Gabungkan dalam kurungan: (4, 6)."
        ],
        options: ["(6, 4)", "(4, 6)", "(4, 0)", "(0, 6)"],
        answer: 1,
        explanation: "Koordinat ditulis sebagai (x, y), maka jawapannya ialah (4, 6)."
      },
      {
        question: "Langkah 2: Hitung jarak mengufuk dan jarak mencancang dari titik A(2, 3) ke titik B(7, 8).",
        formula: "Jarak Mengufuk = x₂ − x₁ | Jarak Mencancang = y₂ − y₁",
        steps: [
          "Jarak mengufuk (paksi-x): 7 − 2 = 5 unit.",
          "Jarak mencancang (paksi-y): 8 − 3 = 5 unit.",
          "Jarak ialah 5 unit mengufuk dan 5 unit mencancang."
        ],
        options: [
          "5 unit mengufuk, 5 unit mencancang",
          "4 unit mengufuk, 6 unit mencancang",
          "9 unit mengufuk, 11 unit mencancang",
          "5 unit mengufuk, 6 unit mencancang"
        ],
        answer: 0,
        explanation: "Jarak mengufuk = 7 − 2 = 5 unit; Jarak mencancang = 8 − 3 = 5 unit."
      },
      {
        question: "Langkah 3: Titik K berada pada koordinat (3, 2). Jika ia bergerak 4 unit ke kanan dan 5 unit ke atas, apakah koordinat baharunya?",
        formula: "Ke kanan = Tambah pada x (+) | Ke atas = Tambah pada y (+)",
        steps: [
          "Koordinat x baharu: 3 + 4 = 7.",
          "Koordinat y baharu: 2 + 5 = 7.",
          "Koordinat baharu titik K ialah (7, 7)."
        ],
        options: ["(7, 7)", "(8, 6)", "(7, 5)", "(6, 7)"],
        answer: 0,
        explanation: "(3 + 4, 2 + 5) = (7, 7)."
      },
      {
        question: "Langkah 4: Nyatakan nisbah bilangan 1 biji epal kepada 4 biji oren.",
        formula: "Nisbah ditulis menggunakan tanda titik bertindih (:) tanpa sebarang unit",
        steps: [
          "Kuantiti pertama (epal) = 1.",
          "Kuantiti kedua (oren) = 4.",
          "Nisbah epal kepada oren = 1 : 4."
        ],
        options: ["4 : 1", "1 : 4", "1 : 5", "4 : 5"],
        answer: 1,
        explanation: "Nisbah 1 epal kepada 4 oren ialah 1 : 4."
      },
      {
        question: "Langkah 5: Dalam sebuah bakul terdapat 3 biji bola merah dan 12 biji bola biru. Nyatakan nisbah bilangan bola merah kepada bola biru dalam bentuk termudah.",
        formula: "Permudahkan nisbah dengan membahagi kedua-dua nombor dengan pembahagi sepunya",
        steps: [
          "Nisbah asal = 3 : 12.",
          "Bahagi kedua-dua nombor dengan 3: (3 ÷ 3) : (12 ÷ 3).",
          "Nisbah termudah = 1 : 4."
        ],
        options: ["3 : 12", "1 : 3", "1 : 4", "1 : 5"],
        answer: 2,
        explanation: "3 : 12 dipermudahkan dengan membahagi 3 menjadi 1 : 4."
      },
      {
        question: "Langkah 6: Nyatakan nisbah 1 kg kepada 500 g dalam bentuk termudah.",
        formula: "Samakan unit kedua-dua kuantiti terlebih dahulu sebelum menulis nisbah",
        steps: [
          "Tukarkan 1 kg kepada gram: 1 kg = 1,000 g.",
          "Tulis nisbah dalam unit sama: 1,000 : 500.",
          "Permudahkan dengan membahagi 500 → 2 : 1."
        ],
        options: ["1 : 500", "1 : 5", "2 : 1", "10 : 5"],
        answer: 2,
        explanation: "1,000 g : 500 g = 2 : 1."
      },
      {
        question: "Langkah 7: Nyatakan nisbah bilangan segi tiga kepada jumlah semua bentuk jika terdapat 2 segi tiga dan 6 bulatan.",
        formula: "Nisbah Bahagian kepada Keseluruhan = Bahagian : Jumlah Semua",
        steps: [
          "Bilangan segi tiga = 2.",
          "Jumlah semua bentuk = 2 + 6 = 8.",
          "Nisbah = 2 : 8 → permudahkan dengan bahagi 2 → 1 : 4."
        ],
        options: ["2 : 6", "1 : 3", "1 : 4", "1 : 8"],
        answer: 2,
        explanation: "2 : (2 + 6) = 2 : 8 = 1 : 4."
      },
      {
        question: "Langkah 8: Harga 5 buah buku latihan yang sama ialah RM 15. Hitung harga bagi 8 buah buku latihan itu menggunakan kaedah unitari.",
        formula: "Kaedah Unitari: Cari nilai 1 unit dahulu (÷), kemudian darab dengan bilangan dikehendaki (×)",
        steps: [
          "Harga 1 buah buku = RM 15 ÷ 5 = RM 3.",
          "Harga 8 buah buku = RM 3 × 8 = RM 24.",
          "Jawapannya ialah RM 24."
        ],
        options: ["RM 21", "RM 24", "RM 27", "RM 30"],
        answer: 1,
        explanation: "1 buku = RM 3; 8 buku = RM 3 × 8 = RM 24."
      },
      {
        question: "Langkah 9: Nisbah wang simpanan Ali kepada Abu ialah 1 : 5. Jika Ali ada RM 20, berapakah wang simpanan Abu?",
        formula: "1 bahagian = RM 20 | Cari nilai 5 bahagian",
        steps: [
          "1 bahagian (Ali) = RM 20.",
          "Abu mempunyai 5 bahagian: 5 × RM 20.",
          "Wang simpanan Abu = RM 100."
        ],
        options: ["RM 25", "RM 80", "RM 100", "RM 120"],
        answer: 2,
        explanation: "1 unit = RM 20; 5 unit = 5 × RM 20 = RM 100."
      },
      {
        question: "Langkah 10: Sebuah kereta bergerak sejauh 180 km menggunakan 15 liter petrol. Berapa jauh, dalam km, kereta itu boleh bergerak dengan 6 liter petrol?",
        formula: "Cari jarak untuk 1 liter petrol dahulu, kemudian darab dengan 6 liter",
        steps: [
          "Jarak 1 liter petrol = 180 km ÷ 15 = 12 km.",
          "Jarak 6 liter petrol = 12 km × 6 = 72 km.",
          "Jawapannya ialah 72 km."
        ],
        options: ["60 km", "72 km", "84 km", "90 km"],
        answer: 1,
        explanation: "1 liter = 12 km; 6 liter = 12 × 6 = 72 km."
      }
    ],
          quiz: [
      { question: "1. Apakah koordinat bagi titik asalan pada satah Cartes?", options: ["(1, 1)", "(0, 0)", "(0, 1)", "(1, 0)"], answer: 1, explanation: "Titik asalan ialah persilangan paksi-x dan paksi-y pada (0, 0)." },
      { question: "2. Titik M terletak pada paksi-x dengan jarak 5 unit dari asalan. Nyatakan koordinat titik M.", options: ["(0, 5)", "(5, 0)", "(5, 5)", "(1, 5)"], answer: 1, explanation: "Di atas paksi-x, nilai y = 0, maka koordinatnya ialah (5, 0)." },
      { question: "3. Hitung jarak mengufuk dari titik P(1, 4) ke titik Q(9, 4).", options: ["4 unit", "8 unit", "10 unit", "0 unit"], answer: 1, explanation: "Jarak mengufuk = 9 − 1 = 8 unit." },
      { question: "4. Hitung jarak mencancang dari titik R(3, 2) ke titik S(3, 9).", options: ["6 unit", "7 unit", "11 unit", "3 unit"], answer: 1, explanation: "Jarak mencancang = 9 − 2 = 7 unit." },
      { question: "5. Hitung jarak mengufuk dan jarak mencancang dari K(2, 1) ke L(6, 8).", options: ["4 unit mengufuk, 7 unit mencancang", "7 unit mengufuk, 4 unit mencancang", "4 unit mengufuk, 8 unit mencancang", "8 unit mengufuk, 9 unit mencancang"], answer: 0, explanation: "Mengufuk: 6 − 2 = 4 unit; Mencancang: 8 − 1 = 7 unit." },
      { question: "6. Titik D(8, 9) bergerak 3 unit ke kiri dan 4 unit ke bawah. Nyatakan koordinat baharunya.", options: ["(5, 5)", "(11, 13)", "(5, 13)", "(11, 5)"], answer: 0, explanation: "(8 − 3, 9 − 4) = (5, 5)." },
      { question: "7. Sebuah segi empat tepat mempunyai bucu di (1, 1), (6, 1), (6, 4), dan titik X. Nyatakan koordinat titik X.", options: ["(1, 4)", "(4, 1)", "(6, 6)", "(1, 6)"], answer: 0, explanation: "Bucu keempat mesti selari x = 1 dan y = 4 → (1, 4)." },
      { question: "8. Nyatakan nisbah 1 minggu kepada 3 hari.", options: ["1 : 3", "7 : 3", "3 : 7", "1 : 21"], answer: 1, explanation: "1 minggu = 7 hari → nisbah ialah 7 : 3." },
      { question: "9. Nyatakan nisbah 250 ml kepada 1 liter dalam bentuk termudah.", options: ["250 : 1", "1 : 4", "1 : 5", "4 : 1"], answer: 1, explanation: "250 ml : 1,000 ml = 1 : 4." },
      { question: "10. Dalam sebuah kelas ada 18 murid lelaki dan 24 murid perempuan. Nyatakan nisbah murid lelaki kepada semua murid dalam kelas itu.", options: ["3 : 4", "3 : 7", "4 : 7", "18 : 24"], answer: 1, explanation: "Jumlah murid = 18 + 24 = 42; 18 : 42 dipermudahkan (÷ 6) = 3 : 7." },
      { question: "11. Nyatakan nisbah 40 sen kepada RM 2.00 dalam bentuk termudah.", options: ["40 : 2", "20 : 1", "1 : 5", "1 : 50"], answer: 2, explanation: "40 sen : 200 sen = 1 : 5." },
      { question: "12. Harga bagi 6 batang pen yang sama ialah RM 21. Hitung harga bagi 10 batang pen itu.", options: ["RM 30", "RM 35", "RM 40", "RM 32"], answer: 1, explanation: "1 pen = RM 21 ÷ 6 = RM 3.50; 10 pen = RM 35." },
      { question: "13. Sebuah mesin mencetak 320 helai kertas dalam 4 minit. Berapa helai kertas dicetak dalam 9 minit?", options: ["640", "720", "800", "680"], answer: 1, explanation: "1 minit = 80 helai; 9 minit = 80 × 9 = 720 helai." },
      { question: "14. Nisbah panjang reben biru kepada reben merah ialah 1 : 6. Jika panjang reben merah ialah 54 cm, berapakah panjang reben biru?", options: ["6 cm", "8 cm", "9 cm", "12 cm"], answer: 2, explanation: "6 bahagian = 54 cm → 1 bahagian = 54 ÷ 6 = 9 cm." },
      { question: "15. Nisbah umur adik kepada kakak ialah 1 : 3. Jika umur adik ialah 7 tahun, hitung jumlah umur mereka berdua.", options: ["21 tahun", "28 tahun", "24 tahun", "14 tahun"], answer: 1, explanation: "Kakak = 3 × 7 = 21 tahun; Jumlah = 7 + 21 = 28 tahun." },
      { question: "16. Jisim 8 kotak kurma yang sama ialah 3.2 kg. Berapakah jisim, dalam g, bagi 3 kotak kurma itu?", options: ["400 g", "1,200 g", "1,600 g", "900 g"], answer: 1, explanation: "1 kotak = 3,200 g ÷ 8 = 400 g; 3 kotak = 1,200 g." },
      { question: "17. Nisbah guli Aiman kepada guli Hakim ialah 1 : 4. Jika jumlah guli mereka ialah 45 biji, berapakah bilangan guli Hakim?", options: ["9 biji", "36 biji", "35 biji", "40 biji"], answer: 1, explanation: "Jumlah = 1 + 4 = 5 bahagian = 45 → 1 bahagian = 9; Hakim (4 bahagian) = 36 biji." },
      { question: "18. Untuk membuat 3 jug air sirap, 450 ml pati sirap diperlukan. Berapa ml pati sirap diperlukan untuk 7 jug air sirap?", options: ["900 ml", "1,050 ml", "1,150 ml", "1,200 ml"], answer: 1, explanation: "1 jug = 150 ml; 7 jug = 150 × 7 = 1,050 ml." },
      { question: "19. Pada pelan berskala, jarak 1 cm mewakili 5 km. Jika jarak dua bandar pada pelan ialah 6.4 cm, hitung jarak sebenar dalam km.", options: ["30 km", "32 km", "34 km", "64 km"], answer: 1, explanation: "6.4 × 5 km = 32 km." },
      { question: "20. Seorang pekerja dibayar upah RM 96 untuk bekerja selama 8 jam. Hitung upahnya jika dia bekerja selama 11 jam.", options: ["RM 120", "RM 132", "RM 144", "RM 128"], answer: 1, explanation: "1 jam = RM 96 ÷ 8 = RM 12; 11 jam = RM 12 × 11 = RM 132." }
    ]
  },
      {
    id: "tajuk8",
    title: "Tajuk 8: Pengurusan Data dan Kebolehjadian",
    guided: [
      {
        question: "Langkah 1: Sebuah carta pai menunjukkan peratusan sukan kegemaran 200 orang murid: Bola Sepak (45%), Badminton (30%), Olahraga (15%), dan Renang. Berapakah peratusan murid yang gemar Renang?",
        formula: "Jumlah Peratusan Penuh Carta Pai = 100%",
        steps: [
          "Jumlahkan peratusan semua sektor yang diketahui: 45% + 30% + 15% = 90%.",
          "Tolakkan daripada jumlah keseluruhan carta pai iaitu 100%.",
          "100% − 90% = 10%."
        ],
        options: ["5%", "10%", "15%", "20%"],
        answer: 1,
        explanation: "100% − (45% + 30% + 15%) = 10%."
      },
      {
        question: "Langkah 2: Berdasarkan carta pai 200 orang murid di atas, hitung bilangan murid yang gemar sukan Bola Sepak (45%).",
        formula: "Kuantiti Sektor = Peratusan Sektor (%) × Jumlah Keseluruhan",
        steps: [
          "Tukar 45% kepada pecahan: 45/100.",
          "Darabkan dengan jumlah murid: 45/100 × 200.",
          "45 × 2 = 90 orang murid."
        ],
        options: ["45 orang", "80 orang", "90 orang", "110 orang"],
        answer: 2,
        explanation: "45/100 × 200 = 90 orang murid."
      },
      {
        question: "Langkah 3: Cari MOD bagi set data skor kuiz berikut: 8, 6, 9, 8, 7, 8, 10.",
        formula: "Mod = Nilai data yang PALING KERAP muncul (kekerapan tertinggi)",
        steps: [
          "Kira kekerapan setiap nombor: 6 (1 kali), 7 (1 kali), 8 (3 kali), 9 (1 kali), 10 (1 kali).",
          "Nombor 8 muncul sebanyak 3 kali (paling banyak).",
          "Maka mod ialah 8."
        ],
        options: ["7", "8", "9", "10"],
        answer: 1,
        explanation: "Nombor 8 mempunyai kekerapan paling tinggi iaitu 3 kali."
      },
      {
        question: "Langkah 4: Cari MEDIAN bagi set data bilangan ganjil berikut: 14, 9, 21, 11, 18.",
        formula: "Median = Nilai TENGAH selepas data disusun mengikut tertib menaik atau menurun",
        steps: [
          "Susun data mengikut tertib menaik: 9, 11, 14, 18, 21.",
          "Terdapat 5 nombor (bilangan ganjil), maka ambil nombor tepat di tengah (kedudukan ke-3).",
          "Nombor di tengah ialah 14."
        ],
        options: ["11", "14", "18", "21"],
        answer: 1,
        explanation: "Susunan menaik: 9, 11, [14], 18, 21 → Median = 14."
      },
      {
        question: "Langkah 5: Cari MEDIAN bagi set data bilangan genap berikut: 20, 12, 16, 24, 14, 18.",
        formula: "Median (Data Genap) = (Hasil Tambah Dua Nilai Tengah) ÷ 2",
        steps: [
          "Susun data mengikut tertib menaik: 12, 14, 16, 18, 20, 24.",
          "Dua nombor di tengah ialah 16 dan 18.",
          "Hitung puratanya: (16 + 18) ÷ 2 = 34 ÷ 2 = 17."
        ],
        options: ["16", "17", "18", "34"],
        answer: 1,
        explanation: "Dua nilai tengah ialah 16 dan 18 → (16 + 18) ÷ 2 = 17."
      },
      {
        question: "Langkah 6: Hitung MIN (purata) bagi markah ujian berikut: 75, 80, 85, 90, 70.",
        formula: "Min = Jumlah Semua Nilai Data ÷ Bilangan Data",
        steps: [
          "Jumlahkan semua markah: 75 + 80 + 85 + 90 + 70 = 400.",
          "Bilangan data ialah 5.",
          "Min = 400 ÷ 5 = 80."
        ],
        options: ["75", "80", "85", "400"],
        answer: 1,
        explanation: "Min = 400 ÷ 5 = 80."
      },
      {
        question: "Langkah 7: Hitung JULAT bagi data suhu harian berikut: 28°C, 33°C, 26°C, 35°C, 30°C.",
        formula: "Julat = Nilai Maksimum (Terbesar) − Nilai Minimum (Terkecil)",
        steps: [
          "Kenal pasti nilai maksimum (terbesar) = 35°C.",
          "Kenal pasti nilai minimum (terkecil) = 26°C.",
          "Julat = 35°C − 26°C = 9°C."
        ],
        options: ["7°C", "8°C", "9°C", "11°C"],
        answer: 2,
        explanation: "Julat = 35°C − 26°C = 9°C."
      },
      {
        question: "Langkah 8: Min bagi 4 nombor ialah 25. Jika tiga daripada nombor itu ialah 20, 24, dan 30, apakah nilai nombor keempat?",
        formula: "Jumlah Nilai Data = Min × Bilangan Data",
        steps: [
          "Hitung jumlah keseluruhan 4 nombor: 25 × 4 = 100.",
          "Tambah tiga nombor yang diberi: 20 + 24 + 30 = 74.",
          "Nombor keempat = 100 − 74 = 26."
        ],
        options: ["24", "26", "28", "30"],
        answer: 1,
        explanation: "Jumlah = 25 × 4 = 100; Nombor ke-4 = 100 − (20 + 24 + 30) = 26."
      },
      {
        question: "Langkah 9: Apakah tahap kebolehjadian bagi peristiwa 'Hari selepas hari Isnin ialah hari Selasa'?",
        formula: "5 Tahap Kebolehjadian: Pasti | Kemungkinan Besar | Sama Kemungkinan | Kemungkinan Kecil | Mustahil",
        steps: [
          "Dalam kalendar mingguan, hari selepas Isnin sentiasa hari Selasa tanpa pengecualian.",
          "Peristiwa yang 100% pasti berlaku dikelaskan sebagai 'Pasti'.",
          "Jawapannya ialah Pasti."
        ],
        options: ["Pasti", "Kemungkinan besar", "Sama kemungkinan", "Mustahil"],
        answer: 0,
        explanation: "Hari selepas Isnin sentiasa hari Selasa, maka tahap kebolehjadiannya ialah Pasti."
      },
      {
        question: "Langkah 10: Sebiji dadu adil dilambung sekali. Apakah kebolehjadian mendapat nombor genap?",
        formula: "Sama Kemungkinan = Bilangan kesudahan berlaku sama banyak dengan tidak berlaku (50% : 50%)",
        steps: [
          "Dadu mempunyai 6 muka bernombor: 1, 2, 3, 4, 5, 6.",
          "Nombor genap ada 3 (2, 4, 6) dan nombor ganjil ada 3 (1, 3, 5).",
          "Kerana peluangnya sama banyak (3 lawan 3), kebolehjadiannya ialah Sama kemungkinan."
        ],
        options: ["Pasti", "Kemungkinan besar", "Sama kemungkinan", "Kemungkinan kecil"],
        answer: 2,
        explanation: "Terdapat 3 nombor genap dan 3 nombor ganjil pada dadu, maka tahapnya ialah Sama kemungkinan."
      }
    ],
        quiz: [
      { question: "1. Sebuah carta pai membahagikan 120 biji buah kepada 4 bahagian sama besar. Berapakah bilangan buah bagi satu bahagian?", options: ["20", "30", "40", "60"], answer: 1, explanation: "120 ÷ 4 = 30 biji buah." },
      { question: "2. Dalam carta pai perbelanjaan RM 800, sektor Makanan mewakili 35%. Hitung wang dibelanjakan untuk Makanan.", options: ["RM 240", "RM 280", "RM 320", "RM 350"], answer: 1, explanation: "35/100 × RM 800 = RM 280." },
      { question: "3. Carta pai menunjukkan gred 80 orang murid: A (25%), B (40%), C (20%), dan selebihnya D. Hitung bilangan murid mendapat gred D.", options: ["10 orang", "12 orang", "15 orang", "16 orang"], answer: 1, explanation: "Peratus D = 100% − 85% = 15%; Bilangan = 15/100 × 80 = 12 orang." },
      { question: "4. Nyatakan MOD bagi data berikut: Merah, Biru, Hijau, Biru, Kuning, Biru, Merah.", options: ["Merah", "Biru", "Hijau", "Kuning"], answer: 1, explanation: "Biru muncul paling kerap (3 kali)." },
      { question: "5. Cari MOD bagi set nombor: 4, 7, 5, 7, 9, 4, 7, 6.", options: ["4", "5", "6", "7"], answer: 3, explanation: "Nombor 7 muncul paling kerap (3 kali)." },
      { question: "6. Cari MEDIAN bagi data: 32, 25, 40, 28, 35.", options: ["28", "32", "35", "40"], answer: 1, explanation: "Susunan menaik: 25, 28, [32], 35, 40 → Median = 32." },
      { question: "7. Cari MEDIAN bagi data: 10, 18, 12, 16, 20, 14.", options: ["14", "15", "16", "17"], answer: 1, explanation: "Susunan: 10, 12, [14, 16], 18, 20 → (14 + 16) ÷ 2 = 15." },
      { question: "8. Hitung MIN bagi set data: 12, 15, 18, 21, 24.", options: ["16", "18", "20", "90"], answer: 1, explanation: "Jumlah = 90; Min = 90 ÷ 5 = 18." },
      { question: "9. Hitung JULAT bagi set data: RM 45, RM 18, RM 62, RM 29, RM 54.", options: ["RM 36", "RM 44", "RM 45", "RM 62"], answer: 1, explanation: "Maksimum (RM 62) − Minimum (RM 18) = RM 44." },
      { question: "10. Jisim 4 orang murid ialah 38 kg, 42 kg, 45 kg, dan 35 kg. Hitung min jisim mereka.", options: ["39 kg", "40 kg", "41 kg", "42 kg"], answer: 1, explanation: "(38 + 42 + 45 + 35) ÷ 4 = 160 ÷ 4 = 40 kg." },
      { question: "11. Berdasarkan Soalan 10 (38 kg, 42 kg, 45 kg, 35 kg), hitung julat jisim mereka.", options: ["7 kg", "8 kg", "10 kg", "12 kg"], answer: 2, explanation: "45 kg − 35 kg = 10 kg." },
      { question: "12. Min bagi 5 nombor ialah 16. Hitung jumlah kesemua 5 nombor itu.", options: ["60", "70", "80", "90"], answer: 2, explanation: "Jumlah = Min × Bilangan = 16 × 5 = 80." },
      { question: "13. Min wang saku 3 orang murid ialah RM 8. Jika wang saku dua orang murid ialah RM 7 dan RM 10, berapakah wang saku murid ketiga?", options: ["RM 6", "RM 7", "RM 8", "RM 9"], answer: 1, explanation: "Jumlah = RM 8 × 3 = RM 24; Murid ke-3 = RM 24 − (RM 7 + RM 10) = RM 7." },
      { question: "14. Nyatakan tahap kebolehjadian: 'Bulan Februari mempunyai 30 hari'.", options: ["Mustahil", "Kemungkinan kecil", "Sama kemungkinan", "Pasti"], answer: 0, explanation: "Bulan Februari hanya mempunyai 28 atau 29 hari, tidak pernah 30 hari (Mustahil)." },
      { question: "15. Nyatakan tahap kebolehjadian: 'Sekeping syiling adil dilambung dan mendapat gambar (kepala)'.", options: ["Pasti", "Kemungkinan besar", "Sama kemungkinan", "Mustahil"], answer: 2, explanation: "Syiling mempunyai 2 muka sama peluang (50% : 50%) → Sama kemungkinan." },
      { question: "16. Sebuah kotak mengandungi 9 biji guli merah dan 1 biji guli biru. Apakah kebolehjadian sebiji guli merah dipilih secara rawak?", options: ["Mustahil", "Kemungkinan kecil", "Sama kemungkinan", "Kemungkinan besar"], answer: 3, explanation: "9 daripada 10 guli berwarna merah, peluang sangat tinggi tetapi tidak 100% → Kemungkinan besar." },
      { question: "17. Berdasarkan kotak dalam Soalan 16 (9 merah, 1 biru), apakah kebolehjadian sebiji guli biru dipilih?", options: ["Pasti", "Kemungkinan besar", "Sama kemungkinan", "Kemungkinan kecil"], answer: 3, explanation: "Hanya 1 daripada 10 guli berwarna biru → Kemungkinan kecil." },
      { question: "18. Nyatakan tahap kebolehjadian: 'Matahari terbit di sebelah timur'.", options: ["Pasti", "Kemungkinan besar", "Sama kemungkinan", "Mustahil"], answer: 0, explanation: "Matahari sentiasa terbit di sebelah timur (Pasti)." },
      { question: "19. Jadual kekerapan markah kuiz: 60 (2 murid), 70 (4 murid), 80 (7 murid), 90 (3 murid). Nyatakan mod markah kuiz itu.", options: ["70", "80", "90", "7"], answer: 1, explanation: "Markah 80 mempunyai kekerapan tertinggi iaitu 7 orang murid." },
      { question: "20. Min markah bagi 4 ujian Matematik ialah 82. Dalam ujian ke-5, Ali mendapat 92 markah. Hitung min markah baharu bagi kesemua 5 ujian itu.", options: ["84", "85", "86", "87"], answer: 0, explanation: "Jumlah 4 ujian = 82 × 4 = 328; Jumlah 5 ujian = 328 + 92 = 420; Min baharu = 420 ÷ 5 = 84." }
    ]
  }


    
 


   ];



  


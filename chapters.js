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
  }

    ],


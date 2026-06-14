# 🧠 Quiz App

Aplikasi kuis berbasis web yang mengambil soal secara realtime dari [Open Trivia Database](https://opentdb.com/), dilengkapi dengan fitur timer, resume kuis, dan review jawaban.

---

## 🚀 Demo

> _Tambahkan link Loom demo kamu di sini_

---

## ✨ Fitur

- 🔐 **Auth** — Register & login dengan validasi, data tersimpan di localStorage
- 📡 **Soal realtime** — Fetch dari Open Trivia Database (opentdb.com)
- 1️⃣ **Satu soal per halaman** — Pilih jawaban langsung pindah ke soal berikutnya (auto-next)
- 📊 **Progress tracking** — Menampilkan soal ke-N dari total & jumlah yang sudah dijawab
- ⏱️ **Timer** — Countdown 5 menit dengan indikator warna (hijau → kuning → merah)
- ⏰ **Timer habis** — Otomatis redirect ke hasil dengan soal yang belum dijawab dihitung
- 💾 **Resume kuis** — Jika browser ditutup di tengah kuis, bisa lanjut dari soal terakhir dengan timer yang akurat
- 📋 **Review jawaban** — Hasil akhir menampilkan recap per soal beserta jawaban benar

---

## 🛠️ Tech Stack

| Kebutuhan | Solusi |
|---|---|
| UI Framework | React 18 |
| Build Tool | Vite |
| Routing | React Router v6 |
| Styling | Tailwind CSS v4 |
| State Management | useState + useReducer |
| Persistence | localStorage |
| API Soal | [opentdb.com](https://opentdb.com/api.php) |

---

## 📁 Struktur Folder

```
src/
├── components/
│   ├── AnswerOption.jsx     # Tombol pilihan jawaban
│   ├── ProgressBar.jsx      # Visual progress soal
│   ├── ProtectedRoute.jsx   # Guard route login
│   ├── QuestionCard.jsx     # Card soal + pilihan
│   ├── ResumeModal.jsx      # Modal konfirmasi resume
│   └── Timer.jsx            # Countdown timer
├── hooks/
│   ├── useAuth.js           # Login, logout, register
│   ├── useQuiz.js           # State management kuis
│   └── useTimer.js          # Countdown logic
├── pages/
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── QuizPage.jsx
│   └── ResultPage.jsx
├── utils/
│   ├── auth.js              # CRUD user di localStorage
│   ├── quiz.js              # Fetch & normalisasi soal
│   └── storage.js           # Save/load/clear quiz state
├── App.jsx                  # Routing setup
└── main.jsx
```

---

## ⚙️ Instalasi & Menjalankan

```bash
# 1. Clone repo
git clone https://github.com/username/quiz-app.git
cd quiz-app

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev

# 4. Build production
npm run build
```

Buka [http://localhost:5173](http://localhost:5173) di browser.

---

## 🗺️ Routing

| Route | Halaman | Akses |
|---|---|---|
| `/` | Redirect ke `/login` | Public |
| `/login` | Login | Public |
| `/register` | Register | Public |
| `/quiz` | Halaman kuis | Protected |
| `/result` | Hasil kuis | Protected |

---

## 💾 localStorage Schema

| Key | Isi | Kapan dihapus |
|---|---|---|
| `quizapp_users` | Array semua user terdaftar | Tidak pernah |
| `quizapp_session` | User yang sedang login | Saat logout |
| `quizapp_state` | Progress kuis aktif | Saat kuis selesai / mulai baru |
| `quizapp_result` | Hasil kuis terakhir | Saat mulai kuis baru / logout |

---

## 🔄 Mekanisme Resume Kuis

Saat browser ditutup di tengah kuis, state tersimpan otomatis ke `quizapp_state` termasuk `startedAt` (Unix timestamp). Ketika app dibuka kembali:

```
timeLeft = totalDuration - (Date.now() - startedAt)
```

Jika `timeLeft > 0` → tampilkan modal konfirmasi resume.  
Jika `timeLeft <= 0` → langsung redirect ke hasil.

---

## 📸 Screenshots

> _Tambahkan screenshot aplikasi di sini_

---

## 👤 Author

**Nama kamu** — [GitHub](https://github.com/username)
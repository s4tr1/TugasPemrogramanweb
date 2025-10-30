# 🏠 Breeze Property - Fetch API Integration

## 📋 Ringkasan Proyek

**Breeze Property** adalah website real estate modern yang mengintegrasikan **Fetch API** untuk menampilkan data properti secara dinamis dari API eksternal.

---

## 🎯 Fitur Utama

### ✅ Yang Sudah Diimplementasikan:

1. **Fetch API dengan Async/Await**
   - Mengambil data dari JSONPlaceholder API
   - Error handling lengkap dengan try-catch
   - Loading state indicator
   
2. **Dynamic Content Rendering**
   - Data ditampilkan secara real-time di UI
   - Property cards dengan informasi lengkap (harga, lokasi, bed, bath, sqft)
   - Responsive design untuk semua device

3. **Interactive Features**
   - Filter buttons (All, Houses, Apartments, Villas)
   - Hover effects & transitions
   - Smooth scrolling

---

## 📂 Struktur File

```
breeze-property/
├── index.html              # File HTML utama (UPDATED)
├── js/
│   └── properties.js       # Fetch API logic (BARU)
├── src/
│   ├── main.css           # Tailwind source
│   └── output.css         # Compiled Tailwind
└── image/
    └── (gambar properti)
```

---

## 🔌 API yang Digunakan

### **JSONPlaceholder Photos API**
- **Endpoint**: `https://jsonplaceholder.typicode.com/photos`
- **Method**: GET
- **Alasan Pemilihan**:
  - ✅ **Gratis** dan tidak perlu API key
  - ✅ **Reliabel** dan stabil untuk pembelajaran
  - ✅ Menyediakan gambar thumbnail yang cocok untuk property listings
  - ✅ Data JSON yang mudah di-parse

### Response Example:
```json
{
  "albumId": 1,
  "id": 1,
  "title": "accusamus beatae ad facilis cum similique qui sunt",
  "url": "https://via.placeholder.com/600/92c952",
  "thumbnailUrl": "https://via.placeholder.com/150/92c952"
}
```

---

## 🚀 Cara Menjalankan

### 1. Setup Project
```bash
# Clone atau copy semua file ke folder proyek
cd breeze-property

# Pastikan struktur folder sudah benar
breeze-property/
├── index.html
├── js/properties.js
└── src/output.css
```

### 2. Jalankan dengan Live Server
- Buka **index.html** menggunakan **Live Server** (VSCode Extension)
- Atau buka langsung di browser: `file:///path/to/index.html`

### 3. Test Fetch API
- Scroll ke section **"Live Property Listings"**
- Pastikan data muncul (6 property cards)
- Coba filter buttons

---

## 💻 Penjelasan Kode (untuk Demo)

### A. Async/Await Implementation

```javascript
async function fetchProperties() {
  try {
    // 1. FETCH data dari API
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/photos?_limit=6'
    );

    // 2. CEK status response
    if (!response.ok) {
      throw new Error(`HTTP Error! Status: ${response.status}`);
    }

    // 3. PARSE JSON
    const data = await response.json();

    // 4. RENDER ke UI
    renderProperties(data);

  } catch (error) {
    // 5. ERROR HANDLING
    console.error('Error:', error);
    showError(error.message);
  }
}
```

**Penjelasan:**
- `async`: Membuat fungsi asynchronous
- `await`: Menunggu promise selesai
- `response.ok`: Cek HTTP status (200-299)
- `try-catch`: Menangkap error

---

### B. Dynamic Rendering

```javascript
function renderProperties(properties) {
  const container = document.getElementById('properties-container');
  container.innerHTML = ''; // Clear old data

  properties.forEach((property, index) => {
    // Buat card element
    const card = document.createElement('div');
    card.className = 'bg-white rounded-lg shadow-lg...';
    
    // Set innerHTML dengan data dari API
    card.innerHTML = `
      <img src="${property.thumbnailUrl}">
      <h3>${property.title}</h3>
      <p>$${prices[index]}</p>
    `;
    
    // Append ke container
    container.appendChild(card);
  });
}
```

**Penjelasan:**
- `forEach`: Loop setiap data
- `createElement`: Buat element baru
- `innerHTML`: Set konten HTML
- `appendChild`: Tambahkan ke DOM

---

### C. Error Handling

```javascript
// State Management
const loadingEl = document.getElementById('loading');
const errorEl = document.getElementById('error');

// Show Loading
loadingEl.classList.remove('hidden');

// Show Error
if (error) {
  loadingEl.classList.add('hidden');
  errorEl.classList.remove('hidden');
  errorEl.textContent = error.message;
}
```

---

## 🎤 Skenario Demo Presentasi

### 1. **Pengenalan (1 menit)**
> "Saya akan demonstrasi implementasi Fetch API pada proyek Breeze Property, sebuah website real estate."

### 2. **Tampilkan Website (2 menit)**
- Scroll ke section **Live Property Listings**
- Tunjukkan loading indicator
- Tunjukkan 6 property cards yang muncul
- Klik filter buttons

### 3. **Explain API (2 menit)**
> "Saya menggunakan JSONPlaceholder API karena:
> - Gratis dan tidak perlu API key
> - Data stabil dan reliabel
> - Cocok untuk demo real estate listings"

Tunjukkan di browser: `https://jsonplaceholder.typicode.com/photos?_limit=6`

### 4. **Explain Code (3 menit)**

**Buka properties.js**, jelaskan:

```javascript
// 1. ASYNC/AWAIT
async function fetchProperties() { ... }

// 2. FETCH API
const response = await fetch(URL);

// 3. ERROR HANDLING
if (!response.ok) throw new Error(...);

// 4. PARSE JSON
const data = await response.json();

// 5. RENDER UI
renderProperties(data);
```

### 5. **Tunjukkan Error Handling (1 menit)**
- Matikan internet / ubah URL jadi salah
- Tunjukkan error message muncul

### 6. **Q&A (1 menit)**

---

## 📊 Kriteria Penilaian

| Kriteria | Bobot | Penjelasan |
|----------|-------|------------|
| **Codelab** | 10% | ✅ Implementasi sesuai modul |
| **Kesesuaian fitur** | 10% | ✅ Fetch + render dinamis |
| **Async/await** | 50% | ✅ Implementasi lengkap |
| **API sesuai tema** | 10% | ✅ Property listings |
| **Ketepatan output** | 30% | ✅ Data tampil di UI |
| **Kemampuan explain** | 30% | 📝 Siap presentasi |
| **Jawab pertanyaan** | 30% | 📝 Pahami konsep |

---

## 🔧 Troubleshooting

### Problem 1: Data tidak muncul
**Solusi:**
- Cek Console (F12) untuk error
- Pastikan internet aktif
- Cek path file `js/properties.js` sudah benar

### Problem 2: CORS Error
**Solusi:**
- Gunakan Live Server (bukan buka file langsung)
- JSONPlaceholder sudah support CORS

### Problem 3: Loading terus-menerus
**Solusi:**
- Cek Console untuk error
- Pastikan endpoint API benar

---

## 🎓 Pertanyaan yang Mungkin Ditanya

### Q1: Kenapa pakai JSONPlaceholder, bukan Real Estate API?
**A:** Real Estate API berbayar dan butuh API key yang ribet. JSONPlaceholder gratis, mudah, dan sudah cukup untuk demo Fetch API.

### Q2: Apa bedanya Async/Await dengan Promise?
**A:** Async/await adalah syntactic sugar dari Promise. Lebih readable dan mudah error handling.

### Q3: Kenapa pakai try-catch?
**A:** Untuk menangkap error dari fetch yang mungkin gagal (network error, server down, dll).

### Q4: Bisa pakai method POST/PUT/DELETE?
**A:** Bisa, tapi tugas hanya butuh GET. JSONPlaceholder support semua method untuk testing.

### Q5: Gimana cara ganti API ke real estate API?
**A:** Tinggal ganti endpoint URL di `API_CONFIG` dan sesuaikan response parsing.

---

## 📝 Next Steps (Improvement)

1. **Pagination** - Tambah load more button
2. **Search** - Filter by keyword
3. **Real API** - Integrasi RapidAPI Real Estate
4. **Caching** - Simpan data di localStorage
5. **Detail Page** - Modal untuk detail properti

---

## 👨‍💻 Credit

**Developer:** [Nama Anda]  
**NIM:** [NIM Anda]  
**Kelas:** [Kelas Anda]  
**Mata Kuliah:** Pemrograman Web  
**Modul:** 3 - Fetch API

---

## 📧 Contact

Jika ada pertanyaan, hubungi:
- Email: [email@example.com]
- GitHub: [github.com/username]

---

**© 2025 Breeze Property - All Rights Reserved**
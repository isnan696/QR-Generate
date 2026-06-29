# Manual Test Cases

**Project:** QR Generator Pro  
**Version:** 1.0.0  
**Tester:** Ahmad Isnan Wahyudi

## Test Summary

| ID | Scenario | Priority | Status |
|----|----------|----------|--------|
| TC-001 | Generate QR dari URL valid | High | Not Tested |
| TC-002 | Generate QR dari plain text | High | Not Tested |
| TC-003 | Validasi input kosong | High | Not Tested |
| TC-004 | Copy Text setelah QR dibuat | Medium | Not Tested |
| TC-005 | Download PNG setelah QR dibuat | High | Not Tested |
| TC-006 | Clear input dan QR preview | Medium | Not Tested |
| TC-007 | Layout desktop | Medium | Not Tested |
| TC-008 | Layout mobile | Medium | Not Tested |
| TC-009 | Keyboard navigation | Medium | Not Tested |
| TC-010 | Console error check | High | Not Tested |

---

## TC-001 Generate QR dari URL valid

**Precondition:** Aplikasi terbuka di browser.

**Steps:**
1. Masukkan `https://github.com` pada textarea.
2. Klik tombol `Generate`.

**Expected Result:**
- QR Code tampil pada panel preview.
- Tombol `Copy Text` aktif.
- Tombol `Download PNG` aktif.
- Toast sukses muncul.

---

## TC-002 Generate QR dari plain text

**Precondition:** Aplikasi terbuka di browser.

**Steps:**
1. Masukkan `Halo Dunia` pada textarea.
2. Klik tombol `Generate`.

**Expected Result:**
- QR Code tampil pada panel preview.
- Helper text menampilkan plain text.
- Tombol aksi aktif.

---

## TC-003 Validasi input kosong

**Precondition:** Textarea kosong.

**Steps:**
1. Klik tombol `Generate` tanpa mengisi textarea.

**Expected Result:**
- QR Code tidak dibuat.
- Toast error muncul.
- Fokus tetap pada textarea.

---

## TC-004 Copy Text setelah QR dibuat

**Precondition:** QR Code sudah dibuat.

**Steps:**
1. Klik tombol `Copy Text`.
2. Paste hasil copy ke editor teks.

**Expected Result:**
- Teks yang dipaste sama dengan input terakhir.
- Toast sukses muncul.

---

## TC-005 Download PNG setelah QR dibuat

**Precondition:** QR Code sudah dibuat.

**Steps:**
1. Klik tombol `Download PNG`.

**Expected Result:**
- File `qr-code.png` terunduh.
- File dapat dibuka sebagai gambar PNG.

---

## TC-006 Clear input dan QR preview

**Precondition:** QR Code sudah dibuat.

**Steps:**
1. Klik tombol `Clear`.

**Expected Result:**
- Textarea kosong.
- QR Code hilang.
- Empty state tampil kembali.
- Tombol `Copy Text` dan `Download PNG` nonaktif.

---

## TC-007 Layout desktop

**Viewport:** Minimal 1024px.

**Expected Result:**
- Form dan preview tampil dua kolom.
- Tidak ada elemen yang saling menimpa.
- Tidak ada horizontal scroll.

---

## TC-008 Layout mobile

**Viewport:** Lebar kurang dari 768px.

**Expected Result:**
- Form dan preview tersusun satu kolom.
- Tombol aksi tersusun rapi.
- Tidak ada horizontal scroll.

---

## TC-009 Keyboard navigation

**Steps:**
1. Gunakan tombol `Tab` dari awal halaman.
2. Pastikan semua input dan tombol bisa difokuskan.
3. Tekan `Enter` pada tombol Generate.

**Expected Result:**
- Focus state terlihat jelas.
- Aplikasi tetap bisa digunakan tanpa mouse.

---

## TC-010 Console error check

**Steps:**
1. Buka Developer Tools.
2. Gunakan fitur generate, copy, clear, dan download.

**Expected Result:**
- Tidak ada error JavaScript pada console.

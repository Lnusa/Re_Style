document.addEventListener("DOMContentLoaded", function () {
  const btnFilter = document.getElementById("btn-proses-filter");
  const hasilRekomendasiBox = document.getElementById("hasil-rekomendasi");

  if (btnFilter) {
    btnFilter.addEventListener("click", function () {
      // Ambil nilai dari dropdown filter
      const tipe = document.getElementById("filter-tipe").value;
      const warna = document.getElementById("filter-warna").value;
      const bahan = document.getElementById("filter-bahan").value;

      // Elemen penampung hasil perubahan teks/gambar
      const resNama = document.getElementById("rekomendasi-nama-baju");
      const resBawahan = document.getElementById("rekomendasi-bawahan");
      const resAksesoris = document.getElementById("rekomendasi-aksesoris");
      const resTeks = document.getElementById("rekomendasi-teks-panduan");
      const resGambar = document.getElementById("rekomendasi-gambar");

      // Logika Penentuan Rekomendasi Gaya (Sederhana & Efektif untuk Tugas)
      if (tipe === "sweater" || (warna === "navy" && bahan === "wool")) {
        resNama.innerText = "Gaya Layering Modern (Sweater Wool)";
        resBawahan.innerText = "Chino Pants Krem / Loose Jeans Levi's Bekas";
        resAksesoris.innerText =
          "Sling Bag Kulit Lokal & Sepatu Sneakers Putih";
        resTeks.innerText =
          "Karena bahan kainmu berjenis Wool/Rajut, padukan dengan kemeja putih sebagai dalaman. Biarkan bagian ujung bawah kemeja dan kerahnya terlihat keluar untuk menciptakan struktur pakaian yang bervolume namun tetap santai.";
        resGambar.innerHTML = `<img src="assets/sweater-combo.png" alt="Sweater Style" class="katalog-img" style="object-fit: contain; width:100%; height:100%;">`;
      } else if (tipe === "kemeja" || warna === "hijau") {
        resNama.innerText = "Gaya Eco-Earth Casual (Kemeja Emerald)";
        resBawahan.innerText = "Celana Kulot Hitam / Rok Plisket Broken White";
        resAksesoris.innerText =
          "Totebag Kanvas Ramah Lingkungan & Sandal Slip-on";
        resTeks.innerText =
          "Warna hijau emerald sangat membumi jika dipadukan dengan katun ringan. Gunakan kemeja sebagai outer luar dengan dalaman kaos polos putih untuk memberikan impresi gaya smart-casual yang segar.";
        resGambar.innerHTML = `<div style="background-color: #2d6a4f; width:100%; height:100%; border-radius:8px;"></div>`;
      } else {
        // Default jika memilih acak atau kombinasi kaos umum
        resNama.innerText = "Gaya Minimalis Streetwear (Kaos Polos)";
        resBawahan.innerText = "Cargo Pants Hitam atau High-Waist Jeans";
        resAksesoris.innerText = "Topi Beanie Rajut & Jam Tangan Tali Kanvas";
        resTeks.innerText =
          "Gaya kasual abadi. Selipkan bagian bawah kaosmu ke dalam celana (tuck-in) dan gunakan ikat pinggang minimalis untuk mempertegas garis pinggang agar siluet tubuh terlihat rapi.";
        resGambar.innerHTML = `<div style="background-color: #333; width:100%; height:100%; border-radius:8px;"></div>`;
      }

      // Munculkan kotak hasil filter yang tadinya disembunyikan
      hasilRekomendasiBox.classList.remove("d-none");

      // Berikan efek otomatis scroll ke arah hasil kotak rekomendasi agar pengguna tahu filternya berhasil
      hasilRekomendasiBox.scrollIntoView({ behavior: "smooth" });
    });
  }
});

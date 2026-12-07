document.addEventListener("DOMContentLoaded", function () {
  const kontenTahun = {
    "1951":
      "Pada hari Jumat, 21 Maret 1951, para pejuang mengajukan kepada parlemen agar mereka diberikan tempat untuk belajar yang memiliki sistem pendidikan dan guru-guru asli Indonesia, karena sebelumnya mereka belajar di SMA VHC pimpinan Hr. Bruyn di Jl. Diponegoro yang memiliki sistem dan guru Belanda. Permintaan tersebut disertai ancaman bahwa mereka akan mengadakan demonstrasi di dalam kota jika permintaan mereka tidak dipenuhi. Akhirnya parlemen menyetujui permintaan tersebut, dan memberitan tempat eks-rehabilitasi tawanan perang yang terletak di Gang Batoe untuk dijadikan tempat belajar. Sejak saat itulah sekolah ini disebut dengan nama SMA Gang Batu yang terdiri dari bagian A, B, dan bagian C.",
    "1954":
      "Pada tahun 1954, Presiden Republik Indonesia Soekarno menghadiahkan sebuah bangunan yang sudah dibangun sejak 1953 yang terletak di Jalan Setiabudi II, Jakarta yang dilengkapi dengan laboratorium karena prestasinya yang begitu banyak. Kemudian bangunan tersebut menjadi SMA Gang Batu bagian B, kini dikenal sebagai SMA Negeri 3 Jakarta, dan bagian A menjadi SMA Negeri 7 Jakarta, serta bagian C menjadi SMA Negeri 4 Jakarta Gang Batu.",
    "1964":
      "Pada tahun 1964 SMA Gang Batu berganti nama menjadi SMA Negeri 4 Jakarta, pada saat itulah lahir lambang SMA Negeri 4 yaitu: Suddharma Pundarika yang diciptakan oleh Bapak Muharam guru menggambar dan Bapak Amin Situmeang (Bapak Ronggur). Lambang tersebut saat ini diabadikan dan dipakai sebagai lambang resmi Sekolah dan merupakan kebanggaan tersendiri bagi Keluarga Besar SMA Negeri 4 Jakarta."
  };

  const tombolTahun = document.querySelectorAll(".tombol-tahun");
  const isiSejarah = document.getElementById("isiSejarah");
  const lencanaTahunIsi = document.getElementById("lencanaTahunIsi");

  tombolTahun.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      const tahun = this.getAttribute("data-tahun");
      tombolTahun.forEach(function (btn) {
        btn.classList.remove("aktif");
      });
      this.classList.add("aktif");

      if (lencanaTahunIsi) {
        lencanaTahunIsi.textContent = tahun;
      }
      if (isiSejarah && kontenTahun[tahun]) {
        isiSejarah.innerHTML = `<p>${kontenTahun[tahun]}</p>`;
      }
    });
  });

  // Sinkronkan status aktif menu kiri saat halaman di-scroll
  const itemMenu = document.querySelectorAll(".item-menu");
  const bagianProfil = document.querySelectorAll(".bagian-profil[id]");

  function perbaruiMenuAktif() {
    const posisi = window.scrollY + 120;
    let idAktif = "";

    bagianProfil.forEach(function (bagian) {
      const atas = bagian.offsetTop;
      const bawah = atas + bagian.offsetHeight;
      if (posisi >= atas && posisi < bawah) {
        idAktif = bagian.getAttribute("id");
      }
    });

    itemMenu.forEach(function (link) {
      link.classList.remove("aktif");
      if (link.getAttribute("href") === "#" + idAktif) {
        link.classList.add("aktif");
      }
    });
  }

  window.addEventListener("scroll", perbaruiMenuAktif, { passive: true });
  perbaruiMenuAktif();

  // Animasi scroll halus sekali saja (teks selalu terlihat)
  const daftarItemMisi = document.querySelectorAll(".daftar-misi li");

  bagianProfil.forEach(function (bagian) {
    bagian.classList.add("animasi-gulir");
  });

  daftarItemMisi.forEach(function (item, indeks) {
    item.classList.add("animasi-item-gulir");
    item.style.animationDelay = `${Math.min(indeks * 50, 250)}ms`;
  });

  function picuAnimasiSekali(elemen) {
    if (elemen.dataset.sudahMuncul === "true") return;
    elemen.dataset.sudahMuncul = "true";
    elemen.classList.add("muncul-sekali");

    elemen.querySelectorAll(".animasi-item-gulir").forEach(function (anak) {
      if (anak.dataset.sudahMuncul !== "true") {
        anak.dataset.sudahMuncul = "true";
        anak.classList.add("muncul-sekali");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const pengamatSekali = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            picuAnimasiSekali(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.01
      }
    );

    bagianProfil.forEach(function (bagian) {
      const posisi = bagian.getBoundingClientRect();
      if (posisi.top < window.innerHeight && posisi.bottom > 0) {
        picuAnimasiSekali(bagian);
      } else {
        pengamatSekali.observe(bagian);
      }
    });
  } else {
    bagianProfil.forEach(picuAnimasiSekali);
  }
});
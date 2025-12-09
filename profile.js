// ============================
// DATA PROFIL DINAMIS
// ============================
const dataProfil = {
  nama: "I Ketut Edy Gunawan",
  prodi: "S1 Terapan Teknologi Rekayasa Perangkat Lunak. Teknologi Informasi",
  kampus: "Politeknik Negeri Bali",
  motivasi: "Saya memiliki ketertarikan kuat pada dunia teknologi, terutama dalam pengembangan website, eksplorasi solusi digital, dan pembelajaran teknologi baru. Saya senang menciptakan sesuatu yang bermanfaat, memecahkan masalah melalui pendekatan kreatif, serta terus mengembangkan keterampilan agar dapat berkontribusi pada inovasi di bidang rekayasa perangkat lunak. Selain itu, saya juga menikmati kegiatan fotografi, editing, desain grafis, dan pengembangan game sebagai cara untuk mengekspresikan kreativitas visual dan memperluas kemampuan dalam produksi konten digital.",
  minat: "Saya memiliki minat untuk menjadi Ketua Umum dari organisasi Unit Kegiatan Mahasiswa Computer Club dan menjadi Koordinator Tingkat Kelas A TRPL 2025 sampai 8 Semester. Saya memiliki bakat di bidang public speaking, publikasi, dokumentasi, dan desain (PDD), serta saya jago dalam bermain game Play Station dan XBOX."
};

document.getElementById("nama").innerText = "";
document.getElementById("prodi").innerText = "";
document.getElementById("kampus").innerText = dataProfil.kampus;
document.getElementById("motivasi").innerText = dataProfil.motivasi;
document.getElementById("minat").innerText = dataProfil.minat;


// ============================
// EFEK TYPING UNTUK NAMA & PRODI
// ============================
function typingEffect(element, text, speed = 80) {
  let i = 0;
  function ketik() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(ketik, speed);
    }
  }
  ketik();
}

typingEffect(document.getElementById("nama"), dataProfil.nama, 90);
setTimeout(() => {
  typingEffect(document.getElementById("prodi"), dataProfil.prodi, 40);
}, 1200);


// ============================
// ANIMASI MUNCUL PER SECTION SAAT SCROLL
// ============================
const sections = document.querySelectorAll(".cv-section");

const cvObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("muncul");
    }
  });
}, {
  threshold: 0.2
});

sections.forEach(section => {
  cvObserver.observe(section);
});


// ============================
// HIGHLIGHT SKILL SAAT HOVER
// ============================
const skills = document.querySelectorAll(".skill-list li");

skills.forEach(skill => {
  skill.addEventListener("mouseover", () => {
    skill.style.color = "#004aad";
    skill.style.transform = "translateX(8px)";
    skill.style.transition = "0.3s";
  });

  skill.addEventListener("mouseout", () => {
    skill.style.color = "#000";
    skill.style.transform = "translateX(0)";
  });
});


// ============================
// FOTO PROFIL ZOOM HALUS SAAT HOVER
// ============================
const foto = document.querySelector(".cv-photo");

foto.addEventListener("mouseover", () => {
  foto.style.transform = "scale(1.08)";
  foto.style.transition = "0.4s";
});

foto.addEventListener("mouseout", () => {
  foto.style.transform = "scale(1)";
});


// ============================
// PROTEKSI RINGAN (OPSIONAL / EDUKATIF)
// ============================
document.addEventListener("contextmenu", function (e) {
  e.preventDefault();
});

document.addEventListener("keydown", function (e) {
  if (e.key === "F12" || (e.ctrlKey && e.shiftKey && e.key === "I")) {
    e.preventDefault();
  }
});

// ============================
// AUTO HIDE NAVBAR SAAT SCROLL
// ============================

let lastScroll = 0;
const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {
  let currentScroll = window.pageYOffset;

  if (currentScroll > lastScroll) {
    navbar.style.top = "-100px";
  } else {
    navbar.style.top = "0";
  }

  lastScroll = currentScroll;
});


// ============================
// MENU AKTIF BERDASARKAN SCROLL
// ============================

const menuLinks = document.querySelectorAll("nav ul li a");
const sectionScroll = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let scrollPos = window.scrollY + 150;

  sectionScroll.forEach(section => {
    if (
      scrollPos >= section.offsetTop &&
      scrollPos < section.offsetTop + section.offsetHeight
    ) {
      menuLinks.forEach(link => link.classList.remove("active"));
      const id = section.getAttribute("id");

      const activeLink = document.querySelector(`nav a[href*="${id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
});


// ============================
// SMOOTH SCROLL HALUS
// ============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});


// ============================
// TOMBOL BACK TO TOP
// ============================

const backTop = document.createElement("button");
backTop.innerHTML = "⬆";
backTop.style.position = "fixed";
backTop.style.bottom = "30px";
backTop.style.right = "30px";
backTop.style.padding = "10px 15px";
backTop.style.fontSize = "18px";
backTop.style.borderRadius = "50%";
backTop.style.border = "none";
backTop.style.cursor = "pointer";
backTop.style.display = "none";
backTop.style.zIndex = "999";
document.body.appendChild(backTop);

window.addEventListener("scroll", () => {
  backTop.style.display = window.scrollY > 300 ? "block" : "none";
});

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


// ============================
// HAMBURGER MENU OTOMATIS (HP)
// ============================

const menu = document.querySelector("nav ul");
const burger = document.createElement("div");

burger.innerHTML = "☰";
burger.style.fontSize = "26px";
burger.style.cursor = "pointer";
burger.style.display = "none";
burger.style.userSelect = "none";

navbar.appendChild(burger);

burger.addEventListener("click", () => {
  menu.classList.toggle("show");
});

// RESPONSIVE CHECK
function cekUkuran() {
  if (window.innerWidth <= 768) {
    burger.style.display = "block";
    menu.style.display = "none";
  } else {
    burger.style.display = "none";
    menu.style.display = "flex";
  }
}

window.addEventListener("resize", cekUkuran);
cekUkuran();

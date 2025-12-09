// ============================
// NAVBAR ACTIVE SAAT DIKLIK
// ============================
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {
  link.addEventListener("click", function () {
    navLinks.forEach(l => l.classList.remove("active"));
    this.classList.add("active");
  });
});

// ============================
// SMOOTH SCROLL UNTUK LINK
// ============================
document.querySelectorAll("a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({
        behavior: "smooth"
      });
  });
});

// ============================
// ANIMASI SAAT SCROLL
// ============================
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("muncul");
    }
  });
});

document.querySelectorAll(".hero, .content").forEach(section => {
  observer.observe(section);
});

// ============================
// TOMBOL SCROLL KE ATAS
// ============================
const scrollBtn = document.createElement("button");
scrollBtn.innerHTML = "⬆";
scrollBtn.id = "scrollTopBtn";
document.body.appendChild(scrollBtn);

scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "30px";
scrollBtn.style.right = "30px";
scrollBtn.style.padding = "10px 15px";
scrollBtn.style.fontSize = "18px";
scrollBtn.style.borderRadius = "50%";
scrollBtn.style.border = "none";
scrollBtn.style.cursor = "pointer";
scrollBtn.style.display = "none";
scrollBtn.style.background = "#007bff";
scrollBtn.style.color = "white";
scrollBtn.style.zIndex = "1000";

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ============================
// EFEK HOVER GAMBAR
// ============================
const images = document.querySelectorAll("img");

images.forEach(img => {
  img.addEventListener("mouseover", () => {
    img.style.transform = "scale(1.05)";
    img.style.transition = "0.3s ease";
  });

  img.addEventListener("mouseout", () => {
    img.style.transform = "scale(1)";
  });
});

// ============================
// ANIMASI KHUSUS PROJECT SAAT SCROLL
// ============================
const projectCards = document.querySelectorAll(".project-card");

const projectObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("muncul");
    }
  });
});

projectCards.forEach(card => {
  projectObserver.observe(card);
});


// ============================
// FILTER PROJECT
// ============================
const filterBtns = document.querySelectorAll(".filter button");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      if (filter === "all" || card.dataset.category === filter) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });

    // aktif button
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  });
});


// ============================
// POPUP PREVIEW PROJECT
// ============================
const popup = document.createElement("div");
popup.id = "popupProject";
document.body.appendChild(popup);

popup.style.position = "fixed";
popup.style.top = "0";
popup.style.left = "0";
popup.style.width = "100%";
popup.style.height = "100%";
popup.style.background = "rgba(0,0,0,0.7)";
popup.style.display = "none";
popup.style.justifyContent = "center";
popup.style.alignItems = "center";
popup.style.zIndex = "2000";

popup.innerHTML = `
  <div style="background:white; padding:25px; max-width:400px; border-radius:12px; text-align:center; position:relative;">
    <span id="closePopup" style="position:absolute; top:10px; right:15px; cursor:pointer; font-size:20px;">✖</span>
    <img id="popupImg" style="width:100%; border-radius:10px;">
    <h3 id="popupTitle"></h3>
    <p id="popupDesc"></p>
  </div>
`;

const popupImg = document.getElementById("popupImg");
const popupTitle = document.getElementById("popupTitle");
const popupDesc = document.getElementById("popupDesc");
const closePopup = document.getElementById("closePopup");

projectCards.forEach(card => {
  card.addEventListener("click", () => {
    popup.style.display = "flex";
    popupImg.src = card.querySelector("img").src;
    popupTitle.innerText = card.querySelector("h3").innerText;
    popupDesc.innerText = card.querySelector("p").innerText;
  });
});

closePopup.addEventListener("click", () => {
  popup.style.display = "none";
});


// ============================
// HOVER EFEK KHUSUS PROJECT
// ============================
projectCards.forEach(card => {
  card.addEventListener("mouseover", () => {
    card.style.transform = "scale(1.05)";
    card.style.transition = "0.3s ease";
  });

  card.addEventListener("mouseout", () => {
    card.style.transform = "scale(1)";
  });
});

// ============================
// FOTO PROJECT BISA DIKLIK KE LINK
// ============================
const projectImages = document.querySelectorAll(".project-card img");

projectImages.forEach(img => {
  img.addEventListener("click", (e) => {
    e.stopPropagation(); // agar tidak bentrok dengan popup

    const card = img.closest(".project-card");
    const link = card.dataset.link;

    if (link) {
      window.open(link, "_https://www.kutarental.com/");
    } else {
      alert("Link project belum tersedia!");
    }
  });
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

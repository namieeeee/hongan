/* =========================
   THÔNG TIN CÁ NHÂN - SỬA TẠI ĐÂY
   Lưu ý: tháng trong eventDate dùng 0-11 (0 = tháng 1, 11 = tháng 12).
   ========================= */
const CONFIG = {
  graduateName: "TRẦN HỒNG ÂN",
  degree: "Tân Kỹ Sư · Ngành Kỹ Thuật Điện Tử",
  eventDate: new Date(2026, 11, 12, 8, 0, 0),
  venue: "TRƯỜNG ĐẠI HỌC SƯ PHẠM KỸ THUẬT",
  address: "Trường Đại học Sư Phạm Kỹ Thuật, Khu đô thị Đại học Đà Nẵng, Nam Kỳ Khởi Nghĩa, Ngũ Hành Sơn, Đà Nẵng",
  mapUrl: "https://maps.app.goo.gl/nBDzdGahedbYMWyKA"
};

const $ = (selector) => document.querySelector(selector);

function getGuestFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return (params.get("to") || params.get("guest") || "").trim();
}

// Đưa thông tin từ CONFIG lên thiệp
function fillInvitationDetails() {
  $("#coverName").textContent = CONFIG.graduateName;
  $("#graduateName").textContent = CONFIG.graduateName;
  $("#footerName").textContent = CONFIG.graduateName;
  $("#degree").textContent = CONFIG.degree;
  $("#venue").textContent = CONFIG.venue;
  $("#address").textContent = CONFIG.address;
  $("#mapLink").href = CONFIG.mapUrl;

  const d = CONFIG.eventDate;
  const dayStr = String(d.getDate()).padStart(2, "0");
  const monthNum = d.getMonth() + 1;
  const timeStr = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  const weekday = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(d);

  $("#dateDay").textContent = dayStr;
  $("#dateMonth").textContent = `Tháng ${String(monthNum).padStart(2, "0")}`;
  $("#dateYear").textContent = d.getFullYear();
  $("#dateWeekday").textContent = weekday;
  $("#eventTime").textContent = timeStr;
  $("#coverDate").textContent = `${dayStr} tháng ${monthNum}, ${d.getFullYear()} · Đà Nẵng`;

  const guest = getGuestFromUrl();
  if (guest) {
    const introGuestEl = $("#introGuestTo");
    introGuestEl.textContent = "Thân gửi: ";
    const strong = document.createElement("strong");
    strong.textContent = guest;
    introGuestEl.appendChild(strong);

    $("#invitationLabel").textContent = `Vui mừng chào đón ${guest} đến chung vui`;
    $("#guestName").value = guest;
  }
}

// Toast nhẹ nhàng thay alert()
let toastTimer = null;
function showToast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove("show"), 2400);
}

// Nhạc nền
const music = $("#backgroundMusic");
const musicControl = $("#musicControl");
const musicStatus = $("#musicStatus");
let isOpened = false;

async function playMusic() {
  try {
    await music.play();
    musicControl.classList.add("playing");
    musicStatus.textContent = "Đang phát";
  } catch {
    musicStatus.textContent = "Chạm ♫ để phát";
  }
}

function pauseMusic() {
  music.pause();
  musicControl.classList.remove("playing");
  musicStatus.textContent = "Nhạc tắt";
}

// Chuyển cảnh mở phong bì mượt mà
async function handleOpenInvitation() {
  if (isOpened) return;
  isOpened = true;
  const envelope = $("#envelopeScene .envelope");
  envelope.classList.add("opened");
  await playMusic();

  window.setTimeout(() => {
    $("#intro").classList.add("leaving");
  }, 900);

  window.setTimeout(() => {
    $("#intro").classList.add("hidden");
    $("#invitation").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
    initReveal();
    startPetals();
  }, 1450);
}

$("#openInvitation").addEventListener("click", handleOpenInvitation);
$("#envelopeScene").addEventListener("click", handleOpenInvitation);
$("#envelopeScene").addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    handleOpenInvitation();
  }
});

$("#musicToggle").addEventListener("click", () => {
  if (music.paused) playMusic();
  else pauseMusic();
});

// Scroll reveal cho từng khối nội dung
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el) => io.observe(el));
}

// Đếm ngược đến ngày lễ
function updateCountdown() {
  const diff = CONFIG.eventDate.getTime() - Date.now();
  if (diff <= 0) {
    $("#countdown").innerHTML = "<p>Ngày đặc biệt đã đến! Chúc mừng Tân Kỹ Sư ♡</p>";
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  $("#days").textContent = days;
  $("#hours").textContent = String(hours).padStart(2, "0");
  $("#minutes").textContent = String(minutes).padStart(2, "0");
  $("#seconds").textContent = String(seconds).padStart(2, "0");
}

fillInvitationDetails();
updateCountdown();
window.setInterval(updateCountdown, 1000);

// Cánh hoa rơi thưa và nhẹ
let petalTimer;
function createPetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = ["✿", "❀", "·"][Math.floor(Math.random() * 3)];
  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.fontSize = `${10 + Math.random() * 10}px`;
  petal.style.setProperty("--drift", `${Math.random() * 140 - 70}px`);
  petal.style.animationDuration = `${10 + Math.random() * 8}s`;
  $("#petals").appendChild(petal);
  window.setTimeout(() => petal.remove(), 18500);
}

function startPetals() {
  if (petalTimer) return;
  for (let i = 0; i < 6; i++) window.setTimeout(createPetal, i * 260);
  petalTimer = window.setInterval(createPetal, 1200);
}

// Lightbox xem ảnh lớn
const lightbox = $("#lightbox");
const lightboxImg = $("#lightboxImg");
const lightboxCaption = $("#lightboxCaption");

document.querySelectorAll(".photo-card").forEach((card) => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img");
    if (!img || card.classList.contains("photo-placeholder")) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = card.dataset.caption || "";
    lightbox.classList.remove("hidden");
  });
});

function closeLightbox() {
  lightbox.classList.add("hidden");
}

$("#lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.classList.contains("hidden")) closeLightbox();
});

// Lưu bút (localStorage)
const PHOTO_STORAGE_LIMIT = 900000;
let selectedPhotoData = "";

$("#guestPhoto").addEventListener("change", (event) => {
  const file = event.target.files[0];
  selectedPhotoData = "";
  $("#photoPreview").innerHTML = "";
  $("#fileUploadLabel").textContent = "Đính kèm ảnh (tùy chọn)";
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    showToast("Vui lòng chọn tệp hình ảnh.");
    event.target.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    if (String(reader.result).length > PHOTO_STORAGE_LIMIT) {
      showToast("Ảnh hơi lớn, bạn hãy chọn ảnh nhỏ hơn nhé.");
      event.target.value = "";
      return;
    }
    selectedPhotoData = reader.result;
    $("#fileUploadLabel").textContent = `Đã chọn: ${file.name.slice(0, 22)}`;
    $("#photoPreview").innerHTML = `<img src="${selectedPhotoData}" alt="Ảnh xem trước">`;
  };
  reader.readAsDataURL(file);
});

function getWishes() {
  try { return JSON.parse(localStorage.getItem("graduationWishes") || "[]"); }
  catch { return []; }
}

function renderWishes() {
  const list = $("#wishesList");
  list.innerHTML = "";
  getWishes().slice().reverse().forEach((wish) => {
    const item = document.createElement("article");
    item.className = "wish-item";
    const name = document.createElement("strong");
    name.textContent = wish.name;
    const message = document.createElement("p");
    message.textContent = wish.message;
    item.append(name, message);
    if (wish.photo) {
      const img = document.createElement("img");
      img.src = wish.photo;
      img.alt = "Ảnh kỷ niệm được gửi";
      item.appendChild(img);
    }
    list.appendChild(item);
  });
}

$("#wishForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#guestName").value.trim();
  const message = $("#wishMessage").value.trim();
  if (!name || !message) return;
  const wishes = getWishes();
  wishes.push({ name, message, photo: selectedPhotoData, createdAt: new Date().toISOString() });
  try {
    localStorage.setItem("graduationWishes", JSON.stringify(wishes));
  } catch {
    showToast("Bộ nhớ trình duyệt đã đầy, thử gửi không kèm ảnh nhé.");
    return;
  }
  $("#wishForm").reset();
  selectedPhotoData = "";
  $("#photoPreview").innerHTML = "";
  $("#fileUploadLabel").textContent = "Đính kèm ảnh (tùy chọn)";
  renderWishes();
  showToast("Cảm ơn bạn đã gửi lời chúc! ♡");
});

renderWishes();

// Nút quay về đầu trang
window.addEventListener("scroll", () => {
  $("#backToTop").classList.toggle("show", window.scrollY > 450);
});
$("#backToTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

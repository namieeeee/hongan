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
const musicIcon = $("#musicIcon");
const musicStatus = $("#musicStatus");
let isOpened = false;

function syncMusicUI() {
  const isPlaying = !music.paused && !music.ended;
  musicControl.classList.toggle("playing", isPlaying);
  musicIcon.textContent = isPlaying ? "♫" : "✕";
  musicStatus.textContent = isPlaying ? "Đang phát · Tắt" : "Nhạc tắt · Bật";
}

async function playMusic() {
  try {
    await music.play();
    syncMusicUI();
  } catch {
    musicControl.classList.remove("playing");
    musicIcon.textContent = "♫";
    musicStatus.textContent = "Chạm để phát";
  }
}

function pauseMusic() {
  music.pause();
  syncMusicUI();
}

music.addEventListener("play", syncMusicUI);
music.addEventListener("pause", syncMusicUI);
music.addEventListener("ended", syncMusicUI);

musicControl.addEventListener("click", (e) => {
  e.stopPropagation();
  if (music.paused || music.ended) playMusic();
  else pauseMusic();
});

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

// =====================================================
// LƯU BÚT CHUNG QUA GOOGLE SHEETS (POLAROID WALL)
// =====================================================
const WISHES_API_URL = "https://script.google.com/macros/s/AKfycbzuJmar1BqFmacpySa62zYCqmnc5A_pGdrgFnkFQ_8jWdJRcLUmydbapM97sTxkglf7/exec";
const MAX_CELL_PHOTO_CHARS = 44000;
let selectedPhotoData = "";
let wishesCache = [];

// Tự động nén ảnh đính kèm để vừa giới hạn 50.000 ký tự/ô của Google Sheets
function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Không đọc được file ảnh"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("File không phải ảnh hợp lệ"));
      img.onload = () => {
        const maxSide = 420;
        let { width, height } = img;
        if (width > height && width > maxSide) {
          height = Math.round((height * maxSide) / width);
          width = maxSide;
        } else if (height >= width && height > maxSide) {
          width = Math.round((width * maxSide) / height);
          height = maxSide;
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#fffdf8";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        let quality = 0.68;
        let dataUrl = canvas.toDataURL("image/jpeg", quality);
        while (dataUrl.length > MAX_CELL_PHOTO_CHARS && quality > 0.25) {
          quality -= 0.1;
          dataUrl = canvas.toDataURL("image/jpeg", quality);
        }
        if (dataUrl.length > MAX_CELL_PHOTO_CHARS) {
          reject(new Error("Ảnh quá lớn sau khi nén"));
          return;
        }
        resolve(dataUrl);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

$("#guestPhoto").addEventListener("change", async (event) => {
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
  $("#fileUploadLabel").textContent = "Đang xử lý ảnh...";
  try {
    selectedPhotoData = await compressImageFile(file);
    $("#fileUploadLabel").textContent = `Đã chọn: ${file.name.slice(0, 20)}`;
    $("#photoPreview").innerHTML = `<img src="${selectedPhotoData}" alt="Ảnh xem trước">`;
  } catch {
    showToast("Không xử lý được ảnh này, bạn thử chọn ảnh khác nhé.");
    $("#fileUploadLabel").textContent = "Đính kèm ảnh (tùy chọn)";
    event.target.value = "";
  }
});

function createPolaroidCard(wish) {
  const item = document.createElement("article");
  item.className = "wish-item";

  const media = document.createElement("div");
  media.className = "wish-media";

  if (wish.photo && wish.photo.startsWith("data:image/")) {
    media.classList.add("has-photo");
    const img = document.createElement("img");
    img.src = wish.photo;
    img.alt = `Ảnh từ ${wish.name}`;
    img.loading = "lazy";
    media.appendChild(img);
    media.addEventListener("click", () => {
      lightboxImg.src = wish.photo;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = `${wish.name} — ${wish.message}`;
      lightbox.classList.remove("hidden");
    });
  } else {
    media.innerHTML = `
      <svg class="wish-heart" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
    `;
  }

  const name = document.createElement("strong");
  name.textContent = wish.name;

  const message = document.createElement("p");
  message.textContent = wish.message;

  item.append(media, name, message);

  if (wish.createdAt) {
    const time = document.createElement("span");
    time.className = "wish-time";
    time.textContent = wish.createdAt;
    item.appendChild(time);
  }

  return item;
}

function renderWishes(wishes) {
  const list = $("#wishesList");
  list.innerHTML = "";
  if (!wishes || wishes.length === 0) {
    list.innerHTML = `<p class="wishes-status">Chưa có lời chúc nào — hãy là người đầu tiên gửi lời chúc đến Hồng Ân nhé ♡</p>`;
    return;
  }
  wishes.slice().reverse().forEach((wish) => {
    list.appendChild(createPolaroidCard(wish));
  });
}

async function loadWishesFromSheet() {
  const list = $("#wishesList");
  list.innerHTML = `<p class="wishes-status">Đang tải lưu bút...</p>`;
  try {
    const res = await fetch(WISHES_API_URL, { method: "GET" });
    const data = await res.json();
    if (data && data.ok && Array.isArray(data.wishes)) {
      wishesCache = data.wishes;
      renderWishes(wishesCache);
    } else {
      throw new Error("Bad response");
    }
  } catch {
    list.innerHTML = `<p class="wishes-status">Chưa tải được lưu bút lúc này. Bạn thử tải lại trang nhé.</p>`;
  }
}

$("#wishForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = $("#guestName").value.trim();
  const message = $("#wishMessage").value.trim();
  if (!name || !message) return;

  const submitBtn = $("#wishForm button[type='submit']");
  const originalText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = "Đang gửi...";

  try {
    const res = await fetch(WISHES_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ name, message, photo: selectedPhotoData }),
    });
    const data = await res.json();
    if (!data || !data.ok) throw new Error(data?.error || "Lỗi gửi lưu bút");

    wishesCache.push({
      name,
      message,
      photo: selectedPhotoData,
      createdAt: data.createdAt || "Vừa xong",
    });
    renderWishes(wishesCache);

    $("#wishForm").reset();
    selectedPhotoData = "";
    $("#photoPreview").innerHTML = "";
    $("#fileUploadLabel").textContent = "Đính kèm ảnh (tùy chọn)";
    showToast("Đã gửi lời chúc lên lưu bút! ♡");
  } catch {
    showToast("Gửi chưa thành công, bạn thử lại giúp mình nhé.");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }
});

loadWishesFromSheet();

// Nút quay về đầu trang
window.addEventListener("scroll", () => {
  $("#backToTop").classList.toggle("show", window.scrollY > 450);
});
$("#backToTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

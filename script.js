/* =========================
   THÔNG TIN CÁ NHÂN - SỬA TẠI ĐÂY
   Lưu ý: tháng trong eventDate dùng 0-11 (0 = tháng 1, 11 = tháng 12).
   ========================= */
const CONFIG = {
  graduateName: "TRẦN HỒNG ÂN",
  degree: "TÂN KỸ SƯ · Ngành Kỹ Thuật Điện Tử",
  eventDate: new Date(2026, 11, 12, 8, 0, 0),
  venue: "TRƯỜNG ĐẠI HỌC SƯ PHẠM KỸ THUẬT",
  address: "Trường Đại học Sư Phạm Kỹ Thuật, Khu đô thị Đại học Đà Nẵng, Nam Kỳ Khởi Nghĩa, Ngũ Hành Sơn, Đà Nẵng",
  mapUrl: "https://maps.app.goo.gl/nBDzdGahedbYMWyKA"
};

const $ = (selector) => document.querySelector(selector);

// Lấy tên khách mời cá nhân hóa từ URL (?to=Ten+Khach)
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
  $("#dateDay").textContent = String(d.getDate()).padStart(2, "0");
  $("#dateMonth").textContent = `THÁNG ${String(d.getMonth() + 1).padStart(2, "0")}`;
  $("#dateYear").textContent = d.getFullYear();
  const weekday = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(d);
  $("#eventTime").textContent = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} · ${weekday}`;

  const guest = getGuestFromUrl();
  if (guest) {
    const introGuestEl = $("#introGuestTo");
    introGuestEl.textContent = "Thân gửi: ";
    const strong = document.createElement("strong");
    strong.textContent = guest;
    introGuestEl.appendChild(strong);

    $("#invitationLabel").textContent = `VUI MỪNG CHÀO ĐÓN ${guest.toUpperCase()} ĐẾN CHUNG VUI`;
    $("#guestName").value = guest;
  }
}

// Mở phong bì và bật nhạc sau thao tác người dùng
const music = $("#backgroundMusic");
const musicControl = $("#musicControl");
const musicStatus = $("#musicStatus");
let isOpened = false;

async function playMusic() {
  try {
    await music.play();
    musicControl.classList.add("playing");
    musicStatus.textContent = "Music on";
  } catch (error) {
    musicStatus.textContent = "Chạm ♫ để phát nhạc";
  }
}
function pauseMusic() {
  music.pause();
  musicControl.classList.remove("playing");
  musicStatus.textContent = "Music off";
}

async function handleOpenInvitation() {
  if (isOpened) return;
  isOpened = true;
  const envelope = $("#envelopeScene .envelope");
  envelope.classList.add("opened");
  await playMusic();
  window.setTimeout(() => {
    $("#intro").classList.add("hidden");
    $("#invitation").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
    startPetals();
  }, 1250);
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

// Đếm ngược đến ngày lễ
function updateCountdown() {
  const diff = CONFIG.eventDate.getTime() - Date.now();
  if (diff <= 0) {
    $("#countdown").innerHTML = "<p>Ngày đặc biệt đã đến! Chúc mừng tân kỹ sư ♡</p>";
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

// Cánh hoa rơi liên tục, giới hạn số lượng để tránh nặng máy
let petalTimer;
function createPetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = ["✿", "❀", "✧", "·"][Math.floor(Math.random() * 4)];
  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.fontSize = `${10 + Math.random() * 15}px`;
  petal.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
  petal.style.animationDuration = `${8 + Math.random() * 8}s`;
  $("#petals").appendChild(petal);
  window.setTimeout(() => petal.remove(), 17000);
}
function startPetals() {
  if (petalTimer) return;
  for (let i = 0; i < 12; i++) window.setTimeout(createPetal, i * 180);
  petalTimer = window.setInterval(createPetal, 650);
}

// Lưu bút demo bằng localStorage trên trình duyệt hiện tại
const PHOTO_STORAGE_LIMIT = 900000;
let selectedPhotoData = "";
$("#guestPhoto").addEventListener("change", (event) => {
  const file = event.target.files[0];
  selectedPhotoData = "";
  $("#photoPreview").innerHTML = "";
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    alert("Vui lòng chọn tệp hình ảnh.");
    event.target.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    if (String(reader.result).length > PHOTO_STORAGE_LIMIT) {
      alert("Ảnh hơi lớn cho bản demo. Bạn hãy chọn ảnh nhỏ hơn.");
      event.target.value = "";
      return;
    }
    selectedPhotoData = reader.result;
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
    alert("Bộ nhớ trình duyệt đã đầy. Hãy thử gửi lời chúc không kèm ảnh.");
    return;
  }
  $("#wishForm").reset();
  selectedPhotoData = "";
  $("#photoPreview").innerHTML = "";
  renderWishes();
  alert("Cảm ơn bạn đã gửi lời chúc! ♡");
});
renderWishes();

// Nút quay về đầu trang
window.addEventListener("scroll", () => {
  $("#backToTop").classList.toggle("show", window.scrollY > 500);
});
$("#backToTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

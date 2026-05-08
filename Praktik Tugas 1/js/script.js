// module;

// Fungsi untuk handle login
function handleLogin(event) {
  event.preventDefault(); // Mencegah form submit default

  // Ambil nilai dari input
  const emailInput = document.getElementById("email").value;
  const passwordInput = document.getElementById("password").value;

  // Validasi dengan data pengguna
  const user = dataPengguna.find((u) => u.email === emailInput && u.password === passwordInput);

  if (user) {
    // Login berhasil
    // Simpan data user ke localStorage
    localStorage.setItem("currentUser", JSON.stringify(user));

    // Alert sukses
    alert(`Login berhasil! Selamat datang, ${user.nama}`);

    // Redirect ke dashboard
    window.location.href = "dashboard.html";
  } else {
    // Login gagal
    alert("Email/password yang Anda masukkan salah");
  }
}

// Fungsi untuk membuka modal
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.style.display = "block";
}

// Fungsi untuk menutup modal
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.style.display = "none";
}

// Tutup modal jika klik di luar modal content
window.onclick = function (event) {
  if (event.target.classList.contains("modal")) {
    event.target.style.display = "none";
  }
};

// Handle Lupa Password
function handleLupaPassword(event) {
  event.preventDefault();

  const email = document.getElementById("emailReset").value;
  const user = dataPengguna.find((u) => u.email === email);

  if (user) {
    alert(`Link reset password telah dikirim ke ${email}`);
    closeModal("lupaPasswordModal");
    document.getElementById("lupaPasswordForm").reset();
  } else {
    alert("Email tidak terdaftar dalam sistem");
  }
}

// Handle Daftar
function handleDaftar(event) {
  event.preventDefault();

  const nama = document.getElementById("namaDaftar").value;
  const email = document.getElementById("emailDaftar").value;
  const password = document.getElementById("passwordDaftar").value;
  const role = document.getElementById("roleDaftar").value;

  // Cek apakah email sudah terdaftar
  const existingUser = dataPengguna.find((u) => u.email === email);

  if (existingUser) {
    alert("Email sudah terdaftar. Silakan gunakan email lain.");
  } else {
    // Simulasi pendaftaran berhasil
    alert(`Pendaftaran berhasil!\nNama: ${nama}\nEmail: ${email}\nRole: ${role}\n\nSilakan login dengan akun Anda.`);
    closeModal("daftarModal");
    document.getElementById("daftarForm").reset();
  }
}

// ... kode sebelumnya tetap ada ...

// Dashboard Functions
function checkLogin() {
  const currentUser = localStorage.getItem("currentUser");
  if (!currentUser) {
    alert("Anda harus login terlebih dahulu");
    window.location.href = "login.html";
    return false;
  }
  return true;
}

function displayGreeting() {
  const now = new Date();
  const hour = now.getHours();
  let greeting = "";

  // Pagi: 05:00 - 10:59
  // Siang: 11:00 - 14:59
  // Sore: 15:00 - 17:59
  // Malam: 18:00 - 04:59

  if (hour >= 5 && hour < 11) {
    greeting = "Selamat Pagi";
  } else if (hour >= 11 && hour < 15) {
    greeting = "Selamat Siang";
  } else if (hour >= 15 && hour < 18) {
    greeting = "Selamat Sore";
  } else {
    greeting = "Selamat Malam";
  }

  return greeting;
}

function displayUserInfo() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  return currentUser;
}

function navigateTo(page) {
  window.location.href = page;
}

function handleLogout() {
  const confirm = window.confirm("Apakah Anda yakin ingin logout?");
  if (confirm) {
    localStorage.removeItem("currentUser");
    alert("Anda telah logout. Terima kasih!");
    window.location.href = "login.html";
  }
}

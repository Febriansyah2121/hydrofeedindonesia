// ========== MOBILE MENU ==========
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

function toggleMenu() {
  mobileMenu.classList.toggle('open');
}
function closeMenu() {
  mobileMenu.classList.remove('open');
}
hamburger?.addEventListener('click', toggleMenu);
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

// ========== SMOOTH SCROLL ==========
document.getElementById('lihatProdukBtn')?.addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('produk').scrollIntoView({ behavior: 'smooth' });
});

// ========== DOWNLOAD BROSUR SIMULASI ==========
function downloadBrochure() {
  showToast('📥 Brosur HydroFeed Indonesia sedang diunduh...');
  const link = document.createElement('a');
  link.href = 'brosur.pdf';
  link.download = 'brosur.pdf';
  link.click();
}

document.getElementById('downloadBrosurHeroBtn')?.addEventListener('click', downloadBrochure);
document.getElementById('downloadBrosurBottomBtn')?.addEventListener('click', downloadBrochure);

// ========== TOAST ==========
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ========== ALERT MODAL ==========
function showAlertModal(message) {
  const modal = document.getElementById('alertModal');
  const msgSpan = document.getElementById('alertMessage');
  msgSpan.textContent = message;
  modal.style.display = 'flex';
}
function closeAlert() {
  document.getElementById('alertModal').style.display = 'none';
}

// ========== FORM VALIDASI + WA + GMAIL ==========
document.getElementById('contactForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const fullName = document.getElementById('fullName')?.value.trim();
  const email = document.getElementById('email')?.value.trim();
  const whatsapp = document.getElementById('whatsapp')?.value.trim();
  const product = document.getElementById('productInterest')?.value;
  const message = document.getElementById('message')?.value.trim();

  if (!fullName) return showAlertModal('❌ Nama lengkap harus diisi!');
  if (!email) return showAlertModal('❌ Email harus diisi!');
  if (!whatsapp) return showAlertModal('❌ Nomor WhatsApp harus diisi!');
  if (!message) return showAlertModal('❌ Pesan harus diisi!');
  if (!email.includes('@')) return showAlertModal('❌ Email tidak valid!');

  const pesanFormatted = `Halo HydroFeed Indonesia,%0A%0A*Nama:* ${fullName}%0A*Email:* ${email}%0A*WhatsApp:* ${whatsapp}%0A*Produk:* ${product || 'Tidak disebut'}%0A*Pesan:* ${message}%0A%0A-- Dikirim dari website HydroFeed`;

  const waNumber = '6281198765432';
  const waUrl = `https://wa.me/${waNumber}?text=${pesanFormatted}`;
  const mailtoLink = `mailto:info@hydrofeed.id?subject=Pesan dari ${fullName} - HydroFeed&body=${pesanFormatted.replace(/%0A/g, '\n')}`;

  window.open(waUrl, '_blank');
  window.open(mailtoLink, '_blank');

  document.getElementById('contactForm').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';
  showToast('✅ Pesan terkirim! Tim kami akan membalas via WhatsApp dalam 1x24 jam.');
});
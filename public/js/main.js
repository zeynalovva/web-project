// mobile dropdown
const menuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

if (menuBtn && mobileNav) {
  menuBtn.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
  });
}

const userMenuBtn = document.getElementById('userMenuBtn');
const userDropdown = document.getElementById('userDropdown');

if (userMenuBtn && userDropdown) {
  userMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    userDropdown.classList.toggle('active');
  });

  document.addEventListener('click', (e) => {
    if (!userDropdown.contains(e.target) && e.target !== userMenuBtn) {
      userDropdown.classList.remove('active');
    }
  });
}

// password match
const registerForm = document.querySelector('.auth-form[action="/register"]');

if (registerForm) {
  registerForm.addEventListener('submit', (e) => {
    const pw = registerForm.querySelector('#password');
    const cpw = registerForm.querySelector('#confirmPassword');
    if (pw && cpw && pw.value !== cpw.value) {
      e.preventDefault();
      cpw.style.borderColor = '#e53030';
      cpw.focus();
      // Show inline error
      let err = cpw.parentElement.querySelector('.form-error');
      if (!err) {
        err = document.createElement('span');
        err.className = 'form-error';
        err.textContent = 'Şifrələr uyğun gəlmir';
        cpw.parentElement.appendChild(err);
      }
    }
  });
}

// image sliding
const mainImg = document.getElementById('galleryMainImg');
const thumbs = document.querySelectorAll('.gallery__thumb');

if (mainImg && thumbs.length) {
  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const src = thumb.getAttribute('data-img');
      mainImg.src = src;
      thumbs.forEach((t) => t.classList.remove('gallery__thumb--active'));
      thumb.classList.add('gallery__thumb--active');
    });
  });
}

// phone number
const showPhoneBtn = document.getElementById('showPhoneBtn');
const sellerPhone = document.getElementById('sellerPhone');
const sellerPhoneFull = document.getElementById('sellerPhoneFull');

if (showPhoneBtn && sellerPhone && sellerPhoneFull) {
  showPhoneBtn.addEventListener('click', () => {
    sellerPhone.style.display = 'none';
    sellerPhoneFull.style.display = 'block';
  });
}

// image preview
const imageInput = document.getElementById('imageInput');
const imagePreview = document.getElementById('imagePreview');

if (imageInput && imagePreview) {
  imageInput.addEventListener('change', (e) => {
    imagePreview.innerHTML = '';
    const files = Array.from(e.target.files).slice(0, 10);

    files.forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = document.createElement('img');
        img.src = ev.target.result;
        img.classList.add('image-upload__thumb');
        img.alt = file.name;
        imagePreview.appendChild(img);
      };
      reader.readAsDataURL(file);
    });
  });
}


const createForm = document.getElementById('createAdForm');

if (createForm) {
  createForm.addEventListener('submit', (e) => {
    const requiredFields = createForm.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach((field) => {
      field.style.borderColor = '';
      if (!field.value.trim()) {
        field.style.borderColor = '#e53030';
        isValid = false;
      }
    });

    if (!isValid) {
      e.preventDefault();
      const firstInvalid = createForm.querySelector('[required][style*="border-color"]');
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstInvalid.focus();
      }
    }
  });
}

const modeToggle = document.getElementById('modeToggle');

modeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  // تغيير أيقونة الزر
  if(document.body.classList.contains('dark-mode')) {
    modeToggle.textContent = "🌙"; // Dark mode icon
  } else {
    modeToggle.textContent = "☀️"; // Light mode icon
  }
});




  const images = document.querySelectorAll('.property-img');
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImage = document.getElementById('lightboxImage');
  const closeBtn = document.getElementById('closeLightbox');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');

  let currentIndex = 0;
  const imgArray = Array.from(images).map(img => img.src);

  images.forEach((img, index) => {
    img.addEventListener('click', () => {
      currentIndex = index;
      lightboxImage.src = imgArray[currentIndex];
      lightbox.style.display = 'flex';
    });
  });

  closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
  });

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + imgArray.length) % imgArray.length;
    lightboxImage.src = imgArray[currentIndex];
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % imgArray.length;
    lightboxImage.src = imgArray[currentIndex];
  });

  // اغلاق عند الضغط على أي مكان خارج الصورة
  lightbox.addEventListener('click', e => {
    if(e.target === lightbox) lightbox.style.display = 'none';
  });


let btn=document.getElementById("topBtn")

window.onscroll=function(){

if(document.documentElement.scrollTop>200){

btn.style.display="block"

}else{

btn.style.display="none"

}

}

function topFunction(){

document.documentElement.scrollTop=0

}

function openTeamModal(img, name, desc) {
  document.getElementById("teamModal").style.display = "block";
  document.getElementById("modalImg").src = img;
  document.getElementById("modalName").innerText = name;
  document.getElementById("modalDesc").innerText = desc;
}

const form = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const dateInput = document.getElementById("date");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const phoneError = document.getElementById("phoneError");
const dateError = document.getElementById("dateError");
const messageError = document.getElementById("messageError");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  // تنظيف الأخطاء
  nameError.textContent = "";
  phoneError.textContent = "";
  dateError.textContent = "";
  messageError.textContent = "";

  let name = nameInput.value.trim();
  let email = emailInput.value.trim();
  let phone = phoneInput.value.trim();
  let date = dateInput.value;
  let message = messageInput.value.trim();

  // Name
  if (name === "") {
    nameError.textContent = "Please enter your name";
    return;
  }

  // 🔥 EMAIL (ALERT فقط)
  if (email === "") {
    alert("Please enter your email");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    alert("Email must contain @ and .");
    return;
  }

  // Phone
  if (phone === "") {
    phoneError.textContent = "Please enter your phone number";
    return;
  }

  if (phone.length !== 11 || isNaN(phone)) {
    phoneError.textContent = "Phone must be exactly 11 digits";
    return;
  }

  // Date
  if (date === "") {
    dateError.textContent = "Please select a date";
    return;
  }

  // Message
  if (message === "") {
    messageError.textContent = "Please enter your message";
    return;
  }

  alert("Message sent successfully!");
  form.reset();
});


  const propertyModal = document.getElementById('propertyLightboxModal');
  const propertyModalImg = document.getElementById('propertyLightboxImage');
  const propertyClose = document.getElementById('propertyCloseLightbox');
  const propertyNext = document.getElementById('propertyNext');
  const propertyPrev = document.getElementById('propertyPrev');

  const propertyImages = document.querySelectorAll('.property-img');
  let propertyIndex = 0;

  propertyImages.forEach((img, index) => {
    img.addEventListener('click', () => {
      propertyModal.style.display = 'flex';
      propertyModalImg.src = img.src;
      propertyIndex = index;
    });
  });

  propertyClose.addEventListener('click', () => {
    propertyModal.style.display = 'none';
  });

  propertyNext.addEventListener('click', () => {
    propertyIndex = (propertyIndex + 1) % propertyImages.length;
    propertyModalImg.src = propertyImages[propertyIndex].src;
  });

  propertyPrev.addEventListener('click', () => {
    propertyIndex = (propertyIndex - 1 + propertyImages.length) % propertyImages.length;
    propertyModalImg.src = propertyImages[propertyIndex].src;
  });



 


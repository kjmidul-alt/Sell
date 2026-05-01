// এলিমেন্টগুলো সিলেক্ট করা
const images = document.querySelectorAll('.photo-card img');
const popup = document.getElementById('imagePopup');
const bigImage = document.getElementById('bigImage');
const closeBtn = document.querySelector('.close');

// প্রতিটি ছবিতে ক্লিক করলে স্মুথলি ওপেন হবে
images.forEach(img => {
    img.addEventListener('click', () => {
        popup.style.display = "flex"; // ফ্লেক্স ব্যবহার করলে ছবি মাঝে থাকবে
        popup.style.opacity = "0"; // শুরুতে অদৃশ্য থাকবে
        bigImage.src = img.src;
        
        // এনিমেশন ইফেক্ট
        setTimeout(() => {
            popup.style.transition = "opacity 0.4s ease";
            popup.style.opacity = "1";
        }, 10);
    });
});

// পপআপ বন্ধ করার ফাংশন
const closePopup = () => {
    popup.style.opacity = "0";
    setTimeout(() => {
        popup.style.display = "none";
    }, 400); // এনিমেশন শেষ হওয়ার পর বন্ধ হবে
};

closeBtn.onclick = closePopup;

// পপআপের বাইরে ক্লিক করলে বন্ধ হবে
window.onclick = (event) => {
    if (event.target == popup) closePopup();
};

// কী-বোর্ড এর Escape বাটন টিপলেও বন্ধ হবে
window.addEventListener('keydown', (e) => {
    if (e.key === "Escape") closePopup();
});
const themeBtn = document.getElementById('theme-toggle');
themeBtn.onclick = () => {
    document.body.classList.toggle('dark-mode');
    themeBtn.innerText = document.body.classList.contains('dark-mode') ? "☀️" : "🌙";
};
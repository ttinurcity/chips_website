// تفاعل بسيط عند الضغط على زر الطلب
document.getElementById("orderBtn").addEventListener("click", function() {
    alert("شكراً لاهتمامك! سيتم تحويلك لصفحة الطلب قريباً.");
});

// تفاعل بسيط لفورم التواصل
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault(); // يمنع إعادة تحميل الصفحة
    alert("تم إرسال رسالتك بنجاح!");
    this.reset(); // إعادة ضبط الفورم
});
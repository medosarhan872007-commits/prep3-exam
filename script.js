let currentGrade = ""; // متغير لحفظ الصف المختار

// دالة فتح نافذة الحجز وحفظ الصف الدراسي
function openBookingModal(gradeName) {
    currentGrade = gradeName;
    document.getElementById('selectedGrade').innerText = gradeName;
    document.getElementById('bookingModal').style.display = 'flex';
}

// دالة إغلاق النافذة
function closeModal() {
    document.getElementById('bookingModal').style.display = 'none';
    // تفريغ الاستمارة عند الإغلاق
    document.getElementById('bookingForm').reset();
}

// دالة إرسال البيانات للواتساب
function sendToWhatsapp(event) {
    event.preventDefault(); // منع الصفحة من إعادة التحميل

    // جلب البيانات من المدخلات
    const name = document.getElementById('studentName').value;
    const sPhone = document.getElementById('studentPhone').value;
    const pPhone = document.getElementById('parentPhone').value;

    // تجهيز نص الرسالة بشكل منظم وجميل للأستاذ تامر
    const messageText = `*طلب حجز درس جديد* 📚\n\n` +
                        `• *الصف الدراسي:* ${currentGrade}\n` +
                        `• *اسم الطالب:* ${name}\n` +
                        `• *رقم هاتف الطالب:* ${sPhone}\n` +
                        `• *رقم هاتف ولي الأمر:* ${pPhone}`;

    // تحويل النص لكود يفهمه الرابط
    const encodedMessage = encodeURIComponent(messageText);

    // رقم الأستاذ تامر تامر سرحان
    const teacherNumber = "201005869873"; 

    // رابط الواتساب
    const whatsappUrl = `https://wa.me/${teacherNumber}?text=${encodedMessage}`;

    // فتح الرابط في صفحة جديدة ليرسل الطالب الرسالة
    window.open(whatsappUrl, '_blank');

    // إغلاق المودال بعد الإرسال
    closeModal();
}

// إغلاق النافذة إذا ضغط الطالب خارجها
window.onclick = function(event) {
    const modal = document.getElementById('bookingModal');
    if (event.target == modal) {
        closeModal();
    }
}
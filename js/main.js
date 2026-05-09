document.addEventListener('DOMContentLoaded', () => {
    // Guruhlar paydo bo'lish animatsiyasi
    const sections = document.querySelectorAll('.family-group');
    
    const reveal = () => {
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            if (sectionTop < window.innerHeight - 100) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    };

    // Boshlang'ich holat
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(40px)';
        section.style.transition = 'all 0.8s ease-out';
    });

    window.addEventListener('scroll', reveal);
    reveal(); // Sahifa yuklanganda tekshirish

    // Kiber Diplomat (Men) uchun maxsus click effekt
    const meCard = document.querySelector('.mini-card.me');
    if(meCard) {
        meCard.addEventListener('click', () => {
            alert("Diplomatik protokol faollashtirildi. Xush kelibsiz!");
        });
    }
});
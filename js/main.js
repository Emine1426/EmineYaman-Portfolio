document.addEventListener('DOMContentLoaded', () => {
    const sliders = document.querySelectorAll('.proje-slider');

    sliders.forEach(slider => {
        const imgs = slider.querySelectorAll('.slider-img');
        const noktalar = slider.querySelectorAll('.nokta');
        const sol = slider.querySelector('.slider-sol');
        const sag = slider.querySelector('.slider-sag');

        let i = 0;

        function goster() {
            imgs.forEach(img => img.classList.remove('aktif'));
            noktalar.forEach(nokta => nokta.classList.remove('aktif'));

            imgs[i].classList.add('aktif');

            if (noktalar[i]) {
                noktalar[i].classList.add('aktif');
            }
        }

        sol.addEventListener('click', () => {
            i = (i - 1 + imgs.length) % imgs.length;
            goster();
        });

        sag.addEventListener('click', () => {
            i = (i + 1) % imgs.length;
            goster();
        });

        noktalar.forEach((nokta, index) => {
            nokta.addEventListener('click', () => {
                i = index;
                goster();
            });
        });

        goster();
    });
});
// ==================== GALERİ FİLTRE ====================

const filtreButonlari = document.querySelectorAll(".filtre-btn");
const galeriBolumleri = document.querySelectorAll(".galeri-bolum");

filtreButonlari.forEach(btn => {
    btn.addEventListener("click", () => {
        filtreButonlari.forEach(b => b.classList.remove("aktif"));
        btn.classList.add("aktif");

        const filtre = btn.dataset.filter;

        galeriBolumleri.forEach(bolum => {
            if (filtre === "all" || bolum.dataset.category === filtre) {
                bolum.classList.remove("gizle");
            } else {
                bolum.classList.add("gizle");
            }
        });
    });
});
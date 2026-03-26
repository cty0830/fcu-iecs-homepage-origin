var swiper = new Swiper(".mySwiper", {
    spaceBetween: 10,
    slidesPerView: 'auto',
    loop: true,
    loopAdditionalSlides: 1,
    watchSlidesProgress: true,
    autoplay: {
        delay: 2000,
        pauseOnMouseEnter: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});

document.querySelectorAll('.index-video').forEach(element => {
    element.addEventListener('click', () => {
        swiper.autoplay.stop();
        let url = element.dataset.url;
        url = url.split('v=')[1];
        document.querySelector('#modalForVideo .modal-content').innerHTML = `<iframe src="https://www.youtube.com/embed/${url}?autoplay=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    });
});

document.querySelector('#modalForVideo').addEventListener('hide.bs.modal', () => {
    document.querySelector('#modalForVideo .modal-content').innerHTML = '';
    swiper.autoplay.start();
});

window.addEventListener('load', () => {
    let index_about = document.querySelector('.index-about-background');
    if (index_about && index_about.dataset) {
        let bgimg = index_about.dataset.bgimg || '';
        if (bgimg) {
            document.getElementsByClassName('index-about-background')[0].style.backgroundImage = `url(${location.origin + bgimg})`;
        }
    }
    // Ensure anchors that contain only images have accessible names
    document.querySelectorAll('#carousel .carousel-inner a, .swiper-wrapper a').forEach(a => {
        if (!a.getAttribute('aria-label')) {
            const img = a.querySelector('img');
            const label = img && img.alt ? img.alt : (a.title || '開啟新聞詳情');
            if (label) a.setAttribute('aria-label', label);
        }
    });
});

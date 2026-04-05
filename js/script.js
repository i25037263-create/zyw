document.addEventListener('DOMContentLoaded', function () {

    var toggle = document.getElementById('mobileToggle');
    var nav = document.getElementById('headerNav');
    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            nav.classList.toggle('open');
        });
    }

    var carousel = document.getElementById('heroCarousel');
    if (carousel) {
        var track = carousel.querySelector('.carousel-track');
        var slides = carousel.querySelectorAll('.carousel-slide');
        var dots = carousel.querySelectorAll('.carousel-dot');
        var prevBtn = carousel.querySelector('.carousel-arrow.prev');
        var nextBtn = carousel.querySelector('.carousel-arrow.next');
        var current = 0;
        var total = slides.length;
        var timer;

        function goTo(index) {
            if (index < 0) index = total - 1;
            if (index >= total) index = 0;
            current = index;
            track.style.transform = 'translateX(-' + (current * 100) + '%)';
            for (var i = 0; i < dots.length; i++) {
                dots[i].classList.toggle('active', i === current);
            }
        }

        function next() { goTo(current + 1); }
        function prev() { goTo(current - 1); }

        function startAuto() { timer = setInterval(next, 4000); }
        function stopAuto() { clearInterval(timer); }

        if (prevBtn) prevBtn.addEventListener('click', function () { stopAuto(); prev(); startAuto(); });
        if (nextBtn) nextBtn.addEventListener('click', function () { stopAuto(); next(); startAuto(); });

        for (var i = 0; i < dots.length; i++) {
            dots[i].addEventListener('click', function () {
                stopAuto();
                goTo(Array.prototype.indexOf.call(dots, this));
                startAuto();
            });
        }

        carousel.addEventListener('mouseenter', stopAuto);
        carousel.addEventListener('mouseleave', startAuto);
        goTo(0);
        startAuto();
    }

    var tabBtns = document.querySelectorAll('.tab-btn');
    if (tabBtns.length) {
        for (var t = 0; t < tabBtns.length; t++) {
            tabBtns[t].addEventListener('click', function () {
                var target = this.getAttribute('data-tab');
                var allBtns = document.querySelectorAll('.tab-btn');
                var allTabs = document.querySelectorAll('.tab-content');
                for (var b = 0; b < allBtns.length; b++) allBtns[b].classList.remove('active');
                for (var c = 0; c < allTabs.length; c++) allTabs[c].classList.remove('active');
                this.classList.add('active');
                var el = document.getElementById(target);
                if (el) el.classList.add('active');
            });
        }
    }

});

// enhancements.js
// Handles reveal-on-scroll and animated counters

document.addEventListener('DOMContentLoaded', function() {
    initRevealOnScroll();
    initAnimatedCounters();
});

function initRevealOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function initAnimatedCounters() {
    const counters = document.querySelectorAll('.stat-number');

    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => obs.observe(c));
}

function animateCounter(el) {
    const raw = el.textContent.trim();
    const match = raw.match(/([\d,\.]+)/);
    if (!match) return;
    const valueStr = match[1].replace(/,/g, '');
    const isPercent = raw.indexOf('%') !== -1;
    const target = parseFloat(valueStr) || 0;
    let current = 0;
    const duration = 1400;
    const frameRate = 60;
    const totalFrames = Math.round((duration / 1000) * frameRate);
    const easeOut = t => 1 - Math.pow(1 - t, 3);

    let frame = 0;
    const from = 0;
    const to = target;

    const formatter = new Intl.NumberFormat();

    const id = setInterval(() => {
        frame++;
        const progress = easeOut(frame / totalFrames);
        const value = Math.round((from + (to - from) * progress) * 10) / 10;
        if (value >= to || frame >= totalFrames) {
            el.textContent = raw; // restore original including + or % or K
            clearInterval(id);
            return;
        }
        // if original had thousand suffix like 'K+' keep simple formatting
        if (raw.indexOf('K') !== -1) {
            el.textContent = Math.round(value) + 'K';
        } else {
            el.textContent = formatter.format(Math.round(value));
            if (isPercent && !raw.includes('%')) el.textContent += '%';
        }
    }, Math.round(1000 / frameRate));
}

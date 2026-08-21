// Set tahun saat ini di footer secara dinamis
        document.getElementById('year').textContent = new Date().getFullYear();

        // 1. Smooth Scroll Helper
        function scrollToSection(id) {
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }

        // 2. BLENDING & LOOPING AWAN TANPA PATAH (Seamless Video Crossfade)
        const vid1 = document.getElementById('hero-vid-1');
        const vid2 = document.getElementById('hero-vid-2');
        let activeVideo = vid1;
        let inactiveVideo = vid2;
        let isCrossfading = false;

        // Mulai memutar video utama
        activeVideo.play().catch(() => {
            // Mencegah error jika autoplay diblokir browser
            console.log("Autoplay ditangguhkan oleh kebijakan browser.");
        });

        function checkVideoCrossfade() {
            if (isCrossfading) return;
            
            const duration = activeVideo.duration;
            const currentTime = activeVideo.currentTime;

            // Picu transisi 1.8 detik sebelum video yang sedang aktif selesai
            if (duration && (duration - currentTime) < 1.8) {
                isCrossfading = true;
                
                // Mulai video cadangan di latar belakang (dari awal)
                inactiveVideo.currentTime = 0;
                inactiveVideo.play().then(() => {
                    // Silangkan transparansi opacity
                    activeVideo.style.opacity = '0';
                    inactiveVideo.style.opacity = '0.75';

                    // Tukar status variabel penunjuk video
                    const temp = activeVideo;
                    activeVideo = inactiveVideo;
                    inactiveVideo = temp;

                    // Berikan jeda waktu untuk transisi CSS selesai baru matikan video cadangan lama demi CPU
                    setTimeout(() => {
                        inactiveVideo.pause();
                        isCrossfading = false;
                    }, 1500);
                }).catch(err => {
                    isCrossfading = false;
                });
            }
        }

        // Jalankan pengecekan setiap 100ms
        setInterval(checkVideoCrossfade, 100);

        // 3. Setup Words Pull Up & Asterisk
        function initWordsPullUp() {
            document.querySelectorAll('.pull-up-text').forEach(el => {
                const rawText = el.textContent.trim();
                if (el.dataset.processed === 'true') return;
                
                el.innerHTML = '';
                const words = rawText.split(' ');
                const hasAsterisk = el.getAttribute('data-asterisk') === 'true';

                words.forEach((word, index) => {
                    const isLast = index === words.length - 1;
                    const outerSpan = document.createElement('span');
                    outerSpan.className = 'relative inline-block overflow-hidden mr-[0.25em] pb-[0.05em]';

                    const innerSpan = document.createElement('span');
                    innerSpan.className = 'inline-block transform translate-y-[100%] opacity-0 transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)]';
                    innerSpan.textContent = word;
                    innerSpan.style.transitionDelay = `${index * 55}ms`;

                    if (isLast && hasAsterisk) {
                        const asterisk = document.createElement('span');
                        asterisk.className = 'absolute top-[0.65em] -right-[0.35em] text-[0.31em] select-none text-[#E1E0CC] font-normal';
                        asterisk.textContent = '*';
                        innerSpan.appendChild(asterisk);
                        innerSpan.style.paddingRight = '0.35em';
                    }

                    outerSpan.appendChild(innerSpan);
                    el.appendChild(outerSpan);
                });

                el.dataset.processed = 'true';
            });

            const pullObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.querySelectorAll('.pull-up-text span span').forEach(span => {
                            span.classList.remove('translate-y-[100%]', 'opacity-0');
                            span.classList.add('translate-y-0', 'opacity-100');
                        });
                        pullObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.08, rootMargin: '-5% 0px' });

            document.querySelectorAll('.pull-up-container').forEach(container => {
                pullObserver.observe(container);
            });
        }

        // 4. Setup Scroll-linked Character Opacity Reveal (Paragraf Seksi About)
        let totalRevealChars = 0;
        function initScrollParagraphReveal() {
            const paragraph = document.querySelector('.scroll-reveal-paragraph');
            if (paragraph && !paragraph.dataset.processed) {
                const text = paragraph.textContent.trim();
                paragraph.innerHTML = '';
                const chars = text.split('');
                totalRevealChars = chars.length;

                chars.forEach((char, index) => {
                    const charSpan = document.createElement('span');
                    charSpan.textContent = char;
                    charSpan.className = 'reveal-char transition-opacity duration-150 ease-out';
                    charSpan.style.opacity = '0.15';
                    charSpan.setAttribute('data-char-index', index);
                    paragraph.appendChild(charSpan);
                });
                paragraph.dataset.processed = 'true';
            }
        }

        function updateScrollParagraphOpacity() {
            const paragraph = document.querySelector('.scroll-reveal-paragraph');
            if (!paragraph) return;

            const rect = paragraph.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            const startRevealY = windowHeight * 0.85;
            const endRevealY = windowHeight * 0.3;

            let progress = 0;
            if (rect.top <= startRevealY) {
                progress = (startRevealY - rect.top) / (startRevealY - endRevealY);
            }
            progress = Math.max(0, Math.min(1, progress));

            const charSpans = paragraph.querySelectorAll('.reveal-char');
            charSpans.forEach((span) => {
                const index = parseInt(span.getAttribute('data-char-index'), 10);
                const charProgress = index / totalRevealChars;

                const start = Math.max(0, charProgress - 0.1);
                const end = Math.min(1, charProgress + 0.05);

                let opacity = 0.15;
                if (progress >= end) {
                    opacity = 1;
                } else if (progress <= start) {
                    opacity = 0.15;
                } else {
                    const factor = (progress - start) / (end - start);
                    opacity = 0.15 + (1 - 0.15) * factor;
                }

                span.style.opacity = opacity;
            });
        }

        // 5. Efek Spotlight Mengikuti Mouse & Observers Kartu Fitur
        function initSpotlightCards() {
            document.querySelectorAll('.spotlight-card').forEach(card => {
                const layer = card.querySelector('.spotlight-layer');
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    card.style.setProperty('--x', `${x}px`);
                    card.style.setProperty('--y', `${y}px`);
                    if (layer) layer.style.opacity = '1';
                });

                card.addEventListener('mouseleave', () => {
                    if (layer) layer.style.opacity = '0';
                });
            });

            const cardsObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const revealCards = entry.target.querySelectorAll('.fade-scale-reveal');
                        revealCards.forEach((card, i) => {
                            setTimeout(() => {
                                card.classList.add('visible');
                            }, i * 150);
                        });
                        cardsObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });

            const gridContainer = document.querySelector('.features-grid-container');
            if (gridContainer) cardsObserver.observe(gridContainer);
        }

        // Pemuatan Awal Halaman
        window.addEventListener('DOMContentLoaded', () => {
            initWordsPullUp();
            initScrollParagraphReveal();
            initSpotlightCards();
            
            // Inisialisasi Lucide Vector Icons
            lucide.createIcons();
            
            // Lacak kejadian gulir awal
            updateScrollParagraphOpacity();
        });

        // Event listener saat menggulir layar
        window.addEventListener('scroll', updateScrollParagraphOpacity);

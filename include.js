// include.js - Enhanced with interactions (full-screen scroll disabled)
document.addEventListener('DOMContentLoaded', function () {

    // Language: pages inside /zh/ are Simplified Chinese (html lang="zh-Hans").
    // GM_ROOT points back to the site root for shared assets.
    var GM_ZH = /^zh/i.test(document.documentElement.lang || '');
    var GM_ROOT = GM_ZH ? '../' : '';
    // Pages known to exist only in English (instant answer, no lookup needed).
    // Every other page is checked automatically against the /zh/ folder when it
    // loads (see initLangSwitch), so new pages and translations just work.
    var GM_EN_ONLY = ['careers.html', 'submit-article.html', 'privacy.html', 'terms.html'];
    function gmIsPost(file) {
        return /^(blog-post|post-|article-)/i.test(file);
    }

    // Runs an init function in isolation — if it throws, the error is
    // logged but every OTHER init() call below it still runs normally.
    function safeInit(fn, label) {
        try {
            fn();
        } catch (err) {
            console.error('Growing Minds site: "' + label + '" failed to initialize:', err);
        }
    }

    // ============================================================
    // GLOBAL BACKGROUND BLOBS
    // Same organic blob shapes used in .page-hero, but fixed behind
    // the whole page so every page gets the hero-style backdrop
    // without needing the markup copy-pasted into every HTML file.
    // ============================================================
    function initGlobalBackgroundBlobs() {
        if (document.querySelector('.site-bg-blobs')) return; // don't double-inject

        const bg = document.createElement('div');
        bg.className = 'site-bg-blobs';
        bg.setAttribute('aria-hidden', 'true');
        bg.innerHTML =
            '<div class="blob blob-teal"></div>' +
            '<div class="blob blob-gold"></div>' +
            '<div class="blob blob-purple"></div>' +
            '<div class="blob blob-blue"></div>';

        document.body.insertBefore(bg, document.body.firstChild);
    }
    safeInit(initGlobalBackgroundBlobs, 'initGlobalBackgroundBlobs');

    // On the home page, header + sections + footer all live inside one
    // scrollable element (.fullscreen-scroll-container) instead of the
    // document itself. Other code (back-to-top, header shrink-on-scroll,
    // anchor links) needs to scroll/measure THAT element on the home
    // page, and the window everywhere else.
    function getHomeScrollEl() {
        return document.querySelector('.fullscreen-scroll-container');
    }

    // ============================================================
    // BACK TO TOP BUTTON
    // ============================================================
    function initBackToTop() {
        const btn = document.createElement('button');
        btn.className = 'back-to-top';
        btn.innerHTML = '↑';
        btn.setAttribute('aria-label', GM_ZH ? '回到顶部' : 'Back to top');
        document.body.appendChild(btn);

        btn.addEventListener('click', function () {
            const scrollEl = getHomeScrollEl();
            if (scrollEl) {
                scrollEl.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });

        let ticking = false;
        function updateVisibility() {
            const scrollEl = getHomeScrollEl();
            const y = scrollEl ? scrollEl.scrollTop : window.scrollY;
            if (y > 400) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
            ticking = false;
        }
        function onScroll() {
            if (!ticking) {
                requestAnimationFrame(updateVisibility);
                ticking = true;
            }
        }
        window.addEventListener('scroll', onScroll, { passive: true });
        setTimeout(function () {
            const scrollEl = getHomeScrollEl();
            if (scrollEl) {
                scrollEl.addEventListener('scroll', onScroll, { passive: true });
            }
        }, 0);
    }
    safeInit(initBackToTop, 'initBackToTop');

    // ============================================================
    // FLOATING WHATSAPP BUTTON
    // ============================================================
    function initWhatsAppFloat() {
        if (document.querySelector('.whatsapp-float')) { return; }
        var link = document.createElement('a');
        link.className = 'whatsapp-float';
        link.href = 'https://wa.me/60173886326?text=' +
            encodeURIComponent(GM_ZH ? '你好 Growing Minds，我想了解更多。' : 'Hi Growing Minds, I would like to find out more.');
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', GM_ZH ? '通过 WhatsApp 联系我们' : 'Chat on WhatsApp');
        link.innerHTML =
            '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">' +
            '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662a11.87 11.87 0 005.71 1.455h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413"/>' +
            '</svg>';
        document.body.appendChild(link);
    }
    safeInit(initWhatsAppFloat, 'initWhatsAppFloat');

    // ============================================================
    // SCROLL REVEAL ANIMATIONS (Intersection Observer)
    // ============================================================
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-stagger');

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, {
                threshold: 0.12,
                rootMargin: '0px 0px -40px 0px'
            });

            revealElements.forEach(function (el) {
                observer.observe(el);
            });
        } else {
            revealElements.forEach(function (el) {
                el.classList.add('visible');
            });
        }
    }
    safeInit(initScrollReveal, 'initScrollReveal');

    // ============================================================
    // BUTTON RIPPLE EFFECT
    // ============================================================
    function initRippleEffect() {
        document.querySelectorAll('.btn-ripple').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                const rect = btn.getBoundingClientRect();
                const ripple = document.createElement('span');
                ripple.className = 'ripple';
                const size = Math.max(rect.width, rect.height);
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
                ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
                btn.appendChild(ripple);
                setTimeout(function () { ripple.remove(); }, 600);
            });
        });
    }
    safeInit(initRippleEffect, 'initRippleEffect');

    // ============================================================
    // INTERACTIVE CARDS - Auto-rotating card display
    // ============================================================
    function initInteractiveCards() {
        const container = document.getElementById('interactiveCards');
        if (!container) return;

        const cards = container.querySelectorAll('.interactive-card');
        const dots = document.querySelectorAll('.card-nav-dots .dot');
        const rotateBar = document.querySelector('.rotate-bar');
        let currentIndex = 0;
        let intervalId = null;
        let isPaused = false;

        function showCard(index) {
            cards.forEach(function (card, i) {
                if (i === index) {
                    card.classList.add('active');
                } else {
                    card.classList.remove('active');
                }
            });

            dots.forEach(function (dot, i) {
                if (i === index) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });

            currentIndex = index;

            if (rotateBar) {
                rotateBar.classList.remove('animating');
                void rotateBar.offsetWidth;
                rotateBar.style.width = '0%';
                setTimeout(function () {
                    if (!isPaused) {
                        rotateBar.classList.add('animating');
                    }
                }, 50);
            }
        }

        function nextCard() {
            const nextIndex = (currentIndex + 1) % cards.length;
            showCard(nextIndex);
        }

        function startAutoRotate() {
            if (intervalId) clearInterval(intervalId);
            isPaused = false;

            if (rotateBar) {
                rotateBar.classList.remove('animating');
                void rotateBar.offsetWidth;
                rotateBar.style.width = '0%';
                setTimeout(function () {
                    if (!isPaused) {
                        rotateBar.classList.add('animating');
                    }
                }, 50);
            }

            intervalId = setInterval(function () {
                if (!isPaused) {
                    nextCard();
                }
            }, 4000);
        }

        function pauseAutoRotate() {
            isPaused = true;
            if (intervalId) {
                clearInterval(intervalId);
                intervalId = null;
            }
            if (rotateBar) {
                rotateBar.classList.remove('animating');
            }
        }

        function resumeAutoRotate() {
            if (!isPaused) return;
            isPaused = false;

            if (rotateBar) {
                rotateBar.classList.remove('animating');
                void rotateBar.offsetWidth;
                rotateBar.style.width = '0%';
                setTimeout(function () {
                    if (!isPaused) {
                        rotateBar.classList.add('animating');
                    }
                }, 50);
            }

            if (intervalId) clearInterval(intervalId);
            intervalId = setInterval(function () {
                if (!isPaused) {
                    nextCard();
                }
            }, 4000);
        }

        dots.forEach(function (dot, index) {
            dot.addEventListener('click', function () {
                pauseAutoRotate();
                showCard(index);
                setTimeout(resumeAutoRotate, 5000);
            });
        });

        const cardContainer = document.querySelector('.brand-interactive');
        if (cardContainer) {
            cardContainer.addEventListener('mouseenter', pauseAutoRotate);
            cardContainer.addEventListener('mouseleave', resumeAutoRotate);
        }

        if (cardContainer) {
            cardContainer.addEventListener('touchstart', function () {
                pauseAutoRotate();
                setTimeout(resumeAutoRotate, 5000);
            }, { passive: true });
        }

        showCard(0);
        setTimeout(startAutoRotate, 800);
    }

    safeInit(initInteractiveCards, 'initInteractiveCards');

    // ============================================================
    // HEADER BEHAVIOR
    // ============================================================
    function initHeaderBehavior() {
        var header = document.querySelector('header');
        var nav = document.getElementById('site-nav');
        var toggle = document.getElementById('nav-toggle');
        var scrim = document.getElementById('nav-scrim');

        if (toggle && nav && scrim) {
            var closeNav = function () {
                nav.classList.remove('nav-open');
                scrim.classList.remove('is-visible');
                toggle.setAttribute('aria-expanded', 'false');
                document.documentElement.style.overflow = '';
                nav.querySelectorAll('.nav-dropdown.dropdown-open').forEach(function (openItem) {
                    openItem.classList.remove('dropdown-open');
                });
            };

            var openNav = function () {
                nav.classList.add('nav-open');
                scrim.classList.add('is-visible');
                toggle.setAttribute('aria-expanded', 'true');
                document.documentElement.style.overflow = 'hidden';
            };

            toggle.addEventListener('click', function () {
                var isOpen = nav.classList.contains('nav-open');
                if (isOpen) { closeNav(); } else { openNav(); }
            });

            scrim.addEventListener('click', closeNav);

            // Desktop: hovering a dropdown parent ("Weekend Club",
            // "School Readiness", "Extra Support") shows its sublist and
            // clicking the title goes to its page.
            // Mobile has no hover: the first tap opens the sublist, and
            // tapping the same title again goes to its page. The sublist
            // links navigate and close the panel as normal.
            var isMobileNav = function () {
                return window.matchMedia('(max-width: 768px)').matches;
            };

            nav.querySelectorAll('a').forEach(function (link) {
                var isDropdownParent = link.parentElement &&
                    link.parentElement.classList.contains('nav-dropdown');

                link.addEventListener('click', function (e) {
                    if (isDropdownParent && isMobileNav()) {
                        var parentItem = link.closest('.nav-dropdown');
                        if (!parentItem.classList.contains('dropdown-open')) {
                            e.preventDefault();
                            nav.querySelectorAll('.nav-dropdown.dropdown-open').forEach(function (openItem) {
                                openItem.classList.remove('dropdown-open');
                            });
                            parentItem.classList.add('dropdown-open');
                            return;
                        }
                    }
                    closeNav();
                });
            });

            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape') { closeNav(); }
            });
        }

        if (header) {
            var headerTicking = false;
            var onScroll = function () {
                var scrollEl = getHomeScrollEl();
                var y = scrollEl ? scrollEl.scrollTop : window.scrollY;
                if (y > 12) {
                    header.classList.add('is-scrolled');
                } else {
                    header.classList.remove('is-scrolled');
                }
                headerTicking = false;
            };
            var onScrollThrottled = function () {
                if (!headerTicking) {
                    requestAnimationFrame(onScroll);
                    headerTicking = true;
                }
            };
            window.addEventListener('scroll', onScrollThrottled, { passive: true });
            setTimeout(function () {
                var homeScrollEl = getHomeScrollEl();
                if (homeScrollEl) {
                    homeScrollEl.addEventListener('scroll', onScrollThrottled, { passive: true });
                }
            }, 0);
            onScroll();
        }
    }

    // ============================================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
            anchor.addEventListener('click', function (e) {
                var targetId = this.getAttribute('href');
                if (targetId === '#') return;
                var target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    var scrollEl = getHomeScrollEl();
                    if (scrollEl && scrollEl.contains(target)) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    } else {
                        var headerHeight = document.querySelector('header')?.offsetHeight || 80;
                        var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }

    // ============================================================
    // HOME LINK PAGE-TRANSITION EFFECT
    // ============================================================
    // Set to true to re-enable the "Home" loading transition. Everything
    // below is left fully intact — flipping this back on is the only step needed.
    var HOME_TRANSITION_ENABLED = false;

    if (HOME_TRANSITION_ENABLED) {
        var homeTransitionOverlay = document.createElement('div');
        homeTransitionOverlay.className = 'page-transition-overlay';
        homeTransitionOverlay.setAttribute('aria-hidden', 'true');
        homeTransitionOverlay.innerHTML =
            '<div class="page-transition-pill">' +
                '<span class="page-transition-spinner"></span>' +
                '<span class="page-transition-label">Home</span>' +
            '</div>';
        document.body.appendChild(homeTransitionOverlay);

        function bindHomeTransition(container) {
            var homeLinks = container.querySelectorAll('a[href="index.html"]');
            homeLinks.forEach(function (link) {
                link.addEventListener('click', function (e) {
                    // Allow opening in a new tab/window as normal
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) { return; }
                    var destination = link.getAttribute('href');

                    // Only show the transition once per browser session
                    if (sessionStorage.getItem('gm_home_transition_shown')) { return; }

                    e.preventDefault();
                    sessionStorage.setItem('gm_home_transition_shown', '1');
                    homeTransitionOverlay.classList.add('is-active');
                    setTimeout(function () {
                        window.location.href = destination;
                    }, 250);
                });
            });
        }

        // Show the same effect whenever the homepage itself loads or refreshes
        // (direct visit, reload, or bookmark) — independent of the click-based
        // trigger above, so it plays every single time, with no session skip.
        var isHomePageLoad = window.location.pathname === '/' ||
            window.location.pathname === '/index.html' ||
            window.location.pathname.endsWith('index.html') ||
            window.location.pathname === '';

        if (isHomePageLoad) {
            homeTransitionOverlay.classList.add('is-active');
            setTimeout(function () {
                homeTransitionOverlay.classList.remove('is-active');
            }, 500);
        }

        // Browsers often restore a page from the back/forward cache (bfcache)
        // when you navigate away and then back — this skips DOMContentLoaded
        // entirely, so the trigger above never re-runs. Catch that case here.
        window.addEventListener('pageshow', function (event) {
            if (event.persisted && isHomePageLoad) {
                homeTransitionOverlay.classList.remove('is-active');
                // Force a reflow so the re-added class restarts the transition
                void homeTransitionOverlay.offsetWidth;
                homeTransitionOverlay.classList.add('is-active');
                setTimeout(function () {
                    homeTransitionOverlay.classList.remove('is-active');
                }, 500);
            }
        });
    } // end HOME_TRANSITION_ENABLED

    // ============================================================
    // LANGUAGE SWITCH (English <-> 中文)
    // Sends the visitor to the same page in the other language.
    // Pages with no Chinese version fall back to the Chinese home page.
    // ============================================================
    function initLangSwitch() {
        var btn = document.getElementById('lang-btn');
        var list = document.getElementById('lang-list');
        var en = document.getElementById('lang-en');
        var zh = document.getElementById('lang-zh');
        if (!btn || !list || !en || !zh) return;

        var file = window.location.pathname.split('/').pop() || 'index.html';
        if (file.indexOf('.') === -1) file += '.html';
        var qs = window.location.search || '';
        var hash = window.location.hash || '';

        // Same page in the other language; if that page does not exist, fall
        // back to the nearest sensible page (blog list for posts, else home).
        var sameUrl, fallbackUrl, target, probeUrl;
        if (GM_ZH) {
            en.setAttribute('href', '../' + file + qs + hash);
            zh.setAttribute('href', file + qs + hash);
            target = en;
            sameUrl = '../' + file + qs + hash;
            fallbackUrl = gmIsPost(file) ? '../blog.html' : '../index.html';
            probeUrl = '../' + file;
        } else {
            en.setAttribute('href', file + qs + hash);
            target = zh;
            sameUrl = 'zh/' + file + qs + hash;
            fallbackUrl = gmIsPost(file) ? 'zh/blog.html' : 'zh/index.html';
            probeUrl = 'zh/' + file;
            if (GM_EN_ONLY.indexOf(file) > -1) {
                sameUrl = fallbackUrl;
            }
        }
        target.setAttribute('href', sameUrl);

        // Quietly check that the other-language page really exists.
        // Only a definite "not found" changes the link; any other result
        // (offline, local file preview, etc.) keeps the same-page link.
        if (sameUrl !== fallbackUrl && window.fetch && /^https?:/i.test(window.location.protocol)) {
            fetch(probeUrl, { method: 'HEAD', cache: 'no-store' })
                .then(function (res) {
                    if (res.status === 404 || res.status === 410) {
                        target.setAttribute('href', fallbackUrl);
                    }
                })
                .catch(function () { /* keep same-page link */ });
        }

        function setOpen(open) {
            list.hidden = !open;
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
            btn.parentNode.classList.toggle('is-open', open);
        }
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            setOpen(list.hidden);
        });
        document.addEventListener('click', function (e) {
            if (!btn.parentNode.contains(e.target)) setOpen(false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && !list.hidden) { setOpen(false); btn.focus(); }
        });
        // Choosing the language you are already on just closes the menu
        list.querySelectorAll('a.is-current').forEach(function (a) {
            a.addEventListener('click', function (e) { e.preventDefault(); setOpen(false); });
        });
    }


    // ============================================================
    // LANGUAGE MENU ON MOBILE
    // On phones the language button sits in the header bar, next to the
    // logo and the menu button, so it is always one tap away. On larger
    // screens it goes back to its place inside the nav.
    // ============================================================
    function initMobileLang() {
        var li = document.querySelector('#site-nav li.lang-menu');
        var bar = document.querySelector('.header-container');
        var toggle = document.getElementById('nav-toggle');
        var navList = document.querySelector('#site-nav > ul');
        if (!li || !bar || !toggle || !navList) return;
        var slot = document.createElement('div');
        slot.className = 'lang-slot';
        var mq = window.matchMedia('(max-width: 768px)');
        function place() {
            if (mq.matches) {
                if (li.parentNode !== slot) slot.appendChild(li);
                if (slot.parentNode !== bar) bar.insertBefore(slot, toggle);
            } else {
                if (li.parentNode !== navList) navList.appendChild(li);
                if (slot.parentNode) slot.parentNode.removeChild(slot);
            }
        }
        place();
        if (mq.addEventListener) mq.addEventListener('change', place);
        else if (mq.addListener) mq.addListener(place);
    }

    // ============================================================
    // LOAD HEADER
    // ============================================================
    fetch('header.html', { cache: 'no-store' })
        .then(function (response) {
            if (!response.ok) { throw new Error('Header not found'); }
            return response.text();
        })
        .then(function (data) {
            document.querySelector('header').outerHTML = data;
            safeInit(initHeaderBehavior, 'initHeaderBehavior');
            safeInit(initSmoothScroll, 'initSmoothScroll');
            safeInit(initLangSwitch, 'initLangSwitch');
            safeInit(initMobileLang, 'initMobileLang');
            // bindHomeTransition(document); // ERROR FIXED: This call is commented out because the function is conditionally defined.

            setTimeout(function () {
                var currentPath = window.location.pathname.split('/').pop();
                var navLinks = document.querySelectorAll('#site-nav a:not(.btn-nav)');
                navLinks.forEach(function (link) {
                    var href = link.getAttribute('href');
                    if (href === currentPath || ((href === '/' || href === 'index.html') && (currentPath === '' || currentPath === 'index.html'))) {
                        link.classList.add('active');
                    }
                });
            }, 100);
        })
        .catch(function (error) { console.error('Error loading header:', error); });

    // ============================================================
    // LOAD FOOTER
    // ============================================================
    fetch('footer.html', { cache: 'no-store' })
        .then(function (response) {
            if (!response.ok) { throw new Error('Footer not found'); }
            return response.text();
        })
        .then(function (data) {
            document.querySelector('footer').outerHTML = data;
            // bindHomeTransition(document.querySelector('footer')); // ERROR FIXED: This call is commented out.
        })
        .catch(function (error) { console.error('Error loading footer:', error); });

    // ============================================================
    // ACTIVE NAV LINK HIGHLIGHTING
    // ============================================================
    function initActiveNav() {
        const currentPath = window.location.pathname.split('/').pop();
        const navLinks = document.querySelectorAll('#site-nav a:not(.btn-nav)');

        navLinks.forEach(function (link) {
            const href = link.getAttribute('href');
            if (href === currentPath || ((href === '/' || href === 'index.html') && (currentPath === '' || currentPath === 'index.html'))) {
                link.style.color = 'var(--color-primary)';
                link.style.fontWeight = '600';
            }
        });
    }
    setTimeout(initActiveNav, 500);

    // ============================================================
    // INTERACTIVE PROCESS TIMELINE
    // ============================================================
    function initProcessTimeline() {
        const stepNodes = document.querySelectorAll('.step-node');
        const card = document.getElementById('processCard');
        const progressBar = document.getElementById('timelineProgress');

        let currentIndex = 0;
        let timer = null;
        let progressTimer = null;
        const intervalTime = 5000;
        const processSection = document.getElementById('process');

        if (!stepNodes.length || !card) return;

        const processData = [
            {
                phase: "Phase 01",
                title: "Understand",
                subtitle: "Screening & Assessment",
                icon: "🔍",
                desc: "We begin by understanding your child's unique learning profile through comprehensive screening and assessment.",
                highlights: [
                    { icon: "📄", title: "Comprehensive Intake", desc: "Detailed history & parent perspective" },
                    { icon: "🎯", title: "Profile Mapping", desc: "Pinpointing cognitive & learning strengths" }
                ]
            },
            {
                phase: "Phase 02",
                title: "Plan",
                subtitle: "Personalised Learning Plan",
                icon: "📅",
                desc: "We create a tailored plan that addresses your child's specific strengths, needs and developmental goals.",
                highlights: [
                    { icon: "🛣️", title: "Targeted Roadmap", desc: "Clear milestones & achievable goals" },
                    { icon: "🤝", title: "Parent Alignment", desc: "Co-designed strategies for home consistency" }
                ]
            },
            {
                phase: "Phase 03",
                title: "Build",
                subtitle: "Evidence-Based Intervention",
                icon: "🔧",
                desc: "We implement targeted, evidence-informed interventions to build the skills behind learning and development.",
                highlights: [
                    { icon: "🧩", title: "Skill-Building Sessions", desc: "Structured, engaging learning intervention" },
                    { icon: "🧠", title: "Cognitive Scaffolding", desc: "Developing executive & emotional tools" }
                ]
            },
            {
                phase: "Phase 04",
                title: "Thrive",
                subtitle: "Confidence & Independence",
                icon: "⭐",
                desc: "Your child gains the confidence and independence to navigate learning and life with resilience.",
                highlights: [
                    { icon: "🚀", title: "Self-Advocacy", desc: "Empowering children to articulate their needs" },
                    { icon: "🌱", title: "Real-World Application", desc: "Applying strategies in school and daily life" }
                ]
            },
            {
                phase: "Phase 05",
                title: "Grow",
                subtitle: "Progress Monitoring",
                icon: "❇️",
                desc: "We continuously monitor progress, adjusting our approach to ensure your child keeps growing and achieving.",
                highlights: [
                    { icon: "📊", title: "Regular Reviews", desc: "Transparent feedback and progress tracking" },
                    { icon: "🔄", title: "Adaptive Planning", desc: "Evolving strategies as your child advances" }
                ]
            }
        ];

        const stepPhase = document.getElementById('stepPhase');
        const stepTitle = document.getElementById('stepTitle');
        const stepSubtitle = document.getElementById('stepSubtitle');
        const stepIcon = document.getElementById('stepIcon');
        const stepDesc = document.getElementById('stepDesc');
        const highlightsContainer = card.querySelector('.step-highlights');

        function updateStep(index, animateProgress) {
            const data = processData[index];
            if (!data) return;
            currentIndex = index;

            stepNodes.forEach(function (node, idx) {
                if (idx === index) {
                    node.classList.add('active');
                } else {
                    node.classList.remove('active');
                }
            });

            if (animateProgress !== false) {
                const percentage = (index / (processData.length - 1)) * 100;
                progressBar.style.transition = 'width 0.6s ease-in-out';
                progressBar.style.width = percentage + '%';
            }

            card.style.opacity = '0.3';
            card.style.transform = 'translateY(6px)';

            setTimeout(function () {
                if (stepPhase) stepPhase.textContent = data.phase;
                if (stepTitle) stepTitle.textContent = data.title;
                if (stepSubtitle) stepSubtitle.textContent = data.subtitle;
                if (stepIcon) stepIcon.textContent = data.icon;
                if (stepDesc) stepDesc.textContent = data.desc;

                if (highlightsContainer) {
                    highlightsContainer.innerHTML = '';
                    data.highlights.forEach(function (hl) {
                        const item = document.createElement('div');
                        item.className = 'highlight-item';
                        item.innerHTML = `
                            <span class="hl-icon">${hl.icon}</span>
                            <div>
                                <strong>${hl.title}</strong>
                                <small>${hl.desc}</small>
                            </div>
                        `;
                        highlightsContainer.appendChild(item);
                    });
                }

                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 180);
        }

        function startProgressAnimation() {
            stopProgressAnimation();
            
            const startPercent = (currentIndex / (processData.length - 1)) * 100;
            const endPercent = ((currentIndex + 1) / (processData.length - 1)) * 100;
            
            if (currentIndex < processData.length - 1) {
                progressBar.style.transition = 'none';
                progressBar.style.width = startPercent + '%';
                void progressBar.offsetWidth;
                progressBar.style.transition = 'width ' + (intervalTime / 1000) + 's linear';
                progressBar.style.width = endPercent + '%';
            } else {
                progressBar.style.transition = 'none';
                progressBar.style.width = '100%';
            }
        }

        function stopProgressAnimation() {
            if (progressTimer) {
                clearInterval(progressTimer);
                progressTimer = null;
            }
        }

        function startAutoSwap() {
            stopAutoSwap();
            stopProgressAnimation();
            startProgressAnimation();
            
            timer = setInterval(function () {
                const nextIndex = (currentIndex + 1) % processData.length;
                updateStep(nextIndex, false);
                if (nextIndex < processData.length - 1) {
                    startProgressAnimation();
                } else {
                    progressBar.style.transition = 'none';
                    progressBar.style.width = '100%';
                }
            }, intervalTime);
        }

        function stopAutoSwap() {
            if (timer) {
                clearInterval(timer);
                timer = null;
            }
            stopProgressAnimation();
        }

        stepNodes.forEach(function (node) {
            node.addEventListener('click', function () {
                const index = parseInt(this.getAttribute('data-step'), 10);
                stopAutoSwap();
                updateStep(index, true);
                startAutoSwap();
            });
        });

        if (processSection) {
            processSection.addEventListener('mouseenter', function() {
                stopAutoSwap();
                const currentWidth = parseFloat(progressBar.style.width) || 0;
                progressBar.style.transition = 'none';
                progressBar.style.width = currentWidth + '%';
            });
            
            processSection.addEventListener('mouseleave', function() {
                startAutoSwap();
            });
        }

        updateStep(0, true);
        setTimeout(startAutoSwap, 1000);
    }

    safeInit(initProcessTimeline, 'initProcessTimeline');

    // ============================================================
    // EXPANDABLE CARDS - ACCORDION BEHAVIOR
    // ============================================================
    function initExpandableCards() {
        const cardsContainer = document.querySelector('.services-grid');
        if (!cardsContainer) return;

        cardsContainer.addEventListener('click', function (e) {
            const toggleBtn = e.target.closest('.expand-toggle');
            const header = e.target.closest('.service-card-header');
            const trigger = toggleBtn || header;
            if (!trigger) return;

            const card = trigger.closest('.expandable-card');
            if (!card || !cardsContainer.contains(card)) return;

            e.preventDefault();

            const isCurrentlyExpanded = card.classList.contains('expanded');

            cardsContainer.querySelectorAll('.expandable-card.expanded').forEach(function (c) {
                c.classList.remove('expanded');
            });

            if (!isCurrentlyExpanded) {
                card.classList.add('expanded');
            }
        });
    }

    safeInit(initExpandableCards, 'initExpandableCards');

    // ============================================================
    // BLOG LIST - FILTER BY TOPIC PILL
    // Shows/hides .blog-list-card articles based on their data-tag,
    // matched against the clicked pill's data-filter value.
    // ============================================================
    function initBlogFilter() {
        const pills = document.querySelectorAll('.blog-filter-pill');
        const cards = document.querySelectorAll('.blog-list-card');
        const emptyMsg = document.querySelector('.blog-feed-empty');
        if (!pills.length || !cards.length) return;

        pills.forEach(function (pill) {
            pill.addEventListener('click', function (e) {
                e.preventDefault();
                const filter = pill.getAttribute('data-filter');

                pills.forEach(function (p) { p.classList.remove('active'); p.setAttribute('aria-pressed', 'false'); });
                pill.classList.add('active');
                pill.setAttribute('aria-pressed', 'true');

                let visibleCount = 0;
                cards.forEach(function (card) {
                    const matches = filter === 'all' || card.getAttribute('data-tag') === filter;
                    card.style.display = matches ? '' : 'none';
                    if (matches) visibleCount++;
                });

                if (emptyMsg) {
                    emptyMsg.hidden = visibleCount !== 0;
                }
            });
        });
    }
    safeInit(initBlogFilter, 'initBlogFilter');

    // ============================================================
    // SIGNAL CARDS - FLIP CARD BEHAVIOR
    // ============================================================
    function initSignalCards() {
        const cards = document.querySelectorAll('.signal-card');
        if (!cards.length) return;

        cards.forEach(function (card) {
            const frontBtn = card.querySelector('.signal-card-front .signal-reveal-btn');
            const backBtn = card.querySelector('.signal-card-back .signal-reveal-btn-back');
            
            function flipToBack(e) {
                if (e) e.stopPropagation();
                card.classList.add('revealed');
            }
            
            function flipToFront(e) {
                if (e) e.stopPropagation();
                card.classList.remove('revealed');
            }
            
            if (frontBtn) {
                frontBtn.addEventListener('click', flipToBack);
            }
            
            if (backBtn) {
                backBtn.addEventListener('click', flipToFront);
            }
            
            const frontFace = card.querySelector('.signal-card-front');
            if (frontFace) {
                frontFace.addEventListener('click', function(e) {
                    if (!e.target.closest('.signal-reveal-btn')) {
                        card.classList.add('revealed');
                    }
                });
            }
            
            const backFace = card.querySelector('.signal-card-back');
            if (backFace) {
                backFace.addEventListener('click', function(e) {
                    if (!e.target.closest('.signal-reveal-btn-back')) {
                        card.classList.remove('revealed');
                    }
                });
            }
        });
    }

    safeInit(initSignalCards, 'initSignalCards');

    // ============================================================
    // FULL-SCREEN SCROLL - DISABLED (fixes header overlap on mobile)
    // ============================================================
    function initFullScreenScroll() {
        const isHomePage = window.location.pathname === '/' || 
                          window.location.pathname === '/index.html' ||
                          window.location.pathname.endsWith('index.html') ||
                          window.location.pathname === '';
        
        if (!isHomePage) return;
        
        const body = document.body;
        body.classList.add('home-page');
        
        // DISABLE the full-screen scroll experience entirely.
        // This fixes the header being pulled out of flow and overlapping content.
        // Sections will now flow naturally down the page.
        body.classList.add('home-page-flow');
        
        // Remove any existing full-screen container if it was created
        const container = document.querySelector('.fullscreen-scroll-container');
        if (container) {
            // Move sections back to their original parent
            const parent = container.parentNode;
            while (container.firstChild) {
                parent.insertBefore(container.firstChild, container);
            }
            container.remove();
        }
        
        // Reset any sections that might have inline styles
        document.querySelectorAll('.section-fullscreen').forEach(function(section) {
            section.style.minHeight = '';
            section.style.height = '';
            section.style.paddingTop = '';
            section.style.display = '';
            section.style.alignItems = '';
            section.style.justifyContent = '';
            section.style.flexShrink = '';
            section.style.width = '';
            section.style.scrollSnapAlign = '';
        });
        
        // Reset header
        const header = document.querySelector('header');
        if (header) {
            header.style.position = '';
            header.style.top = '';
            header.style.left = '';
            header.style.width = '';
            header.style.zIndex = '';
        }
        
        // Remove dot navigation if it exists
        const dotNav = document.querySelector('.section-nav-dots');
        if (dotNav) dotNav.remove();
        
        // Remove scroll indicators
        document.querySelectorAll('.scroll-indicator').forEach(function(el) {
            el.remove();
        });
        
        // Restore normal body overflow
        body.classList.remove('home-page-locked');
        body.style.overflow = '';
        
        // Re-enable native scrolling on the body
        document.documentElement.style.overflow = '';
        document.documentElement.style.overflow = '';
    }
    safeInit(initFullScreenScroll, 'initFullScreenScroll');

    // ============================================================
    // READY FOR BIG SCHOOL — ENTRY POPUP
    // ============================================================
    function initReadyForBigSchoolPopup() {
        // Set to true to re-enable the entry popup. Everything below is
        // left fully intact — flipping this back on is the only step needed.
        var RFBS_POPUP_ENABLED = false;
        if (!RFBS_POPUP_ENABLED) return;

        function openPopup() {
            const overlay = document.getElementById('rfbs-popup-overlay');
            if (!overlay) return false;
            overlay.classList.add('is-open');
            document.body.classList.add('rfbs-popup-open');
            const closeBtn = overlay.querySelector('.rfbs-popup-close');

            function closePopup() {
                overlay.classList.remove('is-open');
                document.body.classList.remove('rfbs-popup-open');
            }
            if (closeBtn && !closeBtn.dataset.bound) {
                closeBtn.addEventListener('click', closePopup);
                closeBtn.dataset.bound = "true";
            }
            if (!overlay.dataset.bound) {
                overlay.addEventListener('click', function (e) {
                    if (e.target === overlay) closePopup();
                });
                document.addEventListener('keydown', function (e) {
                    if (e.key === 'Escape') closePopup();
                });
                overlay.dataset.bound = "true";
            }
            return true;
        }
        // Try triggering the popup immediately or retry until DOM content is ready
        function triggerWithRetry(retriesLeft = 10) {
            setTimeout(function () {
                const success = openPopup();
                if (!success && retriesLeft > 0) {
                    triggerWithRetry(retriesLeft - 1);
                }
            }, 300);
        }
        // Trigger on initial page load / click navigation
        if (document.readyState === 'complete') {
            triggerWithRetry();
        } else {
            window.addEventListener('load', function () {
                triggerWithRetry();
            });
        }
        // Trigger on back/forward browser cache navigation
        window.addEventListener('pageshow', function () {
            triggerWithRetry();
        });
    }
    safeInit(initReadyForBigSchoolPopup, 'initReadyForBigSchoolPopup');

    // ============================================================
    // FAVICON
    // ============================================================
    function initFavicon() {
        if (document.querySelector('link[rel="icon"]')) return; // page already has its own tags

        const links = [
            { rel: 'icon', type: 'image/x-icon', href: GM_ROOT + 'images/favicon/favicon.ico' },
            { rel: 'icon', type: 'image/png', sizes: '16x16', href: GM_ROOT + 'images/favicon/favicon-16x16.png' },
            { rel: 'icon', type: 'image/png', sizes: '32x32', href: GM_ROOT + 'images/favicon/favicon-32x32.png' },
            { rel: 'apple-touch-icon', sizes: '180x180', href: GM_ROOT + 'images/favicon/apple-touch-icon.png' },
            { rel: 'manifest', href: GM_ROOT + 'site.webmanifest' }
        ];

        links.forEach(function (attrs) {
            const el = document.createElement('link');
            Object.keys(attrs).forEach(function (key) {
                el.setAttribute(key, attrs[key]);
            });
            document.head.appendChild(el);
        });

        const themeColor = document.createElement('meta');
        themeColor.setAttribute('name', 'theme-color');
        themeColor.setAttribute('content', '#1F3C88');
        document.head.appendChild(themeColor);
    }
    safeInit(initFavicon, 'initFavicon');

    // ============================================================
    // PHOTO LIGHTBOX (with gallery)
    // Click-to-enlarge for any <a class="about-rec-photo-link"> (About and
    // Workshops pages). If the same <figure> also holds hidden
    // <a class="about-rec-photo-more" href="..." data-alt="..."> links, they
    // become extra photos: the viewer shows previous / next arrows, a
    // "1 / 3" counter, and works with the arrow keys and swiping.
    // Does nothing on pages without those links. Without JS the link
    // simply opens the full image, so it degrades gracefully.
    // ============================================================
    function initPhotoLightbox() {
        const links = document.querySelectorAll('.about-rec-photo-link');
        if (!links.length) return;

        // Gallery styles live here so no CSS file change is needed.
        const style = document.createElement('style');
        style.textContent =
            '.gm-lightbox-nav{position:fixed;top:50%;transform:translateY(-50%);width:52px;height:52px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:#1F3C88;font-size:30px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 16px rgba(0,0,0,.3);z-index:2;padding:0}' +
            '.gm-lightbox-nav:hover{background:#fff}' +
            '.gm-lightbox-prev{left:18px}.gm-lightbox-next{right:18px}' +
            '.gm-lightbox-count{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.55);color:#fff;font:600 14px/1 Karla,sans-serif;padding:8px 14px;border-radius:999px;z-index:2}' +
            '@media(max-width:640px){.gm-lightbox-nav{width:44px;height:44px;font-size:26px}.gm-lightbox-prev{left:8px}.gm-lightbox-next{right:8px}}';
        document.head.appendChild(style);

        const overlay = document.createElement('div');
        overlay.className = 'gm-lightbox';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.hidden = true;
        overlay.innerHTML =
            '<button type="button" class="gm-lightbox-close" aria-label="' + (GM_ZH ? '关闭' : 'Close') + '">&times;</button>' +
            '<button type="button" class="gm-lightbox-nav gm-lightbox-prev" aria-label="' + (GM_ZH ? '上一张' : 'Previous photo') + '">&#8249;</button>' +
            '<img alt="" />' +
            '<button type="button" class="gm-lightbox-nav gm-lightbox-next" aria-label="' + (GM_ZH ? '下一张' : 'Next photo') + '">&#8250;</button>' +
            '<div class="gm-lightbox-count" aria-live="polite"></div>';
        document.body.appendChild(overlay);

        const bigImg = overlay.querySelector('img');
        const closeBtn = overlay.querySelector('.gm-lightbox-close');
        const prevBtn = overlay.querySelector('.gm-lightbox-prev');
        const nextBtn = overlay.querySelector('.gm-lightbox-next');
        const counter = overlay.querySelector('.gm-lightbox-count');
        let lastFocus = null;
        let photos = [];
        let index = 0;

        function show(i) {
            index = (i + photos.length) % photos.length;
            bigImg.src = photos[index].src;
            bigImg.alt = photos[index].alt;
            counter.textContent = (index + 1) + ' / ' + photos.length;
        }

        function openLightbox(link) {
            const thumb = link.querySelector('img');
            photos = [{ src: link.getAttribute('href'), alt: thumb ? thumb.alt : '' }];
            const figure = link.closest('figure');
            if (figure) {
                figure.querySelectorAll('.about-rec-photo-more').forEach(function (more) {
                    photos.push({ src: more.getAttribute('href'), alt: more.getAttribute('data-alt') || '' });
                });
            }
            const multi = photos.length > 1;
            prevBtn.hidden = nextBtn.hidden = counter.hidden = !multi;
            lastFocus = document.activeElement;
            show(0);
            overlay.hidden = false;
            document.documentElement.style.overflow = 'hidden';
            closeBtn.focus();
        }

        function closeLightbox() {
            overlay.hidden = true;
            bigImg.removeAttribute('src');
            document.documentElement.style.overflow = '';
            if (lastFocus && lastFocus.focus) lastFocus.focus();
        }

        links.forEach(function (link) {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                openLightbox(link);
            });
        });

        prevBtn.addEventListener('click', function (e) { e.stopPropagation(); show(index - 1); });
        nextBtn.addEventListener('click', function (e) { e.stopPropagation(); show(index + 1); });
        closeBtn.addEventListener('click', function (e) { e.stopPropagation(); closeLightbox(); });

        overlay.addEventListener('click', function (e) {
            if (e.target !== bigImg) closeLightbox();
        });

        document.addEventListener('keydown', function (e) {
            if (overlay.hidden) return;
            if (e.key === 'Escape') closeLightbox();
            else if (e.key === 'ArrowRight' && photos.length > 1) show(index + 1);
            else if (e.key === 'ArrowLeft' && photos.length > 1) show(index - 1);
        });

        // Swipe left / right on touch screens
        let touchX = null;
        overlay.addEventListener('touchstart', function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
        overlay.addEventListener('touchend', function (e) {
            if (touchX === null || photos.length < 2) return;
            const dx = e.changedTouches[0].clientX - touchX;
            touchX = null;
            if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
        }, { passive: true });
    }
    safeInit(initPhotoLightbox, 'initPhotoLightbox');

});
$(document).ready(function () {
    // --- 1. DATA ---
    const defaultTranslations = {
        en: {
            // Meta & General
            docTitle: "Adhm Amin | Portfolio",
            navBrand: "Adhm Amin",
            navAbout: "About",
            navExperience: "Experience",
            navProjects: "Projects",
            navSkills: "Skills",
            navContact: "Contact",
            // Hero
            heroTitle: "Hi, I'm Adhm Amin 👋",
            heroSubtitle: "Product Owner | Requirements Engineer | Business Analyst",
            heroButton: "View My Work",
            downloadResume: "Download Resume",
            // About
            aboutTitle: "About Me",
            aboutText: "A dedicated and results-oriented Product Owner with a solid background in requirements engineering and business analysis. I excel at bridging the gap between stakeholders and development teams, translating complex business needs into clear, actionable user stories. My passion lies in driving product success through meticulous planning, prioritization, and a deep understanding of user needs.",
            // Experience
            experience: [
                { id: "exp1", date: "Apr 2024 - present", title: "Product Owner", company: "Gulf Terminal for software solutions", duties: ["Acted as the main bridge between stakeholders and development teams.", "Led backlog refinement sessions and prioritized features.", "Authored comprehensive user stories with acceptance criteria.", "Facilitated daily stand-up meetings to monitor progress."]},
                { id: "exp2", date: "Oct 2023 - Mar 2024", title: "Requirements Engineer", company: "Self-Employed", duties: ["Conducted interviews and workshops to gather information.", "Analyzed requirements to identify conflicts and gaps.", "Wrote requirement specifications, user stories, and use cases.", "Created visual models (e.g., flowcharts, UML diagrams)."]},
                { id: "exp3", date: "May 2020 - Aug 2023", title: "Business Analyst", company: "Free lancer", duties: ["Conducted stakeholder interviews to understand business needs.", "Documented and validated requirements using tools like BRDs.", "Collected and visualized data to support strategic decisions.", "Prepared detailed reports, process flows, and presentations."]},
            ],
            // Skills
            skillsTitle: "Skills",
            hardSkillsTitle: "Hard Skills",
            softSkillsTitle: "Soft Skills",
            hardSkills: [
                { id: "hs1", name: "Backlog Management", icon: "fas fa-tasks" }, { id: "hs2", name: "User Stories", icon: "fas fa-book-open" }, { id: "hs3", name: "Roadmapping", icon: "fas fa-map-signs" }, { id: "hs4", name: "Agile/Scrum", icon: "fas fa-sync-alt" }, { id: "hs5", name: "Sprint Planning", icon: "fas fa-calendar-alt" }, { id: "hs6", name: "Requirement Gathering", icon: "fas fa-clipboard-list" }, { id: "hs7", name: "Data Analysis", icon: "fas fa-chart-line" }, { id: "hs8", name: "UML", icon: "fas fa-project-diagram" }, { id: "hs9", name: "Azure DevOps", icon: "fab fa-microsoft" },
            ],
            softSkills: [
                 { id: "ss1", name: "Teamwork", icon: "fas fa-users" }, { id: "ss2", name: "Communication", icon: "fas fa-comments" }, { id: "ss3", name: "Fast learner", icon: "fas fa-brain" }, { id: "ss4", name: "Critical thinking", icon: "fas fa-lightbulb" }, { id: "ss5", name: "Agile mindset", icon: "fas fa-running" }, { id: "ss6", name: "Problem-solving", icon: "fas fa-puzzle-piece" }, { id: "ss7", name: "Time management", icon: "fas fa-clock" },
            ],
            // Contact
            contactTitle: "Get In Touch",
            contactText: "I'm always open to discussing new projects or opportunities. Feel free to reach out!",
            contact: { email: "mailto:adhmamin20@gmail.com", linkedin: "https://linkedin.com/in/adhm-amin-354781201", github: "https://github.com/adhmamin2000", whatsapp: "https://wa.me/201118406333" },
            // Projects
            projectsTitle: "Projects",
            projects: [
                { id: "p1", name: "Pivot Management System", category: "Agriculture", description: "A comprehensive system for managing agricultural pivots, allowing for remote monitoring, control, and optimization of irrigation processes to improve crop yield and conserve water.", images: ["https://placehold.co/600x400/28a745/white?text=Dashboard", "https://placehold.co/600x400/28a745/white?text=Pivot+Control"], userStories: [{ as: "a Farmer", want: "to remotely start or stop an irrigation pivot", so: "I can manage my fields efficiently without being physically present." , ac: ["The system must show the real-time status of the pivot (on/off)."] }]},
                { id: "p2", name: "Takallam", category: "E-Learning", description: "An e-learning platform designed to connect students with tutors for one-on-one sessions, featuring scheduling, video conferencing, and a shared whiteboard.", images: ["https://placehold.co/600x400/007bff/white?text=Tutor+Search", "https://placehold.co/600x400/007bff/white?text=Virtual+Classroom"], userStories: [{ as: "a Student", want: "to search for tutors by subject and availability", so: "I can easily find a suitable tutor for my learning needs." , ac: ["Search results must be filterable by subject, rating, and price."] }] },
                { id: "p3", name: "PMO", category: "Projects management", description: "A Project Management Office (PMO) dashboard to track the status, budget, and resources of multiple ongoing projects within an organization.", images: ["https://placehold.co/600x400/6f42c1/white?text=Main+Dashboard", "https://placehold.co/600x400/6f42c1/white?text=Project+Timeline"], userStories: [{ as: "a Project Manager", want: "to update the status of my project tasks", so: "all stakeholders have a real-time view of the project's progress." , ac: ["Changes to task status should be reflected in the project's overall completion percentage."] }]}
            ],
            // Modal Specific
            modalWireframes: "Wireframes",
            modalUserStories: "Sample User Stories",
            storyAs: "As a",
            storyWant: "I want",
            storySo: "So that",
            storyAC: "Acceptance Criteria",
        },
        ar: {
            // Meta & General
            docTitle: "ادهم امين | ملف أعمال",
            navBrand: "ادهم امين", navAbout: "عني", navExperience: "الخبرة", navProjects: "المشاريع", navSkills: "المهارات", navContact: "تواصل",
            // Hero
            heroTitle: "مرحباً، أنا ادهم امين 👋", heroSubtitle: "مالك المنتج | مهندس متطلبات | محلل أعمال", heroButton: "شاهد أعمالي", downloadResume: "تحميل السيرة الذاتية",
            // About
            aboutTitle: "عني", aboutText: "مالك منتج متخصص وموجه نحو تحقيق النتائج، ولدي خلفية قوية في هندسة المتطلبات وتحليل الأعمال. أتفوق في سد الفجوة بين أصحاب المصلحة وفرق التطوير، وترجمة احتياجات العمل المعقدة إلى قصص مستخدم واضحة وقابلة للتنفيذ. يكمن شغفي في دفع نجاح المنتج من خلال التخطيط الدقيق وتحديد الأولويات والفهم العميق لاحتياجات المستخدم.",
            // Experience
            experienceTitle: "الخبرة المهنية",
            experience: [
                { id: "exp1", date: "أبريل 2024 - حالي", title: "مالك المنتج", company: "Gulf Terminal لحلول البرمجيات", duties: ["عملت كجسر رئيسي بين أصحاب المصلحة وفرق التطوير.", "قمت بقيادة جلسات تنقيح قائمة الأعمال وتحديد أولويات الميزات.", "قمت بصياغة قصص مستخدم شاملة مع معايير القبول.", "سهلت الاجتماعات اليومية لمراقبة التقدم."] },
                { id: "exp2", date: "أكتوبر 2023 - مارس 2024", title: "مهندس متطلبات", company: "عمل حر", duties: ["أجريت مقابلات وورش عمل لجمع المعلومات.", "قمت بتحليل المتطلبات لتحديد التعارضات والفجوات.", "كتبت مواصفات المتطلبات وقصص المستخدم وحالات الاستخدام.", "أنشأت نماذج مرئية (مثل المخططات الانسيابية ومخططات UML)."] },
                { id: "exp3", date: "مايو 2020 - أغسطس 2023", title: "محلل أعمال", company: "عمل حر", duties: ["أجريت مقابلات مع أصحاب المصلحة لفهم احتياجات العمل.", "قمت بتوثيق المتطلبات والتحقق منها باستخدام أدوات مثل BRDs.", "جمعت البيانات وتصورتها لدعم القرارات الاستراتيجية.", "أعددت تقارير مفصلة ومخططات عمليات وعروض تقديمية."] },
            ],
            // Skills
            skillsTitle: "المهارات", hardSkillsTitle: "المهارات التقنية", softSkillsTitle: "المهارات الشخصية",
            hardSkills: [
                { id: "hs1", name: "إدارة قائمة الأعمال", icon: "fas fa-tasks" }, { id: "hs2", name: "قصص المستخدم", icon: "fas fa-book-open" }, { id: "hs3", name: "تخطيط المنتجات", icon: "fas fa-map-signs" }, { id: "hs4", name: "أجايل/سكرم", icon: "fas fa-sync-alt" }, { id: "hs5", name: "تخطيط السبرنت", icon: "fas fa-calendar-alt" }, { id: "hs6", name: "جمع المتطلبات", icon: "fas fa-clipboard-list" }, { id: "hs7", name: "تحليل البيانات", icon: "fas fa-chart-line" }, { id: "hs8", name: "UML", icon: "fas fa-project-diagram" }, { id: "hs9", name: "Azure DevOps", icon: "fab fa-microsoft" },
            ],
            softSkills: [
                 { id: "ss1", name: "العمل الجماعي", icon: "fas fa-users" }, { id: "ss2", name: "التواصل", icon: "fas fa-comments" }, { id: "ss3", name: "سريع التعلم", icon: "fas fa-brain" }, { id: "ss4", name: "التفكير النقدي", icon: "fas fa-lightbulb" }, { id: "ss5", name: "عقلية أجايل", icon: "fas fa-running" }, { id: "ss6", name: "حل المشكلات", icon: "fas fa-puzzle-piece" }, { id: "ss7", name: "إدارة الوقت", icon: "fas fa-clock" },
            ],
            // Contact
            contactTitle: "تواصل معي", contactText: "أنا دائماً منفتح لمناقشة المشاريع أو الفرص الجديدة. لا تتردد في التواصل!",
            contact: { email: "mailto:adhmamin20@gmail.com", linkedin: "https://linkedin.com/in/adhm-amin-354781201", github: "https://github.com/adhmamin2000", whatsapp: "https://wa.me/201118406333" },
            // Projects
            projectsTitle: "المشاريع",
            projects: [
                { id: "p1", name: "نظام إدارة المحاور", category: "زراعة", description: "نظام شامل لإدارة المحاور الزراعية، يسمح بالمراقبة والتحكم عن بعد وتحسين عمليات الري لزيادة إنتاجية المحاصيل والحفاظ على المياه.", images: ["https://placehold.co/600x400/28a745/white?text=Dashboard", "https://placehold.co/600x400/28a745/white?text=Pivot+Control"], userStories: [{ as: "مزارع", want: "أن أتمكن من تشغيل أو إيقاف محور الري عن بعد", so: "لأتمكن من إدارة حقولي بكفاءة دون الحاجة لوجودي الفعلي.", ac: ["يجب أن يعرض النظام الحالة الفورية للمحور (يعمل/متوقف)."] }] },
                { id: "p2", name: "تكلم", category: "تعليم إلكتروني", description: "منصة تعليم إلكتروني مصممة لربط الطلاب بالمعلمين لجلسات فردية، تتميز بجدولة المواعيد ومؤتمرات الفيديو ولوحة بيضاء مشتركة.", images: ["https://placehold.co/600x400/007bff/white?text=Tutor+Search", "https://placehold.co/600x400/007bff/white?text=Virtual+Classroom"], userStories: [{ as: "طالب", want: "أن أبحث عن معلمين حسب المادة والتوافر", so: "لأتمكن من العثور بسهولة على معلم مناسب لاحتياجاتي التعليمية.", ac: ["يجب أن تكون نتائج البحث قابلة للتصفية حسب المادة والتقييم والسعر."] }] },
            ],
            // Modal Specific
            modalWireframes: "النماذج الأولية", modalUserStories: "أمثلة لقصص المستخدم",
            storyAs: "بصفتي", storyWant: "أريد أن", storySo: "حتى أتمكن من", storyAC: "معايير القبول",
        },
    };

    // --- 2. STATE MANAGEMENT & DATA STORE ---
    let currentLang = "en";
    let currentTheme = localStorage.getItem("theme") || "dark";
    let portfolioDataStore = {};
    const editProjectModalEl = document.getElementById('editProjectModal');
    const editProjectModal = new bootstrap.Modal(editProjectModalEl);
    const deleteConfirmModalEl = document.getElementById('deleteConfirmModal');
    const deleteConfirmModal = new bootstrap.Modal(deleteConfirmModalEl);
    const PROJECTS_PER_PAGE = 3;
    let currentProjectsPage = 1;
    let projectToDeleteId = null;


    function initDataStore() {
        const storedData = localStorage.getItem('portfolio_data_store');
        if (storedData) {
            portfolioDataStore = JSON.parse(storedData);
        } else {
            portfolioDataStore = JSON.parse(JSON.stringify(defaultTranslations)); // Deep copy
            localStorage.setItem('portfolio_data_store', JSON.stringify(portfolioDataStore));
        }
    }

    function getData(lang) {
        return portfolioDataStore[lang] || defaultTranslations[lang];
    }

    function saveData(lang, data, successMessage) {
        showLoader();
        setTimeout(() => {
            portfolioDataStore[lang] = data;
            localStorage.setItem('portfolio_data_store', JSON.stringify(portfolioDataStore));
            setLanguage(lang); // Full refresh
            hideLoader();
            showToast(successMessage || "Changes saved successfully!");
        }, 500);
    }

    // --- 3. UI GENERATION & UX FUNCTIONS ---
    function showLoader() { $('#loader-overlay').removeClass('d-none'); }
    function hideLoader() { $('#loader-overlay').addClass('d-none'); }

    function showToast(message, type = 'success') {
        const toastId = 'toast-' + Date.now();
        const toastIcon = type === 'success' ? '<i class="fas fa-check-circle me-2"></i>' : '<i class="fas fa-times-circle me-2"></i>';
        const toastHTML = `<div id="${toastId}" class="toast align-items-center text-bg-${type} border-0" role="alert" aria-live="assertive" aria-atomic="true"><div class="d-flex"><div class="toast-body">${toastIcon} ${message}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div></div>`;
        $('.toast-container').append(toastHTML);
        const toast = new bootstrap.Toast(document.getElementById(toastId), { delay: 3000 });
        toast.show();
        toast.el.addEventListener('hidden.bs.toast', () => toast.el.remove());
    }

    function generateTimeline(experienceData) {
        const timelineContainer = $(".timeline");
        timelineContainer.empty();
        experienceData.forEach((item) => {
            const dutiesList = (item.duties || []).map(duty => `<li>${duty}</li>`).join('');
            const timelineItem = `<div class="timeline-item"><div class="timeline-dot"></div><div class="timeline-content hidden-anim"><div class="timeline-date">${item.date}</div><h3>${item.title}</h3><p class="text-muted">${item.company}</p><ul>${dutiesList}</ul></div></div>`;
            timelineContainer.append(timelineItem);
        });
    }

    function renderProjectsPage(lang, page) {
        currentProjectsPage = page;
        const allProjects = getData(lang).projects || [];
        $("#projects-container, #projects-pagination").empty();
        const totalPages = Math.ceil(allProjects.length / PROJECTS_PER_PAGE);
        $("#projects-pagination-nav").toggleClass('d-none', totalPages <= 1);
        const projectsToShow = allProjects.slice((page - 1) * PROJECTS_PER_PAGE, page * PROJECTS_PER_PAGE);

        projectsToShow.forEach((project) => {
            $("#projects-container").append(`<div class="col-lg-4 col-md-6"><div class="project-card hidden-anim" data-bs-toggle="modal" data-bs-target="#projectModal" data-project-id="${project.id}"><div class="project-card-body"><span class="badge">${project.category}</span><h4 class="mt-3">${project.name}</h4></div></div></div>`);
        });

        if (totalPages > 1) {
            for (let i = 1; i <= totalPages; i++) {
                $("#projects-pagination").append(`<li class="${i === page ? 'page-item active' : 'page-item'}"><a class="page-link" href="#" data-page="${i}">${i}</a></li>`);
            }
        }
        initScrollAnimations();
    }

    function generateSkills(skillsData, containerId) {
        const container = $(`#${containerId}`);
        container.empty();
        skillsData.forEach(skill => {
            container.append(`<div class="skill-card hidden-anim"><i class="${skill.icon}"></i><span>${skill.name}</span></div>`);
        });
    }

    // --- 4. MAIN LANGUAGE & THEME FUNCTIONS ---
    function setLanguage(lang) {
        currentLang = lang;
        const data = getData(lang);

        if (lang === "ar") {
            $("html").attr("dir", "rtl").attr("lang", "ar");
            $("#rtl-stylesheet").prop("disabled", false);
            $("body").css("font-family", "'Cairo', sans-serif");
        } else {
            $("html").attr("dir", "ltr").attr("lang", "en");
            $("#rtl-stylesheet").prop("disabled", true);
            $("body").css("font-family", "'Poppins', sans-serif");
        }
        $('#language-toggle-btn').text(lang.toUpperCase());

        document.title = data.docTitle;
        // Static text
        $(".navbar-brand").text(data.navBrand);
        $(".nav-link[href='#about']").text(data.navAbout);
        $(".nav-link[href='#experience']").text(data.navExperience);
        $(".nav-link[href='#projects']").text(data.navProjects);
        $(".nav-link[href='#skills']").text(data.navSkills);
        $(".nav-link[href='#contact']").text(data.navContact);
        $("#hero h1").text(data.heroTitle);
        $("#hero h2").text(data.heroSubtitle);
        $("#hero .btn-primary").text(data.heroButton);
        $("#download-resume-btn").text(data.downloadResume);
        $("#about h2").text(data.aboutTitle);
        $("#about .lead").text(data.aboutText);
        $("#experience h2").text(data.experienceTitle);
        $("#projects h2").text(data.projectsTitle);
        $("#skills h2").text(data.skillsTitle);
        $("#skills .skills-subtitle").first().text(data.hardSkillsTitle);
        $("#skills .skills-subtitle").last().text(data.softSkillsTitle);
        $("#contact h2").text(data.contactTitle);
        $("#contact p").first().text(data.contactText);
        $("footer p").first().html(data.footerText);

        // Dynamic content
        generateTimeline(data.experience || []);
        renderProjectsPage(lang, 1);
        generateSkills(data.hardSkills || [], 'hard-skills-container');
        generateSkills(data.softSkills || [], 'soft-skills-container');
        
        // Contact Links
        $('#email-link').attr('href', data.contact.email);
        $('#linkedin-link').attr('href', data.contact.linkedin);
        $('#github-link').attr('href', data.contact.github);
        $('#whatsapp-link').attr('href', data.contact.whatsapp);

        if (!$('#dashboard').hasClass('d-none')) {
            populateDashboard(lang);
        }
        initScrollAnimations();
    }

    function applyTheme(theme) {
        currentTheme = theme;
        $("html").attr("data-bs-theme", theme);
        $("#theme-toggle-btn i").toggleClass("fa-moon fa-sun", theme === "light");
        $("#theme-toggle-btn i").toggleClass("fa-sun", theme === "dark");
        localStorage.setItem("theme", theme);
        if (typeof initGradientMesh === 'function') initGradientMesh(theme);
    }

    // --- 5. EVENT HANDLERS & INITIALIZATION ---
    $("#theme-toggle-btn").on("click", () => applyTheme(currentTheme === "dark" ? "light" : "dark"));
    $("#language-toggle-btn").on("click", () => setLanguage(currentLang === "en" ? "ar" : "en"));

    $(window).on("scroll", () => {
        $("#main-nav").toggleClass("navbar-scrolled", $(window).scrollTop() > 50);
        $('.fab-back-to-top').toggleClass('d-none', $(window).scrollTop() < 300);
    });

    $('.fab-back-to-top').on('click', e => { e.preventDefault(); $('html, body').animate({ scrollTop: 0 }, 300); });

    $('#projects-pagination').on('click', '.page-link', function(e) {
        e.preventDefault();
        const page = $(this).data('page');
        if (page !== currentProjectsPage) {
            renderProjectsPage(currentLang, page);
            $('html, body').animate({ scrollTop: $("#projects").offset().top - 80 }, 300);
        }
    });

    $('#projectModal').on('show.bs.modal', function (event) {
        const projectId = $(event.relatedTarget).data('project-id');
        const data = getData(currentLang);
        const projectData = (data.projects || []).find(p => p.id === projectId);
        if (!projectData) return;
        
        $(this).find('.modal-title').text(projectData.name);
        $(this).find('#projectModalCategory').text(projectData.category)
        $(this).find('#projectModalDescription').text(projectData.description);
        $(this).find('.modal-subtitle').first().text(data.modalWireframes);
        $(this).find('.modal-subtitle').last().text(data.modalUserStories);
        
        const carouselInner = $(this).find('.carousel-inner').empty();
        (projectData.images || []).forEach((img, i) => carouselInner.append(`<div class="carousel-item ${i === 0 ? 'active' : ''}"><img src="${img}" class="d-block w-100" alt="Project screenshot ${i+1}"></div>`));
        
        const storiesContainer = $(this).find('#projectModalUserStories').empty();
        (projectData.userStories || []).forEach(s => {
            const acceptanceCriteria = (s.ac && s.ac.length > 0) ? `<div class="ac-title">${data.storyAC}</div><ul class="ac-list">${s.ac.map(i => `<li>${i}</li>`).join('')}</ul>` : '';
            const storyHTML = `
                <div class="user-story-card">
                    <div class="user-story-part">
                        <span class="user-story-label">${data.storyAs}</span>
                        <p class="user-story-text">${s.as}</p>
                    </div>
                    <div class="user-story-part">
                        <span class="user-story-label">${data.storyWant}</span>
                        <p class="user-story-text">${s.want}</p>
                    </div>
                    <div class="user-story-part">
                        <span class="user-story-label">${data.storySo}</span>
                        <p class="user-story-text">${s.so}</p>
                    </div>
                    ${acceptanceCriteria}
                </div>`;
            storiesContainer.append(storyHTML);
        });
    });
    
    function initScrollAnimations() {
        const observer = new IntersectionObserver((entries) => entries.forEach(e => e.isIntersecting && $(e.target).addClass('show-anim')), { threshold: 0.1 });
        $('.hidden-anim').each(function() { observer.observe(this); });
    }
    
    // --- 6. DASHBOARD LOGIC ---
    $('#dashboard-login').on('click', function(e) {
        e.preventDefault();
        const password = prompt('Enter admin password:');
        if (password === 'admin') {
            $('#dashboard').removeClass('d-none');
            populateDashboard(currentLang);
            $('html, body').animate({ scrollTop: $("#dashboard").offset().top - 80 }, 800);
        } else if (password !== null) alert('Incorrect password.');
    });

    function populateDashboard(lang) {
        const data = getData(lang);
        // General
        $('#hero-title-input').val(data.heroTitle);
        $('#hero-subtitle-input').val(data.heroSubtitle);
        $('#about-text-input').val(data.aboutText);
        // Contact
        $('#email-input').val(data.contact.email);
        $('#linkedin-input').val(data.contact.linkedin);
        $('#github-input').val(data.contact.github);
        $('#whatsapp-input').val(data.contact.whatsapp);
        // Projects Table
        populateProjectsTable(data.projects || []);
        // Dynamic Forms
        populateDynamicForm('experience-items-container', data.experience || [], generateExperienceFormGroup);
        populateDynamicForm('hard-skills-form-container', data.hardSkills || [], generateSkillFormGroup);
        populateDynamicForm('soft-skills-form-container', data.softSkills || [], generateSkillFormGroup);
    }

    function populateProjectsTable(projects) {
        const tableBody = $('#project-dashboard-table').empty();
        if (projects.length === 0) {
            tableBody.append('<tr><td colspan="3" class="text-center py-4">No projects yet.</td></tr>');
            return;
        }
        projects.forEach(p => tableBody.append(`<tr><td>${p.name}</td><td>${p.category}</td><td class="text-end"><button class="btn btn-sm btn-outline-primary edit-project-btn" data-project-id="${p.id}">Edit</button><button class="btn btn-sm btn-outline-danger delete-project-btn ms-2" data-project-id="${p.id}" data-project-name="${p.name}">Delete</button></td></tr>`));
    }

    function populateDynamicForm(containerId, items, generator) {
        const container = $(`#${containerId}`).empty();
        items.forEach(item => container.append(generator(item)));
    }
    
    // Form Generators
    const generateExperienceFormGroup = (item = {}) => `<div class="dynamic-form-group" data-id="${item.id || ''}"><button type="button" class="remove-dynamic-item-btn" title="Remove">&times;</button><div class="row"><div class="col-md-6 mb-2"><label class="form-label small">Date</label><input type="text" class="form-control form-control-sm exp-date" value="${item.date || ''}"></div><div class="col-md-6 mb-2"><label class="form-label small">Company</label><input type="text" class="form-control form-control-sm exp-company" value="${item.company || ''}"></div></div><div class="mb-2"><label class="form-label small">Title</label><input type="text" class="form-control form-control-sm exp-title" value="${item.title || ''}"></div><div><label class="form-label small">Duties (one per line)</label><textarea class="form-control form-control-sm exp-duties" rows="3">${(item.duties || []).join('\n')}</textarea></div></div>`;
    const generateSkillFormGroup = (item = {}) => `<div class="dynamic-form-group" data-id="${item.id || ''}"><button type="button" class="remove-dynamic-item-btn" title="Remove">&times;</button><div class="row"><div class="col-md-6 mb-2"><label class="form-label small">Skill Name</label><input type="text" class="form-control form-control-sm skill-name" value="${item.name || ''}"></div><div class="col-md-6 mb-2"><label class="form-label small">Font Awesome Icon</label><input type="text" class="form-control form-control-sm skill-icon" value="${item.icon || ''}"></div></div></div>`;
    
    // Add/Remove buttons
    $('#add-experience-btn').on('click', () => $('#experience-items-container').append(generateExperienceFormGroup()));
    $('#add-hard-skill-btn').on('click', () => $('#hard-skills-form-container').append(generateSkillFormGroup()));
    $('#add-soft-skill-btn').on('click', () => $('#soft-skills-form-container').append(generateSkillFormGroup()));
    $('#dashboard').on('click', '.remove-dynamic-item-btn', function() { $(this).closest('.dynamic-form-group').remove(); });
    
    // Save Handlers
    $('#general-form').on('submit', e => { e.preventDefault(); let d = getData(currentLang); d.heroTitle = $('#hero-title-input').val(); d.heroSubtitle = $('#hero-subtitle-input').val(); d.aboutText = $('#about-text-input').val(); saveData(currentLang, d, 'General info updated.'); });
    $('#contact-form').on('submit', e => { e.preventDefault(); let d = getData(currentLang); d.contact.email = $('#email-input').val(); d.contact.linkedin = $('#linkedin-input').val(); d.contact.github = $('#github-input').val(); d.contact.whatsapp = $('#whatsapp-input').val(); saveData(currentLang, d, 'Contact links updated.'); });
    $('#experience-form').on('submit', e => { e.preventDefault(); let d = getData(currentLang); d.experience = []; $('#experience-items-container .dynamic-form-group').each(function() { d.experience.push({ id: $(this).data('id') || `exp${Date.now()}`, date: $(this).find('.exp-date').val(), title: $(this).find('.exp-title').val(), company: $(this).find('.exp-company').val(), duties: $(this).find('.exp-duties').val().split('\n').filter(l => l.trim() !== '') }); }); saveData(currentLang, d, 'Experience updated.'); });
    $('#skills-form').on('submit', e => { e.preventDefault(); let d = getData(currentLang); d.hardSkills = []; d.softSkills = []; $('#hard-skills-form-container .dynamic-form-group').each(function() { d.hardSkills.push({ id: $(this).data('id') || `hs${Date.now()}`, name: $(this).find('.skill-name').val(), icon: $(this).find('.skill-icon').val() }); }); $('#soft-skills-form-container .dynamic-form-group').each(function() { d.softSkills.push({ id: $(this).data('id') || `ss${Date.now()}`, name: $(this).find('.skill-name').val(), icon: $(this).find('.skill-icon').val() }); }); saveData(currentLang, d, 'Skills updated.'); });

    // --- Project Management (Adapted for new structure) ---
    const generateUserStoryFormGroup = (s = {}) => `<div class="dynamic-form-group user-story-form-group"><button type="button" class="remove-dynamic-item-btn" title="Remove">&times;</button><div class="mb-2"><label class="form-label small">As a...</label><input type="text" class="form-control form-control-sm user-story-as" value="${s.as||''}"></div><div class="mb-2"><label class="form-label small">I want to...</label><input type="text" class="form-control form-control-sm user-story-want" value="${s.want||''}"></div><div class="mb-2"><label class="form-label small">So that...</label><input type="text" class="form-control form-control-sm user-story-so" value="${s.so||''}"></div><div><label class="form-label small">Acceptance Criteria (one per line)</label><textarea rows="3" class="form-control form-control-sm user-story-ac">${(s.ac||[]).join('\n')}</textarea></div></div>`;
    $('#add-user-story-btn').on('click', () => $('#user-stories-container-form').append(generateUserStoryFormGroup()));
    $('#editProjectModal').on('click', '.remove-dynamic-item-btn', function() { $(this).closest('.dynamic-form-group').remove(); });
    $('#add-new-project-btn').on('click', () => { $('#project-form')[0].reset(); $('#project-form').removeClass('was-validated'); $('#project-id-input').val(''); $('#editProjectModalLabel').text('Add New Project'); $('#user-stories-container-form').empty().append(generateUserStoryFormGroup()); editProjectModal.show(); });
    $('#projects-tab-pane').on('click', '.edit-project-btn', function() { const p = getData(currentLang).projects.find(p => p.id === $(this).data('project-id')); if(p){ $('#project-form')[0].reset(); $('#project-form').removeClass('was-validated'); $('#editProjectModalLabel').text('Edit Project'); $('#project-id-input').val(p.id); $('#project-name').val(p.name); $('#project-category').val(p.category); $('#project-description').val(p.description); $('#project-images').val((p.images || []).join(', ')); const uC = $('#user-stories-container-form').empty(); if (p.userStories && p.userStories.length > 0) p.userStories.forEach(s => uC.append(generateUserStoryFormGroup(s))); else uC.append(generateUserStoryFormGroup()); editProjectModal.show(); }});
    editProjectModalEl.addEventListener('shown.bs.modal', () => $('#project-name').trigger('focus'));
    $('#projects-tab-pane').on('click', '.delete-project-btn', function() { projectToDeleteId = $(this).data('project-id'); $('#project-to-delete-name').text($(this).data('project-name')); deleteConfirmModal.show(); });
    $('#confirm-delete-btn').on('click', () => { if(projectToDeleteId) { let d = getData(currentLang); d.projects = d.projects.filter(p => p.id !== projectToDeleteId); projectToDeleteId = null; saveData(currentLang, d, "Project deleted."); deleteConfirmModal.hide(); } });
    $('#project-form').on('submit', function(e) { e.preventDefault(); if (!this.checkValidity()) { e.stopPropagation(); $(this).addClass('was-validated'); return; } $(this).removeClass('was-validated'); const pId = $('#project-id-input').val(); const isNew = !pId; let data = getData(currentLang); const p = { id: pId || `p${Date.now()}`, name: $('#project-name').val(), category: $('#project-category').val(), description: $('#project-description').val(), images: $('#project-images').val().split(',').map(u=>u.trim()).filter(Boolean), userStories: [] }; $('.user-story-form-group').each(function() { const s = { as: $(this).find('.user-story-as').val(), want: $(this).find('.user-story-want').val(), so: $(this).find('.user-story-so').val(), ac: $(this).find('.user-story-ac').val().split('\n').filter(Boolean) }; if(s.as||s.want||s.so) p.userStories.push(s); }); if (isNew) data.projects.push(p); else data.projects = data.projects.map(proj => proj.id === pId ? p : proj); saveData(currentLang, data, isNew ? "Project added." : "Project updated."); editProjectModal.hide(); });

    // --- 7. CV GENERATION ---
    $('#download-resume-btn').on('click', function() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        const cvData = { // Extracted from user's image
            name: "Adhm Amin",
            title: "Product Owner",
            contact: [
                "adhmamin20@gmail.com", "+201118406333", "Mansoura", "07/02/2000",
                "Egyptian", "Single", "Postponed", "linkedin.com/in/adhm-amin-354781201"
            ],
            experience: [
                { title: "Product Owner", company: "Gulf Terminal for software solutions", date: "Apr 2024 - present", points: ["Acted as the main bridge between stakeholders and development teams, ensuring all business requirements were gathered and well-defined.", "Led backlog refinement sessions, prioritized features, and maintained a clear product roadmap.", "Authored comprehensive user stories with acceptance criteria to guide development.", "Facilitated daily stand-up meetings to monitor progress and remove blockers."] },
                { title: "Requirements Engineer", company: "Self-Employed", date: "Oct 2023 - Mar 2024", points: ["Conduct interviews, workshops, and surveys to gather information from stakeholders.", "Use techniques such as brainstorming, prototyping, and use case analysis to elicit requirements.", "Analyze gathered information to identify conflicts, gaps, and dependencies.", "Create visual models (e.g., flowcharts, UML diagrams) to represent requirements clearly."] },
                { title: "Business Analyst", company: "Free lancer", date: "May 2020 - Aug 2023", points: ["Conduct stakeholder interviews, workshops, and surveys to understand business needs.", "Document and validate requirements using tools like BRDs, FRDs, or user stories.", "Collect, interpret, and visualize data to support strategic decisions."]}
            ],
            education: { degree: "Mechatronics Bachelor's", university: "Mansoura University", date: "2018 - 2023", details: ["Grade of Graduation – Very Good with honor", "Graduation Project - Rotary Parking System with Solar Panels and IOT Application", "Grade of Project – A+"] },
            skills: {
                "Product Ownership": ["Backlog Management", "User Stories", "Roadmapping", "Stakeholder Communication"],
                "Agile/Scrum": ["Sprint Planning", "Stand-up Facilitation", "Refinement Sessions"],
                "Business Analysis": ["Requirement Gathering", "BRDs, FRDs, UML", "Process Modeling"],
                "Data & Decision-Making": ["Data Interpretation & Reporting", "Metrics & KPIs Definition", "Data-Driven Decision Making"]
            },
            softwares: ["Balsamiq, Visily AI", "Azure DevOps, Trello", "Excel, Google Sheets", "Microsoft Word, Google Docs"]
        };
        
        let y = 20;
        const leftMargin = 15;
        const rightMargin = 195;
        const bullet = "\u2022";

        doc.setFontSize(22).setFont('helvetica', 'bold').text(cvData.name, doc.internal.pageSize.getWidth() / 2, y, { align: 'center' }); y += 8;
        doc.setFontSize(14).setFont('helvetica', 'normal').text(cvData.title, doc.internal.pageSize.getWidth() / 2, y, { align: 'center' }); y += 10;
        doc.setFontSize(9).setTextColor(100);
        doc.text(cvData.contact.slice(0, 4).join(' | '), doc.internal.pageSize.getWidth() / 2, y, { align: 'center' }); y += 5;
        doc.text(cvData.contact.slice(4).join(' | '), doc.internal.pageSize.getWidth() / 2, y, { align: 'center' }); y += 10;
        
        const drawSectionHeader = (title) => { doc.setFontSize(14).setFont('helvetica', 'bold').setTextColor(0).text(title, leftMargin, y); doc.setLineWidth(0.5).line(leftMargin, y+2, rightMargin, y+2); y += 10; };
        
        drawSectionHeader("PROFESSIONAL EXPERIENCE");
        cvData.experience.forEach(exp => {
            doc.setFontSize(11).setFont('helvetica', 'bold').text(exp.title, leftMargin, y);
            doc.setFont('helvetica', 'normal').text(exp.date, rightMargin, y, { align: 'right' }); y += 5;
            doc.setFontSize(10).setFont('helvetica', 'italic').setTextColor(80).text(exp.company, leftMargin, y); y += 6;
            exp.points.forEach(point => { doc.setFontSize(10).setFont('helvetica', 'normal').setTextColor(0).text(`${bullet} ${point}`, leftMargin + 5, y, { maxWidth: 170 }); y += (doc.splitTextToSize(point, 170).length * 4) + 2; });
            y += 4;
        });

        drawSectionHeader("EDUCATION");
        doc.setFontSize(11).setFont('helvetica', 'bold').text(cvData.education.degree, leftMargin, y);
        doc.setFont('helvetica', 'normal').text(cvData.education.date, rightMargin, y, { align: 'right' }); y += 5;
        doc.setFontSize(10).setFont('helvetica', 'italic').setTextColor(80).text(cvData.education.university, leftMargin, y); y += 6;
        cvData.education.details.forEach(detail => { doc.setFontSize(10).setFont('helvetica', 'normal').setTextColor(0).text(`${bullet} ${detail}`, leftMargin + 5, y); y += 5; });
        y += 4;

        drawSectionHeader("HARD SKILLS");
        Object.entries(cvData.skills).forEach(([category, skills]) => {
            doc.setFontSize(10).setFont('helvetica', 'bold').text(category, y); y+=5;
            skills.forEach(skill => { doc.setFontSize(10).setFont('helvetica', 'normal').text(`${bullet} ${skill}`, leftMargin + 5, y, { maxWidth: 170 }); y += 5; });
            y += 2;
        });

        drawSectionHeader("SOFTWARES");
        cvData.softwares.forEach(sw => { doc.setFontSize(10).setFont('helvetica', 'normal').text(`${bullet} ${sw}`, leftMargin, y); y += 5; });

        doc.save('Adhm_Amin_Resume.pdf');
    });

    // --- 8. Particle Network Animation ---
    function initGradientMesh(theme) {
        const canvas = document.getElementById('hero-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let width, height, animationFrameId;
        let particles = [];
        const mouse = {
            x: null,
            y: null,
            radius: 150
        };

        const getThemeColors = () => {
            const style = getComputedStyle(document.documentElement);
            return {
                particleColor: style.getPropertyValue('--text-color').trim(),
                lineColor: style.getPropertyValue('--primary-color').trim()
            };
        };
        
        let themeColors = getThemeColors();

        function hexToRgbString(hex) {
            let result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
            return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '249, 202, 72';
        }
        
        let lineColorRgb = hexToRgbString(themeColors.lineColor);

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.radius = Math.random() * 1.5 + 1;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x > width + 5 || this.x < -5) this.vx *= -1;
                if (this.y > height + 5 || this.y < -5) this.vy *= -1;
                
                // Mouse interaction - repel
                if (mouse.x && mouse.y) {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        this.x -= dx / 100;
                        this.y -= dy / 100;
                    }
                }
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = themeColors.particleColor;
                ctx.fill();
            }
        }

        function connectParticles() {
            const connectDistance = Math.min(width, height) / 7;
            for (let a = 0; a < particles.length; a++) {
                for (let b = a + 1; b < particles.length; b++) {
                    const dx = particles[a].x - particles[b].x;
                    const dy = particles[a].y - particles[b].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < connectDistance) {
                        const opacity = 1 - (distance / connectDistance);
                        ctx.strokeStyle = `rgba(${lineColorRgb}, ${opacity})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function setup() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            particles = [];
            themeColors = getThemeColors();
            lineColorRgb = hexToRgbString(themeColors.lineColor);
            const numParticles = Math.floor((width * height) / 12000);
            for (let i = 0; i < numParticles; i++) {
                particles.push(new Particle());
            }
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            connectParticles();
            animationFrameId = requestAnimationFrame(animate);
        }
        
        if (window.gradientAnimationId) {
            cancelAnimationFrame(window.gradientAnimationId);
        }
        
        setup();
        animate();
        window.gradientAnimationId = animationFrameId;

        // Use single, persistent event listeners
        if (!window.gradientMouseHandler) {
            window.gradientMouseHandler = (e) => {
                mouse.x = e.clientX;
                mouse.y = e.clientY;
            };
            window.addEventListener('mousemove', window.gradientMouseHandler);
        }
         if (!window.gradientMouseOutHandler) {
            window.gradientMouseOutHandler = () => {
                mouse.x = null;
                mouse.y = null;
            };
            window.addEventListener('mouseout', window.gradientMouseOutHandler);
        }
        if (!window.gradientResizeHandler) {
            window.gradientResizeHandler = setup;
            window.addEventListener('resize', window.gradientResizeHandler);
        }
    }
    
    // --- INITIAL LOAD ---
    showLoader();
    setTimeout(() => {
        initDataStore();
        applyTheme(currentTheme);
        setLanguage(currentLang);
        hideLoader();
    }, 300);
});
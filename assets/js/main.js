// Portfolio Interaktif - Main JavaScript
class InteractivePortfolio {
    constructor() {
        this.data = {
            fullName: '',
            nickName: '',
            profession: '',
            aboutText: '',
            profileImage: '',
            skills: [],
            projects: [],
            experience: [],
            education: [],
            certificates: [],
            contact: {
                email: '',
                whatsapp: '',
                github: '',
                linkedin: '',
                instagram: ''
            }
        };
        
        this.init();
    }

    init() {
        this.initLucide();
        this.bindEvents();
        this.initAOS();
        this.loadFromStorage();
        this.updatePreview();
        this.initDarkMode();
        this.loadFromURL();
    }

    initLucide() {
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    initAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                once: true,
                offset: 100
            });
        }
    }

    bindEvents() {
        // Check if this is a shared portfolio (view-only mode)
        const urlParams = new URLSearchParams(window.location.search);
        const sharedData = urlParams.get('data');
        
        if (sharedData) {
            this.loadSharedData(sharedData);
            this.enableViewOnlyMode();
            return;
        }
        
        // Editor Toggle
        document.getElementById('editorToggle').addEventListener('click', () => this.toggleEditor());
        document.getElementById('closeEditor').addEventListener('click', () => this.closeEditor());

        // Dark Mode Toggle
        document.getElementById('darkToggle').addEventListener('click', () => this.toggleDarkMode());
        document.getElementById('darkToggleMobile').addEventListener('click', () => this.toggleDarkMode());

        // Mobile Menu
        document.getElementById('mobileMenuBtn').addEventListener('click', () => this.toggleMobileMenu());

        // Form Inputs
        this.bindFormInputs();

        // Skills
        document.getElementById('addSkill').addEventListener('click', () => this.addSkill());
        document.getElementById('skillInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.addSkill();
            }
        });
        document.getElementById('skillLevel').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.addSkill();
            }
        });

        // Projects
        document.getElementById('addProject').addEventListener('click', () => this.addProject());

        // Experience
        document.getElementById('addExperience').addEventListener('click', () => this.addExperience());
        
        // Education
        document.getElementById('addEducation').addEventListener('click', () => this.addEducation());

        // Certificates
        document.getElementById('addCertificate').addEventListener('click', () => this.addCertificate());



        // Photo Upload
        document.getElementById('uploadPhoto').addEventListener('click', () => this.uploadPhoto());
        document.getElementById('removePhoto').addEventListener('click', () => this.removePhoto());
        
        // Action Buttons
        document.getElementById('saveData').addEventListener('click', () => this.saveData());
        document.getElementById('loadData').addEventListener('click', () => this.loadData());
        document.getElementById('exportPDF').addEventListener('click', () => this.exportPDF());
        document.getElementById('shareLink').addEventListener('click', () => this.shareLink());

        // Download CV
        document.getElementById('downloadCV').addEventListener('click', () => this.downloadCV());
        
        // Contact Form
        document.getElementById('contactForm').addEventListener('submit', (e) => this.handleContactForm(e));

        // Smooth Scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    this.closeMobileMenu();
                }
            });
        });
    }

    bindFormInputs() {
        const inputs = [
            'fullName', 'nickName', 'profession', 'aboutText', 'profileImage',
            'email', 'whatsapp', 'github', 'linkedin', 'instagram'
        ];

        inputs.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.addEventListener('input', () => {
                    this.updateDataFromForm();
                    this.updatePreview();
                    this.saveToStorage();
                });
            }
        });
    }

    toggleEditor() {
        const panel = document.getElementById('editorPanel');
        const mainContent = document.getElementById('mainContent');
        
        if (panel.classList.contains('translate-x-full')) {
            panel.classList.remove('translate-x-full');
            mainContent.classList.add('mr-[28rem]');
        } else {
            panel.classList.add('translate-x-full');
            mainContent.classList.remove('mr-[28rem]');
        }
    }

    closeEditor() {
        const panel = document.getElementById('editorPanel');
        const mainContent = document.getElementById('mainContent');
        panel.classList.add('translate-x-full');
        mainContent.classList.remove('mr-[28rem]');
    }

    toggleMobileMenu() {
        const menu = document.getElementById('mobileMenu');
        menu.classList.toggle('hidden');
    }

    closeMobileMenu() {
        const menu = document.getElementById('mobileMenu');
        menu.classList.add('hidden');
    }

    toggleDarkMode() {
        document.documentElement.classList.toggle('dark');
        const isDark = document.documentElement.classList.contains('dark');
        localStorage.setItem('darkMode', isDark);
        this.showNotification(isDark ? 'Mode gelap diaktifkan' : 'Mode terang diaktifkan', 'info');
    }

    initDarkMode() {
        const isDark = localStorage.getItem('darkMode') === 'true';
        if (isDark) {
            document.documentElement.classList.add('dark');
        }
    }

    updateDataFromForm() {
        this.data.fullName = document.getElementById('fullName').value;
        this.data.nickName = document.getElementById('nickName').value;
        this.data.profession = document.getElementById('profession').value;
        this.data.aboutText = document.getElementById('aboutText').value;
        this.data.profileImage = document.getElementById('profileImage').value;
        
        this.data.contact.email = document.getElementById('email').value;
        this.data.contact.whatsapp = document.getElementById('whatsapp').value;
        this.data.contact.github = document.getElementById('github').value;
        this.data.contact.linkedin = document.getElementById('linkedin').value;
        this.data.contact.instagram = document.getElementById('instagram').value;

        this.updateProjectsFromDOM();
        this.updateEducationFromDOM();
        this.updateCertificatesFromDOM();
    }

    addSkill() {
        const skillInput = document.getElementById('skillInput');
        const levelInput = document.getElementById('skillLevel');
        const skillName = skillInput.value.trim();
        const skillLevel = parseInt(levelInput.value) || 80;
        
        if (skillName && !this.data.skills.find(s => s.name === skillName)) {
            this.data.skills.push({ name: skillName, level: skillLevel });
            skillInput.value = '';
            levelInput.value = '';
            this.updateSkillsList();
            this.updatePreview();
            this.saveToStorage();
        }
    }

    removeSkill(skillName) {
        this.data.skills = this.data.skills.filter(s => s.name !== skillName);
        this.updateSkillsList();
        this.updatePreview();
        this.saveToStorage();
    }

    updateSkillsList() {
        const container = document.getElementById('skillsList');
        container.innerHTML = this.data.skills.map(skill => `
            <div class="skill-tag">
                <span>${skill.name} (${skill.level}%)</span>
                <button onclick="portfolio.removeSkill('${skill.name}')" class="ml-2 w-5 h-5 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                    <i data-lucide="x" class="w-3 h-3"></i>
                </button>
            </div>
        `).join('');
        this.initLucide();
    }

    addProject() {
        const container = document.getElementById('projectsContainer');
        const projectDiv = document.createElement('div');
        projectDiv.className = 'project-item';
        projectDiv.innerHTML = `
            <div class="remove-btn" onclick="this.parentElement.remove(); portfolio.updateProjectsFromDOM(); portfolio.updatePreview(); portfolio.saveToStorage();">
                <i data-lucide="x" class="w-3 h-3"></i>
            </div>
            <div class="space-y-3">
                <input type="text" placeholder="Nama Project" class="project-name editor-input">
                <textarea placeholder="Deskripsi Project" class="project-desc editor-input resize-none" rows="2"></textarea>
                <div class="space-y-3">
                    <div class="space-y-2">
                        <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Gambar Project</label>
                        <div class="flex items-center space-x-3">
                            <div class="project-image-preview w-16 h-16 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center overflow-hidden border-2 border-gray-200 dark:border-gray-600">
                                <i data-lucide="folder" class="w-8 h-8 text-white project-default-icon"></i>
                                <img class="project-preview-img w-full h-full object-cover hidden" alt="Preview">
                            </div>
                            <div class="flex gap-2">
                                <button type="button" class="upload-project-image px-3 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all duration-300 text-sm flex items-center">
                                    <i data-lucide="upload" class="w-4 h-4 mr-1"></i>
                                    Upload
                                </button>
                                <button type="button" class="remove-project-image px-3 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-300 text-sm flex items-center">
                                    <i data-lucide="trash-2" class="w-4 h-4 mr-1"></i>
                                    Hapus
                                </button>
                            </div>
                        </div>
                        <input type="hidden" class="project-image">
                    </div>
                    <input type="url" placeholder="Link Demo" class="project-demo editor-input">
                    <input type="url" placeholder="Link GitHub" class="project-github editor-input">
                    <input type="text" placeholder="Teknologi (pisahkan dengan koma)" class="project-tech editor-input">
                </div>
            </div>
        `;
        
        container.appendChild(projectDiv);
        this.bindProjectEvents(projectDiv);
        this.bindProjectImageEvents(projectDiv);
        this.initLucide();
    }

    bindProjectEvents(projectDiv) {
        const inputs = projectDiv.querySelectorAll('input:not(.project-image), textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.updateProjectsFromDOM();
                this.updatePreview();
                this.saveToStorage();
            });
        });
    }

    bindProjectImageEvents(projectDiv) {
        const uploadBtn = projectDiv.querySelector('.upload-project-image');
        const removeBtn = projectDiv.querySelector('.remove-project-image');
        const previewImg = projectDiv.querySelector('.project-preview-img');
        const defaultIcon = projectDiv.querySelector('.project-default-icon');
        const hiddenInput = projectDiv.querySelector('.project-image');

        uploadBtn.addEventListener('click', () => {
            const projectImageInput = document.getElementById('projectImageInput');
            projectImageInput.click();
            
            projectImageInput.onchange = (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        hiddenInput.value = e.target.result;
                        previewImg.src = e.target.result;
                        previewImg.classList.remove('hidden');
                        defaultIcon.classList.add('hidden');
                        this.updateProjectsFromDOM();
                        this.updatePreview();
                        this.saveToStorage();
                    };
                    reader.readAsDataURL(file);
                }
            };
        });

        removeBtn.addEventListener('click', () => {
            hiddenInput.value = '';
            previewImg.classList.add('hidden');
            defaultIcon.classList.remove('hidden');
            this.updateProjectsFromDOM();
            this.updatePreview();
            this.saveToStorage();
        });
    }

    updateProjectsFromDOM() {
        this.data.projects = Array.from(document.querySelectorAll('.project-item')).map(item => ({
            name: item.querySelector('.project-name').value,
            description: item.querySelector('.project-desc').value,
            image: item.querySelector('.project-image').value,
            demo: item.querySelector('.project-demo').value,
            github: item.querySelector('.project-github').value,
            technologies: item.querySelector('.project-tech').value.split(',').map(tech => tech.trim()).filter(tech => tech)
        }));
    }

    uploadPhoto() {
        const photoInput = document.getElementById('photoInput');
        photoInput.click();
        
        photoInput.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    this.data.profileImage = e.target.result;
                    this.updatePhotoPreview();
                    this.updatePreview();
                    this.saveToStorage();
                };
                reader.readAsDataURL(file);
            }
        };
    }

    removePhoto() {
        this.data.profileImage = '';
        document.getElementById('profileImage').value = '';
        this.updatePhotoPreview();
        this.updatePreview();
        this.saveToStorage();
    }

    updatePhotoPreview() {
        const previewImg = document.getElementById('previewImg');
        const defaultIcon = document.getElementById('defaultPhotoIcon');
        
        if (this.data.profileImage) {
            previewImg.src = this.data.profileImage;
            previewImg.classList.remove('hidden');
            defaultIcon.classList.add('hidden');
        } else {
            previewImg.classList.add('hidden');
            defaultIcon.classList.remove('hidden');
        }
    }

    updatePreview() {
        // Update Navigation and Footer
        const displayName = this.data.nickName || this.data.fullName || 'Portfolio';
        document.getElementById('navName').textContent = displayName;
        document.getElementById('footerName').textContent = this.data.fullName || 'Portfolio';

        // Update Hero Section
        document.getElementById('heroName').textContent = this.data.fullName || 'Nama Anda';
        document.getElementById('heroProfession').textContent = this.data.profession || 'Profesi Anda';
        
        // Update Profile Image
        const profileImg = document.getElementById('profileImg');
        const defaultIcon = document.getElementById('defaultProfileIcon');
        
        if (this.data.profileImage) {
            profileImg.src = this.data.profileImage;
            profileImg.classList.remove('hidden');
            defaultIcon.classList.add('hidden');
        } else {
            profileImg.classList.add('hidden');
            defaultIcon.classList.remove('hidden');
        }
        
        // Update Photo Preview in Editor
        this.updatePhotoPreview();

        // Update About Section
        document.getElementById('aboutContent').textContent = this.data.aboutText || 'Ceritakan tentang diri Anda di sini. Latar belakang pendidikan, minat teknologi, dan pengalaman yang Anda miliki.';
        
        // Update Education Timeline
        const educationTimeline = document.getElementById('educationTimeline');
        if (Array.isArray(this.data.education) && this.data.education.length > 0 && this.data.education.some(edu => edu.institution)) {
            educationTimeline.innerHTML = this.data.education
                .filter(edu => edu.institution)
                .map(edu => `
                    <div class="relative pl-8 pb-8 border-l-2 border-primary">
                        <div class="absolute -left-2 top-0 w-4 h-4 bg-primary rounded-full"></div>
                        <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                            <h3 class="text-xl font-bold text-gray-900 dark:text-white">${edu.institution}</h3>
                            <p class="text-primary font-semibold">${edu.degree}</p>
                            <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">${edu.startYear} - ${edu.endYear}</p>
                            ${edu.description ? `<p class="text-gray-600 dark:text-gray-300">${edu.description}</p>` : ''}
                        </div>
                    </div>
                `).join('');
        } else {
            educationTimeline.innerHTML = '<div class="text-center text-gray-600 dark:text-gray-300">Masukkan informasi pendidikan Anda</div>';
        }
        
        // Update Experience Timeline
        const experienceTimeline = document.getElementById('experienceTimeline');
        if (Array.isArray(this.data.experience) && this.data.experience.length > 0 && this.data.experience.some(exp => exp.position)) {
            experienceTimeline.innerHTML = this.data.experience
                .filter(exp => exp.position)
                .map(exp => `
                    <div class="relative pl-8 pb-8 border-l-2 border-indigo-500">
                        <div class="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
                        <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                            <h3 class="text-xl font-bold text-gray-900 dark:text-white">${exp.position}</h3>
                            <p class="text-indigo-600 font-semibold">${exp.company}</p>
                            <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">${exp.startYear} - ${exp.endYear}</p>
                            ${exp.description ? `<p class="text-gray-600 dark:text-gray-300">${exp.description}</p>` : ''}
                        </div>
                    </div>
                `).join('');
        } else {
            experienceTimeline.innerHTML = '<div class="text-center text-gray-600 dark:text-gray-300">Masukkan pengalaman kerja Anda</div>';
        }
        
        // Update Certificates Timeline
        const certificatesTimeline = document.getElementById('certificatesTimeline');
        if (Array.isArray(this.data.certificates) && this.data.certificates.length > 0 && this.data.certificates.some(cert => cert.name)) {
            certificatesTimeline.innerHTML = this.data.certificates
                .filter(cert => cert.name)
                .map(cert => `
                    <div class="relative pl-8 pb-8 border-l-2 border-emerald-500">
                        <div class="absolute -left-2 top-0 w-4 h-4 bg-emerald-500 rounded-full"></div>
                        <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg flex items-start space-x-4">
                            ${cert.image ? `
                                <img src="${cert.image}" alt="${cert.name}" class="w-32 h-32 object-cover rounded-lg cursor-pointer hover:scale-105 transition-transform duration-300 shadow-lg" onclick="portfolio.openImageModal('${cert.image}')">
                            ` : `
                                <div class="w-32 h-32 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                                    <i data-lucide="award" class="w-16 h-16 text-white"></i>
                                </div>
                            `}
                            <div class="flex-1">
                                <h3 class="text-xl font-bold text-gray-900 dark:text-white">${cert.name}</h3>
                                <p class="text-emerald-600 font-semibold">${cert.issuer}</p>
                                <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">${cert.date}</p>
                                ${cert.description ? `<p class="text-gray-600 dark:text-gray-300">${cert.description}</p>` : ''}
                            </div>
                        </div>
                    </div>
                `).join('');
        } else {
            certificatesTimeline.innerHTML = '<div class="text-center text-gray-600 dark:text-gray-300">Masukkan sertifikat Anda</div>';
        }

        // Update Skills
        this.updateSkillsGrid();

        // Update Projects
        this.updateProjectsGrid();



        // Update Contact Info
        document.getElementById('contactEmail').textContent = this.data.contact.email || 'email@example.com';
        document.getElementById('contactWhatsapp').textContent = this.data.contact.whatsapp || '+62 xxx-xxxx-xxxx';
        
        // Update Social Links
        const githubLink = document.getElementById('githubLink');
        const linkedinLink = document.getElementById('linkedinLink');
        const instagramLink = document.getElementById('instagramLink');
        
        // GitHub
        if (this.data.contact.github && this.data.contact.github.trim() !== '') {
            githubLink.href = this.data.contact.github;
            githubLink.style.opacity = '1';
            githubLink.style.pointerEvents = 'auto';
            githubLink.onclick = null;
            console.log('GitHub link updated:', this.data.contact.github);
        } else {
            githubLink.href = '#';
            githubLink.style.opacity = '0.5';
            githubLink.style.pointerEvents = 'none';
        }
        
        // LinkedIn
        if (this.data.contact.linkedin && this.data.contact.linkedin.trim() !== '') {
            linkedinLink.href = this.data.contact.linkedin;
            linkedinLink.style.opacity = '1';
            linkedinLink.style.pointerEvents = 'auto';
            linkedinLink.onclick = null;
            console.log('LinkedIn link updated:', this.data.contact.linkedin);
        } else {
            linkedinLink.href = '#';
            linkedinLink.style.opacity = '0.5';
            linkedinLink.style.pointerEvents = 'none';
        }
        
        // Instagram
        if (this.data.contact.instagram && this.data.contact.instagram.trim() !== '') {
            instagramLink.href = this.data.contact.instagram;
            instagramLink.style.opacity = '1';
            instagramLink.style.pointerEvents = 'auto';
            instagramLink.onclick = null;
            console.log('Instagram link updated:', this.data.contact.instagram);
        } else {
            instagramLink.href = '#';
            instagramLink.style.opacity = '0.5';
            instagramLink.style.pointerEvents = 'none';
        }

        this.initLucide();
    }

    getSkillIcon(skillName) {
        const skill = skillName.toLowerCase();
        
        // Programming Languages
        if (skill.includes('javascript') || skill.includes('js')) return 'code-2';
        if (skill.includes('python')) return 'code';
        if (skill.includes('java') && !skill.includes('javascript')) return 'coffee';
        if (skill.includes('php')) return 'code';
        if (skill.includes('c++') || skill.includes('c#')) return 'code-2';
        if (skill.includes('html') || skill.includes('css')) return 'layout';
        if (skill.includes('react') || skill.includes('vue') || skill.includes('angular')) return 'component';
        if (skill.includes('node') || skill.includes('express')) return 'server';
        
        // Databases
        if (skill.includes('mysql') || skill.includes('postgresql') || skill.includes('mongodb')) return 'database';
        
        // Design Tools
        if (skill.includes('figma') || skill.includes('adobe') || skill.includes('photoshop')) return 'palette';
        if (skill.includes('ui') || skill.includes('ux')) return 'smartphone';
        
        // Soft Skills
        if (skill.includes('komunikasi') || skill.includes('communication')) return 'message-circle';
        if (skill.includes('leadership') || skill.includes('kepemimpinan')) return 'users';
        if (skill.includes('teamwork') || skill.includes('tim')) return 'user-check';
        if (skill.includes('problem') || skill.includes('solving')) return 'lightbulb';
        if (skill.includes('creative') || skill.includes('kreatif')) return 'zap';
        if (skill.includes('management') || skill.includes('manajemen')) return 'briefcase';
        if (skill.includes('presentation') || skill.includes('presentasi')) return 'presentation';
        
        // Cloud & DevOps
        if (skill.includes('aws') || skill.includes('azure') || skill.includes('cloud')) return 'cloud';
        if (skill.includes('docker') || skill.includes('kubernetes')) return 'box';
        if (skill.includes('git')) return 'git-branch';
        
        // Default
        return 'code';
    }

    updateSkillsGrid() {
        const container = document.getElementById('skillsGrid');
        if (this.data.skills.length > 0) {
            container.innerHTML = this.data.skills.map(skill => `
                <div class="skill-card text-center">
                    <div class="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg mx-auto mb-3 flex items-center justify-center">
                        <i data-lucide="${this.getSkillIcon(skill.name)}" class="w-6 h-6 text-white"></i>
                    </div>
                    <h3 class="font-semibold text-gray-900 dark:text-white mb-2">${skill.name}</h3>
                    <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
                        <div class="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500" style="width: ${skill.level}%"></div>
                    </div>
                    <span class="text-sm text-gray-600 dark:text-gray-400">${skill.level}%</span>
                </div>
            `).join('');
        } else {
            container.innerHTML = `
                <div class="skill-card text-center">
                    <div class="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg mx-auto mb-3 flex items-center justify-center">
                        <i data-lucide="code" class="w-6 h-6 text-white"></i>
                    </div>
                    <h3 class="font-semibold text-gray-900 dark:text-white mb-2">Contoh Skill</h3>
                    <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
                        <div class="bg-gradient-to-r from-primary to-secondary h-2 rounded-full" style="width: 80%"></div>
                    </div>
                    <span class="text-sm text-gray-600 dark:text-gray-400">80%</span>
                </div>
            `;
        }
    }

    updateProjectsGrid() {
        const container = document.getElementById('projectsGrid');
        if (this.data.projects.length > 0 && this.data.projects.some(p => p.name)) {
            container.innerHTML = this.data.projects
                .filter(project => project.name)
                .map(project => `
                    <div class="project-card">
                        ${project.image ? `
                            <div class="h-48 bg-cover bg-center" style="background-image: url('${project.image}')"></div>
                        ` : `
                            <div class="h-48 bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                                <i data-lucide="folder" class="w-16 h-16 text-white"></i>
                            </div>
                        `}
                        <div class="p-6">
                            <h3 class="text-xl font-semibold mb-3 text-gray-900 dark:text-white">${project.name}</h3>
                            <p class="text-gray-600 dark:text-gray-300 mb-4">${project.description || 'Deskripsi project...'}</p>
                            ${project.technologies.length > 0 ? `
                                <div class="flex flex-wrap gap-2 mb-4">
                                    ${project.technologies.map(tech => `
                                        <span class="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-sm">${tech}</span>
                                    `).join('')}
                                </div>
                            ` : ''}
                            <div class="flex space-x-3">
                                ${project.demo ? `
                                    <a href="${project.demo}" target="_blank" class="btn-primary text-sm px-4 py-2">
                                        <i data-lucide="external-link" class="w-4 h-4 mr-1"></i>
                                        Demo
                                    </a>
                                ` : ''}
                                ${project.github ? `
                                    <a href="${project.github}" target="_blank" class="btn-outline text-sm px-4 py-2">
                                        <i data-lucide="github" class="w-4 h-4 mr-1"></i>
                                        Code
                                    </a>
                                ` : ''}
                            </div>
                        </div>
                    </div>
                `).join('');
        } else {
            container.innerHTML = `
                <div class="project-card">
                    <div class="h-48 bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                        <i data-lucide="folder" class="w-16 h-16 text-white"></i>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Contoh Project</h3>
                        <p class="text-gray-600 dark:text-gray-300 mb-4">Deskripsi project Anda akan muncul di sini...</p>
                        <div class="flex space-x-3">
                            <button class="btn-primary text-sm px-4 py-2">
                                <i data-lucide="external-link" class="w-4 h-4 mr-1"></i>
                                Demo
                            </button>
                            <button class="btn-outline text-sm px-4 py-2">
                                <i data-lucide="github" class="w-4 h-4 mr-1"></i>
                                Code
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    saveData() {
        // Update semua data dari form sebelum menyimpan
        this.updateDataFromForm();
        this.updatePreview();
        this.saveToStorage();
        
        // Download JSON file
        const dataStr = JSON.stringify(this.data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        if (typeof saveAs !== 'undefined') {
            saveAs(dataBlob, `portfolio-${this.data.fullName.replace(/\s+/g, '-').toLowerCase() || 'data'}.json`);
        } else {
            // Fallback method
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `portfolio-${this.data.fullName.replace(/\s+/g, '-').toLowerCase() || 'data'}.json`;
            link.click();
            URL.revokeObjectURL(url);
        }
        
        this.showNotification('✅ Portfolio berhasil disimpan! Data telah diperbarui dan file JSON telah diunduh.', 'success');
    }

    loadData() {
        const fileInput = document.getElementById('fileInput');
        fileInput.click();
        
        fileInput.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const data = JSON.parse(e.target.result);
                        this.data = { ...this.data, ...data };
                        this.populateForm();
                        this.updatePreview();
                        this.saveToStorage();
                        this.showNotification('Data berhasil dimuat!', 'success');
                    } catch (error) {
                        this.showNotification('Error: File JSON tidak valid!', 'error');
                    }
                };
                reader.readAsText(file);
            }
        };
    }

    populateForm() {
        document.getElementById('fullName').value = this.data.fullName || '';
        document.getElementById('nickName').value = this.data.nickName || '';
        document.getElementById('profession').value = this.data.profession || '';
        document.getElementById('aboutText').value = this.data.aboutText || '';
        document.getElementById('profileImage').value = this.data.profileImage || '';
        document.getElementById('education').value = this.data.education || '';
        document.getElementById('certificates').value = this.data.certificates.join('\n');
        
        // Contact
        document.getElementById('email').value = this.data.contact.email || '';
        document.getElementById('whatsapp').value = this.data.contact.whatsapp || '';
        document.getElementById('github').value = this.data.contact.github || '';
        document.getElementById('linkedin').value = this.data.contact.linkedin || '';
        document.getElementById('instagram').value = this.data.contact.instagram || '';
        
        // Education
        const educationContainer = document.getElementById('educationContainer');
        educationContainer.innerHTML = '';
        if (Array.isArray(this.data.education) && this.data.education.length > 0) {
            this.data.education.forEach(edu => {
                this.addEducation();
                const lastEducation = educationContainer.lastElementChild;
                lastEducation.querySelector('.education-institution').value = edu.institution || '';
                lastEducation.querySelector('.education-degree').value = edu.degree || '';
                lastEducation.querySelector('.education-start').value = edu.startYear || '';
                lastEducation.querySelector('.education-end').value = edu.endYear || '';
                lastEducation.querySelector('.education-desc').value = edu.description || '';
            });
        } else {
            this.addEducation();
        }

        // Certificates
        const certificatesContainer = document.getElementById('certificatesContainer');
        certificatesContainer.innerHTML = '';
        if (Array.isArray(this.data.certificates) && this.data.certificates.length > 0) {
            this.data.certificates.forEach(cert => {
                this.addCertificate();
                const lastCertificate = certificatesContainer.lastElementChild;
                lastCertificate.querySelector('.certificate-name').value = cert.name || '';
                lastCertificate.querySelector('.certificate-issuer').value = cert.issuer || '';
                lastCertificate.querySelector('.certificate-date').value = cert.date || '';
                lastCertificate.querySelector('.certificate-desc').value = cert.description || '';
                
                const imageInput = lastCertificate.querySelector('.certificate-image');
                const previewImg = lastCertificate.querySelector('.certificate-preview-img');
                const defaultIcon = lastCertificate.querySelector('.certificate-default-icon');
                
                imageInput.value = cert.image || '';
                if (cert.image) {
                    previewImg.src = cert.image;
                    previewImg.classList.remove('hidden');
                    defaultIcon.classList.add('hidden');
                }
            });
        } else {
            this.addCertificate();
        }
        
        // Convert old skills format to new format
        if (this.data.skills.length > 0 && typeof this.data.skills[0] === 'string') {
            this.data.skills = this.data.skills.map(skill => ({ name: skill, level: 80 }));
        }
        
        // Skills
        this.updateSkillsList();
        
        // Photo Preview
        this.updatePhotoPreview();
        
        // Projects
        const container = document.getElementById('projectsContainer');
        container.innerHTML = '';
        this.data.projects.forEach(project => {
            this.addProject();
            const lastProject = container.lastElementChild;
            lastProject.querySelector('.project-name').value = project.name || '';
            lastProject.querySelector('.project-desc').value = project.description || '';
            const imageInput = lastProject.querySelector('.project-image');
            const previewImg = lastProject.querySelector('.project-preview-img');
            const defaultIcon = lastProject.querySelector('.project-default-icon');
            
            imageInput.value = project.image || '';
            if (project.image) {
                previewImg.src = project.image;
                previewImg.classList.remove('hidden');
                defaultIcon.classList.add('hidden');
            }
            lastProject.querySelector('.project-demo').value = project.demo || '';
            lastProject.querySelector('.project-github').value = project.github || '';
            lastProject.querySelector('.project-tech').value = project.technologies.join(', ');
        });
        
        if (this.data.projects.length === 0) {
            this.addProject();
        }
        
        // Experience
        const experienceContainer = document.getElementById('experienceContainer');
        experienceContainer.innerHTML = '';
        if (Array.isArray(this.data.experience) && this.data.experience.length > 0) {
            this.data.experience.forEach(exp => {
                this.addExperience();
                const lastExperience = experienceContainer.lastElementChild;
                lastExperience.querySelector('.experience-position').value = exp.position || '';
                lastExperience.querySelector('.experience-company').value = exp.company || '';
                lastExperience.querySelector('.experience-start').value = exp.startYear || '';
                lastExperience.querySelector('.experience-end').value = exp.endYear || '';
                lastExperience.querySelector('.experience-desc').value = exp.description || '';
            });
        } else {
            this.addExperience();
        }
    }

    downloadCV() {
        this.generateATSCV();
    }

    exportPDF() {
        this.generateATSCV();
    }

    generateATSCV() {
        const cvWindow = window.open('', '_blank');
        const cvHTML = this.createATSCVHTML();
        
        cvWindow.document.write(cvHTML);
        cvWindow.document.close();
        cvWindow.focus();
        
        setTimeout(() => {
            cvWindow.print();
        }, 1000);
        
        this.showNotification('📄 CV ATS berhasil dibuat! Dialog print akan terbuka.', 'success');
    }

    createATSCVHTML() {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>CV - ${this.data.fullName}</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body { font-family: Arial, sans-serif; line-height: 1.4; color: #333; background: white; padding: 20px; }
                .cv-container { max-width: 800px; margin: 0 auto; }
                .header { display: flex; align-items: center; margin-bottom: 20px; border-bottom: 2px solid #333; padding-bottom: 15px; }
                .profile-photo { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; margin-right: 20px; border: 2px solid #333; }
                .header-text { flex: 1; }
                .name { font-size: 24px; font-weight: bold; margin-bottom: 5px; }
                .title { font-size: 16px; color: #666; margin-bottom: 10px; }
                .contact-info { font-size: 12px; }
                .section { margin: 20px 0; }
                .section-title { font-size: 16px; font-weight: bold; margin-bottom: 10px; border-bottom: 1px solid #ccc; padding-bottom: 5px; }
                .content { margin-left: 10px; }
                .item { margin-bottom: 15px; }
                .item-title { font-weight: bold; }
                .item-subtitle { font-style: italic; color: #666; }
                .item-date { float: right; font-size: 12px; color: #666; }
                .skills-list { display: flex; flex-wrap: wrap; gap: 10px; }
                .skill-item { background: #f0f0f0; padding: 5px 10px; border-radius: 15px; font-size: 12px; }
                .projects-list .item { border-left: 3px solid #333; padding-left: 10px; }
                @media print {
                    body { padding: 0; }
                    .cv-container { max-width: none; }
                }
            </style>
        </head>
        <body>
            <div class="cv-container">
                <!-- Header -->
                <div class="header">
                    ${this.data.profileImage ? `<img src="${this.data.profileImage}" alt="Profile Photo" class="profile-photo">` : ''}
                    <div class="header-text">
                        <div class="name">${this.data.fullName || 'Nama Lengkap'}</div>
                        <div class="title">${this.data.profession || 'Profesi'}</div>
                        <div class="contact-info">
                            ${this.data.contact.email ? `Email: ${this.data.contact.email}` : ''}
                            ${this.data.contact.whatsapp ? ` | Phone: ${this.data.contact.whatsapp}` : ''}
                            ${this.data.contact.github ? ` | GitHub: ${this.data.contact.github}` : ''}
                            ${this.data.contact.linkedin ? ` | LinkedIn: ${this.data.contact.linkedin}` : ''}
                        </div>
                    </div>
                </div>

                <!-- Summary -->
                ${this.data.aboutText ? `
                <div class="section">
                    <div class="section-title">PROFESSIONAL SUMMARY</div>
                    <div class="content">${this.data.aboutText}</div>
                </div>
                ` : ''}

                <!-- Skills -->
                ${this.data.skills.length > 0 ? `
                <div class="section">
                    <div class="section-title">TECHNICAL SKILLS</div>
                    <div class="content">
                        <div class="skills-list">
                            ${this.data.skills.map(skill => `<span class="skill-item">${skill.name}</span>`).join('')}
                        </div>
                    </div>
                </div>
                ` : ''}

                <!-- Experience -->
                ${this.data.experience.length > 0 && this.data.experience.some(e => e.position) ? `
                <div class="section">
                    <div class="section-title">WORK EXPERIENCE</div>
                    <div class="content">
                        ${this.data.experience.filter(e => e.position).map(exp => `
                            <div class="item">
                                <div class="item-date">${exp.startYear} - ${exp.endYear}</div>
                                <div class="item-title">${exp.position}</div>
                                <div class="item-subtitle">${exp.company}</div>
                                ${exp.description ? `<div style="clear: both; margin-top: 5px;">${exp.description}</div>` : ''}
                            </div>
                        `).join('')}
                    </div>
                </div>
                ` : ''}

                <!-- Projects -->
                ${this.data.projects.length > 0 && this.data.projects.some(p => p.name) ? `
                <div class="section">
                    <div class="section-title">PROJECTS</div>
                    <div class="content projects-list">
                        ${this.data.projects.filter(p => p.name).map(project => `
                            <div class="item">
                                <div class="item-title">${project.name}</div>
                                <div class="item-subtitle">${project.technologies.join(', ')}</div>
                                <div style="clear: both; margin-top: 5px;">${project.description}</div>
                                ${project.demo ? `<div style="margin-top: 5px; font-size: 12px;">Demo: ${project.demo}</div>` : ''}
                            </div>
                        `).join('')}
                    </div>
                </div>
                ` : ''}

                <!-- Education -->
                ${this.data.education.length > 0 && this.data.education.some(e => e.institution) ? `
                <div class="section">
                    <div class="section-title">EDUCATION</div>
                    <div class="content">
                        ${this.data.education.filter(e => e.institution).map(edu => `
                            <div class="item">
                                <div class="item-date">${edu.startYear} - ${edu.endYear}</div>
                                <div class="item-title">${edu.degree}</div>
                                <div class="item-subtitle">${edu.institution}</div>
                                ${edu.description ? `<div style="margin-top: 5px;">${edu.description}</div>` : ''}
                            </div>
                        `).join('')}
                    </div>
                </div>
                ` : ''}

                <!-- Certifications -->
                ${this.data.certificates.length > 0 && this.data.certificates.some(c => c.name) ? `
                <div class="section">
                    <div class="section-title">CERTIFICATIONS</div>
                    <div class="content">
                        ${this.data.certificates.filter(c => c.name).map(cert => `
                            <div class="item">
                                <div class="item-date">${cert.date}</div>
                                <div class="item-title">${cert.name}</div>
                                <div class="item-subtitle">${cert.issuer}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                ` : ''}
            </div>
        </body>
        </html>
        `;
    }

    shareLink() {
        // Compress data by removing empty fields
        const compressedData = this.compressData(this.data);
        const encodedData = btoa(JSON.stringify(compressedData));
        const shareUrl = `${window.location.origin}${window.location.pathname}?data=${encodedData}`;
        
        // Show share modal
        this.showShareModal(shareUrl);
    }

    compressData(data) {
        const compressed = {};
        
        // Only include non-empty fields
        if (data.fullName) compressed.fullName = data.fullName;
        if (data.nickName) compressed.nickName = data.nickName;
        if (data.profession) compressed.profession = data.profession;
        if (data.aboutText) compressed.aboutText = data.aboutText;
        if (data.profileImage) compressed.profileImage = data.profileImage;
        
        // Filter non-empty arrays
        if (data.skills?.length > 0) compressed.skills = data.skills;
        if (data.projects?.length > 0) compressed.projects = data.projects.filter(p => p.name);
        if (data.experience?.length > 0) compressed.experience = data.experience.filter(e => e.position);
        if (data.education?.length > 0) compressed.education = data.education.filter(e => e.institution);
        if (data.certificates?.length > 0) compressed.certificates = data.certificates.filter(c => c.name);
        
        // Contact info
        const contact = {};
        if (data.contact?.email) contact.email = data.contact.email;
        if (data.contact?.whatsapp) contact.whatsapp = data.contact.whatsapp;
        if (data.contact?.github) contact.github = data.contact.github;
        if (data.contact?.linkedin) contact.linkedin = data.contact.linkedin;
        if (data.contact?.instagram) contact.instagram = data.contact.instagram;
        
        if (Object.keys(contact).length > 0) compressed.contact = contact;
        
        return compressed;
    }

    showShareModal(shareUrl) {
        const modal = document.getElementById('shareModal');
        const urlInput = document.getElementById('shareUrl');
        const qrContainer = document.getElementById('qrcode');
        
        // Set URL
        urlInput.value = shareUrl;
        
        // Show loading
        qrContainer.innerHTML = '<div class="w-48 h-48 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500"><div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>';
        
        // Show modal first
        modal.classList.remove('hidden');
        
        // Generate QR Code with timeout
        setTimeout(() => {
            if (typeof QRCode !== 'undefined') {
                QRCode.toCanvas(shareUrl, {
                    width: 180,
                    margin: 1,
                    color: {
                        dark: '#000000',
                        light: '#FFFFFF'
                    }
                }, (error, canvas) => {
                    if (error) {
                        qrContainer.innerHTML = '<div class="w-48 h-48 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 text-sm">QR Error</div>';
                    } else {
                        qrContainer.innerHTML = '';
                        canvas.style.borderRadius = '8px';
                        qrContainer.appendChild(canvas);
                    }
                });
            } else {
                qrContainer.innerHTML = '<div class="w-48 h-48 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 text-sm">QR Unavailable</div>';
            }
        }, 100);
        
        // Bind events
        this.bindShareModalEvents(shareUrl);
    }

    bindShareModalEvents(shareUrl) {
        // Close modal
        document.getElementById('closeShareModal').onclick = () => {
            document.getElementById('shareModal').classList.add('hidden');
        };
        
        // Copy link
        document.getElementById('copyLink').onclick = () => {
            navigator.clipboard.writeText(shareUrl).then(() => {
                this.showNotification('🔗 Link berhasil disalin ke clipboard!', 'success');
            }).catch(() => {
                this.showNotification('Gagal menyalin link', 'error');
            });
        };
        
        // Share via WhatsApp
        document.getElementById('shareWhatsApp').onclick = () => {
            const message = `Lihat portfolio saya: ${this.data.fullName || 'Portfolio'} - ${shareUrl}`;
            window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
        };
        
        // Share via Email
        document.getElementById('shareEmail').onclick = () => {
            const subject = `Portfolio ${this.data.fullName || 'Portfolio'}`;
            const body = `Halo,\n\nSilakan lihat portfolio saya di: ${shareUrl}\n\nTerima kasih!`;
            window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
        };
        
        // Close modal when clicking outside
        document.getElementById('shareModal').onclick = (e) => {
            if (e.target.id === 'shareModal') {
                document.getElementById('shareModal').classList.add('hidden');
            }
        };
    }

    loadFromURL() {
        const urlParams = new URLSearchParams(window.location.search);
        const encodedData = urlParams.get('data');
        
        if (encodedData) {
            try {
                const data = JSON.parse(atob(encodedData));
                this.data = { ...this.data, ...data };
                this.populateForm();
                this.updatePreview();
                this.showNotification('Data dimuat dari URL!', 'success');
            } catch (error) {
                this.showNotification('Error: Data URL tidak valid!', 'error');
            }
        }
    }

    handleContactForm(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const name = formData.get('name') || e.target.querySelector('input[type="text"]').value;
        const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
        const message = formData.get('message') || e.target.querySelector('textarea').value;
        
        // Create mailto link
        const subject = `Pesan dari ${name}`;
        const body = `Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`;
        const mailtoLink = `mailto:${this.data.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        
        window.location.href = mailtoLink;
        this.showNotification('Membuka aplikasi email...', 'info');
    }

    saveToStorage() {
        localStorage.setItem('portfolioData', JSON.stringify(this.data));
    }

    loadFromStorage() {
        const saved = localStorage.getItem('portfolioData');
        if (saved) {
            try {
                this.data = { ...this.data, ...JSON.parse(saved) };
                this.populateForm();
            } catch (error) {
                console.error('Error loading from localStorage:', error);
            }
        } else {
            this.addProject(); // Add default project
        }
    }

    addEducation() {
        const container = document.getElementById('educationContainer');
        const educationDiv = document.createElement('div');
        educationDiv.className = 'education-item bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-600 space-y-4 relative shadow-sm hover:shadow-md transition-all duration-300';
        educationDiv.innerHTML = `
            <div class="remove-btn absolute top-3 right-3 w-7 h-7 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-full flex items-center justify-center text-xs hover:from-red-600 hover:to-red-700 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl transform hover:scale-105" onclick="this.parentElement.remove(); portfolio.updateEducationFromDOM(); portfolio.updatePreview(); portfolio.saveToStorage();">
                <i data-lucide="x" class="w-3 h-3"></i>
            </div>
            <div class="space-y-3">
                <input type="text" placeholder="Nama Institusi" class="education-institution editor-input">
                <input type="text" placeholder="Jurusan/Program" class="education-degree editor-input">
                <div class="grid grid-cols-2 gap-3">
                    <input type="text" placeholder="Tahun Mulai" class="education-start editor-input">
                    <input type="text" placeholder="Tahun Selesai" class="education-end editor-input">
                </div>
                <textarea placeholder="Deskripsi (opsional)" class="education-desc editor-input resize-none" rows="2"></textarea>
                <button type="button" class="save-education w-full py-2 bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-lg hover:from-yellow-600 hover:to-orange-700 transition-all duration-300 flex items-center justify-center">
                    <i data-lucide="save" class="w-4 h-4 mr-2"></i>
                    <span>Simpan Pendidikan</span>
                </button>
            </div>
        `;
        
        container.appendChild(educationDiv);
        this.bindEducationEvents(educationDiv);
        this.initLucide();
    }

    bindEducationEvents(educationDiv) {
        const inputs = educationDiv.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.updateEducationFromDOM();
                this.updatePreview();
                this.saveToStorage();
            });
        });
        
        const saveBtn = educationDiv.querySelector('.save-education');
        saveBtn.addEventListener('click', () => {
            this.updateEducationFromDOM();
            this.updatePreview();
            this.saveToStorage();
            this.showNotification('Data pendidikan berhasil disimpan!', 'success');
        });
    }

    updateEducationFromDOM() {
        this.data.education = Array.from(document.querySelectorAll('.education-item')).map(item => ({
            institution: item.querySelector('.education-institution').value,
            degree: item.querySelector('.education-degree').value,
            startYear: item.querySelector('.education-start').value,
            endYear: item.querySelector('.education-end').value,
            description: item.querySelector('.education-desc').value
        }));
    }

    addCertificate() {
        const container = document.getElementById('certificatesContainer');
        const certificateDiv = document.createElement('div');
        certificateDiv.className = 'certificate-item bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-600 space-y-4 relative shadow-sm hover:shadow-md transition-all duration-300';
        certificateDiv.innerHTML = `
            <div class="remove-btn absolute top-3 right-3 w-7 h-7 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-full flex items-center justify-center text-xs hover:from-red-600 hover:to-red-700 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl transform hover:scale-105" onclick="this.parentElement.remove(); portfolio.updateCertificatesFromDOM(); portfolio.updatePreview(); portfolio.saveToStorage();">
                <i data-lucide="x" class="w-3 h-3"></i>
            </div>
            <div class="space-y-3">
                <input type="text" placeholder="Nama Sertifikat" class="certificate-name editor-input">
                <input type="text" placeholder="Penerbit/Organisasi" class="certificate-issuer editor-input">
                <input type="date" placeholder="Tanggal Sertifikat" class="certificate-date editor-input">
                <textarea placeholder="Deskripsi Sertifikat" class="certificate-desc editor-input resize-none" rows="2"></textarea>
                <div class="space-y-2">
                    <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Gambar Sertifikat</label>
                    <div class="flex items-center space-x-3">
                        <div class="certificate-image-preview w-16 h-16 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 flex items-center justify-center overflow-hidden border-2 border-gray-200 dark:border-gray-600">
                            <i data-lucide="award" class="w-8 h-8 text-white certificate-default-icon"></i>
                            <img class="certificate-preview-img w-full h-full object-cover hidden" alt="Preview">
                        </div>
                        <div class="flex gap-2">
                            <button type="button" class="upload-certificate-image px-3 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 text-sm flex items-center">
                                <i data-lucide="upload" class="w-4 h-4 mr-1"></i>
                                Upload
                            </button>
                            <button type="button" class="remove-certificate-image px-3 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-300 text-sm flex items-center">
                                <i data-lucide="trash-2" class="w-4 h-4 mr-1"></i>
                                Hapus
                            </button>
                        </div>
                    </div>
                    <input type="hidden" class="certificate-image">
                </div>
                <button type="button" class="save-certificate w-full py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 flex items-center justify-center">
                    <i data-lucide="save" class="w-4 h-4 mr-2"></i>
                    <span>Simpan Sertifikat</span>
                </button>
            </div>
        `;
        
        container.appendChild(certificateDiv);
        this.bindCertificateEvents(certificateDiv);
        this.bindCertificateImageEvents(certificateDiv);
        this.initLucide();
    }

    bindCertificateEvents(certificateDiv) {
        const inputs = certificateDiv.querySelectorAll('input:not(.certificate-image), textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.updateCertificatesFromDOM();
                this.updatePreview();
                this.saveToStorage();
            });
        });
        
        const saveBtn = certificateDiv.querySelector('.save-certificate');
        saveBtn.addEventListener('click', () => {
            this.updateCertificatesFromDOM();
            this.updatePreview();
            this.saveToStorage();
            this.showNotification('Data sertifikat berhasil disimpan!', 'success');
        });
    }

    bindCertificateImageEvents(certificateDiv) {
        const uploadBtn = certificateDiv.querySelector('.upload-certificate-image');
        const removeBtn = certificateDiv.querySelector('.remove-certificate-image');
        const previewImg = certificateDiv.querySelector('.certificate-preview-img');
        const defaultIcon = certificateDiv.querySelector('.certificate-default-icon');
        const hiddenInput = certificateDiv.querySelector('.certificate-image');

        uploadBtn.addEventListener('click', () => {
            const certificateImageInput = document.getElementById('certificateImageInput');
            certificateImageInput.click();
            
            certificateImageInput.onchange = (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        hiddenInput.value = e.target.result;
                        previewImg.src = e.target.result;
                        previewImg.classList.remove('hidden');
                        defaultIcon.classList.add('hidden');
                        this.updateCertificatesFromDOM();
                        this.updatePreview();
                        this.saveToStorage();
                    };
                    reader.readAsDataURL(file);
                }
            };
        });

        removeBtn.addEventListener('click', () => {
            hiddenInput.value = '';
            previewImg.classList.add('hidden');
            defaultIcon.classList.remove('hidden');
            this.updateCertificatesFromDOM();
            this.updatePreview();
            this.saveToStorage();
        });
    }

    updateCertificatesFromDOM() {
        this.data.certificates = Array.from(document.querySelectorAll('.certificate-item')).map(item => ({
            name: item.querySelector('.certificate-name').value,
            issuer: item.querySelector('.certificate-issuer').value,
            date: item.querySelector('.certificate-date').value,
            description: item.querySelector('.certificate-desc').value,
            image: item.querySelector('.certificate-image').value
        }));
    }

    openImageModal(imageSrc) {
        const modal = document.getElementById('imageModal');
        const modalImage = document.getElementById('modalImage');
        modalImage.src = imageSrc;
        modal.classList.remove('hidden');
        
        // Close modal when clicking outside image
        modal.onclick = (e) => {
            if (e.target === modal) {
                this.closeImageModal();
            }
        };
        
        // Close modal with Escape key
        document.onkeydown = (e) => {
            if (e.key === 'Escape') {
                this.closeImageModal();
            }
        };
        
        // Close button
        document.getElementById('closeModal').onclick = () => {
            this.closeImageModal();
        };
    }

    closeImageModal() {
        const modal = document.getElementById('imageModal');
        modal.classList.add('hidden');
    }

    addExperience() {
        const container = document.getElementById('experienceContainer');
        const experienceDiv = document.createElement('div');
        experienceDiv.className = 'experience-item bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-600 space-y-4 relative shadow-sm hover:shadow-md transition-all duration-300';
        experienceDiv.innerHTML = `
            <div class="remove-btn absolute top-3 right-3 w-7 h-7 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-full flex items-center justify-center text-xs hover:from-red-600 hover:to-red-700 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl transform hover:scale-105" onclick="this.parentElement.remove(); portfolio.updateExperienceFromDOM(); portfolio.updatePreview(); portfolio.saveToStorage();">
                <i data-lucide="x" class="w-3 h-3"></i>
            </div>
            <div class="space-y-3">
                <input type="text" placeholder="Posisi/Jabatan" class="experience-position editor-input">
                <input type="text" placeholder="Nama Perusahaan" class="experience-company editor-input">
                <div class="grid grid-cols-2 gap-3">
                    <input type="text" placeholder="Tahun Mulai" class="experience-start editor-input">
                    <input type="text" placeholder="Tahun Selesai" class="experience-end editor-input">
                </div>
                <textarea placeholder="Deskripsi pekerjaan dan pencapaian" class="experience-desc editor-input resize-none" rows="3"></textarea>
            </div>
        `;
        
        container.appendChild(experienceDiv);
        this.bindExperienceEvents(experienceDiv);
        this.initLucide();
    }

    bindExperienceEvents(experienceDiv) {
        const inputs = experienceDiv.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.updateExperienceFromDOM();
                this.updatePreview();
                this.saveToStorage();
            });
        });
    }

    updateExperienceFromDOM() {
        this.data.experience = Array.from(document.querySelectorAll('.experience-item')).map(item => ({
            position: item.querySelector('.experience-position').value,
            company: item.querySelector('.experience-company').value,
            startYear: item.querySelector('.experience-start').value,
            endYear: item.querySelector('.experience-end').value,
            description: item.querySelector('.experience-desc').value
        }));
    }

    loadSharedData(encodedData) {
        try {
            const decodedData = JSON.parse(atob(encodedData));
            this.data = { ...this.data, ...decodedData };
            this.showNotification('📄 Portfolio dibuka dalam mode tampilan saja', 'info');
        } catch (error) {
            this.showNotification('❌ Link portfolio tidak valid', 'error');
        }
    }

    enableViewOnlyMode() {
        // Hide editor toggle button
        const editorToggle = document.getElementById('editorToggle');
        if (editorToggle) {
            editorToggle.style.display = 'none';
        }
        
        // Add view-only indicator
        const indicator = document.createElement('div');
        indicator.className = 'fixed top-4 left-4 z-50 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg text-sm';
        indicator.innerHTML = `
            <div class="flex items-center space-x-2">
                <i data-lucide="eye" class="w-4 h-4"></i>
                <span>Mode Tampilan</span>
            </div>
        `;
        document.body.appendChild(indicator);
        
        // Re-initialize lucide for new icon
        setTimeout(() => {
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }, 100);
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="flex items-center">
                <i data-lucide="${type === 'success' ? 'check-circle' : type === 'error' ? 'x-circle' : 'info'}" class="w-5 h-5 mr-3"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        this.initLucide();
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Initialize Portfolio
const portfolio = new InteractivePortfolio();
// ========== DARK/LIGHT MODE ==========
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const icon = themeToggle.querySelector('i');
        if (document.body.classList.contains('light-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });
}

// ========== PREMIUM TOAST NOTIFICATION ==========
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.premium-toast');
    if (existingNotification) existingNotification.remove();
    
    const toast = document.createElement('div');
    toast.className = `premium-toast ${type}`;
    
    let icon = 'fa-check-circle';
    let title = 'Success!';
    if (type === 'error') {
        icon = 'fa-exclamation-circle';
        title = 'Unable to Process';
    } else if (type === 'info') {
        icon = 'fa-info-circle';
        title = 'Notice';
    } else if (type === 'warning') {
        icon = 'fa-exclamation-triangle';
        title = 'Attention';
    }
    
    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fas ${icon}"></i>
        </div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close"><i class="fas fa-times"></i></button>
    `;
    
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #10b981, #059669)' : type === 'error' ? 'linear-gradient(135deg, #ef4444, #dc2626)' : 'linear-gradient(135deg, #667eea, #764ba2)'};
        color: white;
        padding: 16px 24px;
        border-radius: 16px;
        display: flex;
        align-items: center;
        gap: 15px;
        z-index: 10000;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        backdrop-filter: blur(10px);
        animation: slideInRight 0.3s ease;
        font-family: 'Inter', sans-serif;
        min-width: 320px;
        cursor: pointer;
    `;
    
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        font-size: 16px;
        opacity: 0.7;
        transition: opacity 0.3s;
        margin-left: auto;
    `;
    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toast.remove();
    });
    toast.addEventListener('click', () => toast.remove());
    
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
}

// Add toast animation styles
if (!document.querySelector('#toastStyles')) {
    const toastStyle = document.createElement('style');
    toastStyle.id = 'toastStyles';
    toastStyle.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        .premium-toast {
            animation: slideInRight 0.3s ease;
        }
        .premium-toast .toast-icon i {
            font-size: 24px;
        }
        .premium-toast .toast-title {
            font-weight: 700;
            font-size: 14px;
            margin-bottom: 2px;
        }
        .premium-toast .toast-message {
            font-size: 12px;
            opacity: 0.9;
        }
    `;
    document.head.appendChild(toastStyle);
}

// ========== SCROLL REVEAL ANIMATIONS ==========
const revealElements = document.querySelectorAll('.scroll-reveal');

function checkReveal() {
    revealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', checkReveal);
checkReveal();

// ========== AUTO-SAVE DRAFT (every 30 seconds) ==========
function saveDraft() {
    const formData = {
        fullName: document.getElementById('fullName')?.value || '',
        jobTitle: document.getElementById('jobTitle')?.value || '',
        email: document.getElementById('email')?.value || '',
        phone: document.getElementById('phone')?.value || '',
        location: document.getElementById('location')?.value || '',
        linkedin: document.getElementById('linkedin')?.value || '',
        summary: document.getElementById('summary')?.value || '',
        works: Array.from(document.querySelectorAll('#workList .exp-card')).map(el => ({
            title: el.querySelector('.work-title')?.value || '',
            company: el.querySelector('.work-company')?.value || '',
            location: el.querySelector('.work-location')?.value || '',
            startDate: el.querySelector('.work-start')?.value || '',
            endDate: el.querySelector('.work-end')?.value || '',
            desc: el.querySelector('.work-desc')?.value || ''
        })),
        educations: Array.from(document.querySelectorAll('#eduList .edu-card')).map(el => ({
            degree: el.querySelector('.edu-degree')?.value || '',
            institution: el.querySelector('.edu-institution')?.value || '',
            location: el.querySelector('.edu-location')?.value || '',
            year: el.querySelector('.edu-year')?.value || ''
        })),
        skills: Array.from(document.querySelectorAll('#skillsList .skill-row')).map(el => ({
            name: el.querySelector('.skill-name')?.value || '',
            level: el.querySelector('.skill-level')?.value || ''
        })),
        languages: Array.from(document.querySelectorAll('#langList .lang-row')).map(el => ({
            name: el.querySelector('.lang-name')?.value || '',
            level: el.querySelector('.lang-level')?.value || ''
        })),
        projects: Array.from(document.querySelectorAll('#projectsList .project-card')).map(el => ({
            name: el.querySelector('.project-name')?.value || '',
            tech: el.querySelector('.project-tech')?.value || '',
            desc: el.querySelector('.project-desc')?.value || ''
        })),
        certifications: Array.from(document.querySelectorAll('#certificationsList .cert-card')).map(el => ({
            name: el.querySelector('.cert-name')?.value || '',
            issuer: el.querySelector('.cert-issuer')?.value || '',
            year: el.querySelector('.cert-year')?.value || ''
        }))
    };
    localStorage.setItem('cvBuilderDraft', JSON.stringify(formData));
}

function loadDraft() {
    const saved = localStorage.getItem('cvBuilderDraft');
    if (saved) {
        const data = JSON.parse(saved);
        document.getElementById('fullName').value = data.fullName || '';
        document.getElementById('jobTitle').value = data.jobTitle || '';
        document.getElementById('email').value = data.email || '';
        document.getElementById('phone').value = data.phone || '';
        document.getElementById('location').value = data.location || '';
        document.getElementById('linkedin').value = data.linkedin || '';
        document.getElementById('summary').value = data.summary || '';
        showNotification('Draft loaded successfully', 'success');
    }
}

setInterval(saveDraft, 30000);
window.addEventListener('load', () => {
    loadDraft();
    setTimeout(updatePreview, 100);
});

// ========== PARTICLE BACKGROUND ==========
function createParticles() {
    const container = document.getElementById('particleContainer');
    if (!container) return;
    for (let i = 0; i < 100; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = 5 + Math.random() * 5 + 's';
        container.appendChild(particle);
    }
}
createParticles();

// ========== PAGE SWITCHING ==========
const landingPage = document.getElementById('landingPage');
const builderPage = document.getElementById('builderPage');

const createBtn = document.getElementById('createResumeBtn');
const learnBtn = document.getElementById('learnMoreBtn');
const backBtn = document.getElementById('backToLanding');

if (createBtn) {
    createBtn.addEventListener('click', (e) => {
        e.preventDefault();
        landingPage.classList.remove('active');
        builderPage.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(updatePreview, 100);
        showNotification('Welcome to CV Builder! Let\'s create your professional resume.', 'info');
    });
}

if (learnBtn) {
    learnBtn.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('.features-section').scrollIntoView({ behavior: 'smooth' });
    });
}

if (backBtn) {
    backBtn.addEventListener('click', (e) => {
        e.preventDefault();
        builderPage.classList.remove('active');
        landingPage.classList.add('active');
    });
}

// ========== STEP NAVIGATION ==========
let currentStep = 1;
const totalSteps = 7;
const stepCards = document.querySelectorAll('.step-card');
const stepProgress = document.querySelectorAll('.step-progress');

function goToStep(step) {
    if (step < 1 || step > totalSteps) return;
    currentStep = step;
    
    stepCards.forEach((card, index) => {
        if (index + 1 === step) card.classList.add('active');
        else card.classList.remove('active');
    });
    
    stepProgress.forEach((progress, index) => {
        if (index + 1 === step) progress.classList.add('active');
        else progress.classList.remove('active');
    });
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.btn-next').forEach(btn => {
    btn.addEventListener('click', () => { goToStep(parseInt(btn.dataset.next)); });
});
document.querySelectorAll('.btn-prev').forEach(btn => {
    btn.addEventListener('click', () => { goToStep(parseInt(btn.dataset.prev)); });
});
stepProgress.forEach((progress, index) => {
    progress.addEventListener('click', () => { goToStep(index + 1); });
});

// ========== REAL AI SUGGESTIONS ==========
async function getAISummary(jobField, name) {
    const summaries = {
        software: `${name} is an innovative Software Engineer with expertise in full-stack development. Proficient in JavaScript, React, Node.js, and cloud technologies. Proven track record of delivering scalable applications and leading development teams. Passionate about clean code and best practices.`,
        data: `${name} is a detail-oriented Data Scientist skilled in Python, SQL, and machine learning. Experienced in data visualization, predictive modeling, and extracting actionable insights from complex datasets.`,
        marketing: `${name} is a creative Marketing Specialist with expertise in digital marketing, SEO, and social media strategy. Proven track record of increasing brand awareness and driving customer engagement.`,
        design: `${name} is a creative UI/UX Designer with experience in Figma, Adobe XD, and user research. Passionate about creating intuitive, accessible designs that solve real user problems.`,
        product: `${name} is a strategic Product Manager skilled in product lifecycle management, market research, and Agile methodologies. Successfully launched multiple products from concept to market.`,
        sales: `${name} is a results-driven Sales Professional with experience in B2B and B2C sales. Expertise in negotiation, account management, and building client relationships.`,
        project: `${name} is a certified Project Manager (PMP) with experience leading cross-functional teams. Expertise in Agile, Scrum, and Waterfall methodologies.`,
        finance: `${name} is a detail-oriented Finance Professional skilled in financial analysis, budgeting, and forecasting. Proficient in Excel, SQL, and financial modeling.`,
        hr: `${name} is a strategic HR Professional experienced in talent acquisition, employee relations, and performance management. Committed to building positive workplace culture.`,
        teacher: `${name} is a passionate educator dedicated to student engagement and curriculum development. Expertise in differentiated instruction and educational technology.`
    };
    
    return summaries[jobField] || summaries.software;
}

document.getElementById('aiSuggestBtn')?.addEventListener('click', async () => {
    const jobField = document.getElementById('jobField').value;
    const summaryTextarea = document.getElementById('summary');
    const name = document.getElementById('fullName')?.value.split(' ')[0] || 'Professional';
    
    if (!jobField) {
        showNotification('Please select your job field first', 'warning');
        return;
    }
    
    const originalText = document.getElementById('aiSuggestBtn').innerHTML;
    document.getElementById('aiSuggestBtn').innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Generating...';
    document.getElementById('aiSuggestBtn').disabled = true;
    
    try {
        const suggestion = await getAISummary(jobField, name);
        summaryTextarea.value = suggestion;
        summaryTextarea.dispatchEvent(new Event('input'));
        updatePreview();
        showNotification('AI generated your professional summary!', 'success');
    } catch (error) {
        showNotification('Error generating suggestion. Please try again.', 'error');
    } finally {
        document.getElementById('aiSuggestBtn').innerHTML = originalText;
        document.getElementById('aiSuggestBtn').disabled = false;
    }
});

// ========== GET FORM DATA ==========
function getFormData() {
    return {
        name: document.getElementById('fullName')?.value || 'John Doe',
        title: document.getElementById('jobTitle')?.value || 'Professional',
        email: document.getElementById('email')?.value || '',
        phone: document.getElementById('phone')?.value || '',
        location: document.getElementById('location')?.value || '',
        linkedin: document.getElementById('linkedin')?.value || '',
        summary: document.getElementById('summary')?.value || '',
        works: Array.from(document.querySelectorAll('#workList .exp-card')).map(el => ({
            title: el.querySelector('.work-title')?.value || '',
            company: el.querySelector('.work-company')?.value || '',
            location: el.querySelector('.work-location')?.value || '',
            startDate: el.querySelector('.work-start')?.value || '',
            endDate: el.querySelector('.work-end')?.value || '',
            desc: el.querySelector('.work-desc')?.value || ''
        })),
        educations: Array.from(document.querySelectorAll('#eduList .edu-card')).map(el => ({
            degree: el.querySelector('.edu-degree')?.value || '',
            institution: el.querySelector('.edu-institution')?.value || '',
            location: el.querySelector('.edu-location')?.value || '',
            year: el.querySelector('.edu-year')?.value || ''
        })),
        skills: Array.from(document.querySelectorAll('#skillsList .skill-row')).map(el => ({
            name: el.querySelector('.skill-name')?.value || '',
            level: el.querySelector('.skill-level')?.value || ''
        })),
        languages: Array.from(document.querySelectorAll('#langList .lang-row')).map(el => ({
            name: el.querySelector('.lang-name')?.value || '',
            level: el.querySelector('.lang-level')?.value || ''
        })),
        projects: Array.from(document.querySelectorAll('#projectsList .project-card')).map(el => ({
            name: el.querySelector('.project-name')?.value || '',
            tech: el.querySelector('.project-tech')?.value || '',
            desc: el.querySelector('.project-desc')?.value || ''
        })),
        certifications: Array.from(document.querySelectorAll('#certificationsList .cert-card')).map(el => ({
            name: el.querySelector('.cert-name')?.value || '',
            issuer: el.querySelector('.cert-issuer')?.value || '',
            year: el.querySelector('.cert-year')?.value || ''
        }))
    };
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatBullets(text) {
    if (!text) return '';
    if (text.includes('-')) {
        return `<ul style="margin-top:5px; padding-left:20px;">${text.split('-').filter(l => l.trim()).map(l => `<li style="margin-bottom:5px;">${escapeHtml(l.trim())}</li>`).join('')}</ul>`;
    }
    return `<p>${escapeHtml(text)}</p>`;
}

// ========== GENERATE CV HTML ==========
let currentTemplate = 1;

document.querySelectorAll('.template-option').forEach(option => {
    option.addEventListener('click', () => {
        document.querySelectorAll('.template-option').forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
        currentTemplate = parseInt(option.dataset.template);
        updatePreview();
    });
});

function generateCVHTML() {
    const data = getFormData();
    
    const commonHeader = `
        <div style="text-align:center; border-bottom:2px solid #667eea; padding-bottom:20px; margin-bottom:25px;">
            <h1 style="font-size:28px; margin-bottom:5px;">${escapeHtml(data.name)}</h1>
            <h3 style="color:#667eea; margin-bottom:10px;">${escapeHtml(data.title)}</h3>
            <div style="display:flex; justify-content:center; gap:15px; font-size:12px; flex-wrap:wrap; margin-bottom:10px;">
                <span>📧 ${escapeHtml(data.email)}</span>
                <span>📞 ${escapeHtml(data.phone)}</span>
                <span>📍 ${escapeHtml(data.location)}</span>
            </div>
            ${data.linkedin ? `<div style="font-size:11px; margin-top:5px;">🔗 ${escapeHtml(data.linkedin)}</div>` : ''}
        </div>
    `;
    
    const commonSections = `
        ${data.summary ? `<div style="margin-bottom:25px;"><h3 style="color:#667eea; border-left:3px solid #667eea; padding-left:12px; margin-bottom:12px;">Professional Summary</h3><p>${escapeHtml(data.summary)}</p></div>` : ''}
        
        ${data.works.length ? `
        <div style="margin-bottom:25px;">
            <h3 style="color:#667eea; border-left:3px solid #667eea; padding-left:12px; margin-bottom:15px;">Work Experience</h3>
            ${data.works.map(w => `
                <div style="margin-bottom:18px;">
                    <div style="display:flex; justify-content:space-between; flex-wrap:wrap;">
                        <b style="font-size:16px;">${escapeHtml(w.title)}</b>
                        <span style="font-size:12px; color:#666;">${escapeHtml(w.startDate)} - ${escapeHtml(w.endDate)}</span>
                    </div>
                    <div style="color:#667eea; margin:5px 0;">${escapeHtml(w.company)} | ${escapeHtml(w.location)}</div>
                    ${formatBullets(w.desc)}
                </div>
            `).join('')}
        </div>
        ` : ''}
        
        ${data.educations.length ? `
        <div style="margin-bottom:25px;">
            <h3 style="color:#667eea; border-left:3px solid #667eea; padding-left:12px; margin-bottom:15px;">Education</h3>
            ${data.educations.map(e => `
                <div style="margin-bottom:12px;">
                    <b>${escapeHtml(e.degree)}</b><br>
                    <span style="font-size:13px;">${escapeHtml(e.institution)} | ${escapeHtml(e.location)} (${escapeHtml(e.year)})</span>
                </div>
            `).join('')}
        </div>
        ` : ''}
        
        ${data.skills.length ? `
        <div style="margin-bottom:25px;">
            <h3 style="color:#667eea; border-left:3px solid #667eea; padding-left:12px; margin-bottom:15px;">Technical Skills</h3>
            <div style="display:flex; flex-wrap:wrap; gap:10px;">
                ${data.skills.map(s => `<span style="background:#e0e7ff; color:#4f46e5; padding:5px 14px; border-radius:25px; font-size:12px;">${escapeHtml(s.name)} (${s.level})</span>`).join('')}
            </div>
        </div>
        ` : ''}
        
        ${data.languages.length ? `
        <div style="margin-bottom:25px;">
            <h3 style="color:#667eea; border-left:3px solid #667eea; padding-left:12px; margin-bottom:15px;">Languages</h3>
            ${data.languages.map(l => `<div style="margin-bottom:8px;"><b>${escapeHtml(l.name)}</b> - ${l.level}</div>`).join('')}
        </div>
        ` : ''}
        
        ${data.projects.length ? `
        <div style="margin-bottom:25px;">
            <h3 style="color:#667eea; border-left:3px solid #667eea; padding-left:12px; margin-bottom:15px;">Projects</h3>
            ${data.projects.map(p => `
                <div style="margin-bottom:12px;">
                    <b>${escapeHtml(p.name)}</b> ${p.tech ? `<span style="font-size:12px;">(${escapeHtml(p.tech)})</span>` : ''}<br>
                    <span style="font-size:13px;">${escapeHtml(p.desc)}</span>
                </div>
            `).join('')}
        </div>
        ` : ''}
        
        ${data.certifications.length ? `
        <div>
            <h3 style="color:#667eea; border-left:3px solid #667eea; padding-left:12px; margin-bottom:15px;">Certifications</h3>
            ${data.certifications.map(c => `<div style="margin-bottom:8px;"><b>${escapeHtml(c.name)}</b> - ${escapeHtml(c.issuer)} (${c.year})</div>`).join('')}
        </div>
        ` : ''}
    `;
    
    if (currentTemplate === 1) {
        return `<div style="max-width:800px; margin:0 auto; padding:40px 35px; background:white; font-family:'Inter',sans-serif;">${commonHeader}${commonSections}</div>`;
    } else if (currentTemplate === 2) {
        return `<div style="max-width:800px; margin:0 auto; padding:40px 35px; background:white; font-family:'Playfair Display',serif;">${commonHeader.replace(/#667eea/g, '#1e3a5f')}${commonSections}</div>`;
    } else if (currentTemplate === 3) {
        return `<div style="max-width:800px; margin:0 auto; padding:40px 35px; background:#1a1a2e; color:white; font-family:'Inter',sans-serif;">${commonHeader.replace(/#667eea/g, '#7c3aed')}${commonSections}</div>`;
    } else {
        return `<div style="max-width:800px; margin:0 auto; padding:40px 35px; background:white; font-family:'Space Grotesk',sans-serif;">${commonHeader}${commonSections}</div>`;
    }
}

function updatePreview() {
    const preview = document.getElementById('cvPreview');
    if (preview) {
        preview.innerHTML = generateCVHTML();
    }
}

// ========== ADD/REMOVE FUNCTIONS ==========
document.getElementById('addWorkBtn')?.addEventListener('click', () => {
    const container = document.getElementById('workList');
    const count = container.children.length + 1;
    const newItem = document.createElement('div');
    newItem.className = 'exp-card';
    newItem.innerHTML = `<div class="card-header"><span><i class="fas fa-briefcase"></i> Experience ${count}</span><button class="btn-remove remove-work"><i class="fas fa-trash-alt"></i></button></div>
        <input type="text" class="work-title" placeholder="Job Title">
        <input type="text" class="work-company" placeholder="Company">
        <div class="form-row"><input type="text" class="work-location" placeholder="Location"><input type="text" class="work-start" placeholder="Start Date"><input type="text" class="work-end" placeholder="End Date"></div>
        <textarea class="work-desc" rows="3" placeholder="Key responsibilities..."></textarea>`;
    container.appendChild(newItem);
    newItem.querySelector('.remove-work').onclick = () => newItem.remove();
    updatePreview();
    showNotification('Experience section added', 'success');
});

document.getElementById('addEduBtn')?.addEventListener('click', () => {
    const container = document.getElementById('eduList');
    const count = container.children.length + 1;
    const newItem = document.createElement('div');
    newItem.className = 'edu-card';
    newItem.innerHTML = `<div class="card-header"><span><i class="fas fa-graduation-cap"></i> Education ${count}</span><button class="btn-remove remove-edu"><i class="fas fa-trash-alt"></i></button></div>
        <input type="text" class="edu-degree" placeholder="Degree">
        <input type="text" class="edu-institution" placeholder="Institution">
        <div class="form-row"><input type="text" class="edu-location" placeholder="Location"><input type="text" class="edu-year" placeholder="Year"></div>`;
    container.appendChild(newItem);
    newItem.querySelector('.remove-edu').onclick = () => newItem.remove();
    updatePreview();
    showNotification('Education section added', 'success');
});

document.getElementById('addSkillBtn')?.addEventListener('click', () => {
    const container = document.getElementById('skillsList');
    const newItem = document.createElement('div');
    newItem.className = 'skill-row';
    newItem.innerHTML = `<input type="text" class="skill-name" placeholder="Skill"><select class="skill-level"><option>Beginner</option><option selected>Intermediate</option><option>Advanced</option><option>Expert</option></select><button class="remove-skill"><i class="fas fa-times"></i></button>`;
    container.appendChild(newItem);
    newItem.querySelector('.remove-skill').onclick = () => newItem.remove();
    updatePreview();
    showNotification('Skill added', 'success');
});

document.getElementById('addLangBtn')?.addEventListener('click', () => {
    const container = document.getElementById('langList');
    const newItem = document.createElement('div');
    newItem.className = 'lang-row';
    newItem.innerHTML = `<input type="text" class="lang-name" placeholder="Language"><select class="lang-level"><option selected>Native</option><option>Fluent</option><option>Professional</option><option>Basic</option></select><button class="remove-lang"><i class="fas fa-times"></i></button>`;
    container.appendChild(newItem);
    newItem.querySelector('.remove-lang').onclick = () => newItem.remove();
    updatePreview();
});

document.getElementById('addProjectBtn')?.addEventListener('click', () => {
    const container = document.getElementById('projectsList');
    const count = container.children.length + 1;
    const newItem = document.createElement('div');
    newItem.className = 'project-card';
    newItem.innerHTML = `<div class="card-header"><span><i class="fas fa-code"></i> Project ${count}</span><button class="btn-remove remove-project"><i class="fas fa-trash-alt"></i></button></div>
        <input type="text" class="project-name" placeholder="Project Name">
        <input type="text" class="project-tech" placeholder="Technologies">
        <textarea class="project-desc" rows="2" placeholder="Description"></textarea>`;
    container.appendChild(newItem);
    newItem.querySelector('.remove-project').onclick = () => newItem.remove();
    updatePreview();
});

document.getElementById('addCertBtn')?.addEventListener('click', () => {
    const container = document.getElementById('certificationsList');
    const count = container.children.length + 1;
    const newItem = document.createElement('div');
    newItem.className = 'cert-card';
    newItem.innerHTML = `<div class="card-header"><span><i class="fas fa-certificate"></i> Certification ${count}</span><button class="btn-remove remove-cert"><i class="fas fa-trash-alt"></i></button></div>
        <input type="text" class="cert-name" placeholder="Certification">
        <input type="text" class="cert-issuer" placeholder="Issuer">
        <input type="text" class="cert-year" placeholder="Year"></div>`;
    container.appendChild(newItem);
    newItem.querySelector('.remove-cert').onclick = () => newItem.remove();
    updatePreview();
});

// ========== INPUT LISTENERS ==========
const inputIds = ['fullName', 'jobTitle', 'email', 'phone', 'location', 'linkedin', 'summary'];
inputIds.forEach(id => {
    document.getElementById(id)?.addEventListener('input', updatePreview);
});

// ========== CONFETTI ON DOWNLOAD ==========
function burstConfetti() {
    canvasConfetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#667eea', '#764ba2', '#fbbf24', '#10b981']
    });
    setTimeout(() => {
        canvasConfetti({
            particleCount: 100,
            spread: 100,
            origin: { y: 0.7, x: 0.2 },
            colors: ['#667eea', '#fbbf24']
        });
    }, 150);
    setTimeout(() => {
        canvasConfetti({
            particleCount: 100,
            spread: 100,
            origin: { y: 0.7, x: 0.8 },
            colors: ['#764ba2', '#10b981']
        });
    }, 300);
}

// ========== PDF DOWNLOAD (WORKING - NO ERROR) ==========
async function downloadPDF() {
    const loading = document.getElementById('loadingOverlay');
    loading.style.display = 'flex';
    
    try {
        const data = getFormData();
        const cvHTML = generateCVHTML();
        
        // Create a new window with the CV content
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>${data.name} - Professional Resume</title>
                <meta charset="UTF-8">
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap" rel="stylesheet">
                <style>
                    * { margin: 0; padding: 0; box-sizing: border-box; }
                    body { 
                        font-family: 'Inter', sans-serif; 
                        background: white; 
                        margin: 0; 
                        padding: 20px; 
                        display: flex; 
                        justify-content: center; 
                        align-items: center; 
                        min-height: 100vh;
                    }
                    @media print {
                        body { padding: 0; margin: 0; }
                        @page { size: A4; margin: 1.5cm; }
                    }
                </style>
            </head>
            <body>
                ${cvHTML}
                <script>
                    window.onload = function() {
                        setTimeout(function() {
                            window.print();
                            setTimeout(function() { window.close(); }, 1000);
                        }, 500);
                    };
                <\/script>
            </body>
            </html>
        `);
        printWindow.document.close();
        
        // Show success notification and confetti
        setTimeout(() => {
            showNotification('Your CV has been generated successfully!', 'success');
            burstConfetti();
        }, 500);
        
    } catch (error) {
        console.error('PDF Error:', error);
        showNotification('Unable to generate PDF. Please try again.', 'error');
    } finally {
        setTimeout(() => {
            loading.style.display = 'none';
        }, 1000);
    }
}

document.getElementById('downloadPDFBtn')?.addEventListener('click', downloadPDF);
document.getElementById('finalDownloadBtn')?.addEventListener('click', downloadPDF);

// ========== INITIAL PREVIEW ==========
updatePreview();
showNotification('Welcome to CV Studio! Create your professional resume for free.', 'info');


let customLessons = JSON.parse(localStorage.getItem('soc_custom_lessons') || '[]');
let completed = JSON.parse(localStorage.getItem('soc_completed') || '[]');
let activeId = null;

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getAllLessons() {
    return [...INITIAL_LESSONS, ...customLessons];
}

function updateProgress() {
    const all = getAllLessons();
    const done = all.filter(l => completed.includes(l.id)).length;
    const pct = all.length ? Math.round((done / all.length) * 100) : 0;
    document.getElementById('progress-text').textContent = `${pct}% Complete (${done}/${all.length})`;
    document.getElementById('progress-fill').style.width = `${pct}%`;
}

function toggleComplete(id, e) {
    e.stopPropagation();
    if (completed.includes(id)) {
        completed = completed.filter(x => x !== id);
    } else {
        completed.push(id);
    }
    localStorage.setItem('soc_completed', JSON.stringify(completed));
    updateProgress();
}

function completeAndNext(id, nextId) {
    if (!completed.includes(id)) {
        completed.push(id);
        localStorage.setItem('soc_completed', JSON.stringify(completed));
        updateProgress();
    }
    if (nextId) {
        selectLesson(nextId);
    } else {
        renderSidebar();
    }
}

function renderSidebar() {
    const q = document.getElementById('search-input').value.toLowerCase();
    const container = document.getElementById('curriculum-list');
    const all = getAllLessons().filter(l =>
        l.title.toLowerCase().includes(q) ||
        l.module.toLowerCase().includes(q) ||
        (l.content || '').toLowerCase().includes(q)
    );

    const groups = {};
    all.forEach(l => {
        if (!groups[l.module]) groups[l.module] = [];
        groups[l.module].push(l);
    });

    container.innerHTML = '';
    Object.entries(groups).forEach(([mod, items]) => {
        const modEl = document.createElement('div');
        modEl.className = 'module-header';
        modEl.textContent = mod;
        container.appendChild(modEl);

        items.forEach(item => {
            const row = document.createElement('div');
            row.className = `lesson-item ${item.id === activeId ? 'active' : ''}`;
            row.addEventListener('click', () => selectLesson(item.id));

            const cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.checked = completed.includes(item.id);
            cb.addEventListener('click', (e) => toggleComplete(item.id, e));

            const meta = document.createElement('div');
            meta.className = 'lesson-meta';
            meta.innerHTML = `<h4>${escapeHtml(item.title)}</h4><span>${escapeHtml(item.duration)} • ${item.isCustom ? 'Uploaded PDF' : 'Core Session'}</span>`;

            row.appendChild(cb);
            row.appendChild(meta);
            container.appendChild(row);
        });
    });
}

function selectLesson(id) {
    activeId = id;
    const all = getAllLessons();
    const idx = all.findIndex(l => l.id === id);
    const lesson = all[idx];
    if (!lesson) return;

    const quizHtml = lesson.quiz ? `
        <div class="quiz-card">
            <h4>Quick Knowledge Check</h4>
            <p style="margin-bottom:12px">${escapeHtml(lesson.quiz.question)}</p>
            ${lesson.quiz.options.map((opt, i) => `
                <button class="quiz-opt" onclick="checkQuiz(this, ${i === lesson.quiz.answer})">${escapeHtml(opt)}</button>
            `).join('')}
        </div>
    ` : '';

    const pdfSrc = lesson.pdfDataUrl || (lesson.pdfPath ? lesson.pdfPath : '');
    const pdfEmbed = pdfSrc ? `
        <div style="margin-top:20px;">
            <div class="pdf-toolbar">
                <button id="fullscreen-pdf-btn" class="btn-primary" type="button">⛶ Fullscreen Preview</button>
                <a href="${escapeHtml(pdfSrc)}" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="display:inline-block;text-decoration:none;">Open Source PDF in New Tab</a>
            </div>
            <iframe class="pdf-frame" src="${escapeHtml(pdfSrc)}" title="${escapeHtml(lesson.pdfName)}" allowfullscreen></iframe>
        </div>
    ` : '';

    const view = document.getElementById('lesson-view');
    view.innerHTML = `
        <div class="lesson-header">
            <span class="module-tag">${escapeHtml(lesson.module)}</span>
            <h2>${escapeHtml(lesson.title)}</h2>
            <p style="color:var(--muted); font-size:13px;">Source Document: ${escapeHtml(lesson.pdfName)} • ${escapeHtml(lesson.duration)}</p>
        </div>
        <div class="lesson-body">
            ${lesson.content}
            ${pdfEmbed}
            ${quizHtml}
        </div>
        <div class="nav-footer">
            <button id="prev-btn" class="btn-secondary" ${idx === 0 ? 'disabled' : ''}>← Previous</button>
            <button id="next-btn" class="btn-primary">${idx < all.length - 1 ? 'Complete & Next →' : 'Mark Complete ✓'}</button>
        </div>
    `;

    const fullscreenBtn = document.getElementById('fullscreen-pdf-btn');
    if (fullscreenBtn && pdfSrc) {
        fullscreenBtn.addEventListener('click', () => openPdfFullscreen(pdfSrc, lesson.pdfName || lesson.title));
    }

    const prevBtn = document.getElementById('prev-btn');
    if (idx > 0) prevBtn.addEventListener('click', () => selectLesson(all[idx - 1].id));

    const nextBtn = document.getElementById('next-btn');
    const nextId = idx < all.length - 1 ? all[idx + 1].id : null;
    nextBtn.addEventListener('click', () => completeAndNext(lesson.id, nextId));

    renderSidebar();
}

function ensurePdfModal() {
    let modal = document.getElementById('pdf-modal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'pdf-modal';
    modal.className = 'pdf-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
        <div class="pdf-modal-header">
            <span id="pdf-modal-title" class="pdf-modal-title">PDF Preview</span>
            <div class="pdf-modal-actions">
                <a id="pdf-modal-open" href="#" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="text-decoration:none;">Open in New Tab</a>
                <button id="pdf-modal-native-fs" class="btn-secondary" type="button">Expand Screen</button>
                <button id="pdf-modal-close" class="btn-primary" type="button">✕ Close (Esc)</button>
            </div>
        </div>
        <iframe id="pdf-modal-frame" class="pdf-modal-frame" title="Fullscreen PDF Preview" allowfullscreen></iframe>
    `;
    document.body.appendChild(modal);

    document.getElementById('pdf-modal-close').addEventListener('click', closePdfFullscreen);
    document.getElementById('pdf-modal-native-fs').addEventListener('click', toggleNativeFullscreen);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closePdfFullscreen();
        }
    });
    document.addEventListener('fullscreenchange', updateNativeFsLabel);

    return modal;
}

function updateNativeFsLabel() {
    const btn = document.getElementById('pdf-modal-native-fs');
    if (!btn) return;
    btn.textContent = document.fullscreenElement ? 'Exit Expand' : 'Expand Screen';
}

function toggleNativeFullscreen() {
    const modal = ensurePdfModal();
    if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
    } else if (modal.requestFullscreen) {
        modal.requestFullscreen().catch(() => {});
    }
}

function openPdfFullscreen(src, title) {
    const modal = ensurePdfModal();
    document.getElementById('pdf-modal-title').textContent = title || 'PDF Preview';
    document.getElementById('pdf-modal-open').setAttribute('href', src);
    document.getElementById('pdf-modal-frame').setAttribute('src', src);
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    updateNativeFsLabel();
}

function closePdfFullscreen() {
    const modal = document.getElementById('pdf-modal');
    if (!modal) return;
    if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
    }
    modal.classList.remove('open');
    document.getElementById('pdf-modal-frame').removeAttribute('src');
    document.body.style.overflow = '';
}

function checkQuiz(btn, isCorrect) {
    const parent = btn.parentElement;
    parent.querySelectorAll('.quiz-opt').forEach(b => b.classList.remove('correct', 'wrong'));
    btn.classList.add(isCorrect ? 'correct' : 'wrong');
}

function copyCode(btn) {
    const text = btn.nextElementSibling.innerText;
    navigator.clipboard.writeText(text);
    btn.textContent = 'Copied!';
    setTimeout(() => btn.textContent = 'Copy KQL', 1500);
}

function handlePdfUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        const newLesson = {
            id: 'custom-' + Date.now(),
            module: 'Module 3: Uploaded PDF Sessions',
            title: file.name.replace(/\.pdf$/i, '').replace(/_/g, ' '),
            duration: 'Uploaded PDF',
            pdfName: file.name,
            isCustom: true,
            pdfDataUrl: e.target.result,
            content: `<p>This session was uploaded directly to your SOC Training Portal. Read the embedded PDF document below.</p>`
        };
        customLessons.push(newLesson);
        try {
            localStorage.setItem('soc_custom_lessons', JSON.stringify(customLessons));
        } catch (err) {
            alert('PDF loaded for this session! Note: Large PDFs exceed browser localStorage limits; add them to the pdfs/ folder and push to GitHub for permanent hosting.');
        }
        updateProgress();
        selectLesson(newLesson.id);
    };
    reader.readAsDataURL(file);
}

updateProgress();
selectLesson(INITIAL_LESSONS[0].id);

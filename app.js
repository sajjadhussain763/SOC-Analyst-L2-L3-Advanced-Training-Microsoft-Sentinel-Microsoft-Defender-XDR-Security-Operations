function safeReadStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        if (Array.isArray(fallback) && !Array.isArray(parsed)) return fallback;
        if (!Array.isArray(fallback) && (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed))) {
            return fallback;
        }
        return parsed;
    } catch (err) {
        return fallback;
    }
}

function safeWriteStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (err) {
        return false;
    }
}

let customLessons = safeReadStorage('soc_custom_lessons', []);
let completed = safeReadStorage('soc_completed', []);
let pdfOverrides = safeReadStorage('soc_pdf_overrides', {});
let deletedBuiltInIds = safeReadStorage('soc_deleted_lessons', []);
let moduleQuizResults = safeReadStorage('soc_module_quiz_results', {});

let activeId = null;
let activeQuizModule = null;
let quizDraftAnswers = {};
let quizSubmitted = false;
let toastTimer = null;

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function showToast(message, type) {
    let el = document.getElementById('portal-toast');
    if (!el) {
        el = document.createElement('div');
        el.id = 'portal-toast';
        el.setAttribute('role', 'status');
        el.setAttribute('aria-live', 'polite');
        document.body.appendChild(el);
    }
    el.className = `portal-toast ${type || 'info'} show`;
    el.textContent = message;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        el.classList.remove('show');
    }, 3800);
}

function applyPdfOverride(lesson) {
    const ov = pdfOverrides[lesson.id];
    if (!ov) return lesson;
    return {
        ...lesson,
        title: ov.title || lesson.title,
        pdfName: ov.pdfName || lesson.pdfName
    };
}

function getAllLessons() {
    const visibleBuiltIns = INITIAL_LESSONS
        .filter(l => !deletedBuiltInIds.includes(l.id))
        .map(applyPdfOverride);
    const visibleCustoms = customLessons.map(applyPdfOverride);
    return [...visibleBuiltIns, ...visibleCustoms];
}

function getModuleLessons(moduleName) {
    return getAllLessons().filter(l => l.module === moduleName);
}

function isModuleComplete(moduleName) {
    const modLessons = getModuleLessons(moduleName);
    return modLessons.length > 0 && modLessons.every(l => completed.includes(l.id));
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
    const targetLesson = getAllLessons().find(l => l.id === id);
    const modName = targetLesson ? targetLesson.module : null;
    const wasModComplete = modName ? isModuleComplete(modName) : false;

    if (completed.includes(id)) {
        completed = completed.filter(x => x !== id);
    } else {
        completed.push(id);
    }

    if (!safeWriteStorage('soc_completed', completed)) {
        showToast('Could not save progress to browser storage.', 'error');
    }
    updateProgress();
    renderSidebar();

    if (modName && !wasModComplete && isModuleComplete(modName)) {
        const quizData = getModuleInterviewQuiz(modName, getModuleLessons(modName));
        showToast(`Module completed! Opening ${quizData.title} (${quizData.questions.length} questions).`, 'success');
        openModuleQuiz(modName);
    }
}

function completeAndNext(id, nextId) {
    const currentLesson = getAllLessons().find(l => l.id === id);
    const modName = currentLesson ? currentLesson.module : null;
    const wasModComplete = modName ? isModuleComplete(modName) : false;

    if (!completed.includes(id)) {
        completed.push(id);
        if (!safeWriteStorage('soc_completed', completed)) {
            showToast('Could not save progress to browser storage.', 'error');
        }
        updateProgress();
    }

    if (modName && !wasModComplete && isModuleComplete(modName)) {
        const quizData = getModuleInterviewQuiz(modName, getModuleLessons(modName));
        showToast(`Module completed! ${quizData.questions.length}-question Interview Prep Quiz is ready.`, 'success');
        openModuleQuiz(modName);
        return;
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
        (l.pdfName || '').toLowerCase().includes(q) ||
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
            row.className = `lesson-item ${item.id === activeId && !activeQuizModule ? 'active' : ''}`;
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

        if (isModuleComplete(mod) && typeof getModuleInterviewQuiz === 'function') {
            const quizInfo = getModuleInterviewQuiz(mod, getModuleLessons(mod));
            const saved = moduleQuizResults[mod];
            const quizRow = document.createElement('div');
            quizRow.className = `sidebar-quiz-item ${activeQuizModule === mod ? 'active' : ''}`;
            quizRow.addEventListener('click', () => openModuleQuiz(mod));

            const icon = document.createElement('span');
            icon.className = 'sidebar-quiz-icon';
            icon.textContent = '★';

            const meta = document.createElement('div');
            meta.className = 'lesson-meta';
            const statusText = saved
                ? `Best: ${saved.bestScore}/${saved.totalQuestions} (${saved.bestPercent}%) • Retake available`
                : `${quizInfo.questions.length} Questions • Ready`;
            meta.innerHTML = `<h4>Interview Prep Quiz</h4><span>${escapeHtml(statusText)}</span>`;

            quizRow.appendChild(icon);
            quizRow.appendChild(meta);
            container.appendChild(quizRow);
        }
    });

    if (deletedBuiltInIds.length > 0) {
        const restoreWrap = document.createElement('div');
        restoreWrap.className = 'sidebar-restore-wrap';
        const restoreBtn = document.createElement('button');
        restoreBtn.type = 'button';
        restoreBtn.className = 'btn-secondary';
        restoreBtn.textContent = `↺ Restore Hidden PDFs (${deletedBuiltInIds.length})`;
        restoreBtn.addEventListener('click', restoreHiddenBuiltInPdfs);
        restoreWrap.appendChild(restoreBtn);
        container.appendChild(restoreWrap);
    }
}

function renderEmptyState() {
    activeId = null;
    activeQuizModule = null;
    const view = document.getElementById('lesson-view');
    view.innerHTML = `
        <div class="empty-state">
            <h2>No PDF Sessions Visible</h2>
            <p>All sessions have been removed or hidden from view. Upload a new PDF session or restore the original repository PDFs below.</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
                <button id="empty-upload-btn" class="btn-primary" type="button">+ Add PDF Session</button>
                ${deletedBuiltInIds.length > 0 ? `<button id="empty-restore-btn" class="btn-secondary" type="button">↺ Restore Hidden PDFs (${deletedBuiltInIds.length})</button>` : ''}
            </div>
        </div>
    `;
    document.getElementById('empty-upload-btn').addEventListener('click', () => {
        document.getElementById('pdf-upload').click();
    });
    const restoreBtn = document.getElementById('empty-restore-btn');
    if (restoreBtn) {
        restoreBtn.addEventListener('click', restoreHiddenBuiltInPdfs);
    }
    renderSidebar();
}

function selectLesson(id) {
    const all = getAllLessons();
    if (!all.length) {
        renderEmptyState();
        return;
    }

    const idx = all.findIndex(l => l.id === id);
    const lesson = idx >= 0 ? all[idx] : all[0];
    const resolvedIdx = idx >= 0 ? idx : 0;

    activeId = lesson.id;
    activeQuizModule = null;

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
                <button id="rename-pdf-btn" class="btn-secondary" type="button">✎ Rename PDF</button>
                <button id="delete-pdf-btn" class="btn-danger" type="button">🗑 Delete PDF</button>
            </div>
            <iframe class="pdf-frame" src="${escapeHtml(pdfSrc)}" title="${escapeHtml(lesson.pdfName)}" allowfullscreen></iframe>
        </div>
    ` : '';

    const modCompleteBanner = isModuleComplete(lesson.module) && typeof getModuleInterviewQuiz === 'function' ? (() => {
        const qInfo = getModuleInterviewQuiz(lesson.module, getModuleLessons(lesson.module));
        const saved = moduleQuizResults[lesson.module];
        const summary = saved
            ? `Last score: ${saved.lastScore}/${saved.totalQuestions} (${saved.lastPercent}%) • Best: ${saved.bestScore}/${saved.totalQuestions} (${saved.bestPercent}%)`
            : `${qInfo.questions.length} interview questions covering definitions, concepts, and scenarios.`;
        return `
            <div class="callout" style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-top:22px;">
                <div>
                    <strong>Module Complete!</strong> ${escapeHtml(summary)}
                </div>
                <button id="open-mod-quiz-btn" class="btn-primary" type="button">${saved ? 'View / Retake Interview Quiz' : 'Start Interview Quiz'}</button>
            </div>
        `;
    })() : '';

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
            ${modCompleteBanner}
        </div>
        <div class="nav-footer">
            <button id="prev-btn" class="btn-secondary" ${resolvedIdx === 0 ? 'disabled' : ''}>← Previous</button>
            <button id="next-btn" class="btn-primary">${resolvedIdx < all.length - 1 ? 'Complete & Next →' : 'Mark Complete ✓'}</button>
        </div>
    `;

    const fullscreenBtn = document.getElementById('fullscreen-pdf-btn');
    if (fullscreenBtn && pdfSrc) {
        fullscreenBtn.addEventListener('click', () => openPdfFullscreen(pdfSrc, lesson.pdfName || lesson.title));
    }

    const renameBtn = document.getElementById('rename-pdf-btn');
    if (renameBtn) {
        renameBtn.addEventListener('click', () => openRenameDialog(lesson));
    }

    const deleteBtn = document.getElementById('delete-pdf-btn');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', () => openDeleteDialog(lesson));
    }

    const openModQuizBtn = document.getElementById('open-mod-quiz-btn');
    if (openModQuizBtn) {
        openModQuizBtn.addEventListener('click', () => openModuleQuiz(lesson.module));
    }

    const prevBtn = document.getElementById('prev-btn');
    if (resolvedIdx > 0) prevBtn.addEventListener('click', () => selectLesson(all[resolvedIdx - 1].id));

    const nextBtn = document.getElementById('next-btn');
    const nextId = resolvedIdx < all.length - 1 ? all[resolvedIdx + 1].id : null;
    nextBtn.addEventListener('click', () => completeAndNext(lesson.id, nextId));

    renderSidebar();
}

function getOrCreateDialog() {
    let backdrop = document.getElementById('portal-dialog');
    if (backdrop) return backdrop;

    backdrop = document.createElement('div');
    backdrop.id = 'portal-dialog';
    backdrop.className = 'dialog-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeDialog();
    });
    document.body.appendChild(backdrop);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && backdrop.classList.contains('open')) {
            closeDialog();
        }
    });

    return backdrop;
}

function closeDialog() {
    const backdrop = document.getElementById('portal-dialog');
    if (!backdrop) return;
    backdrop.classList.remove('open');
    backdrop.innerHTML = '';
}

function normalizePdfFileName(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return { error: 'PDF file name cannot be empty.' };
    if (/[<>:"/\\|?*\x00-\x1f]/.test(trimmed)) {
        return { error: 'File name cannot contain these characters: < > : " / \\ | ? *' };
    }
    if (trimmed.length > 180) {
        return { error: 'File name must be 180 characters or fewer.' };
    }
    const base = trimmed.toLowerCase().endsWith('.pdf') ? trimmed.slice(0, -4).trim() : trimmed;
    if (!base) return { error: 'Please enter a valid PDF name before .pdf.' };
    return { value: `${base}.pdf` };
}

function openRenameDialog(lesson) {
    const backdrop = getOrCreateDialog();
    const noteText = lesson.isCustom
        ? 'Renaming updates this uploaded PDF session title and filename without modifying the PDF content, completion progress, or associations.'
        : 'Renaming updates the display title and PDF filename in your browser without altering the original repository PDF file, content, quiz, or completion progress.';

    backdrop.innerHTML = `
        <div class="dialog-box">
            <h3>Rename PDF Session</h3>
            <div class="dialog-field">
                <label for="rename-title-input">Lesson / Display Title</label>
                <input id="rename-title-input" type="text" value="${escapeHtml(lesson.title)}" maxlength="200" />
            </div>
            <div class="dialog-field">
                <label for="rename-file-input">PDF File Name</label>
                <input id="rename-file-input" type="text" value="${escapeHtml(lesson.pdfName)}" maxlength="180" />
            </div>
            <div class="dialog-note">${escapeHtml(noteText)}</div>
            <div id="rename-error" class="dialog-error"></div>
            <div class="dialog-actions">
                <button id="rename-cancel-btn" type="button" class="btn-secondary">Cancel</button>
                <button id="rename-save-btn" type="button" class="btn-primary">Save Changes</button>
            </div>
        </div>
    `;
    backdrop.classList.add('open');

    const titleInput = document.getElementById('rename-title-input');
    const fileInput = document.getElementById('rename-file-input');
    const errEl = document.getElementById('rename-error');

    titleInput.focus();
    titleInput.select();

    document.getElementById('rename-cancel-btn').addEventListener('click', closeDialog);

    const saveRename = () => {
        const newTitle = titleInput.value.trim();
        if (!newTitle) {
            errEl.textContent = 'Display title cannot be empty.';
            titleInput.focus();
            return;
        }
        if (newTitle.length > 200) {
            errEl.textContent = 'Display title must be 200 characters or fewer.';
            titleInput.focus();
            return;
        }

        const fileCheck = normalizePdfFileName(fileInput.value);
        if (fileCheck.error) {
            errEl.textContent = fileCheck.error;
            fileInput.focus();
            return;
        }
        const newPdfName = fileCheck.value;

        const duplicate = getAllLessons().find(
            l => l.id !== lesson.id && (l.pdfName || '').toLowerCase() === newPdfName.toLowerCase()
        );
        if (duplicate) {
            errEl.textContent = 'Another visible session already uses that PDF file name. Please choose a unique name.';
            fileInput.focus();
            return;
        }

        pdfOverrides[lesson.id] = {
            title: newTitle,
            pdfName: newPdfName,
            updatedAt: new Date().toISOString()
        };

        if (lesson.isCustom) {
            const idx = customLessons.findIndex(l => l.id === lesson.id);
            if (idx >= 0) {
                customLessons[idx] = {
                    ...customLessons[idx],
                    title: newTitle,
                    pdfName: newPdfName
                };
                if (!safeWriteStorage('soc_custom_lessons', customLessons)) {
                    errEl.textContent = 'Failed to save rename due to browser storage limits.';
                    return;
                }
            }
        }

        if (!safeWriteStorage('soc_pdf_overrides', pdfOverrides)) {
            errEl.textContent = 'Failed to save rename to browser storage.';
            return;
        }

        closeDialog();
        showToast(`Renamed to "${newPdfName}". Original PDF content is unchanged.`, 'success');
        selectLesson(lesson.id);
    };

    document.getElementById('rename-save-btn').addEventListener('click', saveRename);
    titleInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') saveRename(); });
    fileInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') saveRename(); });
}

function openDeleteDialog(lesson) {
    const backdrop = getOrCreateDialog();
    const detailMsg = lesson.isCustom
        ? 'This uploaded PDF session will be permanently removed from your browser storage along with its completion record.'
        : 'This built-in session will be removed from your active portal view. The original PDF file in the repository remains safe and can be restored anytime using "Restore Hidden PDFs".';

    backdrop.innerHTML = `
        <div class="dialog-box">
            <h3>Confirm PDF Deletion</h3>
            <p>Are you sure you want to delete <strong>${escapeHtml(lesson.title)}</strong>?</p>
            <p style="font-size:12.5px;color:var(--muted);">File: <code>${escapeHtml(lesson.pdfName)}</code></p>
            <div class="dialog-note">${escapeHtml(detailMsg)}</div>
            <div id="delete-error" class="dialog-error"></div>
            <div class="dialog-actions">
                <button id="delete-cancel-btn" type="button" class="btn-secondary">Cancel</button>
                <button id="delete-confirm-btn" type="button" class="btn-danger">Delete PDF</button>
            </div>
        </div>
    `;
    backdrop.classList.add('open');

    document.getElementById('delete-cancel-btn').addEventListener('click', closeDialog);
    document.getElementById('delete-confirm-btn').addEventListener('click', () => {
        const errEl = document.getElementById('delete-error');
        const allBefore = getAllLessons();
        const curIdx = allBefore.findIndex(l => l.id === lesson.id);

        if (lesson.isCustom) {
            customLessons = customLessons.filter(l => l.id !== lesson.id);
            completed = completed.filter(x => x !== lesson.id);
            delete pdfOverrides[lesson.id];

            if (!safeWriteStorage('soc_custom_lessons', customLessons) ||
                !safeWriteStorage('soc_completed', completed) ||
                !safeWriteStorage('soc_pdf_overrides', pdfOverrides)) {
                errEl.textContent = 'Could not sync deletion with browser storage. Please try again.';
                return;
            }
        } else {
            if (!deletedBuiltInIds.includes(lesson.id)) {
                deletedBuiltInIds.push(lesson.id);
            }
            if (!safeWriteStorage('soc_deleted_lessons', deletedBuiltInIds)) {
                errEl.textContent = 'Could not save deletion state to browser storage.';
                return;
            }
        }

        closeDialog();
        updateProgress();

        const remaining = getAllLessons();
        if (!remaining.length) {
            renderEmptyState();
        } else {
            const nextLesson = remaining[Math.min(curIdx >= 0 ? curIdx : 0, remaining.length - 1)];
            selectLesson(nextLesson.id);
        }

        showToast(
            lesson.isCustom
                ? `Deleted "${lesson.pdfName}" from your portal.`
                : `Removed "${lesson.pdfName}" from view. Original file stays safe and can be restored anytime.`,
            'warning'
        );
    });
}

function restoreHiddenBuiltInPdfs() {
    if (!deletedBuiltInIds.length) return;
    const count = deletedBuiltInIds.length;
    deletedBuiltInIds = [];
    if (!safeWriteStorage('soc_deleted_lessons', deletedBuiltInIds)) {
        showToast('Could not restore hidden PDFs from browser storage.', 'error');
        return;
    }
    updateProgress();
    const targetId = activeId || (getAllLessons()[0] && getAllLessons()[0].id);
    if (targetId) {
        selectLesson(targetId);
    } else {
        renderSidebar();
    }
    showToast(`Restored ${count} hidden PDF session(s).`, 'success');
}

function openModuleQuiz(moduleName) {
    if (typeof getModuleInterviewQuiz !== 'function') {
        showToast('Interview quiz module failed to load.', 'error');
        return;
    }

    activeQuizModule = moduleName;
    const saved = moduleQuizResults[moduleName];
    if (saved && saved.lastAnswers && typeof saved.lastAnswers === 'object') {
        quizDraftAnswers = { ...saved.lastAnswers };
        quizSubmitted = true;
    } else {
        quizDraftAnswers = {};
        quizSubmitted = false;
    }

    renderModuleQuizView(moduleName);
}

function retakeModuleQuiz(moduleName) {
    quizDraftAnswers = {};
    quizSubmitted = false;
    renderModuleQuizView(moduleName);
    const contentArea = document.querySelector('.content-area');
    if (contentArea) contentArea.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderModuleQuizView(moduleName) {
    const modLessons = getModuleLessons(moduleName);
    const quizData = getModuleInterviewQuiz(moduleName, modLessons);
    const saved = moduleQuizResults[moduleName];
    const total = quizData.questions.length;

    const allLessons = getAllLessons();
    const lastModLesson = modLessons[modLessons.length - 1];
    const lastModGlobalIdx = lastModLesson ? allLessons.findIndex(l => l.id === lastModLesson.id) : -1;
    const nextModuleLesson = (lastModGlobalIdx >= 0 && lastModGlobalIdx < allLessons.length - 1)
        ? allLessons[lastModGlobalIdx + 1]
        : null;

    let correctCount = 0;
    if (quizSubmitted) {
        quizData.questions.forEach((q, idx) => {
            if (quizDraftAnswers[idx] === q.answer) correctCount += 1;
        });
    }
    const percent = total ? Math.round((correctCount / total) * 100) : 0;
    const answeredCount = Object.keys(quizDraftAnswers).filter(k => quizDraftAnswers[k] !== undefined && quizDraftAnswers[k] !== null).length;

    const resultBanner = quizSubmitted ? (() => {
        const tierClass = percent >= 70 ? 'pass' : 'review';
        const tierLabel = percent >= 85
            ? 'Interview Ready!'
            : percent >= 70
                ? 'Good Progress!'
                : 'Review Recommended';
        return `
            <div class="module-quiz-result ${tierClass}">
                <h3>Score: ${correctCount} / ${total} (${percent}%) — ${tierLabel}</h3>
                <p>Review the highlighted correct answers and explanations below. You can retake this quiz anytime to improve your score.</p>
                <div class="module-quiz-actions" style="margin-top:14px;">
                    <button id="mq-retake-top" type="button" class="btn-primary">↻ Retake Quiz</button>
                    ${nextModuleLesson ? `<button id="mq-next-mod-top" type="button" class="btn-secondary">Continue to Next Module →</button>` : ''}
                </div>
            </div>
        `;
    })() : '';

    const summaryBar = `
        <div class="module-quiz-summary">
            <div class="module-quiz-stats">
                <span>Questions: <strong>${total}</strong></span>
                <span id="mq-answered-stat">Answered: <strong>${answeredCount}/${total}</strong></span>
                ${saved ? `<span>Attempts: <strong>${saved.attempts}</strong></span>` : ''}
                ${saved ? `<span>Best Score: <strong>${saved.bestScore}/${saved.totalQuestions} (${saved.bestPercent}%)</strong></span>` : ''}
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button id="mq-back-lesson-btn" type="button" class="btn-secondary">← Back to Lesson</button>
            </div>
        </div>
    `;

    const questionsHtml = quizData.questions.map((q, qIdx) => {
        const chosen = quizDraftAnswers[qIdx];
        const isCorrect = quizSubmitted && chosen === q.answer;
        const badgeClass = q.category === 'Scenario' ? 'p2' : q.category === 'Interview Q' ? 'p1' : q.category === 'Concept' ? 'p3' : 'p4';

        const optionsHtml = q.options.map((opt, oIdx) => {
            const cls = ['quiz-opt'];
            if (quizSubmitted) {
                if (oIdx === q.answer) cls.push('correct');
                else if (chosen === oIdx && chosen !== q.answer) cls.push('wrong');
            } else if (chosen === oIdx) {
                cls.push('selected');
            }
            return `<button type="button" class="${cls.join(' ')}" data-q="${qIdx}" data-opt="${oIdx}" ${quizSubmitted ? 'disabled' : ''}>${String.fromCharCode(65 + oIdx)}. ${escapeHtml(opt)}</button>`;
        }).join('');

        const explanationHtml = quizSubmitted ? `
            <div class="module-quiz-explanation ${isCorrect ? 'correct' : 'wrong'}">
                <strong>${isCorrect ? 'Correct!' : (chosen === undefined ? 'Unanswered.' : 'Incorrect.')}</strong>
                Correct answer: <strong>${String.fromCharCode(65 + q.answer)}. ${escapeHtml(q.options[q.answer])}</strong><br />
                ${escapeHtml(q.explanation)}
            </div>
        ` : '';

        return `
            <div class="quiz-card module-quiz-card" id="mq-question-${qIdx}">
                <div class="module-quiz-meta">
                    <span class="badge ${badgeClass}">${escapeHtml(q.category || 'Interview Q')}</span>
                    <span style="font-size:12px;color:var(--muted);">Question ${qIdx + 1} of ${total}</span>
                </div>
                <h4>${escapeHtml(q.question)}</h4>
                ${optionsHtml}
                ${explanationHtml}
            </div>
        `;
    }).join('');

    const footerHtml = quizSubmitted ? `
        <div class="module-quiz-actions">
            <button id="mq-retake-bottom" type="button" class="btn-primary">↻ Retake Quiz</button>
            <button id="mq-back-bottom" type="button" class="btn-secondary">← Back to Lesson</button>
            ${nextModuleLesson ? `<button id="mq-next-mod-bottom" type="button" class="btn-secondary">Continue to Next Module →</button>` : ''}
        </div>
    ` : `
        <div id="mq-warning" class="module-quiz-warning"></div>
        <div class="module-quiz-actions">
            <button id="mq-submit-btn" type="button" class="btn-primary">Submit Interview Quiz</button>
            <button id="mq-clear-btn" type="button" class="btn-secondary">Clear Selections</button>
        </div>
    `;

    const view = document.getElementById('lesson-view');
    view.innerHTML = `
        <div class="lesson-header">
            <span class="module-tag">${escapeHtml(moduleName)} • Interview Preparation</span>
            <h2>${escapeHtml(quizData.title)}</h2>
            <p style="color:var(--muted); font-size:13px;">${escapeHtml(quizData.description)}</p>
        </div>
        ${summaryBar}
        ${resultBanner}
        <div class="lesson-body">
            ${questionsHtml}
            ${footerHtml}
        </div>
    `;

    const backLessonTarget = lastModLesson ? lastModLesson.id : (allLessons[0] && allLessons[0].id);
    const goBack = () => {
        if (backLessonTarget) selectLesson(backLessonTarget);
    };
    document.getElementById('mq-back-lesson-btn').addEventListener('click', goBack);
    const backBottom = document.getElementById('mq-back-bottom');
    if (backBottom) backBottom.addEventListener('click', goBack);

    const goNextMod = () => {
        if (nextModuleLesson) selectLesson(nextModuleLesson.id);
    };
    const nextTop = document.getElementById('mq-next-mod-top');
    if (nextTop) nextTop.addEventListener('click', goNextMod);
    const nextBottom = document.getElementById('mq-next-mod-bottom');
    if (nextBottom) nextBottom.addEventListener('click', goNextMod);

    const retakeTop = document.getElementById('mq-retake-top');
    if (retakeTop) retakeTop.addEventListener('click', () => retakeModuleQuiz(moduleName));
    const retakeBottom = document.getElementById('mq-retake-bottom');
    if (retakeBottom) retakeBottom.addEventListener('click', () => retakeModuleQuiz(moduleName));

    if (!quizSubmitted) {
        view.querySelectorAll('.quiz-opt[data-q]').forEach(btn => {
            btn.addEventListener('click', () => {
                const qi = Number(btn.getAttribute('data-q'));
                const oi = Number(btn.getAttribute('data-opt'));
                quizDraftAnswers[qi] = oi;
                const card = document.getElementById(`mq-question-${qi}`);
                if (card) {
                    card.querySelectorAll('.quiz-opt').forEach(b => b.classList.remove('selected'));
                }
                btn.classList.add('selected');
                const stat = document.getElementById('mq-answered-stat');
                if (stat) {
                    const count = Object.keys(quizDraftAnswers).filter(k => quizDraftAnswers[k] !== undefined && quizDraftAnswers[k] !== null).length;
                    stat.innerHTML = `Answered: <strong>${count}/${total}</strong>`;
                }
                const warn = document.getElementById('mq-warning');
                if (warn) warn.textContent = '';
            });
        });

        const clearBtn = document.getElementById('mq-clear-btn');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                quizDraftAnswers = {};
                renderModuleQuizView(moduleName);
            });
        }

        const submitBtn = document.getElementById('mq-submit-btn');
        if (submitBtn) {
            submitBtn.addEventListener('click', () => submitModuleQuiz(moduleName, quizData));
        }
    }

    renderSidebar();
}

function submitModuleQuiz(moduleName, quizData) {
    const total = quizData.questions.length;
    const unanswered = [];
    for (let i = 0; i < total; i += 1) {
        if (quizDraftAnswers[i] === undefined || quizDraftAnswers[i] === null) {
            unanswered.push(i);
        }
    }

    if (unanswered.length > 0) {
        const warn = document.getElementById('mq-warning');
        if (warn) {
            warn.textContent = `Please answer all questions before submitting (${unanswered.length} unanswered; first missing: Question ${unanswered[0] + 1}).`;
        }
        const firstMissing = document.getElementById(`mq-question-${unanswered[0]}`);
        if (firstMissing) firstMissing.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    let score = 0;
    quizData.questions.forEach((q, idx) => {
        if (quizDraftAnswers[idx] === q.answer) score += 1;
    });
    const pct = total ? Math.round((score / total) * 100) : 0;

    const prev = moduleQuizResults[moduleName];
    const bestScore = prev ? Math.max(prev.bestScore || 0, score) : score;
    const bestPercent = prev ? Math.max(prev.bestPercent || 0, pct) : pct;
    const attempts = prev ? (prev.attempts || 0) + 1 : 1;

    moduleQuizResults[moduleName] = {
        bestScore,
        bestPercent,
        lastScore: score,
        lastPercent: pct,
        totalQuestions: total,
        attempts,
        lastCompletedAt: new Date().toISOString(),
        lastAnswers: { ...quizDraftAnswers }
    };

    if (!safeWriteStorage('soc_module_quiz_results', moduleQuizResults)) {
        showToast('Quiz graded, but browser storage could not save your score.', 'warning');
    } else {
        showToast(`Quiz saved! Score: ${score}/${total} (${pct}%).`, 'success');
    }

    quizSubmitted = true;
    renderModuleQuizView(moduleName);
    const contentArea = document.querySelector('.content-area');
    if (contentArea) contentArea.scrollTo({ top: 0, behavior: 'smooth' });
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
    event.target.value = '';
    if (!file) return;
    if (file.type && file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
        showToast('Please select a valid PDF file (.pdf).', 'error');
        return;
    }
    const reader = new FileReader();
    reader.onerror = function() {
        showToast('Failed to read the selected PDF file.', 'error');
    };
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
        if (!safeWriteStorage('soc_custom_lessons', customLessons)) {
            alert('PDF loaded for this session! Note: Large PDFs exceed browser localStorage limits; add them to the pdfs/ folder and push to GitHub for permanent hosting.');
        }
        updateProgress();
        selectLesson(newLesson.id);
        showToast(`Added PDF session "${file.name}".`, 'success');
    };
    reader.readAsDataURL(file);
}

updateProgress();
const initialVisibleLessons = getAllLessons();
if (initialVisibleLessons.length > 0) {
    selectLesson(initialVisibleLessons[0].id);
} else {
    renderEmptyState();
}

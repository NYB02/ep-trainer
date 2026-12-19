(() => {
  'use strict';

  const STORAGE_KEY = 'ep_pdd_trainer_v1';
  const PASS_MIN_SCORE = 12; // >= 12 из 20 (допускается не более 8 ошибок)
  const MAX_EXAM_MISTAKES = 20 - PASS_MIN_SCORE;
  const EXAM_SECONDS = 20 * 60;

  function indexBy(arr, key) {
    const map = {};
    (arr || []).forEach(item => {
      map[item[key]] = item;
    });
    return map;
  }

  const TOPIC_MAP = indexBy(window.EP_TOPICS, 'id');
  const QUESTION_MAP = indexBy(window.EP_QUESTIONS, 'id');
  const NOTE_MAP = indexBy(window.EP_NOTES || [], 'id');

  function getNoteForQuestion(qId) {
    const secId = window.EP_QUESTION_NOTE_MAP && window.EP_QUESTION_NOTE_MAP[qId];
    return secId ? NOTE_MAP[secId] : null;
  }

  function createEmptyStats() {
    return {
      totalAnswers: 0,
      totalCorrect: 0,
      totalWrong: 0,
      currentStreak: 0,
      bestStreak: 0,
      totalTimeSec: 0,
      daily: {},
      recentAnswers: [],
      sessions: []
    };
  }

  function getTodayKey(ts = Date.now()) {
    const d = new Date(ts);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function normalizeStore(data) {
    const base = {
      theme: 'light',
      shuffleOptions: true,
      instantFeedbackExam: true,
      randomTimer: true,
      progress: {},
      bookmarks: [],
      tickets: {},
      randomHistory: [],
      stats: createEmptyStats()
    };

    const merged = Object.assign(base, data || {});
    merged.progress = merged.progress || {};
    merged.bookmarks = Array.isArray(merged.bookmarks) ? merged.bookmarks : [];
    merged.tickets = merged.tickets || {};
    merged.randomHistory = Array.isArray(merged.randomHistory) ? merged.randomHistory : [];
    merged.stats = Object.assign(createEmptyStats(), merged.stats || {});
    merged.stats.daily = merged.stats.daily || {};
    merged.stats.recentAnswers = Array.isArray(merged.stats.recentAnswers) ? merged.stats.recentAnswers : [];
    merged.stats.sessions = Array.isArray(merged.stats.sessions) ? merged.stats.sessions : [];

    let migratedTotal = 0;
    let migratedCorrect = 0;
    let migratedWrong = 0;

    Object.keys(merged.progress).forEach(k => {
      const p = merged.progress[k];
      if (!p) return;
      const att = Number(p.attempts) || 1;
      if (typeof p.correctCount !== 'number' || typeof p.wrongCount !== 'number') {
        p.correctCount = p.status === 'correct' ? att : 0;
        p.wrongCount = p.status === 'wrong' ? att : 0;
        p.streak = p.status === 'correct' ? 1 : 0;
        p.lastAnsweredAt = p.lastAnsweredAt || null;
      }
      migratedTotal += (p.correctCount + p.wrongCount);
      migratedCorrect += p.correctCount;
      migratedWrong += p.wrongCount;
    });

    if (merged.stats.totalAnswers === 0 && migratedTotal > 0) {
      merged.stats.totalAnswers = migratedTotal;
      merged.stats.totalCorrect = migratedCorrect;
      merged.stats.totalWrong = migratedWrong;
    }

    return merged;
  }

  // ==================== PERSISTENT STATE ====================
  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return normalizeStore(JSON.parse(raw));
    } catch (_) {}
    return normalizeStore(null);
  }

  let store = loadStore();
  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) {}
  }

  // ==================== APP RUNTIME STATE ====================
  let activeTab = 'training'; // 'training' | 'tickets' | 'random' | 'stats'
  let session = null;
  let timerHandle = null;
  let statsQFilter = 'problems'; // 'problems' | 'solved' | 'unseen' | 'mastered'
  let statsSessionFilter = 'all'; // 'all' | 'training' | 'ticket' | 'random'

  // ==================== HELPERS ====================
  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    if (s < 60) return `${s} сек`;
    const m = Math.floor(s / 60);
    if (m < 60) return `${m} мин`;
    const h = Math.floor(m / 60);
    const rm = m % 60;
    return rm > 0 ? `${h} ч ${rm} мин` : `${h} ч`;
  }

  function getModeLabel(mode) {
    if (mode === 'ticket') return 'Билет';
    if (mode === 'random') return 'Случайные 20';
    return 'Тренировка';
  }

  function getTopicIconSvg(name) {
    const icons = {
      atom: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)"/></svg>',
      zap: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
      diode: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="2" y1="12" x2="22" y2="12"/><polygon points="8 7 8 17 16 12" fill="currentColor" fill-opacity="0.15"/><line x1="16" y1="7" x2="16" y2="17"/></svg>',
      cpu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
      circuit: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.5 12H12l4.8-5M12 12l4.8 5"/></svg>',
      layers: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/></svg>'
    };
    return icons[name] || icons.cpu;
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', store.theme);
    const icon = document.getElementById('themeIcon');
    if (icon) {
      icon.innerHTML = store.theme === 'dark'
        ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
  }

  function clearTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function isCorrectSelection(item, selected) {
    if (item.q.multi) {
      const sel = (selected || []).slice().sort((a, b) => a - b);
      const corr = item.correctMapped.slice().sort((a, b) => a - b);
      return sel.length === corr.length && sel.every((v, i) => v === corr[i]);
    }
    return selected === item.correctMapped;
  }

  function buildSessionItem(q, shouldShuffle) {
    const indices = q.options.map((_, i) => i);
    const order = shouldShuffle ? shuffleArray(indices) : indices;
    const options = order.map(i => q.options[i]);
    let correctMapped;
    if (q.multi) {
      correctMapped = q.correct.map(origIdx => order.indexOf(origIdx)).sort((a, b) => a - b);
    } else {
      correctMapped = order.indexOf(q.correct);
    }
    return {
      q,
      options,
      correctMapped,
      selected: q.multi ? [] : null,
      submitted: false,
      isCorrect: null
    };
  }

  function recordPartialSessionTime() {
    if (!session || session.finished || session.timeRecorded) return;
    const submittedCount = session.items.filter(it => it.submitted).length;
    if (submittedCount > 0) {
      const sec = Math.min(3600, Math.max(1, Math.round((Date.now() - session.startedAt) / 1000)));
      const dayKey = getTodayKey();
      if (!store.stats.daily[dayKey]) {
        store.stats.daily[dayKey] = { total: 0, correct: 0, wrong: 0, timeSec: 0 };
      }
      store.stats.totalTimeSec += sec;
      store.stats.daily[dayKey].timeSec += sec;
      session.timeRecorded = true;
      saveStore();
    }
  }

  function startSession({ mode, title, subtitle, questions, ticketId = null, timed = false, instantFeedback = true }) {
    recordPartialSessionTime();
    clearTimer();
    const shouldShuffle = store.shuffleOptions;
    session = {
      mode,
      title,
      subtitle,
      ticketId,
      timed,
      instantFeedback,
      items: questions.map(q => buildSessionItem(q, shouldShuffle)),
      index: 0,
      finished: false,
      timeRecorded: false,
      reviewFilter: 'mistakes',
      startedAt: Date.now(),
      remainingSec: timed ? EXAM_SECONDS : 0,
      elapsedSec: 0
    };

    if (timed) {
      timerHandle = setInterval(() => {
        if (!session || session.finished) {
          clearTimer();
          return;
        }
        session.remainingSec -= 1;
        session.elapsedSec += 1;
        const timerEl = document.getElementById('quizTimerValue');
        const pillEl = document.getElementById('quizTimerPill');
        if (timerEl) timerEl.textContent = formatTime(session.remainingSec);
        if (pillEl) {
          pillEl.classList.toggle('warn', session.remainingSec <= 180 && session.remainingSec > 60);
          pillEl.classList.toggle('danger', session.remainingSec <= 60);
        }
        if (session.remainingSec <= 0) {
          finishSession(true);
        }
      }, 1000);
    }

    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function finishSession(byTimeout = false) {
    if (!session || session.finished) return;
    clearTimer();
    session.finished = true;
    session.byTimeout = byTimeout;
    session.elapsedSec = Math.max(1, Math.round((Date.now() - session.startedAt) / 1000));

    let correctCount = 0;
    let answeredCount = 0;
    session.items.forEach(item => {
      const hasChoice = item.q.multi ? item.selected.length > 0 : item.selected !== null;
      if (hasChoice || item.submitted) answeredCount += 1;
      if (!item.submitted) {
        item.submitted = true;
        item.isCorrect = hasChoice ? isCorrectSelection(item, item.selected) : false;
        if (hasChoice) {
          recordProgress(item.q.id, item.isCorrect, session.mode);
        }
      }
      if (item.isCorrect) correctCount += 1;
    });

    const total = session.items.length;
    const passed = total === 20 ? correctCount >= PASS_MIN_SCORE : correctCount / total >= 0.6;
    const dayKey = getTodayKey();

    if (!session.timeRecorded) {
      const cappedSec = Math.min(7200, session.elapsedSec);
      if (!store.stats.daily[dayKey]) {
        store.stats.daily[dayKey] = { total: 0, correct: 0, wrong: 0, timeSec: 0 };
      }
      store.stats.totalTimeSec += cappedSec;
      store.stats.daily[dayKey].timeSec += cappedSec;
      session.timeRecorded = true;
    }

    store.stats.sessions.unshift({
      mode: session.mode,
      title: session.title,
      score: correctCount,
      total,
      answered: answeredCount,
      pct: total > 0 ? Math.round((correctCount / total) * 100) : 0,
      passed,
      timeSec: session.elapsedSec,
      ts: Date.now(),
      date: new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
    });
    store.stats.sessions = store.stats.sessions.slice(0, 100);

    if (session.mode === 'ticket' && session.ticketId) {
      const prev = store.tickets[session.ticketId];
      store.tickets[session.ticketId] = {
        bestScore: prev ? Math.max(prev.bestScore, correctCount) : correctCount,
        lastScore: correctCount,
        passed: (prev && prev.passed) || passed,
        lastPassed: passed,
        timeSec: session.elapsedSec,
        date: new Date().toLocaleDateString('ru-RU')
      };
    } else if (session.mode === 'random') {
      store.randomHistory.unshift({
        score: correctCount,
        total,
        passed,
        timeSec: session.elapsedSec,
        date: new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
      });
      store.randomHistory = store.randomHistory.slice(0, 8);
    }

    saveStore();

    if (correctCount === total) {
      session.reviewFilter = 'all';
    }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function recordProgress(qId, ok, mode = 'training') {
    const now = Date.now();
    const prev = store.progress[qId] || {
      attempts: 0,
      correctCount: 0,
      wrongCount: 0,
      streak: 0,
      lastAnsweredAt: null
    };

    store.progress[qId] = {
      status: ok ? 'correct' : 'wrong',
      attempts: (prev.attempts || 0) + 1,
      correctCount: (prev.correctCount || 0) + (ok ? 1 : 0),
      wrongCount: (prev.wrongCount || 0) + (ok ? 0 : 1),
      streak: ok ? (prev.streak || 0) + 1 : 0,
      lastAnsweredAt: now
    };

    const st = store.stats;
    st.totalAnswers += 1;
    if (ok) {
      st.totalCorrect += 1;
      st.currentStreak += 1;
      if (st.currentStreak > st.bestStreak) st.bestStreak = st.currentStreak;
    } else {
      st.totalWrong += 1;
      st.currentStreak = 0;
    }

    const dayKey = getTodayKey(now);
    if (!st.daily[dayKey]) {
      st.daily[dayKey] = { total: 0, correct: 0, wrong: 0, timeSec: 0 };
    }
    st.daily[dayKey].total += 1;
    if (ok) st.daily[dayKey].correct += 1;
    else st.daily[dayKey].wrong += 1;

    st.recentAnswers.push({ qId, ok, mode, ts: now });
    if (st.recentAnswers.length > 100) {
      st.recentAnswers = st.recentAnswers.slice(-100);
    }

    saveStore();
  }

  function resetAllStats() {
    store.progress = {};
    store.tickets = {};
    store.randomHistory = [];
    store.stats = createEmptyStats();
    saveStore();
    render();
  }

  function toggleBookmark(qId) {
    const idx = store.bookmarks.indexOf(qId);
    if (idx >= 0) store.bookmarks.splice(idx, 1);
    else store.bookmarks.push(qId);
    saveStore();
    render();
  }

  function importJsonString(rawText) {
    const trimmed = String(rawText || '').trim();
    if (!trimmed) throw new Error('Пустой текст');
    const parsed = JSON.parse(trimmed);
    if (!parsed || typeof parsed !== 'object') throw new Error('Некорректный JSON');
    store = normalizeStore(parsed);
    saveStore();
    applyTheme();
    closeBackupModal();
    render();
    alert('Статистика успешно восстановлена!');
  }

  // ==================== BACKUP / TRANSFER MODAL (E-READER FRIENDLY) ====================
  function ensureBackupModal() {
    let modal = document.getElementById('backupModal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'backupModal';
    modal.className = 'modal-backdrop hidden';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="modal-card search-modal">
        <div class="modal-header">
          <h2>Экспорт и импорт статистики</h2>
          <button class="icon-btn" id="backupCloseBtn" type="button" aria-label="Закрыть">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div style="padding:16px 18px 20px;display:flex;flex-direction:column;gap:18px;">
          <div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
              <strong style="font-size:14.5px;">1. Сохранить / перенести статистику</strong>
              <span id="backupSizeLabel" style="font-family:var(--font-mono);font-size:12px;color:var(--text-soft);"></span>
            </div>
            <div class="action-group" style="margin-bottom:10px;">
              <button class="btn btn-sm btn-primary" id="backupDownloadBtn" type="button">Скачать .json</button>
              <a class="btn btn-sm" id="backupDataLink" style="text-decoration:none;">Скачать (старый браузер)</a>
              <button class="btn btn-sm" id="backupCopyBtn" type="button">Скопировать всё</button>
              <button class="btn btn-sm" id="backupSelectBtn" type="button">Выделить всё</button>
            </div>
            <textarea id="backupExportArea" readonly rows="5" style="width:100%;padding:10px;border-radius:10px;border:1.5px solid var(--border-strong);background:var(--bg);color:var(--text);font-family:var(--font-mono);font-size:11.5px;line-height:1.35;resize:vertical;word-break:break-all;"></textarea>
            <div id="backupCopyStatus" style="margin-top:6px;font-size:12.5px;color:var(--text-soft);"></div>
          </div>

          <div style="border-top:1px solid var(--border);padding-top:16px;">
            <strong style="font-size:14.5px;display:block;margin-bottom:8px;">2. Восстановить статистику</strong>
            <div class="action-group" style="margin-bottom:10px;">
              <button class="btn btn-sm" id="backupFileBtn" type="button">Загрузить файл (.json / .txt)</button>
              <input type="file" id="backupFileInput" accept=".json,.txt,application/json,text/plain" class="hidden" />
              <button class="btn btn-sm btn-primary" id="backupApplyTextBtn" type="button">Восстановить из текста ниже</button>
            </div>
            <textarea id="backupImportArea" rows="4" placeholder="Вставьте сюда скопированный JSON целиком и нажмите «Восстановить из текста ниже»..." style="width:100%;padding:10px;border-radius:10px;border:1.5px solid var(--border-strong);background:var(--bg);color:var(--text);font-family:var(--font-mono);font-size:11.5px;line-height:1.35;resize:vertical;"></textarea>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener('click', e => {
      if (e.target.id === 'backupModal') closeBackupModal();
    });
    document.getElementById('backupCloseBtn').addEventListener('click', closeBackupModal);

    // Download via Blob / Mobile Share
    document.getElementById('backupDownloadBtn').addEventListener('click', async () => {
      const json = JSON.stringify(store);
      const fileName = `ep-stats-${getTodayKey()}.json`;
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

      if (isMobile && navigator.canShare) {
        try {
          const txtFile = new File([json], `ep-stats-${getTodayKey()}.txt`, { type: 'text/plain' });
          if (navigator.canShare({ files: [txtFile] })) {
            await navigator.share({ files: [txtFile], title: 'Статистика ЭП Зачёт' });
            return;
          }
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }

      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        a.remove();
        URL.revokeObjectURL(url);
      }, 60000);
    });

    // Copy from visible textarea (works on old e-reader browsers too)
    document.getElementById('backupCopyBtn').addEventListener('click', async () => {
      const area = document.getElementById('backupExportArea');
      const status = document.getElementById('backupCopyStatus');
      const json = area.value;
      let copied = false;

      try {
        area.focus();
        area.select();
        if (area.setSelectionRange) area.setSelectionRange(0, json.length);
        copied = document.execCommand('copy');
      } catch (_) {}

      if (!copied && navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(json);
          copied = true;
        } catch (_) {}
      }

      if (copied) {
        status.style.color = 'var(--success)';
        status.textContent = `✓ Скопировано целиком (${json.length} симв.).`;
      } else {
        status.style.color = 'var(--warning)';
        status.textContent = 'Текст выделен целиком — нажмите системную кнопку «Копировать» (или скачайте файл кнопкой «Скачать (старый браузер)»).';
      }
    });

    // Select all manually
    document.getElementById('backupSelectBtn').addEventListener('click', () => {
      const area = document.getElementById('backupExportArea');
      const status = document.getElementById('backupCopyStatus');
      area.focus();
      area.select();
      if (area.setSelectionRange) area.setSelectionRange(0, area.value.length);
      status.style.color = 'var(--primary)';
      status.textContent = `Выделены все ${area.value.length} симв. — теперь нажмите «Копировать» в меню браузера.`;
    });

    // Import from file
    const fileInput = document.getElementById('backupFileInput');
    document.getElementById('backupFileBtn').addEventListener('click', () => {
      fileInput.click();
    });
    fileInput.addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          importJsonString(reader.result);
        } catch (_) {
          alert('Не удалось прочитать файл. Убедитесь, что выбран файл экспорта статистики.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    // Import from textarea
    document.getElementById('backupApplyTextBtn').addEventListener('click', () => {
      const raw = (document.getElementById('backupImportArea').value || '').trim();
      if (!raw) {
        alert('Сначала вставьте текст JSON в поле ниже.');
        return;
      }
      try {
        importJsonString(raw);
      } catch (_) {
        const looksCut = !raw.endsWith('}');
        alert(
          looksCut
            ? `Текст скопировался не до конца (вставлено ${raw.length} симв., нет закрывающей скобки "}"). Попробуйте перенести через файл кнопкой «Скачать (старый браузер)».`
            : 'Некорректный формат JSON. Проверьте, что вставлен полный текст без лишних символов.'
        );
      }
    });

    return modal;
  }

  function openBackupModal() {
    const modal = ensureBackupModal();
    const compactJson = JSON.stringify(store);
    const fileName = `ep-stats-${getTodayKey()}.json`;

    const exportArea = document.getElementById('backupExportArea');
    exportArea.value = compactJson;

    const sizeLabel = document.getElementById('backupSizeLabel');
    sizeLabel.textContent = `Размер: ${compactJson.length} симв.`;

    const dataLink = document.getElementById('backupDataLink');
    dataLink.href = 'data:application/octet-stream;charset=utf-8,' + encodeURIComponent(compactJson);
    dataLink.setAttribute('download', fileName);

    document.getElementById('backupCopyStatus').textContent = '';
    document.getElementById('backupImportArea').value = '';
    modal.classList.remove('hidden');
  }

  function closeBackupModal() {
    const modal = document.getElementById('backupModal');
    if (modal) modal.classList.add('hidden');
  }

  // ==================== RENDERING ====================
  function updateNavTabs() {
    document.querySelectorAll('.mode-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === activeTab);
    });
  }

  function render() {
    updateNavTabs();
    const main = document.getElementById('main');
    if (session) {
      main.innerHTML = session.finished ? renderResultView() : renderQuizView();
      bindQuizEvents();
      return;
    }

    if (activeTab === 'training') {
      main.innerHTML = renderTrainingHome();
      bindTrainingHomeEvents();
    } else if (activeTab === 'tickets') {
      main.innerHTML = renderTicketsHome();
      bindTicketsHomeEvents();
    } else if (activeTab === 'random') {
      main.innerHTML = renderRandomHome();
      bindRandomHomeEvents();
    } else {
      main.innerHTML = renderStatsHome();
      bindStatsHomeEvents();
    }
  }

  // -------------------- MODE 1: TRAINING HOME --------------------
  function renderTrainingHome() {
    const total = window.EP_QUESTIONS.length;
    const entries = Object.values(store.progress);
    const solvedCorrect = entries.filter(e => e.status === 'correct').length;
    const mistakesIds = Object.keys(store.progress).map(Number).filter(id => store.progress[id].status === 'wrong');
    const solvedTotal = entries.length;
    const allAns = store.stats.totalAnswers;
    const accuracy = allAns > 0 ? Math.round((store.stats.totalCorrect / allAns) * 100) : 0;

    const topicCards = window.EP_TOPICS.map(topic => {
      const qs = window.EP_QUESTIONS.filter(q => q.topic === topic.id);
      const okCount = qs.filter(q => store.progress[q.id] && store.progress[q.id].status === 'correct').length;
      const errCount = qs.filter(q => store.progress[q.id] && store.progress[q.id].status === 'wrong').length;
      const okPct = (okCount / qs.length) * 100;
      const errPct = (errCount / qs.length) * 100;
      const done = okCount + errCount;

      return `
        <button class="topic-card" data-topic="${topic.id}" type="button">
          <div class="topic-top">
            <span class="topic-icon" aria-hidden="true">${getTopicIconSvg(topic.icon)}</span>
            <span class="topic-badge">${qs.length} вопр.</span>
          </div>
          <h3>${esc(topic.title)}</h3>
          <p class="topic-desc">${esc(topic.description)}</p>
          <div class="progress-track" aria-label="Прогресс темы">
            <div class="progress-fill-ok" style="width:${okPct}%"></div>
            <div class="progress-fill-bad" style="width:${errPct}%"></div>
          </div>
          <div class="topic-foot">
            <span>Верно: ${okCount} из ${qs.length}${errCount ? ` • Ошибок: ${errCount}` : ''}</span>
            <span class="topic-cta">${done > 0 && done < qs.length ? 'Продолжить →' : 'Тренировать →'}</span>
          </div>
        </button>
      `;
    }).join('');

    return `
      <div class="section-head">
        <div>
          <h1 class="section-title">Тренировка по темам</h1>
          <p class="section-subtitle">Все ${total} проверенных вопросов из PDF и фото СЭО, разбитые на 6 разделов с мгновенными пояснениями.</p>
        </div>
      </div>

      <div class="stats-strip">
        <div class="stat-card">
          <span class="stat-label">Изучено верно</span>
          <span class="stat-value ok">${solvedCorrect} / ${total}</span>
          <span class="stat-hint">${Math.round((solvedCorrect / total) * 100)}% всей базы</span>
        </div>
        <button class="stat-card clickable" id="openStatsQuickBtn" type="button">
          <span class="stat-label">Точность ответов</span>
          <span class="stat-value">${allAns ? accuracy + '%' : '—'}</span>
          <span class="stat-hint">${allAns ? `Всего ответов: ${allAns} →` : 'Открыть статистику →'}</span>
        </button>
        <button class="stat-card clickable" id="practiceMistakesBtn" type="button" ${mistakesIds.length ? '' : 'disabled'}>
          <span class="stat-label">Мои ошибки</span>
          <span class="stat-value ${mistakesIds.length ? 'bad' : ''}">${mistakesIds.length}</span>
          <span class="stat-hint">${mistakesIds.length ? 'Нажмите для разбора →' : 'Ошибок пока нет'}</span>
        </button>
        <button class="stat-card clickable" id="practiceBookmarksBtn" type="button" ${store.bookmarks.length ? '' : 'disabled'}>
          <span class="stat-label">Избранное</span>
          <span class="stat-value ${store.bookmarks.length ? 'warn' : ''}">${store.bookmarks.length}</span>
          <span class="stat-hint">${store.bookmarks.length ? 'Повторить отмеченные →' : 'Отмечайте сложные (F)'}</span>
        </button>
      </div>

      <div class="action-bar">
        <div class="action-group">
          <button class="btn btn-primary" id="startAllTrainingBtn" type="button">
            Пройти все ${total} вопросов подряд
          </button>
          <button class="btn" id="startVisualOnlyBtn" type="button">
            Только вопросы со схемами (22)
          </button>
          <button class="btn" id="openNotesFromHomeBtn" type="button">
            Конспект-шпаргалка
          </button>
        </div>
        <div class="action-group">
          <label class="chip-toggle">
            <input type="checkbox" id="shuffleOptToggle" ${store.shuffleOptions ? 'checked' : ''} />
            <span>Перемешивать ответы</span>
          </label>
          ${(solvedTotal > 0 || allAns > 0) ? '<button class="btn btn-sm btn-danger-ghost" id="resetProgressBtn" type="button">Сбросить прогресс</button>' : ''}
        </div>
      </div>

      <div class="topics-grid">${topicCards}</div>
    `;
  }

  function bindTrainingHomeEvents() {
    document.querySelectorAll('.topic-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const topic = TOPIC_MAP[btn.dataset.topic];
        const qs = window.EP_QUESTIONS.filter(q => q.topic === topic.id);
        startSession({
          mode: 'training',
          title: topic.title,
          subtitle: `Тренировка по теме • ${qs.length} вопросов`,
          questions: qs,
          timed: false,
          instantFeedback: true
        });
      });
    });

    const openStatsBtn = document.getElementById('openStatsQuickBtn');
    if (openStatsBtn) {
      openStatsBtn.addEventListener('click', () => {
        activeTab = 'stats';
        render();
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
    }

    const startAllBtn = document.getElementById('startAllTrainingBtn');
    if (startAllBtn) {
      startAllBtn.addEventListener('click', () => {
        startSession({
          mode: 'training',
          title: 'Все вопросы (Марафон)',
          subtitle: `Полная база • ${window.EP_QUESTIONS.length} вопросов`,
          questions: window.EP_QUESTIONS.slice(),
          timed: false,
          instantFeedback: true
        });
      });
    }

    const visualBtn = document.getElementById('startVisualOnlyBtn');
    if (visualBtn) {
      visualBtn.addEventListener('click', () => {
        const qs = window.EP_QUESTIONS.filter(q => q.diagram || q.optionsAreDiagrams);
        startSession({
          mode: 'training',
          title: 'Вопросы со схемами, УГО и графиками',
          subtitle: `Визуальная тренировка • ${qs.length} вопросов`,
          questions: qs,
          timed: false,
          instantFeedback: true
        });
      });
    }

    const notesHomeBtn = document.getElementById('openNotesFromHomeBtn');
    if (notesHomeBtn) {
      notesHomeBtn.addEventListener('click', () => openNotesModal(null));
    }

    const mistakesBtn = document.getElementById('practiceMistakesBtn');
    if (mistakesBtn) {
      mistakesBtn.addEventListener('click', () => {
        const ids = Object.keys(store.progress).map(Number).filter(id => store.progress[id].status === 'wrong');
        if (!ids.length) return;
        startSession({
          mode: 'training',
          title: 'Работа над ошибками',
          subtitle: `Повторение • ${ids.length} вопр.`,
          questions: ids.map(id => QUESTION_MAP[id]).filter(Boolean),
          timed: false,
          instantFeedback: true
        });
      });
    }

    const bookmarksBtn = document.getElementById('practiceBookmarksBtn');
    if (bookmarksBtn) {
      bookmarksBtn.addEventListener('click', () => {
        if (!store.bookmarks.length) return;
        startSession({
          mode: 'training',
          title: 'Избранные вопросы',
          subtitle: `Закладки • ${store.bookmarks.length} вопр.`,
          questions: store.bookmarks.map(id => QUESTION_MAP[id]).filter(Boolean),
          timed: false,
          instantFeedback: true
        });
      });
    }

    const shuffleToggle = document.getElementById('shuffleOptToggle');
    if (shuffleToggle) {
      shuffleToggle.addEventListener('change', e => {
        store.shuffleOptions = e.target.checked;
        saveStore();
      });
    }

    const resetBtn = document.getElementById('resetProgressBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm('Сбросить всю статистику, прогресс тренировок и результаты билетов?')) {
          resetAllStats();
        }
      });
    }
  }

  // -------------------- MODE 2: PDD TICKETS HOME --------------------
  function renderTicketsHome() {
    const passedCount = window.EP_TICKETS.filter(t => store.tickets[t.id] && store.tickets[t.id].passed).length;

    const cards = window.EP_TICKETS.map(t => {
      const rec = store.tickets[t.id];
      const cls = rec ? (rec.passed ? 'passed' : 'failed') : '';
      const statusText = rec ? (rec.passed ? 'Сдан' : 'Не сдан') : 'Не решён';
      const statusCls = rec ? (rec.passed ? 'passed' : 'failed') : 'idle';
      const pct = rec ? (rec.bestScore / 20) * 100 : 0;

      return `
        <button class="ticket-card ${cls}" data-ticket="${t.id}" type="button">
          <div class="ticket-head">
            <span class="ticket-num">${esc(t.title)}</span>
            <span class="ticket-status ${statusCls}">${statusText}</span>
          </div>
          <div class="progress-track">
            <div class="${rec && !rec.passed ? 'progress-fill-bad' : 'progress-fill-ok'}" style="width:${pct}%"></div>
          </div>
          <div class="ticket-meta">
            <span>${rec ? `Лучший: ${rec.bestScore}/20` : '20 вопросов'}</span>
            <span>${rec ? formatTime(rec.timeSec) : '20:00'}</span>
          </div>
        </button>
      `;
    }).join('');

    return `
      <div class="section-head">
        <div>
          <h1 class="section-title">Зачёт по билетам (ПДД-формат)</h1>
          <p class="section-subtitle">${window.EP_TICKETS.length} заготовленных билетов по 20 вопросов — все 140 вопросов базы распределены по билетам с балансом по темам.</p>
        </div>
      </div>

      <div class="tickets-banner">
        <div class="tickets-rules">
          <span class="rule-pill">Сдано: ${passedCount} из ${window.EP_TICKETS.length}</span>
          <span class="rule-pill">20 вопросов</span>
          <span class="rule-pill">20 минут</span>
          <span class="rule-pill">Зачёт: от ${PASS_MIN_SCORE}/20 (≤ ${MAX_EXAM_MISTAKES} ошибок)</span>
        </div>
        <label class="chip-toggle">
          <input type="checkbox" id="instantExamToggle" ${store.instantFeedbackExam ? 'checked' : ''} />
          <span>Показывать правильный ответ сразу (как в ПДД)</span>
        </label>
      </div>

      <div class="tickets-grid">${cards}</div>
    `;
  }

  function bindTicketsHomeEvents() {
    const instantToggle = document.getElementById('instantExamToggle');
    if (instantToggle) {
      instantToggle.addEventListener('change', e => {
        store.instantFeedbackExam = e.target.checked;
        saveStore();
      });
    }

    document.querySelectorAll('.ticket-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const ticketId = Number(btn.dataset.ticket);
        const ticket = window.EP_TICKETS.find(t => t.id === ticketId);
        if (!ticket) return;
        const qs = ticket.questionIds.map(id => QUESTION_MAP[id]).filter(Boolean);
        startSession({
          mode: 'ticket',
          ticketId,
          title: ticket.title,
          subtitle: 'Зачёт по билету • 20 вопросов',
          questions: qs,
          timed: true,
          instantFeedback: store.instantFeedbackExam
        });
      });
    });
  }

  // -------------------- MODE 3: RANDOM 20 HOME --------------------
  function renderRandomHome() {
    const historyHtml = store.randomHistory.length
      ? `
        <div class="history-list">
          <h3 class="history-title">Последние попытки</h3>
          ${store.randomHistory.map(h => `
            <div class="history-item">
              <span><strong>${h.score} / ${h.total}</strong> (${Math.round((h.score / h.total) * 100)}%)</span>
              <span class="ticket-status ${h.passed ? 'passed' : 'failed'}">${h.passed ? 'Сдан' : 'Не сдан'}</span>
              <span style="color:var(--text-soft);font-family:var(--font-mono);font-size:12.5px;">${formatTime(h.timeSec)} • ${esc(h.date)}</span>
            </div>
          `).join('')}
        </div>
      `
      : '';

    return `
      <div class="random-hero">
        <div>
          <h1>20 случайных вопросов</h1>
          <p style="margin-top:8px;">
            Генерация свежего зачётного варианта: 20 случайных вопросов вперемешку из всего пула (${window.EP_QUESTIONS.length} вопросов) со случайным порядком вариантов ответа.
          </p>
        </div>

        <div class="settings-row">
          <label class="chip-toggle">
            <input type="checkbox" id="randomTimerToggle" ${store.randomTimer ? 'checked' : ''} />
            <span>Таймер 20 минут</span>
          </label>
          <label class="chip-toggle">
            <input type="checkbox" id="randomInstantToggle" ${store.instantFeedbackExam ? 'checked' : ''} />
            <span>Показывать ответ сразу</span>
          </label>
        </div>

        <div>
          <button class="btn btn-primary" id="startRandomBtn" type="button" style="padding:12px 24px;font-size:15px;">
            Начать случайный тест (20 вопросов)
          </button>
        </div>
      </div>

      ${historyHtml}
    `;
  }

  function bindRandomHomeEvents() {
    const timerToggle = document.getElementById('randomTimerToggle');
    if (timerToggle) {
      timerToggle.addEventListener('change', e => {
        store.randomTimer = e.target.checked;
        saveStore();
      });
    }
    const instantToggle = document.getElementById('randomInstantToggle');
    if (instantToggle) {
      instantToggle.addEventListener('change', e => {
        store.instantFeedbackExam = e.target.checked;
        saveStore();
      });
    }
    const startBtn = document.getElementById('startRandomBtn');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        const qs = shuffleArray(window.EP_QUESTIONS).slice(0, 20);
        startSession({
          mode: 'random',
          title: 'Случайный зачёт (20 вопросов)',
          subtitle: 'Вперемешку из всей базы',
          questions: qs,
          timed: store.randomTimer,
          instantFeedback: store.instantFeedbackExam
        });
      });
    }
  }

  // -------------------- MODE 4: STATISTICS DASHBOARD --------------------
  function getFilteredStatsQuestions(filterName) {
    const allQs = window.EP_QUESTIONS;
    if (filterName === 'problems') {
      return allQs
        .filter(q => {
          const p = store.progress[q.id];
          return p && (p.wrongCount > 0 || p.status === 'wrong');
        })
        .sort((a, b) => {
          const pa = store.progress[a.id];
          const pb = store.progress[b.id];
          const curA = pa.status === 'wrong' ? 1 : 0;
          const curB = pb.status === 'wrong' ? 1 : 0;
          if (curB !== curA) return curB - curA;
          if (pb.wrongCount !== pa.wrongCount) return pb.wrongCount - pa.wrongCount;
          const accA = pa.attempts ? pa.correctCount / pa.attempts : 0;
          const accB = pb.attempts ? pb.correctCount / pb.attempts : 0;
          return accA - accB;
        });
    }
    if (filterName === 'solved') {
      return allQs
        .filter(q => store.progress[q.id] && store.progress[q.id].attempts > 0)
        .sort((a, b) => (store.progress[b.id].lastAnsweredAt || 0) - (store.progress[a.id].lastAnsweredAt || 0));
    }
    if (filterName === 'unseen') {
      return allQs.filter(q => !store.progress[q.id] || !store.progress[q.id].attempts);
    }
    if (filterName === 'mastered') {
      return allQs
        .filter(q => {
          const p = store.progress[q.id];
          return p && p.status === 'correct' && (p.streak >= 2 || (p.correctCount >= 1 && p.wrongCount === 0));
        })
        .sort((a, b) => (store.progress[b.id].correctCount || 0) - (store.progress[a.id].correctCount || 0));
    }
    return allQs;
  }

  function renderStatsHome() {
    const st = store.stats;
    const totalQuestions = window.EP_QUESTIONS.length;
    const uniqueSolved = Object.keys(store.progress).length;
    const currentCorrect = Object.values(store.progress).filter(p => p.status === 'correct').length;
    const masteredCount = getFilteredStatsQuestions('mastered').length;
    const problemsList = getFilteredStatsQuestions('problems');
    const unseenList = getFilteredStatsQuestions('unseen');
    const solvedList = getFilteredStatsQuestions('solved');

    const overallAcc = st.totalAnswers > 0 ? Math.round((st.totalCorrect / st.totalAnswers) * 100) : 0;
    const last20 = st.recentAnswers.slice(-20);
    const last20Acc = last20.length > 0
      ? Math.round((last20.filter(a => a.ok).length / last20.length) * 100)
      : null;

    const todayKey = getTodayKey();
    const todayRec = st.daily[todayKey] || { total: 0, correct: 0, wrong: 0, timeSec: 0 };
    const todayAcc = todayRec.total > 0 ? Math.round((todayRec.correct / todayRec.total) * 100) : 0;
    const passedTickets = window.EP_TICKETS.filter(t => store.tickets[t.id] && store.tickets[t.id].passed).length;

    const days = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setHours(12, 0, 0, 0);
      d.setDate(d.getDate() - i);
      const key = getTodayKey(d.getTime());
      const rec = st.daily[key] || { total: 0, correct: 0, wrong: 0, timeSec: 0 };
      days.push(Object.assign({
        key,
        label: `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`,
        isToday: i === 0
      }, rec));
    }
    const maxDayTotal = Math.max.apply(null, [1].concat(days.map(d => d.total)));
    const sum14Days = days.reduce((s, d) => s + d.total, 0);

    const activityBarsHtml = days.map(d => {
      const totalH = d.total > 0 ? Math.max(8, Math.round((d.total / maxDayTotal) * 100)) : 0;
      const okPct = d.total > 0 ? (d.correct / d.total) * 100 : 0;
      const badPct = d.total > 0 ? (d.wrong / d.total) * 100 : 0;
      const acc = d.total > 0 ? Math.round((d.correct / d.total) * 100) : 0;
      const tip = d.total > 0
        ? `${d.label}: ${d.total} отв. (✓${d.correct} / ✕${d.wrong}, точность ${acc}%)`
        : `${d.label}: ответов не было`;

      return `
        <div class="activity-col ${d.isToday ? 'today' : ''}" title="${esc(tip)}">
          <span class="activity-count">${d.total > 0 ? d.total : ''}</span>
          <div class="activity-bar-wrap">
            <div class="activity-bar-stack" style="height:${totalH}%">
              ${badPct > 0 ? `<div class="activity-seg-bad" style="height:${badPct}%"></div>` : ''}
              ${okPct > 0 ? `<div class="activity-seg-ok" style="height:${okPct}%"></div>` : ''}
            </div>
          </div>
          <span class="activity-day">${d.isToday ? 'Сег' : d.label.slice(0, 5)}</span>
        </div>
      `;
    }).join('');

    const topicRowsHtml = window.EP_TOPICS.map(topic => {
      const qs = window.EP_QUESTIONS.filter(q => q.topic === topic.id);
      let attempts = 0;
      let okAns = 0;
      let badAns = 0;
      let uniqueDone = 0;
      let curWrong = 0;

      qs.forEach(q => {
        const p = store.progress[q.id];
        if (p) {
          uniqueDone += 1;
          attempts += p.attempts || 0;
          okAns += p.correctCount || 0;
          badAns += p.wrongCount || 0;
          if (p.status === 'wrong') curWrong += 1;
        }
      });

      const acc = attempts > 0 ? Math.round((okAns / attempts) * 100) : 0;
      const okBar = attempts > 0 ? (okAns / attempts) * 100 : 0;
      const badBar = attempts > 0 ? (badAns / attempts) * 100 : 0;

      return `
        <div class="stats-topic-row">
          <div class="stats-topic-top">
            <div class="stats-topic-name">
              <span class="topic-icon" style="width:32px;height:32px;border-radius:9px;" aria-hidden="true">${getTopicIconSvg(topic.icon)}</span>
              <span>${esc(topic.title)}</span>
            </div>
            <div class="stats-topic-metrics">
              <span>Покрытие: <strong>${uniqueDone}/${qs.length}</strong></span>
              <span>Ответов: <strong>${attempts}</strong> (<span class="ok">✓${okAns}</span> / <span class="bad">✕${badAns}</span>)</span>
              <span>Точность: <strong class="${attempts ? (acc >= 80 ? 'ok' : acc < 60 ? 'bad' : '') : ''}">${attempts ? acc + '%' : '—'}</strong></span>
              <button class="btn btn-sm" data-train-topic="${topic.id}" type="button">Тренировать</button>
            </div>
          </div>
          <div class="progress-track">
            <div class="progress-fill-ok" style="width:${okBar}%"></div>
            <div class="progress-fill-bad" style="width:${badBar}%"></div>
          </div>
          ${curWrong > 0 ? `<div style="font-size:12px;color:var(--danger);font-weight:600;">Незакрытых ошибок в теме: ${curWrong}</div>` : ''}
        </div>
      `;
    }).join('');

    const filteredQs = getFilteredStatsQuestions(statsQFilter);
    const questionsListHtml = filteredQs.length
      ? filteredQs.map(q => {
          const p = store.progress[q.id];
          const topic = TOPIC_MAP[q.topic];
          const acc = p && p.attempts ? Math.round((p.correctCount / p.attempts) * 100) : null;
          const statusBadge = !p
            ? '<span class="stats-pill idle">Не решён</span>'
            : (p.status === 'correct'
              ? '<span class="stats-pill ok">Верно</span>'
              : '<span class="stats-pill bad">Ошибка</span>');

          return `
            <div class="stats-q-row">
              <div class="stats-q-main">
                <div class="stats-q-meta">
                  <span>#${q.id}</span>
                  <span>${esc(topic ? topic.shortTitle : '')}</span>
                  ${p && p.streak >= 2 ? `<span style="color:var(--success);font-weight:600;">Серия: ${p.streak}</span>` : ''}
                </div>
                <div class="stats-q-text">${esc(q.question)}</div>
              </div>
              <div class="stats-q-right">
                ${p ? `
                  <span title="Всего попыток">Поп: <strong>${p.attempts}</strong></span>
                  <span style="color:var(--success);font-weight:700;">✓${p.correctCount}</span>
                  <span style="color:var(--danger);font-weight:700;">✕${p.wrongCount}</span>
                  <span>${acc}%</span>
                ` : '<span style="color:var(--text-soft);">0 попыток</span>'}
                ${statusBadge}
              </div>
            </div>
          `;
        }).join('')
      : `<div class="empty-stats-note">В этой категории пока нет вопросов.</div>`;

    const filteredSessions = statsSessionFilter === 'all'
      ? st.sessions
      : st.sessions.filter(s => s.mode === statsSessionFilter);

    const sessionsHtml = filteredSessions.length
      ? filteredSessions.map(s => `
          <div class="session-log-row">
            <div class="session-log-left">
              <span class="session-mode-tag">${getModeLabel(s.mode)}</span>
              <strong>${esc(s.title)}</strong>
            </div>
            <div class="session-log-right">
              <span><strong>${s.score} / ${s.total}</strong> (${s.pct}%)</span>
              <span class="ticket-status ${s.passed ? 'passed' : 'failed'}">${s.mode === 'training' ? `${s.pct}%` : (s.passed ? 'Сдан' : 'Не сдан')}</span>
              <span style="color:var(--text-soft);">${formatTime(s.timeSec)} • ${esc(s.date)}</span>
            </div>
          </div>
        `).join('')
      : `<div class="empty-stats-note">Завершённых сессий пока нет. Завершите тренировку, билет или случайный тест — результат появится здесь.</div>`;

    return `
      <div class="section-head">
        <div>
          <h1 class="section-title">Статистика и прогресс</h1>
          <p class="section-subtitle">Полная аналитика ваших ответов: сколько решено, с какой точностью, где ошибки и динамика по дням.</p>
        </div>
        <div class="action-group">
          <button class="btn btn-sm btn-primary" id="openBackupModalBtn" type="button">Экспорт / Импорт</button>
          <button class="btn btn-sm btn-danger-ghost" id="resetAllStatsBtn" type="button">Сбросить всё</button>
        </div>
      </div>

      <div class="stats-kpi-grid">
        <div class="stat-card">
          <span class="stat-label">Всего ответов</span>
          <span class="stat-value">${st.totalAnswers}</span>
          <span class="stat-hint"><strong style="color:var(--success);">✓ ${st.totalCorrect}</strong> верно • <strong style="color:var(--danger);">✕ ${st.totalWrong}</strong> ошибок</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Общая точность</span>
          <span class="stat-value ${st.totalAnswers ? (overallAcc >= 80 ? 'ok' : overallAcc < 60 ? 'bad' : 'warn') : ''}">${st.totalAnswers ? overallAcc + '%' : '—'}</span>
          <span class="stat-hint">${last20Acc !== null ? `Последние ${last20.length} отв.: ${last20Acc}%` : 'Дайте первый ответ'}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Покрытие базы</span>
          <span class="stat-value ok">${uniqueSolved} / ${totalQuestions}</span>
          <span class="stat-hint">Верно сейчас: ${currentCorrect} • Выучено: ${masteredCount}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Серия верных (Streak)</span>
          <span class="stat-value ${st.currentStreak > 0 ? 'warn' : ''}">${st.currentStreak}</span>
          <span class="stat-hint">Лучший рекорд: ${st.bestStreak} подряд</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Сегодня отвечено</span>
          <span class="stat-value">${todayRec.total}</span>
          <span class="stat-hint">${todayRec.total ? `✓${todayRec.correct} / ✕${todayRec.wrong} • точность ${todayAcc}%` : 'Сегодня ещё не занимались'}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Время и зачёты</span>
          <span class="stat-value">${formatDuration(st.totalTimeSec)}</span>
          <span class="stat-hint">Сессий: ${st.sessions.length} • Билетов сдано: ${passedTickets}/${window.EP_TICKETS.length}</span>
        </div>
      </div>

      <section class="stats-panel">
        <div class="stats-panel-head">
          <div>
            <h2 class="stats-panel-title">Активность за последние 14 дней</h2>
            <p class="stats-panel-sub">За 2 недели дано ответов: ${sum14Days}. Наведите на столбец для подробностей.</p>
          </div>
          <div class="activity-legend">
            <span><span class="legend-dot ok"></span>Верно</span>
            <span><span class="legend-dot bad"></span>Ошибки</span>
          </div>
        </div>
        <div class="activity-chart">${activityBarsHtml}</div>
      </section>

      <section class="stats-panel">
        <div class="stats-panel-head">
          <div>
            <h2 class="stats-panel-title">Статистика по темам</h2>
            <p class="stats-panel-sub">Точность считается по всем вашим попыткам в рамках каждой темы.</p>
          </div>
        </div>
        <div class="stats-topics-list">${topicRowsHtml}</div>
      </section>

      <section class="stats-panel">
        <div class="stats-panel-head">
          <div>
            <h2 class="stats-panel-title">Детализация по вопросам</h2>
            <p class="stats-panel-sub">Смотрите, какие вопросы вызывают трудности, и сразу запускайте их тренировку.</p>
          </div>
          ${filteredQs.length ? `
            <button class="btn btn-sm btn-primary" id="trainFilteredQsBtn" type="button">
              Тренировать этот список (${filteredQs.length})
            </button>
          ` : ''}
        </div>
        <div class="stats-filter-bar">
          <div class="action-group">
            <button class="btn btn-sm ${statsQFilter === 'problems' ? 'btn-primary' : ''}" data-q-filter="problems" type="button">Проблемные (${problemsList.length})</button>
            <button class="btn btn-sm ${statsQFilter === 'solved' ? 'btn-primary' : ''}" data-q-filter="solved" type="button">Все решённые (${solvedList.length})</button>
            <button class="btn btn-sm ${statsQFilter === 'unseen' ? 'btn-primary' : ''}" data-q-filter="unseen" type="button">Не решались (${unseenList.length})</button>
            <button class="btn btn-sm ${statsQFilter === 'mastered' ? 'btn-primary' : ''}" data-q-filter="mastered" type="button">Выученные (${masteredCount})</button>
          </div>
        </div>
        <div class="stats-q-list">${questionsListHtml}</div>
      </section>

      <section class="stats-panel">
        <div class="stats-panel-head">
          <div>
            <h2 class="stats-panel-title">Журнал завершённых сессий</h2>
            <p class="stats-panel-sub">Последние ${st.sessions.length} завершённых тренировок, билетов и случайных зачётов.</p>
          </div>
          <div class="action-group">
            <button class="btn btn-sm ${statsSessionFilter === 'all' ? 'btn-primary' : ''}" data-s-filter="all" type="button">Все</button>
            <button class="btn btn-sm ${statsSessionFilter === 'training' ? 'btn-primary' : ''}" data-s-filter="training" type="button">Тренировка</button>
            <button class="btn btn-sm ${statsSessionFilter === 'ticket' ? 'btn-primary' : ''}" data-s-filter="ticket" type="button">Билеты</button>
            <button class="btn btn-sm ${statsSessionFilter === 'random' ? 'btn-primary' : ''}" data-s-filter="random" type="button">Случайные 20</button>
          </div>
        </div>
        <div class="session-log-list">${sessionsHtml}</div>
      </section>
    `;
  }

  function bindStatsHomeEvents() {
    document.querySelectorAll('[data-train-topic]').forEach(btn => {
      btn.addEventListener('click', () => {
        const topic = TOPIC_MAP[btn.dataset.trainTopic];
        if (!topic) return;
        const qs = window.EP_QUESTIONS.filter(q => q.topic === topic.id);
        startSession({
          mode: 'training',
          title: topic.title,
          subtitle: `Тренировка по теме • ${qs.length} вопросов`,
          questions: qs,
          timed: false,
          instantFeedback: true
        });
      });
    });

    document.querySelectorAll('[data-q-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        statsQFilter = btn.dataset.qFilter;
        render();
      });
    });

    document.querySelectorAll('[data-s-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        statsSessionFilter = btn.dataset.sFilter;
        render();
      });
    });

    const trainBtn = document.getElementById('trainFilteredQsBtn');
    if (trainBtn) {
      trainBtn.addEventListener('click', () => {
        const qs = getFilteredStatsQuestions(statsQFilter);
        if (!qs.length) return;
        const titles = {
          problems: 'Проблемные вопросы',
          solved: 'Повторение решённых вопросов',
          unseen: 'Новые (нерешённые) вопросы',
          mastered: 'Повторение выученных вопросов'
        };
        startSession({
          mode: 'training',
          title: titles[statsQFilter] || 'Выборочная тренировка',
          subtitle: `Из статистики • ${qs.length} вопр.`,
          questions: qs,
          timed: false,
          instantFeedback: true
        });
      });
    }

    const backupBtn = document.getElementById('openBackupModalBtn');
    if (backupBtn) {
      backupBtn.addEventListener('click', openBackupModal);
    }

    const resetBtn = document.getElementById('resetAllStatsBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm('Удалить всю статистику, историю ответов, сессии и результаты билетов? Это действие нельзя отменить.')) {
          resetAllStats();
        }
      });
    }
  }

  // -------------------- QUIZ VIEW --------------------
  function renderQuizView() {
    const item = session.items[session.index];
    const q = item.q;
    const topic = TOPIC_MAP[q.topic];
    const isBookmarked = store.bookmarks.includes(q.id);
    const showFeedback = session.instantFeedback && item.submitted;
    const qProg = store.progress[q.id];

    const wrongCount = session.items.filter(it => it.submitted && it.isCorrect === false).length;
    const answeredCount = session.items.filter(it => it.submitted || (it.q.multi ? it.selected.length > 0 : it.selected !== null)).length;

    const stripClass = session.items.length > 24 ? 'pdd-strip scrollable' : 'pdd-strip';
    const tilesHtml = session.items.map((it, idx) => {
      const cls = ['pdd-tile'];
      if (idx === session.index) cls.push('current');
      if (it.submitted && session.instantFeedback) {
        cls.push(it.isCorrect ? 'correct' : 'wrong');
      } else {
        const hasChoice = it.q.multi ? it.selected.length > 0 : it.selected !== null;
        if (hasChoice) cls.push('answered');
      }
      const bm = store.bookmarks.includes(it.q.id) ? '<span class="bm-dot" aria-hidden="true"></span>' : '';
      return `<button class="${cls.join(' ')}" data-jump="${idx}" type="button" aria-label="Вопрос ${idx + 1}">${idx + 1}${bm}</button>`;
    }).join('');

    const diagramHtml = q.diagram && window.EP_DIAGRAMS[q.diagram]
      ? `
        <div class="diagram-box zoomable" id="mainDiagramBox" title="Нажмите, чтобы увеличить">
          <span class="diagram-zoom-hint">Увеличить</span>
          ${window.EP_DIAGRAMS[q.diagram]}
        </div>
      `
      : '';

    let optionsHtml = '';
    if (q.optionsAreDiagrams) {
      const gridCls = q.wideOptions ? 'options-grid-wide' : 'options-grid-diagrams';
      optionsHtml = `
        <div class="${gridCls}">
          ${item.options.map((opt, idx) => {
            const cls = ['option-btn', 'diagram-opt'];
            const isSel = item.selected === idx;
            if (showFeedback) {
              if (idx === item.correctMapped) cls.push('correct');
              else if (isSel) cls.push('wrong');
            } else if (isSel) {
              cls.push('selected');
            }
            const svgMarkup = opt.diagram && window.EP_DIAGRAMS[opt.diagram]
              ? window.EP_DIAGRAMS[opt.diagram]
              : `<div style="padding:26px 10px;font-weight:600;text-align:center;">${esc(opt.label)}</div>`;
            return `
              <button class="${cls.join(' ')}" data-opt="${idx}" type="button" ${showFeedback ? 'disabled' : ''}>
                <div class="option-opt-header">
                  <span class="opt-key">${idx + 1}</span>
                  <span style="font-size:12.5px;color:var(--text-soft);font-weight:600;">${esc(opt.label)}</span>
                </div>
                ${svgMarkup}
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else {
      optionsHtml = `
        <div class="options-list">
          ${item.options.map((opt, idx) => {
            const cls = ['option-btn'];
            const isSel = q.multi ? item.selected.includes(idx) : item.selected === idx;
            if (showFeedback) {
              const isCorr = q.multi ? item.correctMapped.includes(idx) : idx === item.correctMapped;
              if (isCorr) cls.push('correct');
              else if (isSel) cls.push('wrong');
            } else if (isSel) {
              cls.push('selected');
            }
            return `
              <button class="${cls.join(' ')}" data-opt="${idx}" type="button" ${showFeedback ? 'disabled' : ''}>
                <span class="opt-key">${idx + 1}</span>
                <span class="opt-text">${esc(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    const multiSubmitHtml = q.multi && !showFeedback
      ? `
        <div class="multi-submit-row">
          <button class="btn btn-primary" id="multiSubmitBtn" type="button" ${item.selected.length ? '' : 'disabled'}>
            ${session.instantFeedback ? 'Проверить ответ' : 'Подтвердить выбор'}
          </button>
          <span style="font-size:13px;color:var(--text-soft);">Выбрано вариантов: ${item.selected.length}</span>
        </div>
      `
      : '';

    const explanationHtml = showFeedback
      ? `
        <div class="explanation-box ${item.isCorrect ? 'ok' : 'bad'}">
          <div class="explanation-head">
            <span class="explanation-verdict">
              ${item.isCorrect ? '✓ Верно' : '✕ Ошибка'}
            </span>
            ${q.pdfFix ? '<span class="pdf-fix-tag">Проверено: в PDF была ошибка</span>' : ''}
          </div>
          <p class="explanation-text">${esc(q.explanation)}</p>
        </div>
      `
      : '';

    const noteSec = session.mode === 'training' ? getNoteForQuestion(q.id) : null;
    const noteLinkHtml = noteSec
      ? `
        <button class="note-ref-link" id="openQuestionNoteBtn" data-note-id="${noteSec.id}" type="button">
          <span class="note-ref-left">
            <span class="note-ref-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            </span>
            <span class="note-ref-meta">
              <span class="note-ref-label">Раздел в конспекте • ${esc(noteSec.ref)}</span>
              <span class="note-ref-title">${esc(noteSec.title)}</span>
            </span>
          </span>
          <span class="note-ref-cta">Открыть →</span>
        </button>
      `
      : '';

    const historyChipHtml = qProg && qProg.attempts > 0
      ? `<span class="q-history-chip" title="Ваша история по этому вопросу">Попыток: ${qProg.attempts} • <span class="ok">✓${qProg.correctCount}</span> / <span class="bad">✕${qProg.wrongCount}</span></span>`
      : '';

    const isLast = session.index === session.items.length - 1;
    const allAnswered = answeredCount === session.items.length;

    return `
      <div class="quiz-topbar">
        <div class="quiz-title-wrap">
          <button class="btn btn-sm" id="exitQuizBtn" type="button">← Назад</button>
          <h2 class="quiz-heading">${esc(session.title)}</h2>
        </div>

        <div class="quiz-status-pills">
          ${session.timed ? `
            <span class="timer-pill ${session.remainingSec <= 60 ? 'danger' : session.remainingSec <= 180 ? 'warn' : ''}" id="quizTimerPill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span id="quizTimerValue">${formatTime(session.remainingSec)}</span>
            </span>
          ` : ''}
          ${session.instantFeedback ? `
            <span class="mistakes-pill ${wrongCount > 0 ? 'has-err' : ''}">
              Ошибок: ${wrongCount}${session.items.length === 20 ? ` / ${MAX_EXAM_MISTAKES}` : ''}
            </span>
          ` : `
            <span class="mistakes-pill">Отвечено: ${answeredCount} / ${session.items.length}</span>
          `}
          <button class="btn btn-sm ${allAnswered ? 'btn-primary' : ''}" id="finishQuizBtn" type="button">Завершить</button>
        </div>
      </div>

      <div class="pdd-strip-wrap">
        <div class="${stripClass}" id="pddStrip">${tilesHtml}</div>
      </div>

      <article class="question-card">
        <div class="q-meta">
          <div class="q-meta-left">
            <span class="q-num-badge">Вопрос ${session.index + 1} из ${session.items.length}</span>
            <span class="q-topic-chip">${esc(topic ? topic.shortTitle : '')}</span>
            ${q.multi ? '<span class="q-multi-chip">Несколько ответов</span>' : ''}
            ${historyChipHtml}
          </div>
          <button class="bm-btn ${isBookmarked ? 'active' : ''}" id="bookmarkBtn" type="button" title="Добавить в избранное (F)">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            <span>${isBookmarked ? 'В избранном' : 'В избранное'}</span>
          </button>
        </div>

        <h1 class="q-text">${esc(q.question)}</h1>
        ${diagramHtml}
        ${optionsHtml}
        ${multiSubmitHtml}
        ${explanationHtml}
        ${noteLinkHtml}

        <div class="quiz-footer">
          <button class="btn" id="prevQBtn" type="button" ${session.index === 0 ? 'disabled' : ''}>← Назад</button>
          <span class="kbd-hint">
            <span><kbd>1</kbd>–<kbd>${item.options.length}</kbd> ответ</span>
            <span><kbd>←</kbd><kbd>→</kbd> навигация</span>
            <span><kbd>F</kbd> избранное</span>
          </span>
          ${isLast
            ? `<button class="btn btn-primary" id="finishBottomBtn" type="button">Показать результаты</button>`
            : `<button class="btn btn-primary" id="nextQBtn" type="button">Следующий →</button>`
          }
        </div>
      </article>
    `;
  }

  function selectOption(optIdx) {
    if (!session || session.finished) return;
    const item = session.items[session.index];
    if (session.instantFeedback && item.submitted) return;

    if (item.q.multi) {
      const pos = item.selected.indexOf(optIdx);
      if (pos >= 0) item.selected.splice(pos, 1);
      else item.selected.push(optIdx);
      render();
      return;
    }

    item.selected = optIdx;
    if (session.instantFeedback) {
      item.submitted = true;
      item.isCorrect = isCorrectSelection(item, item.selected);
      recordProgress(item.q.id, item.isCorrect, session.mode);
      render();
    } else {
      render();
    }
  }

  function submitMulti() {
    if (!session || session.finished) return;
    const item = session.items[session.index];
    if (!item.q.multi || !item.selected.length) return;
    if (session.instantFeedback) {
      item.submitted = true;
      item.isCorrect = isCorrectSelection(item, item.selected);
      recordProgress(item.q.id, item.isCorrect, session.mode);
      render();
    } else if (session.index < session.items.length - 1) {
      session.index += 1;
      render();
    }
  }

  function bindQuizEvents() {
    if (session.finished) {
      const resBackBtn = document.getElementById('resBackBtn');
      if (resBackBtn) {
        resBackBtn.addEventListener('click', () => {
          session = null;
          render();
        });
      }
      const resStatsBtn = document.getElementById('resStatsBtn');
      if (resStatsBtn) {
        resStatsBtn.addEventListener('click', () => {
          session = null;
          activeTab = 'stats';
          render();
          window.scrollTo({ top: 0, behavior: 'instant' });
        });
      }
      const resRetryBtn = document.getElementById('resRetryBtn');
      if (resRetryBtn) {
        resRetryBtn.addEventListener('click', () => {
          if (session.mode === 'ticket') {
            const t = window.EP_TICKETS.find(x => x.id === session.ticketId);
            startSession({
              mode: 'ticket',
              ticketId: t.id,
              title: t.title,
              subtitle: 'Зачёт по билету • 20 вопросов',
              questions: t.questionIds.map(id => QUESTION_MAP[id]),
              timed: true,
              instantFeedback: store.instantFeedbackExam
            });
          } else if (session.mode === 'random') {
            startSession({
              mode: 'random',
              title: 'Случайный зачёт (20 вопросов)',
              subtitle: 'Вперемешку из всей базы',
              questions: shuffleArray(window.EP_QUESTIONS).slice(0, 20),
              timed: store.randomTimer,
              instantFeedback: store.instantFeedbackExam
            });
          } else {
            startSession({
              mode: 'training',
              title: session.title,
              subtitle: session.subtitle,
              questions: session.items.map(i => i.q),
              timed: false,
              instantFeedback: true
            });
          }
        });
      }
      const resNextBtn = document.getElementById('resNextTicketBtn');
      if (resNextBtn) {
        resNextBtn.addEventListener('click', () => {
          const nextId = (session.ticketId % window.EP_TICKETS.length) + 1;
          const t = window.EP_TICKETS.find(x => x.id === nextId);
          startSession({
            mode: 'ticket',
            ticketId: t.id,
            title: t.title,
            subtitle: 'Зачёт по билету • 20 вопросов',
            questions: t.questionIds.map(id => QUESTION_MAP[id]),
            timed: true,
            instantFeedback: store.instantFeedbackExam
          });
        });
      }
      const resMistakesBtn = document.getElementById('resPracticeMistakesBtn');
      if (resMistakesBtn) {
        resMistakesBtn.addEventListener('click', () => {
          const missed = session.items.filter(it => !it.isCorrect).map(it => it.q);
          if (!missed.length) return;
          startSession({
            mode: 'training',
            title: `Разбор ошибок (${missed.length})`,
            subtitle: 'Повторное прохождение ошибок',
            questions: missed,
            timed: false,
            instantFeedback: true
          });
        });
      }
      document.querySelectorAll('[data-rev-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          session.reviewFilter = btn.dataset.revFilter;
          render();
        });
      });
      document.querySelectorAll('[data-note-id]').forEach(btn => {
        btn.addEventListener('click', () => openNotesModal(btn.dataset.noteId));
      });
      return;
    }

    const exitBtn = document.getElementById('exitQuizBtn');
    if (exitBtn) {
      exitBtn.addEventListener('click', () => {
        recordPartialSessionTime();
        clearTimer();
        session = null;
        render();
      });
    }

    const finishBtn = document.getElementById('finishQuizBtn');
    if (finishBtn) finishBtn.addEventListener('click', () => finishSession(false));
    const finishBottomBtn = document.getElementById('finishBottomBtn');
    if (finishBottomBtn) finishBottomBtn.addEventListener('click', () => finishSession(false));

    const prevBtn = document.getElementById('prevQBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (session.index > 0) {
          session.index -= 1;
          render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }
    const nextBtn = document.getElementById('nextQBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (session.index < session.items.length - 1) {
          session.index += 1;
          render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }

    const bmBtn = document.getElementById('bookmarkBtn');
    if (bmBtn) {
      bmBtn.addEventListener('click', () => {
        toggleBookmark(session.items[session.index].q.id);
      });
    }

    document.querySelectorAll('[data-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        session.index = Number(btn.dataset.jump);
        render();
      });
    });

    document.querySelectorAll('[data-opt]').forEach(btn => {
      btn.addEventListener('click', () => selectOption(Number(btn.dataset.opt)));
    });

    const multiBtn = document.getElementById('multiSubmitBtn');
    if (multiBtn) multiBtn.addEventListener('click', submitMulti);

    const diagramBox = document.getElementById('mainDiagramBox');
    if (diagramBox) {
      diagramBox.addEventListener('click', () => {
        const q = session.items[session.index].q;
        openZoomModal(q.question, window.EP_DIAGRAMS[q.diagram]);
      });
    }

    const noteBtn = document.getElementById('openQuestionNoteBtn');
    if (noteBtn) {
      noteBtn.addEventListener('click', e => {
        const noteId = e.currentTarget.dataset.noteId;
        openNotesModal(noteId);
      });
    }

    const activeTile = document.querySelector('.pdd-tile.current');
    if (activeTile && session.items.length > 24 && activeTile.scrollIntoView) {
      try {
        activeTile.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      } catch (_) {}
    }
  }

  // -------------------- RESULT VIEW --------------------
  function renderOptionText(opt) {
    if (typeof opt === 'string') return opt;
    return opt.label || 'Схема';
  }

  function renderResultView() {
    const total = session.items.length;
    const correctCount = session.items.filter(it => it.isCorrect).length;
    const wrongCount = total - correctCount;
    const pct = Math.round((correctCount / total) * 100);
    const isExam = session.mode === 'ticket' || session.mode === 'random';
    const passed = isExam ? correctCount >= PASS_MIN_SCORE : pct >= 60;

    const verdictCls = isExam ? (passed ? 'passed' : 'failed') : 'done';
    const verdictLabel = isExam
      ? (passed ? '✓ Зачёт сдан' : (session.byTimeout ? '⏱ Время вышло — не сдано' : '✕ Зачёт не сдан'))
      : '✓ Тренировка завершена';

    const listItems = session.reviewFilter === 'mistakes'
      ? session.items.map((it, i) => ({ it, i })).filter(x => !x.it.isCorrect)
      : session.items.map((it, i) => ({ it, i }));

    const reviewHtml = listItems.length
      ? listItems.map(({ it, i }) => {
          const userAnsText = it.q.multi
            ? (it.selected.length ? it.selected.map(idx => renderOptionText(it.options[idx])).join(', ') : 'Нет ответа')
            : (it.selected !== null ? renderOptionText(it.options[it.selected]) : 'Нет ответа');
          const corrAnsText = it.q.multi
            ? it.correctMapped.map(idx => renderOptionText(it.options[idx])).join(', ')
            : renderOptionText(it.options[it.correctMapped]);
          const diag = it.q.diagram && window.EP_DIAGRAMS[it.q.diagram]
            ? `<div class="diagram-box" style="margin:10px 0;padding:10px;">${window.EP_DIAGRAMS[it.q.diagram]}</div>`
            : '';
          const rNote = getNoteForQuestion(it.q.id);
          const rNoteBtn = rNote
            ? `<button class="review-note-btn" data-note-id="${rNote.id}" type="button">Конспект: ${esc(rNote.title)} →</button>`
            : '';

          return `
            <div class="review-item ${it.isCorrect ? 'ok' : ''}">
              <p class="review-q">${i + 1}. ${esc(it.q.question)}</p>
              ${diag}
              ${!it.isCorrect ? `<div class="review-ans">Ваш ответ: <span class="bad">${esc(userAnsText)}</span></div>` : ''}
              <div class="review-ans">Правильный ответ: <span class="ok">${esc(corrAnsText)}</span></div>
              <p class="review-exp">${esc(it.q.explanation)}</p>
              ${rNoteBtn}
            </div>
          `;
        }).join('')
      : `<div class="review-item ok"><p class="review-q" style="margin:0;">Ни одной ошибки — отличный результат!</p></div>`;

    return `
      <section class="result-card">
        <div class="result-banner">
          <div>
            <span class="verdict-pill ${verdictCls}">${verdictLabel}</span>
            <h1 class="section-title">${esc(session.title)}</h1>
            <p class="section-subtitle">${isExam ? `Для зачёта нужно минимум ${PASS_MIN_SCORE} правильных ответов из 20.` : 'Статистика сохранена в общий прогресс.'}</p>
          </div>
          <div class="result-score-big" style="color:${passed ? 'var(--success)' : (isExam ? 'var(--danger)' : 'var(--primary)')};">
            ${correctCount}/${total}
          </div>
        </div>

        <div class="result-metrics">
          <div class="metric-box">
            <small>Точность</small>
            <strong>${pct}%</strong>
          </div>
          <div class="metric-box">
            <small>Ошибок</small>
            <strong style="color:${wrongCount ? 'var(--danger)' : 'var(--success)'}">${wrongCount}</strong>
          </div>
          <div class="metric-box">
            <small>Затрачено времени</small>
            <strong>${formatTime(session.elapsedSec)}</strong>
          </div>
        </div>

        <div class="action-group">
          <button class="btn btn-primary" id="resRetryBtn" type="button">
            ${session.mode === 'random' ? 'Новый набор 20 вопросов' : 'Пройти ещё раз'}
          </button>
          ${session.mode === 'ticket' ? '<button class="btn" id="resNextTicketBtn" type="button">Следующий билет →</button>' : ''}
          ${wrongCount > 0 ? `<button class="btn" id="resPracticeMistakesBtn" type="button">Потренировать ошибки (${wrongCount})</button>` : ''}
          <button class="btn" id="resStatsBtn" type="button">Моя статистика</button>
          <button class="btn" id="resBackBtn" type="button">К списку</button>
        </div>
      </section>

      <div class="action-bar">
        <div class="action-group">
          <button class="btn btn-sm ${session.reviewFilter === 'mistakes' ? 'btn-primary' : ''}" data-rev-filter="mistakes" type="button">
            Ошибки (${wrongCount})
          </button>
          <button class="btn btn-sm ${session.reviewFilter === 'all' ? 'btn-primary' : ''}" data-rev-filter="all" type="button">
            Все вопросы (${total})
          </button>
        </div>
      </div>

      <div class="review-list">${reviewHtml}</div>
    `;
  }

  // ==================== SEARCH MODAL ====================
  function renderSearchResults() {
    const query = (document.getElementById('searchInput').value || '').trim().toLowerCase();
    const onlyFixes = document.getElementById('searchOnlyFixes').checked;
    const container = document.getElementById('searchResults');

    const matches = window.EP_QUESTIONS.filter(q => {
      if (onlyFixes && !q.pdfFix) return false;
      if (!query) return true;
      const optTexts = q.options.map(o => typeof o === 'string' ? o : (o.label || '')).join(' ');
      const hay = `${q.question} ${optTexts} ${q.explanation}`.toLowerCase();
      return hay.includes(query);
    });

    if (!matches.length) {
      container.innerHTML = '<p style="color:var(--text-soft);text-align:center;padding:24px;">Ничего не найдено.</p>';
      return;
    }

    container.innerHTML = matches.slice(0, 60).map(q => {
      const corrText = q.multi
        ? q.correct.map(i => renderOptionText(q.options[i])).join(', ')
        : renderOptionText(q.options[q.correct]);
      const topic = TOPIC_MAP[q.topic];
      return `
        <div class="search-row">
          <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:4px;font-size:11.5px;color:var(--text-soft);">
            <span>#${q.id} • ${esc(topic ? topic.shortTitle : '')}</span>
            ${q.pdfFix ? '<span class="pdf-fix-tag">Исправлено из PDF</span>' : ''}
          </div>
          <div class="search-row-q">${esc(q.question)}</div>
          <div class="search-row-a">Ответ: ${esc(corrText)}</div>
          <div class="search-row-e">${esc(q.explanation)}</div>
        </div>
      `;
    }).join('');
  }

  function openSearchModal() {
    document.getElementById('searchModal').classList.remove('hidden');
    const inp = document.getElementById('searchInput');
    inp.focus();
    inp.select();
    renderSearchResults();
  }

  function closeSearchModal() {
    document.getElementById('searchModal').classList.add('hidden');
  }

  function openZoomModal(title, svgHtml) {
    document.getElementById('zoomTitle').textContent = title;
    document.getElementById('zoomBody').innerHTML = svgHtml;
    document.getElementById('zoomModal').classList.remove('hidden');
  }

  function closeZoomModal() {
    document.getElementById('zoomModal').classList.add('hidden');
  }

  // ==================== NOTES / CHEAT SHEET MODAL ====================
  let notesRendered = false;
  function ensureNotesRendered() {
    if (notesRendered || !window.EP_NOTES) return;
    const toc = document.getElementById('notesToc');
    const body = document.getElementById('notesBody');

    toc.innerHTML = window.EP_NOTES.map(n => `
      <button class="notes-toc-btn" data-toc-id="${n.id}" type="button">${esc(n.title)}</button>
    `).join('');

    body.innerHTML = window.EP_NOTES.map(n => `
      <section class="note-section" id="note-${n.id}" data-note-sec="${n.id}">
        <div class="note-sec-head">
          <div>
            <span class="note-sec-chapter">${esc(n.chapter)}</span>
            <h3 class="note-sec-title">${esc(n.title)}</h3>
          </div>
          <span class="note-sec-ref">${esc(n.ref)}</span>
        </div>
        <div class="note-sec-content">${n.html}</div>
      </section>
    `).join('');

    toc.querySelectorAll('.notes-toc-btn').forEach(btn => {
      btn.addEventListener('click', () => scrollToNoteSection(btn.dataset.tocId));
    });
    notesRendered = true;
  }

  function scrollToNoteSection(sectionId, instant = false) {
    document.querySelectorAll('.note-section.focused').forEach(el => el.classList.remove('focused'));
    document.querySelectorAll('.notes-toc-btn.active').forEach(el => el.classList.remove('active'));
    if (!sectionId) return;
    const sec = document.getElementById(`note-${sectionId}`);
    const tocBtn = document.querySelector(`.notes-toc-btn[data-toc-id="${sectionId}"]`);
    const toc = document.getElementById('notesToc');
    const body = document.getElementById('notesBody');
    const behavior = instant ? 'instant' : 'smooth';
    if (tocBtn && toc) {
      tocBtn.classList.add('active');
      const targetLeft = tocBtn.offsetLeft - (toc.clientWidth - tocBtn.offsetWidth) / 2;
      try { toc.scrollTo({ left: Math.max(0, targetLeft), behavior }); } catch (_) { toc.scrollLeft = Math.max(0, targetLeft); }
    }
    if (sec && body) {
      sec.classList.add('focused');
      const targetTop = sec.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop - 12;
      try { body.scrollTo({ top: Math.max(0, targetTop), behavior }); } catch (_) { body.scrollTop = Math.max(0, targetTop); }
    }
  }

  function openNotesModal(sectionId = null) {
    ensureNotesRendered();
    document.getElementById('notesModal').classList.remove('hidden');
    requestAnimationFrame(() => {
      if (sectionId) {
        scrollToNoteSection(sectionId, true);
      } else {
        document.querySelectorAll('.note-section.focused').forEach(el => el.classList.remove('focused'));
        document.querySelectorAll('.notes-toc-btn.active').forEach(el => el.classList.remove('active'));
        document.getElementById('notesBody').scrollTop = 0;
      }
    });
  }

  function closeNotesModal() {
    document.getElementById('notesModal').classList.add('hidden');
  }

  // ==================== GLOBAL EVENTS ====================
  document.querySelectorAll('.mode-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      recordPartialSessionTime();
      clearTimer();
      session = null;
      activeTab = btn.dataset.tab;
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  });

  document.getElementById('brandBtn').addEventListener('click', () => {
    recordPartialSessionTime();
    clearTimer();
    session = null;
    activeTab = 'training';
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  });

  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    store.theme = store.theme === 'dark' ? 'light' : 'dark';
    saveStore();
    applyTheme();
  });

  document.getElementById('notesOpenBtn').addEventListener('click', () => openNotesModal(null));
  document.getElementById('notesCloseBtn').addEventListener('click', closeNotesModal);
  document.getElementById('notesModal').addEventListener('click', e => {
    if (e.target.id === 'notesModal') closeNotesModal();
  });

  document.getElementById('searchOpenBtn').addEventListener('click', openSearchModal);
  document.getElementById('searchCloseBtn').addEventListener('click', closeSearchModal);
  document.getElementById('searchModal').addEventListener('click', e => {
    if (e.target.id === 'searchModal') closeSearchModal();
  });
  document.getElementById('searchInput').addEventListener('input', renderSearchResults);
  document.getElementById('searchOnlyFixes').addEventListener('change', renderSearchResults);

  document.getElementById('zoomCloseBtn').addEventListener('click', closeZoomModal);
  document.getElementById('zoomModal').addEventListener('click', e => {
    if (e.target.id === 'zoomModal') closeZoomModal();
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
      return;
    }

    const searchOpen = !document.getElementById('searchModal').classList.contains('hidden');
    const zoomOpen = !document.getElementById('zoomModal').classList.contains('hidden');
    const notesOpen = !document.getElementById('notesModal').classList.contains('hidden');
    const backupEl = document.getElementById('backupModal');
    const backupOpen = backupEl && !backupEl.classList.contains('hidden');

    if (e.key === 'Escape') {
      if (backupOpen) closeBackupModal();
      else if (zoomOpen) closeZoomModal();
      else if (notesOpen) closeNotesModal();
      else if (searchOpen) closeSearchModal();
      return;
    }

    if (backupOpen || searchOpen || zoomOpen || notesOpen || !session || session.finished) return;
    if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

    const item = session.items[session.index];
    const num = Number(e.key);
    if (num >= 1 && num <= item.options.length) {
      e.preventDefault();
      selectOption(num - 1);
      return;
    }

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (session.index < session.items.length - 1) {
        session.index += 1;
        render();
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (session.index > 0) {
        session.index -= 1;
        render();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (item.q.multi && !item.submitted && item.selected.length > 0) {
        submitMulti();
      } else if (session.index < session.items.length - 1) {
        session.index += 1;
        render();
      } else {
        finishSession(false);
      }
    } else if (e.key.toLowerCase() === 'f' || e.key.toLowerCase() === 'а') {
      e.preventDefault();
      toggleBookmark(item.q.id);
    }
  });

  // Boot
  applyTheme();
  render();
})();

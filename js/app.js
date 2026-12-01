// Pengawal Utama Platform Lab Work 2: Navigasi, Simpanan Kemajuan, Kuiz & Laporan Makmal

(function () {
  const STORAGE_KEY = "netadmin_lab_platform_v2";

  const ALL_TOPICS = [
    "topic-2-1-1", "topic-2-1-2", "topic-2-1-3",
    "topic-2-2-1", "topic-2-2-2", "topic-2-2-3", "topic-2-2-4", "topic-2-2-5"
  ];

  const ALL_LAB_IDS = [
    "2.1.1-ws",
    "2.1.2-de",
    "2.1.3-comp",
    "2.2.1-cli",
    "2.2.2-types",
    "2.2.3-envfiles",
    "2.2.4-meta",
    "2.2.5-vars"
  ];

  const TOPIC_LAB_MAP = {
    "topic-2-1-1": ["2.1.1-ws"],
    "topic-2-1-2": ["2.1.2-de"],
    "topic-2-1-3": ["2.1.3-comp"],
    "topic-2-2-1": ["2.2.1-cli"],
    "topic-2-2-2": ["2.2.2-types"],
    "topic-2-2-3": ["2.2.3-envfiles"],
    "topic-2-2-4": ["2.2.4-meta"],
    "topic-2-2-5": ["2.2.5-vars"]
  };

  function defaultState() {
    return {
      student: { name: "", matric: "", className: "", lecturer: "" },
      currentView: "overview",
      topicTab: {},
      theoryRead: {},
      labsCompleted: {},
      labs: {},
      quiz: { answers: {}, submitted: false, score: 0 },
      lecturerMode: false
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Tidak dapat menyimpan ke localStorage:", e);
    }
    updateSidebarStatus();
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 3000);
  }

  const helpers = {
    save: saveState,
    toast: showToast,
    completeLab(labId, summary) {
      state.labsCompleted[labId] = {
        done: true,
        summary,
        time: new Date().toLocaleString("ms-MY")
      };
      saveState();
      showToast("Tahniah! Makmal praktikal berjaya disahkan.");
    }
  };

  function getTopicStatus(topicKey) {
    const tDone = !!state.theoryRead[topicKey];
    const reqLabs = TOPIC_LAB_MAP[topicKey] || [];
    const labsDoneCount = reqLabs.filter(id => state.labsCompleted[id]?.done).length;
    if (tDone && labsDoneCount === reqLabs.length) return "done";
    if (tDone || labsDoneCount > 0) return "partial";
    return "";
  }

  function updateSidebarStatus() {
    const tCount = ALL_TOPICS.filter(k => state.theoryRead[k]).length;
    const lCount = ALL_LAB_IDS.filter(id => state.labsCompleted[id]?.done).length;
    const totalUnits = ALL_TOPICS.length + ALL_LAB_IDS.length + 1;
    const doneUnits = tCount + lCount + (state.quiz.submitted ? 1 : 0);
    const pct = Math.round((doneUnits / totalUnits) * 100);

    document.getElementById("overallPercent").textContent = `${pct}%`;
    document.getElementById("overallProgressBar").style.width = `${pct}%`;
    document.getElementById("theoryCount").textContent = `Teori: ${tCount}/${ALL_TOPICS.length}`;
    document.getElementById("labCount").textContent = `Makmal: ${lCount}/${ALL_LAB_IDS.length}`;

    document.getElementById("miniStudentName").textContent = state.student.name || "Belum Ditetapkan";
    document.getElementById("miniStudentMeta").textContent = state.student.matric
      ? `${state.student.matric} • ${state.student.className || "Kelas -"}`
      : "Klik Profil untuk isi maklumat";

    ALL_TOPICS.forEach(k => {
      const code = k.replace("topic-", "");
      const dot = document.getElementById(`status-${code}`);
      if (dot) dot.className = "nav-status " + getTopicStatus(k);
    });

    const qDot = document.getElementById("status-quiz");
    if (qDot) qDot.className = "nav-status " + (state.quiz.submitted ? "done" : "");

    const lecBadge = document.getElementById("lecturerBadge");
    const lecToggle = document.getElementById("lecturerModeToggle");
    if (lecToggle) lecToggle.checked = !!state.lecturerMode;
    if (lecBadge) lecBadge.classList.toggle("hidden", !state.lecturerMode);

    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === state.currentView);
    });
  }

  function navigate(view) {
    state.currentView = view;
    saveState();
    renderCurrentView();
    document.getElementById("sidebar").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderCurrentView() {
    const main = document.getElementById("mainContent");
    const bc = document.getElementById("breadcrumb");
    const title = document.getElementById("pageTitle");
    const view = state.currentView;

    if (view === "overview") {
      bc.textContent = "2.0 Desktop Environment and Shells";
      title.textContent = "Dashboard Makmal Pentadbiran Pelayan (Lab 2)";
      renderOverview(main);
    } else if (view.startsWith("topic-")) {
      const topic = window.PLATFORM_DATA.topics[view];
      bc.textContent = topic.breadcrumb;
      title.textContent = `${topic.code} ${topic.title}`;
      renderTopic(main, view, topic);
    } else if (view === "quiz") {
      bc.textContent = "Penilaian & Pengesahan Kefahaman";
      title.textContent = "Kuiz Penilaian Topik 2.0 (Teori & Praktikal)";
      renderQuiz(main);
    } else if (view === "report") {
      bc.textContent = "Dokumentasi & Penyerahan";
      title.textContent = "Laporan Kerja Makmal Pelajar";
      renderReport(main);
    }
    updateSidebarStatus();
  }

  function renderOverview(main) {
    const tCount = ALL_TOPICS.filter(k => state.theoryRead[k]).length;
    const lCount = ALL_LAB_IDS.filter(id => state.labsCompleted[id]?.done).length;

    const topicList = [
      { key: "topic-2-1-1", code: "2.1.1", name: "Display the Windowing System", labs: "Makmal Diagnostik X11/Wayland & Windows DWM" },
      { key: "topic-2-1-2", code: "2.1.2", name: "Display Window Manager & Desktop Environment", labs: "Simulator Stacking/Tiling WM & Pemilihan DE" },
      { key: "topic-2-1-3", code: "2.1.3", name: "Desktop Environment Components & Features", labs: "Peneroka Komponen DE (Linux & Windows)" },
      { key: "topic-2-2-1", code: "2.2.1", name: "Explain Shells and Command Line Interface", labs: "Kitaran Hayat Arahan & Aliran I/O (stdout/stderr)" },
      { key: "topic-2-2-2", code: "2.2.2", name: "Explain Types of Shell", labs: "Perbandingan bash, zsh, cmd.exe & PowerShell" },
      { key: "topic-2-2-3", code: "2.2.3", name: "Explain Shell Environmental Files", labs: "Editor ~/.bashrc, /etc/profile & PowerShell $PROFILE" },
      { key: "topic-2-2-4", code: "2.2.4", name: "Explain Shell Metacharacters", labs: "Sandbox Wildcard, Pipe, Redirection, Chaining & Quoting" },
      { key: "topic-2-2-5", code: "2.2.5", name: "Display Shell & CLI Variables and Aliases", labs: "Makmal env, export, $env: & Pengurusan Alias" }
    ];

    main.innerHTML = `
      <div class="grid-3" style="margin-bottom:18px;">
        <div class="card" style="margin:0;">
          <div style="font-size:12px;color:var(--text-secondary);">Nota Teori Disemak</div>
          <div style="font-size:26px;font-weight:800;color:var(--accent);">${tCount} / ${ALL_TOPICS.length}</div>
          <div style="font-size:12px;color:var(--text-muted);">Subtopik 2.1.1 hingga 2.2.5</div>
        </div>
        <div class="card" style="margin:0;">
          <div style="font-size:12px;color:var(--text-secondary);">Makmal Praktikal Lulus</div>
          <div style="font-size:26px;font-weight:800;color:var(--success);">${lCount} / ${ALL_LAB_IDS.length}</div>
          <div style="font-size:12px;color:var(--text-muted);">Simulator &amp; Tugasan Berpandu</div>
        </div>
        <div class="card" style="margin:0;">
          <div style="font-size:12px;color:var(--text-secondary);">Skor Kuiz Penilaian</div>
          <div style="font-size:26px;font-weight:800;color:var(--warning);">${state.quiz.submitted ? `${state.quiz.score} / 15` : "Belum Ambil"}</div>
          <div style="font-size:12px;color:var(--text-muted);">Penilaian Akhir Topik 2.0</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Maklumat Pelajar &amp; Kelas (Untuk Laporan Makmal)</h2>
          <span class="badge badge-info">Disimpan Automatik</span>
        </div>
        <div class="grid-4">
          <div>
            <label class="field-label">Nama Penuh Pelajar</label>
            <input type="text" id="stuName" value="${escapeHtml(state.student.name)}" placeholder="cth: Ahmad Danial bin Ali" />
          </div>
          <div>
            <label class="field-label">No. Matrik / ID Pelajar</label>
            <input type="text" id="stuMatric" value="${escapeHtml(state.student.matric)}" placeholder="cth: 10DDT24F1001" />
          </div>
          <div>
            <label class="field-label">Kelas / Seksyen</label>
            <input type="text" id="stuClass" value="${escapeHtml(state.student.className)}" placeholder="cth: DDT4A" />
          </div>
          <div>
            <label class="field-label">Nama Pensyarah</label>
            <input type="text" id="stuLec" value="${escapeHtml(state.student.lecturer)}" placeholder="cth: En. Hafiz" />
          </div>
        </div>
        <div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn-primary" id="saveProfileBtn">Simpan Profil Pelajar</button>
          <button class="btn-secondary" id="startFirstTopicBtn">Mula Belajar Topik 2.1.1 &rarr;</button>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Peta Silibus: 2.0 Desktop Environment and Shells</h2>
        </div>
        <div class="grid-2">
          ${topicList.map(t => {
            const st = getTopicStatus(t.key);
            return `
              <div style="background:var(--bg-base);border:1px solid var(--border-subtle);border-radius:var(--radius-sm);padding:14px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                    <span class="nav-code">${t.code}</span>
                    <span class="badge ${st === "done" ? "badge-success" : st === "partial" ? "badge-warning" : "badge-info"}">
                      ${st === "done" ? "Selesai" : st === "partial" ? "Dalam Kemajuan" : "Belum Mula"}
                    </span>
                  </div>
                  <div style="font-weight:700;font-size:14.5px;">${t.name}</div>
                  <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;">${t.labs}</div>
                </div>
                <div style="display:flex;gap:8px;">
                  <button class="btn-secondary btn-sm" data-open-topic="${t.key}" data-tab="theory">Teori</button>
                  <button class="btn-primary btn-sm" data-open-topic="${t.key}" data-tab="lab">Makmal Praktikal</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;

    main.querySelector("#saveProfileBtn").addEventListener("click", () => {
      state.student.name = main.querySelector("#stuName").value.trim();
      state.student.matric = main.querySelector("#stuMatric").value.trim();
      state.student.className = main.querySelector("#stuClass").value.trim();
      state.student.lecturer = main.querySelector("#stuLec").value.trim();
      saveState();
      showToast("Profil pelajar disimpan!");
    });

    main.querySelector("#startFirstTopicBtn").addEventListener("click", () => navigate("topic-2-1-1"));

    main.querySelectorAll("[data-open-topic]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.topicTab[btn.dataset.openTopic] = btn.dataset.tab;
        navigate(btn.dataset.openTopic);
      });
    });
  }

  function renderTopic(main, topicKey, topic) {
    const activeTab = state.topicTab[topicKey] || "theory";
    const isRead = !!state.theoryRead[topicKey];

    main.innerHTML = `
      <div class="card" style="padding:14px 18px;margin-bottom:14px;">
        <div style="font-size:12px;font-weight:700;color:var(--accent);margin-bottom:4px;">OBJEKTIF PEMBELAJARAN (${topic.code})</div>
        <ul style="margin:0;padding-left:18px;color:var(--text-secondary);font-size:13.5px;">
          ${topic.objectives.map(o => `<li>${o}</li>`).join("")}
        </ul>
      </div>

      <div class="mode-tabs">
        <button class="mode-tab ${activeTab === "theory" ? "active" : ""}" id="tabTheoryBtn">📘 Nota Teori &amp; Konsep</button>
        <button class="mode-tab ${activeTab === "lab" ? "active" : ""}" id="tabLabBtn">🖥 Makmal Praktikal Interaktif</button>
      </div>

      <div id="topicBody"></div>
    `;

    main.querySelector("#tabTheoryBtn").addEventListener("click", () => {
      state.topicTab[topicKey] = "theory";
      saveState();
      renderTopic(main, topicKey, topic);
    });
    main.querySelector("#tabLabBtn").addEventListener("click", () => {
      state.topicTab[topicKey] = "lab";
      saveState();
      renderTopic(main, topicKey, topic);
    });

    const body = main.querySelector("#topicBody");
    if (activeTab === "theory") {
      body.innerHTML = `
        ${topic.theoryHtml}
        <div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <strong>Status Pembacaan Teori:</strong>
            <span class="badge ${isRead ? "badge-success" : "badge-warning"}" style="margin-left:8px;">
              ${isRead ? "✓ Telah Dibaca &amp; Difahami" : "Belum Ditanda"}
            </span>
          </div>
          <div style="display:flex;gap:10px;">
            <button class="btn-success" id="markTheoryBtn">${isRead ? "✓ Teori Selesai" : "Tanda Teori Selesai"}</button>
            <button class="btn-primary" id="goToLabBtn">Terus ke Makmal Praktikal &rarr;</button>
          </div>
        </div>
      `;

      body.querySelector("#markTheoryBtn").addEventListener("click", () => {
        state.theoryRead[topicKey] = true;
        saveState();
        showToast(`Teori ${topic.code} ditanda selesai.`);
        renderTopic(main, topicKey, topic);
      });

      body.querySelector("#goToLabBtn").addEventListener("click", () => {
        state.theoryRead[topicKey] = true;
        state.topicTab[topicKey] = "lab";
        saveState();
        renderTopic(main, topicKey, topic);
      });
    } else {
      const labHandlers = {
        "topic-2-1-1": () => window.LabsDesktop.renderTopic211Lab(body, state, helpers),
        "topic-2-1-2": () => window.LabsDesktop.renderTopic212Lab(body, state, helpers),
        "topic-2-1-3": () => window.LabsDesktop.renderTopic213Lab(body, state, helpers),
        "topic-2-2-1": () => window.LabsShells.renderTopic221Lab(body, state, helpers),
        "topic-2-2-2": () => window.LabsShells.renderTopic222Lab(body, state, helpers),
        "topic-2-2-3": () => window.LabsShells.renderTopic223Lab(body, state, helpers),
        "topic-2-2-4": () => window.LabsShells.renderTopic224Lab(body, state, helpers),
        "topic-2-2-5": () => window.LabsShells.renderTopic225Lab(body, state, helpers)
      };
      if (labHandlers[topicKey]) labHandlers[topicKey]();
    }
  }

  function renderQuiz(main) {
    const qs = window.PLATFORM_DATA.quizQuestions;
    const qState = state.quiz;

    main.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Penilaian Topik 2.0 (15 Soalan Objektif)</h2>
            <div style="font-size:13px;color:var(--text-secondary);">Merangkumi topik 2.1.1 hingga 2.2.5 (Desktop Environment &amp; Shells Linux/Windows).</div>
          </div>
          ${qState.submitted ? `<span class="badge ${qState.score >= 10 ? "badge-success" : "badge-warning"}" style="font-size:14px;">Skor: ${qState.score} / ${qs.length} (${Math.round((qState.score / qs.length) * 100)}%)</span>` : ""}
        </div>

        ${qs.map((q, idx) => {
          const userAns = qState.answers[q.id];
          return `
            <div class="quiz-q">
              <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;">
                <strong>${idx + 1}. ${q.q}</strong>
                <span class="nav-code">${q.topic}</span>
              </div>
              <div>
                ${q.options.map((opt, oi) => {
                  let cls = "quiz-opt";
                  if (qState.submitted) {
                    if (oi === q.correct) cls += " correct";
                    else if (userAns === oi && oi !== q.correct) cls += " wrong";
                  }
                  return `
                    <label class="${cls}">
                      <input type="radio" name="q_${q.id}" value="${oi}" ${userAns === oi ? "checked" : ""} ${qState.submitted ? "disabled" : ""} />
                      <span>${opt}</span>
                    </label>
                  `;
                }).join("")}
              </div>
              ${(qState.submitted || state.lecturerMode) ? `
                <div class="callout ${state.lecturerMode && !qState.submitted ? "lecturer-key" : ""}" style="margin-top:8px;margin-bottom:0;font-size:12.5px;">
                  <strong>Penjelasan:</strong> ${q.explain}
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}

        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          ${!qState.submitted
            ? `<button class="btn-success" id="submitQuizBtn">Hantar &amp; Semak Jawapan Kuiz</button>`
            : `<button class="btn-secondary" id="retryQuizBtn">Cuba Semula Kuiz</button>
               <button class="btn-primary" id="goReportBtn">Lihat Laporan Makmal &rarr;</button>`}
        </div>
      </div>
    `;

    if (!qState.submitted) {
      qs.forEach(q => {
        main.querySelectorAll(`input[name="q_${q.id}"]`).forEach(radio => {
          radio.addEventListener("change", () => {
            qState.answers[q.id] = parseInt(radio.value, 10);
            saveState();
          });
        });
      });

      main.querySelector("#submitQuizBtn").addEventListener("click", () => {
        const answered = Object.keys(qState.answers).length;
        if (answered < qs.length) {
          showToast(`Sila jawab semua soalan (${answered}/${qs.length} dijawab).`);
          return;
        }
        let score = 0;
        qs.forEach(q => { if (qState.answers[q.id] === q.correct) score++; });
        qState.submitted = true;
        qState.score = score;
        saveState();
        showToast(`Kuiz disemak! Skor anda: ${score}/${qs.length}`);
        renderQuiz(main);
      });
    } else {
      main.querySelector("#retryQuizBtn").addEventListener("click", () => {
        state.quiz = { answers: {}, submitted: false, score: 0 };
        saveState();
        renderQuiz(main);
      });
      main.querySelector("#goReportBtn").addEventListener("click", () => navigate("report"));
    }
  }

  function renderReport(main) {
    const labMeta = [
      { id: "2.1.1-ws", code: "2.1.1", name: "Diagnostik Windowing System (X11/Wayland &amp; Windows DWM)" },
      { id: "2.1.2-de", code: "2.1.2", name: "Simulator Window Manager &amp; Pemilihan Desktop Environment" },
      { id: "2.1.3-comp", code: "2.1.3", name: "Penerokaan Komponen &amp; Ciri Desktop Environment" },
      { id: "2.2.1-cli", code: "2.2.1", name: "Kitaran Hayat Arahan Shell &amp; Aliran I/O (stdout/stderr)" },
      { id: "2.2.2-types", code: "2.2.2", name: "Perbandingan Jenis Shell (bash, zsh, cmd.exe &amp; PowerShell)" },
      { id: "2.2.3-envfiles", code: "2.2.3", name: "Fail Persekitaran Shell (~/.bashrc, /etc/profile &amp; $PROFILE)" },
      { id: "2.2.4-meta", code: "2.2.4", name: "Penguasaan Shell Metacharacters (Wildcard, Pipe, Chaining, Quoting)" },
      { id: "2.2.5-vars", code: "2.2.5", name: "Pemboleh Ubah Persekitaran &amp; Command Aliases (Linux &amp; Windows)" }
    ];

    const tDone = ALL_TOPICS.filter(k => state.theoryRead[k]).length;
    const lDone = ALL_LAB_IDS.filter(id => state.labsCompleted[id]?.done).length;

    main.innerHTML = `
      <div class="no-print" style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div style="color:var(--text-secondary);font-size:13.5px;">
          Klik <strong>Cetak / Simpan sebagai PDF</strong> untuk menghantar laporan makmal kepada pensyarah.
        </div>
        <button class="btn-primary" id="printReportBtn">🖨 Cetak / Simpan PDF Laporan Makmal</button>
      </div>

      <div class="report-paper">
        <div style="border-bottom:2px solid #0f172a;padding-bottom:12px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:flex-end;">
          <div>
            <div style="font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#475569;font-weight:700;">Laporan Kerja Makmal &amp; Penilaian</div>
            <h2 style="margin:4px 0 0;">2.0 Desktop Environment and Shells</h2>
          </div>
          <div style="text-align:right;font-size:12px;color:#475569;">
            Tarikh Jana: ${new Date().toLocaleString("ms-MY")}
          </div>
        </div>

        <table>
          <tbody>
            <tr>
              <th style="width:20%;">Nama Pelajar</th>
              <td style="width:30%;">${escapeHtml(state.student.name || "- Belum diisi -")}</td>
              <th style="width:20%;">No. Matrik</th>
              <td style="width:30%;">${escapeHtml(state.student.matric || "-")}</td>
            </tr>
            <tr>
              <th>Kelas / Seksyen</th>
              <td>${escapeHtml(state.student.className || "-")}</td>
              <th>Pensyarah</th>
              <td>${escapeHtml(state.student.lecturer || "-")}</td>
            </tr>
          </tbody>
        </table>

        <h3 style="margin-top:18px;">A. Ringkasan Pencapaian</h3>
        <table>
          <thead>
            <tr><th>Komponen Penilaian</th><th>Status / Skor</th></tr>
          </thead>
          <tbody>
            <tr><td>Pembacaan Nota Teori (2.1.1 – 2.2.5)</td><td><strong>${tDone} / ${ALL_TOPICS.length}</strong> topik disemak</td></tr>
            <tr><td>Makmal Praktikal Interaktif</td><td><strong>${lDone} / ${ALL_LAB_IDS.length}</strong> tugasan lulus</td></tr>
            <tr><td>Kuiz Penilaian Topik 2.0</td><td><strong>${state.quiz.submitted ? `${state.quiz.score} / 15 (${Math.round((state.quiz.score / 15) * 100)}%)` : "Belum diambil"}</strong></td></tr>
          </tbody>
        </table>

        <h3 style="margin-top:18px;">B. Rekod Pengesahan Makmal Praktikal</h3>
        <table>
          <thead>
            <tr>
              <th style="width:12%;">Silibus</th>
              <th style="width:34%;">Tajuk Tugasan Makmal</th>
              <th style="width:14%;">Status</th>
              <th>Bukti / Ringkasan Pelaksanaan</th>
            </tr>
          </thead>
          <tbody>
            ${labMeta.map(m => {
              const rec = state.labsCompleted[m.id];
              return `
                <tr>
                  <td><strong>${m.code}</strong></td>
                  <td>${m.name}</td>
                  <td>${rec?.done ? '<span style="color:#15803d;font-weight:700;">LULUS</span>' : '<span style="color:#b45309;">BELUM</span>'}</td>
                  <td>${rec?.done ? `${escapeHtml(rec.summary)}<br/><small style="color:#64748b;">Disahkan: ${escapeHtml(rec.time)}</small>` : "-"}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:32px;margin-top:34px;font-size:13px;">
          <div>
            <div style="border-bottom:1px solid #64748b;height:40px;"></div>
            <div style="margin-top:6px;"><strong>Tandatangan Pelajar</strong><br/>Nama: ${escapeHtml(state.student.name || "________________")}</div>
          </div>
          <div>
            <div style="border-bottom:1px solid #64748b;height:40px;"></div>
            <div style="margin-top:6px;"><strong>Pengesahan Pensyarah</strong><br/>Nama: ${escapeHtml(state.student.lecturer || "________________")}</div>
          </div>
        </div>
      </div>
    `;

    main.querySelector("#printReportBtn").addEventListener("click", () => window.print());
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Global Event Listeners
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => navigate(btn.dataset.view));
  });

  document.getElementById("studentMiniCard").addEventListener("click", () => navigate("overview"));

  document.getElementById("menuToggleBtn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });

  document.getElementById("lecturerModeToggle").addEventListener("change", (e) => {
    state.lecturerMode = e.target.checked;
    saveState();
    showToast(state.lecturerMode ? "Mod Pensyarah diaktifkan (Skema jawapan dipaparkan)." : "Mod Pensyarah dimatikan.");
    renderCurrentView();
  });

  document.getElementById("quickPrintBtn").addEventListener("click", () => {
    navigate("report");
  });

  document.getElementById("resetProgressBtn").addEventListener("click", () => {
    if (confirm("Adakah anda pasti mahu menetapkan semula semua rekod makmal dan kuiz?")) {
      localStorage.removeItem(STORAGE_KEY);
      state = defaultState();
      saveState();
      renderCurrentView();
      showToast("Semua rekod telah ditetapkan semula.");
    }
  });

  // Initial Render
  renderCurrentView();
})();

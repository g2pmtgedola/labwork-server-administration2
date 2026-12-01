// Makmal Praktikal Modul 2.1 (2.1.1, 2.1.2, 2.1.3)

window.LabsDesktop = {
  // =========================================================
  // LAB 2.1.1: Windowing System Architecture & Diagnostics
  // =========================================================
  renderTopic211Lab(container, state, helpers) {
    const ws = state.labs.ws || {
      linuxSession: false,
      linuxDisplay: false,
      winDwm: false,
      winGpu: false,
      scenarios: { s1: "", s2: "", s3: "" },
      scenariosVerified: false,
      linuxLog: [
        "Ubuntu 24.04 LTS Workstation (ws-linux-01)",
        "Semak jenis display server dengan: echo $XDG_SESSION_TYPE"
      ],
      winLog: [
        "Windows PowerShell (WS-WIN-01)",
        "Semak proses Windowing System dengan: Get-Process dwm"
      ]
    };

    const allDone = ws.linuxSession && ws.linuxDisplay && ws.winDwm && ws.winGpu && ws.scenariosVerified;

    container.innerHTML = `
      <div class="lab-brief">
        <div class="card-header" style="margin-bottom:4px;">
          <h3 class="card-title">Praktikal 2.1.1: Diagnostik Windowing System (Linux X11/Wayland &amp; Windows DWM)</h3>
          <span class="badge ${allDone ? "badge-success" : "badge-info"}">${allDone ? "LULUS" : "Sedang Berjalan"}</span>
        </div>
        <p style="margin:0;color:var(--text-secondary);font-size:13.5px;">
          Jalankan diagnostik pada terminal Linux dan Windows PowerShell untuk mengenal pasti display server aktif, kemudian selesaikan 3 senario seni bina paparan.
        </p>
        <div class="task-checklist">
          <div class="task-item ${ws.linuxSession ? "done" : "pending"}">${ws.linuxSession ? "✓" : "○"} Linux: Semak sesi paparan (<code>echo $XDG_SESSION_TYPE</code> atau <code>loginctl show-session</code>)</div>
          <div class="task-item ${ws.linuxDisplay ? "done" : "pending"}">${ws.linuxDisplay ? "✓" : "○"} Linux: Semak pemboleh ubah paparan &amp; resolusi (<code>echo $DISPLAY</code> &amp; <code>xrandr</code>)</div>
          <div class="task-item ${ws.winDwm ? "done" : "pending"}">${ws.winDwm ? "✓" : "○"} Windows: Semak proses Desktop Window Manager (<code>Get-Process dwm</code>)</div>
          <div class="task-item ${ws.winGpu ? "done" : "pending"}">${ws.winGpu ? "✓" : "○"} Windows: Semak pemacu paparan WDDM/GPU (<code>Get-CimInstance Win32_VideoController</code>)</div>
          <div class="task-item ${ws.scenariosVerified ? "done" : "pending"}">${ws.scenariosVerified ? "✓" : "○"} Sahkan 3 senario pemilihan Windowing System</div>
        </div>
        ${state.lecturerMode ? `
          <div class="callout lecturer-key" style="margin-top:10px;">
            <strong>Skema Pensyarah:</strong><br/>
            Senario 1: <code>X11 (X.Org)</code> &bull; Senario 2: <code>Wayland</code> &bull; Senario 3: <code>Windows DWM (dwm.exe)</code>
          </div>
        ` : ""}
      </div>

      <div class="grid-2">
        <div class="card" style="padding:12px;">
          <div class="card-header" style="margin-bottom:8px;">
            <span class="badge badge-linux">Linux: ws-linux-01</span>
            <span style="font-size:12px;color:var(--text-secondary);">Wayland + XWayland</span>
          </div>
          <div class="terminal-box">
            <div class="terminal-header">
              <div class="term-dots"><span class="term-dot r"></span><span class="term-dot y"></span><span class="term-dot g"></span></div>
              <span>admin@ws-linux-01:~</span>
            </div>
            <div class="terminal-output" id="wsLinuxOut">${ws.linuxLog.join("\n")}</div>
            <div class="terminal-input-row">
              <span class="terminal-prompt">admin@ws-linux-01:~$</span>
              <input type="text" class="terminal-input" id="wsLinuxIn" placeholder="Taip arahan Linux..." autocomplete="off" />
            </div>
          </div>
          <div class="quick-cmds">
            <button class="chip-cmd" data-lcmd="echo $XDG_SESSION_TYPE">echo $XDG_SESSION_TYPE</button>
            <button class="chip-cmd" data-lcmd="echo $DISPLAY">echo $DISPLAY</button>
            <button class="chip-cmd" data-lcmd="xrandr">xrandr</button>
            <button class="chip-cmd" data-lcmd="loginctl show-session 2 -p Type">loginctl show-session</button>
          </div>
        </div>

        <div class="card" style="padding:12px;">
          <div class="card-header" style="margin-bottom:8px;">
            <span class="badge badge-windows">Windows: WS-WIN-01</span>
            <span style="font-size:12px;color:var(--text-secondary);">DWM + WDDM</span>
          </div>
          <div class="terminal-box">
            <div class="terminal-header">
              <div class="term-dots"><span class="term-dot r"></span><span class="term-dot y"></span><span class="term-dot g"></span></div>
              <span>Windows PowerShell</span>
            </div>
            <div class="terminal-output" id="wsWinOut">${ws.winLog.join("\n")}</div>
            <div class="terminal-input-row">
              <span class="terminal-prompt win">PS C:\\Users\\Admin&gt;</span>
              <input type="text" class="terminal-input" id="wsWinIn" placeholder="Taip arahan PowerShell..." autocomplete="off" />
            </div>
          </div>
          <div class="quick-cmds">
            <button class="chip-cmd" data-wcmd="Get-Process dwm">Get-Process dwm</button>
            <button class="chip-cmd" data-wcmd="Get-CimInstance Win32_VideoController">Get-CimInstance Win32_VideoController</button>
            <button class="chip-cmd" data-wcmd="dxdiag /t dx.txt">dxdiag /t dx.txt</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Penilaian Senario Windowing System</h3>
          <span class="badge ${ws.scenariosVerified ? "badge-success" : "badge-warning"}">${ws.scenariosVerified ? "Disahkan" : "Belum Disahkan"}</span>
        </div>
        <div class="grid-3">
          <div class="scenario-card">
            <div style="font-weight:700;font-size:13px;margin-bottom:6px;">Senario 1: SSH X11 Forwarding</div>
            <p style="font-size:12.5px;color:var(--text-secondary);margin-top:0;">Pentadbir ingin menjalankan aplikasi GUI dari pelayan Linux jauh terus ke skrin komputer tempatan menggunakan <code>ssh -X</code> secara asli.</p>
            <select id="wsS1">
              <option value="">-- Pilih Windowing System --</option>
              <option value="x11" ${ws.scenarios.s1 === "x11" ? "selected" : ""}>Linux X11 (X.Org)</option>
              <option value="wayland" ${ws.scenarios.s1 === "wayland" ? "selected" : ""}>Linux Wayland</option>
              <option value="dwm" ${ws.scenarios.s1 === "dwm" ? "selected" : ""}>Windows DWM</option>
            </select>
          </div>
          <div class="scenario-card">
            <div style="font-weight:700;font-size:13px;margin-bottom:6px;">Senario 2: Pengasingan Keselamatan Linux</div>
            <p style="font-size:12.5px;color:var(--text-secondary);margin-top:0;">Organisasi memerlukan desktop Linux moden di mana aplikasi tidak boleh mengintip ketukan kekunci (<em>keylogging</em>) tetingkap aplikasi lain.</p>
            <select id="wsS2">
              <option value="">-- Pilih Windowing System --</option>
              <option value="x11" ${ws.scenarios.s2 === "x11" ? "selected" : ""}>Linux X11 (X.Org)</option>
              <option value="wayland" ${ws.scenarios.s2 === "wayland" ? "selected" : ""}>Linux Wayland</option>
              <option value="dwm" ${ws.scenarios.s2 === "dwm" ? "selected" : ""}>Windows DWM</option>
            </select>
          </div>
          <div class="scenario-card">
            <div style="font-weight:700;font-size:13px;margin-bottom:6px;">Senario 3: Windows Desktop Compositing</div>
            <p style="font-size:12.5px;color:var(--text-secondary);margin-top:0;">Kesan ketelusan (<em>transparency</em>) dan lakaran pratonton taskbar pada Windows 11/Server dikendalikan oleh komponen ini bersama pemacu WDDM.</p>
            <select id="wsS3">
              <option value="">-- Pilih Windowing System --</option>
              <option value="x11" ${ws.scenarios.s3 === "x11" ? "selected" : ""}>Linux X11 (X.Org)</option>
              <option value="wayland" ${ws.scenarios.s3 === "wayland" ? "selected" : ""}>Linux Wayland</option>
              <option value="dwm" ${ws.scenarios.s3 === "dwm" ? "selected" : ""}>Windows DWM (dwm.exe)</option>
            </select>
          </div>
        </div>
        <button class="btn-primary" id="verifyWsBtn" style="margin-top:10px;">Semak &amp; Sahkan Senario</button>
      </div>
    `;

    const saveAndCheck = () => {
      state.labs.ws = ws;
      if (ws.linuxSession && ws.linuxDisplay && ws.winDwm && ws.winGpu && ws.scenariosVerified) {
        helpers.completeLab("2.1.1-ws", "Diagnostik Windowing System (X11/Wayland & Windows DWM) disahkan");
      } else {
        helpers.save();
      }
      this.renderTopic211Lab(container, state, helpers);
    };

    const runLinux = (raw) => {
      const cmd = raw.trim();
      if (!cmd) return;
      ws.linuxLog.push(`admin@ws-linux-01:~$ ${cmd}`);
      if (cmd === "echo $XDG_SESSION_TYPE" || cmd.startsWith("loginctl show-session")) {
        ws.linuxSession = true;
        ws.linuxLog.push(cmd.startsWith("loginctl") ? "Type=wayland" : "wayland");
      } else if (cmd === "echo $DISPLAY") {
        ws.linuxDisplay = true;
        ws.linuxLog.push(":0  (XWayland compatibility display aktif)");
      } else if (cmd === "xrandr") {
        ws.linuxDisplay = true;
        ws.linuxLog.push("Screen 0: minimum 320 x 200, current 1920 x 1080, maximum 16384 x 16384\nXWAYLAND0 connected primary 1920x1080+0+0 60.00Hz*");
      } else if (cmd === "clear") {
        ws.linuxLog = [];
      } else {
        ws.linuxLog.push(`bash: ${cmd.split(" ")[0]}: arahan tidak ditemui dalam skop makmal ini.`);
      }
      saveAndCheck();
    };

    const runWin = (raw) => {
      const cmd = raw.trim();
      if (!cmd) return;
      ws.winLog.push(`PS C:\\Users\\Admin> ${cmd}`);
      const low = cmd.toLowerCase();
      if (low === "get-process dwm") {
        ws.winDwm = true;
        ws.winLog.push("Handles  NPM(K)    PM(K)      WS(K)     CPU(s)     Id  ProcessName\n-------  ------    -----      -----     ------     --  -----------\n    842      38    54210      91400      12.45   1124  dwm");
      } else if (low.includes("win32_videocontroller")) {
        ws.winGpu = true;
        ws.winLog.push("Name                 : Microsoft Hyper-V Video / NVIDIA RTX\nDriverVersion        : 31.0.15.4601 (WDDM 3.1)\nStatus               : OK");
      } else if (low.startsWith("dxdiag")) {
        ws.winGpu = true;
        ws.winLog.push("Menjana laporan DirectX & WDDM ke dx.txt ... Selesai.");
      } else if (low === "cls" || low === "clear") {
        ws.winLog = [];
      } else {
        ws.winLog.push(`'${cmd}' tidak dikenali dalam simulator ini.`);
      }
      saveAndCheck();
    };

    container.querySelector("#wsLinuxIn").addEventListener("keydown", (e) => {
      if (e.key === "Enter") runLinux(e.target.value);
    });
    container.querySelector("#wsWinIn").addEventListener("keydown", (e) => {
      if (e.key === "Enter") runWin(e.target.value);
    });
    container.querySelectorAll("[data-lcmd]").forEach(b => b.addEventListener("click", () => runLinux(b.dataset.lcmd)));
    container.querySelectorAll("[data-wcmd]").forEach(b => b.addEventListener("click", () => runWin(b.dataset.wcmd)));

    container.querySelector("#verifyWsBtn").addEventListener("click", () => {
      ws.scenarios.s1 = container.querySelector("#wsS1").value;
      ws.scenarios.s2 = container.querySelector("#wsS2").value;
      ws.scenarios.s3 = container.querySelector("#wsS3").value;
      if (ws.scenarios.s1 === "x11" && ws.scenarios.s2 === "wayland" && ws.scenarios.s3 === "dwm") {
        ws.scenariosVerified = true;
        helpers.toast("Semua 3 senario Windowing System tepat!");
      } else {
        ws.scenariosVerified = false;
        helpers.toast("Masih ada pilihan senario yang kurang tepat. Semak semula.");
      }
      saveAndCheck();
    });
  },

  // =========================================================
  // LAB 2.1.2: Window Manager & Desktop Environment
  // =========================================================
  renderTopic212Lab(container, state, helpers) {
    const de = state.labs.de || {
      wmMode: "stacking",
      testedTiling: false,
      linuxChecked: false,
      winChecked: false,
      picks: { p1: "", p2: "", p3: "" },
      picksVerified: false,
      termLog: [
        "Sedia untuk menyemak Desktop Environment & Window Manager.",
        "Cuba jalankan: echo $XDG_CURRENT_DESKTOP atau wmctrl -m (Linux), atau Get-Process explorer (Windows)."
      ]
    };

    const allDone = de.testedTiling && de.linuxChecked && de.winChecked && de.picksVerified;

    container.innerHTML = `
      <div class="lab-brief">
        <div class="card-header" style="margin-bottom:4px;">
          <h3 class="card-title">Praktikal 2.1.2: Simulator Window Manager (Stacking vs Tiling) &amp; Pemilihan DE</h3>
          <span class="badge ${allDone ? "badge-success" : "badge-info"}">${allDone ? "LULUS" : "Sedang Berjalan"}</span>
        </div>
        <p style="margin:0;color:var(--text-secondary);font-size:13.5px;">
          Bandingkan tingkah laku <em>Stacking/Floating WM</em> dengan <em>Tiling WM</em>, semak maklumat DE melalui CLI, dan padankan DE/WM yang tepat bagi 3 kes penggunaan pelayan.
        </p>
        <div class="task-checklist">
          <div class="task-item ${de.testedTiling ? "done" : "pending"}">${de.testedTiling ? "✓" : "○"} Uji mod <strong>Tiling WM</strong> pada simulator paparan tetingkap</div>
          <div class="task-item ${de.linuxChecked ? "done" : "pending"}">${de.linuxChecked ? "✓" : "○"} Semak DE &amp; WM Linux (<code>echo $XDG_CURRENT_DESKTOP</code> / <code>wmctrl -m</code>)</div>
          <div class="task-item ${de.winChecked ? "done" : "pending"}">${de.winChecked ? "✓" : "○"} Semak Windows Shell (<code>Get-Process explorer</code>)</div>
          <div class="task-item ${de.picksVerified ? "done" : "pending"}">${de.picksVerified ? "✓" : "○"} Sahkan 3 cadangan pemilihan DE / WM</div>
        </div>
        ${state.lecturerMode ? `
          <div class="callout lecturer-key" style="margin-top:10px;">
            <strong>Skema Pensyarah:</strong> Kes 1: <code>XFCE</code> &bull; Kes 2: <code>i3wm (Tiling WM)</code> &bull; Kes 3: <code>Windows Server Core (CLI) / Desktop Experience</code>
          </div>
        ` : ""}
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Simulator Susunan Tetingkap (WM)</h3>
            <div style="display:flex;gap:6px;">
              <button class="btn-sm ${de.wmMode === "stacking" ? "btn-primary" : "btn-secondary"}" id="btnStacking">Stacking (Mutter/DWM)</button>
              <button class="btn-sm ${de.wmMode === "tiling" ? "btn-primary" : "btn-secondary"}" id="btnTiling">Tiling (i3wm/Sway)</button>
            </div>
          </div>
          <div class="wm-stage ${de.wmMode}">
            <div class="wm-win">
              <div class="wm-win-bar"><span>Terminal: ssh srv-01</span><span>_ &square; &times;</span></div>
              <div class="wm-win-body">$ top -b -n 1<br/>CPU: 12% | MEM: 1.4G</div>
            </div>
            <div class="wm-win">
              <div class="wm-win-bar"><span>Editor: nginx.conf</span><span>_ &square; &times;</span></div>
              <div class="wm-win-body">server { listen 80; }</div>
            </div>
            <div class="wm-win">
              <div class="wm-win-bar"><span>Log: /var/log/syslog</span><span>_ &square; &times;</span></div>
              <div class="wm-win-body">systemd[1]: Started ssh.service</div>
            </div>
          </div>
          <p style="font-size:12.5px;color:var(--text-secondary);margin-bottom:0;">
            ${de.wmMode === "stacking"
              ? "<strong>Mod Stacking/Floating:</strong> Tetingkap bertindih bebas dan digerakkan dengan tetikus (lazim dalam GNOME, KDE, Windows)."
              : "<strong>Mod Tiling:</strong> Tetingkap disusun automatik memenuhi 100% ruang skrin tanpa bertindih, dikawal dengan pintasan kekunci."}
          </p>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Terminal Semakan DE &amp; WM</h3>
          </div>
          <div class="terminal-box">
            <div class="terminal-header">
              <div class="term-dots"><span class="term-dot r"></span><span class="term-dot y"></span><span class="term-dot g"></span></div>
              <span>Dual-OS Shell Inspector</span>
            </div>
            <div class="terminal-output">${de.termLog.join("\n")}</div>
            <div class="terminal-input-row">
              <span class="terminal-prompt">&gt;</span>
              <input type="text" class="terminal-input" id="deTermIn" placeholder="Taip arahan semakan DE/WM..." autocomplete="off" />
            </div>
          </div>
          <div class="quick-cmds">
            <button class="chip-cmd" data-dcmd="echo $XDG_CURRENT_DESKTOP">echo $XDG_CURRENT_DESKTOP</button>
            <button class="chip-cmd" data-dcmd="wmctrl -m">wmctrl -m</button>
            <button class="chip-cmd" data-dcmd="Get-Process explorer">Get-Process explorer</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Padanan Persekitaran Desktop &amp; Pengurus Tetingkap</h3>
          <span class="badge ${de.picksVerified ? "badge-success" : "badge-warning"}">${de.picksVerified ? "Disahkan" : "Belum Disahkan"}</span>
        </div>
        <div class="grid-3">
          <div class="scenario-card">
            <div style="font-weight:700;font-size:13px;margin-bottom:6px;">Kes 1: VM Linux RAM 1 GB</div>
            <p style="font-size:12.5px;color:var(--text-secondary);margin-top:0;">Pelajar perlukan GUI Linux penuh (panel + pengurus fail) tetapi VM hanya mempunyai 1 GB RAM.</p>
            <select id="deP1">
              <option value="">-- Pilih DE / WM --</option>
              <option value="xfce" ${de.picks.p1 === "xfce" ? "selected" : ""}>XFCE (Lightweight DE)</option>
              <option value="kde" ${de.picks.p1 === "kde" ? "selected" : ""}>KDE Plasma</option>
              <option value="gnome" ${de.picks.p1 === "gnome" ? "selected" : ""}>GNOME Desktop</option>
            </select>
          </div>
          <div class="scenario-card">
            <div style="font-weight:700;font-size:13px;margin-bottom:6px;">Kes 2: Pentadbir Papan Kekunci</div>
            <p style="font-size:12.5px;color:var(--text-secondary);margin-top:0;">Jurutera DevOps mahu 4 terminal sentiasa tersusun sebelah-menyebelah tanpa bertindih dan tanpa guna tetikus.</p>
            <select id="deP2">
              <option value="">-- Pilih DE / WM --</option>
              <option value="i3" ${de.picks.p2 === "i3" ? "selected" : ""}>i3wm / Sway (Tiling WM)</option>
              <option value="xfce" ${de.picks.p2 === "xfce" ? "selected" : ""}>XFCE (Xfwm4)</option>
              <option value="win" ${de.picks.p2 === "win" ? "selected" : ""}>Windows Shell</option>
            </select>
          </div>
          <div class="scenario-card">
            <div style="font-weight:700;font-size:13px;margin-bottom:6px;">Kes 3: Pelayan Windows Produksi</div>
            <p style="font-size:12.5px;color:var(--text-secondary);margin-top:0;">Pelayan DHCP/DNS Windows Server 2022 dipasang tanpa GUI untuk mengurangkan permukaan serangan (<em>attack surface</em>).</p>
            <select id="deP3">
              <option value="">-- Pilih Mod Windows --</option>
              <option value="core" ${de.picks.p3 === "core" ? "selected" : ""}>Windows Server Core (CLI)</option>
              <option value="desktop" ${de.picks.p3 === "desktop" ? "selected" : ""}>Windows Desktop Experience</option>
              <option value="gnome" ${de.picks.p3 === "gnome" ? "selected" : ""}>GNOME on Windows</option>
            </select>
          </div>
        </div>
        <button class="btn-primary" id="verifyDeBtn" style="margin-top:10px;">Semak Padanan DE &amp; WM</button>
      </div>
    `;

    const saveAndCheck = () => {
      state.labs.de = de;
      if (de.testedTiling && de.linuxChecked && de.winChecked && de.picksVerified) {
        helpers.completeLab("2.1.2-de", "Simulator Window Manager & Pemilihan Desktop Environment berjaya");
      } else {
        helpers.save();
      }
      this.renderTopic212Lab(container, state, helpers);
    };

    container.querySelector("#btnStacking").addEventListener("click", () => {
      de.wmMode = "stacking";
      saveAndCheck();
    });
    container.querySelector("#btnTiling").addEventListener("click", () => {
      de.wmMode = "tiling";
      de.testedTiling = true;
      saveAndCheck();
    });

    const runCmd = (raw) => {
      const cmd = raw.trim();
      if (!cmd) return;
      de.termLog.push(`> ${cmd}`);
      if (cmd === "echo $XDG_CURRENT_DESKTOP") {
        de.linuxChecked = true;
        de.termLog.push("ubuntu:GNOME");
      } else if (cmd === "wmctrl -m") {
        de.linuxChecked = true;
        de.termLog.push("Name: GNOME Shell (Mutter)\nClass: Mutter\nPID: 2184");
      } else if (cmd.toLowerCase() === "get-process explorer") {
        de.winChecked = true;
        de.termLog.push("Handles  NPM(K)    PM(K)      WS(K)     Id  ProcessName\n-------  ------    -----      -----     --  -----------\n   2410     110    98420     152300   4012  explorer");
      } else {
        de.termLog.push(`Arahan '${cmd}' tidak disokong dalam simulator ini.`);
      }
      saveAndCheck();
    };

    container.querySelector("#deTermIn").addEventListener("keydown", (e) => {
      if (e.key === "Enter") runCmd(e.target.value);
    });
    container.querySelectorAll("[data-dcmd]").forEach(b => b.addEventListener("click", () => runCmd(b.dataset.dcmd)));

    container.querySelector("#verifyDeBtn").addEventListener("click", () => {
      de.picks.p1 = container.querySelector("#deP1").value;
      de.picks.p2 = container.querySelector("#deP2").value;
      de.picks.p3 = container.querySelector("#deP3").value;
      if (de.picks.p1 === "xfce" && de.picks.p2 === "i3" && de.picks.p3 === "core") {
        de.picksVerified = true;
        helpers.toast("Padanan DE & WM semuanya tepat!");
      } else {
        de.picksVerified = false;
        helpers.toast("Semak semula pilihan padanan DE & WM.");
      }
      saveAndCheck();
    });
  },

  // =========================================================
  // LAB 2.1.3: Desktop Environment Components & Features
  // =========================================================
  renderTopic213Lab(container, state, helpers) {
    const compData = {
      dm: {
        title: "Display Manager / Logon Screen",
        linux: "GDM (GNOME), SDDM (KDE), LightDM",
        windows: "Winlogon & LogonUI.exe",
        cli: "systemctl status gdm",
        desc: "Mengurus skrin log masuk grafik, pengesahan kata laluan/biometrik dan memulakan sesi Desktop Environment."
      },
      panel: {
        title: "Panel / Taskbar & System Tray",
        linux: "GNOME Top Bar & Dash / KDE Panel",
        windows: "Windows Taskbar & System Tray",
        cli: "gnome-shell --version",
        desc: "Memaparkan tetingkap aktif, jam, ikon rangkaian, audio, notifikasi serta pintasan aplikasi utama."
      },
      files: {
        title: "File Manager (Pengurus Fail)",
        linux: "Nautilus (Files), Dolphin, Thunar",
        windows: "Windows File Explorer (explorer.exe)",
        cli: "nautilus .  |  explorer.exe .",
        desc: "Menyediakan paparan grafik untuk mengurus fail, direktori, kebenaran (permissions) dan perkongsian rangkaian."
      },
      settings: {
        title: "System Settings / Control Panel",
        linux: "GNOME Settings (gnome-control-center)",
        windows: "Settings (ms-settings:) & Control Panel (control)",
        cli: "gnome-control-center  |  control",
        desc: "Pusat kawalan konfigurasi paparan, rangkaian, akaun pengguna, tarikh/masa dan peranti."
      },
      workspaces: {
        title: "Virtual Workspaces (Desktop Maya)",
        linux: "GNOME Workspaces (Super + PageUp/Down)",
        windows: "Windows Task View (Win + Tab)",
        cli: "wmctrl -d",
        desc: "Membolehkan pentadbir mengasingkan kumpulan tetingkap kerja pada beberapa ruang desktop berbeza."
      }
    };

    const comp = state.labs.comp || {
      selected: "panel",
      visited: ["panel"],
      cliLaunched: false
    };

    const visitedCount = comp.visited.length;
    const allDone = visitedCount >= 5 && comp.cliLaunched;
    const activeInfo = compData[comp.selected] || compData.panel;

    container.innerHTML = `
      <div class="lab-brief">
        <div class="card-header" style="margin-bottom:4px;">
          <h3 class="card-title">Praktikal 2.1.3: Peneroka Komponen Desktop Environment (Linux &amp; Windows)</h3>
          <span class="badge ${allDone ? "badge-success" : "badge-info"}">${allDone ? "LULUS" : "Sedang Berjalan"}</span>
        </div>
        <p style="margin:0;color:var(--text-secondary);font-size:13.5px;">
          Klik setiap komponen interaktif pada mockup desktop di bawah untuk memeriksa padanan Linux &amp; Windows, kemudian lancarkan sekurang-kurangnya satu komponen menggunakan butang CLI.
        </p>
        <div class="task-checklist">
          <div class="task-item ${visitedCount >= 5 ? "done" : "pending"}">${visitedCount >= 5 ? "✓" : "○"} Periksa kesemua 5 komponen teras DE (${visitedCount}/5 diperiksa)</div>
          <div class="task-item ${comp.cliLaunched ? "done" : "pending"}">${comp.cliLaunched ? "✓" : "○"} Uji pelancaran komponen melalui arahan CLI</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Mockup Interaktif Desktop Environment</h3>
            <span class="badge badge-info">${visitedCount}/5 Komponen</span>
          </div>
          <div class="de-mockup">
            <div class="de-topbar">
              <button class="de-hotspot ${comp.selected === "workspaces" ? "active" : comp.visited.includes("workspaces") ? "visited" : ""}" data-comp="workspaces">Activities / Workspaces</button>
              <span style="color:var(--text-secondary);">Isnin 10:30 AM</span>
              <button class="de-hotspot ${comp.selected === "dm" ? "active" : comp.visited.includes("dm") ? "visited" : ""}" data-comp="dm">Logon / Lock (DM)</button>
            </div>
            <div class="de-body">
              <div class="de-dock">
                <button class="de-hotspot ${comp.selected === "files" ? "active" : comp.visited.includes("files") ? "visited" : ""}" data-comp="files" title="File Manager">📁</button>
                <button class="de-hotspot ${comp.selected === "settings" ? "active" : comp.visited.includes("settings") ? "visited" : ""}" data-comp="settings" title="System Settings">⚙️</button>
              </div>
              <div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;color:var(--text-muted);font-size:12.5px;">
                <div>Klik mana-mana butang komponen pada Top Bar, Dock atau Taskbar untuk melihat butiran.</div>
              </div>
            </div>
            <div class="de-taskbar">
              <button class="de-hotspot ${comp.selected === "panel" ? "active" : comp.visited.includes("panel") ? "visited" : ""}" data-comp="panel">Start / Panel &amp; Taskbar</button>
              <span style="color:var(--text-secondary);font-size:11.5px;">Ethernet: Connected &bull; Vol: 80%</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Inspektor Komponen: ${activeInfo.title}</h3>
          </div>
          <p style="font-size:13.5px;margin-top:0;">${activeInfo.desc}</p>
          <table class="data-table">
            <tbody>
              <tr>
                <th style="width:32%;">Linux (GNOME/KDE)</th>
                <td>${activeInfo.linux}</td>
              </tr>
              <tr>
                <th>Windows Desktop</th>
                <td>${activeInfo.windows}</td>
              </tr>
              <tr>
                <th>Arahan CLI</th>
                <td><code>${activeInfo.cli}</code></td>
              </tr>
            </tbody>
          </table>
          <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-primary btn-sm" id="launchCliCompBtn">Simulasi Lancar via CLI (${activeInfo.cli.split("|")[0].trim()})</button>
          </div>
          <div id="cliCompFeedback" class="callout" style="margin-top:10px;display:${comp.cliLaunched ? "block" : "none"};">
            <strong>Output Simulasi:</strong> Proses GUI berjaya dilancarkan daripada sesi CLI (<code>DISPLAY=:0</code> / Windows Shell).
          </div>
        </div>
      </div>
    `;

    const saveAndCheck = () => {
      state.labs.comp = comp;
      if (comp.visited.length >= 5 && comp.cliLaunched) {
        helpers.completeLab("2.1.3-comp", "Penerokaan 5 komponen Desktop Environment & pelancaran CLI selesai");
      } else {
        helpers.save();
      }
      this.renderTopic213Lab(container, state, helpers);
    };

    container.querySelectorAll("[data-comp]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.comp;
        comp.selected = id;
        if (!comp.visited.includes(id)) comp.visited.push(id);
        saveAndCheck();
      });
    });

    container.querySelector("#launchCliCompBtn").addEventListener("click", () => {
      comp.cliLaunched = true;
      helpers.toast("Komponen berjaya dilancarkan melalui CLI!");
      saveAndCheck();
    });
  }
};

// Makmal Praktikal Modul 2.2 (2.2.1, 2.2.2, 2.2.3, 2.2.4, 2.2.5)

window.LabsShells = {
  // =========================================================
  // LAB 2.2.1: Shells, CLI & Standard I/O Streams
  // =========================================================
  renderTopic221Lab(container, state, helpers) {
    const cli = state.labs.cli || {
      linuxLookup: false,
      linuxStderr: false,
      winCmd: false,
      winStderr: false,
      lastStage: "Sedia",
      linuxLog: [
        "Bash Shell (Linux) — Uji cara shell mencari binari & mengasingkan stdout/stderr.",
        "Cuba: which ls, type cd, pwd, dan ls /tiada 2> err.txt"
      ],
      winLog: [
        "Windows PowerShell — Uji Get-Location, Get-Command, dan aliran ralat.",
        "Cuba: Get-Location, Get-Command Get-Service, dan dir C:\\tiada 2> err.txt"
      ]
    };

    const allDone = cli.linuxLookup && cli.linuxStderr && cli.winCmd && cli.winStderr;

    container.innerHTML = `
      <div class="lab-brief">
        <div class="card-header" style="margin-bottom:4px;">
          <h3 class="card-title">Praktikal 2.2.1: Kitaran Hayat Arahan Shell &amp; Aliran I/O (stdout vs stderr)</h3>
          <span class="badge ${allDone ? "badge-success" : "badge-info"}">${allDone ? "LULUS" : "Sedang Berjalan"}</span>
        </div>
        <p style="margin:0;color:var(--text-secondary);font-size:13.5px;">
          Perhatikan bagaimana shell mencari arahan (<em>built-in</em> vs <code>$PATH</code>) dan mengasingkan output biasa (<code>stdout</code>, fd 1) daripada ralat (<code>stderr</code>, fd 2).
        </p>
        <div class="task-checklist">
          <div class="task-item ${cli.linuxLookup ? "done" : "pending"}">${cli.linuxLookup ? "✓" : "○"} Linux: Kesan lokasi/jenis arahan (<code>which ls</code> atau <code>type cd</code>)</div>
          <div class="task-item ${cli.linuxStderr ? "done" : "pending"}">${cli.linuxStderr ? "✓" : "○"} Linux: Asingkan aliran ralat dengan <code>ls /tiada 2&gt; err.txt</code></div>
          <div class="task-item ${cli.winCmd ? "done" : "pending"}">${cli.winCmd ? "✓" : "○"} Windows: Semak direktori &amp; cmdlet (<code>Get-Location</code> / <code>Get-Command Get-Service</code>)</div>
          <div class="task-item ${cli.winStderr ? "done" : "pending"}">${cli.winStderr ? "✓" : "○"} Windows: Halakan ralat ke fail dengan <code>dir C:\\tiada 2&gt; err.txt</code></div>
        </div>
      </div>

      <div class="card" style="padding:12px 16px;">
        <div style="font-size:12px;font-weight:700;color:var(--accent);margin-bottom:4px;">STATUS KITARAN HAYAT ARAHAN TERKINI: ${cli.lastStage}</div>
        <div class="pipeline-flow" style="margin:6px 0 0;">
          <div class="pipeline-step active"><strong>1. Read &amp; Parse</strong>Tokenize arahan</div>
          <div class="pipeline-arrow">&rarr;</div>
          <div class="pipeline-step active"><strong>2. Lookup</strong>Built-in / $PATH</div>
          <div class="pipeline-arrow">&rarr;</div>
          <div class="pipeline-step active"><strong>3. Execute</strong>Kernel fork/exec</div>
          <div class="pipeline-arrow">&rarr;</div>
          <div class="pipeline-step active"><strong>4. I/O Streams</strong>fd 1 (stdout) / fd 2 (stderr)</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card" style="padding:12px;">
          <div class="card-header" style="margin-bottom:8px;">
            <span class="badge badge-linux">Linux Bash</span>
          </div>
          <div class="terminal-box">
            <div class="terminal-header">
              <div class="term-dots"><span class="term-dot r"></span><span class="term-dot y"></span><span class="term-dot g"></span></div>
              <span>student@srv-linux:~</span>
            </div>
            <div class="terminal-output">${cli.linuxLog.join("\n")}</div>
            <div class="terminal-input-row">
              <span class="terminal-prompt">student@srv-linux:~$</span>
              <input type="text" class="terminal-input" id="cliLinIn" placeholder="Taip arahan Linux..." autocomplete="off" />
            </div>
          </div>
          <div class="quick-cmds">
            <button class="chip-cmd" data-lcmd="which ls">which ls</button>
            <button class="chip-cmd" data-lcmd="type cd">type cd</button>
            <button class="chip-cmd" data-lcmd="pwd">pwd</button>
            <button class="chip-cmd" data-lcmd="ls /tiada 2> err.txt">ls /tiada 2&gt; err.txt</button>
            <button class="chip-cmd" data-lcmd="cat err.txt">cat err.txt</button>
          </div>
        </div>

        <div class="card" style="padding:12px;">
          <div class="card-header" style="margin-bottom:8px;">
            <span class="badge badge-windows">Windows PowerShell</span>
          </div>
          <div class="terminal-box">
            <div class="terminal-header">
              <div class="term-dots"><span class="term-dot r"></span><span class="term-dot y"></span><span class="term-dot g"></span></div>
              <span>Windows PowerShell</span>
            </div>
            <div class="terminal-output">${cli.winLog.join("\n")}</div>
            <div class="terminal-input-row">
              <span class="terminal-prompt win">PS C:\\Lab&gt;</span>
              <input type="text" class="terminal-input" id="cliWinIn" placeholder="Taip arahan PowerShell..." autocomplete="off" />
            </div>
          </div>
          <div class="quick-cmds">
            <button class="chip-cmd" data-wcmd="Get-Location">Get-Location</button>
            <button class="chip-cmd" data-wcmd="Get-Command Get-Service">Get-Command Get-Service</button>
            <button class="chip-cmd" data-wcmd="dir C:\tiada 2> err.txt">dir C:\tiada 2&gt; err.txt</button>
            <button class="chip-cmd" data-wcmd="Get-Content err.txt">Get-Content err.txt</button>
          </div>
        </div>
      </div>
    `;

    const saveAndCheck = () => {
      state.labs.cli = cli;
      if (cli.linuxLookup && cli.linuxStderr && cli.winCmd && cli.winStderr) {
        helpers.completeLab("2.2.1-cli", "Ujian kitaran hayat arahan shell & aliran stderr/stdout berjaya");
      } else {
        helpers.save();
      }
      this.renderTopic221Lab(container, state, helpers);
    };

    const runLinux = (raw) => {
      const cmd = raw.trim();
      if (!cmd) return;
      cli.linuxLog.push(`student@srv-linux:~$ ${cmd}`);
      if (cmd === "which ls") {
        cli.linuxLookup = true;
        cli.lastStage = "Lookup $PATH -> /usr/bin/ls (stdout)";
        cli.linuxLog.push("/usr/bin/ls");
      } else if (cmd === "type cd") {
        cli.linuxLookup = true;
        cli.lastStage = "Lookup Built-in -> cd ialah shell builtin";
        cli.linuxLog.push("cd is a shell builtin");
      } else if (cmd === "pwd") {
        cli.lastStage = "Built-in pwd -> stdout (fd 1)";
        cli.linuxLog.push("/home/student");
      } else if (cmd === "ls /tiada 2> err.txt") {
        cli.linuxStderr = true;
        cli.lastStage = "Execute -> stderr (fd 2) dialihkan ke err.txt";
        cli.linuxLog.push("(Tiada paparan ralat di skrin kerana fd 2 telah dialihkan ke err.txt)");
      } else if (cmd === "cat err.txt") {
        cli.linuxLog.push(cli.linuxStderr ? "ls: cannot access '/tiada': No such file or directory" : "cat: err.txt: No such file or directory");
      } else {
        cli.linuxLog.push(`bash: ${cmd.split(" ")[0]}: arahan tidak ditemui dalam makmal ini.`);
      }
      saveAndCheck();
    };

    const runWin = (raw) => {
      const cmd = raw.trim();
      if (!cmd) return;
      cli.winLog.push(`PS C:\\Lab> ${cmd}`);
      const low = cmd.toLowerCase();
      if (low === "get-location") {
        cli.winCmd = true;
        cli.lastStage = "PowerShell Cmdlet -> stdout";
        cli.winLog.push("Path\n----\nC:\\Lab");
      } else if (low === "get-command get-service") {
        cli.winCmd = true;
        cli.lastStage = "Lookup Cmdlet -> Microsoft.PowerShell.Management";
        cli.winLog.push("CommandType     Name            Version    Source\n-----------     ----            -------    ------\nCmdlet          Get-Service     3.1.0.0    Microsoft.PowerShell.Management");
      } else if (low.includes("2> err.txt")) {
        cli.winStderr = true;
        cli.lastStage = "PowerShell Redirection -> Stream 2 (Error) ke err.txt";
        cli.winLog.push("(Ralat disimpan ke C:\\Lab\\err.txt)");
      } else if (low === "get-content err.txt") {
        cli.winLog.push(cli.winStderr ? "dir : Cannot find path 'C:\\tiada' because it does not exist." : "Fail err.txt tidak wujud.");
      } else {
        cli.winLog.push(`'${cmd}' tidak dikenali dalam simulator ini.`);
      }
      saveAndCheck();
    };

    container.querySelector("#cliLinIn").addEventListener("keydown", (e) => { if (e.key === "Enter") runLinux(e.target.value); });
    container.querySelector("#cliWinIn").addEventListener("keydown", (e) => { if (e.key === "Enter") runWin(e.target.value); });
    container.querySelectorAll("[data-lcmd]").forEach(b => b.addEventListener("click", () => runLinux(b.dataset.lcmd)));
    container.querySelectorAll("[data-wcmd]").forEach(b => b.addEventListener("click", () => runWin(b.dataset.wcmd)));
  },

  // =========================================================
  // LAB 2.2.2: Types of Shell (bash, zsh, sh, cmd, powershell)
  // =========================================================
  renderTopic222Lab(container, state, helpers) {
    const types = state.labs.types || {
      activeShell: "bash",
      testedLinux: false,
      testedCmd: false,
      testedPs: false,
      picks: { s1: "", s2: "", s3: "" },
      picksVerified: false,
      logs: {
        bash: ["GNU bash, version 5.2.21 — Shell lalai Linux."],
        zsh: ["zsh 5.9 (x86_64-ubuntu-linux-gnu) — Menyokong tema & auto-complete pintar."],
        cmd: ["Microsoft Windows [Version 10.0.20348] — CMD berasaskan teks."],
        ps: ["PowerShell 7.4.1 — Paip berasaskan objek .NET."]
      }
    };

    const allDone = types.testedLinux && types.testedCmd && types.testedPs && types.picksVerified;
    const prompts = { bash: "user@linux:~$", zsh: "user@linux %", cmd: "C:\\Windows\\System32>", ps: "PS C:\\Admin>" };
    const quickMap = {
      bash: ["cat /etc/shells", "echo $SHELL"],
      zsh: ["echo $ZSH_VERSION", "cat /etc/shells"],
      cmd: ["ver", "sc query state= all | findstr RUNNING"],
      ps: ["$PSVersionTable.PSVersion", "Get-Service | Where-Object {$_.Status -eq 'Running'}"]
    };

    container.innerHTML = `
      <div class="lab-brief">
        <div class="card-header" style="margin-bottom:4px;">
          <h3 class="card-title">Praktikal 2.2.2: Perbandingan Jenis Shell (Linux &amp; Windows)</h3>
          <span class="badge ${allDone ? "badge-success" : "badge-info"}">${allDone ? "LULUS" : "Sedang Berjalan"}</span>
        </div>
        <p style="margin:0;color:var(--text-secondary);font-size:13.5px;">
          Tukar antara 4 persekitaran shell di bawah untuk melihat perbezaan sintaks teks vs objek .NET, kemudian jawab 3 senario pemilihan shell.
        </p>
        <div class="task-checklist">
          <div class="task-item ${types.testedLinux ? "done" : "pending"}">${types.testedLinux ? "✓" : "○"} Uji shell Linux (<code>cat /etc/shells</code> atau <code>echo $SHELL</code> dalam bash/zsh)</div>
          <div class="task-item ${types.testedCmd ? "done" : "pending"}">${types.testedCmd ? "✓" : "○"} Uji Windows CMD (<code>ver</code> atau tapis teks <code>findstr</code>)</div>
          <div class="task-item ${types.testedPs ? "done" : "pending"}">${types.testedPs ? "✓" : "○"} Uji PowerShell paip objek (<code>Get-Service | Where-Object ...</code>)</div>
          <div class="task-item ${types.picksVerified ? "done" : "pending"}">${types.picksVerified ? "✓" : "○"} Sahkan 3 senario pemilihan jenis shell</div>
        </div>
        ${state.lecturerMode ? `
          <div class="callout lecturer-key" style="margin-top:10px;">
            <strong>Skema Pensyarah:</strong> Senario 1: <code>/bin/sh (POSIX)</code> &bull; Senario 2: <code>PowerShell</code> &bull; Senario 3: <code>zsh / fish</code>
          </div>
        ` : ""}
      </div>

      <div class="card">
        <div class="shell-tabs">
          <button class="shell-tab ${types.activeShell === "bash" ? "active" : ""}" data-sh="bash">Linux: bash</button>
          <button class="shell-tab ${types.activeShell === "zsh" ? "active" : ""}" data-sh="zsh">Linux: zsh</button>
          <button class="shell-tab ${types.activeShell === "cmd" ? "active" : ""}" data-sh="cmd">Windows: cmd.exe</button>
          <button class="shell-tab ${types.activeShell === "ps" ? "active" : ""}" data-sh="ps">Windows: PowerShell</button>
        </div>
        <div class="terminal-box">
          <div class="terminal-header">
            <div class="term-dots"><span class="term-dot r"></span><span class="term-dot y"></span><span class="term-dot g"></span></div>
            <span>Shell Aktif: ${types.activeShell.toUpperCase()}</span>
          </div>
          <div class="terminal-output">${(types.logs[types.activeShell] || []).join("\n")}</div>
          <div class="terminal-input-row">
            <span class="terminal-prompt">${prompts[types.activeShell]}</span>
            <input type="text" class="terminal-input" id="shTypeIn" placeholder="Taip arahan atau klik butang pantas..." autocomplete="off" />
          </div>
        </div>
        <div class="quick-cmds">
          ${quickMap[types.activeShell].map(c => `<button class="chip-cmd" data-scmd="${c}">${c}</button>`).join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Senario Pemilihan Jenis Shell</h3>
          <span class="badge ${types.picksVerified ? "badge-success" : "badge-warning"}">${types.picksVerified ? "Disahkan" : "Belum Disahkan"}</span>
        </div>
        <div class="grid-3">
          <div class="scenario-card">
            <div style="font-weight:700;font-size:13px;margin-bottom:6px;">Senario 1: Skrip Boot POSIX Ringan</div>
            <p style="font-size:12.5px;color:var(--text-secondary);margin-top:0;">Skrip sistem perlu berjalan pantas merentas semua distro Linux/Unix tanpa bergantung pada ciri khas Bash.</p>
            <select id="shS1">
              <option value="">-- Pilih Shell --</option>
              <option value="sh" ${types.picks.s1 === "sh" ? "selected" : ""}>sh (Bourne / POSIX Shell)</option>
              <option value="ps" ${types.picks.s1 === "ps" ? "selected" : ""}>PowerShell</option>
              <option value="cmd" ${types.picks.s1 === "cmd" ? "selected" : ""}>cmd.exe</option>
            </select>
          </div>
          <div class="scenario-card">
            <div style="font-weight:700;font-size:13px;margin-bottom:6px;">Senario 2: Automasi Objek Windows</div>
            <p style="font-size:12.5px;color:var(--text-secondary);margin-top:0;">Pentadbir ingin menapis perkhidmatan Windows menggunakan objek .NET dan mengeksportnya terus ke CSV.</p>
            <select id="shS2">
              <option value="">-- Pilih Shell --</option>
              <option value="cmd" ${types.picks.s2 === "cmd" ? "selected" : ""}>cmd.exe</option>
              <option value="ps" ${types.picks.s2 === "ps" ? "selected" : ""}>Windows PowerShell / pwsh</option>
              <option value="sh" ${types.picks.s2 === "sh" ? "selected" : ""}>/bin/sh</option>
            </select>
          </div>
          <div class="scenario-card">
            <div style="font-weight:700;font-size:13px;margin-bottom:6px;">Senario 3: Shell Interaktif Moden</div>
            <p style="font-size:12.5px;color:var(--text-secondary);margin-top:0;">Pembangun mahukan shell Linux/macOS dengan pelengkapan automatik pintar, pembetulan ejaan dan sokongan tema Oh My Zsh.</p>
            <select id="shS3">
              <option value="">-- Pilih Shell --</option>
              <option value="zsh" ${types.picks.s3 === "zsh" ? "selected" : ""}>zsh (Z Shell)</option>
              <option value="cmd" ${types.picks.s3 === "cmd" ? "selected" : ""}>cmd.exe</option>
              <option value="sh" ${types.picks.s3 === "sh" ? "selected" : ""}>Bourne Shell (sh)</option>
            </select>
          </div>
        </div>
        <button class="btn-primary" id="verifyShBtn" style="margin-top:10px;">Semak &amp; Sahkan Pemilihan</button>
      </div>
    `;

    const saveAndCheck = () => {
      state.labs.types = types;
      if (types.testedLinux && types.testedCmd && types.testedPs && types.picksVerified) {
        helpers.completeLab("2.2.2-types", "Perbandingan bash, zsh, cmd.exe & PowerShell serta pemilihan senario selesai");
      } else {
        helpers.save();
      }
      this.renderTopic222Lab(container, state, helpers);
    };

    container.querySelectorAll("[data-sh]").forEach(b => b.addEventListener("click", () => {
      types.activeShell = b.dataset.sh;
      saveAndCheck();
    }));

    const runCmd = (raw) => {
      const cmd = raw.trim();
      if (!cmd) return;
      const sh = types.activeShell;
      types.logs[sh].push(`${prompts[sh]} ${cmd}`);
      if (sh === "bash" || sh === "zsh") {
        types.testedLinux = true;
        if (cmd === "cat /etc/shells") {
          types.logs[sh].push("/bin/sh\n/bin/bash\n/usr/bin/zsh\n/usr/bin/fish");
        } else if (cmd === "echo $SHELL") {
          types.logs[sh].push(`/bin/${sh}`);
        } else if (cmd === "echo $ZSH_VERSION") {
          types.logs[sh].push("5.9");
        } else {
          types.logs[sh].push(`Output (${sh}): '${cmd}' dilaksanakan.`);
        }
      } else if (sh === "cmd") {
        types.testedCmd = true;
        if (cmd.toLowerCase() === "ver") {
          types.logs[sh].push("Microsoft Windows [Version 10.0.20348.2159]");
        } else if (cmd.toLowerCase().includes("sc query")) {
          types.logs[sh].push("STATE              : 4  RUNNING  (Teks biasa)");
        } else {
          types.logs[sh].push(`CMD: '${cmd}' dilaksanakan.`);
        }
      } else if (sh === "ps") {
        types.testedPs = true;
        if (cmd.includes("PSVersionTable")) {
          types.logs[sh].push("Major  Minor  Patch\n-----  -----  -----\n7      4      1");
        } else if (cmd.toLowerCase().includes("get-service")) {
          types.logs[sh].push("Status   Name               DisplayName\n------   ----               -----------\nRunning  Dnscache           DNS Client\nRunning  W32Time            Windows Time");
        } else {
          types.logs[sh].push(`PS: '${cmd}' dilaksanakan.`);
        }
      }
      saveAndCheck();
    };

    container.querySelector("#shTypeIn").addEventListener("keydown", (e) => { if (e.key === "Enter") runCmd(e.target.value); });
    container.querySelectorAll("[data-scmd]").forEach(b => b.addEventListener("click", () => runCmd(b.dataset.scmd)));

    container.querySelector("#verifyShBtn").addEventListener("click", () => {
      types.picks.s1 = container.querySelector("#shS1").value;
      types.picks.s2 = container.querySelector("#shS2").value;
      types.picks.s3 = container.querySelector("#shS3").value;
      if (types.picks.s1 === "sh" && types.picks.s2 === "ps" && types.picks.s3 === "zsh") {
        types.picksVerified = true;
        helpers.toast("Semua pilihan jenis shell tepat!");
      } else {
        types.picksVerified = false;
        helpers.toast("Semak semula jawapan senario anda.");
      }
      saveAndCheck();
    });
  },

  // =========================================================
  // LAB 2.2.3: Shell Environmental Files
  // =========================================================
  renderTopic223Lab(container, state, helpers) {
    const ef = state.labs.envfiles || {
      bashrcText: "# ~/.bashrc: dilaksanakan untuk interactive non-login shell\nexport EDITOR=nano\n# Tambah baris export LAB_ENV=\"aktif\" atau alias di bawah:\n",
      inspectedGlobal: false,
      sourcedBashrc: false,
      checkedWinProfile: false,
      termLog: [
        "Semak fail persekitaran global (/etc/profile), sunting ~/.bashrc, dan jalankan 'source ~/.bashrc'.",
        "Untuk Windows PowerShell, jalankan 'Test-Path $PROFILE' dan '. $PROFILE'."
      ]
    };

    const hasCustomLine = ef.bashrcText.includes("export ") && (ef.bashrcText.includes("LAB_ENV") || ef.bashrcText.includes("alias "));
    const allDone = ef.inspectedGlobal && hasCustomLine && ef.sourcedBashrc && ef.checkedWinProfile;

    container.innerHTML = `
      <div class="lab-brief">
        <div class="card-header" style="margin-bottom:4px;">
          <h3 class="card-title">Praktikal 2.2.3: Fail Persekitaran Shell (~/.bashrc, /etc/profile &amp; $PROFILE)</h3>
          <span class="badge ${allDone ? "badge-success" : "badge-info"}">${allDone ? "LULUS" : "Sedang Berjalan"}</span>
        </div>
        <p style="margin:0;color:var(--text-secondary);font-size:13.5px;">
          Periksa fail permulaan global, sunting fail <code>~/.bashrc</code> untuk menambah tetapan <code>LAB_ENV</code> atau <code>alias</code>, muatkan semula dengan <code>source ~/.bashrc</code>, dan semak PowerShell <code>$PROFILE</code>.
        </p>
        <div class="task-checklist">
          <div class="task-item ${ef.inspectedGlobal ? "done" : "pending"}">${ef.inspectedGlobal ? "✓" : "○"} Semak fail global dengan <code>cat /etc/profile</code></div>
          <div class="task-item ${hasCustomLine ? "done" : "pending"}">${hasCustomLine ? "✓" : "○"} Tambah <code>export LAB_ENV="aktif"</code> atau <code>alias</code> dalam editor <code>~/.bashrc</code> &amp; simpan</div>
          <div class="task-item ${ef.sourcedBashrc ? "done" : "pending"}">${ef.sourcedBashrc ? "✓" : "○"} Muat semula konfigurasi menggunakan <code>source ~/.bashrc</code></div>
          <div class="task-item ${ef.checkedWinProfile ? "done" : "pending"}">${ef.checkedWinProfile ? "✓" : "○"} Semak fail profil Windows PowerShell (<code>Test-Path $PROFILE</code>)</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Editor Fail: ~/.bashrc</h3>
            <button class="btn-success btn-sm" id="saveBashrcBtn">Simpan ~/.bashrc</button>
          </div>
          <textarea class="env-editor" id="bashrcEditor">${ef.bashrcText}</textarea>
          <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-secondary btn-sm" id="insertSampleEnvBtn">+ Sisip Contoh (export LAB_ENV="aktif")</button>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Terminal Ujian Fail Persekitaran</h3>
          </div>
          <div class="terminal-box">
            <div class="terminal-header">
              <div class="term-dots"><span class="term-dot r"></span><span class="term-dot y"></span><span class="term-dot g"></span></div>
              <span>Shell Configuration Tester</span>
            </div>
            <div class="terminal-output">${ef.termLog.join("\n")}</div>
            <div class="terminal-input-row">
              <span class="terminal-prompt">$</span>
              <input type="text" class="terminal-input" id="efTermIn" placeholder="Taip arahan..." autocomplete="off" />
            </div>
          </div>
          <div class="quick-cmds">
            <button class="chip-cmd" data-ecmd="cat /etc/profile">cat /etc/profile</button>
            <button class="chip-cmd" data-ecmd="source ~/.bashrc">source ~/.bashrc</button>
            <button class="chip-cmd" data-ecmd="echo $LAB_ENV">echo $LAB_ENV</button>
            <button class="chip-cmd" data-ecmd="Test-Path $PROFILE">Test-Path $PROFILE</button>
            <button class="chip-cmd" data-ecmd=". $PROFILE">. $PROFILE</button>
          </div>
        </div>
      </div>
    `;

    const saveAndCheck = () => {
      state.labs.envfiles = ef;
      const validEdit = ef.bashrcText.includes("export ") && (ef.bashrcText.includes("LAB_ENV") || ef.bashrcText.includes("alias "));
      if (ef.inspectedGlobal && validEdit && ef.sourcedBashrc && ef.checkedWinProfile) {
        helpers.completeLab("2.2.3-envfiles", "Penyuntingan ~/.bashrc, source reload & semakan PowerShell $PROFILE berjaya");
      } else {
        helpers.save();
      }
      this.renderTopic223Lab(container, state, helpers);
    };

    container.querySelector("#insertSampleEnvBtn").addEventListener("click", () => {
      const ta = container.querySelector("#bashrcEditor");
      if (!ta.value.includes('LAB_ENV="aktif"')) {
        ta.value = ta.value.trimEnd() + '\nexport LAB_ENV="aktif"\nalias ll="ls -la"\n';
      }
    });

    container.querySelector("#saveBashrcBtn").addEventListener("click", () => {
      ef.bashrcText = container.querySelector("#bashrcEditor").value;
      helpers.toast("Fail ~/.bashrc disimpan! Sekarang jalankan 'source ~/.bashrc'.");
      saveAndCheck();
    });

    const runCmd = (raw) => {
      const cmd = raw.trim();
      if (!cmd) return;
      ef.termLog.push(`$ ${cmd}`);
      if (cmd === "cat /etc/profile") {
        ef.inspectedGlobal = true;
        ef.termLog.push("# /etc/profile: system-wide .profile for Bourne-compatible shells\nexport PATH=\"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin\"");
      } else if (cmd === "source ~/.bashrc" || cmd === ". ~/.bashrc") {
        ef.bashrcText = container.querySelector("#bashrcEditor").value;
        ef.sourcedBashrc = true;
        ef.termLog.push("~/.bashrc berjaya dimuatkan semula ke dalam sesi shell semasa.");
      } else if (cmd === "echo $LAB_ENV") {
        ef.termLog.push(ef.sourcedBashrc && ef.bashrcText.includes("LAB_ENV") ? "aktif" : "(kosong — pastikan export LAB_ENV disimpan & source ~/.bashrc dijalankan)");
      } else if (cmd === "Test-Path $PROFILE") {
        ef.checkedWinProfile = true;
        ef.termLog.push("True  (C:\\Users\\Admin\\Documents\\PowerShell\\Microsoft.PowerShell_profile.ps1)");
      } else if (cmd === ". $PROFILE") {
        ef.checkedWinProfile = true;
        ef.termLog.push("PowerShell $PROFILE berjaya dimuatkan semula.");
      } else {
        ef.termLog.push(`Arahan '${cmd}' tidak disokong dalam simulator ini.`);
      }
      saveAndCheck();
    };

    container.querySelector("#efTermIn").addEventListener("keydown", (e) => { if (e.key === "Enter") runCmd(e.target.value); });
    container.querySelectorAll("[data-ecmd]").forEach(b => b.addEventListener("click", () => runCmd(b.dataset.ecmd)));
  },

  // =========================================================
  // LAB 2.2.4: Shell Metacharacters Sandbox
  // =========================================================
  renderTopic224Lab(container, state, helpers) {
    const meta = state.labs.meta || {
      wildcardOk: false,
      pipeRedirectOk: false,
      chainOk: false,
      quoteOk: false,
      termLog: [
        "Direktori /lab mengandungi: app1.log  app2.log  server.log  config.yaml  users.txt",
        "Uji metacharacters: wildcard (*, ?), pipe (|), redirection (>), chaining (&&, ||), dan quoting (' vs \")."
      ]
    };

    const allDone = meta.wildcardOk && meta.pipeRedirectOk && meta.chainOk && meta.quoteOk;

    container.innerHTML = `
      <div class="lab-brief">
        <div class="card-header" style="margin-bottom:4px;">
          <h3 class="card-title">Praktikal 2.2.4: Makmal Penguasaan Shell Metacharacters</h3>
          <span class="badge ${allDone ? "badge-success" : "badge-info"}">${allDone ? "LULUS" : "Sedang Berjalan"}</span>
        </div>
        <p style="margin:0;color:var(--text-secondary);font-size:13.5px;">
          Laksanakan keempat-empat kategori metacharacters dalam terminal sandbox di bawah untuk melihat bagaimana shell memproses aksara khas.
        </p>
        <div class="task-checklist">
          <div class="task-item ${meta.wildcardOk ? "done" : "pending"}">${meta.wildcardOk ? "✓" : "○"} Wildcard: <code>ls *.log</code> atau <code>ls app?.log</code></div>
          <div class="task-item ${meta.pipeRedirectOk ? "done" : "pending"}">${meta.pipeRedirectOk ? "✓" : "○"} Pipe &amp; Redirection: <code>cat users.txt | grep admin &gt; admins.txt</code></div>
          <div class="task-item ${meta.chainOk ? "done" : "pending"}">${meta.chainOk ? "✓" : "○"} Command Chaining: <code>mkdir backup &amp;&amp; echo "Siap"</code> atau <code>ls /tiada || echo "Ralat"</code></div>
          <div class="task-item ${meta.quoteOk ? "done" : "pending"}">${meta.quoteOk ? "✓" : "○"} Quoting: Uji perbezaan <code>echo "$USER"</code> dan <code>echo '$USER'</code></div>
        </div>
      </div>

      <div class="card">
        <div class="terminal-box">
          <div class="terminal-header">
            <div class="term-dots"><span class="term-dot r"></span><span class="term-dot y"></span><span class="term-dot g"></span></div>
            <span>student@lab-meta:/lab</span>
          </div>
          <div class="terminal-output">${meta.termLog.join("\n")}</div>
          <div class="terminal-input-row">
            <span class="terminal-prompt">student@lab-meta:/lab$</span>
            <input type="text" class="terminal-input" id="metaIn" placeholder="Taip arahan metacharacter..." autocomplete="off" />
          </div>
        </div>
        <div class="quick-cmds">
          <button class="chip-cmd" data-mcmd="ls *.log">ls *.log</button>
          <button class="chip-cmd" data-mcmd="ls app?.log">ls app?.log</button>
          <button class="chip-cmd" data-mcmd="cat users.txt | grep admin > admins.txt">cat users.txt | grep admin &gt; admins.txt</button>
          <button class="chip-cmd" data-mcmd='mkdir backup && echo "Siap"'>mkdir backup &amp;&amp; echo "Siap"</button>
          <button class="chip-cmd" data-mcmd='ls /tiada || echo "Ralat"'>ls /tiada || echo "Ralat"</button>
          <button class="chip-cmd" data-mcmd='echo "$USER"'>echo "$USER"</button>
          <button class="chip-cmd" data-mcmd="echo '$USER'">echo '$USER'</button>
        </div>
      </div>
    `;

    const saveAndCheck = () => {
      state.labs.meta = meta;
      if (meta.wildcardOk && meta.pipeRedirectOk && meta.chainOk && meta.quoteOk) {
        helpers.completeLab("2.2.4-meta", "Pengujian wildcard, pipe/redirection, chaining &&/|| dan quoting selesai");
      } else {
        helpers.save();
      }
      this.renderTopic224Lab(container, state, helpers);
    };

    const runCmd = (raw) => {
      const cmd = raw.trim();
      if (!cmd) return;
      meta.termLog.push(`student@lab-meta:/lab$ ${cmd}`);
      if (cmd === "ls *.log") {
        meta.wildcardOk = true;
        meta.termLog.push("app1.log  app2.log  server.log");
      } else if (cmd === "ls app?.log") {
        meta.wildcardOk = true;
        meta.termLog.push("app1.log  app2.log");
      } else if (cmd === "cat users.txt | grep admin > admins.txt") {
        meta.pipeRedirectOk = true;
        meta.termLog.push("(Output ditapis oleh grep 'admin' dan ditulis ke admins.txt)");
      } else if (cmd.includes("&&")) {
        meta.chainOk = true;
        meta.termLog.push("Siap  (Arahan kiri berjaya, maka arahan kanan dilaksanakan)");
      } else if (cmd.includes("||")) {
        meta.chainOk = true;
        meta.termLog.push("ls: cannot access '/tiada': No such file or directory\nRalat  (Arahan kiri gagal, maka fallback || dilaksanakan)");
      } else if (cmd === 'echo "$USER"') {
        meta.quoteOk = true;
        meta.termLog.push("student  (Petikan berganda membenarkan pengembangan $USER)");
      } else if (cmd === "echo '$USER'") {
        meta.quoteOk = true;
        meta.termLog.push("$USER  (Petikan tunggal mengekalkan teks literal)");
      } else {
        meta.termLog.push(`Arahan '${cmd}' tidak dikenali dalam sandbox ini.`);
      }
      saveAndCheck();
    };

    container.querySelector("#metaIn").addEventListener("keydown", (e) => { if (e.key === "Enter") runCmd(e.target.value); });
    container.querySelectorAll("[data-mcmd]").forEach(b => b.addEventListener("click", () => runCmd(b.dataset.mcmd)));
  },

  // =========================================================
  // LAB 2.2.5: Variables & Aliases (Linux & Windows)
  // =========================================================
  renderTopic225Lab(container, state, helpers) {
    const va = state.labs.vars || {
      linuxEnv: false,
      linuxExport: false,
      linuxAlias: false,
      winEnv: false,
      winAlias: false,
      exportedVal: "",
      aliasSet: false,
      winEnvVal: "",
      winAliasSet: false,
      linuxLog: [
        "Uji pemboleh ubah & alias Linux: printenv USER, echo $PATH, export LAB_MODE=\"prod\", alias ll='ls -la'"
      ],
      winLog: [
        "Uji pemboleh ubah & alias PowerShell: $env:USERNAME, $env:APP_ENV = \"staging\", Get-Alias ls, Set-Alias myinfo Get-ComputerInfo"
      ]
    };

    const allDone = va.linuxEnv && va.linuxExport && va.linuxAlias && va.winEnv && va.winAlias;

    container.innerHTML = `
      <div class="lab-brief">
        <div class="card-header" style="margin-bottom:4px;">
          <h3 class="card-title">Praktikal 2.2.5: Pemboleh Ubah Persekitaran &amp; Alias (Linux &amp; Windows)</h3>
          <span class="badge ${allDone ? "badge-success" : "badge-info"}">${allDone ? "LULUS" : "Sedang Berjalan"}</span>
        </div>
        <p style="margin:0;color:var(--text-secondary);font-size:13.5px;">
          Papar pemboleh ubah sistem, cipta pemboleh ubah persekitaran baharu, dan bina alias dalam Linux Bash serta Windows PowerShell.
        </p>
        <div class="task-checklist">
          <div class="task-item ${va.linuxEnv ? "done" : "pending"}">${va.linuxEnv ? "✓" : "○"} Linux: Papar pemboleh ubah (<code>printenv USER</code> atau <code>echo $PATH</code>)</div>
          <div class="task-item ${va.linuxExport ? "done" : "pending"}">${va.linuxExport ? "✓" : "○"} Linux: Eksport pemboleh ubah (<code>export LAB_MODE="prod"</code>)</div>
          <div class="task-item ${va.linuxAlias ? "done" : "pending"}">${va.linuxAlias ? "✓" : "○"} Linux: Cipta alias (<code>alias ll='ls -la'</code>) &amp; uji <code>ll</code></div>
          <div class="task-item ${va.winEnv ? "done" : "pending"}">${va.winEnv ? "✓" : "○"} Windows: Papar &amp; tetapkan env var (<code>$env:USERNAME</code> / <code>$env:APP_ENV = "staging"</code>)</div>
          <div class="task-item ${va.winAlias ? "done" : "pending"}">${va.winAlias ? "✓" : "○"} Windows: Semak &amp; cipta alias (<code>Get-Alias ls</code> / <code>Set-Alias myinfo Get-ComputerInfo</code>)</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card" style="padding:12px;">
          <div class="card-header" style="margin-bottom:8px;">
            <span class="badge badge-linux">Linux Bash</span>
          </div>
          <div class="terminal-box">
            <div class="terminal-header">
              <div class="term-dots"><span class="term-dot r"></span><span class="term-dot y"></span><span class="term-dot g"></span></div>
              <span>student@srv-linux:~</span>
            </div>
            <div class="terminal-output">${va.linuxLog.join("\n")}</div>
            <div class="terminal-input-row">
              <span class="terminal-prompt">student@srv-linux:~$</span>
              <input type="text" class="terminal-input" id="vaLinIn" placeholder="Taip arahan Linux..." autocomplete="off" />
            </div>
          </div>
          <div class="quick-cmds">
            <button class="chip-cmd" data-lcmd="printenv USER">printenv USER</button>
            <button class="chip-cmd" data-lcmd="echo $PATH">echo $PATH</button>
            <button class="chip-cmd" data-lcmd='export LAB_MODE="prod"'>export LAB_MODE="prod"</button>
            <button class="chip-cmd" data-lcmd="alias ll='ls -la'">alias ll='ls -la'</button>
            <button class="chip-cmd" data-lcmd="ll">ll</button>
          </div>
        </div>

        <div class="card" style="padding:12px;">
          <div class="card-header" style="margin-bottom:8px;">
            <span class="badge badge-windows">Windows PowerShell</span>
          </div>
          <div class="terminal-box">
            <div class="terminal-header">
              <div class="term-dots"><span class="term-dot r"></span><span class="term-dot y"></span><span class="term-dot g"></span></div>
              <span>Windows PowerShell</span>
            </div>
            <div class="terminal-output">${va.winLog.join("\n")}</div>
            <div class="terminal-input-row">
              <span class="terminal-prompt win">PS C:\\Admin&gt;</span>
              <input type="text" class="terminal-input" id="vaWinIn" placeholder="Taip arahan PowerShell..." autocomplete="off" />
            </div>
          </div>
          <div class="quick-cmds">
            <button class="chip-cmd" data-wcmd="$env:USERNAME">$env:USERNAME</button>
            <button class="chip-cmd" data-wcmd='$env:APP_ENV = "staging"'>$env:APP_ENV = "staging"</button>
            <button class="chip-cmd" data-wcmd="Get-Alias ls">Get-Alias ls</button>
            <button class="chip-cmd" data-wcmd="Set-Alias myinfo Get-ComputerInfo">Set-Alias myinfo Get-ComputerInfo</button>
          </div>
        </div>
      </div>
    `;

    const saveAndCheck = () => {
      state.labs.vars = va;
      if (va.linuxEnv && va.linuxExport && va.linuxAlias && va.winEnv && va.winAlias) {
        helpers.completeLab("2.2.5-vars", "Pengurusan pemboleh ubah persekitaran & alias Linux + Windows PowerShell selesai");
      } else {
        helpers.save();
      }
      this.renderTopic225Lab(container, state, helpers);
    };

    const runLinux = (raw) => {
      const cmd = raw.trim();
      if (!cmd) return;
      va.linuxLog.push(`student@srv-linux:~$ ${cmd}`);
      if (cmd === "printenv USER") {
        va.linuxEnv = true;
        va.linuxLog.push("student");
      } else if (cmd === "echo $PATH") {
        va.linuxEnv = true;
        va.linuxLog.push("/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin");
      } else if (cmd.startsWith("export ")) {
        va.linuxExport = true;
        va.exportedVal = cmd;
        va.linuxLog.push(`Pemboleh ubah dieksport ke persekitaran proses anak.`);
      } else if (cmd.startsWith("alias ll=")) {
        va.aliasSet = true;
        va.linuxLog.push("Alias 'll' didaftarkan. Taip 'll' untuk menguji.");
      } else if (cmd === "ll") {
        if (va.aliasSet) {
          va.linuxAlias = true;
          va.linuxLog.push("drwxr-xr-x 4 student student 4096 Dec 1 10:30 .\n-rw-r--r-- 1 student student  220 Dec 1 10:00 .bashrc");
        } else {
          va.linuxLog.push("bash: ll: command not found (Cipta alias dahulu dengan: alias ll='ls -la')");
        }
      } else {
        va.linuxLog.push(`bash: ${cmd.split(" ")[0]}: arahan tidak ditemui dalam simulator ini.`);
      }
      saveAndCheck();
    };

    const runWin = (raw) => {
      const cmd = raw.trim();
      if (!cmd) return;
      va.winLog.push(`PS C:\\Admin> ${cmd}`);
      const low = cmd.toLowerCase();
      if (low === "$env:username") {
        va.winEnv = true;
        va.winLog.push("Admin");
      } else if (low.startsWith("$env:app_env")) {
        va.winEnv = true;
        va.winEnvVal = "staging";
        va.winLog.push("Pemboleh ubah $env:APP_ENV ditetapkan kepada 'staging'.");
      } else if (low === "get-alias ls") {
        va.winAlias = true;
        va.winLog.push("CommandType     Name\n-----------     ----\nAlias           ls -> Get-ChildItem");
      } else if (low.startsWith("set-alias myinfo")) {
        va.winAlias = true;
        va.winAliasSet = true;
        va.winLog.push("Alias 'myinfo -> Get-ComputerInfo' berjaya dicipta.");
      } else {
        va.winLog.push(`'${cmd}' tidak dikenali dalam simulator ini.`);
      }
      saveAndCheck();
    };

    container.querySelector("#vaLinIn").addEventListener("keydown", (e) => { if (e.key === "Enter") runLinux(e.target.value); });
    container.querySelector("#vaWinIn").addEventListener("keydown", (e) => { if (e.key === "Enter") runWin(e.target.value); });
    container.querySelectorAll("[data-lcmd]").forEach(b => b.addEventListener("click", () => runLinux(b.dataset.lcmd)));
    container.querySelectorAll("[data-wcmd]").forEach(b => b.addEventListener("click", () => runWin(b.dataset.wcmd)));
  }
};

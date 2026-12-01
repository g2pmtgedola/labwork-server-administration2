// Data Teras Platform: Teori Silibus 2.0 (Desktop Environment & Shells) & Bank Soalan Kuiz

window.PLATFORM_DATA = {
  topics: {
    "topic-2-1-1": {
      code: "2.1.1",
      title: "Display the Windowing System (Linux & Windows)",
      breadcrumb: "2.0 > 2.1 Desktop Environment > 2.1.1",
      objectives: [
        "Memahami fungsi Windowing System / Display Server dalam mengurus paparan grafik dan peranti input.",
        "Membezakan seni bina X11 (X.Org) dan Wayland dalam sistem operasi Linux.",
        "Mengenal pasti seni bina Desktop Window Manager (DWM) serta WDDM dalam sistem operasi Windows."
      ],
      theoryHtml: `
        <div class="card theory-block">
          <h3>a. Apa itu Windowing System (Display Server)?</h3>
          <p><strong>Windowing System</strong> ialah lapisan perisian yang menguruskan paparan grafik pada skrin, melukis tetingkap aplikasi, serta menyalurkan input daripada papan kekunci dan tetikus kepada aplikasi yang betul. Ia bertindak sebagai jambatan antara <em>Kernel/GPU Driver</em> dan <em>Aplikasi GUI</em>.</p>
          <div class="arch-compare">
            <div class="stack-col">
              <div style="text-align:center;font-weight:700;font-size:13px;margin-bottom:4px;">Linux: X11 (X.Org Server)</div>
              <div class="stack-layer layer-app">Aplikasi GUI (X Client)</div>
              <div class="stack-layer layer-vm">Window Manager (Mutter / KWin)</div>
              <div class="stack-layer layer-hyp">X Server (Protokol X11)</div>
              <div class="stack-layer layer-hw">Linux Kernel (DRM/KMS) &amp; GPU</div>
              <div style="font-size:11.5px;color:var(--text-secondary);margin-top:4px;">Model Client-Server; menyokong X11 Forwarding rangkaian, tetapi seni bina lama kurang pengasingan keselamatan.</div>
            </div>
            <div class="stack-col">
              <div style="text-align:center;font-weight:700;font-size:13px;margin-bottom:4px;">Linux: Wayland (Moden)</div>
              <div class="stack-layer layer-app">Aplikasi GUI (Wayland Client)</div>
              <div class="stack-layer layer-hyp">Wayland Compositor (Mutter / KWin)</div>
              <div class="stack-layer layer-hw">Linux Kernel (DRM/KMS/libinput)</div>
              <div style="font-size:11.5px;color:var(--text-secondary);margin-top:4px;">Display server &amp; compositor digabung. Lebih pantas, bebas screen-tearing &amp; pengasingan keselamatan lebih ketat.</div>
            </div>
            <div class="stack-col">
              <div style="text-align:center;font-weight:700;font-size:13px;margin-bottom:4px;">Windows: DWM &amp; WDDM</div>
              <div class="stack-layer layer-app">Aplikasi Win32 / UWP / Fluent</div>
              <div class="stack-layer layer-hyp">DWM (dwm.exe) + DirectComposition</div>
              <div class="stack-layer layer-os">Win32k.sys / DirectX / GDI</div>
              <div class="stack-layer layer-hw">WDDM Driver &amp; GPU</div>
              <div style="font-size:11.5px;color:var(--text-secondary);margin-top:4px;">Setiap tetingkap dirender ke penimbal GPU berasingan dan digabung oleh <code>dwm.exe</code>.</div>
            </div>
          </div>
        </div>

        <div class="card theory-block">
          <h3>b. Perbandingan X11 vs Wayland vs Windows DWM</h3>
          <table class="data-table">
            <thead>
              <tr>
                <th>Aspek</th>
                <th>Linux X11 (X.Org)</th>
                <th>Linux Wayland</th>
                <th>Windows DWM (dwm.exe)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Seni Bina</strong></td>
                <td>Client-Server berasingan (X Server + Compositor luaran)</td>
                <td>Compositor bertindak terus sebagai Display Server</td>
                <td>Compositing Window Manager bersepadu dengan Kernel Win32k</td>
              </tr>
              <tr>
                <td><strong>Keselamatan</strong></td>
                <td>Rendah (aplikasi boleh intip input/skrin aplikasi lain)</td>
                <td>Tinggi (setiap aplikasi diasingkan dalam ruang sendiri)</td>
                <td>Tinggi (pengasingan sesi &amp; UAC / Desktop Isolation)</td>
              </tr>
              <tr>
                <td><strong>Sokongan Rangkaian</strong></td>
                <td>Asli melalui <code>ssh -X</code> (X11 Forwarding)</td>
                <td>Melalui protokol luaran (RDP / VNC / PipeWire)</td>
                <td>Melalui Remote Desktop Protocol (RDP)</td>
              </tr>
              <tr>
                <td><strong>Arahan Semakan</strong></td>
                <td><code>echo $XDG_SESSION_TYPE</code> &rarr; <code>x11</code>, <code>echo $DISPLAY</code></td>
                <td><code>echo $XDG_SESSION_TYPE</code> &rarr; <code>wayland</code></td>
                <td><code>Get-Process dwm</code> / <code>Get-CimInstance Win32_VideoController</code></td>
              </tr>
            </tbody>
          </table>
          <div class="callout">
            <strong>Nota Keserasian:</strong> Dalam Linux moden (Ubuntu, Fedora, RHEL), aplikasi lama yang hanya menyokong X11 masih boleh dijalankan di bawah Wayland menggunakan lapisan keserasian bernama <strong>XWayland</strong>.
          </div>
        </div>
      `
    },

    "topic-2-1-2": {
      code: "2.1.2",
      title: "Display Window Manager and Desktop Environment",
      breadcrumb: "2.0 > 2.1 Desktop Environment > 2.1.2",
      objectives: [
        "Membezakan peranan Window Manager (WM) dengan Desktop Environment (DE).",
        "Mengenal pasti jenis Window Manager (Stacking/Floating vs Tiling vs Compositing).",
        "Membandingkan Desktop Environment utama dalam Linux (GNOME, KDE Plasma, XFCE) dan Windows (Windows Shell / Server Core vs Desktop Experience)."
      ],
      theoryHtml: `
        <div class="card theory-block">
          <h3>a. Window Manager (WM) vs Desktop Environment (DE)</h3>
          <div class="grid-2">
            <div>
              <h4 style="margin-top:0;color:var(--accent);">Window Manager (WM)</h4>
              <p><strong>Window Manager</strong> ialah komponen khusus yang mengawal <em>kedudukan, saiz, sempadan (border), butang tutup/minimum, fokus, dan susunan tetingkap</em> pada skrin.</p>
              <ul>
                <li><strong>Stacking / Floating WM:</strong> Tetingkap boleh bertindih bebas seperti kertas di atas meja (cth: <em>Mutter, KWin, Openbox, Xfwm4</em>).</li>
                <li><strong>Tiling WM:</strong> Tetingkap disusun secara grid tanpa bertindih untuk kecekapan papan kekunci (cth: <em>i3wm, Sway, bspwm</em>).</li>
              </ul>
            </div>
            <div>
              <h4 style="margin-top:0;color:var(--accent);">Desktop Environment (DE)</h4>
              <p><strong>Desktop Environment</strong> ialah pakej lengkap antara muka pengguna grafik (GUI) yang menggabungkan <strong>Window Manager + Panel/Taskbar + Pengurus Fail + Tetapan Sistem + Aplikasi Asas</strong> menjadi satu ekosistem seragam.</p>
              <ul>
                <li>Dalam <strong>Linux</strong>, pengguna bebas memilih atau menukar DE mengikut keperluan sumber (RAM/CPU) dan aliran kerja.</li>
                <li>Dalam <strong>Windows</strong>, DE adalah bersepadu dan seragam (<code>explorer.exe</code> + <code>dwm.exe</code>), manakala Windows Server menawarkan pilihan <em>Server Core</em> (tanpa GUI) atau <em>Desktop Experience</em>.</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="card theory-block">
          <h3>b. Perbandingan Desktop Environment Linux &amp; Windows</h3>
          <table class="data-table">
            <thead>
              <tr>
                <th>Persekitaran</th>
                <th>OS / Toolkit</th>
                <th>Window Manager</th>
                <th>Penggunaan Sumber &amp; Kegunaan Lazim</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>GNOME</strong></td>
                <td>Linux (GTK)</td>
                <td>Mutter</td>
                <td>Sederhana-Tinggi; DE lalai Ubuntu, Fedora &amp; RHEL. Moden, ringkas &amp; fokus produktiviti.</td>
              </tr>
              <tr>
                <td><strong>KDE Plasma</strong></td>
                <td>Linux (Qt)</td>
                <td>KWin</td>
                <td>Sederhana; sangat fleksibel dan boleh diubah suai (mirip susun atur Windows).</td>
              </tr>
              <tr>
                <td><strong>XFCE / LXQt</strong></td>
                <td>Linux (GTK / Qt)</td>
                <td>Xfwm4 / Openbox</td>
                <td>Ringan (<em>Lightweight</em>); sesuai untuk pelayan lama, VM RAM rendah &amp; VDI.</td>
              </tr>
              <tr>
                <td><strong>i3wm / Sway</strong></td>
                <td>Linux (WM Sahaja)</td>
                <td>i3 (X11) / Sway (Wayland)</td>
                <td>Sangat ringan; <em>Tiling WM</em> digemari pentadbir sistem untuk terminal berbilang.</td>
              </tr>
              <tr>
                <td><strong>Windows Shell</strong></td>
                <td>Windows 10/11 &amp; Server DE</td>
                <td>DWM (<code>dwm.exe</code>)</td>
                <td>Sederhana-Tinggi; antara muka piawai korporat, menyokong snap layout &amp; Active Directory GUI.</td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    },

    "topic-2-1-3": {
      code: "2.1.3",
      title: "Show Desktop Environment Components and Features",
      breadcrumb: "2.0 > 2.1 Desktop Environment > 2.1.3",
      objectives: [
        "Mengenal pasti komponen teras di dalam sesuatu Desktop Environment.",
        "Membandingkan komponen setara antara Linux Desktop (GNOME/KDE) dan Windows Desktop.",
        "Mengetahui arahan CLI untuk melancarkan atau menyemak komponen DE secara pantas."
      ],
      theoryHtml: `
        <div class="card theory-block">
          <h3>a. Komponen Utama &amp; Ciri Desktop Environment</h3>
          <p>Walaupun rupa bentuk berbeza, hampir semua Desktop Environment moden di Linux dan Windows berkongsi komponen teras yang sama bagi memudahkan pentadbiran sistem:</p>
          <table class="data-table">
            <thead>
              <tr>
                <th>Komponen</th>
                <th>Fungsi Utama</th>
                <th>Contoh dalam Linux (GNOME / KDE)</th>
                <th>Contoh dalam Windows</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Display Manager / Logon</strong></td>
                <td>Skrin log masuk grafik &amp; pengesahan sesi pengguna</td>
                <td>GDM (GNOME), SDDM (KDE), LightDM</td>
                <td>Winlogon &amp; LogonUI (<code>LogonUI.exe</code>)</td>
              </tr>
              <tr>
                <td><strong>Panel / Taskbar &amp; Dock</strong></td>
                <td>Memaparkan aplikasi aktif, jam, status rangkaian &amp; pintasan</td>
                <td>GNOME Top Bar &amp; Dash / KDE Plasma Panel</td>
                <td>Windows Taskbar, Start Menu &amp; System Tray</td>
              </tr>
              <tr>
                <td><strong>File Manager</strong></td>
                <td>Mengurus fail, folder, kebenaran &amp; capaian rangkaian</td>
                <td>Nautilus (Files), Dolphin, Thunar</td>
                <td>Windows File Explorer (<code>explorer.exe</code>)</td>
              </tr>
              <tr>
                <td><strong>System Settings</strong></td>
                <td>Mengkonfigurasi paparan, rangkaian, pengguna &amp; kuasa</td>
                <td>GNOME Settings (<code>gnome-control-center</code>), KDE System Settings</td>
                <td>Windows Settings (<code>ms-settings:</code>) &amp; Control Panel (<code>control</code>)</td>
              </tr>
              <tr>
                <td><strong>Application Launcher</strong></td>
                <td>Mencari dan melancarkan aplikasi atau arahan</td>
                <td>GNOME Activities Overview / KDE Application Launcher</td>
                <td>Start Menu / Windows Search / Run (<code>Win+R</code>)</td>
              </tr>
              <tr>
                <td><strong>Virtual Workspaces</strong></td>
                <td>Mengasingkan tugasan kerja pada beberapa desktop maya</td>
                <td>GNOME Workspaces (<code>Super + PageUp/Down</code>)</td>
                <td>Windows Task View / Virtual Desktops (<code>Win + Tab</code>)</td>
              </tr>
            </tbody>
          </table>
          <div class="callout">
            <strong>Tip Pentadbir Pelayan:</strong> Dalam Windows Server, jika paparan desktop membeku, pentadbir boleh memulakan semula shell dengan menamatkan dan menjalankan semula proses <code>explorer.exe</code> melalui Task Manager atau PowerShell (<code>Stop-Process -Name explorer -Force</code>).
          </div>
        </div>
      `
    },

    "topic-2-2-1": {
      code: "2.2.1",
      title: "Explain Shells and Command Line Interface (CLI)",
      breadcrumb: "2.0 > 2.2 Shells & CLI > 2.2.1",
      objectives: [
        "Membezakan maksud Shell, Terminal Emulator, Command Line Interface (CLI) dan GUI.",
        "Memahami bagaimana Shell mentafsir dan melaksanakan arahan (Command Lifecycle).",
        "Mengenal pasti aliran piawai Input/Output: stdin (0), stdout (1) dan stderr (2)."
      ],
      theoryHtml: `
        <div class="card theory-block">
          <h3>a. Shell vs Terminal vs CLI</h3>
          <div class="grid-3">
            <div style="background:var(--bg-base);padding:12px;border-radius:var(--radius-sm);border:1px solid var(--border-subtle);">
              <strong style="color:var(--accent);">1. Shell (Pentafsir Arahan)</strong>
              <p style="font-size:13px;margin:6px 0 0;">Program yang membaca arahan teks daripada pengguna, mentafsirnya, dan berinteraksi dengan <strong>Kernel OS</strong> untuk melaksanakannya (cth: <code>bash</code>, <code>zsh</code>, <code>cmd.exe</code>, <code>powershell.exe</code>).</p>
            </div>
            <div style="background:var(--bg-base);padding:12px;border-radius:var(--radius-sm);border:1px solid var(--border-subtle);">
              <strong style="color:var(--accent);">2. Terminal / Console</strong>
              <p style="font-size:13px;margin:6px 0 0;">Tetingkap grafik atau peranti teks yang menjadi perumah untuk menjalankan shell (cth: <em>GNOME Terminal, Konsole, Windows Terminal, PuTTY</em>).</p>
            </div>
            <div style="background:var(--bg-base);padding:12px;border-radius:var(--radius-sm);border:1px solid var(--border-subtle);">
              <strong style="color:var(--accent);">3. CLI vs GUI</strong>
              <p style="font-size:13px;margin:6px 0 0;"><strong>CLI</strong> menggunakan teks untuk kawalan pantas, automasi skrip &amp; penggunaan sumber minimum, manakala <strong>GUI</strong> menggunakan ikon/tetingkap visual.</p>
            </div>
          </div>
        </div>

        <div class="card theory-block">
          <h3>b. Kitaran Hayat Arahan &amp; Aliran Piawai (I/O Streams)</h3>
          <p>Apabila anda menaip arahan seperti <code>ls -la /etc</code> dan menekan Enter, shell melakukan langkah berikut:</p>
          <div class="pipeline-flow">
            <div class="pipeline-step"><strong>1. Read &amp; Parse</strong>Membaca teks &amp; memecahkan kepada arahan + argumen</div>
            <div class="pipeline-arrow">&rarr;</div>
            <div class="pipeline-step"><strong>2. Expand</strong>Mengembang wildcard (<code>*</code>), pemboleh ubah (<code>$USER</code>) &amp; alias</div>
            <div class="pipeline-arrow">&rarr;</div>
            <div class="pipeline-step"><strong>3. Lookup</strong>Semak <em>built-in</em> (<code>cd</code>) atau cari binari dalam <code>$PATH</code></div>
            <div class="pipeline-arrow">&rarr;</div>
            <div class="pipeline-step"><strong>4. Execute &amp; I/O</strong>Kernel cipta proses &amp; hantar output ke <code>stdout</code> / <code>stderr</code></div>
          </div>
          <table class="data-table">
            <thead>
              <tr><th>Aliran (Stream)</th><th>File Descriptor</th><th>Fungsi</th><th>Peranti Lalai</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Standard Input (stdin)</strong></td><td><code>0</code></td><td>Menerima input data ke dalam program</td><td>Papan Kekunci</td></tr>
              <tr><td><strong>Standard Output (stdout)</strong></td><td><code>1</code></td><td>Memaparkan hasil arahan yang berjaya</td><td>Skrin Terminal</td></tr>
              <tr><td><strong>Standard Error (stderr)</strong></td><td><code>2</code></td><td>Memaparkan mesej ralat berasingan daripada output biasa</td><td>Skrin Terminal</td></tr>
            </tbody>
          </table>
        </div>
      `
    },

    "topic-2-2-2": {
      code: "2.2.2",
      title: "Explain Types of Shell (Linux & Windows)",
      breadcrumb: "2.0 > 2.2 Shells & CLI > 2.2.2",
      objectives: [
        "Mengenal pasti jenis-jenis shell utama dalam Linux/Unix (sh, bash, zsh, fish, csh/ksh).",
        "Membezakan antara Command Prompt (cmd.exe) dan Windows PowerShell / PowerShell Core.",
        "Memilih shell yang sesuai mengikut tugas pentadbiran pelayan dan automasi."
      ],
      theoryHtml: `
        <div class="card theory-block">
          <h3>a. Jenis-Jenis Shell dalam Linux / Unix</h3>
          <table class="data-table">
            <thead>
              <tr>
                <th>Shell</th>
                <th>Laluan Lazim</th>
                <th>Ciri &amp; Kegunaan Utama</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>sh (Bourne Shell)</strong></td>
                <td><code>/bin/sh</code></td>
                <td>Shell asas piawaian POSIX. Sangat ringan &amp; pantas untuk skrip sistem (di Ubuntu dipautkan ke <code>dash</code>).</td>
              </tr>
              <tr>
                <td><strong>bash (Bourne Again Shell)</strong></td>
                <td><code>/bin/bash</code></td>
                <td>Shell lalai paling popular di Linux. Menyokong sejarah arahan, <em>tab-completion</em>, tatasusunan &amp; skrip lanjutan.</td>
              </tr>
              <tr>
                <td><strong>zsh (Z Shell)</strong></td>
                <td><code>/bin/zsh</code></td>
                <td>Serasi dengan bash tetapi mempunyai pelengkapan automatik pintar, pembetulan ejaan &amp; tema (cth: Oh My Zsh).</td>
              </tr>
              <tr>
                <td><strong>fish (Friendly Interactive Shell)</strong></td>
                <td><code>/usr/bin/fish</code></td>
                <td>Mesra pengguna dengan <em>autosuggestion</em> dan <em>syntax highlighting</em> terbina tanpa konfigurasi rumit.</td>
              </tr>
              <tr>
                <td><strong>csh / tcsh &amp; ksh</strong></td>
                <td><code>/bin/tcsh</code>, <code>/bin/ksh</code></td>
                <td><code>csh/tcsh</code> menggunakan sintaks mirip bahasa C; <code>ksh</code> (Korn Shell) menggabungkan ciri <code>sh</code> dan <code>csh</code> untuk sistem Unix komersial.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="card theory-block">
          <h3>b. Jenis-Jenis Shell dalam Persekitaran Windows</h3>
          <table class="data-table">
            <thead>
              <tr>
                <th>Shell Windows</th>
                <th>Fail Eksekutabel</th>
                <th>Model Output &amp; Kegunaan</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Command Prompt (CMD)</strong></td>
                <td><code>cmd.exe</code></td>
                <td>Pentafsir legasi berasaskan teks biasa (<em>plain text</em>). Menjalankan fail kelompok <code>.bat</code> / <code>.cmd</code>.</td>
              </tr>
              <tr>
                <td><strong>Windows PowerShell (5.1)</strong></td>
                <td><code>powershell.exe</code></td>
                <td>Berorientasikan objek <strong>.NET</strong>! Menggunakan cmdlet berformat <code>Verb-Noun</code> (cth: <code>Get-Service</code>) &amp; skrip <code>.ps1</code>.</td>
              </tr>
              <tr>
                <td><strong>PowerShell 7+ (Core)</strong></td>
                <td><code>pwsh.exe</code> / <code>pwsh</code></td>
                <td>Versi moden rentas platform (Windows, Linux, macOS) sumber terbuka.</td>
              </tr>
              <tr>
                <td><strong>WSL (Bash on Windows)</strong></td>
                <td><code>wsl.exe</code></td>
                <td>Membolehkan pentadbir menjalankan persekitaran shell Linux (<code>bash</code>) secara terus di dalam Windows.</td>
              </tr>
            </tbody>
          </table>
          <div class="callout">
            <strong>Perbezaan Utama:</strong> Dalam <code>bash</code> dan <code>cmd.exe</code>, paip (<code>|</code>) menghantar <strong>teks</strong>. Dalam <strong>PowerShell</strong>, paip menghantar <strong>Objek .NET berstruktur</strong>, membolehkan penapisan tepat seperti <code>Get-Process | Where-Object {$_.CPU -gt 10}</code>.
          </div>
        </div>
      `
    },

    "topic-2-2-3": {
      code: "2.2.3",
      title: "Explain Shell Environmental Files",
      breadcrumb: "2.0 > 2.2 Shells & CLI > 2.2.3",
      objectives: [
        "Membezakan antara Login Shell dan Non-Login Interactive Shell dalam Linux.",
        "Mengenal pasti fungsi fail konfigurasi global dan pengguna (~/.bashrc, ~/.profile, /etc/profile).",
        "Memahami cara memuat semula konfigurasi menggunakan source dan mengurus PowerShell $PROFILE di Windows."
      ],
      theoryHtml: `
        <div class="card theory-block">
          <h3>a. Fail Persekitaran Shell Linux (Startup Files)</h3>
          <p>Setiap kali shell dibuka, ia membaca fail konfigurasi tertentu untuk menetapkan pemboleh ubah persekitaran (<code>PATH</code>), alias, dan gaya prompt (<code>PS1</code>). Urutan fail bergantung pada jenis sesi:</p>
          <table class="data-table">
            <thead>
              <tr>
                <th>Fail Persekitaran</th>
                <th>Skop</th>
                <th>Bila Dibaca?</th>
                <th>Kegunaan Lazim</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>/etc/profile</code></td>
                <td>Semua Pengguna (Global)</td>
                <td>Semasa <strong>Login Shell</strong> (SSH / TTY)</td>
                <td>Tetapan PATH global, umask &amp; skrip di <code>/etc/profile.d/</code></td>
              </tr>
              <tr>
                <td><code>/etc/bash.bashrc</code></td>
                <td>Semua Pengguna (Global)</td>
                <td>Semasa <strong>Interactive Non-Login</strong></td>
                <td>Tetapan bash lalai untuk semua pengguna sistem</td>
              </tr>
              <tr>
                <td><code>~/.bash_profile</code> / <code>~/.profile</code></td>
                <td>Pengguna Sahaja</td>
                <td>Semasa <strong>Login Shell</strong></td>
                <td>Menetapkan pemboleh ubah sesi pengguna &amp; memanggil <code>~/.bashrc</code></td>
              </tr>
              <tr>
                <td><code>~/.bashrc</code></td>
                <td>Pengguna Sahaja</td>
                <td>Semasa <strong>Interactive Non-Login</strong> (Terminal GUI)</td>
                <td>Menyimpan <code>alias</code>, fungsi khas, warna prompt (<code>PS1</code>) &amp; <code>export</code></td>
              </tr>
              <tr>
                <td><code>~/.bash_logout</code></td>
                <td>Pengguna Sahaja</td>
                <td>Apabila log keluar daripada Login Shell</td>
                <td>Membersihkan skrin atau memadam fail sementara</td>
              </tr>
            </tbody>
          </table>
          <div class="callout">
            <strong>Mengaktifkan Perubahan Tanpa Log Keluar:</strong> Selepas menyunting <code>~/.bashrc</code>, jalankan arahan <code>source ~/.bashrc</code> atau <code>. ~/.bashrc</code> supaya tetapan baharu berkuat kuasa serta-merta.
          </div>
        </div>

        <div class="card theory-block">
          <h3>b. Fail Persekitaran &amp; Profil dalam Windows</h3>
          <ul>
            <li><strong>PowerShell Profile (<code>$PROFILE</code>):</strong> Fail skrip yang dijalankan secara automatik setiap kali PowerShell dibuka (lazimnya di <code>Documents\PowerShell\Microsoft.PowerShell_profile.ps1</code>). Pentadbir meletakkan alias dan fungsi khas di sini, dan memuatkannya semula dengan <code>. $PROFILE</code>.</li>
            <li><strong>Environment Variables Registry:</strong> Pemboleh ubah kekal Windows disimpan dalam Registry di bawah <code>HKCU\Environment</code> (Pengguna) dan <code>HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Environment</code> (Sistem), atau diurus melalui <code>sysdm.cpl</code>.</li>
          </ul>
        </div>
      `
    },

    "topic-2-2-4": {
      code: "2.2.4",
      title: "Explain Shell Metacharacters",
      breadcrumb: "2.0 > 2.2 Shells & CLI > 2.2.4",
      objectives: [
        "Memahami maksud metacharacters dan bagaimana shell mentafsirnya sebelum arahan dijalankan.",
        "Menggunakan wildcard (globbing), redirection, pipe, dan command chaining dengan tepat.",
        "Membezakan kesan petikan tunggal ('...'), petikan berganda (\"...\") dan aksara escape (\\)."
      ],
      theoryHtml: `
        <div class="card theory-block">
          <h3>a. Kategori Utama Shell Metacharacters</h3>
          <p><strong>Metacharacters</strong> ialah aksara khas yang mempunyai makna istimewa kepada shell (bukan dianggap sebagai teks biasa). Shell akan memproses aksara ini terlebih dahulu sebelum menghantar argumen kepada program.</p>
          <table class="data-table">
            <thead>
              <tr>
                <th>Kategori</th>
                <th>Aksara</th>
                <th>Fungsi &amp; Contoh Penggunaan</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Wildcards (Globbing)</strong></td>
                <td><code>*</code>, <code>?</code>, <code>[abc]</code></td>
                <td><code>ls *.log</code> (semua fail berakhir .log), <code>ls app?.log</code> (tepat 1 aksara), <code>ls log[1-3].txt</code></td>
              </tr>
              <tr>
                <td><strong>Redirection</strong></td>
                <td><code>&gt;</code>, <code>&gt;&gt;</code>, <code>&lt;</code>, <code>2&gt;</code></td>
                <td><code>&gt;</code> tulis ganti fail, <code>&gt;&gt;</code> tambah di hujung fail, <code>2&gt;</code> halakan ralat (stderr) ke fail</td>
              </tr>
              <tr>
                <td><strong>Pipe</strong></td>
                <td><code>|</code></td>
                <td>Menyalurkan <code>stdout</code> arahan kiri menjadi <code>stdin</code> arahan kanan: <code>cat log.txt | grep ERROR</code></td>
              </tr>
              <tr>
                <td><strong>Command Chaining</strong></td>
                <td><code>;</code>, <code>&amp;&amp;</code>, <code>||</code></td>
                <td><code>;</code> jalan berturutan; <code>&amp;&amp;</code> jalan jika kiri <strong>berjaya</strong>; <code>||</code> jalan jika kiri <strong>gagal</strong></td>
              </tr>
              <tr>
                <td><strong>Quoting &amp; Escaping</strong></td>
                <td><code>'...'</code>, <code>"..."</code>, <code>\\</code></td>
                <td><code>'...'</code> halang semua pengembangan; <code>"..."</code> benarkan <code>$VAR</code>; <code>\\</code> jadikan 1 aksara literal</td>
              </tr>
              <tr>
                <td><strong>Expansion</strong></td>
                <td><code>$VAR</code>, <code>$(cmd)</code>, <code>~</code></td>
                <td><code>$USER</code> nilai pemboleh ubah; <code>$(date)</code> output arahan; <code>~</code> direktori rumah pengguna</td>
              </tr>
            </tbody>
          </table>
          <div class="callout">
            <strong>Perbandingan Quoting:</strong> Jika <code>USER="azrul"</code>, maka <code>echo "$USER"</code> mencetak <code>azrul</code>, manakala <code>echo '$USER'</code> mencetak teks literal <code>$USER</code>. Dalam Windows PowerShell, aksara escape ialah tanda backtick (<code>\`</code>), manakala dalam CMD ialah caret (<code>^</code>).
          </div>
        </div>
      `
    },

    "topic-2-2-5": {
      code: "2.2.5",
      title: "Display Shell and Command Line Variables and Aliases",
      breadcrumb: "2.0 > 2.2 Shells & CLI > 2.2.5",
      objectives: [
        "Membezakan antara Shell Variable (tempatan) dan Environment Variable (global kepada proses anak).",
        "Memaparkan, menetapkan dan memadam pemboleh ubah dalam Linux Bash serta Windows CMD/PowerShell.",
        "Mencipta dan mengurus Command Aliases untuk mempercepatkan kerja pentadbiran harian."
      ],
      theoryHtml: `
        <div class="card theory-block">
          <h3>a. Shell Variables vs Environment Variables</h3>
          <div class="grid-2">
            <div>
              <h4 style="margin-top:0;color:var(--linux);">Linux (Bash)</h4>
              <ul>
                <li><strong>Shell Variable (Tempatan):</strong> Ditetapkan tanpa <code>export</code> (cth: <code>APP="web"</code>). Hanya wujud dalam sesi shell semasa.</li>
                <li><strong>Environment Variable (Eksport):</strong> Ditetapkan dengan <code>export APP="web"</code>. Diwarisi oleh semua proses anak (<em>child processes</em>) yang dilancarkan dari shell tersebut.</li>
                <li><strong>Pemboleh Ubah Penting:</strong> <code>$PATH</code> (laluan carian binari), <code>$HOME</code>, <code>$USER</code>, <code>$PWD</code>, <code>$SHELL</code>, <code>$PS1</code>.</li>
                <li><strong>Arahan Semakan &amp; Padam:</strong> <code>printenv</code>, <code>env</code>, <code>echo $PATH</code>, <code>unset APP</code>.</li>
              </ul>
            </div>
            <div>
              <h4 style="margin-top:0;color:var(--windows);">Windows (PowerShell &amp; CMD)</h4>
              <ul>
                <li><strong>PowerShell Env Provider:</strong> Semua pemboleh ubah persekitaran dicapai melalui awalan <code>$env:</code> (cth: <code>$env:USERNAME</code>, <code>$env:PATH</code>).</li>
                <li><strong>Paparan &amp; Tetapan PS:</strong> <code>Get-ChildItem Env:</code> untuk senarai penuh; <code>$env:MODE = "prod"</code> untuk menetapkan sementara.</li>
                <li><strong>CMD Legasi:</strong> Menggunakan tanda peratus seperti <code>echo %USERNAME%</code>, <code>echo %PATH%</code>, dan <code>set MYVAR=123</code>.</li>
                <li><strong>Tetapan Kekal Windows:</strong> <code>[Environment]::SetEnvironmentVariable("VAR","VAL","User")</code> atau <code>setx VAR "VAL"</code>.</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="card theory-block">
          <h3>b. Command Aliases (Nama Samaran Arahan)</h3>
          <p><strong>Alias</strong> membolehkan pentadbir memendekkan arahan yang panjang atau kerap digunakan kepada satu kata kunci ringkas.</p>
          <table class="data-table">
            <thead>
              <tr><th>Tindakan</th><th>Linux (Bash)</th><th>Windows PowerShell</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Senarai semua alias</strong></td>
                <td><code>alias</code></td>
                <td><code>Get-Alias</code></td>
              </tr>
              <tr>
                <td><strong>Cipta alias baharu</strong></td>
                <td><code>alias ll='ls -la'</code> (tiada ruang di <code>=</code>)</td>
                <td><code>Set-Alias ll Get-ChildItem</code></td>
              </tr>
              <tr>
                <td><strong>Padam alias</strong></td>
                <td><code>unalias ll</code></td>
                <td><code>Remove-Alias ll</code></td>
              </tr>
              <tr>
                <td><strong>Jadikan kekal</strong></td>
                <td>Simpan dalam <code>~/.bashrc</code></td>
                <td>Simpan dalam <code>$PROFILE</code></td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    }
  },

  quizQuestions: [
    {
      id: "q1",
      topic: "2.1.1",
      q: "Apakah perbezaan seni bina paling ketara antara Wayland dan X11 dalam Linux?",
      options: [
        "Wayland hanya menyokong antara muka baris arahan (CLI)",
        "Wayland menggabungkan fungsi Display Server dan Compositor secara terus dengan pengasingan keselamatan lebih baik",
        "X11 tidak menyokong kad grafik NVIDIA atau AMD",
        "Wayland dibangunkan oleh Microsoft untuk Windows Server"
      ],
      correct: 1,
      explain: "Wayland menggabungkan Display Server dan Compositor menjadi satu komponen, mengurangkan kelewatan dan mengasingkan tetingkap aplikasi demi keselamatan."
    },
    {
      id: "q2",
      topic: "2.1.1",
      q: "Proses manakah yang bertindak sebagai Compositing Window Manager dalam sistem operasi Windows moden?",
      options: [
        "xorg.exe",
        "systemd.exe",
        "dwm.exe (Desktop Window Manager)",
        "wayland.exe"
      ],
      correct: 2,
      explain: "Desktop Window Manager (dwm.exe) menggabungkan penimbal paparan setiap aplikasi Windows dan menggunakan pemecutan perkakasan melalui WDDM."
    },
    {
      id: "q3",
      topic: "2.1.1",
      q: "Apakah nama lapisan keserasian yang membolehkan aplikasi X11 lama dijalankan di dalam sesi Wayland?",
      options: [
        "XWayland",
        "Wine32",
        "DirectX",
        "OpenBox"
      ],
      correct: 0,
      explain: "XWayland bertindak sebagai X Server yang berjalan di atas Wayland compositor supaya aplikasi legasi X11 masih berfungsi."
    },
    {
      id: "q4",
      topic: "2.1.2",
      q: "Apakah ciri utama Tiling Window Manager seperti i3wm atau Sway?",
      options: [
        "Tetingkap sentiasa bertindih secara bebas dengan bayang 3D",
        "Menyusun tetingkap secara grid bersebelahan tanpa bertindih dan dikawal pantas melalui papan kekunci",
        "Hanya boleh digunakan bersama Windows 11",
        "Memerlukan sekurang-kurangnya 16 GB RAM untuk berfungsi"
      ],
      correct: 1,
      explain: "Tiling WM menyusun tetingkap memenuhi skrin tanpa bertindih, sangat cekap untuk pentadbir sistem yang bekerja dengan banyak terminal."
    },
    {
      id: "q5",
      topic: "2.1.2",
      q: "Desktop Environment Linux manakah yang terkenal ringan (lightweight) dan menggunakan pengurus tetingkap Xfwm4?",
      options: [
        "GNOME",
        "KDE Plasma",
        "XFCE",
        "Cinnamon"
      ],
      correct: 2,
      explain: "XFCE menggunakan Xfwm4 dan pengurus fail Thunar, menjadikannya pilihan popular untuk pelayan atau VM berspesifikasi rendah."
    },
    {
      id: "q6",
      topic: "2.1.3",
      q: "Dalam komponen Desktop Environment, apakah padanan Windows bagi pengurus fail Nautilus (GNOME) atau Dolphin (KDE)?",
      options: [
        "Task Manager (taskmgr.exe)",
        "Windows File Explorer (explorer.exe)",
        "Display Manager (GDM)",
        "Control Panel (control.exe)"
      ],
      correct: 1,
      explain: "explorer.exe menguruskan Windows File Explorer serta taskbar dan desktop shell di Windows."
    },
    {
      id: "q7",
      topic: "2.1.3",
      q: "Komponen apakah yang bertanggungjawab memaparkan skrin log masuk grafik sebelum Desktop Environment dimuatkan di Linux?",
      options: [
        "Display Manager (seperti GDM, SDDM, LightDM)",
        "Package Manager (APT / DNF)",
        "Kernel Module Loader",
        "NetworkManager"
      ],
      correct: 0,
      explain: "Display Manager (GDM/SDDM/LightDM) mengendalikan skrin log masuk grafik dan memulakan sesi pengguna."
    },
    {
      id: "q8",
      topic: "2.2.1",
      q: "Dalam aliran piawai I/O shell Linux, nombor File Descriptor 2 merujuk kepada aliran yang mana?",
      options: [
        "Standard Input (stdin)",
        "Standard Output (stdout)",
        "Standard Error (stderr)",
        "Background Process"
      ],
      correct: 2,
      explain: "0 = stdin, 1 = stdout, dan 2 = stderr (aliran mesej ralat)."
    },
    {
      id: "q9",
      topic: "2.2.1",
      q: "Apakah perbezaan utama antara Terminal Emulator dan Shell?",
      options: [
        "Tiada perbezaan; kedua-duanya adalah nama lain bagi Kernel",
        "Terminal ialah tetingkap perumah paparan teks, manakala Shell ialah program yang mentafsir arahan",
        "Shell hanya wujud di Windows manakala Terminal hanya wujud di Linux",
        "Terminal menjalankan arahan terus tanpa memerlukan OS"
      ],
      correct: 1,
      explain: "Terminal (seperti GNOME Terminal atau Windows Terminal) menyediakan paparan input/output, manakala Shell (seperti bash atau pwsh) mentafsir dan melaksanakan arahan."
    },
    {
      id: "q10",
      topic: "2.2.2",
      q: "Mengapakah Windows PowerShell dianggap lebih berkuasa daripada Command Prompt (cmd.exe) dalam automasi?",
      options: [
        "PowerShell hanya menggunakan teks ASCII biasa dalam paip",
        "PowerShell menghantar objek .NET berstruktur melalui paip (pipeline), bukan sekadar teks",
        "PowerShell tidak memerlukan kebenaran pentadbir untuk sebarang tugas",
        "cmd.exe tidak menyokong sebarang fail skrip"
      ],
      correct: 1,
      explain: "Paip PowerShell menghantar objek .NET, membolehkan sifat dan kaedah objek ditapis terus tanpa perlu memotong teks secara manual."
    },
    {
      id: "q11",
      topic: "2.2.3",
      q: "Fail manakah yang dibaca oleh sesi Interactive Non-Login Bash (seperti membuka terminal baharu dalam GUI) untuk tetapan pengguna?",
      options: [
        "/etc/fstab",
        "~/.bashrc",
        "~/.bash_logout",
        "/var/log/syslog"
      ],
      correct: 1,
      explain: "~/.bashrc dibaca oleh sesi interactive non-login shell untuk memuatkan alias, fungsi dan pemboleh ubah pengguna."
    },
    {
      id: "q12",
      topic: "2.2.3",
      q: "Arahan manakah yang digunakan untuk memuatkan semula perubahan pada fail ~/.bashrc tanpa perlu log keluar?",
      options: [
        "restart ~/.bashrc",
        "source ~/.bashrc",
        "chmod +x ~/.bashrc",
        "cat ~/.bashrc"
      ],
      correct: 1,
      explain: "Arahan source ~/.bashrc (atau . ~/.bashrc) melaksanakan kandungan fail tersebut dalam sesi shell semasa."
    },
    {
      id: "q13",
      topic: "2.2.4",
      q: "Apakah output bagi arahan echo '$USER' berbanding echo \"$USER\" dalam Linux Bash (andaikan USER=admin)?",
      options: [
        "Kedua-duanya mencetak admin",
        "echo '$USER' mencetak $USER secara literal; echo \"$USER\" mencetak admin",
        "echo '$USER' mencetak admin; echo \"$USER\" mencetak ralat",
        "Kedua-duanya mencetak $USER secara literal"
      ],
      correct: 1,
      explain: "Petikan tunggal ('...') menghalang pengembangan pemboleh ubah, manakala petikan berganda (\"...\") membenarkan pengembangan $VAR."
    },
    {
      id: "q14",
      topic: "2.2.4",
      q: "Apakah fungsi operator && dalam baris arahan Linux seperti: mkdir backup && cp *.log backup/?",
      options: [
        "Menjalankan kedua-dua arahan di latar belakang secara serentak",
        "Menjalankan arahan cp hanya jika arahan mkdir berjaya (exit status 0)",
        "Menjalankan arahan cp hanya jika arahan mkdir gagal",
        "Menyalurkan output mkdir sebagai input teks kepada cp"
      ],
      correct: 1,
      explain: "Operator && ialah AND bersyarat: arahan di sebelah kanan hanya dilaksanakan sekiranya arahan kiri berjaya (exit code 0)."
    },
    {
      id: "q15",
      topic: "2.2.5",
      q: "Bagaimana anda mencipta pemboleh ubah persekitaran yang boleh diwarisi oleh proses anak dalam Linux Bash, dan bagaimana pula dalam Windows PowerShell?",
      options: [
        "Linux: export VAR='val' | PowerShell: $env:VAR = 'val'",
        "Linux: alias VAR='val' | PowerShell: Set-Alias VAR 'val'",
        "Linux: set VAR='val' | PowerShell: echo %VAR%",
        "Linux: env VAR='val' | PowerShell: Get-Variable VAR"
      ],
      correct: 0,
      explain: "Di Bash, kata kunci export menjadikan pemboleh ubah tersedia kepada proses anak; di PowerShell, pemacu Env: dicapai menggunakan $env:NAMA."
    }
  ]
};

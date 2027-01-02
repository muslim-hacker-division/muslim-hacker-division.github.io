// Terminal Tampilan baru: ayat acak, trik kartu, dan pintasan isi halaman.
document.addEventListener('DOMContentLoaded', () => {
    const output = document.getElementById('termOutput');
    const form = document.getElementById('termForm');
    const input = document.getElementById('termInput');
    if (!output || !form || !input) return;

    function print(text, className) {
        const line = document.createElement('div');
        if (className) line.className = className;
        line.textContent = text;
        output.appendChild(line);
        output.scrollTop = output.scrollHeight;
        return line;
    }

    // Ayat acak dari QuranEnc.com
    async function ayat() {
        const surah = Math.floor(Math.random() * 114) + 1;
        const status = print('Mengambil ayat...');
        try {
            const res = await fetch('https://quranenc.com/api/v1/translation/sura/indonesian_complex/' + surah);
            if (!res.ok) throw new Error(res.status);
            const { result } = await res.json();
            const a = result[Math.floor(Math.random() * result.length)];
            status.remove();
            print(a.arabic_text, 'arab').lang = 'ar';
            print(a.translation);
            print('QS ' + a.sura + ':' + a.aya + ' (sumber: QuranEnc.com)');
        } catch (err) {
            status.textContent = 'Ayat gagal diambil. Periksa koneksi, lalu ketik "ayat" lagi.';
        }
    }

    const sets = [
        ['K♠', 'Q♥', 'J♦', 'K♦', 'Q♣'],
        ['K♥', 'Q♠', 'J♣', 'Q♦', 'J♠']
    ];
    let trick = null;

    function sulap() {
        const first = Math.floor(Math.random() * 2);
        const shown = sets[first];
        trick = { next: sets[1 - first].slice(0, 4) };
        print('Pilih satu kartu dalam hati. Jangan diklik, cukup diingat.');
        print(shown.join('   '), 'cards');
        print('Sudah ingat? Ketik "siap".');
    }

    function siap() {
        if (!trick) return print('Mulai dulu dengan perintah "sulap".');
        output.textContent = '';
        print('Kartumu sudah saya ambil. Cari saja kalau tidak percaya.');
        print(trick.next.join('   '), 'cards');
        trick = null;
    }

    const commands = {
        bantuan: () => print('tentang  - empat pilar\nproyek   - daftar karya\nayat     - satu ayat acak\nsulap    - trik kartu\nkontak   - cara menghubungi\nbersih   - kosongkan layar'),
        tentang: () => print('Agama, Teknologi, Sulap, dan Info Peperangan.'),
        proyek: () => document.querySelectorAll('.project-card .card-title')
            .forEach(t => print('- ' + t.textContent.trim())),
        kontak: () => document.querySelectorAll('.contact-link')
            .forEach(a => print(a.title + ': ' + a.href)),
        ayat,
        sulap,
        siap,
        bersih: () => { output.textContent = ''; }
    };

    function run(raw) {
        const name = raw.trim().toLowerCase();
        if (!name) return;
        print('$ ' + name, 'cmd');
        if (Object.hasOwn(commands, name)) {
            commands[name]();
        } else {
            print('Perintah "' + name + '" tidak dikenal. Coba "bantuan".');
        }
        readyButton.hidden = !trick;
    }

    const bar = document.querySelector('.term-commands');
    const readyButton = document.createElement('button');
    readyButton.type = 'button';
    readyButton.dataset.cmd = 'siap';
    readyButton.textContent = 'siap';
    readyButton.hidden = true;
    bar.appendChild(readyButton);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        run(input.value);
        input.value = '';
    });
    bar.addEventListener('click', (e) => {
        const button = e.target.closest('button');
        if (button) run(button.dataset.cmd);
    });
});
// Buka dan tutup terminal mengambang
document.addEventListener('DOMContentLoaded', () => {
    const fab = document.getElementById('termFab');
    const panel = document.getElementById('termPanel');
    if (!fab || !panel) return;

    function setOpen(open) {
        panel.hidden = !open;
        fab.setAttribute('aria-expanded', open);
        fab.setAttribute('aria-label', open ? 'Tutup terminal' : 'Buka terminal');
        fab.querySelector('i').className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-terminal';
        // Di HP input tidak difokuskan supaya keyboard tidak langsung muncul
        if (open && window.matchMedia('(pointer: fine)').matches) {
            document.getElementById('termInput').focus();
        }
    }

    fab.addEventListener('click', () => setOpen(panel.hidden));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !panel.hidden) {
            setOpen(false);
            fab.focus();
        }
    });
});


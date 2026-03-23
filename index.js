<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Risk It All for Kharis ❤️</title>
    <link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Pinyon+Script&family=Quicksand:wght@300;500;700&family=Montserrat:wght@200;600&display=swap" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.5.1/dist/confetti.browser.min.js"></script>
    <style>
        :root {
            --p-rose: #ffafbd;
            --p-deep: #ffa0e2;
            --accent: #ff2d75;
            --gold: #d4af37;
            --glass: rgba(255, 255, 255, 0.1);
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Quicksand', sans-serif; 
            background: #050505; 
            color:#ffffff; 
            overflow-x: hidden; 
            scroll-behavior: smooth; 
        }

        /* --- 1. FULLSCREEN KINETIC SLIDESHOW --- */
        .slideshow-container {
            position: fixed; top: 0; left: 0; width: 100%; height: 100vh; z-index: -3;
        }
        .slide {
            position: absolute; width: 100%; height: 100%; object-fit: cover;
            opacity: 0; transition: opacity 3s ease-in-out, transform 15s linear;
            filter: brightness(0.4) contrast(1.1);
        }
        .slide.active { 
            opacity: 1; transform: scale(1.1) rotate(0.5deg); 
        }

        .overlay-layer {
            position: fixed; top: 0; left: 0; width: 100%; height: 100vh;
            background: linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(20, 0, 10, 0.8));
            z-index: -2;
        }

        /* --- 2. SPARKLING HEART RAIN SYSTEM --- */
        .heart-drop {
            position: fixed;
            top: -10vh;
            pointer-events: none;
            z-index: -1;
            user-select: none;
            animation: fall linear forwards;
            filter: drop-shadow(0 0 8px rgba(255, 45, 117, 0.8));
        }

        @keyframes fall {
            0% { transform: translateY(0) translateX(0) rotate(0deg) scale(0.5); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(110vh) translateX(100px) rotate(360deg) scale(1.2); opacity: 0; }
        }

        /* --- 3. HERO CONTENT --- */
        header {
            height: 100vh; display: flex; flex-direction: column;
            justify-content: center; align-items: center; text-align: center;
            padding: 20px;
        }

        .pre-title { font-family: 'Montserrat'; letter-spacing: 12px; font-weight: 200; font-size: 0.8rem; margin-bottom: 10px; color: var(--p-rose); }
        
        .main-title {
            font-family: 'Pinyon Script', cursive;
            font-size: clamp(4.5rem, 15vw, 10rem);
            background: linear-gradient(to bottom, #fff, var(--p-rose), var(--accent));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 0 30px rgba(255, 45, 117, 0.3));
        }

        .countdown-wrap {
            background: var(--glass); backdrop-filter: blur(20px);
            padding: 25px 40px; border-radius: 60px;
            border: 1px solid rgba(255,255,255,0.1);
            display: flex; gap: 20px; margin: 40px 0;
            box-shadow: 0 20px 50px rgba(0,0,0,0.5);
            transition: all 1s ease;
        }

        /* Animasi berdenyut untuk teks ultah */
        @keyframes heartPulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); text-shadow: 0 0 20px var(--accent); }
            100% { transform: scale(1); }
        }

        .unit span { display: block; font-size: 2.5rem; font-weight: 700; color: #fff; }
        .unit p { font-size: 0.6rem; letter-spacing: 2px; text-transform: uppercase; color: var(--p-rose); }

        .btn-celebrate {
            background: linear-gradient(45deg, #fff, var(--p-rose));
            color: var(--accent); padding: 18px 50px;
            border: none; border-radius: 100px; font-weight: 700;
            letter-spacing: 3px; cursor: pointer; transition: 0.5s;
            box-shadow: 0 10px 30px rgba(255, 45, 117, 0.3);
            z-index: 100;
        }
        .btn-celebrate:hover { transform: scale(1.1); box-shadow: 0 0 40px var(--accent); }

        /* --- 4. THE MAGIC GALLERY & TYPEWRITER --- */
        .content-section {
            background: #000;
            color: #fff;
            padding: 100px 20px; position: relative; z-index: 10;
        }

        .typewriter-card {
            max-width: 800px; margin: 0 auto 80px; padding: 60px 40px;
            background: rgba(10, 10, 10, 0.8);
            border-radius: 30px; border: 1px solid rgba(255, 45, 117, 0.2);
            box-shadow: 0 0 50px rgba(255, 45, 117, 0.1); display: none;
            font-size: 1.8rem; font-family: 'Dancing Script'; line-height: 1.6; text-align: center;
        }

        .extra-messages {
            margin-top: 50px;
            display: flex; flex-direction: column; align-items: center; gap: 25px;
        }

        .romantic-bubble {
            background: transparent;
            border: 1px solid rgba(255, 255, 255, 0.2);
            padding: 20px 40px;
            border-radius: 15px;
            color: #fff;
            font-family: 'Quicksand';
            font-style: italic;
            font-size: 1.1rem;
            opacity: 0;
            transform: scale(0.9);
            transition: all 1.5s ease;
            max-width: 85%;
            position: relative;
        }

        .romantic-bubble.show {
            opacity: 1; transform: scale(1);
            border-color: var(--accent);
            box-shadow: 0 0 20px rgba(255, 45, 117, 0.2);
        }

        .photo-canvas {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 40px; max-width: 1100px; margin: 0 auto;
        }
        .polaroid-box {
            background: #fff; padding: 15px 15px 45px;
            box-shadow: 0 15px 30px rgba(0,0,0,0.5);
            transform: rotate(var(--rot)); transition: 0.5s; cursor: pointer;
        }
        .polaroid-box img { width: 100%; height: 300px; object-fit: cover; }
        .polaroid-box p { color: #333; font-family: 'Dancing Script'; font-size: 1.5rem; text-align: center; margin-top: 15px; }
        .polaroid-box:hover { transform: rotate(0) scale(1.1); z-index: 100; }

        .love-modal {
            position: fixed; top:0; left:0; width:100%; height:100%;
            background: rgba(0,0,0,0.95); backdrop-filter: blur(15px);
            display:none; justify-content: center; align-items: center; z-index: 99999;
        }
        .modal-body { background: #111; padding: 50px; border-radius: 30px; text-align: center; border: 1px solid var(--accent); max-width: 500px; }
    </style>
</head>
<body>

    <audio id="myAudio" src="Audio.mp3" loop></audio>

    <div class="slideshow-container">
        <img src="Bunga4.jpeg" class="slide active">
        <img src="ml.jpeg" class="slide">
        <img src="Bunga3.jpeg" class="slide">
        <img src="CANTIKBANGET!!!.jpeg" class="slide">
        <img src="https://images.unsplash.com/photo-1518199266791-5375a83190b7" class="slide">
        <img src="mk.jpeg" class="slide">
        <img src="ms.jpeg" class="slide">
        <img src="mu.jpeg" class="slide">
        <img src="https://images.unsplash.com/photo-1494774157365-9e04c6720e47" class="slide">
    </div>
    <div class="overlay-layer"></div>

    <header>
        <p class="pre-title">TO THE MOST BEAUTIFUL PERSON IN MY WORLD</p>
        <h1 class="main-title">Happy Birthday Love</h1>
        
        <div class="countdown-wrap" id="timer-box">
            <div class="unit"><span id="d">00</span><p>Days</p></div>
            <div class="unit"><span id="h">00</span><p>Hours</p></div>
            <div class="unit"><span id="m">00</span><p>Mins</p></div>
            <div class="unit"><span id="s">00</span><p>Secs</p></div>
        </div>

        <button class="btn-celebrate" onclick="startTheMagic()">Mulai Keajaiban ✨</button>
    </header>

    <div class="content-section" id="gallery-target">
        <div class="typewriter-card" id="love-letter">
            <p id="typed-text" style="color: var(--p-rose);"></p>
            <div id="extra-container" class="extra-messages"></div>
        </div>

        <h2 style="text-align: center; font-family: 'Pinyon Script'; font-size: 5rem; margin-bottom: 60px; color: #fff;">Our Eternal Moments</h2>

        <div class="photo-canvas">
            <div class="polaroid-box" style="--rot: -3deg" onclick="openLoveMsg('Semesta Memilihmu', 'Dari jutaan jiwa di dunia, hatiku hanya ingin berhenti di kamu. Menyayangimu adalah risiko paling indah yang pernah kuambil.')">
                <img src="me.jpeg">
                <p>The Only One</p>
            </div>
            <div class="polaroid-box" style="--rot: 2deg" onclick="openLoveMsg('Selamanya', 'Terima kasih sudah bertahan sejauh ini. Kamu adalah puisi paling indah yang pernah dituliskan Tuhan untuk hidupku.')">
                <img src="mr.jpeg">
                <p>My Safe Place</p>
            </div>
            <div class="polaroid-box" style="--rot: -1deg" onclick="openLoveMsg('Masa Depanku', 'Bersamamu, aku berani memimpikan segalanya.')">
                <img src="op.jpeg">
                <p>Real Love</p>
            </div>
            <div class="polaroid-box" style="--rot: -1deg" onclick="openLoveMsg('Our Very First Page', 'Mungkin kita masih sama-sama malu di foto ini, tapi di sini juga awal mula semua doa-doaku dikabulkan. Makasih ya sudah kasih aku kesempatan buat kenal kamu. Aku nggak sabar buat nambah ribuan foto lagi, tapi foto first date ini bakal selalu punya tempat paling spesial di hatiku.')">
                <img src="foto1.jpeg">
                <p>First Date</p>
            </div>
            <div class="polaroid-box" style="--rot: -1deg" onclick="openLoveMsg('Rumah yang Berjalan', 'Aku tidak butuh pemandangan mewah, karena sejauh mata memandang, hanya senyummu yang membuatku merasa tenang.')">
                <img src="w6.jpeg">
                <p>2020MDPL</p>
            </div>
            <div class="polaroid-box" style="--rot: -1deg" onclick="openLoveMsg('Koas Pertama', 'Semangat selalu sayangku, ingatlah ada aku tempat kamu berkeluh kesah.')">
                <img src="d.jpeg">
                <p>Dokter Muda Cantik</p>
            </div>
            <div class="polaroid-box" style="--rot: -1deg" onclick="openLoveMsg('Terang di Tengah Malam', 'Bunga itu cantik, tapi senyummu jauh lebih indah. Di bawah lampu kota, kaulah satu-satunya cahaya yang ingin kutatap selamanya.')">
                <img src="bun.jpeg">
                <p>Bunga Hidup</p>
            </div>
            <div class="polaroid-box" style="--rot: -1deg" onclick="openLoveMsg('Dunia Milik Berdua', 'Tidak butuh banyak kata, cukup sedekat ini aku sudah merasa utuh. Terima kasih telah menjadi bagian paling tenang dalam hidupku.')">
                <img src="z.jpeg">
                <p>Malam Tahun Baru </p>
            </div>
             <div class="polaroid-box" style="--rot: -1deg" onclick="openLoveMsg('Bahagia itu Sederhana', 'Nggak perlu tempat mewah, cukup makan bareng dan ketawa bareng kamu saja sudah bikin hariku lengkap. Terima kasih sudah jadi teman makan (dan teman hidup) terbaikku.')">
                <img src="w30.jpeg">
                <p>Sederhana</p>
            </div>
             <div class="polaroid-box" style="--rot: -1deg" onclick="openLoveMsg('Pemandu Rasa Favoritku', 'Terima kasih ya, sudah mengenalkan aku pada banyak rasa enak yang belum pernah kucoba sebelumnya. Tapi tahu nggak? Dari semua makanan baru yang kamu kasih tahu, rasa yang paling aku suka adalah rasa bahagia setiap kali melihatmu semangat cerita soal makanan itu. Bersamamu, hidup nggak cuma soal kenyang, tapi soal petualangan rasa yang seru.')">
                <img src="k.jpeg">
                <p>Rasa yang Pas</p>
            </div>
             <div class="polaroid-box" style="--rot: -1deg" onclick="openLoveMsg('Dokter Gigi ku', 'Selamat ulang tahun untuk calon dokter gigi hebatku! Aku sangat bangga melihat perjuanganmu sampai di titik ini. Teruslah bersinar, dan jangan lupa, senyummu tetap menjadi pasien pertama yang paling aku cintai selamanya.')">
                <img src="re.jpeg">
                <p>Sarjana</p>
            </div>
            <div class="polaroid-box" style="--rot: -1deg" onclick="openLoveMsg('Si Paling Pemberani', 'Wajah sok tenang di foto, tapi hatinya lagi maraton. Tenang saja, se-ekstrem apa pun jalan yang kita lalui nanti, aku bakal selalu ada di sebelahmu buat jadi pegangan kamu. Selamat ulang tahun, partner petualanganku yang paling pemberani!.')">
                <img src="w.jpeg">
                <p>Wahana</p>
            </div>
            <div class="polaroid-box" style="--rot: -1deg" onclick="openLoveMsg('Sunset & Kamu', 'Orang bilang sunset itu pemandangan terindah, tapi buat aku, sunset cuma latar belakang. Pemandangan utamanya tetap kamu. Ayo cari sunset cantik lainnya bareng aku lagi, ya?.')">
                <img src="ks.jpeg">
                <p>Finding Sunset</p>
            </div>
            <div class="polaroid-box" style="--rot: -1deg" onclick="openLoveMsg('Partner Ngebut', 'Hidup itu kayak naik skuter ini; kadang goyang, kadang kencang, tapi selama kita pegangan dan searah, semuanya bakal terasa seru. I love our little adventures!.')">
                <img src="skuter.jpeg">
                <p>Skuter</p>
            </div>
            <div class="polaroid-box" style="--rot: -1deg" onclick="openLoveMsg('Cheers to You!', 'Hari ini untukmu, tapi hadiahnya untukku karena aku bisa memilikimu di sisiku. Selamat ulang tahun! Semoga semua doa baikmu dikabulkan, dan semoga aku selalu ada di sana untuk merayakannya.')">
                <img src="za.jpeg">
                <p>Hari Ulang Tahun</p>
            </div>
        </div>
    </div>

    <footer style="padding: 60px; text-align: center; font-family: 'Montserrat'; letter-spacing: 5px; color: #ff2d75; font-size: 1 rem;">
        MADE WITH ETERNAL LOVE BY MUHAMAD ALFAREZA • 2026
    </footer>

    <div class="love-modal" id="love-modal" onclick="closeLoveMsg()">
        <div class="modal-body" onclick="event.stopPropagation()">
            <h3 id="modal-title" style="font-family:'Dancing Script'; font-size: 3rem; color: var(--accent);"></h3>
            <p id="modal-desc" style="margin: 25px 0; line-height: 1.8; font-size: 1.2rem; color: #ccc;"></p>
            <button onclick="closeLoveMsg()" style="background:var(--accent); color:#fff; border:none; padding:12px 40px; border-radius:50px; cursor:pointer;">Close 💖</button>
        </div>
    </div>

    <script>
        const bdayDate = new Date("March 24, 2026 00:00:00").getTime();
        const msg = "Selamat ulang tahun, cintaku... ❤️ Kamu tahu, jika aku harus mempertaruhkan segalanya hanya untuk melihat senyummu satu hari lagi, aku akan melakukannya tanpa ragu. Terima kasih telah menjadi rumah tempat hatiku pulang. Di hari spesialmu ini, aku hanya ingin kamu tahu: I would risk it all for you, today, tomorrow, and forever. Love u!";
        const extraMsgs = [
            "\"I'm falling even harder than before...\"",
            "Setiap detik bersamamu adalah anugerah terindah.",
            "Semesta tahu betapa aku sangat memujamu.",
            "Jangan pernah ragu, karena aku akan selalu di sini.",
            "Happy Birthday, My Everything. ❤️"
        ];

        // 1. SPARKLING HEART RAIN
        function startHeartRain() {
            const hearts = ['❤️', '💖', '✨', '💗', '🌸'];
            setInterval(() => {
                const heart = document.createElement('div');
                heart.className = 'heart-drop';
                heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
                const duration = Math.random() * 5 + 5;
                heart.style.animationDuration = duration + 's';
                document.body.appendChild(heart);
                setTimeout(() => { heart.remove(); }, duration * 1000);
            }, 400);
        }
        startHeartRain();

        // 2. Background Slider
        let currentIdx = 0;
        const slides = document.querySelectorAll('.slide');
        setInterval(() => {
            slides[currentIdx].classList.remove('active');
            currentIdx = (currentIdx + 1) % slides.length;
            slides[currentIdx].classList.add('active');
        }, 6000);

        // 3. Timer & Spesial Jam 00:00
        function updateTimer() {
            const now = new Date().getTime();
            const diff = bdayDate - now;

            if (diff <= 0) {
                // Perubahan spesial saat ultah tiba
                document.getElementById('timer-box').innerHTML = 
                    "<h2 style='font-family:\"Dancing Script\"; font-size:3rem; color: var(--accent); animation: heartPulse 1s infinite;'>HAPPY BIRTHDAY LOVE! ❤️</h2>";
                
                // Trigger ledakan confetti otomatis jika belum pernah dipicu
                if (!window.bdayCelebrated) {
                    triggerSurpriseBlast();
                    window.bdayCelebrated = true;
                }
                return;
            }

            document.getElementById('d').innerText = String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0');
            document.getElementById('h').innerText = String(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
            document.getElementById('m').innerText = String(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
            document.getElementById('s').innerText = String(Math.floor((diff % (1000 * 60)) / 1000)).padStart(2, '0');
        }
        setInterval(updateTimer, 1000);

        // Fungsi Ledakan Confetti Mewah
        function triggerSurpriseBlast() {
            var duration = 15 * 1000; // 15 detik ledakan
            var animationEnd = Date.now() + duration;
            var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

            function randomInRange(min, max) { return Math.random() * (max - min) + min; }

            var interval = setInterval(function() {
                var timeLeft = animationEnd - Date.now();
                if (timeLeft <= 0) return clearInterval(interval);

                var particleCount = 50 * (timeLeft / duration);
                confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
                confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
            }, 250);
        }

        // 4. Start Magic
        let typingStarted = false;
        function startTheMagic() {
            const audio = document.getElementById("myAudio");
            audio.play().catch(() => {
                console.log("Audio play blocked - needs user interaction first");
            });

            confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#ff2d75', '#ffffff'] });
            document.getElementById('gallery-target').scrollIntoView({ behavior: 'smooth' });
            
            if (!typingStarted) {
                document.getElementById('love-letter').style.display = 'block';
                let i = 0;
                function typing() {
                    if (i < msg.length) {
                        document.getElementById('typed-text').innerHTML += msg.charAt(i);
                        i++; setTimeout(typing, 40);
                    } else {
                        revealExtraMessages();
                    }
                }
                setTimeout(typing, 1000);
                typingStarted = true;
            }
        }

        function revealExtraMessages() {
            const container = document.getElementById('extra-container');
            extraMsgs.forEach((text, index) => {
                setTimeout(() => {
                    const bubble = document.createElement('div');
                    bubble.className = 'romantic-bubble';
                    bubble.innerHTML = text;
                    container.appendChild(bubble);
                    setTimeout(() => bubble.classList.add('show'), 100);
                    confetti({ particleCount: 20, spread: 50, origin: { y: 0.8 }, colors: ['#ffafbd'] });
                }, index * 2500);
            });
        }

        function openLoveMsg(t, d) {
            document.getElementById('modal-title').innerText = t;
            document.getElementById('modal-desc').innerText = d;
            document.getElementById('love-modal').style.display = 'flex';
        }
        function closeLoveMsg() { document.getElementById('love-modal').style.display = 'none'; }
    </script>
</body>
</html>
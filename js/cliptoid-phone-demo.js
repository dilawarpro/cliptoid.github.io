(() => {
  const root = document.getElementById('cliptoid-phone-demo');
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';

  if (!document.querySelector('link[href*="phone-demo.css"]')) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = '/css/cliptoid/phone-demo.css?v=20261202';
    document.head.appendChild(l);
  }

  const K = ['aria','c1','c2','c3','hero','ph','paste','dl','proc','share','copy','shareTo','copied','ready','hd','nowm','mp3','audio','dling','saved','savedSub','toast','saving','msgs','email','install'];
  const D = {
    en: ["Animated demo: copy a TikTok link, paste it into Cliptoid, then choose a quality and save the video","Copy the video link","Paste it into Cliptoid","Pick a quality and save","TikTok Downloader Without Watermark","Insert a TikTok video link here","Paste","Download","Processing...","Share","Copy link","Share to","Link copied","Your video is ready","Download HD","no watermark","Download MP3","Audio only","Downloading","Saved to gallery","Open your photos to watch it","Saved to your gallery","Saving to your device","Messages","Email","Install"],
    ar: ["عرض توضيحي متحرك: انسخ رابط تيك توك، والصقه في Cliptoid، ثم اختر الجودة واحفظ الفيديو","انسخ رابط الفيديو","الصقه في Cliptoid","اختر الجودة واحفظ","تحميل فيديو تيك توك بدون علامة مائية","الصق الرابط هنا","لصق","تحميل","جارٍ المعالجة...","مشاركة","نسخ الرابط","مشاركة إلى","تم نسخ الرابط","فيديوك جاهز","تحميل HD","بدون علامة مائية","تحميل MP3","صوت فقط","جارٍ التحميل","تم الحفظ في المعرض","افتح الصور لمشاهدته","تم الحفظ في معرض الصور","جارٍ الحفظ على جهازك","الرسائل","البريد","تثبيت"],
    de: ["Animierte Demo: TikTok-Link kopieren, in Cliptoid einfügen, Qualität wählen und Video speichern","Videolink kopieren","In Cliptoid einfügen","Qualität wählen und speichern","TikTok Downloader ohne Wasserzeichen","Link hier einfügen","Einfügen","Herunterladen","Wird verarbeitet...","Teilen","Link kopieren","Teilen mit","Link kopiert","Dein Video ist bereit","HD herunterladen","ohne Wasserzeichen","MP3 herunterladen","Nur Audio","Lädt herunter","In Galerie gespeichert","Öffne deine Fotos, um es anzusehen","In deiner Galerie gespeichert","Wird auf dem Gerät gespeichert","Nachrichten","E-Mail","Installieren"],
    es: ["Demostración animada: copia un enlace de TikTok, pégalo en Cliptoid, elige la calidad y guarda el video","Copia el enlace del video","Pégalo en Cliptoid","Elige la calidad y guarda","Descargar TikTok sin marca de agua","Pega el enlace aquí","Pegar","Descargar","Procesando...","Compartir","Copiar enlace","Compartir con","Enlace copiado","Tu video está listo","Descargar HD","sin marca de agua","Descargar MP3","Solo audio","Descargando","Guardado en la galería","Abre tus fotos para verlo","Guardado en tu galería","Guardando en tu dispositivo","Mensajes","Correo","Instalar"],
    fr: ["Démo animée : copiez un lien TikTok, collez-le dans Cliptoid, choisissez la qualité et enregistrez la vidéo","Copiez le lien de la vidéo","Collez-le dans Cliptoid","Choisissez la qualité et enregistrez","Télécharger TikTok sans filigrane","Collez le lien ici","Coller","Télécharger","Traitement...","Partager","Copier le lien","Partager avec","Lien copié","Votre vidéo est prête","Télécharger en HD","sans filigrane","Télécharger en MP3","Audio seul","Téléchargement","Enregistrée dans la galerie","Ouvrez vos photos pour la regarder","Enregistrée dans votre galerie","Enregistrement sur votre appareil","Messages","E-mail","Installer"],
    id: ["Demo animasi: salin tautan TikTok, tempel di Cliptoid, pilih kualitas, lalu simpan video","Salin tautan video","Tempel di Cliptoid","Pilih kualitas dan simpan","Unduh TikTok Tanpa Watermark","Tempel tautan di sini","Tempel","Unduh","Memproses...","Bagikan","Salin tautan","Bagikan ke","Tautan disalin","Videomu sudah siap","Unduh HD","tanpa watermark","Unduh MP3","Audio saja","Mengunduh","Tersimpan di galeri","Buka foto untuk menontonnya","Tersimpan di galerimu","Menyimpan ke perangkatmu","Pesan","Email","Pasang"],
    it: ["Demo animata: copia un link di TikTok, incollalo in Cliptoid, scegli la qualità e salva il video","Copia il link del video","Incollalo in Cliptoid","Scegli la qualità e salva","Scarica TikTok senza filigrana","Incolla qui il link","Incolla","Scarica","Elaborazione...","Condividi","Copia link","Condividi con","Link copiato","Il tuo video è pronto","Scarica in HD","senza filigrana","Scarica MP3","Solo audio","Download in corso","Salvato nella galleria","Apri le foto per guardarlo","Salvato nella tua galleria","Salvataggio sul dispositivo","Messaggi","Email","Installa"],
    ja: ["アニメーションデモ：TikTokのリンクをコピーし、Cliptoidに貼り付け、画質を選んで動画を保存します","動画のリンクをコピー","Cliptoidに貼り付け","画質を選んで保存","透かしなしTikTokダウンローダー","ここにリンクを貼り付け","貼り付け","ダウンロード","処理中...","シェア","リンクをコピー","共有先","リンクをコピーしました","動画の準備ができました","HDでダウンロード","透かしなし","MP3をダウンロード","音声のみ","ダウンロード中","ギャラリーに保存しました","写真アプリで再生できます","ギャラリーに保存しました","端末に保存中","メッセージ","メール","インストール"],
    ko: ["애니메이션 데모: TikTok 링크를 복사해 Cliptoid에 붙여넣고, 화질을 선택해 동영상을 저장합니다","영상 링크 복사","Cliptoid에 붙여넣기","화질 선택 후 저장","워터마크 없는 TikTok 다운로더","여기에 링크를 붙여넣으세요","붙여넣기","다운로드","처리 중...","공유","링크 복사","공유 대상","링크를 복사했습니다","영상이 준비되었습니다","HD 다운로드","워터마크 없음","MP3 다운로드","오디오만","다운로드 중","갤러리에 저장됨","사진 앱에서 확인하세요","갤러리에 저장했습니다","기기에 저장 중","메시지","이메일","설치"],
    ms: ["Demo animasi: salin pautan TikTok, tampal dalam Cliptoid, pilih kualiti dan simpan video","Salin pautan video","Tampal dalam Cliptoid","Pilih kualiti dan simpan","Muat Turun TikTok Tanpa Watermark","Tampal pautan di sini","Tampal","Muat turun","Memproses...","Kongsi","Salin pautan","Kongsi ke","Pautan disalin","Video anda sudah sedia","Muat turun HD","tanpa watermark","Muat turun MP3","Audio sahaja","Memuat turun","Disimpan ke galeri","Buka foto untuk menontonnya","Disimpan ke galeri anda","Menyimpan ke peranti anda","Mesej","E-mel","Pasang"],
    nl: ["Geanimeerde demo: kopieer een TikTok-link, plak hem in Cliptoid, kies de kwaliteit en bewaar de video","Kopieer de videolink","Plak hem in Cliptoid","Kies kwaliteit en bewaar","TikTok downloaden zonder watermerk","Plak hier de link","Plakken","Downloaden","Bezig met verwerken...","Delen","Link kopiëren","Delen met","Link gekopieerd","Je video is klaar","HD downloaden","zonder watermerk","MP3 downloaden","Alleen audio","Downloaden","Opgeslagen in galerij","Open je foto's om te kijken","Opgeslagen in je galerij","Opslaan op je apparaat","Berichten","E-mail","Installeren"],
    pl: ["Animowana prezentacja: skopiuj link z TikToka, wklej go w Cliptoid, wybierz jakość i zapisz wideo","Skopiuj link do wideo","Wklej go w Cliptoid","Wybierz jakość i zapisz","Pobieranie TikTok bez znaku wodnego","Wklej tutaj link","Wklej","Pobierz","Przetwarzanie...","Udostępnij","Kopiuj link","Udostępnij do","Skopiowano link","Twoje wideo jest gotowe","Pobierz HD","bez znaku wodnego","Pobierz MP3","Tylko dźwięk","Pobieranie","Zapisano w galerii","Otwórz zdjęcia, aby obejrzeć","Zapisano w galerii","Zapisywanie na urządzeniu","Wiadomości","E-mail","Zainstaluj"],
    pt: ["Demonstração animada: copie um link do TikTok, cole no Cliptoid, escolha a qualidade e salve o vídeo","Copie o link do vídeo","Cole no Cliptoid","Escolha a qualidade e salve","Baixar TikTok sem marca d'água","Cole o link aqui","Colar","Baixar","Processando...","Compartilhar","Copiar link","Compartilhar com","Link copiado","Seu vídeo está pronto","Baixar em HD","sem marca d'água","Baixar MP3","Somente áudio","Baixando","Salvo na galeria","Abra suas fotos para assistir","Salvo na sua galeria","Salvando no seu dispositivo","Mensagens","E-mail","Instalar"],
    ro: ["Demo animat: copiază un link TikTok, lipește-l în Cliptoid, alege calitatea și salvează videoclipul","Copiază linkul videoclipului","Lipește-l în Cliptoid","Alege calitatea și salvează","Descărcare TikTok fără filigran","Lipește linkul aici","Lipește","Descarcă","Se procesează...","Distribuie","Copiază linkul","Distribuie către","Link copiat","Videoclipul tău este gata","Descarcă HD","fără filigran","Descarcă MP3","Doar audio","Se descarcă","Salvat în galerie","Deschide pozele ca să-l vezi","Salvat în galeria ta","Se salvează pe dispozitiv","Mesaje","E-mail","Instalează"],
    ru: ["Анимированная демонстрация: скопируйте ссылку TikTok, вставьте в Cliptoid, выберите качество и сохраните видео","Скопируйте ссылку на видео","Вставьте её в Cliptoid","Выберите качество и сохраните","Скачать TikTok без водяного знака","Вставьте ссылку сюда","Вставить","Скачать","Обработка...","Поделиться","Копировать ссылку","Отправить","Ссылка скопирована","Ваше видео готово","Скачать в HD","без водяного знака","Скачать MP3","Только звук","Загрузка","Сохранено в галерее","Откройте фото, чтобы посмотреть","Сохранено в галерее","Сохранение на устройство","Сообщения","Почта","Установить"],
    th: ["สาธิตแบบเคลื่อนไหว: คัดลอกลิงก์ TikTok วางใน Cliptoid เลือกคุณภาพ แล้วบันทึกวิดีโอ","คัดลอกลิงก์วิดีโอ","วางใน Cliptoid","เลือกคุณภาพแล้วบันทึก","ดาวน์โหลด TikTok ไม่มีลายน้ำ","วางลิงก์ที่นี่","วาง","ดาวน์โหลด","กำลังประมวลผล...","แชร์","คัดลอกลิงก์","แชร์ไปยัง","คัดลอกลิงก์แล้ว","วิดีโอของคุณพร้อมแล้ว","ดาวน์โหลด HD","ไม่มีลายน้ำ","ดาวน์โหลด MP3","เฉพาะเสียง","กำลังดาวน์โหลด","บันทึกลงแกลเลอรีแล้ว","เปิดรูปภาพเพื่อดูวิดีโอ","บันทึกลงแกลเลอรีแล้ว","กำลังบันทึกลงอุปกรณ์","ข้อความ","อีเมล","ติดตั้ง"],
    tr: ["Animasyonlu demo: TikTok bağlantısını kopyalayın, Cliptoid'e yapıştırın, kaliteyi seçin ve videoyu kaydedin","Video bağlantısını kopyala","Cliptoid'e yapıştır","Kaliteyi seç ve kaydet","Filigransız TikTok İndirici","Bağlantıyı buraya yapıştır","Yapıştır","İndir","İşleniyor...","Paylaş","Bağlantıyı kopyala","Şuraya paylaş","Bağlantı kopyalandı","Videonuz hazır","HD indir","filigransız","MP3 indir","Yalnızca ses","İndiriliyor","Galeriye kaydedildi","İzlemek için fotoğraflarını aç","Galerine kaydedildi","Cihazına kaydediliyor","Mesajlar","E-posta","Yükle"],
    uk: ["Анімована демонстрація: скопіюйте посилання TikTok, вставте в Cliptoid, оберіть якість і збережіть відео","Скопіюйте посилання на відео","Вставте його в Cliptoid","Оберіть якість і збережіть","Завантажити TikTok без водяного знака","Вставте посилання сюди","Вставити","Завантажити","Обробка...","Поділитися","Копіювати посилання","Поділитися через","Посилання скопійовано","Ваше відео готове","Завантажити в HD","без водяного знака","Завантажити MP3","Лише звук","Завантаження","Збережено в галереї","Відкрийте фото, щоб переглянути","Збережено в галереї","Збереження на пристрій","Повідомлення","Пошта","Встановити"]
  };
  const code = (root.dataset.lang || document.documentElement.lang || 'en').toLowerCase().slice(0, 2);
  const t = {};
  K.forEach((k, i) => { t[k] = (D[code] || D.en)[i]; });
  const isEn = !D[code] || code === 'en';

  const history = isEn ? `
      <div class="cpd-history">
        <div class="cpd-history-title">Download History</div>
        <p>Use Cliptoid or download content to grow your streak and earn points.</p>
        <div class="cpd-streak">
          <svg viewBox="0 0 24 24"><path fill="#ff7a1a" d="M12 2c1 4.5 5.5 6.5 5.5 11.5a5.5 5.5 0 0 1-11 0c0-2 .8-3.6 2-4.8.3 1.6 1 2.6 2 2.8C10.5 8.5 10.5 5 12 2z"/><path fill="#ffc933" d="M12 12c.6 1.6 2.2 2.3 2.2 4.2a2.2 2.2 0 0 1-4.4 0c0-1 .5-1.8 1.2-2.4z"/></svg>
          <span class="cpd-n">1</span><span class="cpd-t">day streak</span><span class="cpd-sep"></span>
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#fbe7a8" stroke="#c98d1b" stroke-width="2"/><text x="12" y="16.5" text-anchor="middle" font-size="12" font-weight="800" fill="#c98d1b" font-family="system-ui,sans-serif">$</text></svg>
          <span class="cpd-p">0 points</span>
        </div>
        <div class="cpd-clear"><svg><use href="#cpd-i-trash"/></svg>Clear history</div>
      </div>` : '';
  const flag = isEn
    ? '<svg viewBox="0 0 60 30" width="20" height="14" preserveAspectRatio="none"><clipPath id="cpd-ukclip"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath><rect width="60" height="30" fill="#012169"/><path d="M0,0L60,30M60,0L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0L60,30M60,0L0,30" clip-path="url(#cpd-ukclip)" stroke="#C8102E" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></svg>'
    : code.toUpperCase();

  root.insertAdjacentHTML('beforeend', `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="cpd-i-heart" viewBox="0 0 24 24"><path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 2.8 4.5 6.4 4.5c2.1 0 3.7 1.1 4.6 2.6l1 1.6 1-1.6c.9-1.5 2.5-2.6 4.6-2.6 3.6 0 5.5 3.8 4 7.2C19.5 16.4 12 21 12 21z"/></symbol>
  <symbol id="cpd-i-chat" viewBox="0 0 24 24"><path fill="currentColor" d="M12 3C6.5 3 2.5 6.6 2.5 11.2c0 2.3 1 4.3 2.7 5.8-.2 1.5-.9 2.9-1.9 3.9 2.1-.1 3.9-.9 5.2-2 .9.3 1.9.4 3 .4 5.5 0 9.5-3.6 9.5-8.1S17.5 3 12 3z"/></symbol>
  <symbol id="cpd-i-share" viewBox="0 0 24 24"><path fill="currentColor" d="M14 3l8 8-8 8v-5c-5.5 0-9 1.8-11 5.5.6-6.2 4.5-10.5 11-11V3z"/></symbol>
  <symbol id="cpd-i-link" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></symbol>
  <symbol id="cpd-i-mail" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M3 6h18v12H3zM3 7l9 7 9-7"/></symbol>
  <symbol id="cpd-i-msg" viewBox="0 0 24 24"><path fill="currentColor" d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 1-1z"/></symbol>
  <symbol id="cpd-i-down" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M12 4v12m0 0l-5-5m5 5l5-5M5 20h14"/></symbol>
  <symbol id="cpd-i-check" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
  <symbol id="cpd-i-music" viewBox="0 0 24 24"><path fill="currentColor" d="M9 3v12.5A3.5 3.5 0 1 0 11 19V8l8-2v7.5A3.5 3.5 0 1 0 21 17V3z"/></symbol>
  <symbol id="cpd-i-bolt" viewBox="0 0 24 24"><path fill="currentColor" d="M13.5 2L4 14h6.5L9 22l10.5-13H13z"/></symbol>
  <symbol id="cpd-i-clip" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" d="M9 3.5h6v3.5H9zM15 5h2a1.5 1.5 0 0 1 1.5 1.5V20a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 20V6.5A1.5 1.5 0 0 1 7 5h2"/></symbol>
  <symbol id="cpd-i-trash" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M4 6.5h16M9 6.5V4h6v2.5M6 6.5l1 14h10l1-14M10 10.5v6M14 10.5v6"/></symbol>
  <symbol id="cpd-i-shield" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" d="M12 3l8 2.5v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6zM8.5 12l2.5 2.5 4.5-5"/></symbol>
  <symbol id="cpd-i-reload" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5"/></symbol>
</svg>
<div class="cpd-stage">
<div class="cpd-phone" role="img" aria-label="${t.aria}">
  <div class="cpd-screen" id="cpd-screen" data-theme="dark" data-scene="feed">
    <div class="cpd-island"></div>
    <div class="cpd-status"><span>9:41</span>
      <span><svg viewBox="0 0 24 24"><rect x="2" y="7" width="18" height="10" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4.5" y="9.5" width="10" height="5" rx="1" fill="currentColor"/><rect x="21" y="10" width="2" height="4" rx="1" fill="currentColor"/></svg></span>
    </div>
    <div class="cpd-chrome" aria-hidden="true">
      <div class="cpd-gap"></div>
      <div class="cpd-browser">
        <svg><use href="#cpd-i-shield"/></svg>
        <span class="cpd-ttl">cliptoid.com</span>
        <svg><use href="#cpd-i-reload"/></svg>
      </div>
      <div class="cpd-hdr">
        <div class="cpd-logo">
          <svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#00d8d8"/><rect x="5" y="4.5" width="14" height="4" rx="1" fill="#fff"/><polygon fill="#fff" points="9,8.5 15,8.5 15,12.5 18.5,12.5 12,19.5 5.5,12.5 9,12.5"/></svg>
          CLIPTOID
        </div>
        <div class="cpd-install"><i><svg><use href="#cpd-i-down"/></svg></i>${t.install}</div>
        <span class="cpd-flag">${flag}</span>
        <div class="cpd-burger"><span></span><span></span><span></span></div>
      </div>
    </div>
    <div class="cpd-coach" id="cpd-coach"><b id="cpd-coachNum">1</b><span id="cpd-coachTxt">${t.c1}</span></div>
    <div class="cpd-scene cpd-feed cpd-active" id="cpd-sceneFeed">
      <div class="cpd-orb cpd-a"></div><div class="cpd-orb cpd-b"></div><div class="cpd-orb cpd-c"></div>
      <div class="cpd-feed-tabs"><span>Following</span><span>For You</span></div>
      <div class="cpd-rail">
        <div class="cpd-avatar"></div>
        <button type="button" tabindex="-1"><svg><use href="#cpd-i-heart"/></svg>24.1K</button>
        <button type="button" tabindex="-1"><svg><use href="#cpd-i-chat"/></svg>812</button>
        <button type="button" tabindex="-1" id="cpd-shareBtn"><svg><use href="#cpd-i-share"/></svg>${t.share}</button>
      </div>
      <div class="cpd-caption"><b>@maya.cooks</b>15-minute garlic noodles that actually work
        <div class="cpd-song"><svg><use href="#cpd-i-music"/></svg>Original sound</div>
      </div>
      <div class="cpd-tabbar"><span>Home</span><span>Friends</span><i></i><span>Inbox</span><span>Profile</span></div>
      <div class="cpd-scrim" id="cpd-scrim"></div>
      <div class="cpd-sheet" id="cpd-sheet">
        <div class="cpd-grab"></div>
        <div class="cpd-sheet-title">${t.shareTo}</div>
        <div class="cpd-opts">
          <div><div class="cpd-ico" style="background:#2fb36b"><svg><use href="#cpd-i-msg"/></svg></div>${t.msgs}</div>
          <div><div class="cpd-ico" style="background:#4a7cff"><svg><use href="#cpd-i-mail"/></svg></div>${t.email}</div>
          <div id="cpd-copyBtn"><div class="cpd-ico" style="background:var(--grad)"><svg><use href="#cpd-i-link"/></svg></div>${t.copy}</div>
        </div>
      </div>
      <div class="cpd-toast" id="cpd-toast1"><svg><use href="#cpd-i-check"/></svg>${t.copied}</div>
    </div>
    <div class="cpd-scene cpd-site" id="cpd-sceneSite">
      <div class="cpd-hero">
        <div class="cpd-hero-title">${t.hero}</div>
        <div class="cpd-dl-card">
          <div class="cpd-field" id="cpd-field">
            <span class="cpd-txt"><span class="cpd-ph" id="cpd-ph">${t.ph}</span><span class="cpd-url" id="cpd-urlText"></span><span class="cpd-caret cpd-hide" id="cpd-caret"></span></span>
            <span class="cpd-paste" id="cpd-pasteBtn"><svg><use href="#cpd-i-clip"/></svg>${t.paste}</span>
          </div>
          <button class="cpd-dl" id="cpd-dlBtn" type="button" tabindex="-1">
            <span class="cpd-spin cpd-hide" id="cpd-spin" aria-hidden="true"></span>
            <svg id="cpd-bolt"><use href="#cpd-i-bolt"/></svg><span id="cpd-dlTxt">${t.dl}</span>
          </button>
        </div>
      </div>${history}
    </div>
    <div class="cpd-scene cpd-result" id="cpd-sceneResult">
      <div class="cpd-res-hero">
        <div class="cpd-res-title"><span class="cpd-ok"><svg><use href="#cpd-i-check"/></svg></span>${t.ready}</div>
      </div>
      <div class="cpd-res-card">
        <div class="cpd-vid">
          <div class="cpd-thumb"><i></i></div>
          <div><b>15-minute garlic noodles that actually work</b><small>@maya.cooks, 0:24</small></div>
        </div>
        <button class="cpd-dlopt cpd-primary" id="cpd-hdBtn" type="button" tabindex="-1">
          <span class="cpd-fill" id="cpd-fill"></span>
          <span class="cpd-lbl"><span id="cpd-hdTxt">${t.hd}</span><small id="cpd-hdSub">1080p, ${t.nowm}, 6.2 MB</small></span>
          <span class="cpd-side"><svg id="cpd-hdIco"><use href="#cpd-i-down"/></svg></span>
        </button>
        <button class="cpd-dlopt cpd-plain" type="button" tabindex="-1">
          <span class="cpd-lbl">${t.hd.replace('HD', 'SD')}<small>720p, 3.1 MB</small></span><span class="cpd-side"><svg><use href="#cpd-i-down"/></svg></span>
        </button>
        <button class="cpd-dlopt cpd-plain cpd-last" type="button" tabindex="-1">
          <span class="cpd-lbl">${t.mp3}<small>${t.audio}, 0.9 MB</small></span><span class="cpd-side"><svg><use href="#cpd-i-down"/></svg></span>
        </button>
      </div>
      <div class="cpd-toast" id="cpd-toast3"><svg><use href="#cpd-i-check"/></svg>${t.toast}</div>
    </div>
    <div class="cpd-touch" id="cpd-touch"><span class="cpd-ring"></span><span class="cpd-dot"></span></div>
  </div>
</div>
</div>`);

  const $ = s => root.querySelector(s);
  const screen = $('#cpd-screen'), touch = $('#cpd-touch');
  const scenes = { feed: $('#cpd-sceneFeed'), site: $('#cpd-sceneSite'), result: $('#cpd-sceneResult') };
  const LINK = 'https://vm.tiktok.com/ZMh8k2Lq/';
  let token = 0, paused = false, inView = true;

  const syncPause = () => { paused = !inView || document.hidden; };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(e => { inView = e[0].isIntersecting; syncPause(); }, { threshold: 0.05 }).observe(root);
  }
  document.addEventListener('visibilitychange', syncPause);

  const wait = async (ms, tk) => {
    let left = ms;
    while (left > 0) {
      if (tk !== token) throw 'cancel';
      if (paused) { await new Promise(r => setTimeout(r, 100)); continue; }
      const d = Math.min(50, left);
      await new Promise(r => setTimeout(r, d));
      left -= d;
    }
    if (tk !== token) throw 'cancel';
  };

  const showScene = (name, theme) => {
    Object.entries(scenes).forEach(([k, el]) => el.classList.toggle('cpd-active', k === name));
    screen.dataset.theme = theme;
    screen.dataset.scene = name;
  };
  const setCoach = (n, text) => {
    const coach = $('#cpd-coach');
    coach.classList.add('cpd-swap');
    setTimeout(() => {
      $('#cpd-coachNum').textContent = n;
      $('#cpd-coachTxt').textContent = text;
      coach.classList.remove('cpd-swap');
    }, 220);
  };
  const centerOf = el => {
    const s = screen.getBoundingClientRect(), r = el.getBoundingClientRect();
    const k = s.width / screen.offsetWidth || 1;
    return { x: (r.left - s.left + r.width / 2) / k, y: (r.top - s.top + r.height / 2) / k };
  };
  const placeTouch = (x, y) => {
    touch.classList.add('cpd-instant');
    touch.style.transform = `translate(${x}px, ${y}px)`;
    void touch.offsetWidth;
    touch.classList.remove('cpd-instant');
  };
  const moveTo = el => {
    const { x, y } = centerOf(el);
    touch.style.opacity = 1;
    touch.style.transform = `translate(${x}px, ${y}px)`;
  };
  const tap = async (el, tk) => {
    touch.classList.add('cpd-tap');
    el.classList.add('cpd-pressed');
    await wait(170, tk);
    touch.classList.remove('cpd-tap');
    el.classList.remove('cpd-pressed');
  };
  const startTouch = () => { touch.style.opacity = 0; placeTouch(250, 540); };

  const resetFeed = () => {
    $('#cpd-sheet').classList.remove('cpd-show'); $('#cpd-scrim').classList.remove('cpd-show');
    $('#cpd-toast1').classList.remove('cpd-show');
  };
  const resetSite = () => {
    $('#cpd-field').classList.remove('cpd-focus');
    $('#cpd-urlText').textContent = ''; $('#cpd-ph').classList.remove('cpd-hide');
    $('#cpd-caret').classList.add('cpd-hide');
    $('#cpd-spin').classList.add('cpd-hide'); $('#cpd-bolt').classList.remove('cpd-hide');
    $('#cpd-dlTxt').textContent = t.dl;
  };
  const resetResult = () => {
    $('#cpd-fill').style.width = '0';
    $('#cpd-hdBtn').classList.remove('cpd-done');
    $('#cpd-hdTxt').textContent = t.hd;
    $('#cpd-hdSub').textContent = '1080p, ' + t.nowm + ', 6.2 MB';
    $('#cpd-hdIco').innerHTML = '<use href="#cpd-i-down"/>';
    $('#cpd-toast3').classList.remove('cpd-show');
  };

  const steps = [
    async tk => {
      const w = ms => wait(ms, tk);
      resetFeed(); showScene('feed', 'dark'); startTouch();
      setCoach(1, t.c1);
      await w(1100);
      moveTo($('#cpd-shareBtn')); await w(1000);
      await tap($('#cpd-shareBtn'), tk);
      $('#cpd-scrim').classList.add('cpd-show'); $('#cpd-sheet').classList.add('cpd-show');
      await w(900);
      moveTo($('#cpd-copyBtn')); await w(1000);
      await tap($('#cpd-copyBtn'), tk);
      $('#cpd-toast1').classList.add('cpd-show');
      await w(1500);
      $('#cpd-sheet').classList.remove('cpd-show'); $('#cpd-scrim').classList.remove('cpd-show');
      await w(500);
    },
    async tk => {
      const w = ms => wait(ms, tk);
      resetSite(); showScene('site', 'light'); startTouch();
      setCoach(2, t.c2);
      await w(1100);
      moveTo($('#cpd-field')); await w(1000);
      await tap($('#cpd-field'), tk);
      $('#cpd-field').classList.add('cpd-focus'); $('#cpd-caret').classList.remove('cpd-hide');
      await w(500);
      moveTo($('#cpd-pasteBtn')); await w(950);
      await tap($('#cpd-pasteBtn'), tk);
      $('#cpd-ph').classList.add('cpd-hide');
      for (let i = 1; i <= LINK.length; i++) {
        $('#cpd-urlText').textContent = LINK.slice(0, i);
        await w(22);
      }
      await w(600);
      moveTo($('#cpd-dlBtn')); await w(1000);
      await tap($('#cpd-dlBtn'), tk);
      $('#cpd-bolt').classList.add('cpd-hide'); $('#cpd-spin').classList.remove('cpd-hide');
      $('#cpd-dlTxt').textContent = t.proc;
      await w(1300);
    },
    async tk => {
      const w = ms => wait(ms, tk);
      resetResult(); showScene('result', 'light'); startTouch();
      setCoach(3, t.c3);
      await w(1100);
      moveTo($('#cpd-hdBtn')); await w(1000);
      await tap($('#cpd-hdBtn'), tk);
      $('#cpd-hdSub').textContent = t.saving;
      for (let p = 0; p <= 100; p += 4) {
        $('#cpd-fill').style.width = p + '%';
        $('#cpd-hdTxt').textContent = t.dling + ' ' + p + '%';
        await w(55);
      }
      $('#cpd-hdBtn').classList.add('cpd-done');
      $('#cpd-hdTxt').textContent = t.saved;
      $('#cpd-hdSub').textContent = t.savedSub;
      $('#cpd-hdIco').innerHTML = '<use href="#cpd-i-check"/>';
      $('#cpd-toast3').classList.add('cpd-show');
      touch.style.opacity = 0;
      await w(2800);
    }
  ];

  const run = async () => {
    const tk = ++token;
    try {
      let i = 0;
      while (true) { await steps[i](tk); i = (i + 1) % steps.length; }
    } catch (e) { if (e !== 'cancel') throw e; }
  };
  run();
})();

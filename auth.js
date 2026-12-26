(() => {
  const el = id => document.getElementById(id);
  const msg = t => el('msg').textContent = t;
  const read = k => localStorage.getItem(k);
  const write = (k, v) => localStorage.setItem(k, v);
  let started = false;

  function start() {
    if (started) return;
    started = true;
    el('login').remove();
    const s = document.createElement('script');
    s.src = 'game.js';
    document.body.appendChild(s);
  }
  function guestButton() {
    el('guest').hidden = false;
    el('guest').onclick = start;
  }

  const cfg = window.FIREBASE_CONFIG;
  if (!cfg.apiKey || !window.firebase) {
    msg(cfg.apiKey ? 'โหลดระบบล็อกอินไม่สำเร็จ' : 'ยังไม่ได้ตั้งค่า Firebase');
    return guestButton();
  }
  firebase.initializeApp(cfg);
  const auth = firebase.auth(), db = firebase.firestore();

  el('google').onclick = () =>
    auth.signInWithPopup(new firebase.auth.GoogleAuthProvider())
      .catch(e => msg('ล็อกอินไม่สำเร็จ: ' + e.code));

  auth.onAuthStateChanged(async user => {
    if (started) return;
    if (!user) {
      msg('ล็อกอินเพื่อเซฟเกมข้ามเครื่อง');
      el('google').hidden = false;
      return guestButton();
    }
    el('google').hidden = el('guest').hidden = true;
    msg('กำลังโหลดเซฟ...');
    const ref = db.collection('saves').doc(user.uid);
    let cloud;
    try {
      const snap = await ref.get({ source: 'server' });
      cloud = snap.exists ? snap.data() : null;
    } catch (e) {
      msg('โหลดเซฟไม่สำเร็จ ลองรีเฟรชหน้า (' + e.code + ')');
      return;
    }

    // เลือกเซฟ: ใช้คลาวด์ เว้นแต่เครื่องนี้มีเซฟของบัญชีเดียวกันที่ใหม่กว่า
    const owner = read('wblade_owner');
    const localT = Number(read('wblade_t')) || 0;
    if (cloud && !(owner === user.uid && localT > cloud.t && read('wblade'))) {
      write('wblade', cloud.data);
      write('wblade_t', cloud.t);
    } else if (!cloud && owner && owner !== user.uid) {
      localStorage.removeItem('wblade'); // เซฟของบัญชีอื่น
    }
    write('wblade_owner', user.uid);

    let last = read('wblade'), sent = cloud ? cloud.data : null;
    let cloudT = cloud ? cloud.t : 0, stale = false;

    window.onGameSave = v => {
      if (stale || v === last) return;
      last = v;
      write('wblade_t', Date.now());
    };
    async function upload() {
      const data = read('wblade');
      if (stale || !data || data === sent) return true;
      const t = Number(read('wblade_t')) || Date.now();
      try {
        // ไม่เขียนทับเซฟที่ใหม่กว่าจากเครื่องอื่น
        await db.runTransaction(async tx => {
          const snap = await tx.get(ref);
          if (snap.exists && snap.data().t > cloudT) throw new Error('newer');
          tx.set(ref, { data, t });
        });
        sent = data;
        cloudT = t;
        return true;
      } catch (e) {
        if (e.message === 'newer') { stale = true; location.reload(); }
        return false;
      }
    }
    window.gameLogout = async () => {
      if (!await upload() && !confirm('อัปโหลดเซฟไม่สำเร็จ ออกจากระบบต่อไหม')) return;
      await auth.signOut();
      location.reload();
    };
    setInterval(upload, 60000);
    document.addEventListener('visibilitychange', upload);
    start();
  });
})();

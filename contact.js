/* kuku — shared click-to-contact widget.
   Self-injecting floating button -> WhatsApp / Email / SMS, message pre-filled
   with the page it was opened from. Include once per page: <script src="/contact.js" defer></script>
   Icons are real markup from the Reinhart-py/Svg pack (currentColor).
   The pack has no WhatsApp/brand logo and no plain X, so the closest pack icons are used
   (live-chat for WhatsApp, sms for SMS) and the launcher toggles line<->filled instead of an X. */
(function(){
  if (window.__kukuContact) return; window.__kukuContact = true;

  var PHONE = '13153701897';            // +1 315 370 1897
  var EMAIL = 'reinhart96x+kuku@gmail.com';

  /* ---- which page are we on ---- */
  function pageName(){
    var seg = location.pathname.replace(/\/+$/,'').split('/').pop() || 'home';
    if (seg === 'index.html' || seg === '') seg = 'home';
    return seg.replace(/[-_]/g,' ').replace(/\b\w/g, function(c){return c.toUpperCase();});
  }
  var PG = pageName();
  var MSG = 'Hi kuku — I came from your "' + PG + '" page and would like to talk about a project.';
  var SUBJ = 'kuku enquiry — from the ' + PG + ' page';

  var LINKS = {
    whatsapp: 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(MSG),
    email: 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(SUBJ) + '&body=' + encodeURIComponent(MSG),
    sms: 'sms:+' + PHONE + '?body=' + encodeURIComponent(MSG)
  };

  /* ---- real pack icons (Reinhart-py/Svg) ---- */
  var IC = {
    chatLine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.2A8 8 0 1 1 20 12z"/><path stroke-width="2" d="M8.5 12h0M12 12h0M15.5 12h0"/></svg>',
    chatFill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><mask id="kc-f-chat" maskUnits="userSpaceOnUse" x="-1" y="-1" width="26" height="26"><g fill="#fff" stroke="#fff"><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.2A8 8 0 1 1 20 12z"/></g><g stroke="#fff" stroke-width="2"><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.2A8 8 0 1 1 20 12z"/></g><g stroke="#000"><path stroke-width="2" d="M8.5 12h0M12 12h0M15.5 12h0"/></g></mask><rect x="-1" y="-1" width="26" height="26" fill="currentColor" stroke="none" mask="url(#kc-f-chat)"/></svg>',
    liveChat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><mask id="kc-s-livechat" maskUnits="userSpaceOnUse" x="-1" y="-1" width="26" height="26"><g fill="#fff" stroke="none"><path d="M5 3h14a2.5 2.5 0 0 1 2.5 2.5v9A2.5 2.5 0 0 1 19 17H10.5l-5 4v-4H5a2.5 2.5 0 0 1-2.5-2.5v-9A2.5 2.5 0 0 1 5 3z"/></g><g stroke="#000"><path d="M8 10h0M12 10h0M16 10h0" stroke-width="2.2"/></g><g fill="#000" stroke="#000" stroke-width="3"><circle cx="19.5" cy="4.5" r="2.5"/></g><g fill="#fff" stroke="none"><circle cx="19.5" cy="4.5" r="2.5"/></g></mask><rect x="-1" y="-1" width="26" height="26" fill="currentColor" stroke="none" mask="url(#kc-s-livechat)"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M3 6.5l9 6.5 9-6.5"/></svg>',
    sms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><mask id="kc-s-sms" maskUnits="userSpaceOnUse" x="-1" y="-1" width="26" height="26"><g fill="#fff" stroke="none"><rect x="3" y="2.5" width="11.5" height="19" rx="2.5"/></g><g stroke="#000"><path d="M7.5 5.2h2.5" stroke-width="1.2"/><path d="M7 18.8h3.5" stroke-width="1.2"/></g><g fill="#000" stroke="#000" stroke-width="3"><path d="M13 7.5h6.5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H16l-3 2.5v-2.5h0a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2z"/></g><g fill="#fff" stroke="none"><path d="M13 7.5h6.5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H16l-3 2.5v-2.5h0a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2z"/></g><g stroke="#000"><path d="M14 12h0M16.25 12h0M18.5 12h0" stroke-width="1.6"/></g></mask><rect x="-1" y="-1" width="26" height="26" fill="currentColor" stroke="none" mask="url(#kc-s-sms)"/></svg>'
  };

  /* ---- styles ---- */
  var css = ''
  + '#kc-root{position:fixed;right:22px;bottom:22px;z-index:2147483000;font-family:"Sora","Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased}'
  + '#kc-root *{box-sizing:border-box}'
  + '#kc-launch{width:54px;height:54px;border-radius:50%;border:1px solid rgba(255,255,255,.14);background:rgba(20,20,19,.82);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#f2f1ee;cursor:pointer;display:grid;place-items:center;box-shadow:0 10px 30px rgba(0,0,0,.35);transition:transform .25s cubic-bezier(.2,.8,.2,1),background .2s}'
  + '#kc-launch:hover{transform:translateY(-3px)}'
  + '#kc-launch svg{width:24px;height:24px}'
  + '#kc-dot{position:absolute;top:2px;right:2px;width:11px;height:11px;border-radius:50%;background:#ff5b2e;border:2px solid rgba(20,20,19,.9)}'
  + '#kc-panel{position:absolute;right:0;bottom:66px;width:264px;background:rgba(18,18,17,.86);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:14px;box-shadow:0 18px 50px rgba(0,0,0,.45);color:#f2f1ee;transform:translateY(10px) scale(.96);transform-origin:bottom right;opacity:0;pointer-events:none;transition:opacity .22s,transform .22s cubic-bezier(.2,.8,.2,1)}'
  + '#kc-root.open #kc-panel{opacity:1;transform:translateY(0) scale(1);pointer-events:auto}'
  + '#kc-head{font-size:16px;font-weight:600;letter-spacing:-.01em}'
  + '#kc-sub{font-size:12px;color:#8a8882;margin-top:2px;margin-bottom:12px}'
  + '.kc-opt{display:flex;align-items:center;gap:12px;padding:10px;border-radius:11px;text-decoration:none;color:#f2f1ee;transition:background .18s}'
  + '.kc-opt:hover{background:rgba(255,255,255,.07)}'
  + '.kc-ico{width:38px;height:38px;border-radius:10px;flex:none;display:grid;place-items:center;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08)}'
  + '.kc-ico svg{width:20px;height:20px}'
  + '.kc-tx b{display:block;font-size:14px;font-weight:600;line-height:1.2}'
  + '.kc-tx span{font-size:11px;color:#8a8882}'
  + '.kc-arrow{margin-left:auto;color:#5a5955;font-size:15px}'
  + '#kc-foot{font-size:10px;color:#6c6a64;text-align:center;margin-top:10px;letter-spacing:.02em}'
  + '@media(max-width:600px){#kc-root{right:16px;bottom:16px}#kc-panel{width:min(264px,calc(100vw - 32px))}}'
  + '@media(prefers-reduced-motion:reduce){#kc-launch,#kc-panel{transition:none}}';

  function opt(href, icon, label, sub){
    return '<a class="kc-opt" href="'+href+'" target="_blank" rel="noopener">'
      + '<span class="kc-ico">'+icon+'</span>'
      + '<span class="kc-tx"><b>'+label+'</b><span>'+sub+'</span></span>'
      + '<span class="kc-arrow">↗</span></a>';
  }

  function build(){
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var root = document.createElement('div'); root.id = 'kc-root';
    root.innerHTML =
        '<div id="kc-panel" role="dialog" aria-label="Contact kuku">'
      +   '<div id="kc-head">Let’s talk</div>'
      +   '<div id="kc-sub">We usually reply within a day.</div>'
      +   opt(LINKS.whatsapp, IC.liveChat, 'WhatsApp', 'Chat with us now')
      +   opt(LINKS.email, IC.mail, 'Email', EMAIL.replace('+kuku',''))
      +   opt(LINKS.sms, IC.sms, 'Text message', 'Send an SMS')
      +   '<div id="kc-foot">From the '+PG+' page</div>'
      + '</div>'
      + '<button id="kc-launch" aria-label="Contact us" aria-expanded="false">'
      +   '<span id="kc-icon">'+IC.chatLine+'</span><span id="kc-dot"></span>'
      + '</button>';
    document.body.appendChild(root);

    var launch = root.querySelector('#kc-launch');
    var icon = root.querySelector('#kc-icon');
    function setOpen(o){
      root.classList.toggle('open', o);
      launch.setAttribute('aria-expanded', o ? 'true' : 'false');
      icon.innerHTML = o ? IC.chatFill : IC.chatLine;
    }
    launch.addEventListener('click', function(e){ e.stopPropagation(); setOpen(!root.classList.contains('open')); });
    document.addEventListener('click', function(e){ if(!root.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', function(e){ if(e.key==='Escape') setOpen(false); });

    /* don't float over a full-screen intro overlay (e.g. the gallery page) */
    var intro = document.querySelector('.intro');
    if (intro && !intro.classList.contains('gone')){
      root.style.display = 'none';
      var mo = new MutationObserver(function(){
        if (intro.classList.contains('gone')){ root.style.display=''; mo.disconnect(); }
      });
      mo.observe(intro, {attributes:true, attributeFilter:['class']});
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();

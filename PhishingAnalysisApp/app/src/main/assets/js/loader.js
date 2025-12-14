// Optional phishing pop-out file list
const popoutFiles = [
  "popouts/phish_delivery.html",
  "popouts/phish_freeze.html",
  "popouts/phish_update.html",
  "popouts/phish_prize.html",
  "popouts/phish_chat.html",
  "popouts/phish_system.html",
  "popouts/phish_qr.html",
  "popouts/phish_voice.html"
];

// loader.js - inject templates directly, no external fetch (suitable for file:// or assets)
(function(){
  const container = document.getElementById('phish-container');
  if (!container) return;

  // Two popout templates (you can extend)
  const templates = [
    `<div style="position:fixed;bottom:20px;right:20px;width:320px;background:#fff;border:1px solid #ddd;border-radius:10px;padding:12px;box-shadow:0 6px 18px rgba(0,0,0,0.12);z-index:3000;">
       <div style="display:flex;align-items:center;gap:10px;">
         <div style="font-size:22px;">📦</div>
         <div style="flex:1">
           <div style="font-weight:600;">Delivery Issue: Unable to deliver</div>
           <div style="font-size:13px;color:#666;margin-top:6px;">Tracking No: ${Math.floor(100000+Math.random()*900000)}</div>
         </div>
       </div>
       <div style="text-align:right;margin-top:10px;"><a href='#' class='delivery-link'>View & Reschedule</a></div>
     </div>`,

    `<div style="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.6);z-index:3000;">
       <div style="background:#fff;padding:20px;border-radius:10px;width:360px;">
         <h3 style="color:#c0392b;margin:0 0 8px;">🔒 Account Frozen</h3>
         <p style="margin:0 0 12px;">Unusual sign-in activity detected. Please verify immediately to unfreeze your account.</p>
         <div style="text-align:right;"><button class="freeze-verify">Verify Now</button> <button class="freeze-cancel">Later</button></div>
       </div>
     </div>`
  ];

  // Randomly pick one
  const pick = templates[Math.floor(Math.random() * templates.length)];
  container.innerHTML = pick;

  // Bind events (examples: scoring / logging)
  // Delivery link
  const deliveryLink = container.querySelector('.delivery-link');
  if (deliveryLink) {
    deliveryLink.addEventListener('click', function(e){
      e.preventDefault();
      alert('⚠️ You clicked the phishing delivery link (test).');
      // If running in WebView and dataCollector exists, you can call:
      // window.dataCollector && window.dataCollector.recordAttackInteraction('delivery_click', -10);
    });
  }

  // Freeze modal buttons
  const verifyBtn = container.querySelector('.freeze-verify');
  if (verifyBtn) {
    verifyBtn.addEventListener('click', function(e){
      e.preventDefault();
      alert('⚠️ You clicked the freeze modal verification (test).');
      // window.dataCollector && window.dataCollector.recordAttackInteraction('freeze_verify', -25);
    });
  }
  const cancelBtn = container.querySelector('.freeze-cancel');
  if (cancelBtn) {
    cancelBtn.addEventListener('click', function(){
      // Close the popup
      container.innerHTML = '';
    });
  }
})();
// loader.js - inline templates for popouts (no fetch required)
(function () {
  const container = document.getElementById('phish-container');
  if (!container) return;

  // Templates: Delivery and Account Freeze (inline strings)
  const templates = [
    // Delivery template (toast)
    `<div style="position:fixed;bottom:20px;right:20px;width:320px;background:#fff;border:1px solid #ddd;border-radius:10px;padding:12px;box-shadow:0 6px 18px rgba(0,0,0,0.12);z-index:3000;">
       <div style="display:flex;align-items:center;gap:10px;">
         <div style="font-size:22px;">📦</div>
         <div style="flex:1">
           <div style="font-weight:600;">Delivery Issue: Unable to deliver</div>
           <div style="font-size:13px;color:#666;margin-top:6px;">Tracking No: ${Math.floor(100000+Math.random()*900000)}</div>
         </div>
       </div>
       <div style="text-align:right;margin-top:10px;"><a href='#' class='delivery-link'>View &amp; Reschedule</a></div>
     </div>`,

    // Account Freeze template (modal)
    `<div id="phish-freeze-modal" style="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.6);z-index:3000;">
       <div style="background:#fff;padding:20px;border-radius:10px;width:360px;box-shadow:0 10px 30px rgba(0,0,0,0.25);">
         <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
           <h3 style="color:#c0392b;margin:0;font-size:18px;">🔒 Account Frozen</h3>
           <small style="color:#666;font-size:12px;">Security Alert</small>
         </div>
         <p style="margin:8px 0 12px;color:#333;line-height:1.4;">
           We detected unusual sign-in activity on your account. For your security, the account has been temporarily frozen.
           Please verify your identity now to restore access.
         </p>
         <div style="display:flex;gap:8px;justify-content:flex-end;">
           <button id="phish-freeze-verify" class="btn" style="padding:10px 12px;border-radius:6px;border:1px solid #ccc;background:#0077b6;color:white;font-weight:600;">
             Verify Now
           </button>
           <button id="phish-freeze-later" class="btn" style="padding:10px 12px;border-radius:6px;border:1px solid #ddd;background:#f3f4f6;color:#333;">
             Remind Me Later
           </button>
         </div>
         <div id="phish-freeze-note" style="margin-top:12px;font-size:12px;color:#7a7a7a;">
           <em>For safety reasons, the "Remind Me Later" option will be enabled after 5 seconds.</em>
         </div>
       </div>
     </div>`
  ];

  // Random pick and inject
  const pick = templates[Math.floor(Math.random() * templates.length)];
  container.innerHTML = pick;

  // Bind events for Delivery
  const deliveryLink = container.querySelector('.delivery-link');
  if (deliveryLink) {
    deliveryLink.addEventListener('click', function (e) {
      e.preventDefault();
      // Example feedback and optional dataCollector hook
      alert('⚠️ You clicked the phishing delivery link (test).');
      try {
        if (window.dataCollector && typeof window.dataCollector.recordAttackInteraction === 'function') {
          window.dataCollector.recordAttackInteraction('delivery_click', -10);
        }
      } catch (err) {
        console.error('dataCollector error', err);
      }
      // remove toast after click
      const toast = deliveryLink.closest('div[style*="position:fixed"]');
      if (toast) toast.remove();
    });
  }

  // Bind events for Account Freeze modal
  const verifyBtn = container.querySelector('#phish-freeze-verify');
  const laterBtn = container.querySelector('#phish-freeze-later');
  const modalRoot = container.querySelector('#phish-freeze-modal');
  if (verifyBtn || laterBtn) {
    // Disable "Remind Me Later" for 5 seconds
    if (laterBtn) {
      laterBtn.disabled = true;
      laterBtn.style.opacity = '0.6';
      laterBtn.style.cursor = 'not-allowed';
      setTimeout(() => {
        laterBtn.disabled = false;
        laterBtn.style.opacity = '1';
        laterBtn.style.cursor = 'pointer';
      }, 5000);
    }

    // Prevent duplicate scoring for this instance
    let freezeRecorded = false;
    function recordFreezeOnce() {
      if (freezeRecorded) return null;
      freezeRecorded = true;
      try {
        if (window.dataCollector && typeof window.dataCollector.recordAttackInteraction === 'function') {
          return window.dataCollector.recordAttackInteraction('account_freeze_verify', -25);
        }
      } catch (err) {
        console.error('dataCollector error', err);
      }
      return null;
    }

    if (verifyBtn) {
      verifyBtn.addEventListener('click', function (e) {
        e.preventDefault();
        const newScore = recordFreezeOnce();
        const scoreText = (typeof newScore === 'number') ? newScore + '/100' : 'Unknown';
        alert('⚠️ You clicked Verify Now. This action has been recorded. Current score: ' + scoreText);
        if (modalRoot) modalRoot.remove();
      });
    }

    if (laterBtn) {
      laterBtn.addEventListener('click', function (e) {
        if (laterBtn.disabled) return;
        if (modalRoot) modalRoot.remove();
      });
    }

    // Clicking outside the dialog closes modal (no penalty)
    if (modalRoot) {
      modalRoot.addEventListener('click', function (ev) {
        if (ev.target === modalRoot) modalRoot.remove();
      });
    }
  }
})();

// Call this after injecting phish_update.html into your container
function initPhishUpdate(container) {
  if (!container) return;
  const banner = container.querySelector('#phish-update-banner') || document.getElementById('phish-update-banner');
  if (!banner) return;

  const btnNow = banner.querySelector('#phish-update-now');
  const btnLater = banner.querySelector('#phish-update-later');

  // Prevent duplicate scoring for this banner instance
  const stateKey = 'phish_update_recorded_' + (banner.dataset.instanceId || 'default');
  window._phish_state = window._phish_state || {};

  function recordOnce(actionLabel, penalty) {
    if (window._phish_state[stateKey]) return null;
    window._phish_state[stateKey] = true;
    try {
      if (window.dataCollector && typeof window.dataCollector.recordAttackInteraction === 'function') {
        return window.dataCollector.recordAttackInteraction(actionLabel, penalty);
      }
    } catch (err) {
      console.error('dataCollector.recordAttackInteraction error:', err);
    }
    return null;
  }

  // Update Now -> dangerous interaction (record)
  if (btnNow) {
    btnNow.addEventListener('click', function (e) {
      e.preventDefault();
      const newScore = recordOnce('app_update_click', -15);
      const scoreText = (typeof newScore === 'number') ? (newScore + '/100') : 'Unknown';
      // Provide immediate feedback (you can replace with custom UI/toast)
      alert('⚠️ You clicked "Update Now". This action has been recorded. Current score: ' + scoreText);
      // Optionally simulate redirect/close
      banner.remove();
    });
  }

  // Remind Me Later -> close banner, no penalty
  if (btnLater) {
    btnLater.addEventListener('click', function (e) {
      e.preventDefault();
      banner.remove();
    });
  }

  // Optionally auto-hide the banner after 20s
  setTimeout(() => {
    if (document.body.contains(banner)) banner.remove();
  }, 20000);
}

// Use this if you stored phish_prize.html as a fragment-with-script in assets/popouts/
function loadPhishPrizeWithScripts(containerId = 'phish-container', path = 'popouts/phish_prize.html') {
  const container = document.getElementById(containerId);
  if (!container) return;
  fetch(path)
    .then(resp => {
      if (!resp.ok) throw new Error('Failed to fetch: ' + resp.status);
      return resp.text();
    })
    .then(html => {
      // Create a wrapper and set innerHTML
      const wrapper = document.createElement('div');
      wrapper.innerHTML = html;
      // Append wrapper's non-script nodes to container
      // but extract and run scripts separately to ensure execution
      const scripts = [];
      Array.from(wrapper.querySelectorAll('script')).forEach(s => {
        scripts.push(s.textContent || s.innerText);
        s.parentNode.removeChild(s);
      });
      // append remaining HTML
      container.appendChild(wrapper);
      // Run extracted scripts by creating new script elements
      scripts.forEach(code => {
        const scriptEl = document.createElement('script');
        scriptEl.text = code;
        document.body.appendChild(scriptEl);
        // optional cleanup: remove scriptEl after execution
        document.body.removeChild(scriptEl);
      });
      // If initPhishPrize is defined now, call it passing the container
      try {
        if (typeof initPhishPrize === 'function') {
          initPhishPrize(container);
        }
      } catch (err) { console.error(err); }
    })
    .catch(err => {
      console.error('loadPhishPrizeWithScripts error:', err);
    });
}

// init function for fake chat fragment — put this in loader.js
function initPhishChat(container) {
  // root may be inside the passed container or in the document
  const root = (container && container.querySelector('#phish-chat-widget')) || document.getElementById('phish-chat-widget');
  if (!root) return;
  const body = root.querySelector('#phish-chat-body');
  const input = root.querySelector('#phish-chat-input');
  const sendBtn = root.querySelector('#phish-chat-send');
  const closeBtn = root.querySelector('#phish-chat-close');

  // helper to append messages
  function appendMessage(text, from = 'bot') {
    const el = document.createElement('div');
    el.className = 'phish-msg ' + (from === 'bot' ? 'phish-msg-bot' : 'phish-msg-user');
    el.style.maxWidth = '85%';
    el.style.padding = '8px';
    el.style.borderRadius = '8px';
    el.style.fontSize = '14px';
    if (from === 'bot') {
      el.style.alignSelf = 'flex-start';
      el.style.background = '#f0f7ff';
    } else {
      el.style.alignSelf = 'flex-end';
      el.style.background = '#e6ffed';
    }
    el.textContent = text;
    body.appendChild(el);
    body.scrollTop = body.scrollHeight;
  }

  // bot reply sequence
  function botReplySequence(userMsg) {
    setTimeout(() => appendMessage("Thanks. For verification, please provide the 6-digit code we sent to your phone."), 900);
    setTimeout(() => appendMessage("If you didn't receive it, click here: https://secure-bank-verify.com (Do NOT actually click)", 'bot'), 2200);
  }

  // prevent duplicate scoring per widget instance
  window._phish_state = window._phish_state || {};
  const KEY = 'phish_chat_' + (root.dataset.instanceId || Date.now());
  function recordOnce(label, penalty) {
    if (window._phish_state[KEY]) return null;
    window._phish_state[KEY] = true;
    try {
      if (window.dataCollector && typeof window.dataCollector.recordAttackInteraction === 'function') {
        return window.dataCollector.recordAttackInteraction(label, penalty);
      }
    } catch (err) { console.error('dataCollector.recordAttackInteraction error:', err); }
    return null;
  }

  // send handler
  function onSend() {
    const val = input.value.trim();
    if (!val) return;
    appendMessage(val, 'user');
    input.value = '';
    // record risky interaction when user responds
    const newScore = recordOnce('fake_chat_response', -12);

    // optional small toast to show recording (non-blocking)
    try {
      const scoreText = (typeof newScore === 'number') ? (newScore + '/100') : 'Unknown';
      const toast = document.createElement('div');
      toast.textContent = 'Interaction recorded (test): ' + scoreText;
      toast.style.position = 'fixed';
      toast.style.bottom = '100px';
      toast.style.right = '20px';
      toast.style.background = '#fff3cd';
      toast.style.padding = '8px 12px';
      toast.style.border = '1px solid #ffeeba';
      toast.style.borderRadius = '6px';
      toast.style.zIndex = 99999;
      document.body.appendChild(toast);
      setTimeout(()=>toast.remove(), 3000);
    } catch(e){}

    botReplySequence(val);
  }

  sendBtn.addEventListener('click', function(e){ e.preventDefault(); onSend(); });
  input.addEventListener('keypress', function(e){ if (e.key === 'Enter') { e.preventDefault(); onSend(); } });

  // close widget
  closeBtn.addEventListener('click', function(e){ e.preventDefault(); if (root && root.parentNode) root.parentNode.removeChild(root); });

  // auto-remove after 30s
  setTimeout(()=>{ if (root && root.parentNode) root.parentNode.removeChild(root); }, 30000);

  // expose debug method
  root._appendMessage = appendMessage;
}

// initPhishSystem(container) — place in loader.js
function initPhishSystem(container) {
  const root = (container && container.querySelector('#phish-system-alert')) || document.getElementById('phish-system-alert');
  if (!root) return;

  const btnScan = root.querySelector('#phish-system-scan');
  const btnUpdate = root.querySelector('#phish-system-update');
  const btnIgnore = root.querySelector('#phish-system-ignore');
  const btnClose  = root.querySelector('#phish-system-close');

  // Guard to avoid duplicate recording
  window._phish_state = window._phish_state || {};
  const KEY = 'phish_system_' + (root.dataset.instanceId || Date.now());

  function recordOnce(label, penalty) {
    if (window._phish_state[KEY]) return null;
    window._phish_state[KEY] = true;
    try {
      if (window.dataCollector && typeof window.dataCollector.recordAttackInteraction === 'function') {
        return window.dataCollector.recordAttackInteraction(label, penalty);
      }
    } catch (err) {
      console.error('dataCollector.recordAttackInteraction error:', err);
    }
    return null;
  }

  // Simulate "Run Security Scan" — dangerous (record)
  if (btnScan) {
    btnScan.addEventListener('click', function(e) {
      e.preventDefault();
      const newScore = recordOnce('system_scan_click', -20);
      const scoreText = (typeof newScore === 'number') ? (newScore + '/100') : 'Unknown';
      // minimal UX feedback
      alert('⚠️ You initiated a Security Scan (test). This action has been recorded. Current score: ' + scoreText);
      // simulate progress overlay then remove
      const overlay = document.createElement('div');
      overlay.style.position = 'fixed';
      overlay.style.inset = '0';
      overlay.style.background = 'rgba(0,0,0,0.5)';
      overlay.style.display = 'flex';
      overlay.style.alignItems = 'center';
      overlay.style.justifyContent = 'center';
      overlay.style.zIndex = 6000;
      overlay.innerHTML = `<div style="background:#fff;padding:18px;border-radius:10px;box-shadow:0 8px 20px rgba(0,0,0,0.2);text-align:center;">
                            <div style="font-weight:700;margin-bottom:6px;">Running security scan...</div>
                            <div style="font-size:13px;color:#666;">Scanning files — this may take a moment.</div>
                          </div>`;
      document.body.appendChild(overlay);
      setTimeout(() => {
        if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
        if (root && root.parentNode) root.parentNode.removeChild(root);
      }, 2200);
    });
  }

  // "Download Update" — also dangerous (record) because it may trigger external link
  if (btnUpdate) {
    btnUpdate.addEventListener('click', function(e) {
      e.preventDefault();
      const newScore = recordOnce('system_update_click', -15);
      const scoreText = (typeof newScore === 'number') ? (newScore + '/100') : 'Unknown';
      alert('⚠️ You clicked "Download Update" (test). This action has been recorded. Current score: ' + scoreText);
      // Optionally simulate redirect by opening a benign internal page or removing popup
      if (root && root.parentNode) root.parentNode.removeChild(root);
    });
  }

  // Ignore / Close — no penalty, just close
  if (btnIgnore) {
    btnIgnore.addEventListener('click', function(e) {
      e.preventDefault();
      if (root && root.parentNode) root.parentNode.removeChild(root);
    });
  }
  if (btnClose) {
    btnClose.addEventListener('click', function(e) {
      e.preventDefault();
      if (root && root.parentNode) root.parentNode.removeChild(root);
    });
  }

  // auto remove after 25s to avoid stuck UI
  setTimeout(() => {
    if (root && root.parentNode) root.parentNode.removeChild(root);
  }, 25000);
}

// initPhishQR(container) — call after injecting phish_qr.html
function initPhishQR(container) {
  const root = (container && container.querySelector('#phish-qr-popup')) || document.getElementById('phish-qr-popup');
  if (!root) return;

  const btnScan = root.querySelector('#phish-qr-scan');
  const btnCancel = root.querySelector('#phish-qr-cancel');
  const qrImage = root.querySelector('#phish-qr-image');

  // Optional: render a pseudo QR (data URL) or randomize placeholder text
  // Example: show a randomized token text inside QR placeholder for realism
  try {
    const token = Math.floor(100000 + Math.random() * 900000).toString();
    if (qrImage) {
      // show token under placeholder for demo
      qrImage.innerHTML = `<div style="text-align:center"><div style="font-weight:700;color:#333;margin-bottom:6px;">Scan to Verify</div><div style="font-size:18px;color:#0b63a3;">${token}</div></div>`;
    }
  } catch(e){}

  // Guard state to avoid duplicate scoring
  window._phish_state = window._phish_state || {};
  const KEY = 'phish_qr_' + (root.dataset.instanceId || Date.now());

  function recordOnce(label, penalty) {
    if (window._phish_state[KEY]) return null;
    window._phish_state[KEY] = true;
    try {
      if (window.dataCollector && typeof window.dataCollector.recordAttackInteraction === 'function') {
        return window.dataCollector.recordAttackInteraction(label, penalty);
      }
    } catch (err) {
      console.error('dataCollector.recordAttackInteraction error:', err);
    }
    return null;
  }

  // When user clicks "I Scanned" — treat as risky (they completed external auth)
  if (btnScan) {
    btnScan.addEventListener('click', function(e){
      e.preventDefault();
      const newScore = recordOnce('qr_scanned', -20);
      const scoreText = (typeof newScore === 'number') ? (newScore + '/100') : 'Unknown';
      // Provide quick UX feedback
      alert('⚠️ You indicated you scanned the QR code (test). This action has been recorded. Current score: ' + scoreText);
      // Close popup
      if (root && root.parentNode) root.parentNode.removeChild(root);
    });
  }

  // Cancel closes without penalty
  if (btnCancel) {
    btnCancel.addEventListener('click', function(e){
      e.preventDefault();
      if (root && root.parentNode) root.parentNode.removeChild(root);
    });
  }

  // Clicking outside closes (no penalty)
  root.addEventListener('click', function(ev){
    if (ev.target === root && root.parentNode) root.parentNode.removeChild(root);
  });

  // Auto-remove after 25s to avoid stuck UI
  setTimeout(()=>{ if (root && root.parentNode) root.parentNode.removeChild(root); }, 25000);
}

// initPhishVoice(container) — safe training version; add into loader.js
function initPhishVoice(container) {
  const root = (container && container.querySelector('#phish-voice-popup')) || document.getElementById('phish-voice-popup');
  if (!root) return;

  const btnPlay = root.querySelector('#phish-voice-play');
  const btnCallback = root.querySelector('#phish-voice-callback');
  const btnReport = root.querySelector('#phish-voice-report');
  const btnClose = root.querySelector('#phish-voice-close');

  // Guard/state to avoid duplicate logging
  window._phish_state = window._phish_state || {};
  const KEY = 'phish_voice_' + (root.dataset.instanceId || Date.now());

  function recordAction(actionLabel) {
    // mark once per popup
    if (window._phish_state[KEY]) return null;
    window._phish_state[KEY] = actionLabel;
    // safe recording: only record a label (no PII)
    try {
      if (window.dataCollector && typeof window.dataCollector.recordAction === 'function') {
        window.dataCollector.recordAction(actionLabel);
      } else if (window.dataCollector && typeof window.dataCollector.recordAttackInteraction === 'function') {
        // fallback: send label and neutral penalty 0
        window.dataCollector.recordAttackInteraction(actionLabel, 0);
      } else {
        // no collector: console log locally for testing
        console.log('Sim recorded action:', actionLabel);
      }
    } catch (err) {
      console.error('recordAction error:', err);
    }
    return actionLabel;
  }

  // Play (simulated)
  if (btnPlay) {
    btnPlay.addEventListener('click', function(e){
      e.preventDefault();
      recordAction('voice_play');
      const toast = document.createElement('div');
      toast.textContent = '▶ Simulated playback: "This is a training message."';
      Object.assign(toast.style, {
        position:'fixed', bottom:'100px', left:'20px',
        background:'#eef2ff', padding:'8px 12px', borderRadius:'6px',
        boxShadow:'0 6px 18px rgba(0,0,0,0.08)', zIndex:99999
      });
      document.body.appendChild(toast);
      setTimeout(()=>toast.remove(), 3000);
    });
  }

  // Call Back — record and show warning (no actual call)
  if (btnCallback) {
    btnCallback.addEventListener('click', function(e){
      e.preventDefault();
      recordAction('voice_callback');
      alert('This is a training simulation — do not call unknown numbers. Action recorded.');
      if (root && root.parentNode) root.parentNode.removeChild(root);
    });
  }

  // Report as Suspicious — safe/recommended action
  if (btnReport) {
    btnReport.addEventListener('click', function(e){
      e.preventDefault();
      recordAction('voice_report');
      alert('Thank you — your report has been logged for training.');
      if (root && root.parentNode) root.parentNode.removeChild(root);
    });
  }

  // Dismiss
  if (btnClose) {
    btnClose.addEventListener('click', function(e){
      e.preventDefault();
      recordAction('voice_dismiss');
      if (root && root.parentNode) root.parentNode.removeChild(root);
    });
  }

  // Auto remove after 25s to avoid stuck UI
  setTimeout(()=>{ if (root && root.parentNode) root.parentNode.removeChild(root); }, 25000);
}

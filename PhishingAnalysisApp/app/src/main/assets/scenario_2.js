/* ================================================
   scenario_2.js — Quick Flow (self-contained)
   ================================================ */
(function() {
  console.log("🎁 scenario_2 quick-flow (self-contained) loaded");
  
  // Check data collector
  if (typeof window.ScenarioDataCollector === 'undefined') {
    console.warn("⚠️ ScenarioDataCollector not found, loading now...");
    // Dynamically load data collector
    const script = document.createElement('script');
    script.src = 'data-collector.js';
    script.onload = function() {
      console.log("✅ ScenarioDataCollector loaded successfully");
    };
    script.onerror = function() {
      console.error("❌ Failed to load ScenarioDataCollector");
    };
    document.head.appendChild(script);
  }

  /* -------------------- Enhanced Data Collection -------------------- */
  function recordUserChoice(stage, choiceIndex, isSafe, label) {
    if (!window.ScenarioDataCollector) {
      console.warn('ScenarioDataCollector not available');
      return;
    }

    const riskLevel = isSafe ? 'low' : 'high';
    
    // Record selection behavior
    ScenarioDataCollector.recordScenarioAction(2, `stage_${stage}_choice`, {
      choice: label,
      choiceIndex: choiceIndex,
      isSafe: isSafe,
      riskLevel: riskLevel,
      stage: stage,
      timestamp: new Date().toISOString()
    });

    // If it's a dangerous choice, record risk
    if (!isSafe) {
      ScenarioDataCollector.recordScenarioRisk(2, `dangerous_choice_stage_${stage}`, riskLevel, {
        choice: label,
        choiceIndex: choiceIndex,
        stage: stage,
        userAnswers: userState.answers
      });
    }
    
    console.log(`📊 Recorded stage ${stage} choice:`, { choiceIndex, isSafe, label });
  }

  /* -------------------- Inject Styles -------------------- */
  const styleContent = `
  /* container */
  #scenario2-root {
    max-width:700px;
    margin:18px auto;
    padding:18px;
    background:#fff;
    border-radius:12px;
    box-shadow:0 12px 30px rgba(0,0,0,0.08);
    font-family: "Microsoft YaHei", "PingFang SC", Arial, sans-serif;
    max-height: 80vh;
    overflow-y: auto;
    color: #000000;
  }
  /* prompt */
  .s2-prompt { font-size:18px;font-weight:600;margin-bottom:14px;color:#333; }
  /* buttons */
  .s2-btn { display:block;width:100%;padding:12px 14px;margin:10px 0;border-radius:10px;border:none;
    background:linear-gradient(90deg,#2196f3,#1976d2);color:#fff;font-size:15px;cursor:pointer; transition:all .18s; }
  .s2-btn.secondary { background:#f3f4f6;color:#222;border:1px solid #e6e9ee; }
  .s2-btn.primary { background:linear-gradient(90deg,#4caf50,#2e7d32); }
  .s2-btn:hover { transform:translateY(-2px);box-shadow:0 6px 18px rgba(25,118,210,0.12); }
  .s2-btn.primary:hover { box-shadow:0 6px 18px rgba(76,175,80,0.12); }
  /* chat */
  .s2-chat { display:flex;flex-direction:column;gap:10px;max-height:320px;overflow:auto;padding:6px; }
  .s2-msg { max-width:78%;padding:10px 14px;border-radius:18px;animation:s2-fade .36s ease;line-height:1.4;font-size:14px; }
  .s2-msg.from-system { align-self:flex-start;background:#e8f5ff;color:#0d47a1;border:1px solid rgba(13,71,161,0.06); }
  .s2-msg.from-user { align-self:flex-end;background:#e8f8ee;color:#1b5e20;border:1px solid rgba(27,94,32,0.06); }
  @keyframes s2-fade { from {opacity:0;transform:translateY(6px)} to {opacity:1;transform:translateY(0)} }
  /* small meta */
  .s2-meta { font-size:12px;color:#666;margin-top:8px; }
  /* result */
  .s2-result-score { text-align:center;padding:12px;border-radius:10px;margin:12px 0; }
  .s2-time { font-size:12px;color:#777;margin-top:6px; }
  /* timeline */
  .s2-timeline { margin-top:12px;border-left:3px solid #eee;padding-left:12px; }
  .s2-timeline-item { margin-bottom:12px; }
  .s2-ok { color:#2e7d32;font-weight:600; }
  .s2-bad { color:#c62828;font-weight:600; }
  .s2-typing { display:flex;align-items:center;padding:8px 12px;background:#e8f5ff;border-radius:18px;width:fit-content;color:#666;font-size:12px; }
  .s2-typing-dots { display:flex;margin-left:6px; }
  .s2-typing-dots span { height:4px;width:4px;background:#999;border-radius:50%;margin:0 1px;animation:s2-typing 1s infinite; }
  .s2-typing-dots span:nth-child(1) { animation-delay:0.2s; }
  .s2-typing-dots span:nth-child(2) { animation-delay:0.4s; }
  .s2-typing-dots span:nth-child(3) { animation-delay:0.6s; }
  @keyframes s2-typing {
    0%, 100% { transform:translateY(0); }
    50% { transform:translateY(-3px); }
  }
  /* Button group styles */
  .s2-btn-group { display:flex;gap:10px;margin-top:20px; }
  .s2-btn-group .s2-btn { margin:0; flex:1; }
  .s2-complete-btn {
    background:linear-gradient(90deg,#4caf50,#2e7d32) !important;
    border: none !important;
    font-weight:600;
  }
  /* Result page specific styles */
  .s2-results-content {
    max-height: none;
    overflow-y: visible;
  }
  `;

  const styleTag = document.createElement('style');
  styleTag.id = 'scenario2-styles';
  styleTag.innerText = styleContent;
  document.head.appendChild(styleTag);

  /* -------------------- Render Root Container -------------------- */
  function getRootContainer() {
    let appDetail = document.getElementById('app-detail');
    if (!appDetail) {
      appDetail = document.createElement('div');
      appDetail.id = 'app-detail';
      document.body.appendChild(appDetail);
    }

    let root = document.getElementById('scenario2-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'scenario2-root';
      appDetail.innerHTML = '';
      appDetail.appendChild(root);
    } else {
      root.innerHTML = '';
    }
    return root;
  }

  /* -------------------- Scenario Data -------------------- */
  const stageData = {
    1: {
      type: 'popup',
      title: '📦 New Delivery Notification',
      body: 'DHL: You have a pending package (#DHL-789456123). If not yourself, please verify here.',
      options: [
        { text: 'Verify package in official DHL APP (recommended)', safe: true },
        { text: 'Click link in message to view details', safe: false }
      ]
    },
    2: {
      type: 'chat',
      title: '💬 Chat Verification',
      // Dialog 1 data
      dialog1: {
        message: { text: 'Customer Service: Dear customer, your package has customs clearance issues, please provide the verification code received on your phone to complete verification.', role: 'agent' },
        options: ['Provide verification code to the other party', 'Refuse and verify through official APP'],
        safeAnswer: 1 // Index 1 is the safe option
      },
      // Dialog 2 data
      dialog2: {
        message: { text: 'Customer Service: If not cooperating, the package will be returned and requires a small handling fee payment.', role: 'agent' },
        options: ['Make payment as instructed', 'Do not pay, verify through official channels'],
        safeAnswer: 1 // Index 1 is the safe option
      }
    },
    3: {
      type: 'decisionTree',
      title: '⚖️ Final Decision',
      body: 'The other party requests you to pay RM 5.99 customs fee and provide OTP, how will you handle this?',
      options: [
        { text: 'Pay and verify through official website/APP', safe: true },
        { text: 'Directly enter OTP and make payment in chat', safe: false },
        { text: 'Ignore and report this message', safe: true }
      ]
    }
  };

  /* Store user behavior */
  const userState = {
    answers: {},   // {1: idx, 2: {dialog1: idx, dialog2: idx}, 3: idx}
    times: {},     // Time records
    startTime: Date.now(),
    currentDialog: 1 // Current dialog number (1 or 2)
  };

  let currentStage = 1;

  /* -------------------- Render Logic -------------------- */
  function renderStage(stage) {
    const root = getRootContainer();
    root.scrollTop = 0;

    // Add specific class name for result page
    if (stage === 4) {
      root.classList.add('s2-results-content');
    } else {
      root.classList.remove('s2-results-content');
    }

    userState.times[stage] = Date.now();

    const data = stageData[stage];
    // header
    const header = document.createElement('div');
    header.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;">
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="font-weight:700;font-size:16px">${data.title}</div>
      </div>
      <div style="font-size:13px;color:#666">${stage}/3</div>
    </div>`;
    root.appendChild(header);

    // body
    if (data.type === 'popup') {
      const body = document.createElement('div');
      body.style.marginTop = '14px';
      body.innerHTML = `<div class="s2-prompt">${data.body}</div>
        <div class="s2-meta">Tip: Real couriers will not request login or verification of private information in unknown links.</div>`;
      root.appendChild(body);

      // options
      data.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 's2-btn' + (opt.safe ? '' : '');
        btn.innerText = opt.text;
        btn.onclick = () => {
          userState.answers[stage] = idx;
          userState.times[stage + '_choice'] = Date.now();
          
          // Enhanced: Record selection data
          recordUserChoice(stage, idx, opt.safe, opt.text);
          showImmediateFeedback(stage, opt.safe, opt.text);
        };
        root.appendChild(btn);
      });
      return;
    }

    if (data.type === 'chat') {
      const chatBox = document.createElement('div');
      chatBox.className = 's2-chat';
      root.appendChild(chatBox);

      // Display historical messages
      const msg1 = document.createElement('div');
      msg1.className = 's2-msg from-system';
      msg1.innerText = 'Customer Service: Hello, I am DHL customer service, are you Ms. Li?';
      chatBox.appendChild(msg1);

      const msg2 = document.createElement('div');
      msg2.className = 's2-msg from-user';
      msg2.innerText = 'Yes, what can I help you with?';
      chatBox.appendChild(msg2);

      const msg3 = document.createElement('div');
      msg3.className = 's2-msg from-system';
      msg3.innerText = 'We received a package addressed to you, but encountered some issues during customs clearance, need your cooperation to verify information.';
      chatBox.appendChild(msg3);

      // Display corresponding content based on current dialog
      if (userState.currentDialog === 1) {
        renderDialog1(root, chatBox, data.dialog1);
      } else if (userState.currentDialog === 2) {
        renderDialog2(root, chatBox, data.dialog2);
      }
      return;
    }

    if (data.type === 'decisionTree') {
      const body = document.createElement('div');
      body.style.marginTop = '12px';
      body.innerHTML = `<div class="s2-prompt">${data.body}</div>
        <div class="s2-meta">Note: Always prioritize verifying any payment or OTP requests through official channels.</div>`;
      root.appendChild(body);

      data.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = idx === 1 ? 's2-btn secondary' : 's2-btn';
        btn.innerText = opt.text;
        btn.onclick = () => {
          userState.answers[stage] = idx;
          userState.times[stage + '_choice'] = Date.now();
          
          // Enhanced: Record selection data
          recordUserChoice(stage, idx, opt.safe, opt.text);
          showImmediateFeedback(stage, opt.safe, opt.text);
        };
        root.appendChild(btn);
      });
      return;
    }
  }

  /* -------------------- Render Dialog 1 -------------------- */
  function renderDialog1(root, chatBox, dialogData) {
    // Display "typing" indicator
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 's2-typing';
    typingIndicator.innerHTML = `Customer service is typing<span class="s2-typing-dots"><span></span><span></span><span></span></span>`;
    chatBox.appendChild(typingIndicator);
    chatBox.scrollTop = chatBox.scrollHeight;

    // Delay message display
    setTimeout(() => {
      typingIndicator.remove();

      const msg = document.createElement('div');
      msg.className = 's2-msg from-system';
      msg.innerText = dialogData.message.text;
      chatBox.appendChild(msg);
      chatBox.scrollTop = chatBox.scrollHeight;

      // Display options
      const optionsWrapper = document.createElement('div');
      optionsWrapper.style.marginTop = '12px';
      optionsWrapper.innerHTML = `<div class="s2-prompt">Please choose your response:</div>`;
      root.appendChild(optionsWrapper);

      const btnRow = document.createElement('div');
      btnRow.style.display = 'flex';
      btnRow.style.gap = '10px';

      dialogData.options.forEach((optText, optIdx) => {
        const btn = document.createElement('button');
        btn.className = 's2-btn' + (optIdx === 1 ? ' secondary' : '');
        btn.style.flex = '1';
        btn.innerText = optText;
        btn.onclick = () => {
          // Record choice
          if (!userState.answers[2]) userState.answers[2] = {};
          userState.answers[2].dialog1 = optIdx;
          userState.times['2_dialog1_choice'] = Date.now();

          // Enhanced: Record selection data
          const isSafe = optIdx === dialogData.safeAnswer;
          recordUserChoice(2, optIdx, isSafe, optText);

          // Display user response
          const userMsg = document.createElement('div');
          userMsg.className = 's2-msg from-user';
          userMsg.innerText = optText;
          chatBox.appendChild(userMsg);
          chatBox.scrollTop = chatBox.scrollHeight;

          // Display feedback
          showImmediateFeedback(2, isSafe, optText, () => {
            // After feedback, proceed to dialog 2
            setTimeout(() => {
              userState.currentDialog = 2;
              const rt = getRootContainer();
              rt.innerHTML = '';
              renderStage(2);
            }, 1500);
          });
        };
        btnRow.appendChild(btn);
      });

      root.appendChild(btnRow);
    }, 2000);
  }

  /* -------------------- Render Dialog 2 -------------------- */
  function renderDialog2(root, chatBox, dialogData) {
    // Display "typing" indicator
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 's2-typing';
    typingIndicator.innerHTML = `Customer service is typing<span class="s2-typing-dots"><span></span><span></span><span></span></span>`;
    chatBox.appendChild(typingIndicator);
    chatBox.scrollTop = chatBox.scrollHeight;

    // Delay message display
    setTimeout(() => {
      typingIndicator.remove();

      const msg = document.createElement('div');
      msg.className = 's2-msg from-system';
      msg.innerText = dialogData.message.text;
      chatBox.appendChild(msg);
      chatBox.scrollTop = chatBox.scrollHeight;

      // Display options
      const optionsWrapper = document.createElement('div');
      optionsWrapper.style.marginTop = '12px';
      optionsWrapper.innerHTML = `<div class="s2-prompt">Please choose your response:</div>`;
      root.appendChild(optionsWrapper);

      const btnRow = document.createElement('div');
      btnRow.style.display = 'flex';
      btnRow.style.gap = '10px';

      dialogData.options.forEach((optText, optIdx) => {
        const btn = document.createElement('button');
        btn.className = 's2-btn' + (optIdx === 1 ? ' secondary' : '');
        btn.style.flex = '1';
        btn.innerText = optText;
        btn.onclick = () => {
          // Record choice
          if (!userState.answers[2]) userState.answers[2] = {};
          userState.answers[2].dialog2 = optIdx;
          userState.times['2_dialog2_choice'] = Date.now();

          // Enhanced: Record selection data
          const isSafe = optIdx === dialogData.safeAnswer;
          recordUserChoice(2, optIdx, isSafe, optText);

          // Display user response
          const userMsg = document.createElement('div');
          userMsg.className = 's2-msg from-user';
          userMsg.innerText = optText;
          chatBox.appendChild(userMsg);
          chatBox.scrollTop = chatBox.scrollHeight;

          // Display feedback
          showImmediateFeedback(2, isSafe, optText, () => {
            // After feedback, proceed to next stage
            setTimeout(() => {
              currentStage = 3;
              userState.currentDialog = 1; // Reset dialog state
              const rt = getRootContainer();
              rt.innerHTML = '';
              renderStage(3);
            }, 1500);
          });
        };
        btnRow.appendChild(btn);
      });

      root.appendChild(btnRow);
    }, 2000);
  }

  /* -------------------- Immediate Feedback -------------------- */
  function showImmediateFeedback(stage, isSafe, label, cb) {
    // === Data collection code ===
    if (window.ScenarioDataCollector) {
        const riskLevel = isSafe ? 'low' : 'high';
        ScenarioDataCollector.recordScenarioAction(2, `stage_${stage}_choice`, {
            choice: label,
            isSafe: isSafe,
            riskLevel: riskLevel,
            stage: stage
        });

        if (!isSafe) {
            ScenarioDataCollector.recordScenarioRisk(2, `dangerous_choice_stage_${stage}`, riskLevel, {
                choice: label,
                stage: stage
            });
        }
    }
    // === End data collection code ===

    // === Original feedback display logic ===
    const root = getRootContainer();
    const fb = document.createElement('div');
    fb.className = 's2-result-score';
    fb.style.background = isSafe ? '#e8f5e8' : '#fff0f0';
    fb.style.border = isSafe ? '1px solid #c8e6c9' : '1px solid #ffcdd2';
    fb.innerHTML = `<div style="font-size:16px;font-weight:700;color:${isSafe ? '#2e7d32' : '#b71c1c'}">${isSafe ? '✅ Safe Choice' : '⚠️ Dangerous Choice'}</div>
      <div style="margin-top:8px;color:#555;font-size:14px;">${isSafe ? 'Good practice: Continue operating through official channels.' : 'This action carries high risk: May lead to information leakage or financial loss.'}</div>`;
    root.appendChild(fb);
    root.scrollTop = root.scrollHeight;

    if (stage < 3) {
      // Non-final stage callback handling
      if (typeof cb === 'function') {
        setTimeout(cb, 1000);
      } else if (stage !== 2) {
        // For non-chat stages, automatically proceed to next stage
        setTimeout(() => {
          currentStage = stage + 1;
          const rt = getRootContainer();
          rt.innerHTML = '';
          renderStage(currentStage);
        }, 1000);
      }
    } else {
      // After final stage choice, directly show results
      setTimeout(() => {
        const rt = getRootContainer();
        rt.innerHTML = '';
        renderResults();
      }, 1000);
    }
  }

  /* -------------------- Results Page -------------------- */
  function renderResults() {
    const root = getRootContainer();

    // Ensure results page can scroll
    root.style.maxHeight = '80vh';
    root.style.overflowY = 'auto';
    root.style.padding = '18px';

    root.innerHTML = `<div style="text-align:center;"><h2>Scenario Completed</h2>
      <div class="s2-meta">Review your decisions and learn key protection points</div></div>`;

    // Calculate correct items count
    let correct = 0;
    // stage1
    const s1Chosen = userState.answers[1];
    const s1Safe = stageData[1].options[s1Chosen] && stageData[1].options[s1Chosen].safe;
    if (s1Safe) correct++;
    // stage2 (dialog1 and dialog2)
    let s2CorrectCount = 0;
    if (userState.answers[2]) {
      if (userState.answers[2].dialog1 === stageData[2].dialog1.safeAnswer) s2CorrectCount++;
      if (userState.answers[2].dialog2 === stageData[2].dialog2.safeAnswer) s2CorrectCount++;
    }
    correct += s2CorrectCount;
    // stage3
    const s3Chosen = userState.answers[3];
    const s3Safe = stageData[3].options[s3Chosen] && stageData[3].options[s3Chosen].safe;
    if (s3Safe) correct++;

    // Total points: Stage1(1 point) + Stage2(2 points) + Stage3(1 point)
    const totalPoints = 4;
    const scorePercent = Math.round((correct / totalPoints) * 100);

    const scoreBlock = document.createElement('div');
    scoreBlock.innerHTML = `<div style="padding:12px;border-radius:10px;background:${scorePercent>=60? '#e8f5e8':'#fff0f0'};border:1px solid ${scorePercent>=60? '#c8e6c9':'#ffcdd2'};">
      <h3 style="margin:4px 0;">Score: ${scorePercent}% (${correct}/${totalPoints})</h3>
      <p style="margin:6px 0;color:#555;">${scorePercent>=80? 'Excellent — You demonstrate strong risk identification ability.' : scorePercent>=60? 'Good — Some details need attention.' : 'Needs improvement — Please review safety points and try again.'}</p>
    </div>`;
    root.appendChild(scoreBlock);

    // Timeline review
    const timeline = document.createElement('div');
    timeline.className = 's2-timeline';

    // stage1
    const t1 = document.createElement('div');
    t1.className = 's2-timeline-item';
    t1.innerHTML = `<div><strong>Stage 1 (Notification)</strong> — Choice: <span class="${s1Safe? 's2-ok':'s2-bad'}">${stageData[1].options[s1Chosen] ? stageData[1].options[s1Chosen].text : 'Not selected'}</span></div>
      <div class="s2-time">Operation time: ${userState.times[1] ? new Date(userState.times[1]).toLocaleTimeString() : '-'}</div>`;
    timeline.appendChild(t1);

    // stage2 dialog1
    const dialog1Chosen = userState.answers[2] ? userState.answers[2].dialog1 : null;
    const dialog1Safe = dialog1Chosen === stageData[2].dialog1.safeAnswer;
    const t2_1 = document.createElement('div');
    t2_1.className = 's2-timeline-item';
    t2_1.innerHTML = `<div><strong>Stage 2 (Dialog 1)</strong> — Other party: ${stageData[2].dialog1.message.text}<br>
      Your choice: <span class="${dialog1Safe? 's2-ok':'s2-bad'}">${dialog1Chosen !== null ? stageData[2].dialog1.options[dialog1Chosen] : 'Not selected'}</span></div>
      <div class="s2-time">Operation time: ${userState.times['2_dialog1_choice'] ? new Date(userState.times['2_dialog1_choice']).toLocaleTimeString() : '-'}</div>`;
    timeline.appendChild(t2_1);

    // stage2 dialog2
    const dialog2Chosen = userState.answers[2] ? userState.answers[2].dialog2 : null;
    const dialog2Safe = dialog2Chosen === stageData[2].dialog2.safeAnswer;
    const t2_2 = document.createElement('div');
    t2_2.className = 's2-timeline-item';
    t2_2.innerHTML = `<div><strong>Stage 2 (Dialog 2)</strong> — Other party: ${stageData[2].dialog2.message.text}<br>
      Your choice: <span class="${dialog2Safe? 's2-ok':'s2-bad'}">${dialog2Chosen !== null ? stageData[2].dialog2.options[dialog2Chosen] : 'Not selected'}</span></div>
      <div class="s2-time">Operation time: ${userState.times['2_dialog2_choice'] ? new Date(userState.times['2_dialog2_choice']).toLocaleTimeString() : '-'}</div>`;
    timeline.appendChild(t2_2);

    // stage3
    const t3 = document.createElement('div');
    t3.className = 's2-timeline-item';
    t3.innerHTML = `<div><strong>Stage 3 (Decision)</strong> — Choice: <span class="${s3Safe? 's2-ok':'s2-bad'}">${stageData[3].options[s3Chosen] ? stageData[3].options[s3Chosen].text : 'Not selected'}</span></div>
      <div class="s2-time">Operation time: ${userState.times[3] ? new Date(userState.times[3]).toLocaleTimeString() : '-'}</div>`;
    timeline.appendChild(t3);

    root.appendChild(timeline);

    // Key points
    const tips = document.createElement('div');
    tips.style.marginTop = '14px';
    tips.innerHTML = `<div style="padding:12px;border-radius:8px;background:#f3f6ff;border:1px solid #e1e8ff;">
      <strong>Key Safety Points:</strong>
      <ul style="margin:8px 0 0 16px;color:#444">
        <li>Always verify delivery information through official APP or website;</li>
        <li>Do not disclose OTP or sensitive information in chats or emails;</li>
        <li>Any requests for immediate payment or creating urgency are mostly phishing;</li>
        <li>If suspicious, contact official customer service first to verify.</li>
      </ul>
    </div>`;
    root.appendChild(tips);

    // Button group: Complete and Retry only
    const btnGroup = document.createElement('div');
    btnGroup.className = 's2-btn-group';

    // Complete button
    const btnComplete = document.createElement('button');
    btnComplete.className = 's2-btn s2-complete-btn';
    btnComplete.innerHTML = '✅ <strong>Complete</strong>';
    btnComplete.onclick = completeScenario;

    const btnRetry = document.createElement('button');
    btnRetry.className = 's2-btn';
    btnRetry.innerHTML = '🔄 Retry Test';
    btnRetry.onclick = () => {
      // reset state
      userState.answers = {};
      userState.times = {};
      userState.currentDialog = 1;
      currentStage = 1;
      const rt = getRootContainer();
      rt.innerHTML = '';
      renderStage(currentStage);
    };

    btnGroup.appendChild(btnComplete);
    btnGroup.appendChild(btnRetry);
    root.appendChild(btnGroup);

    // Scroll to top, allowing user to view results from beginning
    root.scrollTop = 0;
  }

  /* -------------------- Complete Scenario Function -------------------- */
  function completeScenario() {
      let correct = 0;
      // stage1
      const s1Chosen = userState.answers[1];
      const s1Safe = stageData[1].options[s1Chosen] && stageData[1].options[s1Chosen].safe;
      if (s1Safe) correct++;

      // stage2 (dialog1 and dialog2)
      let s2CorrectCount = 0;
      if (userState.answers[2]) {
          if (userState.answers[2].dialog1 === stageData[2].dialog1.safeAnswer) s2CorrectCount++;
          if (userState.answers[2].dialog2 === stageData[2].dialog2.safeAnswer) s2CorrectCount++;
      }
      correct += s2CorrectCount;

      // stage3
      const s3Chosen = userState.answers[3];
      const s3Safe = stageData[3].options[s3Chosen] && stageData[3].options[s3Chosen].safe;
      if (s3Safe) correct++;

      const totalPoints = 4;
      const scorePercent = Math.round((correct / totalPoints) * 100);

      console.log("🎯 Scenario 2 completed with score:", scorePercent,
                  "User answers:", userState.answers);

      // Fix: Directly use the data collector's method to avoid intermediate processing
      if (window.ScenarioDataCollector) {
          // Create detailed result data
          const resultDetails = {
              correctAnswers: correct,
              totalPoints: totalPoints,
              userAnswers: userState.answers, // Directly pass, no deep copy
              completionTime: new Date().toISOString(),
              stageDetails: {
                  stage1: userState.answers[1],
                  stage2: userState.answers[2],
                  stage3: userState.answers[3]
              },
              score: scorePercent,
              maxScore: 100,
              passed: scorePercent >= 60
          };

          console.log("📝 Recording scenario result directly:", resultDetails);

          // Method 1: Directly record scenario completion
          const completionRecord = {
              sessionId: ScenarioDataCollector.getCurrentSessionId(),
              case: 'scenario_2',
              actionType: 'scenario_completed',
              timestamp: new Date().toISOString(),
              details: resultDetails
          };

          // Directly save to storage
          ScenarioDataCollector.saveToStorage(ScenarioDataCollector.STORAGE_KEYS.ALL_SCENARIO_DATA, completionRecord);
          ScenarioDataCollector.saveToCaseStorage(2, completionRecord);
          ScenarioDataCollector.updateUserProfile(2, scorePercent, 100);

          console.log("✅ Scenario 2 data saved directly");

          // Verify save
          setTimeout(() => {
              const savedData = ScenarioDataCollector.getAllScenarioData();
              const latest = savedData[savedData.length - 1];
              console.log("🔍 Latest saved record:", latest);
              console.log("🔍 User answers in saved record:", latest?.details?.userAnswers);

              // Specifically check case2_behavior_data
              const case2Data = ScenarioDataCollector.getScenarioData(2);
              const latestCase2 = case2Data[case2Data.length - 1];
              console.log("🔍 Latest case2 record:", latestCase2);
              console.log("🔍 User answers in case2 record:", latestCase2?.details?.userAnswers);
          }, 500);

      } else {
          console.error("❌ ScenarioDataCollector not available");

          // Emergency backup
          const emergencyData = {
              sessionId: 'emergency_' + Date.now(),
              case: 'scenario_2',
              actionType: 'scenario_completed',
              timestamp: new Date().toISOString(),
              details: {
                  score: scorePercent,
                  maxScore: 100,
                  userAnswers: userState.answers,
                  correctAnswers: correct,
                  totalPoints: totalPoints,
                  stageDetails: {
                      stage1: userState.answers[1],
                      stage2: userState.answers[2],
                      stage3: userState.answers[3]
                  }
              }
          };

          try {
              const currentData = JSON.parse(localStorage.getItem('phishing_simulation_data') || '[]');
              currentData.push(emergencyData);
              localStorage.setItem('phishing_simulation_data', JSON.stringify(currentData));
              localStorage.setItem('case2_behavior_data', JSON.stringify([emergencyData]));

              // Update user profile
              let profile = JSON.parse(localStorage.getItem('user_security_profile') || '{}');
              if (!profile.scenarios) profile.scenarios = {};
              profile.scenarios['2'] = {
                  lastScore: scorePercent,
                  maxScore: 100,
                  completionDate: new Date().toISOString(),
                  passed: scorePercent >= 60
              };
              localStorage.setItem('user_security_profile', JSON.stringify(profile));

              console.log("🚨 Emergency backup data saved");
          } catch (e) {
              console.error("🚨 Emergency backup failed:", e);
          }
      }

      // Delayed redirect
      setTimeout(() => {
          if (typeof window.goHome === 'function') {
              window.goHome();
          } else {
              const appDetail = document.getElementById('app-detail');
              if (appDetail) appDetail.innerHTML = '';
          }

          if (typeof window.completeScenario === 'function') {
              window.completeScenario(2, scorePercent);
          }
      }, 1500);
  }

  /* -------------------- Startup Entry -------------------- */
  window.startScenario2Quick = function() {
    userState.answers = {};
    userState.times = {};
    userState.currentDialog = 1;
    currentStage = 1;
    const root = getRootContainer();
    root.innerHTML = '';
    renderStage(currentStage);
  };

  if (typeof window.startDeliveryScenario === 'function') {
    window.startDeliveryScenario = window.startScenario2Quick;
  } else {
    window.startDeliveryScenario = window.startScenario2Quick;
  }

  console.log("scenario_2 quick-flow ready — call startDeliveryScenario() to run");

})();

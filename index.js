// ── Helpers ──────────────────────────────────────────────────────────────

function nowTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ── Main ─────────────────────────────────────────────────────────────────

async function loadMikeReply() {
  const mikeReply  = document.getElementById('mike-reply');
  const mikeBubble = document.getElementById('mike-bubble');
  const mikeText   = document.getElementById('mike-text');
  const mikeTime   = document.getElementById('mike-time');
  const typingDots = document.getElementById('typing-dots');
  const extraMsg   = document.getElementById('extra-msg');
  const extraTime  = document.getElementById('extra-time');
  const chatBody   = document.getElementById('chat-body');

  // Show the bubble with typing animation after a short pause
  await delay(800);
  mikeReply.style.display = 'flex';
  chatBody.scrollTop = chatBody.scrollHeight;

  try {
    // Fetch the reason from the API
    const response = await fetch('https://naas.isalman.dev/no');
    const data = await response.json();
    const reason = data.reason || 'I just didn\'t feel like it';

    // Let the dots "type" for a natural duration
    const typingDuration = Math.max(1500, reason.length * 30);
    await delay(typingDuration);

    // Swap typing dots for the real message
    typingDots.style.display = 'none';
    mikeText.style.display   = 'inline';
    mikeText.textContent     = reason + ' ...and thats why I am skipping Gym today!!';
    mikeTime.textContent     = nowTime();

    chatBody.scrollTop = chatBody.scrollHeight;

    // Show the extra placeholder message shortly after
    await delay(1200);
    extraMsg.style.display = 'flex';
    extraTime.textContent  = nowTime();
    chatBody.scrollTop = chatBody.scrollHeight;

  } catch (err) {
    // Graceful fallback if the API is unreachable
    typingDots.style.display = 'none';
    mikeText.style.display   = 'inline';
    mikeText.textContent     = 'Couldn\'t reach Mike right now. Try again later.';
    mikeTime.textContent     = nowTime();
    chatBody.scrollTop = chatBody.scrollHeight;
    console.error('API error:', err);
  }
}

// Kick off on page load
loadMikeReply();

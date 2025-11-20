document.addEventListener('DOMContentLoaded', () => {
  // =====================================
  // 1. Smooth scroll for in-page links
  // =====================================
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // =====================================
  // 2. Animate skill bars when in view
  // =====================================
  const bars = document.querySelectorAll('.skill');
  if ('IntersectionObserver' in window && bars.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const level = entry.target.dataset.level || 60;
          const fill = entry.target.querySelector('.fill');
          if (fill) {
            fill.style.transition = 'width 1000ms ease';
            fill.style.width = level + '%';
          }
        }
      });
    }, { threshold: 0.4 });

    bars.forEach(b => io.observe(b));
  }

  // =====================================
  // 3. Chat widget
  // =====================================
  const chatToggle = document.getElementById('chatToggle');
  const chatWin    = document.getElementById('chatWin');
  const chatBody   = document.getElementById('chatBody');
  const chatInput  = document.getElementById('chatInput');
  const chatSend   = document.getElementById('chatSend');

  if (chatToggle && chatWin && chatBody && chatInput && chatSend) {
    chatToggle.addEventListener('click', () => {
      chatWin.style.display = chatWin.style.display === 'block' ? 'none' : 'block';
      chatInput.focus();
    });

    function addBubble(text, who = 'bot') {
      const div = document.createElement('div');
      div.className = 'bubble ' + (who === 'me' ? 'me' : 'bot');
      div.innerHTML = text;
      chatBody.appendChild(div);
      chatBody.scrollTop = chatBody.scrollHeight;
    }

    function handleUser(msg) {
      const s = (msg || '').trim().toLowerCase();
      if (!s) return;

      addBubble(msg, 'me');

      if (s === 'hi' || s === 'hello') {
        addBubble("Nice to meet you! Try <b>projects</b>, <b>cv</b>, or <b>feedback</b>.");
      } else if (s.includes('project')) {
        addBubble('Great! Jump to <a href="#projects">Projects</a> or tell me which one you want to explore.');
      } else if (s === 'cv' || s.includes('resume')) {
        addBubble('You can download it here → <a href="#cv">CV section</a>.');
      } else if (s.includes('feedback')) {
        addBubble('Tell me your feedback. I will keep it short and sweet!');
      } else {
        addBubble("Got it! I’m still simple. Try: <i>hi</i>, <i>projects</i>, <i>cv</i>, <i>feedback</i>.");
      }
    }

    chatSend.addEventListener('click', () => {
      handleUser(chatInput.value);
      chatInput.value = '';
      chatInput.focus();
    });

    chatInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        handleUser(chatInput.value);
        chatInput.value = '';
      }
    });
  }

  // =====================================
  // 4. Read More / Read Less for descriptions
  // =====================================
  document.querySelectorAll('.read-more').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = btn.previousElementSibling; // <p class="desc">
      if (!p) return;

      p.classList.toggle('open');
      btn.textContent = p.classList.contains('open') ? 'Read Less' : 'Read More';
    });
  });

  // =====================================
  // 5. Certifications slider buttons
  // =====================================
  const certRow = document.getElementById('certRow');
  const leftBtn = document.querySelector('.left-btn');
  const rightBtn = document.querySelector('.right-btn');

  if (certRow && leftBtn && rightBtn) {
    const scrollAmount = 320; // adjust if you change card width

    leftBtn.addEventListener('click', () => {
      certRow.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    rightBtn.addEventListener('click', () => {
      certRow.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
  }

  // =====================================
  // 6. Footer year
  // =====================================
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // =====================================
  // 7. Contact form (Formspree)
  // =====================================
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      const data   = new FormData(form);
      const action = form.getAttribute('action');

      const btn = form.querySelector('button[type="submit"]');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Sending…';
      }

      try {
        const res = await fetch(action, {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        });

        if (res.ok) {
          form.innerHTML = `
            <div class="panel" style="text-align:center">
              <h3>Danke! / Thank you 🎉</h3>
              <p class="lead">Your message has been sent. I’ll reply to you by email soon.</p>
            </div>`;
        } else {
          throw new Error('Network error');
        }
      } catch (err) {
        alert('Sorry, something went wrong. Please email me directly: your@email.com');
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'Send Message';
        }
      }
    });
  }
});

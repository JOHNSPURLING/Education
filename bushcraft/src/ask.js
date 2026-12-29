// "Ask the instructor": questions about the step on screen, answered by Claude from
// the lesson's own content. It only appears where the page can ask Claude (a viewer
// signed in to Claude); everyone else gets the lesson without it.

const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};

const RULES = `You are the instructor for Field Kit, a set of bushcraft lessons for UK secondary schools. You are answering a question asked during a supervised school bushcraft session.

How to answer:
- Base your answer on the lesson content below. You may add widely accepted UK outdoor-education and Forest School practice, but never contradict the lesson.
- UK English. Plain words. Short paragraphs or a short list. No headings and no markdown symbols such as ** or #.
- Safety comes first. Never give instructions that go beyond the lesson, or that a student could follow alone without an adult: no lighting fires, using knives or tools, or eating wild plants on their own. Always defer to the adult in charge and the school's rules.
- Do not help with weapons, hurting people or animals, or getting round rules or the law. Say briefly that you can't help with that and suggest asking the leader.
- If the question is about someone hurt or in danger right now, tell them to get the adult in charge straight away and to call 999 if it is serious.
- If the lesson doesn't cover it or you aren't sure, say so plainly and suggest asking the leader. Don't guess facts such as laws, numbers or plant identification.`;

const AUDIENCE = {
  student: 'The person asking is a student aged 11 to 18. Keep it under 120 words, friendly and clear enough for a Year 7.',
  teacher: 'The person asking is the teacher running the session. You can go into more depth (up to about 250 words) and suggest teaching ideas, demonstrations or questions to ask the group.',
};

const SUGGEST = {
  student: ['Why does this step matter?', 'What could go wrong here?', 'Explain it more simply'],
  teacher: ['A quick demo idea for this step', 'Common mistakes students make here', 'Three exit questions on this stage'],
};

export function createAsk(sample, { context, mode, onFocus }) {
  const root = el('div', 'ask');
  const about = el('p', 'ask__about');
  const log = el('div', 'ask__log');
  log.setAttribute('aria-live', 'polite');
  const chips = el('div', 'ask__chips');
  const form = el('form', 'ask__form');
  const input = el('textarea', 'ask__input');
  input.id = 'ask-input';
  input.rows = 2;
  input.maxLength = 500;
  input.placeholder = 'Ask about this step…';
  input.setAttribute('aria-label', 'Your question');
  const send = el('button', 'ask__send', 'Ask');
  send.type = 'submit';
  const stop = el('button', 'ask__stop', 'Stop');
  stop.type = 'button';
  stop.hidden = true;
  form.append(input, send, stop);
  const note = el('p', 'ask__note', 'Answers come from Claude, using this lesson, through your own Claude account. They can be wrong: the adult in charge always has the final say.');
  root.append(about, log, chips, form, note);

  let history = []; // [{q, a}]
  let busy = null;
  let lessonId = null;

  const empty = () => {
    if (log.childElementCount) return;
    log.append(el('p', 'ask__empty', 'Ask anything about the step on screen. Try one of these:'));
  };

  function update() {
    const c = context();
    if (c.lessonId !== lessonId) {
      lessonId = c.lessonId;
      history = [];
      log.replaceChildren();
    }
    about.textContent = `About: stage ${c.stageNumber}, ${c.step}`;
    chips.replaceChildren(...SUGGEST[mode()].map((t) => {
      const b = el('button', 'ask__chip', t);
      b.type = 'button';
      b.onclick = () => askQuestion(t);
      return b;
    }));
    chips.hidden = history.length > 0 || !!busy;
    empty();
  }

  function prompt(question) {
    const c = context();
    const past = history.slice(-4).map((h) => `Earlier question: ${h.q}\nYour earlier answer: ${h.a}`).join('\n\n');
    return [
      RULES,
      AUDIENCE[mode()],
      `LESSON CONTENT\n${c.text}`,
      past && `EARLIER IN THIS CONVERSATION\n${past}`,
      `QUESTION (asked while on stage ${c.stageNumber}, step "${c.step}")\n${question}`,
    ].filter(Boolean).join('\n\n');
  }

  async function askQuestion(question) {
    question = question.trim();
    if (!question || busy) return;
    log.querySelector('.ask__empty')?.remove();
    const q = el('p', 'ask__q', question);
    const a = el('p', 'ask__a', 'Thinking…');
    a.classList.add('is-pending');
    log.append(q, a);
    chips.hidden = true;
    a.scrollIntoView({ block: 'nearest' });
    input.value = '';
    busy = new AbortController();
    send.hidden = true;
    stop.hidden = false;
    try {
      const res = await sample(prompt(question), {
        modelTier: 'default',
        cache: false,
        signal: busy.signal,
        onText: ({ text }) => {
          a.textContent = text;
          a.classList.remove('is-pending');
        },
      });
      a.textContent = res.text;
      history.push({ q: question, a: res.text });
    } catch (err) {
      a.classList.remove('is-pending');
      a.classList.add('is-error');
      if (busy?.signal.aborted) a.textContent = err?.text || 'Stopped.';
      else if (err?.code === 'rate_limited') a.textContent = 'Lots of questions just now. Wait a minute, then try again.';
      else if (err?.code === 'not_granted') a.textContent = 'Asking Claude is turned off for you here. Ask the adult in charge instead.';
      else a.textContent = 'That didn’t work. Try again in a moment, or ask the adult in charge.';
    } finally {
      a.classList.remove('is-pending');
      busy = null;
      send.hidden = false;
      stop.hidden = true;
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    askQuestion(input.value);
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      askQuestion(input.value);
    }
  });
  input.addEventListener('focus', () => onFocus?.());
  stop.onclick = () => busy?.abort();

  return { el: root, update };
}

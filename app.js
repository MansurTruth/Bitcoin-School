// Simple vanilla-JS app: no build step, no server. Progress lives in localStorage.

const STORAGE_KEY = "bitcoinSchoolProgress";
const PASS_RATIO = 0.8; // 4 of 5 questions correct = pass

// Used by Week 2's code challenge, both inside the sandboxed user code (via helperCode)
// and here at top level so the test's `check(result)` callback can call it too.
async function sha256Hex(str) {
  const data = new TextEncoder().encode(str);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      completedWeeks: parsed.completedWeeks || [],
      points: parsed.points || 0,
      codeDone: parsed.codeDone || [],
      codeDrafts: parsed.codeDrafts || {},
    };
  } catch (_) {
    return { completedWeeks: [], points: 0, codeDone: [], codeDrafts: {} };
  }
}

function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

let progress = loadProgress();
let currentWeekId = WEEKS[0].id;
let currentTab = "lesson";
let quizState = {}; // { [questionIndex]: chosenIndex }
let codeResults = null; // last test run results for the current week's code challenge

function isUnlocked(weekId) {
  const week = getWeek(weekId);
  if (week && week.advanced) return true; // Advanced track is supplementary, always accessible
  if (weekId === WEEKS[0].id) return true;
  const idx = WEEKS.findIndex((w) => w.id === weekId);
  const prevWeek = WEEKS[idx - 1];
  return prevWeek ? progress.completedWeeks.includes(prevWeek.id) : true;
}

function isDone(weekId) {
  return progress.completedWeeks.includes(weekId);
}

function renderWeekList() {
  const list = document.getElementById("weeklist");
  list.innerHTML = "";

  const divider = document.createElement("div");
  divider.style.cssText = "margin:14px 0 4px;padding-top:10px;border-top:2px solid #F0E4D2;font-size:0.75rem;font-weight:700;color:#8a6a3a;";
  divider.id = "advanced-divider";

  [...WEEKS, ...ADVANCED].forEach((week) => {
    if (week === ADVANCED[0]) {
      const d = divider.cloneNode();
      d.textContent = "🎓 ADVANCED TRACK (optional, real math)";
      list.appendChild(d);
    }
    const unlocked = isUnlocked(week.id);
    const done = isDone(week.id);
    const btn = document.createElement("button");
    btn.className =
      "week-btn" +
      (week.id === currentWeekId ? " active" : "") +
      (done ? " done" : "") +
      (!unlocked ? " locked" : "");
    btn.disabled = !unlocked;
    const icon = done ? "✅" : unlocked ? week.emoji : "🔒";
    btn.innerHTML = `<span class="status-icon">${icon}</span><span>${week.title}</span>`;
    btn.addEventListener("click", () => {
      if (!unlocked) return;
      currentWeekId = week.id;
      currentTab = "lesson";
      quizState = {};
      render();
    });
    list.appendChild(btn);
  });
}

function renderTabs(week) {
  const tabs = [
    { id: "lesson", label: "📖 Lesson" },
    { id: "task", label: "🛠 Task" },
    { id: "code", label: "💻 Code" },
    { id: "quiz", label: "📝 Quiz" },
  ];
  return `
    <div class="tabs">
      ${tabs
        .map(
          (t) =>
            `<button class="tab-btn${t.id === currentTab ? " active" : ""}" data-tab="${t.id}">${t.label}</button>`
        )
        .join("")}
    </div>
  `;
}

function renderLesson(week) {
  return `<div class="lesson">${week.lesson.map((p) => `<p>${p}</p>`).join("")}</div>`;
}

function renderTask(week) {
  return `
    <div class="task-box">
      <h3>This Week's Task 🧩</h3>
      <p>${week.task.description}</p>
      <p class="task-hint">💡 Hint: ${week.task.hint}</p>
    </div>
  `;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function getDraft(week) {
  return progress.codeDrafts[week.id] !== undefined ? progress.codeDrafts[week.id] : week.codeChallenge.starterCode;
}

async function runCodeChallenge(week, userCode) {
  const cc = week.codeChallenge;
  const source = (cc.helperCode ? cc.helperCode + "\n" : "") + userCode + "\nreturn " + cc.functionName + ";";
  let fn;
  try {
    fn = new Function(source)();
  } catch (e) {
    return { buildError: e.message };
  }

  const results = [];
  for (const t of cc.tests) {
    try {
      const result = await fn(...t.args);
      const pass = t.check ? await t.check(result) : JSON.stringify(result) === JSON.stringify(t.expected);
      results.push({ label: t.label, pass, result, expected: t.expected, hasExpected: !t.check });
    } catch (e) {
      results.push({ label: t.label, pass: false, error: e.message });
    }
  }
  return { results };
}

function renderCode(week) {
  const cc = week.codeChallenge;
  const draft = getDraft(week);
  const codeDone = progress.codeDone.includes(week.id);

  let resultsHtml = "";
  if (codeResults && codeResults.weekId === week.id) {
    if (codeResults.buildError) {
      resultsHtml = `<div class="result-banner fail">⚠️ Your code didn't run: ${escapeHtml(codeResults.buildError)}</div>`;
    } else {
      const passCount = codeResults.results.filter((r) => r.pass).length;
      const allPass = passCount === codeResults.results.length;
      resultsHtml = `
        <div class="result-banner ${allPass ? "pass" : "fail"}">
          ${passCount} / ${codeResults.results.length} tests passed
          ${allPass ? " 🎉 All tests pass!" : ""}
        </div>
        ${codeResults.results
          .map(
            (r) => `
            <div class="question-card">
              <p class="qtext">${r.pass ? "✅" : "❌"} ${escapeHtml(r.label)}</p>
              ${
                r.error
                  ? `<p>Error: ${escapeHtml(r.error)}</p>`
                  : r.hasExpected && !r.pass
                  ? `<p>Got: <code>${escapeHtml(JSON.stringify(r.result))}</code> — expected: <code>${escapeHtml(JSON.stringify(r.expected))}</code></p>`
                  : ""
              }
            </div>
          `
          )
          .join("")}
      `;
    }
  }

  return `
    <div class="task-box">
      <h3>Code Challenge 💻 <span style="font-size:0.8rem;font-weight:400;color:#8a6a3a">(practice in this same skill area — not a literal BOSS Challenge task)</span></h3>
      <p>${cc.intro}</p>
      <textarea id="code-editor" rows="12" style="width:100%;font-family:monospace;font-size:0.95rem;border-radius:10px;border:2px solid #E5D6BD;padding:10px;">${escapeHtml(draft)}</textarea>
      <div>
        <button class="primary-btn" id="run-code-btn">▶ Run Tests</button>
        ${codeDone ? '<span style="margin-left:12px;color:#2c6e3e;font-weight:700;">✅ Completed</span>' : ""}
      </div>
      ${resultsHtml}
    </div>
  `;
}

function renderQuiz(week) {
  const alreadyDone = isDone(week.id);
  const html = week.quiz
    .map((q, qi) => {
      const chosen = quizState[qi];
      const answered = chosen !== undefined;
      const choicesHtml = q.choices
        .map((choice, ci) => {
          let cls = "choice";
          if (answered) {
            if (ci === q.correctIndex) cls += " correct";
            else if (ci === chosen) cls += " incorrect";
            if (ci === chosen) cls += " selected";
          }
          return `<button class="${cls}" data-qi="${qi}" data-ci="${ci}" ${answered ? "disabled" : ""}>${choice}</button>`;
        })
        .join("");
      const explainHtml = answered
        ? `<div class="explain ${chosen === q.correctIndex ? "right" : "wrong"}">${
            chosen === q.correctIndex ? "✅ Correct! " : "❌ Not quite. "
          }${q.explain}</div>`
        : "";
      return `
        <div class="question-card">
          <p class="qtext">${qi + 1}. ${q.question}</p>
          ${choicesHtml}
          ${explainHtml}
        </div>
      `;
    })
    .join("");

  const answeredCount = Object.keys(quizState).length;
  const allAnswered = answeredCount === week.quiz.length;
  const correctCount = Object.entries(quizState).filter(
    ([qi, ci]) => Number(ci) === week.quiz[Number(qi)].correctIndex
  ).length;

  let resultHtml = "";
  if (allAnswered) {
    const passed = correctCount / week.quiz.length >= PASS_RATIO;
    resultHtml = `
      <div class="result-banner ${passed ? "pass" : "fail"}">
        You got ${correctCount} / ${week.quiz.length} correct.
        ${
          passed
            ? week.advanced
              ? "🎉 Great job! Module complete."
              : "🎉 Great job! Week complete — next week is unlocked!"
            : "Almost there — review the lesson and try again!"
        }
      </div>
      <button class="primary-btn" id="quiz-action-btn">
        ${passed ? (alreadyDone ? "Continue" : "Claim Points & Continue") : "Retry Quiz"}
      </button>
    `;
  }

  return `<div class="quiz-box">${html}${resultHtml}</div>`;
}

function render() {
  const week = getWeek(currentWeekId);
  renderWeekList();

  const content = document.getElementById("content");
  let body = "";
  if (currentTab === "lesson") body = renderLesson(week);
  else if (currentTab === "task") body = renderTask(week);
  else if (currentTab === "code") body = renderCode(week);
  else if (currentTab === "quiz") body = renderQuiz(week);

  content.innerHTML = `
    <h1 class="week-title">${week.emoji} ${week.title}</h1>
    ${renderTabs(week)}
    ${body}
  `;

  document.getElementById("points").textContent = progress.points;

  content.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentTab = btn.dataset.tab;
      render();
    });
  });

  content.querySelectorAll(".choice").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qi = Number(btn.dataset.qi);
      const ci = Number(btn.dataset.ci);
      quizState[qi] = ci;
      render();
    });
  });

  const codeEditor = document.getElementById("code-editor");
  if (codeEditor) {
    codeEditor.addEventListener("input", () => {
      progress.codeDrafts[week.id] = codeEditor.value;
      saveProgress(progress);
    });
  }

  const runCodeBtn = document.getElementById("run-code-btn");
  if (runCodeBtn) {
    runCodeBtn.addEventListener("click", async () => {
      runCodeBtn.disabled = true;
      runCodeBtn.textContent = "Running…";
      const userCode = document.getElementById("code-editor").value;
      progress.codeDrafts[week.id] = userCode;
      saveProgress(progress);

      const outcome = await runCodeChallenge(week, userCode);
      codeResults = { weekId: week.id, ...outcome };

      if (!outcome.buildError && outcome.results.every((r) => r.pass)) {
        if (!progress.codeDone.includes(week.id)) {
          progress.codeDone.push(week.id);
          progress.points += 50;
          saveProgress(progress);
        }
      }
      render();
    });
  }

  const actionBtn = document.getElementById("quiz-action-btn");
  if (actionBtn) {
    actionBtn.addEventListener("click", () => {
      const correctCount = Object.entries(quizState).filter(
        ([qi, ci]) => Number(ci) === week.quiz[Number(qi)].correctIndex
      ).length;
      const passed = correctCount / week.quiz.length >= PASS_RATIO;

      if (passed) {
        if (!isDone(week.id)) {
          progress.completedWeeks.push(week.id);
          progress.points += 100;
          saveProgress(progress);
        }
        const list = week.advanced ? ADVANCED : WEEKS;
        const idx = list.findIndex((w) => w.id === week.id);
        const next = list[idx + 1];
        if (next) {
          currentWeekId = next.id;
          currentTab = "lesson";
        }
        quizState = {};
        render();
      } else {
        quizState = {};
        render();
      }
    });
  }
}

render();

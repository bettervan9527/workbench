import { useEffect, useMemo, useRef, useState } from "react";
import { PYTHON_CHOICES, PYTHON_PROBLEMS, REAL_PAPERS, type RealPaper } from "../data/python";
import { PLAN_20_DAYS, PLAN_TOTAL_DAYS } from "../data/plan";
import { useLocalStorage } from "../hooks/useLocalStorage";
import PythonRunBox from "../components/PythonRunBox";
import AIChatPanel from "../components/AIChatPanel";
import type { PythonChoice, PythonProgress } from "../types";

const PROGRESS_KEY = "fgy_python_progress";
const REAL_KEY = "fgy_python_real_papers";
const PLAN_KEY = "fgy_python_plan";
const EXAM_PUBLIC = 10; // 公共基础题数
const EXAM_PY = 30; // Python 题数
const EXAM_SECONDS = 60 * 60; // 考试时长 60 分钟
const EXAM_DATE = "2026-09-19"; // 考试日期

const OPTS = ["A", "B", "C", "D"];
type Tab = "practice" | "exam" | "problems" | "real" | "plan";

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function fmtTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

interface ExamState {
  questions: PythonChoice[];
  answers: (number | null)[];
  idx: number;
  start: number;
  ended: boolean;
  score: number; // 答对数
}

export default function PythonTrainPage() {
  const [tab, setTab] = useState<Tab>("practice");
  const [progress, setProgress] = useLocalStorage<PythonProgress>(PROGRESS_KEY, { answered: {}, exams: [] });
  const [cat, setCat] = useState<string>("");
  const [qIdx, setQIdx] = useState(0);
  const [exam, setExam] = useState<ExamState | null>(null);
  const [left, setLeft] = useState(EXAM_SECONDS);
  const timerRef = useRef<number | null>(null);

  // 真题训练状态
  const [realView, setRealView] = useState<"list" | "exam" | "result">("list");
  const [curPaper, setCurPaper] = useState<RealPaper | null>(null);
  const [realExam, setRealExam] = useState<ExamState | null>(null);
  const [realProgress, setRealProgress] = useLocalStorage<Record<string, { best: number; done: boolean; date: string }>>(
    REAL_KEY,
    {}
  );
  const [planDone, setPlanDone] = useLocalStorage<Record<string, { done: boolean; date: string }>>(PLAN_KEY, {});
  const [aiChat, setAiChat] = useState<{ title: string; context: string } | null>(null);

  const cats = useMemo(() => {
    const seen: string[] = [];
    PYTHON_CHOICES.forEach((c) => {
      if (!seen.includes(c.cat)) seen.push(c.cat);
    });
    return seen;
  }, []);
  const curCat = cat || cats[0];

  const byCat = useMemo(
    () => cats.map((c) => PYTHON_CHOICES.filter((q) => q.cat === c)),
    [cats]
  );
  const catQuestions = byCat[cats.indexOf(curCat)] || [];
  const q = catQuestions[qIdx];

  const answeredCount = Object.keys(progress.answered).length;
  const correctCount = useMemo(
    () =>
      Object.entries(progress.answered).filter(([id, a]) => {
        const ch = PYTHON_CHOICES.find((c) => c.id === id);
        return ch && a === ch.ans;
      }).length,
    [progress.answered]
  );
  const rate = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;
  const examAvg = progress.exams.length
    ? Math.round(progress.exams.reduce((s, e) => s + e.score, 0) / progress.exams.length)
    : null;

  // 考试/真题计时（二者共用）
  useEffect(() => {
    const running = exam && !exam.ended ? exam : realExam && !realExam.ended ? realExam : null;
    if (!running) return;
    timerRef.current = window.setInterval(() => {
      const remain = EXAM_SECONDS - Math.floor((Date.now() - running.start) / 1000);
      setLeft(Math.max(0, remain));
      if (remain <= 0) {
        if (running === exam) finishExam();
        else if (running === realExam) finishReal();
      }
    }, 1000);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exam, realExam]);

  function startExam() {
    if (realExam && !realExam.ended) {
      if (!window.confirm("当前有真题套卷正在进行，开始模拟考试将放弃该套卷作答，是否继续？")) return;
      setRealExam(null);
    }
    const publics = shuffle(PYTHON_CHOICES.filter((c) => c.public)).slice(0, EXAM_PUBLIC);
    const pys = shuffle(PYTHON_CHOICES.filter((c) => !c.public)).slice(0, EXAM_PY);
    const questions = shuffle([...publics, ...pys]);
    setExam({ questions, answers: Array(questions.length).fill(null), idx: 0, start: Date.now(), ended: false, score: 0 });
    setLeft(EXAM_SECONDS);
  }

  function answerExam(i: number) {
    if (!exam || exam.ended) return;
    const answers = exam.answers.slice();
    answers[exam.idx] = i;
    setExam({ ...exam, answers });
  }

  function finishExam() {
    if (!exam || exam.ended) return;
    const score = exam.questions.reduce((s, question, i) => (exam.answers[i] === question.ans ? s + 1 : s), 0);
    setExam({ ...exam, ended: true, score });
    setProgress((p) => ({ ...p, exams: [...p.exams, { date: new Date().toLocaleDateString("zh-CN"), score, total: exam.questions.length }] }));
  }

  function startReal(paper: RealPaper) {
    if (exam && !exam.ended) {
      if (!window.confirm("当前有模拟考试正在进行，开始真题套卷将放弃该模拟考试，是否继续？")) return;
      setExam(null);
    }
    const questions = paper.choiceIds
      .map((id) => PYTHON_CHOICES.find((c) => c.id === id))
      .filter((c): c is PythonChoice => Boolean(c));
    setCurPaper(paper);
    setRealExam({ questions, answers: Array(questions.length).fill(null), idx: 0, start: Date.now(), ended: false, score: 0 });
    setLeft(EXAM_SECONDS);
    setRealView("exam");
  }

  function answerReal(i: number) {
    if (!realExam || realExam.ended) return;
    const answers = realExam.answers.slice();
    answers[realExam.idx] = i;
    setRealExam({ ...realExam, answers });
  }

  function finishReal() {
    if (!realExam || realExam.ended || !curPaper) return;
    const score = realExam.questions.reduce((s, question, i) => (realExam.answers[i] === question.ans ? s + 1 : s), 0);
    setRealExam({ ...realExam, ended: true, score });
    setRealProgress((p) => {
      const prev = p[curPaper.id];
      return { ...p, [curPaper.id]: { best: Math.max(prev?.best ?? 0, score), done: true, date: new Date().toLocaleDateString("zh-CN") } };
    });
    setRealView("result");
  }

  function answerPractice(i: number) {
    if (!q) return;
    setProgress((p) => ({ ...p, answered: { ...p.answered, [q.id]: i } }));
  }

  const done = q ? q.id in progress.answered : false;
  const picked = q ? progress.answered[q.id] : undefined;

  return (
    <>
      <div className="page-title">计算机二级 Python 训练</div>
      <div className="page-desc">
        NCRE 二级 Python（科目 66）：选择题 40 分（公共基础 10 + Python 30）+ 操作题 60 分 · 9月19日 考试
      </div>

      <div className="stats">
        <div className="stat">
          <div className="label">题库总题数</div>
          <div className="value">{PYTHON_CHOICES.length}</div>
          <div className="hint">选择题 · 覆盖全部考纲</div>
        </div>
        <div className="stat blue">
          <div className="label">已练习</div>
          <div className="value">
            {answeredCount}<small> / {PYTHON_CHOICES.length}</small>
          </div>
          <div className="hint">已完成章节练习</div>
        </div>
        <div className="stat up">
          <div className="label">练习正确率</div>
          <div className="value">{rate}%</div>
          <div className="hint">答对 {correctCount} 题</div>
        </div>
        <div className="stat">
          <div className="label">模拟考试</div>
          <div className="value">
            {examAvg === null ? "—" : `${examAvg}`}
            <small> / 40</small>
          </div>
          <div className="hint">已考 {progress.exams.length} 次</div>
        </div>
      </div>

      <div className="py-tabs">
        <button className={"py-tab" + (tab === "practice" ? " active" : "")} onClick={() => setTab("practice")}>
          章节练习
        </button>
        <button className={"py-tab" + (tab === "exam" ? " active" : "")} onClick={() => setTab("exam")}>
          模拟考试
        </button>
        <button className={"py-tab" + (tab === "real" ? " active" : "")} onClick={() => setTab("real")}>
          真题训练
        </button>
        <button className={"py-tab" + (tab === "plan" ? " active" : "")} onClick={() => setTab("plan")}>
          20天计划
        </button>
        <button className={"py-tab" + (tab === "problems" ? " active" : "")} onClick={() => setTab("problems")}>
          操作题
        </button>
      </div>

      {/* 章节练习 */}
      {tab === "practice" && (
        <div className="py-practice">
          <div className="card py-cat-list">
            <h3>章节</h3>
            {cats.map((c) => {
              const list = byCat[cats.indexOf(c)];
              const right = list.filter((x) => progress.answered[x.id] === x.ans).length;
              return (
                <button
                  key={c}
                  className={"py-cat" + (c === curCat ? " active" : "")}
                  onClick={() => {
                    setCat(c);
                    setQIdx(0);
                  }}
                >
                  <span className="py-cat-name">{c}</span>
                  <span className="py-cat-progress">
                    {right}/{list.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="card py-quiz">
            {q ? (
              <>
                <div className="py-q-head">
                  <span className="py-q-count">
                    {qIdx + 1} / {catQuestions.length}
                  </span>
                  <span className={"py-q-status" + (picked !== undefined ? (picked === q.ans ? " ok" : " bad") : "")}>
                    {picked === undefined ? "未作答" : picked === q.ans ? "回答正确" : "回答错误"}
                  </span>
                </div>
                <div className="py-q-text">{q.q}</div>
                <div className="py-opts">
                  {q.options.map((opt, i) => {
                    const isAns = i === q.ans;
                    const isPick = i === picked;
                    let cls = "py-opt";
                    if (picked !== undefined) {
                      if (isAns) cls += " right";
                      else if (isPick) cls += " wrong";
                    } else if (isPick) cls += " picked";
                    return (
                      <button key={i} className={cls} onClick={() => answerPractice(i)} disabled={picked !== undefined}>
                        <span className="py-opt-key">{OPTS[i]}</span>
                        {opt}
                        {picked !== undefined && isAns && <span className="py-opt-mark">✓</span>}
                        {picked !== undefined && isPick && !isAns && <span className="py-opt-mark">✕</span>}
                      </button>
                    );
                  })}
                </div>
                {done && <div className="py-explain">💡 {q.explain}</div>}
                {done && (
                  <button
                    className="ai-ask-btn"
                    onClick={() =>
                      setAiChat({
                        title: `AI 讲解 · 第 ${qIdx + 1} 题`,
                        context: `题目（${curCat}）：
${q.q}

选项：
${q.options.map((opt, i) => `${OPTS[i]}. ${opt}`).join("\n")}

我的答案：${OPTS[picked!]}. ${q.options[picked!]}（${picked === q.ans ? "正确" : "错误"}）
标准答案：${OPTS[q.ans]}. ${q.options[q.ans]}

请详细讲解这道题的解题思路、考查的知识点（对应考试大纲章节）以及易错点。`,
                      })
                    }
                  >
                    🤖 AI 深度讲解
                  </button>
                )}
                <div className="py-nav">
                  <button className="btn-today" disabled={qIdx === 0} onClick={() => setQIdx(qIdx - 1)}>
                    ← 上一题
                  </button>
                  <button
                    className="btn-today"
                    disabled={qIdx >= catQuestions.length - 1}
                    onClick={() => setQIdx(qIdx + 1)}
                  >
                    下一题 →
                  </button>
                </div>
              </>
            ) : (
              <div className="py-empty">该章节暂无题目</div>
            )}
          </div>
        </div>
      )}

      {/* 模拟考试 */}
      {tab === "exam" && (
        <div className="card">
          {!exam && (
            <div className="py-exam-intro">
              <h3>模拟考试 · 选择题 40 题</h3>
              <ul className="plain">
                <li>公共基础知识 10 题 + Python 语言 30 题，随机抽题</li>
                <li>考试时长 60 分钟，倒计时结束自动交卷</li>
                <li>交卷后立即显示成绩与每题解析，成绩计入统计</li>
              </ul>
              <button className="btn-today py-start" onClick={startExam}>
                开始模拟考试
              </button>
            </div>
          )}

          {exam && !exam.ended && (
            <>
              <div className="py-exam-bar">
                <div className="py-exam-timer">⏱ 剩余 {fmtTime(left)}</div>
                <div className="py-exam-count">
                  第 {exam.idx + 1} / {exam.questions.length} 题
                </div>
                <button className="btn-today" onClick={() => { if (window.confirm("确定交卷吗？")) finishExam(); }}>
                  交卷
                </button>
              </div>
              <div className="py-q-text">{exam.questions[exam.idx].q}</div>
              <div className="py-opts">
                {exam.questions[exam.idx].options.map((opt, i) => (
                  <button
                    key={i}
                    className={"py-opt" + (exam.answers[exam.idx] === i ? " picked" : "")}
                    onClick={() => answerExam(i)}
                  >
                    <span className="py-opt-key">{OPTS[i]}</span>
                    {opt}
                  </button>
                ))}
              </div>
              <div className="py-grid-nav">
                {exam.questions.map((_, i) => (
                  <button
                    key={i}
                    className={
                      "py-grid-num" +
                      (exam.answers[i] !== null ? " done" : "") +
                      (i === exam.idx ? " cur" : "")
                    }
                    onClick={() => setExam({ ...exam, idx: i })}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <div className="py-nav">
                <button className="btn-today" disabled={exam.idx === 0} onClick={() => setExam({ ...exam, idx: exam.idx - 1 })}>
                  ← 上一题
                </button>
                <button
                  className="btn-today"
                  disabled={exam.idx >= exam.questions.length - 1}
                  onClick={() => setExam({ ...exam, idx: exam.idx + 1 })}
                >
                  下一题 →
                </button>
              </div>
            </>
          )}

          {exam && exam.ended && (
            <div className="py-result">
              <div className="py-score-big">
                {exam.score}
                <small> / {exam.questions.length} 题</small>
              </div>
              <div className="py-score-rate">
                {Math.round((exam.score / exam.questions.length) * 100)} 分（每题 2.5 分）
              </div>
              {exam.score >= 24 ? (
                <div className="py-score-tip ok">已通过选择部分（≥24 分），继续加油操作题！</div>
              ) : (
                <div className="py-score-tip">未达标，回到章节练习巩固错题</div>
              )}
              <div className="py-err-list">
                {exam.questions.map((question, i) => {
                  const ans = exam.answers[i];
                  return (
                    <div key={i} className={"py-err-item" + (ans === question.ans ? " good" : " bad")}>
                      <div className="py-err-head">
                        <span className="py-err-num">{i + 1}</span>
                        <span>{question.q}</span>
                        <span className="py-err-state">{ans === question.ans ? "✓ 正确" : "✕ 错误"}</span>
                      </div>
                      {ans !== question.ans && (
                        <div className="py-err-detail">
                          <div>你的答案：{ans === null ? "未作答" : OPTS[ans] + ". " + question.options[ans]}</div>
                          <div className="py-err-ans">正确答案：{OPTS[question.ans] + ". " + question.options[question.ans]}</div>
                          <div className="py-explain">💡 {question.explain}</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="py-nav">
                <button className="btn-today" onClick={() => setExam(null)}>
                  再考一次
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 20天备考计划 */}
      {tab === "plan" && (
        <PlanView planDone={planDone} setPlanDone={setPlanDone} />
      )}

      {/* 操作题 */}
      {tab === "problems" && (
        <div className="py-problem-list">
          {PYTHON_PROBLEMS.map((p) => (
            <ProblemCard key={p.id} title={p.title} level={p.level} desc={p.desc} code={p.code} answer={p.answer} onAsk={setAiChat} />
          ))}
        </div>
      )}

      {/* AI 讲解对话面板 */}
      {aiChat && <AIChatPanel title={aiChat.title} context={aiChat.context} onClose={() => setAiChat(null)} />}

      {/* 真题训练 */}
      {tab === "real" && (
        <div className="card">
          {realView === "list" && (
            <>
              <div className="py-real-note">
                参照历年 NCRE 二级 Python 真题结构与题型分布整理的仿真卷，题目为仿真编写。每卷含选择题 40 题（60 分钟）+ 操作题 3 道（交卷后自查）。
              </div>
              <div className="py-paper-list">
                {REAL_PAPERS.map((p) => {
                  const rec = realProgress[p.id];
                  return (
                    <div key={p.id} className="py-paper">
                      <div className="py-paper-main">
                        <div className="py-paper-name">{p.name}</div>
                        <div className="py-paper-desc">{p.desc}</div>
                        {rec?.done && (
                          <div className="py-paper-rec">
                            ✓ 已完成 · 选择题最高 {rec.best} / 40 · {rec.date}
                          </div>
                        )}
                      </div>
                      <button className="btn-today" onClick={() => startReal(p)}>
                        {rec?.done ? "再考一次" : "开始作答"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {realView === "exam" && realExam && (
            <>
              <div className="py-exam-bar">
                <div className="py-exam-title">{curPaper?.name}</div>
                <div className="py-exam-timer">⏱ 剩余 {fmtTime(left)}</div>
                <div className="py-exam-count">
                  第 {realExam.idx + 1} / {realExam.questions.length} 题
                </div>
                <button
                  className="btn-today"
                  onClick={() => {
                    if (window.confirm("确定交卷吗？交卷后可查看操作题与答案解析。")) finishReal();
                  }}
                >
                  交卷
                </button>
              </div>
              <div className="py-q-text">{realExam.questions[realExam.idx].q}</div>
              <div className="py-opts">
                {realExam.questions[realExam.idx].options.map((opt, i) => (
                  <button
                    key={i}
                    className={"py-opt" + (realExam.answers[realExam.idx] === i ? " picked" : "")}
                    onClick={() => answerReal(i)}
                  >
                    <span className="py-opt-key">{OPTS[i]}</span>
                    {opt}
                  </button>
                ))}
              </div>
              <div className="py-grid-nav">
                {realExam.questions.map((_, i) => (
                  <button
                    key={i}
                    className={
                      "py-grid-num" +
                      (realExam.answers[i] !== null ? " done" : "") +
                      (i === realExam.idx ? " cur" : "")
                    }
                    onClick={() => setRealExam({ ...realExam, idx: i })}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <div className="py-nav">
                <button
                  className="btn-today"
                  disabled={realExam.idx === 0}
                  onClick={() => setRealExam({ ...realExam, idx: realExam.idx - 1 })}
                >
                  ← 上一题
                </button>
                <button
                  className="btn-today"
                  disabled={realExam.idx >= realExam.questions.length - 1}
                  onClick={() => setRealExam({ ...realExam, idx: realExam.idx + 1 })}
                >
                  下一题 →
                </button>
              </div>
            </>
          )}

          {realView === "result" && realExam && curPaper && (
            <div className="py-result">
              <div className="py-score-big">
                {realExam.score}
                <small> / {realExam.questions.length} 题</small>
              </div>
              <div className="py-score-rate">
                {Math.round((realExam.score / realExam.questions.length) * 100)} 分（选择题，每题 2.5 分）
              </div>
              <div className="py-real-problem-title">
                本卷操作题（在真实考试中占 60 分，对照参考代码自查并上机练习）
              </div>
              <div className="py-problem-list">
                {curPaper.problemIds
                  .map((id) => PYTHON_PROBLEMS.find((p) => p.id === id))
                  .filter((p): p is (typeof PYTHON_PROBLEMS)[number] => Boolean(p))
                  .map((p) => (
                    <ProblemCard key={p.id} title={p.title} level={p.level} desc={p.desc} code={p.code} answer={p.answer} onAsk={setAiChat} />
                  ))}
              </div>
              <div className="py-err-list">
                {realExam.questions.map((question, i) => {
                  const ans = realExam.answers[i];
                  return (
                    <div key={i} className={"py-err-item" + (ans === question.ans ? " good" : " bad")}>
                      <div className="py-err-head">
                        <span className="py-err-num">{i + 1}</span>
                        <span>{question.q}</span>
                        <span className="py-err-state">{ans === question.ans ? "✓ 正确" : "✕ 错误"}</span>
                      </div>
                      {ans !== question.ans && (
                        <div className="py-err-detail">
                          <div>你的答案：{ans === null ? "未作答" : OPTS[ans] + ". " + question.options[ans]}</div>
                          <div className="py-err-ans">正确答案：{OPTS[question.ans] + ". " + question.options[question.ans]}</div>
                          <div className="py-explain">💡 {question.explain}</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="py-nav">
                <button className="btn-today" onClick={() => { setRealView("list"); setRealExam(null); setCurPaper(null); }}>
                  返回套卷列表
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}

function ProblemCard({
  title,
  level,
  desc,
  code,
  answer,
  onAsk,
}: {
  title: string;
  level: string;
  desc: string;
  code: string;
  answer: string;
  onAsk?: (ctx: { title: string; context: string }) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card py-problem">
      <div className="py-problem-head" onClick={() => setOpen(!open)}>
        <span className={"py-level " + (level === "综合应用" ? "hard" : level === "简单应用" ? "mid" : "easy")}>{level}</span>
        <span className="py-problem-title">{title}</span>
        <span className="py-problem-toggle">{open ? "收起 ▲" : "展开 ▼"}</span>
      </div>
      {open && (
        <div className="py-problem-body">
          <div className="py-problem-desc">{desc}</div>
          <div className="py-code-label">参考代码</div>
          <pre className="py-code">
            <code>{code}</code>
          </pre>
          <div className="py-explain">💡 {answer}</div>
          {onAsk && (
            <button
              className="ai-ask-btn"
              onClick={() =>
                onAsk({
                  title: `AI 讲解 · ${title}`,
                  context: `操作题（${level}）：《${title}》

题目要求：
${desc}

参考代码：
${code}

考点解析：
${answer}

请讲解这道题的解题思路与关键步骤，指出考查的考试大纲知识点与易错点。`,
                })
              }
            >
              🤖 AI 讲解这道题
            </button>
          )}
          <PythonRunBox initialCode={code} />
        </div>
      )}
    </div>
  );
}

/** 20 天备考计划视图 */
function PlanView({
  planDone,
  setPlanDone,
}: {
  planDone: Record<string, { done: boolean; date: string }>;
  setPlanDone: (fn: (prev: Record<string, { done: boolean; date: string }>) => Record<string, { done: boolean; date: string }>) => void;
}) {
  const doneCount = PLAN_20_DAYS.filter((d) => planDone[String(d.day)]?.done).length;
  const pct = Math.round((doneCount / PLAN_TOTAL_DAYS) * 100);
  const countdown = useMemo(() => {
    const diff = new Date(EXAM_DATE).getTime() - Date.now();
    return Math.max(0, Math.ceil(diff / 86400000));
  }, []);

  return (
    <div className="card">
      <div className="plan-header">
        <div className="plan-header-main">
          <div className="plan-title">🎯 20 天备考计划 · 每天约 60 分钟</div>
          <div className="plan-sub">
            考试 9月19日 · 倒计时 <b>{countdown}</b> 天 · 双及格线：总分≥60 且选择题≥20 分
          </div>
        </div>
        <div className="plan-progress">
          <div className="plan-progress-bar">
            <div className="plan-progress-fill" style={{ width: pct + "%" }} />
          </div>
          <div className="plan-progress-text">
            已完成 {doneCount} / {PLAN_TOTAL_DAYS} 天（{pct}%）
          </div>
        </div>
      </div>
      <div className="plan-note">
        按顺序完成每天的安排（在「章节练习 / 真题训练 / 操作题」中对照执行），完成勾选自动保存。前 15 天打基础，后 5 天限时模考 + 冲刺。
      </div>
      <div className="plan-list">
        {PLAN_20_DAYS.map((d) => {
          const done = Boolean(planDone[String(d.day)]?.done);
          return (
            <div key={d.day} className={"plan-day" + (done ? " done" : "")}>
              <div className="plan-day-badge">{done ? "✓" : d.day}</div>
              <div className="plan-day-main">
                <div className="plan-day-title">第 {d.day} 天 · {d.title}</div>
                <ul className="plan-day-items">
                  {d.items.map((it, i) => (
                    <li key={i}>{it}</li>
                  ))}
                </ul>
              </div>
              <div className="plan-day-side">
                <span className="plan-day-mins">⏱ {d.mins} 分钟</span>
                <button
                  className={"btn-today plan-day-btn" + (done ? " done" : "")}
                  onClick={() => {
                    if (done) {
                      setPlanDone((p) => {
                        const n = { ...p };
                        delete n[String(d.day)];
                        return n;
                      });
                    } else {
                      setPlanDone((p) => ({
                        ...p,
                        [String(d.day)]: { done: true, date: new Date().toLocaleDateString("zh-CN") },
                      }));
                    }
                  }}
                >
                  {done ? "已完成" : "标记完成"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

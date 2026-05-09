"use client";

import { useEffect, useMemo, useState } from "react";

const storageKey = "wordMemoryAssistantState";

const decks = {
  cet4: {
    label: "CET-4 高频词",
    words: [
      ["abandon", "/əˈbændən/", "放弃；抛弃", "Never abandon your plan just because it is difficult."],
      ["benefit", "/ˈbenɪfɪt/", "益处；有益于", "Daily reading can benefit your vocabulary."],
      ["challenge", "/ˈtʃælɪndʒ/", "挑战；质疑", "Learning a language is a long but rewarding challenge."],
      ["decrease", "/dɪˈkriːs/", "减少；降低", "The number of mistakes will decrease with practice."],
      ["efficient", "/ɪˈfɪʃnt/", "高效的", "A clear plan makes your study more efficient."],
      ["frequent", "/ˈfriːkwənt/", "频繁的；经常的", "Frequent review helps memory become stable."],
      ["graduate", "/ˈɡrædʒuət/", "毕业生；毕业", "She will graduate from university next summer."],
      ["hesitate", "/ˈhezɪteɪt/", "犹豫", "Do not hesitate to ask questions."],
      ["improve", "/ɪmˈpruːv/", "改善；提高", "You can improve your English step by step."],
      ["journey", "/ˈdʒɜːrni/", "旅程；过程", "Vocabulary learning is a journey, not a race."],
      ["knowledge", "/ˈnɑːlɪdʒ/", "知识", "Reading expands your knowledge of the world."],
      ["maintain", "/meɪnˈteɪn/", "保持；维护", "Maintain a regular review habit."],
      ["necessary", "/ˈnesəseri/", "必要的", "Sleep is necessary for good memory."],
      ["opportunity", "/ˌɑːpərˈtuːnəti/", "机会", "Every mistake is an opportunity to learn."],
      ["patient", "/ˈpeɪʃnt/", "有耐心的；病人", "Be patient with yourself when you learn."],
      ["quality", "/ˈkwɑːləti/", "质量；品质", "Quality is more important than speed."],
      ["recognize", "/ˈrekəɡnaɪz/", "认出；识别", "Can you recognize this word in a sentence?"],
      ["specific", "/spəˈsɪfɪk/", "具体的；特定的", "Set a specific goal for today's review."],
      ["translate", "/trænsˈleɪt/", "翻译", "Try to translate the sentence naturally."],
      ["valuable", "/ˈvæljuəbl/", "有价值的", "Your time is valuable, so review wisely."],
      ["accurate", "/ˈækjərət/", "准确的", "Accurate pronunciation takes careful listening."],
      ["curious", "/ˈkjʊriəs/", "好奇的", "A curious learner remembers more."],
      ["method", "/ˈmeθəd/", "方法", "Find a method that fits your routine."],
      ["review", "/rɪˈvjuː/", "复习；回顾", "Review new words before you forget them."],
    ],
  },
  business: {
    label: "商务英语",
    words: [
      ["agenda", "/əˈdʒendə/", "议程", "Please send the meeting agenda in advance."],
      ["budget", "/ˈbʌdʒɪt/", "预算", "The project must stay within the budget."],
      ["client", "/ˈklaɪənt/", "客户", "The client approved the final proposal."],
      ["deadline", "/ˈdedlaɪn/", "截止日期", "We need to meet the deadline this Friday."],
      ["invoice", "/ˈɪnvɔɪs/", "发票", "The finance team issued the invoice."],
      ["negotiate", "/nɪˈɡoʊʃieɪt/", "谈判；协商", "They will negotiate the contract terms."],
      ["proposal", "/prəˈpoʊzl/", "提案", "Her proposal was clear and practical."],
      ["revenue", "/ˈrevənuː/", "收入", "Online sales increased company revenue."],
    ],
  },
  travel: {
    label: "旅行常用",
    words: [
      ["airport", "/ˈerpɔːrt/", "机场", "The airport is thirty minutes away."],
      ["baggage", "/ˈbæɡɪdʒ/", "行李", "Where can I collect my baggage?"],
      ["booking", "/ˈbʊkɪŋ/", "预订", "I have a booking under the name Li."],
      ["customs", "/ˈkʌstəmz/", "海关", "We passed through customs quickly."],
      ["direction", "/dəˈrekʃn/", "方向；指路", "Could you give me directions to the station?"],
      ["passport", "/ˈpæspɔːrt/", "护照", "Please show your passport at the counter."],
      ["receipt", "/rɪˈsiːt/", "收据", "Can I have a receipt, please?"],
      ["transfer", "/trænsˈfɜːr/", "换乘；转移", "You need to transfer at the next stop."],
    ],
  },
};

const initialState = {
  deck: "cet4",
  index: 0,
  revealed: false,
  known: {},
  unknown: {},
  favorites: [],
};

function loadState() {
  if (typeof window === "undefined") return initialState;
  try {
    const saved = localStorage.getItem(storageKey);
    return saved ? { ...initialState, ...JSON.parse(saved) } : initialState;
  } catch {
    return initialState;
  }
}

export default function HomePage() {
  const [study, setStudy] = useState(loadState);
  const [quizActive, setQuizActive] = useState(false);
  const [quizOptions, setQuizOptions] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState("");

  const deck = decks[study.deck] ?? decks.cet4;
  const words = deck.words;
  const index = Math.min(study.index, words.length - 1);
  const current = words[index];
  const currentId = `${study.deck}:${current[0]}`;
  const learnedCount = useMemo(
    () => new Set([...Object.keys(study.known), ...Object.keys(study.unknown)]).size,
    [study.known, study.unknown],
  );

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(study));
  }, [study]);

  function resetQuiz() {
    setQuizActive(false);
    setSelectedAnswer("");
  }

  function nextWord(nextState) {
    const nextWords = decks[nextState.deck].words;
    return {
      ...nextState,
      index: (nextState.index + 1) % nextWords.length,
      revealed: false,
    };
  }

  function mark(kind) {
    setStudy((draft) => {
      const known = { ...draft.known };
      const unknown = { ...draft.unknown };
      const id = `${draft.deck}:${decks[draft.deck].words[draft.index][0]}`;

      if (kind === "known") {
        known[id] = true;
        delete unknown[id];
      } else {
        unknown[id] = true;
        delete known[id];
      }

      return nextWord({ ...draft, known, unknown });
    });
    resetQuiz();
  }

  function startQuiz() {
    const pool = Object.values(decks).flatMap((item) => item.words);
    const wrong = pool
      .filter((item) => item[2] !== current[2])
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((item) => item[2]);

    setQuizOptions([...wrong, current[2]].sort(() => Math.random() - 0.5));
    setSelectedAnswer("");
    setQuizActive(true);
  }

  function toggleFavorite() {
    setStudy((draft) => {
      const id = `${draft.deck}:${decks[draft.deck].words[draft.index][0]}`;
      const favorites = draft.favorites.includes(id)
        ? draft.favorites.filter((item) => item !== id)
        : [...draft.favorites, id];
      return { ...draft, favorites };
    });
  }

  function resetProgress() {
    if (!window.confirm("确定清空学习进度和生词本吗？")) return;
    localStorage.removeItem(storageKey);
    setStudy(initialState);
    resetQuiz();
  }

  function changeDeck(nextDeck) {
    setStudy((draft) => ({
      ...draft,
      deck: nextDeck,
      index: 0,
      revealed: false,
    }));
    resetQuiz();
  }

  function searchWord(keyword) {
    const query = keyword.trim().toLowerCase();
    if (!query) return;

    const found = words.findIndex(
      (item) => item[0].toLowerCase().includes(query) || item[2].includes(query),
    );

    if (found >= 0) {
      setStudy((draft) => ({ ...draft, index: found, revealed: true }));
      resetQuiz();
    }
  }

  const favorites = study.favorites
    .map((id) => {
      const [deckKey, word] = id.split(":");
      return decks[deckKey]?.words.find((item) => item[0] === word);
    })
    .filter(Boolean);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="topbar">
          <div className="brand">
            <span className="brand-mark">A</span>
            <span>英语单词记忆助手</span>
          </div>
          <div className="top-actions">
            <button
              className="btn"
              type="button"
              onClick={() => {
                setStudy((draft) => ({
                  ...draft,
                  index: Math.floor(Math.random() * decks[draft.deck].words.length),
                  revealed: false,
                }));
                resetQuiz();
              }}
            >
              随机复习
            </button>
            <button className="btn danger" type="button" onClick={resetProgress}>
              重置进度
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        <section className="hero">
          <article className="study-card">
            <div className="meta-row">
              <span>{deck.label}</span>
              <span>
                {index + 1} / {words.length}
              </span>
            </div>
            <div>
              <h1 className="word">{current[0]}</h1>
              <p className="phonetic">{current[1]}</p>
            </div>
            <div className="meaning">{study.revealed ? current[2] : "点击“显示释义”开始背诵"}</div>
            <p className="example">
              {study.revealed ? (
                <>
                  <strong>例句：</strong>
                  {current[3]}
                </>
              ) : (
                "先看英文单词，回忆中文含义，再展开答案。"
              )}
            </p>
            <div className="progress" aria-label="学习进度">
              <span style={{ width: `${Math.round(((index + 1) / words.length) * 100)}%` }} />
            </div>
            <div className="card-actions">
              <button
                className="btn primary"
                type="button"
                onClick={() => setStudy((draft) => ({ ...draft, revealed: !draft.revealed }))}
              >
                显示释义
              </button>
              <button className="btn known" type="button" onClick={() => mark("known")}>
                认识
              </button>
              <button className="btn unknown" type="button" onClick={() => mark("unknown")}>
                不认识
              </button>
              <button className="btn" type="button" onClick={toggleFavorite}>
                {study.favorites.includes(currentId) ? "已在生词本" : "加入生词"}
              </button>
            </div>
          </article>

          <section className={`quiz-box${quizActive ? " active" : ""}`}>
            <h2>小测验</h2>
            <p className="hint">“{current[0]}” 的正确释义是？</p>
            <div className="options">
              {quizOptions.map((option) => {
                const answered = Boolean(selectedAnswer);
                const className = [
                  "option",
                  answered && option === current[2] ? "correct" : "",
                  answered && selectedAnswer === option && option !== current[2] ? "wrong" : "",
                ]
                  .filter(Boolean)
                  .join(" ");

                return (
                  <button
                    className={className}
                    disabled={answered}
                    key={option}
                    type="button"
                    onClick={() => setSelectedAnswer(option)}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </section>
        </section>

        <aside className="panel">
          <h2>今日状态</h2>
          <div className="stats">
            <div className="stat">
              <strong>{learnedCount}</strong>
              <span>已学</span>
            </div>
            <div className="stat">
              <strong>{Object.keys(study.known).length}</strong>
              <span>认识</span>
            </div>
            <div className="stat">
              <strong>{Object.keys(study.unknown).length}</strong>
              <span>待复习</span>
            </div>
          </div>

          <div className="controls">
            <label>
              单词本
              <select value={study.deck} onChange={(event) => changeDeck(event.target.value)}>
                <option value="cet4">CET-4 高频词</option>
                <option value="business">商务英语</option>
                <option value="travel">旅行常用</option>
              </select>
            </label>
            <label>
              搜索单词
              <input type="search" placeholder="输入英文或中文" onChange={(event) => searchWord(event.target.value)} />
            </label>
            <button className="btn primary" type="button" onClick={startQuiz}>
              开始 4 选 1 测验
            </button>
          </div>

          <div>
            <h2>生词本</h2>
            <p className="hint favorite-note">收藏的单词会保存在本机浏览器中。</p>
          </div>
          <div className="word-list">
            {favorites.length ? (
              favorites.map((item) => (
                <div className="list-item" key={item[0]}>
                  <strong>{item[0]}</strong>
                  <span>{item[2]}</span>
                </div>
              ))
            ) : (
              <p className="hint">还没有收藏。遇到总忘的单词，就点“加入生词”。</p>
            )}
          </div>
        </aside>
      </main>
    </div>
  );
}

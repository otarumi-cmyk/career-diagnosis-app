import { useState, useEffect } from "react";
import { useQuizLogic } from "./store/quizStore";
import { QuestionCard } from "./components/QuestionCard";
import { ProgressBar } from "./components/ProgressBar";
import { LineGate } from "./components/LineGate";
import { ResultView } from "./components/ResultView";
import { questions } from "./data/questions";
import { motion, AnimatePresence } from "framer-motion";
import illustration from "./assets/illustration.png";
import "./App.css";
import { BuzzList } from "./components/BuzzList";

function App() {
    const { state, answerQuestion, resetQuiz, getFinalResult } = useQuizLogic();
    const [view, setView] = useState<"start" | "quiz" | "gate" | "result" | "buzz">("start");

    // Effect to transition to gate when quiz finishes
    useEffect(() => {
        if (state.isFinished && view === "quiz") {
            // Small delay for UX
            setTimeout(() => {
                setView("gate");
            }, 500);
        }
    }, [state.isFinished, view]);

    const handleStart = () => {
        resetQuiz();
        setView("quiz");
    };

    const handleGateComplete = () => {
        setView("result");
    };

    const handleRetry = () => {
        resetQuiz();
        setView("start");
    };

    return (
        <div className="app-container">
            <AnimatePresence mode="wait">
                {view === "start" && (
                    <motion.div
                        key="start"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="start-screen"
                        style={{ backgroundImage: `url(${illustration})` }}
                    >
                        <div className="content-overlay">
                            <h1 className="app-title">ラブ&ジョブ診断</h1>
                            <p className="app-subtitle">恋愛スタイルでわかる、あなたの天職</p>

                            <div className="spacer"></div>

                            <div className="info-chips">
                                <span>約3分</span>
                                <span>全15問</span>
                            </div>

                            <button className="start-button" onClick={handleStart}>診断をはじめる</button>
                            <button className="start-button" onClick={() => setView("buzz")}>バズツイートを見る</button>
                        </div>
                    </motion.div>
                )}

                {view === "quiz" && (
                    <motion.div
                        key="quiz"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="quiz-screen"
                    >
                        <ProgressBar current={state.currentQuestionIndex} total={questions.length} />
                        <QuestionCard
                            question={questions[state.currentQuestionIndex]}
                            onAnswer={answerQuestion}
                        />
                    </motion.div>
                )}

                {view === "gate" && (
                    <motion.div
                        key="gate"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="gate-screen"
                    >
                        <LineGate onComplete={handleGateComplete} />
                    </motion.div>
                )}

                {view === "result" && (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="result-screen"
                    >
                        <ResultView
                            result={getFinalResult()}
                            scores={state.scores}
                            onRetry={handleRetry}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
            {view === "buzz" && (
                <motion.div
                    key="buzz"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="buzz-screen"
                >
                    <BuzzList />
                </motion.div>
            )}
        </div>
    );
}

export default App;

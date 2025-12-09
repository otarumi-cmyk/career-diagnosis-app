import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import { questions } from './data/questions';

function App() {
    const [page, setPage] = useState('home'); // 'home', 'quiz', 'result'
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [scores, setScores] = useState({});

    const handleNavigate = (target) => {
        if (target === 'diagnosis') {
            handleStart();
        } else {
            setPage(target);
        }
    };

    const handleStart = () => {
        setPage('quiz');
        setCurrentQuestionIndex(0);
        setScores({});
    };

    const handleAnswer = (answerScores) => {
        const newScores = { ...scores };
        Object.keys(answerScores).forEach((type) => {
            newScores[type] = (newScores[type] || 0) + answerScores[type];
        });
        setScores(newScores);

        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            setPage('result');
        }
    };

    const handleRetry = () => {
        setPage('home');
        setScores({});
        setCurrentQuestionIndex(0);
    };

    return (
        <Layout onNavigate={handleNavigate}>
            <div className="app-container" style={{ width: '100%', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <AnimatePresence mode="wait">
                    {page === 'home' && (
                        <Home key="home" onStart={handleStart} />
                    )}
                    {page === 'quiz' && (
                        <div key="quiz" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                            <QuizScreen
                                question={questions[currentQuestionIndex]}
                                currentStep={currentQuestionIndex}
                                totalSteps={questions.length}
                                onAnswer={handleAnswer}
                            />
                        </div>
                    )}
                    {page === 'result' && (
                        <div key="result" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                            <ResultScreen scores={scores} onRetry={handleRetry} />
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </Layout>
    );
}

export default App;

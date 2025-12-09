import { useState, useCallback } from "react";
import { questions, Answer } from "../data/questions";
import { resultTypes, ResultType } from "../data/types";

export type QuizState = {
    currentQuestionIndex: number;
    answers: Answer[];
    isFinished: boolean;
    scores: {
        passion: number;
        lead: number;
        stimulation: number;
    };
    resultType: ResultType | null;
};

const initialState: QuizState = {
    currentQuestionIndex: 0,
    answers: [],
    isFinished: false,
    scores: {
        passion: 0,
        lead: 0,
        stimulation: 0,
    },
    resultType: null,
};

export const useQuizLogic = () => {
    const [state, setState] = useState<QuizState>(initialState);

    const calculateResult = useCallback((finalScores: QuizState["scores"]) => {
        const isPassion = finalScores.passion > 0; // A: Passion, B: Caution
        const isLead = finalScores.lead > 0;       // A: Lead, B: Support
        const isStimulation = finalScores.stimulation > 0; // A: Stimulation, B: Stability

        // Map to ID (1-8)
        // 1: A A A
        // 2: A A B
        // 3: A B A
        // 4: A B B
        // 5: B A A
        // 6: B A B
        // 7: B B A
        // 8: B B B

        let typeId = 0;
        if (isPassion) {
            if (isLead) {
                typeId = isStimulation ? 1 : 2;
            } else {
                typeId = isStimulation ? 3 : 4;
            }
        } else {
            if (isLead) {
                typeId = isStimulation ? 5 : 6;
            } else {
                typeId = isStimulation ? 7 : 8;
            }
        }

        return resultTypes.find((t) => t.id === typeId) || resultTypes[0];
    }, []);

    const answerQuestion = useCallback((answer: Answer) => {
        setState((prev) => {
            const newScores = {
                passion: prev.scores.passion + (answer.scores.passion || 0),
                lead: prev.scores.lead + (answer.scores.lead || 0),
                stimulation: prev.scores.stimulation + (answer.scores.stimulation || 0),
            };

            const nextIndex = prev.currentQuestionIndex + 1;
            const isFinished = nextIndex >= questions.length;

            let resultType = null;
            if (isFinished) {
                // Calculate result immediately upon finish
                // Note: In a real app we might wait, but here we calculate it.
                // The UI will handle showing the "Calculating..." animation.
            }

            return {
                ...prev,
                currentQuestionIndex: nextIndex,
                answers: [...prev.answers, answer],
                scores: newScores,
                isFinished,
            };
        });
    }, []);

    const resetQuiz = useCallback(() => {
        setState(initialState);
    }, []);

    // Helper to get the final result type (can be called when isFinished is true)
    const getFinalResult = useCallback(() => {
        return calculateResult(state.scores);
    }, [state.scores, calculateResult]);

    return {
        state,
        answerQuestion,
        resetQuiz,
        getFinalResult,
    };
};

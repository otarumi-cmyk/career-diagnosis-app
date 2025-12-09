import React from "react";
import { motion } from "framer-motion";
import { Question, Answer } from "../data/questions";

type Props = {
    question: Question;
    onAnswer: (answer: Answer) => void;
};

export const QuestionCard: React.FC<Props> = ({ question, onAnswer }) => {
    return (
        <div className="question-card-container">
            <motion.div
                key={question.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="question-content"
            >
                <h2 className="question-category">{question.category}</h2>
                <h1 className="question-text">Q{question.id}. {question.text}</h1>

                <div className="answers-grid">
                    {question.answers.map((answer, index) => (
                        <motion.button
                            key={index}
                            whileHover={{ scale: 1.02, backgroundColor: "#fff5eb" }}
                            whileTap={{ scale: 0.98 }}
                            className="answer-button"
                            onClick={() => onAnswer(answer)}
                        >
                            {answer.text}
                        </motion.button>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

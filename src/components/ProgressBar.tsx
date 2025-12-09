import React from "react";
import { motion } from "framer-motion";

type Props = {
    current: number;
    total: number;
};

export const ProgressBar: React.FC<Props> = ({ current, total }) => {
    // Progress percentage
    // If current is 0 (start), 0%. If current is 1 (Q1), it's just started.
    // Let's say Q1 is 1/15 done? Or 0/15? Usually 1-based index means we are ON question 1.
    // So progress bar should show how much is COMPLETED? Or current position?
    // Let's show current position.
    const progress = ((current + 1) / total) * 100;

    return (
        <div className="w-full max-w-md mx-auto mb-6">
            <div className="flex justify-between text-xs font-bold text-orange-600 mb-1">
                <span>START</span>
                <span>{current + 1} / {total}</span>
                <span>GOAL</span>
            </div>
            <div className="h-3 bg-orange-100 rounded-full overflow-hidden">
                <motion.div
                    className="h-full bg-gradient-to-r from-orange-400 to-pink-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                />
            </div>
        </div>
    );
};

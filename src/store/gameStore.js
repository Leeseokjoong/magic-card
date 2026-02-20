import { create } from 'zustand';

const useGameStore = create((set) => ({
    currentStep: 0,
    answers: [],
    isGameFinished: false,
    isPremium: false,

    setAnswer: (answer) => set((state) => {
        const newAnswers = [...state.answers, answer];
        const nextStep = state.currentStep + 1;
        const isFinished = nextStep >= 6;

        return {
            answers: newAnswers,
            currentStep: nextStep,
            isGameFinished: isFinished
        };
    }),

    resetGame: () => set({ currentStep: 0, answers: [], isGameFinished: false }),
    unlockPremium: () => set({ isPremium: true }),
}));

export default useGameStore;

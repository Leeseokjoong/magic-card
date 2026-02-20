/**
 * Generates the numbers for a specific magic card based on the bit index.
 * @param {number} bitIndex - The power of 2 index (0 for 1, 1 for 2, 2 for 4, etc.)
 * @returns {number[]} Array of numbers to be displayed on the card
 */
export const generateCardNumbers = (bitIndex) => {
  const numbers = [];
  const bitValue = Math.pow(2, bitIndex);

  for (let i = 1; i <= 63; i++) {
    if ((i & bitValue) === bitValue) {
      numbers.push(i);
    }
  }
  return numbers;
};

/**
 * Calculates the final number based on the user's Yes/No answers.
 * @param {boolean[]} answers - Array of boolean values (true for Yes, false for No)
 * @returns {number} The calculated number
 */
export const calculateResult = (answers) => {
  return answers.reduce((acc, isYes, index) => {
    if (isYes) {
      return acc + Math.pow(2, index);
    }
    return acc;
  }, 0);
};

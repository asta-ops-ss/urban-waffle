const questions = [
    {
        question: "What is the primary function of a diode?",
        options: [
            "To amplify signals",
            "To store electrical energy",
            "To allow current flow in one direction",
            "To generate alternating current"
        ],
        correctAnswer: 2,
        explanation: "A diode is a semiconductor device that primarily allows current to flow in one direction (forward bias) while blocking current in the opposite direction (reverse bias). This property makes it useful for rectification and protection circuits. Amplification is not a diode's function (that's for transistors), and diodes don't store energy (like capacitors) or generate AC."
    },
    {
        question: "What is the typical forward voltage drop across a silicon diode?",
        options: [
            "0.2V to 0.3V",
            "0.6V to 0.7V",
            "1.0V to 1.2V",
            "2.0V to 2.5V"
        ],
        correctAnswer: 1,
        explanation: "Silicon diodes typically have a forward voltage drop of 0.6V to 0.7V when conducting. This is due to the potential barrier of the PN junction that must be overcome for current to flow. Germanium diodes have lower drops (0.2V-0.3V), while LEDs have higher drops (1.8V-3.3V depending on color)."
    },
    {
        question: "What happens when a diode is reverse biased?",
        options: [
            "It conducts heavily",
            "It blocks current (except for small leakage current)",
            "It becomes a short circuit",
            "It generates light"
        ],
        correctAnswer: 1,
        explanation: "When reverse biased, the depletion region widens, preventing current flow except for a very small leakage current (typically nanoamps for silicon diodes). Only when the reverse voltage exceeds the breakdown voltage will significant current flow. LEDs only emit light when forward biased."
    },
    // Add all 150 questions in this format
    // ...
    {
        question: "What is the typical efficiency of a full-wave bridge rectifier?",
        options: [
            "40-50%",
            "80-90%",
            "60-70%",
            "95-100%"
        ],
        correctAnswer: 1,
        explanation: "Full-wave bridge rectifiers can achieve 80-90% efficiency in practical applications. The theoretical maximum is 81.2%, but real-world designs with good components can approach this. The high efficiency comes from utilizing both halves of the AC input cycle."
    }
];
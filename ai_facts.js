const facts = [
    "The global AI industry is growing very fast and could be worth more than $1.5 trillion by 2030, changing how we live and work.",
    "AI can study thousands of medical scans in seconds, often spotting diseases earlier than human doctors.",
    "Generative AI tools like ChatGPT are trained on massive amounts of text from books, websites, and research papers to learn how to respond like humans.",
    "Streaming apps such as Netflix and YouTube use AI recommendations, and these systems decide more than 80% of what we end up watching.",
    "Some AI systems that analyze images are now almost as accurate as humans, with over 99% accuracy in certain areas.",
    "Natural Language Processing (NLP) helps AI understand and use human language—like answering questions or translating between languages.",
    "AI is speeding up drug discovery, reducing the time needed to find new medicines from years to just months.",
    "The biggest AI models today are so large they have trillions of connections (parameters), which need powerful computers to train.",
    "AI ethics is about making sure AI is used fairly and responsibly, so it benefits people instead of causing harm.",
    "Reinforcement learning teaches AI through trial and error—similar to how humans learn by practice.",
    "AI can manage energy systems, save electricity, and help bring more renewable energy (like solar and wind) into use.",
    "Scientists use AI to track forests, wildlife, and even deforestation by analyzing satellite images in real time.",
    "Generative AI can create realistic data and images, which helps train other AI systems while protecting privacy.",
    "AI assistants like Siri, Alexa, or Google Assistant are now able to hold conversations that feel more natural and human-like.",
    "Neural networks, which power much of AI, are inspired by the human brain, though they are still far simpler than real brains.",
    "AI is helping artists, writers, and musicians by suggesting new ideas, melodies, or even generating artwork.",
    "Explainable AI is a type of AI research that focuses on making sure we understand how AI makes its decisions.",
    "AI in farming can monitor crops, predict harvests, and even guide machines to improve food production.",
    "Federated learning is a way to train AI without moving personal data around, which helps keep information private.",
    "Quantum machine learning is a new area of research that might one day make AI even faster and more powerful than it is today."
];

const factDisplay = document.getElementById("fact-display");
const factButton = document.getElementById("fact-button");

factButton.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * facts.length);
    factDisplay.textContent = facts[randomIndex];
});
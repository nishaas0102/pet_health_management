import { useEffect, useRef, useState } from 'react';

const QUICK_PROMPTS = [
  'How much should I feed my pet?',
  'How often should a pet visit the vet?',
  'Which foods are toxic for pets?',
  'How do I help a stressed pet?',
];

const getAnswer = (question) => {
  const text = question.toLowerCase();

  if (text.includes('toxic') || text.includes('food') || text.includes('eat')) {
    return 'Avoid giving pets chocolate, grapes or raisins, onions, garlic, caffeine, alcohol, xylitol-sweetened products, and cooked bones. A pet can have a different reaction to different foods, so introduce new treats gradually and contact a vet promptly if you notice vomiting, weakness, breathing trouble, or a sudden change in behaviour.';
  }
  if (text.includes('feed') || text.includes('food') || text.includes('diet')) {
    return 'A good feeding amount depends on your pet’s species, age, size, activity level, and health. Use the portion guidance on their complete pet food and check it with a vet, especially for puppies, kittens, senior pets, overweight pets, or pets with medical conditions.';
  }
  if (text.includes('vet') || text.includes('checkup') || text.includes('vaccine')) {
    return 'Routine adult pets are commonly checked once a year, while young, senior, or medically vulnerable pets may need more frequent visits. Keep vaccinations, parasite prevention, dental care, and a vet’s advice specific to your animal in mind.';
  }
  if (text.includes('stress') || text.includes('anxiety') || text.includes('scared')) {
    return 'Give your pet a quiet, comfortable place, keep routines predictable, and avoid forcing interaction. Slow positive experiences and enrichment can help. Persistent anxiety, hiding, aggression, loss of appetite, or panic should be discussed with a veterinarian or qualified animal behaviour professional.';
  }
  if (text.includes('water') || text.includes('hydrate') || text.includes('drinking')) {
    return 'Fresh water should always be available unless a vet has given special instructions. A sudden increase or decrease in thirst can indicate an illness, so monitor the change and contact a vet if it continues or comes with vomiting, tiredness, or urination changes.';
  }
  if (text.includes('sick') || text.includes('emergency') || text.includes('vomit') || text.includes('pain')) {
    return 'Seek urgent veterinary help for severe vomiting or diarrhoea, bleeding, seizures, breathing difficulty, collapse, inability to urinate, suspected poisoning, or major injury. If you are unsure, call a veterinary clinic for immediate guidance.';
  }
  if (text.includes('walk') || text.includes('exercise')) {
    return 'Exercise needs vary by species and by the individual animal’s age, breed, health, and fitness. Start gradually, use weather-appropriate routines, and ask a vet before significantly changing the activity of a senior pet or a pet with joint or heart issues.';
  }

  return 'General pet care starts with fresh water, species-appropriate food, safe exercise, regular grooming, enrichment, and routine veterinary checks. Tell me your pet’s species, age, and specific concern so I can give more focused general guidance.';
};

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hi! I’m PetParadise AI. Ask me a general question about pet care, nutrition, behaviour, exercise, or animal wellbeing.',
    },
  ]);
  const [question, setQuestion] = useState('');
  const [thinking, setThinking] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  const sendQuestion = (value) => {
    const text = value.trim();
    if (!text || thinking) return;

    setMessages((current) => [...current, { role: 'user', text }]);
    setQuestion('');
    setThinking(true);

    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        { role: 'assistant', text: getAnswer(text) },
      ]);
      setThinking(false);
    }, 450);
  };

  return (
    <main className="page ai-page">
      <div className="page-header ai-header">
        <div>
          <span className="section-label">PETHEALTH AI</span>
          <h1>Pet Assistant ✨</h1>
        </div>
        <span className="ai-status"><span /> General guidance</span>
      </div>

      <section className="panel ai-chat">
        <div className="ai-messages" aria-live="polite">
          {messages.map((message, index) => (
            <div className={`ai-message ${message.role}`} key={`${message.role}-${index}`}>
              <div className="ai-avatar">{message.role === 'assistant' ? '✦' : '👤'}</div>
              <div className="ai-bubble">{message.text}</div>
            </div>
          ))}
          {thinking && (
            <div className="ai-message assistant">
              <div className="ai-avatar">✦</div>
              <div className="ai-bubble ai-thinking">Thinking<span>.</span><span>.</span><span>.</span></div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {messages.length === 1 && (
          <div className="ai-prompts">
            {QUICK_PROMPTS.map((prompt) => (
              <button type="button" key={prompt} onClick={() => sendQuestion(prompt)}>
                {prompt}
              </button>
            ))}
          </div>
        )}

        <form className="ai-compose" onSubmit={(event) => {
          event.preventDefault();
          sendQuestion(question);
        }}>
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask about pet care..."
            aria-label="Ask PetParadise AI"
          />
          <button type="submit" disabled={!question.trim() || thinking} aria-label="Send question">
            ➤
          </button>
        </form>
        <p className="ai-disclaimer">General information only. For symptoms or emergencies, contact a licensed veterinarian.</p>
      </section>
    </main>
  );
}

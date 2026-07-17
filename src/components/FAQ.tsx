export function FAQ() {
  const faqs = [
    {
      question: "What is the spinner for?",
      answer: "Name Whirl is a random picker tool used to make fair and unbiased selections. Whether you are choosing a winner for a giveaway, deciding on a student to answer a question, or picking what to eat for dinner, our spinning wheel adds excitement and true randomness to your decision-making process."
    },
    {
      question: "What are the wheels features?",
      answer: "Our neon wheel offers a highly customizable experience. You can add unlimited names to the entry list, shuffle or sort them with a single click, and view a history of previous results. The vibrant neon colors and celebratory confetti make every spin a thrilling event."
    },
    {
      question: "How to use the wheel spinner.",
      answer: "Simply type or paste your list of names into the entries box on the left side of the screen. Make sure each name is on a separate line. Once your list is ready, click the giant 'Spin!' button located under the wheel. The wheel will spin and randomly land on a name, displaying the winner in the center of the screen!"
    },
    {
      question: "Is the wheel truly random?",
      answer: "Yes! Name Whirl uses an advanced algorithmic random number generator to determine the exact speed, deceleration, and stopping point of the wheel. Every segment has an equal probability of being selected, ensuring a 100% fair result every single time."
    },
    {
      question: "Can I close ads?",
      answer: "We use ads to keep Name Whirl completely free for everyone. While you cannot permanently close or disable the banner ads on the page, we carefully place them to ensure they are unobtrusive and don't interfere with your spinning experience."
    },
    {
      question: "Activity in 2026",
      answer: "Name Whirl has continued to grow throughout 2026, serving millions of spins to classrooms, boardrooms, and online streams. We are constantly updating our features and algorithms to bring you the most vibrant and reliable random picking experience on the web."
    }
  ];

  return (
    <div className="max-w-5xl mx-auto w-full px-4 py-20 relative z-10">
      <div className="space-y-8">
        {faqs.map((faq, idx) => (
          <div key={idx} className="bg-[#110022]/80 backdrop-blur-sm rounded-xl p-6 md:p-8 border border-[#330066] shadow-[0_0_15px_rgba(252,227,0,0.05)]">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-start space-x-3">
              <span className="text-yellow-400 font-display text-3xl mt-1 tracking-widest">Q.</span>
              <span>{faq.question}</span>
            </h3>
            <p className="text-neutral-300 leading-relaxed text-lg pl-10">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

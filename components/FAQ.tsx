import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-900">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex justify-between items-center text-left group hover:bg-gray-900/30 transition-colors px-2"
      >
        <span className="text-lg md:text-xl font-bold text-white tracking-tight">{question}</span>
        {isOpen ? <Minus className="text-white w-5 h-5" /> : <Plus className="text-gray-500 group-hover:text-white w-5 h-5 transition-colors" />}
      </button>
      <div 
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-40 opacity-100 pb-8' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-gray-500 text-sm leading-relaxed max-w-2xl px-2">
          {answer}
        </p>
      </div>
    </div>
  );
};

export const FAQ = () => {
  const faqs = [
    {
      question: "What is the vetting process?",
      answer: "KAIROS is a curated brotherhood. We review every application for character, professional drive, and physical dedication. Acceptance is by invitation only."
    },
    {
      question: "Is membership confidential?",
      answer: "We value discretion because we value the quality of our network. Our member list is private to ensure a focused environment for high-profile individuals."
    },
    {
      question: "What does a voyage include?",
      answer: "Expeditions cover luxury accommodation, private transport, curated dining, and all scheduled training or cultural experiences. We design these to be the highlight of your year."
    },
    {
      question: "Can I bring a partner?",
      answer: "Our core expeditions are designed for individual growth within the brotherhood. However, we host specific 'Open Sanctum' events annually where partners are welcomed."
    },
     {
      question: "What is the age requirement?",
      answer: "We accept men from all generations who demonstrate maturity and purpose. The average age of our collective is 28-45, but mindset outweighs chronology."
    }
  ];

  return (
    <div className="w-full max-w-3xl mx-auto pt-32 pb-10">
      <div className="mb-8 flex items-center gap-4">
         <div className="h-px bg-white w-8"></div>
         <h2 className="text-xs font-bold uppercase tracking-widest text-white">Inquiries</h2>
      </div>
      <div className="border-t border-gray-900">
        {faqs.map((faq, index) => (
          <FAQItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </div>
  );
};
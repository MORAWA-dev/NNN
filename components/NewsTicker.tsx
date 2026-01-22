
import React from 'react';

const NEWS_MOCK = [
  "NNN EXCLUSIVE: UNDERWATER BASKET WEAVING SECTOR FACES UNPRECEDENTED VOLATILITY",
  "BREAKING: VINTAGE TOASTER ENTHUSIASTS DECLARE NO-FLY ZONE OVER MAINE FORUMS",
  "MARKET ALERT: MECHANICAL KEYBOARD 'THOCK' LEVELS REACH HISTORIC HIGHS",
  "DEVELOPING: CLOUD IDENTIFICATION COMMUNITY SPLITS OVER STRATUS CLASSIFICATION",
  "URGENT: FOUNTAIN PEN NIB SCANDAL - MULTIPLE LEAKS REPORTED IN SUBREDDITS",
];

const NewsTicker: React.FC = () => {
  return (
    <div className="bg-white text-black py-1 overflow-hidden whitespace-nowrap border-b-4 border-red-600 flex sticky top-0 z-50 shadow-2xl">
      <div className="bg-red-600 text-white px-6 font-cnn font-bold flex items-center shrink-0 z-10 skew-x-[-15deg] ml-[-10px] pr-8 shadow-lg">
        <span className="skew-x-[15deg]">BREAKING NEWS</span>
      </div>
      <div className="flex animate-ticker items-center bg-white w-full">
        {Array(3).fill(NEWS_MOCK).flat().map((item, i) => (
          <span key={i} className="mx-12 font-cnn text-lg tracking-tight font-bold flex items-center">
            {item}
            <span className="mx-6 text-red-600">●</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default NewsTicker;

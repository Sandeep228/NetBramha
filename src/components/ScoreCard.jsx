import { useState } from "react";
import PieCharts from "./PieCharts";

export default function ScoreCard() {
  const [score, setScore] = useState(767);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const getRange = (score) => {
    if (score >= 800) return "Excellent";
    if (score >= 650) return "Good";
    if (score >= 500) return "Average";
    return "Low";
  };

  const [range, setRange] = useState(getRange(score));

  const handleRefresh = () => {
    if (isRefreshing) return;
    setIsRefreshing(true);

    const newScore = Math.floor(Math.random() * (900 - 400 + 1)) + 400; 
    const stepTime = 30; 
    const steps = 30;
    const increment = (newScore - score) / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      setScore((prev) => {
        const updatedScore = Math.round(prev + increment);
        setRange(getRange(updatedScore)); 
        return updatedScore;
      });

      if (currentStep >= steps) {
        clearInterval(interval);
        setScore(newScore);
        setRange(getRange(newScore));
        setIsRefreshing(false);
      }
    }, stepTime);
  };

  return (
    <section className="shadow-[0_0_48px_rgba(31,90,133,0.2)] bg-white rounded-lg">
      <div className="text-center pt-8">
        <h1 className="text-2xl font-bold text-primary-black mb-[-20px]">Hello, Rahul L.</h1>
        <div className="flex justify-center relative">
          <PieCharts score={score} range={range} />
          <div className="absolute w-16 h-16 overflow-hidden bottom-1 z-1 hidden sm:block">
            <div className="absolute w-16 h-16 bg-custom-grey rounded-full top-1/2" />
          </div>
        </div>

        <div className="text-primary-black font-bold text-[40px] text-center mb-1 transition-all duration-300">
          {score}
        </div>
        <p className="text-primary-black text-center text-sm sm:text-lg mb-2">
          is your <span className="text-[#00A6CA]">NB</span> Score as of 19th Apr '22
        </p>
        <p className="text-center text-sm sm:text-base font-medium text-gray-600 mb-4">
          Range: <span className="text-[#00A6CA]">{range}</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center bg-white justify-between py-4 px-6 sm:h-20 shadow-[0_0_48px_rgba(31,90,133,0.2)] rounded-b-lg">
          <a href="#" className="text-custom-blue-2 text-base font-medium underline">
            Score Analysis
          </a>
          <button
            onClick={handleRefresh}
            className={`bg-[#FDDC02] w-[238px] h-12 flex items-center justify-center text-black rounded-[40px] text-base font-medium mt-4 sm:mt-0 transition-transform duration-300 ${
              isRefreshing ? "animate-spin" : ""
            }`}
          >
            {isRefreshing ? "Refreshing..." : "Refresh Now"}
          </button>
        </div>
      </div>
    </section>
  );
}

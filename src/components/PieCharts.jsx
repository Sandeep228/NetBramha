import { Cell, Pie, PieChart } from 'recharts';
import React,{useState,useEffect} from 'react';
const RADIAN = Math.PI / 180;

const chartData = [
  { name: 'A', value: 90, color: '#E15825' },
  { name: 'B', value: 22.5, color: '#F18200' },
  { name: 'C', value: 22.5, color: '#FCD800' },
  { name: 'D', value: 22.5, color: '#A9D161' },
  { name: 'E', value: 22.5, color: '#009900' },
];

const Needle = ({ value, data, cx, cy, iR, oR, color }) => {
  const total = data.reduce((sum, entry) => sum + entry.value, 0);
const maxScore = 900; 
const ang = 180 * (1 - value / maxScore);
  const length = (iR + 2 * oR) / 4;
  const sin = Math.sin(-RADIAN * ang);
  const cos = Math.cos(-RADIAN * ang);
  const r = 6;
  const x0 = cx;
  const y0 = cy;
  const xba = x0 + r * sin;
  const yba = y0 - r * cos;
  const xbb = x0 - r * sin;
  const ybb = y0 + r * cos;
  const xp = x0 + length * cos;
  const yp = y0 + length * sin;

  return (
    <>
      <circle cx={x0} cy={y0} r={r} fill={color} stroke="none" />
      <path
        d={`M${xba} ${yba} L${xbb} ${ybb} L${xp} ${yp} L${xba} ${yba}`}
        stroke="none"
        fill={color}
      />
    </>
  );
};

export default function PieCharts({ score = 108 }) {
  const cx = 190;
  const cy = 150;
  const iR = 105;
  const oR = 120;

  const [animatedScore, setAnimatedScore] = useState(score);

  useEffect(() => {
    let start = animatedScore;
    const steps = 30;
    const stepTime = 20;
    const increment = (score - start) / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      setAnimatedScore((prev) => prev + increment);
      if (currentStep >= steps) {
        clearInterval(interval);
        setAnimatedScore(score); 
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, [score]);

  return (
    <PieChart width={400} height={165}>
      <Pie
        dataKey="value"
        startAngle={180}
        endAngle={0}
        data={chartData}
        cx={cx}
        cy={cy}
        innerRadius={iR}
        outerRadius={oR}
        fill="#8884d8"
        stroke="none"
        paddingAngle={1}
      >
        {chartData.map((entry) => (
          <Cell key={`cell-${entry.name}`} fill={entry.color} />
        ))}
      </Pie>
      <Needle value={animatedScore} data={chartData} cx={cx} cy={cy} iR={iR} oR={oR} color="#262626" />
    </PieChart>
  );
}
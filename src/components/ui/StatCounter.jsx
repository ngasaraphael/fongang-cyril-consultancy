import { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';

function useCountUp(end, duration = 2000) {
  const [count, setCount] = useState(0);
  const frameRef = useRef(null);

  useEffect(() => {
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) frameRef.current = requestAnimationFrame(step);
    };
    frameRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameRef.current);
  }, [end, duration]);

  return count;
}

export default function StatCounter({ value, suffix, label }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const count = inView ? value : 0;
  const displayed = useCountUp(count);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl lg:text-5xl font-bold text-white mb-1">
        {String(displayed).padStart(2, '0')}
        <span className="text-[#c9a84c]">{suffix}</span>
      </div>
      <div className="text-sm text-gray-300 font-medium">{label}</div>
    </div>
  );
}

import React, { useEffect, useState } from "react";

export default function BMIForm() {
  const [kg, setKg] = useState("");
  const [cm, setCm] = useState("");
  const [arrowPct, setArrowPct] = useState(0);

  function percentFromBMI(bmi) {
    const segs = [
      { min: 12,   max: 18.5, start: 0,  end: 20 },
      { min: 18.5, max: 25.0, start: 20, end: 40 },
      { min: 25.0, max: 30.0, start: 40, end: 60 },
      { min: 30.0, max: 35.0, start: 60, end: 80 },
      { min: 35.0, max: 45.0, start: 80, end: 100 }
    ];
    for (const s of segs) {
      if (bmi <= s.max) {
        const r = (bmi - s.min) / (s.max - s.min);
        const pct = s.start + Math.max(0, Math.min(1, r)) * (s.end - s.start);
        return Math.max(0, Math.min(99, pct));
      }
    }
    return 99;
  }

  useEffect(() => {
    const m = parseFloat(cm || 0) / 100;
    const bmi = m > 0 ? (parseFloat(kg || 0) / (m * m)) : 0;
    setArrowPct(percentFromBMI(bmi));
  }, [kg, cm]);

  return (
    <form className="mt-4 row g-3" onSubmit={(e)=>e.preventDefault()}>
      <div className="col-6">
        <input className="form-control" type="number" step="any" placeholder="Your Weight (kg)"
               value={kg} onChange={(e)=>setKg(e.target.value)} />
      </div>
      <div className="col-6">
        <input className="form-control" type="number" step="any" placeholder="Your Height (cm)"
               value={cm} onChange={(e)=>setCm(e.target.value)} />
      </div>
      <div className="col-12">
        <p className="text-muted small">BMI oku: <strong>{Math.round(arrowPct)}</strong>% şeritte konum.</p>
      </div>
      <div className="col-12">
        <div className="bmi-scale">
          <div className="bmi-arrow" style={{ left: `${arrowPct}%` }} />
        </div>
      </div>
    </form>
  );
}

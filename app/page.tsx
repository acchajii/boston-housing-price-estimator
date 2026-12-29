
"use client";

import { useState } from "react";
import {
  Home, TrendingUp, Activity, BarChart3,
  Calculator, ArrowRight, Building2
} from "lucide-react";

export default function HomePage() {
  const [rooms, setRooms] = useState(6);
  const [crime, setCrime] = useState(0.1);
  const [age, setAge] = useState(60);
  const [status, setStatus] = useState("Ready");

  const [prediction, setPrediction] = useState<number | null>(null);

  async function predict() {
    setStatus("Prediction demo");
    // Backend integration will be added in the next stage.
    const estimate = 25 + rooms * 2.1 - crime * 0.4 - age * 0.03;
    setPrediction(Math.max(5, estimate));
  }

  return (
    <main className="min-h-screen bg-[#f5f7fb] text-slate-900">
      <nav className="flex justify-between items-center px-6 md:px-12 py-5 bg-white border-b">
        <div className="flex gap-2 items-center font-bold text-xl">
          <Building2 className="text-blue-600" />
          HomeValue<span className="text-blue-600">AI</span>
        </div>
        <span className="text-sm text-slate-500">Machine Learning Project</span>
      </nav>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-10">
          <span className="text-blue-600 font-semibold text-sm">
            INTELLIGENT PROPERTY ANALYTICS
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mt-3">
            Boston Housing <span className="text-blue-600">Estimator.</span>
          </h1>
          <p className="text-slate-500 mt-4 max-w-2xl">
            Explore machine learning-based historical housing value
            estimates using regression algorithms.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mb-8">
          {[
            { title: "Prediction Model", value: "Regression", icon: TrendingUp },
            { title: "Algorithms", value: "Linear + Ridge", icon: Activity },
            { title: "Analytics", value: "Model Metrics", icon: BarChart3 }
          ].map((item) => (
            <div key={item.title} className="bg-white p-6 rounded-2xl border">
              <item.icon className="text-blue-600 mb-4" size={25} />
              <p className="text-sm text-slate-500">{item.title}</p>
              <h3 className="font-bold text-xl mt-1">{item.value}</h3>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-7">
          <div className="bg-white rounded-2xl border p-7">
            <h2 className="text-xl font-bold flex gap-2 items-center">
              <Calculator className="text-blue-600" />
              Property details
            </h2>
            <p className="text-sm text-slate-500 mt-2 mb-7">
              Adjust the property characteristics.
            </p>

            <label className="font-medium text-sm">Average rooms</label>
            <input type="range" min="3" max="9" step="0.1"
              value={rooms} onChange={e => setRooms(+e.target.value)}
              className="w-full my-3 accent-blue-600" />
            <p className="text-blue-600 font-bold">{rooms}</p>

            <label className="font-medium text-sm block mt-6">Crime rate</label>
            <input type="number" value={crime} step="0.01"
              onChange={e => setCrime(+e.target.value)}
              className="w-full p-3 border rounded-xl mt-2" />

            <label className="font-medium text-sm block mt-6">Property age (%)</label>
            <input type="number" value={age} min="0" max="100"
              onChange={e => setAge(+e.target.value)}
              className="w-full p-3 border rounded-xl mt-2" />

            <button onClick={predict}
              className="w-full bg-blue-600 text-white rounded-xl p-4 mt-8 font-semibold flex justify-center gap-2">
              Estimate Property Value <ArrowRight size={19} />
            </button>
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <span className="text-blue-300 text-sm font-semibold">
                ESTIMATION RESULT
              </span>
              <Home size={35} className="mt-8 text-blue-300" />
              <h2 className="text-2xl font-bold mt-5">Predicted value</h2>
              <p className="text-slate-400 text-sm mt-2">{status}</p>
              <div className="text-5xl font-bold mt-8">
                {prediction === null ? "--" : `$${prediction.toFixed(2)}k`}
              </div>
              <p className="text-slate-400 text-sm mt-3">
                {prediction === null
                  ? "Enter property details to see an estimate."
                  : "Illustrative frontend estimate only — not an ML model prediction."}
              </p>
            </div>
            <div className="border-t border-slate-700 pt-5 mt-10 text-sm text-slate-400">
              Historical educational dataset · Not for real estate decisions
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

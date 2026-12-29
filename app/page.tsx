"use client";

import { useState } from "react";
import {
  Home, TrendingUp, Activity, BarChart3,
  Calculator, ArrowRight, Building2
} from "lucide-react";
import model from "./model.json";

export default function HomePage() {
  const [rooms, setRooms] = useState(6);
  const [crime, setCrime] = useState(0.1);
  const [age, setAge] = useState(60);
  const [status, setStatus] = useState("Ready");
  const [prediction, setPrediction] = useState<number | null>(null);

  function predict() {
    const { intercept, coef } = model.ridge;
    const value = intercept + coef.RM * rooms + coef.CRIM * crime + coef.AGE * age;
    setPrediction(Math.max(0, value));
    setStatus("Ridge model prediction");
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

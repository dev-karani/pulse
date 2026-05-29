import { useState, useRef } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #0a0a0a; font-family: 'DM Sans', sans-serif; color: #f0ede6; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px 0; }
  .phone { width: 393px; min-height: 852px; background: #111; border-radius: 48px; overflow: hidden; position: relative; border: 1px solid #1f1f1f; box-shadow: 0 60px 140px rgba(0,0,0,0.9); display: flex; flex-direction: column; }
  .grain { position: absolute; inset: 0; opacity: 0.035; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); pointer-events: none; z-index: 100; border-radius: 48px; }
  .status-bar { display: flex; justify-content: space-between; align-items: center; padding: 16px 28px 8px; font-size: 12px; color: #555; font-weight: 500; flex-shrink: 0; }
  .screen { flex: 1; overflow-y: auto; padding: 8px 20px 104px; scrollbar-width: none; }
  .screen::-webkit-scrollbar { display: none; }
  .greeting-row { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; }
  .greeting-day { font-family: 'DM Serif Display', serif; font-size: 26px; color: #f0ede6; line-height: 1.15; margin-bottom: 3px; }
  .greeting-sub { font-size: 12px; color: #444; letter-spacing: 0.02em; }
  .avatar { width: 38px; height: 38px; border-radius: 50%; background: #0f1f1a; border: 1px solid #1D9E75; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; color: #1D9E75; flex-shrink: 0; cursor: pointer; }
  .empty-card { background: #161616; border: 1px solid #222; border-radius: 24px; padding: 28px 24px; margin-bottom: 24px; position: relative; overflow: hidden; animation: fadeUp 0.4s ease both; }
  .empty-card::before { content: ''; position: absolute; top: -60px; right: -60px; width: 180px; height: 180px; background: radial-gradient(circle, rgba(29,158,117,0.07) 0%, transparent 70%); pointer-events: none; }
  .empty-icon { font-size: 28px; margin-bottom: 14px; }
  .empty-title { font-family: 'DM Serif Display', serif; font-size: 20px; color: #f0ede6; margin-bottom: 8px; }
  .empty-sub { font-size: 13px; color: #444; line-height: 1.65; margin-bottom: 22px; }
  .btn-primary { width: 100%; padding: 15px; background: #1D9E75; color: #fff; border: none; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 600; cursor: pointer; transition: background 0.2s, transform 0.1s; }
  .btn-primary:hover { background: #22b886; }
  .btn-primary:active { transform: scale(0.98); }
  .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
  .section-tag { font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; color: #444; }
  .section-link { font-size: 11px; color: #1D9E75; cursor: pointer; }
  .day-strip { display: flex; gap: 6px; margin-bottom: 14px; overflow-x: auto; scrollbar-width: none; }
  .day-strip::-webkit-scrollbar { display: none; }
  .day-chip { flex-shrink: 0; display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 8px 10px; border-radius: 12px; background: #161616; border: 1px solid #1f1f1f; cursor: pointer; min-width: 48px; }
  .day-chip.active { background: #0f1f1a; border-color: #1D9E75; }
  .day-chip-name { font-size: 10px; color: #444; font-weight: 500; }
  .day-chip.active .day-chip-name { color: #1D9E75; }
  .day-chip-grade { font-family: 'DM Serif Display', serif; font-size: 15px; color: #333; line-height: 1; }
  .day-chip.active .day-chip-grade { color: #1D9E75; }
  .archive-card { background: #161616; border: 1px solid #1f1f1f; border-radius: 20px; padding: 18px; cursor: pointer; margin-bottom: 10px; animation: fadeUp 0.4s ease both; }
  .archive-card-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 14px; }
  .archive-day-name { font-size: 14px; font-weight: 600; color: #f0ede6; margin-bottom: 3px; }
  .archive-day-reco { font-size: 11px; color: #444; }
  .archive-grade { font-family: 'DM Serif Display', serif; font-size: 34px; line-height: 1; color: #1D9E75; }
  .archive-journal { font-size: 11px; color: #333; font-style: italic; margin-top: 10px; padding-top: 10px; border-top: 1px solid #1a1a1a; line-height: 1.5; }
  .metrics-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .metric { background: #0e0e0e; border-radius: 12px; padding: 10px 12px; border: 1px solid #1a1a1a; }
  .metric-label { font-size: 9px; text-transform: uppercase; letter-spacing: 0.08em; color: #3a3a3a; margin-bottom: 4px; }
  .metric-val { font-size: 16px; font-weight: 600; color: #f0ede6; line-height: 1; }
  .metric-sub { font-size: 9px; color: #2f2f2f; margin-top: 3px; }
  .cal-toggle { text-align: center; padding: 8px 0 4px; font-size: 11px; color: #2f2f2f; cursor: pointer; }
  .cal-toggle:hover { color: #1D9E75; }
  .carousel-wrap { margin-bottom: 16px; animation: fadeUp 0.35s ease both; }
  .carousel-track { display: flex; gap: 12px; overflow-x: auto; scrollbar-width: none; scroll-snap-type: x mandatory; padding-bottom: 2px; }
  .carousel-track::-webkit-scrollbar { display: none; }
  .carousel-slide { flex-shrink: 0; width: 100%; scroll-snap-align: start; background: #161616; border: 1px solid #1f1f1f; border-radius: 22px; padding: 20px; position: relative; overflow: hidden; }
  .slide-sleep::before { content:''; position:absolute; top:-40px; right:-40px; width:140px; height:140px; border-radius:50%; background: radial-gradient(circle, rgba(29,158,117,0.1) 0%, transparent 70%); pointer-events:none; }
  .slide-energy::before { content:''; position:absolute; top:-40px; right:-40px; width:140px; height:140px; border-radius:50%; background: radial-gradient(circle, rgba(186,117,23,0.1) 0%, transparent 70%); pointer-events:none; }
  .slide-diet::before { content:''; position:absolute; top:-40px; right:-40px; width:140px; height:140px; border-radius:50%; background: radial-gradient(circle, rgba(58,131,189,0.1) 0%, transparent 70%); pointer-events:none; }
  .slide-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; }
  .slide-label { font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; color: #444; }
  .slide-icon { font-size: 24px; }
  .slide-val { font-family: 'DM Serif Display', serif; font-size: 42px; line-height: 1; color: #f0ede6; margin-bottom: 4px; }
  .slide-val span { font-size: 18px; color: #555; font-family: 'DM Sans', sans-serif; font-weight: 300; }
  .slide-sub { font-size: 12px; color: #444; margin-bottom: 14px; }
  .slide-bar-track { height: 4px; background: #1a1a1a; border-radius: 9999px; overflow: hidden; }
  .slide-bar-fill { height: 100%; border-radius: 9999px; transition: width 0.6s cubic-bezier(0.4,0,0.2,1); }
  .fill-teal { background: #1D9E75; }
  .fill-amber { background: #BA7517; }
  .fill-blue { background: #3A83BD; }
  .slide-trend { font-size: 10px; color: #333; margin-top: 6px; }
  .carousel-dots { display: flex; justify-content: center; gap: 5px; margin-top: 10px; }
  .carousel-dot { height: 3px; border-radius: 9999px; background: #2a2a2a; transition: all 0.25s; }
  .carousel-dot.active { background: #1D9E75; width: 16px; }
  .carousel-dot:not(.active) { width: 6px; }
  .reco-card { background: #161616; border: 1px solid #1f1f1f; border-radius: 22px; overflow: hidden; margin-bottom: 16px; animation: fadeUp 0.45s ease both; }
  .reco-illo { height: 130px; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; }
  .reco-illo-rest { background: linear-gradient(135deg, #0d1f1b 0%, #0a1a14 100%); }
  .reco-illo-push { background: linear-gradient(135deg, #161f1a 0%, #0f1a14 100%); }
  .reco-illo-moderate { background: linear-gradient(135deg, #1a1610 0%, #140f08 100%); }
  .reco-illo-text { font-family: 'DM Serif Display', serif; font-size: 72px; line-height: 1; opacity: 0.06; position: absolute; letter-spacing: -4px; user-select: none; }
  .reco-art { font-size: 52px; position: relative; z-index: 1; }
  .reco-body { padding: 18px 20px; }
  .reco-badge { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 9999px; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 10px; }
  .badge-push { background: #0f2a1f; color: #1D9E75; border: 1px solid #1D9E75; }
  .badge-rest { background: #1a1420; color: #7F77DD; border: 1px solid #3C3489; }
  .badge-moderate { background: #241a08; color: #BA7517; border: 1px solid #854F0B; }
  .reco-headline { font-family: 'DM Serif Display', serif; font-size: 22px; color: #f0ede6; margin-bottom: 8px; line-height: 1.2; }
  .reco-text { font-size: 13px; color: #555; line-height: 1.65; margin-bottom: 12px; }
  .reco-attribution { font-size: 10px; color: #2f2f2f; display: flex; align-items: center; gap: 5px; }
  .feedback-card { background: #161616; border: 1px solid #1f1f1f; border-radius: 20px; padding: 18px; margin-bottom: 16px; animation: fadeUp 0.5s ease both; }
  .feedback-label { font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; color: #444; margin-bottom: 10px; }
  .feedback-input { width: 100%; background: #0e0e0e; border: 1px solid #1f1f1f; border-radius: 12px; padding: 14px; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #f0ede6; resize: none; outline: none; transition: border-color 0.2s; line-height: 1.5; min-height: 80px; }
  .feedback-input::placeholder { color: #2a2a2a; }
  .feedback-input:focus { border-color: #1D9E75; }
  .feedback-hint { font-size: 10px; color: #2a2a2a; margin-top: 6px; }
  .pill-row { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; margin-bottom: 14px; }
  .pill-row::-webkit-scrollbar { display: none; }
  .pill { flex-shrink: 0; padding: 6px 14px; border-radius: 9999px; border: 1px solid #1f1f1f; background: #161616; font-size: 12px; color: #555; cursor: pointer; transition: all 0.15s; }
  .pill.active { background: #0f1f1a; border-color: #1D9E75; color: #1D9E75; }
  .workout-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px; }
  .workout-card { background: #161616; border: 1px solid #1f1f1f; border-radius: 16px; padding: 14px; cursor: pointer; transition: border-color 0.2s; }
  .workout-card:hover { border-color: #2a2a2a; }
  .workout-cat { font-size: 9px; text-transform: uppercase; letter-spacing: 0.08em; color: #444; margin-bottom: 5px; }
  .workout-name { font-size: 14px; font-weight: 600; color: #f0ede6; margin-bottom: 3px; }
  .workout-meta { font-size: 11px; color: #444; }
  .add-row { display: flex; align-items: center; gap: 10px; background: #161616; border: 1px solid #1f1f1f; border-radius: 14px; padding: 14px 16px; cursor: pointer; margin-bottom: 20px; }
  .add-row-label { flex: 1; font-size: 13px; color: #333; }
  .cal-toggle-row { display: flex; gap: 6px; margin-bottom: 16px; }
  .cal-mode { flex: 1; padding: 9px; border-radius: 12px; font-size: 12px; font-weight: 500; text-align: center; cursor: pointer; transition: all 0.2s; border: 1px solid #1f1f1f; background: #161616; color: #444; }
  .cal-mode.active { background: #0f1f1a; border-color: #1D9E75; color: #1D9E75; }
  .history-card { background: #161616; border: 1px solid #1f1f1f; border-radius: 20px; padding: 18px; margin-bottom: 10px; animation: fadeUp 0.35s ease both; cursor: pointer; }
  .history-card-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; }
  .history-name { font-size: 14px; font-weight: 600; color: #f0ede6; margin-bottom: 3px; }
  .history-reco { font-size: 11px; color: #444; }
  .history-grade { font-family: 'DM Serif Display', serif; font-size: 34px; line-height: 1; }
  .history-illo { height: 48px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 24px; margin-bottom: 12px; }
  .history-journal { font-size: 11px; color: #2f2f2f; font-style: italic; padding-top: 10px; border-top: 1px solid #1a1a1a; line-height: 1.5; }
  .account-header { display: flex; align-items: center; gap: 14px; margin-bottom: 24px; }
  .account-avatar { width: 52px; height: 52px; border-radius: 50%; background: #0f1f1a; border: 1px solid #1D9E75; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 600; color: #1D9E75; }
  .account-name { font-family: 'DM Serif Display', serif; font-size: 22px; color: #f0ede6; margin-bottom: 3px; }
  .account-streak { font-size: 12px; color: #444; }
  .summary-card { background: #161616; border: 1px solid #1f1f1f; border-radius: 20px; padding: 20px; margin-bottom: 20px; }
  .summary-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 16px; }
  .graph-bars { display: flex; align-items: flex-end; gap: 3px; height: 56px; }
  .graph-bar { flex: 1; border-radius: 3px 3px 0 0; background: #1D9E75; opacity: 0.5; transition: opacity 0.2s; }
  .graph-bar:hover { opacity: 1; }
  .graph-label { font-size: 9px; color: #2f2f2f; margin-top: 6px; }
  .settings-list { display: flex; flex-direction: column; }
  .settings-row { display: flex; justify-content: space-between; align-items: center; padding: 14px 0; border-bottom: 1px solid #1a1a1a; cursor: pointer; }
  .settings-row:last-child { border-bottom: none; }
  .settings-row-left { display: flex; align-items: center; gap: 10px; }
  .settings-icon { width: 32px; height: 32px; border-radius: 9px; background: #1a1a1a; display: flex; align-items: center; justify-content: center; font-size: 16px; }
  .settings-label { font-size: 14px; color: #f0ede6; }
  .settings-chevron { font-size: 18px; color: #2a2a2a; }
  .upgrade-row .settings-label { color: #BA7517; }
  .upgrade-row .settings-icon { background: #1f1708; }
  .tab-bar { position: absolute; bottom: 0; left: 0; right: 0; height: 88px; background: rgba(14,14,14,0.96); backdrop-filter: blur(24px); border-top: 1px solid #1a1a1a; display: flex; align-items: flex-start; padding-top: 12px; z-index: 50; }
  .tab { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; cursor: pointer; padding: 4px 0; }
  .tab-label { font-size: 9px; font-weight: 500; letter-spacing: 0.03em; color: #333; }
  .tab.active .tab-label { color: #1D9E75; }
  .tab-dot { width: 4px; height: 4px; border-radius: 50%; background: #1D9E75; }
  .sheet-backdrop { position: absolute; inset: 0; background: rgba(0,0,0,0.75); z-index: 60; display: flex; align-items: flex-end; animation: fadeIn 0.2s ease; }
  .sheet { width: 100%; background: #161616; border-radius: 28px 28px 0 0; border: 1px solid #222; border-bottom: none; padding: 12px 20px 44px; animation: sheetUp 0.32s cubic-bezier(0.32,0.72,0,1); max-height: 82%; overflow-y: auto; }
  .sheet::-webkit-scrollbar { display: none; }
  .sheet-handle { width: 36px; height: 4px; background: #252525; border-radius: 9999px; margin: 0 auto 20px; }
  .sheet-title { font-family: 'DM Serif Display', serif; font-size: 22px; color: #f0ede6; margin-bottom: 4px; }
  .sheet-step { font-size: 11px; color: #444; margin-bottom: 18px; }
  .divider { height: 1px; background: #1f1f1f; margin: 16px 0; }
  .sheet-tag { font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; color: #444; margin-bottom: 10px; }
  .meal-chips { display: flex; flex-wrap: wrap; gap: 6px; }
  .meal-chip { padding: 7px 14px; border-radius: 9999px; border: 1px solid #1f1f1f; background: #111; font-size: 12px; color: #444; cursor: pointer; transition: all 0.15s; }
  .meal-chip.sel { background: #0f1f1a; border-color: #1D9E75; color: #1D9E75; }
  .input-methods { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .input-method { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 14px 8px; border-radius: 14px; background: #111; border: 1px solid #1a1a1a; cursor: pointer; }
  .input-method:hover { border-color: #333; }
  .input-method-icon { font-size: 22px; }
  .input-method-label { font-size: 11px; color: #444; }
  .log-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .log-input { background: #111; border: 1px solid #1a1a1a; border-radius: 12px; padding: 12px 14px; transition: border-color 0.15s; }
  .log-input:focus-within { border-color: #1D9E75; }
  .log-input-label { font-size: 9px; text-transform: uppercase; letter-spacing: 0.08em; color: #3a3a3a; margin-bottom: 6px; }
  .log-input input { width: 100%; background: none; border: none; outline: none; font-family: 'DM Sans', sans-serif; font-size: 20px; font-weight: 600; color: #f0ede6; }
  .explore-search { display: flex; align-items: center; gap: 10px; background: #161616; border: 1px solid #1f1f1f; border-radius: 14px; padding: 12px 16px; margin-bottom: 20px; }
  .explore-search input { flex: 1; background: none; border: none; outline: none; font-family: 'DM Sans', sans-serif; font-size: 14px; color: #f0ede6; }
  .explore-search input::placeholder { color: #333; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes sheetUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
`;

const DAYS = [
  { name:"Mon", grade:"A+", active:true },
  { name:"Sun", grade:"B",  active:false },
  { name:"Sat", grade:"A",  active:false },
  { name:"Fri", grade:"C+", active:false },
  { name:"Thu", grade:"B+", active:false },
];

const MEALS = ["Oats + eggs","Chicken rice","Protein shake","Salad bowl","Avocado toast"];

const WORKOUTS = {
  Upper: [{ name:"Push A", meta:"45 min · Intense" },{ name:"Pull B", meta:"40 min · Moderate" },{ name:"Shoulders", meta:"35 min · Moderate" },{ name:"Arms", meta:"30 min · Light" }],
  Cardio: [{ name:"HIIT Sprint", meta:"20 min · Intense" },{ name:"Zone 2 Run", meta:"45 min · Moderate" },{ name:"Row Session", meta:"30 min · Moderate" },{ name:"Jump Rope", meta:"15 min · Intense" }],
  Legs: [{ name:"Squat Day", meta:"50 min · Intense" },{ name:"Hamstring", meta:"40 min · Moderate" },{ name:"Glutes", meta:"35 min · Moderate" },{ name:"Calves", meta:"20 min · Light" }],
  "Full body": [{ name:"Circuit A", meta:"45 min · Intense" },{ name:"Functional", meta:"40 min · Moderate" }],
};

const HISTORY = [
  { name:"Monday, May 16", reco:"Rest day recommended", grade:"A+", gc:"#1D9E75", illo:"🏖️", ibg:"#0d1f1b", metrics:[{l:"Sleep",v:"7.5h"},{l:"Kcal",v:"2100"},{l:"HRV",v:"58ms"}], journal:'"Felt great, legs sore but energy was high all day."' },
  { name:"Sunday, May 15", reco:"Moderate recommended", grade:"B", gc:"#BA7517", illo:"🌲", ibg:"#161f14", metrics:[{l:"Sleep",v:"6.2h"},{l:"Kcal",v:"1980"},{l:"HRV",v:"49ms"}], journal:'"Training felt harder than expected."' },
  { name:"Saturday, May 14", reco:"Push day recommended", grade:"A", gc:"#1D9E75", illo:"⛰️", ibg:"#161f1a", metrics:[{l:"Sleep",v:"8.1h"},{l:"Kcal",v:"2450"},{l:"HRV",v:"65ms"}], journal:'"Best session in weeks. New squat PR."' },
  { name:"Friday, May 13", reco:"Rest day recommended", grade:"C+", gc:"#BA7517", illo:"🌙", ibg:"#101018", metrics:[{l:"Sleep",v:"5.1h"},{l:"Kcal",v:"1720"},{l:"HRV",v:"38ms"}], journal:"" },
];

const SLIDES = [
  { id:"sleep", label:"Sleep", icon:"🌙", sc:"slide-sleep", val:"8", unit:"hrs", sub:"Above your 7-day average", fill:80, fc:"fill-teal", trend:"↑ 0.5h vs yesterday" },
  { id:"energy", label:"Energy output", icon:"⚡", sc:"slide-energy", val:"2,300", unit:"kcal out", sub:"Calories burned today", fill:72, fc:"fill-amber", trend:"On target for push day" },
  { id:"diet", label:"Diet", icon:"🥗", sc:"slide-diet", val:"2,100", unit:"kcal in", sub:"3 meals logged", fill:65, fc:"fill-blue", trend:"350 kcal deficit" },
];

const RECO = {
  push: { badge:"Push day", bc:"badge-push", ic:"reco-illo-push", art:"⛰️", bg:"PUSH", headline:"Go hard today, Kofi.", text:"Your HRV is up 18% and you hit 8 hours of sleep. Your body is primed for intensity — this is a good day to push." },
  rest: { badge:"Rest day", bc:"badge-rest", ic:"reco-illo-rest", art:"🏖️", bg:"REST", headline:"Take it easy today.", text:"Your HRV dropped 22% overnight and sleep was fragmented. Recovery is the work right now — don't fight it." },
  moderate: { badge:"Moderate", bc:"badge-moderate", ic:"reco-illo-moderate", art:"🌲", bg:"MOVE", headline:"Keep it steady today.", text:"Your metrics are in the middle range. A light to moderate session is optimal — good output, no extra stress." },
};

const Icon = ({ id, active }) => {
  const c = active ? "#1D9E75" : "#333";
  const p = { fill:"none", stroke:c, strokeWidth:"1.8", strokeLinecap:"round", strokeLinejoin:"round" };
  const icons = {
    home: <svg width="22" height="22" viewBox="0 0 24 24" {...p}><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>,
    explore: <svg width="22" height="22" viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="10"/><polygon points="16.24,7.76 14.12,14.12 7.76,16.24 9.88,9.88" fill={c} stroke="none"/></svg>,
    calendar: <svg width="22" height="22" viewBox="0 0 24 24" {...p}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    account: <svg width="22" height="22" viewBox="0 0 24 24" {...p}><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  };
  return <div style={{ width:22,height:22,display:"flex",alignItems:"center",justifyContent:"center" }}>{icons[id]}</div>;
};

export default function PulseApp() {
  const [tab, setTab] = useState("home");
  const [hasReport, setHasReport] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [selMeals, setSelMeals] = useState(["Oats + eggs"]);
  const [sleep, setSleep] = useState("8");
  const [energy, setEnergy] = useState("7");
  const [slide, setSlide] = useState(0);
  const [reco, setReco] = useState("push");
  const [feedback, setFeedback] = useState("");
  const [wCat, setWCat] = useState("Upper");
  const [calMode, setCalMode] = useState("cards");
  const trackRef = useRef();

  const toggleMeal = m => setSelMeals(p => p.includes(m) ? p.filter(x=>x!==m) : [...p,m]);
  const done = () => { setSheet(false); setHasReport(true); };
  const onScroll = () => { if (!trackRef.current) return; setSlide(Math.round(trackRef.current.scrollLeft / trackRef.current.offsetWidth)); };
  const r = RECO[reco];

  return (
    <>
      <style>{css}</style>
      <div className="phone">
        <div className="grain" />
        <div className="status-bar">
          <span>9:41</span>
          <span style={{ fontSize:11, color:"#555" }}>WiFi ▪ 89%</span>
        </div>

        {/* HOME */}
        {tab === "home" && (
          <div className="screen">
            <div className="greeting-row">
              <div>
                <div className="greeting-day">Good morning,<br />Kofi.</div>
                <div className="greeting-sub">Tuesday · May 17</div>
              </div>
              <div className="avatar" onClick={() => setTab("account")}>KO</div>
            </div>

            {!hasReport ? (<>
              <div className="empty-card">
                <div className="empty-icon">🌅</div>
                <div className="empty-title">No readiness score yet.</div>
                <div className="empty-sub">Log today's sleep, meals and energy to get your AI readiness score and recommendation.</div>
                <div style={{ display:"flex", gap:6, marginBottom:14 }}>
                  {["push","moderate","rest"].map(r => (
                    <div key={r} onClick={() => setReco(r)} style={{ flex:1, padding:"7px 0", borderRadius:9999, textAlign:"center", fontSize:11, cursor:"pointer", fontWeight:500, background:reco===r?"#0f1f1a":"#111", border:`1px solid ${reco===r?"#1D9E75":"#222"}`, color:reco===r?"#1D9E75":"#444" }}>{r}</div>
                  ))}
                </div>
                <div style={{ fontSize:10, color:"#333", marginBottom:14 }}>↑ Preview different readiness states</div>
                <button className="btn-primary" onClick={() => setSheet(true)}>+ Create today's report</button>
              </div>

              <div className="section-header">
                <span className="section-tag">Previous days</span>
                <span className="section-link" onClick={() => setTab("calendar")}>View all →</span>
              </div>
              <div className="day-strip">
                {DAYS.map(d => (
                  <div key={d.name} className={`day-chip${d.active?" active":""}`}>
                    <span className="day-chip-name">{d.name}</span>
                    <span className="day-chip-grade">{d.grade}</span>
                  </div>
                ))}
              </div>
              <div className="archive-card">
                <div className="archive-card-top">
                  <div><div className="archive-day-name">Monday</div><div className="archive-day-reco">Rest day · recommended</div></div>
                  <div className="archive-grade">A+</div>
                </div>
                <div className="metrics-row">
                  {[{label:"Sleep",val:"7.5h"},{label:"Kcal in",val:"2300"},{label:"HRV",val:"62ms"}].map(m => (
                    <div key={m.label} className="metric"><div className="metric-label">{m.label}</div><div className="metric-val">{m.val}</div></div>
                  ))}
                </div>
                <div className="archive-journal">"Felt great, legs sore but energy was high."</div>
              </div>
              <div className="cal-toggle" onClick={() => setTab("calendar")}>Switch to calendar view ↕</div>
            </>) : (<>

              {/* CAROUSEL */}
              <div className="carousel-wrap">
                <div className="section-header" style={{ marginBottom:10 }}><span className="section-tag">Today's summary</span></div>
                <div className="carousel-track" ref={trackRef} onScroll={onScroll}>
                  {SLIDES.map(s => (
                    <div key={s.id} className={`carousel-slide ${s.sc}`}>
                      <div className="slide-top"><span className="slide-label">{s.label}</span><span className="slide-icon">{s.icon}</span></div>
                      <div className="slide-val">{s.val} <span>{s.unit}</span></div>
                      <div className="slide-sub">{s.sub}</div>
                      <div className="slide-bar-track"><div className={`slide-bar-fill ${s.fc}`} style={{ width:`${s.fill}%` }} /></div>
                      <div className="slide-trend">{s.trend}</div>
                    </div>
                  ))}
                </div>
                <div className="carousel-dots">{SLIDES.map((_,i) => <div key={i} className={`carousel-dot${slide===i?" active":""}`} />)}</div>
              </div>

              {/* RECO */}
              <div className="reco-card">
                <div className={`reco-illo ${r.ic}`}>
                  <div className="reco-illo-text">{r.bg}</div>
                  <div className="reco-art">{r.art}</div>
                </div>
                <div className="reco-body">
                  <div className={`reco-badge ${r.bc}`}>✦ {r.badge}</div>
                  <div className="reco-headline">{r.headline}</div>
                  <div className="reco-text">{r.text}</div>
                  <div className="reco-attribution">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2f2f2f" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    Based on sleep quality, HRV + 7-day trend
                  </div>
                </div>
              </div>

              {/* FEEDBACK */}
              <div className="feedback-card">
                <div className="feedback-label">How did yesterday feel?</div>
                <textarea className="feedback-input" placeholder="Tell the AI how your workout felt — it learns your patterns over time..." value={feedback} onChange={e => setFeedback(e.target.value)} />
                <div className="feedback-hint">✦ AI personalises future recommendations from this</div>
              </div>

              <div className="section-header">
                <span className="section-tag">Previous days</span>
                <span className="section-link" onClick={() => setTab("calendar")}>View all →</span>
              </div>
              <div className="day-strip">
                {DAYS.map(d => (
                  <div key={d.name} className={`day-chip${d.active?" active":""}`}>
                    <span className="day-chip-name">{d.name}</span>
                    <span className="day-chip-grade">{d.grade}</span>
                  </div>
                ))}
              </div>
              <div className="archive-card">
                <div className="archive-card-top">
                  <div><div className="archive-day-name">Monday</div><div className="archive-day-reco">Rest day · recommended</div></div>
                  <div className="archive-grade">A+</div>
                </div>
                <div className="metrics-row">
                  {[{label:"Sleep",val:"7.5h"},{label:"Kcal in",val:"2300"},{label:"HRV",val:"62ms"}].map(m => (
                    <div key={m.label} className="metric"><div className="metric-label">{m.label}</div><div className="metric-val">{m.val}</div></div>
                  ))}
                </div>
                <div className="archive-journal">"Felt great, legs sore but energy was high."</div>
              </div>
            </>)}
          </div>
        )}

        {/* EXPLORE */}
        {tab === "explore" && (
          <div className="screen" style={{ paddingTop:8 }}>
            <div className="greeting-row" style={{ marginBottom:16 }}>
              <div className="greeting-day" style={{ fontSize:22 }}>Explore</div>
            </div>
            <div className="explore-search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input placeholder="Search workouts or meals..." />
            </div>
            <div className="section-header"><span className="section-tag">Workouts</span></div>
            <div className="pill-row">{Object.keys(WORKOUTS).map(c => <div key={c} className={`pill${wCat===c?" active":""}`} onClick={() => setWCat(c)}>{c}</div>)}</div>
            <div className="workout-grid">
              {WORKOUTS[wCat].map(w => (
                <div key={w.name} className="workout-card"><div className="workout-cat">{wCat}</div><div className="workout-name">{w.name}</div><div className="workout-meta">{w.meta}</div></div>
              ))}
            </div>
            <div className="add-row">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1D9E75" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              <span className="add-row-label">Add workout or speak...</span>
              <span style={{ fontSize:18 }}>🎙️</span>
            </div>
            <div className="section-header"><span className="section-tag">Meal plans</span></div>
            <div className="pill-row">{["High protein","Balanced","Low carb","Vegan"].map(c => <div key={c} className={`pill${c==="High protein"?" active":""}`}>{c}</div>)}</div>
            <div className="workout-grid">
              {[{cat:"Breakfast",name:"Oats + eggs",meta:"480 kcal"},{cat:"Lunch",name:"Chicken rice",meta:"620 kcal"},{cat:"Snack",name:"Protein shake",meta:"220 kcal"},{cat:"Dinner",name:"Salad + salmon",meta:"510 kcal"}].map(m => (
                <div key={m.name} className="workout-card"><div className="workout-cat">{m.cat}</div><div className="workout-name">{m.name}</div><div className="workout-meta">{m.meta}</div></div>
              ))}
            </div>
            <div className="add-row">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1D9E75" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              <span className="add-row-label">Add meal or speak...</span>
              <span style={{ fontSize:18 }}>🎙️</span>
            </div>
          </div>
        )}

        {/* CALENDAR */}
        {tab === "calendar" && (
          <div className="screen" style={{ paddingTop:8 }}>
            <div className="greeting-row" style={{ marginBottom:16 }}>
              <div className="greeting-day" style={{ fontSize:22 }}>History</div>
            </div>
            <div className="cal-toggle-row">
              <div className={`cal-mode${calMode==="cards"?" active":""}`} onClick={() => setCalMode("cards")}>Cards</div>
              <div className={`cal-mode${calMode==="calendar"?" active":""}`} onClick={() => setCalMode("calendar")}>Calendar</div>
            </div>
            {calMode === "cards" ? (<>
              <div className="section-tag" style={{ marginBottom:12 }}>Last 7 days</div>
              {HISTORY.map((h,i) => (
                <div key={i} className="history-card" style={{ animationDelay:`${i*0.06}s` }}>
                  <div className="history-card-top">
                    <div><div className="history-name">{h.name}</div><div className="history-reco">{h.reco}</div></div>
                    <div className="history-grade" style={{ color:h.gc }}>{h.grade}</div>
                  </div>
                  <div className="history-illo" style={{ background:h.ibg }}><span style={{ fontSize:28 }}>{h.illo}</span></div>
                  <div className="metrics-row">{h.metrics.map(m => <div key={m.l} className="metric"><div className="metric-label">{m.l}</div><div className="metric-val" style={{ fontSize:14 }}>{m.v}</div></div>)}</div>
                  {h.journal && <div className="history-journal">{h.journal}</div>}
                </div>
              ))}
            </>) : (
              <div style={{ background:"#161616", border:"1px solid #1f1f1f", borderRadius:20, padding:16 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
                  <span style={{ fontFamily:"'DM Serif Display',serif", fontSize:18, color:"#f0ede6" }}>May 2026</span>
                  <div style={{ display:"flex", gap:8 }}><span style={{ fontSize:18, cursor:"pointer", color:"#444" }}>‹</span><span style={{ fontSize:18, cursor:"pointer", color:"#444" }}>›</span></div>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:4, marginBottom:8 }}>
                  {["S","M","T","W","T","F","S"].map((d,i) => <div key={i} style={{ textAlign:"center", fontSize:10, color:"#333", padding:"4px 0" }}>{d}</div>)}
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:4 }}>
                  {Array.from({length:31},(_,i) => {
                    const day = i+1;
                    const grades = {14:"A",15:"B",16:"A+",17:"✦"};
                    const isToday = day===17;
                    const grade = grades[day];
                    return (
                      <div key={i} style={{ textAlign:"center", padding:"6px 0", borderRadius:10, fontSize:11, background:isToday?"#0f1f1a":grade?"#111":"transparent", border:`1px solid ${isToday?"#1D9E75":grade?"#1a1a1a":"transparent"}`, color:isToday?"#1D9E75":grade?"#f0ede6":"#333", cursor:grade?"pointer":"default" }}>
                        <div>{day}</div>
                        {grade && <div style={{ fontSize:8, color:isToday?"#1D9E75":"#555", marginTop:1 }}>{grade}</div>}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ACCOUNT */}
        {tab === "account" && (
          <div className="screen" style={{ paddingTop:8 }}>
            <div className="account-header">
              <div className="account-avatar">KO</div>
              <div><div className="account-name">Kofi Owusu</div><div className="account-streak">Active · 14 day streak 🔥</div></div>
            </div>
            <div className="summary-card">
              <div className="section-tag" style={{ marginBottom:12 }}>30-day summary</div>
              <div className="summary-metrics">
                {[{label:"Avg grade",val:"A−",color:"#1D9E75"},{label:"Push days",val:"12",color:"#f0ede6"},{label:"Rest days",val:"8",color:"#f0ede6"}].map(m => (
                  <div key={m.label} className="metric"><div className="metric-label">{m.label}</div><div className="metric-val" style={{ color:m.color, fontSize:18 }}>{m.val}</div></div>
                ))}
              </div>
              <div className="graph-bars">
                {[60,80,55,90,70,85,40,75,88,65,92,78,55,70,85,45,80,72,90,68,75,88,60,82,70,95,65,80,72,88].map((v,i) => (
                  <div key={i} className="graph-bar" style={{ height:`${v}%` }} />
                ))}
              </div>
              <div className="graph-label">HRV trend · last 30 days</div>
            </div>
            <div className="section-tag" style={{ marginBottom:8 }}>Settings</div>
            <div className="settings-list">
              {[{icon:"👤",label:"Personal profile"},{icon:"⌚",label:"Connected wearables"},{icon:"🔔",label:"Notifications"},{icon:"🔒",label:"Privacy & data"}].map(s => (
                <div key={s.label} className="settings-row">
                  <div className="settings-row-left"><div className="settings-icon">{s.icon}</div><span className="settings-label">{s.label}</span></div>
                  <span className="settings-chevron">›</span>
                </div>
              ))}
              <div className="settings-row upgrade-row">
                <div className="settings-row-left"><div className="settings-icon">⭐</div><span className="settings-label">Upgrade to Pro</span></div>
                <span className="settings-chevron">›</span>
              </div>
            </div>
          </div>
        )}

        {/* SHEET */}
        {sheet && (
          <div className="sheet-backdrop" onClick={() => setSheet(false)}>
            <div className="sheet" onClick={e => e.stopPropagation()}>
              <div className="sheet-handle" />
              <div className="sheet-title">Log today's data</div>
              <div className="sheet-step">Step 1 of 3 — Diet & meals</div>
              <div className="divider" />
              <div className="sheet-tag">Quick select from saved meals</div>
              <div className="meal-chips">
                {MEALS.map(m => <div key={m} className={`meal-chip${selMeals.includes(m)?" sel":""}`} onClick={() => toggleMeal(m)}>{m}</div>)}
                <div className="meal-chip">+ Add</div>
              </div>
              <div className="divider" />
              <div className="sheet-tag">Or describe it</div>
              <div className="input-methods">
                {[{icon:"🎙️",label:"Audio"},{icon:"📷",label:"Photo"},{icon:"💬",label:"Chat"}].map(m => (
                  <div key={m.label} className="input-method"><span className="input-method-icon">{m.icon}</span><span className="input-method-label">{m.label}</span></div>
                ))}
              </div>
              <div className="divider" />
              <div className="sheet-tag">Also log</div>
              <div className="log-row">
                <div className="log-input"><div className="log-input-label">Sleep (hrs)</div><input value={sleep} onChange={e => setSleep(e.target.value)} /></div>
                <div className="log-input"><div className="log-input-label">Energy (1–10)</div><input value={energy} onChange={e => setEnergy(e.target.value)} /></div>
              </div>
              <div style={{ marginTop:20 }}>
                <button className="btn-primary" onClick={done}>Done — get my score ✦</button>
              </div>
            </div>
          </div>
        )}

        {/* TAB BAR */}
        <div className="tab-bar">
          {[{id:"home",label:"Home"},{id:"explore",label:"Explore"},{id:"calendar",label:"Calendar"},{id:"account",label:"Account"}].map(t => (
            <div key={t.id} className={`tab${tab===t.id?" active":""}`} onClick={() => setTab(t.id)}>
              <Icon id={t.id} active={tab===t.id} />
              <span className="tab-label">{t.label}</span>
              {tab===t.id && <div className="tab-dot" />}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

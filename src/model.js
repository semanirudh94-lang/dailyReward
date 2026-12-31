// IMPORTANT: Only the three approved activity categories can credit fictional points.
export const DAILY_BONUS = 50;
export const RULES_VERSION = 2;
export const INITIAL = { points:0, og:0, completed:{}, history:[], day:'', rulesVersion:RULES_VERSION,
 tasks:[
  {
    "id": "welcome",
    "name": "Daily login",
    "detail": "Once per calendar day",
    "points": 100,
    "type": "login"
  },
  {
    "id": "quiz",
    "name": "Solar system quiz",
    "detail": "One correct answer",
    "points": 20,
    "type": "quiz"
  },
  {
    "id": "quiz2",
    "name": "Computer basics quiz",
    "detail": "One correct answer",
    "points": 20,
    "type": "quiz"
  },
  {
    "id": "quiz3",
    "name": "Geometry quiz",
    "detail": "One correct answer",
    "points": 20,
    "type": "quiz"
  },
  {
    "id": "quiz4",
    "name": "Geography quiz",
    "detail": "One correct answer",
    "points": 20,
    "type": "quiz"
  },
  {
    "id": "quiz5",
    "name": "Science quiz",
    "detail": "One correct answer",
    "points": 20,
    "type": "quiz"
  },
  {
    "id": "quiz6",
    "name": "Maths quiz",
    "detail": "One correct answer",
    "points": 20,
    "type": "quiz"
  },
  {
    "id": "quiz7",
    "name": "General knowledge quiz",
    "detail": "One correct answer",
    "points": 20,
    "type": "quiz"
  },
  {
    "id": "quiz8",
    "name": "Computing quiz",
    "detail": "One correct answer",
    "points": 20,
    "type": "quiz"
  },
  {
    "id": "quiz9",
    "name": "Environment quiz",
    "detail": "One correct answer",
    "points": 20,
    "type": "quiz"
  },
  {
    "id": "quiz10",
    "name": "Language quiz",
    "detail": "One correct answer",
    "points": 20,
    "type": "quiz"
  },
  {
    "id": "campaign",
    "name": "Sample ad 1 · StudyFlow planner",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign2",
    "name": "Sample ad 2 · FreshDesk stationery",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign3",
    "name": "Sample ad 3 · TrailNote notebooks",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign4",
    "name": "Sample ad 4 · DeskGarden",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign5",
    "name": "Sample ad 5 · ColorGrid",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign6",
    "name": "Sample ad 6 · ClearSpace",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign7",
    "name": "Sample ad 7 · BookCorner",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign8",
    "name": "Sample ad 8 · SketchNest",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign9",
    "name": "Sample ad 9 · StudyFlow planner",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign10",
    "name": "Sample ad 10 · FreshDesk stationery",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign11",
    "name": "Sample ad 11 · TrailNote notebooks",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign12",
    "name": "Sample ad 12 · DeskGarden",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign13",
    "name": "Sample ad 13 · ColorGrid",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign14",
    "name": "Sample ad 14 · ClearSpace",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign15",
    "name": "Sample ad 15 · BookCorner",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign16",
    "name": "Sample ad 16 · SketchNest",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign17",
    "name": "Sample ad 17 · StudyFlow planner",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign18",
    "name": "Sample ad 18 · FreshDesk stationery",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign19",
    "name": "Sample ad 19 · TrailNote notebooks",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign20",
    "name": "Sample ad 20 · DeskGarden",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign21",
    "name": "Sample ad 21 · ColorGrid",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign22",
    "name": "Sample ad 22 · ClearSpace",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign23",
    "name": "Sample ad 23 · BookCorner",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign24",
    "name": "Sample ad 24 · SketchNest",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign25",
    "name": "Sample ad 25 · StudyFlow planner",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign26",
    "name": "Sample ad 26 · FreshDesk stationery",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign27",
    "name": "Sample ad 27 · TrailNote notebooks",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign28",
    "name": "Sample ad 28 · DeskGarden",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign29",
    "name": "Sample ad 29 · ColorGrid",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign30",
    "name": "Sample ad 30 · ClearSpace",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign31",
    "name": "Sample ad 31 · BookCorner",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  },
  {
    "id": "campaign32",
    "name": "Sample ad 32 · SketchNest",
    "detail": "Fictional sample ad",
    "points": 20,
    "type": "ad"
  }
]
};
export const POINTS_PER_OG = 10;
export const CONVERSION_MINIMUM = 50000;
export const DEMO_ADS = {
  "campaign": {
    "tag": "Organize your day",
    "copy": "A fictional planning tool for assignments, reminders and study sessions.",
    "symbol": "▦",
    "theme": "mint"
  },
  "campaign2": {
    "tag": "Make room for ideas",
    "copy": "A fictional collection of stationery for your desk.",
    "symbol": "✎",
    "theme": "gold"
  },
  "campaign3": {
    "tag": "Keep your next idea",
    "copy": "A fictional notebook for notes and creative projects.",
    "symbol": "▤",
    "theme": "blue"
  },
  "campaign4": {
    "tag": "A little green at your desk",
    "copy": "Sample creative about a small indoor plant display.",
    "symbol": "✿",
    "theme": "mint"
  },
  "campaign5": {
    "tag": "Add color to your notes",
    "copy": "Sample creative about a set of colored pencils.",
    "symbol": "▧",
    "theme": "gold"
  },
  "campaign6": {
    "tag": "Make your workspace tidy",
    "copy": "Sample creative about desk storage.",
    "symbol": "▣",
    "theme": "blue"
  },
  "campaign7": {
    "tag": "Make time to read",
    "copy": "Sample creative about a reading journal.",
    "symbol": "▥",
    "theme": "mint"
  },
  "campaign8": {
    "tag": "Start with a sketch",
    "copy": "Sample creative about drawing paper.",
    "symbol": "✐",
    "theme": "gold"
  },
  "campaign9": {
    "tag": "Organize your day",
    "copy": "A fictional planning tool for assignments, reminders and study sessions.",
    "symbol": "▦",
    "theme": "mint"
  },
  "campaign10": {
    "tag": "Make room for ideas",
    "copy": "A fictional collection of stationery for your desk.",
    "symbol": "✎",
    "theme": "gold"
  },
  "campaign11": {
    "tag": "Keep your next idea",
    "copy": "A fictional notebook for notes and creative projects.",
    "symbol": "▤",
    "theme": "blue"
  },
  "campaign12": {
    "tag": "A little green at your desk",
    "copy": "Sample creative about a small indoor plant display.",
    "symbol": "✿",
    "theme": "mint"
  },
  "campaign13": {
    "tag": "Add color to your notes",
    "copy": "Sample creative about a set of colored pencils.",
    "symbol": "▧",
    "theme": "gold"
  },
  "campaign14": {
    "tag": "Make your workspace tidy",
    "copy": "Sample creative about desk storage.",
    "symbol": "▣",
    "theme": "blue"
  },
  "campaign15": {
    "tag": "Make time to read",
    "copy": "Sample creative about a reading journal.",
    "symbol": "▥",
    "theme": "mint"
  },
  "campaign16": {
    "tag": "Start with a sketch",
    "copy": "Sample creative about drawing paper.",
    "symbol": "✐",
    "theme": "gold"
  },
  "campaign17": {
    "tag": "Organize your day",
    "copy": "A fictional planning tool for assignments, reminders and study sessions.",
    "symbol": "▦",
    "theme": "mint"
  },
  "campaign18": {
    "tag": "Make room for ideas",
    "copy": "A fictional collection of stationery for your desk.",
    "symbol": "✎",
    "theme": "gold"
  },
  "campaign19": {
    "tag": "Keep your next idea",
    "copy": "A fictional notebook for notes and creative projects.",
    "symbol": "▤",
    "theme": "blue"
  },
  "campaign20": {
    "tag": "A little green at your desk",
    "copy": "Sample creative about a small indoor plant display.",
    "symbol": "✿",
    "theme": "mint"
  },
  "campaign21": {
    "tag": "Add color to your notes",
    "copy": "Sample creative about a set of colored pencils.",
    "symbol": "▧",
    "theme": "gold"
  },
  "campaign22": {
    "tag": "Make your workspace tidy",
    "copy": "Sample creative about desk storage.",
    "symbol": "▣",
    "theme": "blue"
  },
  "campaign23": {
    "tag": "Make time to read",
    "copy": "Sample creative about a reading journal.",
    "symbol": "▥",
    "theme": "mint"
  },
  "campaign24": {
    "tag": "Start with a sketch",
    "copy": "Sample creative about drawing paper.",
    "symbol": "✐",
    "theme": "gold"
  },
  "campaign25": {
    "tag": "Organize your day",
    "copy": "A fictional planning tool for assignments, reminders and study sessions.",
    "symbol": "▦",
    "theme": "mint"
  },
  "campaign26": {
    "tag": "Make room for ideas",
    "copy": "A fictional collection of stationery for your desk.",
    "symbol": "✎",
    "theme": "gold"
  },
  "campaign27": {
    "tag": "Keep your next idea",
    "copy": "A fictional notebook for notes and creative projects.",
    "symbol": "▤",
    "theme": "blue"
  },
  "campaign28": {
    "tag": "A little green at your desk",
    "copy": "Sample creative about a small indoor plant display.",
    "symbol": "✿",
    "theme": "mint"
  },
  "campaign29": {
    "tag": "Add color to your notes",
    "copy": "Sample creative about a set of colored pencils.",
    "symbol": "▧",
    "theme": "gold"
  },
  "campaign30": {
    "tag": "Make your workspace tidy",
    "copy": "Sample creative about desk storage.",
    "symbol": "▣",
    "theme": "blue"
  },
  "campaign31": {
    "tag": "Make time to read",
    "copy": "Sample creative about a reading journal.",
    "symbol": "▥",
    "theme": "mint"
  },
  "campaign32": {
    "tag": "Start with a sketch",
    "copy": "Sample creative about drawing paper.",
    "symbol": "✐",
    "theme": "gold"
  }
};
export const QUIZZES = {
  "quiz": {
    "question": "Which planet is known as the Red Planet?",
    "answers": [
      "Venus",
      "Mars",
      "Jupiter"
    ],
    "correct": "Mars"
  },
  "quiz2": {
    "question": "Which component stores temporary working data?",
    "answers": [
      "RAM",
      "Monitor",
      "Keyboard"
    ],
    "correct": "RAM"
  },
  "quiz3": {
    "question": "How many sides does a hexagon have?",
    "answers": [
      "Five",
      "Six",
      "Eight"
    ],
    "correct": "Six"
  },
  "quiz4": {
    "question": "Which is the largest ocean?",
    "answers": [
      "Atlantic",
      "Indian",
      "Pacific"
    ],
    "correct": "Pacific"
  },
  "quiz5": {
    "question": "Which gas do plants take in during photosynthesis?",
    "answers": [
      "Oxygen",
      "Carbon dioxide",
      "Helium"
    ],
    "correct": "Carbon dioxide"
  },
  "quiz6": {
    "question": "What is 12 × 8?",
    "answers": [
      "84",
      "96",
      "108"
    ],
    "correct": "96"
  },
  "quiz7": {
    "question": "How many minutes are in two hours?",
    "answers": [
      "90",
      "120",
      "150"
    ],
    "correct": "120"
  },
  "quiz8": {
    "question": "What does HTML describe?",
    "answers": [
      "Web page structure",
      "Battery power",
      "Network speed"
    ],
    "correct": "Web page structure"
  },
  "quiz9": {
    "question": "Which of these is a renewable energy source?",
    "answers": [
      "Coal",
      "Solar",
      "Petrol"
    ],
    "correct": "Solar"
  },
  "quiz10": {
    "question": "Which word is a noun?",
    "answers": [
      "Quickly",
      "Very",
      "Book"
    ],
    "correct": "Book"
  }
};
// Local-only sample campaign editing. No external ad URLs or live campaign data.
function cleanSampleText(value,max) {
  return typeof value==='string' ? value.trim().slice(0,max) : '';
}
export function getDemoAd(state,id) {
  const base=DEMO_ADS[id];
  if(!base)return undefined;
  const edit=state.sampleOverrides?.[id];
  return {...base,tag:cleanSampleText(edit?.tag,80)||base.tag,copy:cleanSampleText(edit?.copy,240)||base.copy};
}
export function updateSampleCampaign(state,id,edit) {
  if(!INITIAL.tasks.some(t=>t.id===id&&t.type==='ad'))return state;
  const name=cleanSampleText(edit?.name,80),tag=cleanSampleText(edit?.tag,80),copy=cleanSampleText(edit?.copy,240);
  if(!name||!tag||!copy)return state;
  return {...state,tasks:state.tasks.map(t=>t.id===id?{...t,name}:t),sampleOverrides:{...state.sampleOverrides,[id]:{tag,copy}}};
}
export function restoreSampleCampaign(state,id) {
  const task=INITIAL.tasks.find(t=>t.id===id&&t.type==='ad');
  if(!task)return state;
  const overrides={...state.sampleOverrides};delete overrides[id];
  return {...state,tasks:state.tasks.map(t=>t.id===id?{...t,name:task.name}:t),sampleOverrides:overrides};
}
export function updateDemoCategory(state,type,points) {
  if(!['login','ad','quiz'].includes(type)||!Number.isSafeInteger(points)||points<0||points>1000)return state;
  return {...state,tasks:state.tasks.map(t=>t.type===type?{...t,points}:t)};
}
export function restoreDemoSettings(state) {
  return {...state,tasks:structuredClone(INITIAL.tasks),sampleOverrides:{}};
}
export function dayKey(date = new Date()) { return date.toLocaleDateString("en-CA"); }
export function completeTask(state,id,date=dayKey()) {
  const allowed=INITIAL.tasks.find(t=>t.id===id);
  const task=state.tasks.find(t=>t.id===id);
  if (!allowed || !task || task.type!==allowed.type || state.completed[id]===date || !Number.isSafeInteger(task.points) || task.points<0 || task.points>1000) return state;
  const completed={...state.completed,[id]:date};
  const history=[{name:task.name,amount:"+"+task.points+" pts",date},...state.history];
  let points=state.points+task.points;
  if(completed.bonus!==date && INITIAL.tasks.every(item=>completed[item.id]===date)){
    completed.bonus=date;
    points+=DAILY_BONUS;
    history.unshift({name:"Daily completion bonus",amount:"+"+DAILY_BONUS+" pts",date});
  }
  return {...state,points,completed,history};
}
export function convertPoints(state,amount,date=dayKey()) {
  if (!Number.isSafeInteger(amount)||amount<CONVERSION_MINIMUM||amount>state.points||amount%POINTS_PER_OG!==0) return state;
  const og=amount/POINTS_PER_OG;
  return {...state,points:state.points-amount,og:state.og+og,history:[{name:"Demo point conversion",amount:"+"+og+" OG",date},...state.history]};
}
export function loadState(storage) {
  try {
    const data=JSON.parse(storage.getItem("og-demo-v1"));
    if(!data || !Number.isSafeInteger(data.points) || data.points<0 || !Number.isSafeInteger(data.og) || data.og<0 || !Array.isArray(data.tasks) || !Array.isArray(data.history) || !data.completed || typeof data.completed!=="object") return structuredClone(INITIAL);
    const tasks=INITIAL.tasks.map(t=>{
      const old=data.tasks.find(x=>x?.id===t.id);
      return {...t,name:t.type==='ad'&&typeof old?.name==='string'&&old.name!=='Sample campaign'&&old.name.trim()?old.name.slice(0,80):t.name,points:data.rulesVersion===RULES_VERSION&&Number.isSafeInteger(old?.points)&&old.points>=0&&old.points<=1000?old.points:t.points};
    });
    const sampleOverrides={};
    for(const task of INITIAL.tasks.filter(t=>t.type==='ad')){
      const entry=data.sampleOverrides?.[task.id];
      const tag=cleanSampleText(entry?.tag,80),copy=cleanSampleText(entry?.copy,240);
      if(tag&&copy)sampleOverrides[task.id]={tag,copy};
    }
    return {...data,rulesVersion:RULES_VERSION,tasks,sampleOverrides};
  }catch{return structuredClone(INITIAL);}
}

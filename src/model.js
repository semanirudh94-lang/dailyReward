// IMPORTANT: Only the three approved activity categories can credit fictional points.
export const INITIAL = {
 points: 0, og: 0, completed: {}, history: [], day: "",
 tasks: [
  {id:"welcome",name:"Daily login",detail:"Once per calendar day",points:100,type:"login"},
  {id:"quiz",name:"Solar system quiz",detail:"One correct answer",points:30,type:"quiz"},
  {id:"quiz2",name:"Computer basics quiz",detail:"One correct answer",points:30,type:"quiz"},
  {id:"quiz3",name:"General knowledge quiz",detail:"One correct answer",points:30,type:"quiz"},
  {id:"campaign",name:"StudyFlow planner",detail:"Fictional sample ad",points:20,type:"ad"},
  {id:"campaign2",name:"FreshDesk stationery",detail:"Fictional sample ad",points:20,type:"ad"},
  {id:"campaign3",name:"TrailNote notebooks",detail:"Fictional sample ad",points:20,type:"ad"},
 ]
};
export const POINTS_PER_OG = 10;
export const CONVERSION_MINIMUM = 50000;
export const DEMO_ADS = {
 campaign:{tag:"Organize your day",copy:"A fictional planning tool for assignments, reminders and study sessions.",symbol:"▦",theme:"mint"},
 campaign2:{tag:"Make room for ideas",copy:"A fictional stationery collection for writing, drawing and organizing your desk.",symbol:"✎",theme:"gold"},
 campaign3:{tag:"Keep your next idea",copy:"A fictional notebook collection designed for notes, lists and creative projects.",symbol:"▤",theme:"blue"},
};
export const QUIZZES = {
 quiz:{question:"Which planet is known as the Red Planet?",answers:["Venus","Mars","Jupiter"],correct:"Mars"},
 quiz2:{question:"Which component stores temporary working data?",answers:["RAM","Monitor","Keyboard"],correct:"RAM"},
 quiz3:{question:"How many sides does a hexagon have?",answers:["Five","Six","Eight"],correct:"Six"},
};
export function dayKey(date = new Date()) { return date.toLocaleDateString("en-CA"); }
export function completeTask(state,id,date=dayKey()) {
  const allowed=INITIAL.tasks.find(t=>t.id===id);
  const task=state.tasks.find(t=>t.id===id);
  if (!allowed || !task || task.type!==allowed.type || state.completed[id]===date || !Number.isSafeInteger(task.points) || task.points<0 || task.points>1000) return state;
  return {...state,points:state.points+task.points,completed:{...state.completed,[id]:date},history:[{name:task.name,amount:"+"+task.points+" pts",date},...state.history]};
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
      return {...t,name:t.type==='ad'&&typeof old?.name==='string'&&old.name!=='Sample campaign'&&old.name.trim()?old.name.slice(0,80):t.name,points:Number.isSafeInteger(old?.points)&&old.points>=0&&old.points<=1000?old.points:t.points};
    });
    return {...data,tasks};
  }catch{return structuredClone(INITIAL);}
}

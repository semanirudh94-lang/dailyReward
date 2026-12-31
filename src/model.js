// IMPORTANT: Demo point rules are intentionally non-cash and non-transferable.
export const INITIAL = { points: 0, og: 0, completed: {}, history: [], day: "", tasks: [{id:"welcome",name:"Daily check-in",detail:"Mark your daily visit",points:100,type:"checkin"},{id:"quiz",name:"Daily quiz",detail:"Answer a short general knowledge question",points:30,type:"quiz"},{id:"campaign",name:"Sample campaign",detail:"Read a fictional sponsor introduction",points:20,type:"campaign"}]};
export const POINTS_PER_OG = 10;
export const CONVERSION_MINIMUM = 50000;
export function dayKey(date = new Date()) { return date.toLocaleDateString("en-CA"); }
export function completeTask(state,id,date=dayKey()) {
  const task=state.tasks.find(t=>t.id===id);
  if (!task || state.completed[id]===date) return state;
  return {...state,points:state.points+task.points,completed:{...state.completed,[id]:date},history:[{name:task.name,amount:"+"+task.points+" pts",date},...state.history]};
}
export function convertPoints(state,amount,date=dayKey()) {
  if (!Number.isSafeInteger(amount)||amount<CONVERSION_MINIMUM||amount>state.points||amount%POINTS_PER_OG!==0) return state;
  const og=amount/POINTS_PER_OG;
  return {...state,points:state.points-amount,og:state.og+og,history:[{name:"Demo point conversion",amount:"+"+og+" OG",date},...state.history]};
}
export function loadState(storage) {
  try {const data=JSON.parse(storage.getItem("og-demo-v1")); return data && Number.isSafeInteger(data.points) && Array.isArray(data.tasks) && Array.isArray(data.history) ? data : structuredClone(INITIAL);} catch {return structuredClone(INITIAL);}
}

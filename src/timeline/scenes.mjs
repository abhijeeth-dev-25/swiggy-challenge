export const scenes = [
  {id:'food-home',flow:'Food',title:'Find dinner nearby',line:'Explore restaurants delivering in Kondapur, Hyderabad.',duration:5300,gesture:{x:48,y:74,label:'Open restaurant'}},
  {id:'food-menu',flow:'Food',title:'Pick a dish',line:'Open the menu and add a chicken biryani to the cart.',duration:5700,gesture:{x:82,y:76,label:'Add biryani'}},
  {id:'food-added',flow:'Food',title:'Review the selection',line:'The persistent cart confirms one item was added.',duration:4300,gesture:{x:74,y:87,label:'View cart'}},
  {id:'food-cart',flow:'Food',title:'Review the order',line:'Check the delivery address, fees and total.',duration:5600,gesture:{x:73,y:86,label:'Continue to checkout'}},
  {id:'food-checkout',flow:'Food',title:'Preview checkout',line:'A simulated checkout ends the delivery journey. No payment is made.',duration:4400},
  {id:'dine-home',flow:'Dineout',title:'Discover a place to dine',line:'Switch to Dineout to explore nearby restaurants and offers.',duration:5300,gesture:{x:44,y:72,label:'Open restaurant'}},
  {id:'dine-details',flow:'Dineout',title:'Choose a restaurant',line:'Review the venue, location and sample dining offer.',duration:5300,gesture:{x:70,y:85,label:'Book a table'}},
  {id:'dine-booking',flow:'Dineout',title:'Choose a table time',line:'Pick two guests and a 7:30 p.m. slot.',duration:5600,gesture:{x:65,y:75,label:'Confirm reservation'}},
  {id:'dine-confirmed',flow:'Dineout',title:'Preview the reservation',line:'Show the booking before the sample dine-in bill.',duration:4300,gesture:{x:74,y:85,label:'Pay dining bill'}},
  {id:'dine-bill',flow:'Dineout',title:'Preview the dining bill',line:'This is a bill preview only. There is no payment or reservation.',duration:5800},
];
export const offsets=[0];
for(const scene of scenes) offsets.push(offsets.at(-1)+scene.duration);
export const duration=offsets.at(-1);
export function atTime(ms){const end=Math.min(Math.max(ms,0),duration);return Math.min(scenes.length-1,offsets.findIndex(x=>x>end)-1<0?scenes.length-1:offsets.findIndex(x=>x>end)-1);}
export const sceneTime=(ms,index)=>Math.max(0,Math.min(scenes[index].duration,ms-offsets[index]));

const assets = import.meta.glob('../assets/*.jpg',{ eager:true,query:'?inline',import:'default'});
const art=(key)=>assets['../assets/'+key+'.jpg'];
export const artBank=Object.fromEntries(['biryani','burger','pizza','dosa','bowl','dining','cafe','coffee'].map(key=>[key,art(key)]));
export const food={name:'Deccan Biryani House',rating:'4.4',eta:'25–30 mins',area:'Kondapur',price:279,fees:35,delivery:30,total:344};
export const venue={name:'Terracotta Social',rating:'4.5',area:'Madhapur, Hyderabad',distance:'3.2 km',cuisine:'Continental • Asian',cost:'₹1,400 for two',slot:'7:30 PM',guests:2,bill:1250,savings:250,total:1000};
export const money=(n)=>'₹'+n.toLocaleString('en-IN');

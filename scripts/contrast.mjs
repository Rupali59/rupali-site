// Prints WCAG contrast ratios for every text/background pair in tokens.css.
const lum = (h) => { const c = [1,3,5].map(i => parseInt(h.slice(i,i+2),16)/255).map(v => v<=0.03928 ? v/12.92 : ((v+0.055)/1.055)**2.4); return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]; };
const ratio = (a,b) => { const [x,y] = [lum(a),lum(b)].sort((p,q)=>q-p); return (x+0.05)/(y+0.05); };
const themes = {
  light: { bg:'#fbfaf7', text:'#1c1b19', muted:'#5f5b54', accent:'#9a3b1e' },
  dark:  { bg:'#141311', text:'#ece8e0', muted:'#a39d92', accent:'#e0835f' },
};
for (const [n,t] of Object.entries(themes)) for (const k of ['text','muted','accent']) console.log(`${n} ${k} on bg: ${ratio(t[k],t.bg).toFixed(2)}:1`);

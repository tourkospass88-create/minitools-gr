const euro=n=>new Intl.NumberFormat('el-GR',{style:'currency',currency:'EUR'}).format(n);
function val(id){return parseFloat(document.getElementById(id).value)}
function discountCalc(){let p=val('price'),d=val('discount');if(!isFinite(p)||!isFinite(d)||p<0||d<0||d>100)return msg('discountResult','Βάλε σωστές τιμές.');let save=p*d/100;msg('discountResult',`Τελική τιμή: ${euro(p-save)} — Κέρδος: ${euro(save)}`)}
function vatCalc(){let n=val('net'),v=val('vat');if(!isFinite(n)||!isFinite(v)||n<0||v<0)return msg('vatResult','Βάλε σωστές τιμές.');let tax=n*v/100;msg('vatResult',`ΦΠΑ: ${euro(tax)} — Τελική τιμή: ${euro(n+tax)}`)}
function hourCalc(){let s=val('salary'),h=val('hours');if(!isFinite(s)||!isFinite(h)||s<0||h<=0)return msg('hourResult','Βάλε σωστές τιμές.');let monthlyHours=h*52/12;msg('hourResult',`Περίπου ${euro(s/monthlyHours)} / ώρα`)}
function pctCalc(){let n=val('num'),p=val('pct');if(!isFinite(n)||!isFinite(p))return msg('pctResult','Βάλε σωστές τιμές.');msg('pctResult',`${p}% του ${n} = ${n*p/100}`)}
function msg(id,t){document.getElementById(id).textContent=t}
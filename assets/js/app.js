/* Original flat illustrations for the About section (one art direction: dark navy card, 2px rounded strokes, blue / yellow / pink / mint accents).
   Drawn from scratch as inline SVG, 320x180. No project screenshots are used. ILLUS[key] -> svg markup string. */
var ILLUS=(function(){
 var K={bg:'#0F1A36',bg2:'#16244A',ln:'#3A5CA8',a:'#6EA8FF',lt:'#E8EEFB',m:'#9FB0D0',y:'#F4C95D',p:'#F58FA8',g:'#6EE7B7',d:'#0A1226'};
 function r(x,y,w,h,f,rx,s){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx==null?6:rx)+'" fill="'+(f||'none')+'"'+(s?' stroke="'+s+'" stroke-width="2"':'')+'/>'}
 function c(x,y,q,f,s){return '<circle cx="'+x+'" cy="'+y+'" r="'+q+'" fill="'+(f||'none')+'"'+(s?' stroke="'+s+'" stroke-width="2"':'')+'/>'}
 function ln(a,b,x,y,col,w,dash){return '<path d="M'+a+' '+b+'L'+x+' '+y+'" stroke="'+col+'" stroke-width="'+(w||2)+'" stroke-linecap="round" fill="none"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>'}
 function pa(d,f,s,w){return '<path d="'+d+'" fill="'+(f||'none')+'"'+(s?' stroke="'+s+'" stroke-width="'+(w||2)+'" stroke-linecap="round" stroke-linejoin="round"':'')+'/>'}
 function bar(x,y,w,col){return r(x,y,w,5,col||K.m,2.5)}
 function ar(x1,y1,x2,y2,col){var a=Math.atan2(y2-y1,x2-x1),s=7,p=[x2-s*Math.cos(a-.5),y2-s*Math.sin(a-.5),x2-s*Math.cos(a+.5),y2-s*Math.sin(a+.5)];return ln(x1,y1,x2,y2,col||K.a)+pa('M'+p[0]+' '+p[1]+'L'+x2+' '+y2+'L'+p[2]+' '+p[3],'',col||K.a)}
 function note(x,y,col,rot){return '<g transform="rotate('+(rot||0)+' '+(x+14)+' '+(y+14)+')">'+r(x,y,28,28,col,3)+r(x+5,y+8,18,3,K.d,1.5).replace('fill="'+K.d+'"','fill="'+K.d+'" opacity=".35"')+r(x+5,y+15,12,3,K.d,1.5).replace('fill="'+K.d+'"','fill="'+K.d+'" opacity=".35"')+'</g>'}
 function person(x,y,col,s){s=s||1;var hair=['#2B2F55','#5A3A2E','#1C1C2E','#7A4B2A'][(Math.abs(Math.round(x+y))%4)];return '<g transform="translate('+x+' '+y+') scale('+s+')">'+pa('M-14 30V21a14 14 0 0 1 28 0v9z',col)+r(-3,6,6,6,'#E8B896',2)+c(0,0,9.5,'#F2C7A5')+pa('M-10 -1a10 10 0 0 1 20 0c-4-5-12-6-20 0z',hair)+c(-3.2,1,1.1,'#2A2340')+c(3.2,1,1.1,'#2A2340')+pa('M-2.5 5.2q2.5 2 5 0','','#B5694E',1.2)+'</g>'}
 function bub(x,y,w,h,col,tail){return r(x,y,w,h,col,8)+pa('M'+(tail?x+w-14:x+10)+' '+(y+h-1)+'l'+(tail?8:-4)+' 9l'+(tail?-2:12)+' -9z',col)}
 function ph(x,y,w,h,inner){return r(x,y,w,h,K.bg2,9,K.ln)+r(x+w/2-8,y+4,16,3,K.ln,1.5)+(inner||'')}
 var N=0;
 function spark(x,y,q,col){var k=q*.28,P=function(a,b){return (x+a)+' '+(y+b)};return '<path class="ab-float" d="M'+P(0,-q)+'L'+P(k,-k)+'L'+P(q,0)+'L'+P(k,k)+'L'+P(0,q)+'L'+P(-k,k)+'L'+P(-q,0)+'L'+P(-k,-k)+'Z" fill="'+col+'" opacity=".85"/>'}
 function svg(inner){
  var u='i'+(++N),G={};G[K.a]=['#8DBBFF','#4E8DF0'];G[K.y]=['#FFE08A','#F0B93A'];G[K.p]=['#FFA9BE','#EC6F90'];G[K.g]=['#8FF2CC','#35CFA0'];G[K.lt]=['#FFFFFF','#D3DEF4'];
  var defs='<defs><linearGradient id="'+u+'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16265A"/><stop offset="1" stop-color="#0A1228"/></linearGradient><radialGradient id="'+u+'r1"><stop offset="0" stop-color="#4E8DF0" stop-opacity=".38"/><stop offset="1" stop-color="#4E8DF0" stop-opacity="0"/></radialGradient><radialGradient id="'+u+'r2"><stop offset="0" stop-color="#F58FA8" stop-opacity=".22"/><stop offset="1" stop-color="#F58FA8" stop-opacity="0"/></radialGradient><pattern id="'+u+'p" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#6EA8FF" opacity=".16"/></pattern><filter id="'+u+'s" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000" flood-opacity=".45"/></filter>';
  Object.keys(G).forEach(function(k,i){var id=u+'g'+i;defs+='<linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+G[k][0]+'"/><stop offset="1" stop-color="'+G[k][1]+'"/></linearGradient>';inner=inner.split('fill="'+k+'"').join('fill="url(#'+id+')"')});
  return '<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" focusable="false" aria-hidden="true">'+defs+'</defs><rect width="320" height="180" fill="url(#'+u+'b)"/><rect width="320" height="180" fill="url(#'+u+'p)"/><circle cx="290" cy="20" r="90" fill="url(#'+u+'r1)"/><circle cx="20" cy="170" r="80" fill="url(#'+u+'r2)"/><g filter="url(#'+u+'s)">'+inner+'</g>'+spark(298,24,9,K.y)+spark(18,24,6,K.a)+spark(300,160,7,K.p)+'</svg>'}
 var I={};
 /* ---------- Design process ---------- */
 I.discover=svg(r(40,34,120,118,K.lt,8)+bar(54,52,60,K.d)+bar(54,66,86,K.m)+bar(54,78,74,K.m)+bar(54,90,80,K.m)+bar(54,102,52,K.m)+note(112,112,K.y,8)+c(130,92,36,'rgba(110,168,255,.16)',K.a)+c(130,92,36,'none',K.a).replace('stroke-width="2"','stroke-width="6"')+ln(156,118,184,146,K.a,9)+bub(196,34,92,34,K.a,0)+bar(208,46,50,K.d)+bar(208,56,34,K.d)+bub(224,82,72,30,K.y,1)+bar(236,92,36,K.d)+bar(236,100,22,K.d)+person(206,138,K.p,.9)+person(262,138,K.g,.9));
 I.define=svg(c(88,92,52,'rgba(245,143,168,.12)',K.p).replace('stroke-width="2"','stroke-width="2" stroke-dasharray="5 5"')+note(52,62,K.y,-8)+note(80,48,K.y,6)+note(70,92,K.y,-3)+c(188,70,36,'rgba(110,168,255,.12)',K.a).replace('stroke-width="2"','stroke-width="2" stroke-dasharray="5 5"')+note(160,46,K.a,5)+note(186,60,K.a,-6)+note(170,86,K.a,3)+r(236,88,64,64,K.lt,8)+c(268,120,22,'none',K.d)+c(268,120,13,'none',K.p)+c(268,120,4,K.p)+bar(246,98,28,K.d)+ar(210,120,236,122,K.m)+pa('M110 130q30 22 58 4','',K.m,2).replace('/>',' stroke-dasharray="4 4"/>'));
 I.structure=svg(r(24,60,34,20,K.a,5)+ln(41,80,41,96,K.ln)+ln(20,96,170,96,K.ln).replace('M20 96','M40 96')+ln(40,96,40,106,K.ln)+ln(100,96,100,106,K.ln)+ln(160,96,160,106,K.ln)+r(24,106,32,18,K.bg2,4,K.a)+r(84,106,32,18,K.bg2,4,K.a)+r(144,106,32,18,K.bg2,4,K.a)+ln(100,124,100,134,K.ln)+r(84,134,32,16,K.bg2,4,K.ln)+r(184,30,112,120,K.bg2,8,K.ln)+r(194,40,92,14,K.ln,3)+r(194,62,92,36,'none',3,K.m)+ln(194,62,286,98,K.m,1.5)+ln(286,62,194,98,K.m,1.5)+r(194,106,26,34,K.ln,3)+r(227,106,26,34,K.ln,3)+r(260,106,26,34,K.ln,3));
 I.design=svg(r(28,26,150,128,K.lt,10)+r(38,36,130,14,K.a,4)+r(38,58,130,40,K.y,5)+c(60,78,10,'rgba(255,255,255,.55)')+bar(38,106,80,K.d)+bar(38,118,110,K.m)+r(38,132,48,14,K.p,7)+c(214,54,16,K.a)+c(246,54,16,K.y)+c(278,54,16,K.p)+c(230,88,16,K.g)+'<text x="206" y="146" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="46" fill="'+K.lt+'">Aa</text>'+ln(190,26,190,154,K.a,1.5,'4 4')+ln(182,112,300,112,K.a,1.5,'4 4'));
 I.prototype=svg(ph(40,24,86,132,r(52,40,62,40,K.ln,5)+bar(52,92,52,K.m)+bar(52,102,38,K.m)+r(52,120,62,18,K.a,9)+c(84,129,12,'rgba(244,201,93,.35)',K.y))+ar(130,129,186,110,K.m).replace('<path','<path stroke-dasharray="4 4"')+person(222,70,K.g,1.15)+r(250,50,44,56,K.lt,5)+pa('M258 70l5 5 9-10','',K.g,3)+pa('M258 86l5 5 9-10','',K.g,3)+bar(276,72,12,K.m)+bar(276,88,12,K.m)+pa('M82 129l0 0','', '', ''));
 I.iterate=svg(r(110,50,100,80,K.lt,8)+r(118,58,84,12,K.a,3)+r(118,78,40,44,K.y,4)+bar(166,80,36,K.d)+bar(166,92,28,K.m)+r(166,106,36,16,K.p,8)+pa('M70 90a60 56 0 0 1 36-52','',K.a,3)+ar(104,40,112,34,K.a)+pa('M250 90a60 56 0 0 1-36 52','',K.y,3)+ar(216,140,208,146,K.y)+r(26,70,40,22,K.bg2,6,K.ln)+'<text x="35" y="86" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="13" fill="'+K.m+'">v1</text>'+r(254,92,40,22,K.a,6)+'<text x="262" y="108" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="13" fill="'+K.d+'">v3</text>'+bub(206,20,70,28,K.g,1)+pa('M226 34l6 6 12-12','',K.d,3));
 /* ---------- Skills: UX research ---------- */
 I.userResearch=svg(person(78,100,K.a,2)+person(242,100,K.y,2)+bub(40,22,104,38,K.lt,0)+bar(54,34,60,K.d)+bar(54,44,40,K.m)+bub(176,22,104,38,K.a,1)+bar(190,34,60,K.d)+bar(190,44,70,K.d)+r(136,128,48,28,K.bg2,6,K.ln)+c(160,142,7,K.p)+ln(118,112,200,112,K.ln,2,'3 6'));
 I.synthesis=svg(note(26,34,K.y,-6)+note(54,56,K.a,5)+note(28,84,K.p,3)+note(58,104,K.g,-5)+pa('M100 40H170L146 92V128H124V92Z',K.bg2,K.a,2)+ar(88,90,104,90,K.m)+ar(176,92,206,92,K.m)+r(212,40,86,100,K.lt,8)+c(255,72,18,K.y)+pa('M249 90h12v6h-12z',K.y)+bar(222,106,66,K.d)+bar(222,118,50,K.m));
 I.needs=svg(person(160,60,K.a,2.2)+r(18,92,104,64,K.bg2,8,K.g)+pa('M30 110l5 5 9-10','',K.g,3)+bar(54,108,56,K.m)+pa('M30 130l5 5 9-10','',K.g,3)+bar(54,128,44,K.m)+r(198,92,104,64,K.bg2,8,K.p)+pa('M214 118l10-18 10 18z',K.p)+bar(246,106,44,K.m)+pa('M214 148l10-18 10 18z',K.y)+bar(246,132,34,K.m)+bub(206,18,70,28,K.p,1)+bar(218,28,30,K.d));
 I.caseStudy=svg(r(40,28,110,124,K.lt,8)+bar(52,44,70,K.d)+r(52,58,86,34,K.a,4)+bar(52,102,86,K.m)+bar(52,114,70,K.m)+bar(52,126,78,K.m)+r(116,16,110,124,K.bg2,8,K.ln)+bar(128,32,56,K.y)+bar(128,46,80,K.m)+bar(128,58,66,K.m)+r(128,72,40,28,K.p,4)+r(174,72,40,28,K.g,4)+ln(246,36,246,146,K.ln,3)+c(246,50,7,K.a)+c(246,90,7,K.y)+c(246,130,7,K.p)+bar(260,48,34,K.m)+bar(260,88,26,K.m)+bar(260,128,30,K.m)+pa('M222 150l32-30 8 8-32 30-12 4z',K.y));
 /* ---------- Skills: strategy & structure ---------- */
 I.userFlows=svg(c(34,90,16,K.g)+ar(52,90,78,90,K.m)+r(80,74,52,32,K.bg2,7,K.a)+bar(90,86,32,K.m)+ar(132,90,152,90,K.m)+pa('M172 66l26 24-26 24-26-24z',K.bg2,K.y,2)+ar(198,90,214,60,K.m)+ar(198,90,214,120,K.m)+r(214,44,50,30,K.bg2,7,K.a)+r(214,104,50,30,K.bg2,7,K.a)+bar(224,56,30,K.m)+bar(224,116,30,K.m)+ar(264,60,282,86,K.m)+ar(264,120,282,94,K.m)+c(292,90,12,K.p)+'<text x="165" y="94" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="13" fill="'+K.y+'">?</text>');
 I.ia=svg(r(30,30,76,24,K.a,6)+bar(42,40,52,K.d)+r(122,30,76,24,K.y,6)+bar(134,40,52,K.d)+r(214,30,76,24,K.p,6)+bar(226,40,52,K.d)+r(34,66,68,22,K.bg2,5,K.ln)+r(34,94,68,22,K.bg2,5,K.ln)+r(34,122,68,22,K.bg2,5,K.ln)+r(126,66,68,22,K.bg2,5,K.ln)+r(126,94,68,22,K.bg2,5,K.ln)+r(218,66,68,22,K.bg2,5,K.ln)+r(218,94,68,22,K.bg2,5,K.ln)+r(218,122,68,22,K.bg2,5,K.ln)+'<g transform="rotate(-6 160 132)">'+r(120,122,70,24,K.lt,5)+bar(130,132,44,K.d)+'</g>'+pa('M178 146l0 16 5-4 4 9 4-2-4-9 7 0z',K.lt,K.d,1.5));
 I.wireframing=svg(ph(24,20,82,140,r(34,36,62,34,'none',3,K.m)+ln(34,36,96,70,K.m,1.5)+ln(96,36,34,70,K.m,1.5)+bar(34,80,62,K.ln)+bar(34,90,46,K.ln)+r(34,106,28,34,'none',3,K.ln)+r(68,106,28,34,'none',3,K.ln))+ph(119,20,82,140,r(34+95,36,62,12,'none',3,K.m)+r(129,56,62,40,'none',3,K.m)+ln(129,56,191,96,K.m,1.5)+ln(191,56,129,96,K.m,1.5)+bar(129,106,62,K.ln)+r(129,122,62,16,'none',8,K.ln))+ph(214,20,82,140,c(255,56,14,'none',K.m)+bar(234,80,42,K.ln)+bar(228,92,54,K.ln)+r(228,108,54,14,'none',7,K.a)+r(228,130,54,14,'none',7,K.ln))+pa('M262 166l30-30 8 8-30 30-12 4z',K.y));
 I.usability=svg(r(40,34,150,92,K.bg2,8,K.ln)+r(48,42,134,76,K.lt,4)+r(56,50,50,8,K.a,3)+r(56,66,118,16,K.y,4)+r(56,90,40,14,K.p,7)+pa('M32 134h166l-10 12H42z',K.ln)+person(238,66,K.g,1.5)+r(222,112,52,42,K.lt,5)+pa('M230 126l5 5 9-10','',K.g,3)+pa('M230 142l5 5 9-10','',K.g,3)+bar(250,128,16,K.m)+bar(250,144,16,K.m)+c(270,36,16,K.bg2,K.y)+ln(270,36,270,26,K.y)+ln(270,36,278,40,K.y));
 /* ---------- Skills: UI design & prototyping ---------- */
 I.visualUI=svg(r(30,20,260,140,K.lt,10)+r(30,20,56,140,K.a,10)+r(44,36,28,6,K.lt,3)+r(44,52,28,6,K.lt,3)+r(44,68,28,6,K.lt,3)+bar(102,36,80,K.d)+r(102,52,54,40,K.y,6)+r(164,52,54,40,K.p,6)+r(226,52,54,40,K.g,6)+r(102,102,178,48,K.bg,6)+pa('M110 140l24-20 18 12 28-26 30 14 40-20','',K.a,3)+c(130,36,0,K.d)+c(112,66,9,K.d).replace('fill="'+K.d+'"','fill="'+K.d+'" opacity=".15"')+c(106,24,9,K.p,K.lt)+'<text x="102" y="27" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="10" fill="'+K.lt+'">1</text>'+c(300,56,9,K.y)+'<text x="296" y="60" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="10" fill="'+K.d+'">2</text>');
 I.prototyping=svg(ph(22,30,70,120,r(32,48,50,30,K.ln,4)+r(32,86,50,12,K.a,6)+bar(32,108,40,K.m))+ph(125,30,70,120,r(135,48,50,18,K.y,4)+r(135,72,50,18,K.p,4)+r(135,96,50,18,K.g,4))+ph(228,30,70,120,c(263,74,18,K.a)+pa('M255 74l6 6 10-12','',K.d,3)+bar(240,108,46,K.m)+bar(248,118,30,K.m))+ar(94,90,122,90,K.y)+ar(197,90,225,90,K.y)+c(60,86,13,'rgba(244,201,93,.3)',K.y)+pa('M58 90l0 18 5-4 3 8 4-2-3-8 6-1z',K.lt,K.d,1.5));
 I.figma=svg(r(26,22,76,136,K.bg2,8,K.ln)+bar(36,34,40,K.m)+r(36,48,56,14,K.ln,4)+r(36,68,56,14,K.ln,4)+r(36,88,56,14,K.a,4)+r(36,108,56,14,K.ln,4)+r(36,128,56,14,K.ln,4)+r(122,26,176,128,'none',2,K.a)+r(114,18,8,8,K.lt,1)+r(290,18,8,8,K.lt,1)+r(114,150,8,8,K.lt,1)+r(290,150,8,8,K.lt,1)+r(138,44,60,24,K.a,12)+r(212,44,70,24,'none',12,K.a)+r(138,80,86,22,K.lt,6)+bar(148,89,40,K.m)+r(238,80,44,22,K.bg2,11,K.ln)+c(262,91,8,K.g)+c(150,126,14,K.y)+r(174,114,48,24,K.bg2,6,K.ln)+pa('M236 126l8 8 14-16','',K.g,3));
 I.refine=svg(r(24,28,128,124,K.bg2,10,K.ln)+r(36,40,104,12,K.m,3)+r(36,60,60,36,K.ln,4)+bar(36,106,90,K.ln)+bar(36,118,60,K.ln)+r(36,130,36,12,K.ln,6)+r(168,28,128,124,K.lt,10)+r(180,40,104,12,K.a,3)+r(180,60,60,36,K.y,4)+bar(180,106,90,K.m)+bar(180,118,60,K.m)+r(180,130,36,12,K.p,6)+ln(160,20,160,160,K.a,3)+c(160,90,14,K.a)+pa('M154 90l5-5M154 90l5 5M166 90l-5-5M166 90l5 5','',K.d,2.5)+pa('M50 24c14-12 34-8 40 4','',K.p,2.5));
 /* ---------- Skills: AI-assisted design ---------- */
 I.aiThink=svg(r(30,116,260,38,K.bg2,19,K.ln)+bar(50,132,120,K.m)+c(266,135,12,K.a)+pa('M260 135h12M266 129l6 6-6 6','',K.d,2.5)+pa('M44 30l5 12 12 5-12 5-5 12-5-12-12-5 12-5z',K.y)+bub(88,24,100,30,K.lt,0)+bar(100,35,66,K.d)+bub(150,62,120,30,K.a,1)+bar(162,73,80,K.d)+ln(62,122,62,60,K.ln,2,'3 5'));
 I.aiGenerate=svg(r(24,26,110,128,K.bg2,10,K.ln)+bar(36,42,60,K.y)+bar(36,58,84,K.m)+bar(36,70,70,K.m)+bar(36,82,78,K.m)+r(36,102,40,10,K.a,5)+r(36,120,70,10,K.ln,5)+ar(144,90,176,90,K.y)+r(184,26,112,128,K.lt,10)+r(194,36,92,14,K.a,4)+r(194,58,92,34,K.p,5)+r(194,100,42,40,K.g,5)+'<g transform="rotate(10 266 124)">'+r(244,106,42,34,K.y,5)+'</g>'+pa('M300 20l3 7 7 3-7 3-3 7-3-7-7-3 7-3z',K.y));
 I.aiAgents=svg(r(24,38,84,62,K.lt,7)+r(32,46,68,10,K.a,3)+r(32,62,32,30,K.y,3)+r(70,62,30,30,K.p,3)+r(118,24,84,62,K.lt,7)+r(126,32,68,10,K.g,3)+r(126,48,68,30,K.a,3)+r(212,52,84,62,K.lt,7)+r(220,60,68,10,K.p,3)+r(220,76,30,30,K.y,3)+r(256,76,32,30,K.g,3)+ln(66,102,66,130,K.ln,2,'3 5')+ln(160,88,160,130,K.ln,2,'3 5')+ln(254,116,254,130,K.ln,2,'3 5')+r(38,130,244,26,K.bg2,13,K.ln)+pa('M62 143l5 5 8-10','',K.g,3)+bar(88,141,110,K.m)+c(262,143,8,K.y)+pa('M236 120l3 7 7 3-7 3-3 7-3-7-7-3 7-3z',K.y));
 return I;
})();

/* About Me — interactive section. Vanilla JS, no dependencies. Reuses the portfolio's tokens, .rv reveal and existing case-study page images.
   AboutMe.html(A) -> markup for <section id="about">; AboutMe.mount(root) -> wires tabs, panels, sequence and pointer effects. */
var AboutMe=(function(){
 var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)'),reduce=!!(RM&&RM.matches);
 var FINE=window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches;
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function words(t){return t.split(' ').map(function(w,i){return '<span class="w"><span style="--i:'+i+'">'+esc(w)+'</span></span>'}).join(' ')}
 var D=null;
 function build(A){
  var I={
   discover:'Research notes, a magnifying glass and user interviews',define:'Sticky notes grouped into themes around a problem statement',structure:'A sitemap tree beside a low-fidelity wireframe',design:'A layout with colour swatches and typography',prototype:'A phone screen being tapped while a tester gives feedback',iterate:'A design looping through versions with feedback',
   userResearch:'Two people in an interview, with speech bubbles',synthesis:'Notes funnelled into an insight',needs:'A person with a checklist of needs and flagged pain points',caseStudy:'Case-study pages with a timeline',
   userFlows:'A flow with a decision and two branches',ia:'Cards sorted into labelled groups',wireframing:'Three low-fidelity phone wireframes and a pencil',usability:'A person testing tasks on a laptop with a checklist and timer',
   visualUI:'A dashboard layout with numbered callouts',prototyping:'Three connected phone screens',figma:'A component sheet with layers and a selected frame',refine:'A before and after comparison with a slider',
   aiThink:'A prompt box with idea bubbles',aiGenerate:'A prompt turning into an interface',aiAgents:'Several generated screen directions'};
  function v(k){return {ill:k,cap:I[k]}}
  D={
   cats:[
    {n:'01',t:'UX Research',kind:'core',items:[
     {t:'User research',d:'Talking to and observing the people a product is for, so decisions start from real behaviour instead of assumptions.',v:v('userResearch')},
     {t:'Research synthesis',d:'Turning interviews, surveys and notes into themes, insights and a problem worth solving.',v:v('synthesis')},
     {t:'User needs and pain points',d:'Naming what people are trying to do and where they get stuck, in their own terms.',v:v('needs')},
     {t:'Case-study development',d:'Documenting a project end to end, including what was tested and what still needs testing.',v:v('caseStudy')}]},
    {n:'02',t:'UX Strategy & Structure',kind:'core',items:[
     {t:'User flows',d:'Mapping the steps someone takes to finish a task, and where the journey can break.',v:v('userFlows')},
     {t:'Information architecture',d:'Organising content and features so people can find what they need without thinking about it.',v:v('ia')},
     {t:'Wireframing',d:'Sketching structure and hierarchy first, so layout decisions are made before visual styling.',v:v('wireframing')},
     {t:'Usability testing',d:'Putting a design in front of people to see where it works and where it does not.',v:v('usability')}]},
    {n:'03',t:'UI Design & Prototyping',kind:'core',items:[
     {t:'Visual interface design',d:'Typography, colour, spacing and components that make an interface clear and consistent.',v:v('visualUI')},
     {t:'Interactive prototyping',d:'Linking screens into something people can click through, so an idea can be tried before it is built.',v:v('prototyping')},
     {t:'Figma',d:'My main tool for design, components and prototypes.',v:v('figma')},
     {t:'UI iteration and refinement',d:'Revisiting screens after feedback and reviews until the interface says what it needs to, no more.',v:v('refine')}]},
    {n:'04',t:'AI-Assisted Design',kind:'ai',items:[
     {t:'ChatGPT',d:'Research assistance, idea exploration and prompt writing.',v:v('aiThink'),chips:['Research assistance','Idea exploration','Prompt writing']},
     {t:'Claude',d:'UI development and prototype generation.',v:v('aiGenerate'),chips:['UI development','Prototype generation']},
     {t:'Figma Make & AI agents',d:'Exploring interface concepts, creating UI screens and building prototypes.',v:v('aiAgents'),chips:['Interface concepts','UI screens','Prototypes']}]}
   ],
   steps:[
    {t:'Discover',d:'Understand users, their needs, and the problem.',v:v('discover')},
    {t:'Define',d:'Organise findings, identify pain points, and frame the problem.',v:v('define')},
    {t:'Structure',d:'Create user flows, information architecture, and wireframes.',v:v('structure')},
    {t:'Design',d:'Develop visual interfaces and explore possible solutions in Figma.',v:v('design')},
    {t:'Prototype & Test',d:'Build interactive prototypes, test usability, and refine the experience.',v:v('prototype')},
    {t:'Iterate',d:'Refine the design through revisions, feedback, and improvements until the experience works for the people using it.',v:v('iterate'),note:'AI tools can speed up exploring options, but user feedback and my own judgment decide what changes.'}
   ],
   tools:[
    {t:'ChatGPT',r:'Research & Thinking',s:'A thinking partner for early research and for writing better prompts.',ic:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',li:['Research assistance and synthesis support','Exploring ideas and design directions','Writing and refining prompts','Organizing case-study content']},
    {t:'Claude',r:'UI & Prototyping',s:'Where a detailed prompt becomes an interface concept or a working prototype.',ic:'<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',li:['Turning detailed prompts into interface concepts','Generating UI implementations and interactive prototypes','Iterating on layouts and interactions','Refining existing designs through structured instructions']},
    {t:'Figma Make & AI Agents',r:'Build & Experiment',s:'A quick way to try several interface directions before committing to one.',ic:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/>',li:['Exploring UI concepts','Generating interface screens','Creating interactive prototypes','Testing different design directions quickly']}
   ],
   pr:[
    ['01','Understand before designing','Start with the people and the problem.'],
    ['02','Make complexity feel simple','Turn information into clear, usable experiences.'],
    ['03','Prototype, learn, and improve','Explore ideas, validate decisions, and iterate.']
   ]
  };
 }
 var ARW='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
 function html(A){
  build(A);
  var intro='<div class="ab-intro"><figure class="ab-ph rv"><img src="'+A('frames/about-char.webp')+'" width="410" height="1280" alt="Illustrated portrait of Sejal Bankey in a yellow dress and glasses" loading="lazy" decoding="async"></figure>'+
   '<div class="ab-ir"><h2 id="ab-h" class="ab-big rv" aria-label="about me.">'+'<span class="w" aria-hidden="true"><span style="--i:0">about</span></span><span class="w" aria-hidden="true"><span style="--i:1">me<i>.</i></span></span></h2>'+
   '<div class="ab-i2 rv" style="--d:140ms"><p class="big">I’m a UI/UX designer passionate about understanding people, solving usability problems, and turning complex ideas into intuitive digital experiences.</p><p>I work across UX research, wireframing, usability testing, prototyping, and visual interface design. I also explore AI tools to accelerate research, explore ideas, develop interfaces, and turn concepts into interactive prototypes.</p><div class="chips" aria-label="How I work"><span class="chip">Human-centered</span><span class="chip">Research first</span><span class="chip">AI-assisted, human-decided</span></div></div></div>'+
   '<span class="ab-vt ab-vt1" aria-hidden="true">Sejal Bankey</span><span class="ab-vt ab-vt2" aria-hidden="true">UI/UX Designer</span></div>';
  var skills='<div class="ab-blk" id="ab-skills"><div class="ab-bh rv"><div class="eyebrow"><b>●</b> Skills explorer</div><h2 class="ab-t">What I do, and what helps me do it</h2><p>Select a category, then a skill. Core design skills and AI-assisted tools are marked separately.</p></div>'+
   '<div class="ab-sk rv"><div class="ab-cats" role="tablist" aria-label="Skill categories">'+D.cats.map(function(c,i){return '<button type="button" role="tab" class="ab-cat" id="ab-cat'+i+'" aria-selected="'+(i===0)+'" aria-controls="ab-skp" tabindex="'+(i===0?0:-1)+'" data-i="'+i+'"><span class="ab-n">'+c.n+'</span><span class="ab-ct">'+esc(c.t)+'</span><span class="ab-k ab-k-'+c.kind+'">'+(c.kind==='ai'?'AI-assisted':'Core skill')+'</span></button>'}).join('')+'</div><div class="ab-skp" id="ab-skp" role="tabpanel" aria-live="polite"></div></div></div>';
  var proc='<div class="ab-blk" id="ab-process"><div class="ab-bh rv"><div class="eyebrow"><b>●</b> Design process</div><h2 class="ab-t">How I approach a design challenge</h2><p>Six connected steps. Select one to see what it involves and what it looks like.</p></div>'+
   '<div class="ab-pr rv"><div class="ab-track" role="tablist" aria-label="Design process steps" style="--p:0"><div class="ab-line" aria-hidden="true"><i></i></div>'+D.steps.map(function(s,i){return '<button type="button" role="tab" class="ab-st" id="ab-st'+i+'" aria-selected="'+(i===0)+'" aria-controls="ab-pp" tabindex="'+(i===0?0:-1)+'" data-i="'+i+'"><span class="ab-dot">'+String(i+1).padStart(2,'0')+'</span><span class="ab-sl">'+esc(s.t)+'</span></button>'}).join('')+'</div><div class="ab-pp" id="ab-pp" role="tabpanel" aria-live="polite"></div></div></div>';
  var tool='<div class="ab-blk" id="ab-toolkit"><div class="ab-bh rv"><div class="eyebrow"><b>●</b> AI toolkit</div><h2 class="ab-t">My design toolkit, beyond the canvas.</h2><p>Three tools, each with a clear job in my workflow. Select a card to see how I use it.</p></div>'+
   '<div class="ab-tools">'+D.tools.map(function(t,i){return '<article class="ab-tc rv" style="--d:'+(i*110)+'ms"><button type="button" class="ab-tb" aria-expanded="false" aria-controls="ab-tl'+i+'"><span class="ab-ti" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+t.ic+'</svg></span><span class="ab-tn">'+esc(t.t)+'</span><span class="ab-tr">'+esc(t.r)+'</span><span class="ab-ts">'+esc(t.s)+'</span><span class="ab-tm" aria-hidden="true"><span>How I use it</span><i></i></span></button><div class="ab-tl" id="ab-tl'+i+'"><ul>'+t.li.map(function(l){return '<li>'+esc(l)+'</li>'}).join('')+'</ul></div></article>'}).join('')+'</div><p class="ab-note rv">AI supports my process. It does not replace user research, design judgment, usability testing, or my own decisions.</p></div>';
  return '<section id="about" class="ab" aria-labelledby="ab-h"><div class="wrap">'+intro+skills+proc+tool+'</div></section>';
 }
 function img(v){return '<figure class="ab-fig" role="img" aria-label="'+esc('Illustration: '+v.cap)+'">'+ILLUS[v.ill]+'<figcaption>'+esc(v.cap)+'</figcaption></figure>'}
 function chips(a){return '<ul class="ab-chips">'+a.map(function(c){return '<li>'+esc(c)+'</li>'}).join('')+'</ul>'}
 function swap(el){if(reduce)return;el.classList.remove('sw');void el.offsetWidth;el.classList.add('sw')}
 function roving(list,cb){
  list.forEach(function(b,i){b.addEventListener('keydown',function(e){var n=-1;
   if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%list.length;else if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(i-1+list.length)%list.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=list.length-1;
   if(n>-1){e.preventDefault();list[n].focus();cb(n)}})})}
 function mount(root){
  if(!root||!D)return;
  /* ---- skills explorer ---- */
  var cats=[].slice.call(root.querySelectorAll('.ab-cat')),skp=root.querySelector('#ab-skp'),ci=0,ii=0;
  function paintSk(fresh){
   var c=D.cats[ci],it=c.items[ii];
   skp.setAttribute('aria-labelledby','ab-cat'+ci);
   skp.className='ab-skp ab-kind-'+c.kind;
   skp.innerHTML='<div class="ab-items" role="list">'+c.items.map(function(x,i){return '<button type="button" class="ab-it" role="listitem" aria-pressed="'+(i===ii)+'" data-i="'+i+'"><span>'+esc(x.t)+'</span>'+ARW+'</button>'}).join('')+'</div><div class="ab-det"><span class="ab-badge">'+(c.kind==='ai'?'AI-assisted tool · supports my design work':'Core design skill')+'</span><h3>'+esc(it.t)+'</h3><p>'+esc(it.d)+'</p>'+(it.v?img(it.v):chips(it.chips))+(c.kind==='ai'?'<p class="ab-aiq">I review and decide. The tool does not.</p>':'')+'</div>';
   if(fresh)swap(skp.querySelector('.ab-det'));
   [].forEach.call(skp.querySelectorAll('.ab-it'),function(b){
    b.addEventListener('click',function(){ii=+b.dataset.i;paintSk(true);skp.querySelectorAll('.ab-it')[ii].focus({preventScroll:true})});
    if(FINE)b.addEventListener('mouseenter',function(){if(ii!==+b.dataset.i){ii=+b.dataset.i;var f=document.activeElement===b;paintSk(true);if(f)skp.querySelectorAll('.ab-it')[ii].focus({preventScroll:true})}})})}
  function selCat(i){ci=i;ii=0;cats.forEach(function(b,k){b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});paintSk(true)}
  cats.forEach(function(b,i){b.addEventListener('click',function(){selCat(i)})});roving(cats,selCat);paintSk(false);
  /* ---- design process ---- */
  var steps=[].slice.call(root.querySelectorAll('.ab-st')),track=root.querySelector('.ab-track'),pp=root.querySelector('#ab-pp'),si=0;
  function paintPr(fresh){
   var s=D.steps[si];track.style.setProperty('--p',si/(D.steps.length-1));
   steps.forEach(function(b,k){b.setAttribute('aria-selected',k===si);b.tabIndex=k===si?0:-1;b.classList.toggle('done',k<si)});
   pp.setAttribute('aria-labelledby','ab-st'+si);
   pp.innerHTML='<div class="ab-pt"><span class="ab-pc">Step '+(si+1)+' of '+D.steps.length+'</span><h3>'+esc(s.t)+'</h3><p>'+esc(s.d)+'</p>'+(s.chips?chips(s.chips):'')+(s.note?'<p class="ab-aiq">'+esc(s.note)+'</p>':'')+'<div class="ab-nav"><button type="button" class="ab-nb" data-d="-1"'+(si===0?' disabled':'')+'>Back</button><button type="button" class="ab-nb ab-nx" data-d="1"'+(si===D.steps.length-1?' disabled':'')+'>Next step '+ARW+'</button></div></div>'+'<div class="ab-pv">'+img(s.v)+'</div>';
   if(fresh)swap(pp);
   [].forEach.call(pp.querySelectorAll('.ab-nb'),function(b){b.addEventListener('click',function(){si=Math.max(0,Math.min(D.steps.length-1,si+ +b.dataset.d));paintPr(true)})})}
  steps.forEach(function(b,i){b.addEventListener('click',function(){si=i;paintPr(true)})});roving(steps,function(n){si=n;paintPr(true)});paintPr(false);
  /* ---- toolkit ---- */
  [].forEach.call(root.querySelectorAll('.ab-tc'),function(card){
   var btn=card.querySelector('.ab-tb');
   btn.addEventListener('click',function(){var o=card.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
   if(FINE&&!reduce){card.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect();card.style.setProperty('--rx',((e.clientX-r.left)/r.width-.5).toFixed(3));card.style.setProperty('--ry',((e.clientY-r.top)/r.height-.5).toFixed(3));card.style.setProperty('--gx',(e.clientX-r.left)+'px');card.style.setProperty('--gy',(e.clientY-r.top)+'px')});
    card.addEventListener('pointerleave',function(){card.style.setProperty('--rx',0);card.style.setProperty('--ry',0)})}});
  /* ---- philosophy: tap toggles on touch ---- */
  var pps=[].slice.call(root.querySelectorAll('.ab-p'));
  pps.forEach(function(p){p.addEventListener('click',function(){var o=p.classList.contains('on');pps.forEach(function(q){q.classList.remove('on')});if(!o)p.classList.add('on')})});
 }
 return {html:html,mount:mount};
})();

/* <ElementsCollection variant="condensation" speed={1} dropAmount={1} opacity={1} />
   Vanilla-JS port of ThreeUI's condensation background (github.com/DINHCHUNG93/threeui,
   src/shaders/condensation/{condensationRenderer.ts,CondensationBackground.tsx}). Canvas-2D simulation, constants and
   drawing are the source's, unchanged. Port-only changes: React hooks -> one shared fixed layer mounted once at the page root;
   reduced-motion -> a single pre-simulated still frame (the source has no reduced-motion handling). */
(function(){
 var OPT={speed:1,dropAmount:1,opacity:1};
 var host=document.createElement('div');host.className='threeui-background condensation';host.setAttribute('aria-hidden','true');host.style.opacity=OPT.opacity;
 var canvas=document.createElement('canvas');host.appendChild(canvas);
 document.body.insertBefore(host,document.body.firstChild);
 var ctx=canvas.getContext('2d');if(!ctx)return;
 var width=1,height=1,dpr=1,floorY=1,baseMaxDrops=120,maxDrops=120,lastCascade=0,simulatedNow=0,lastFrame=0,drops=[],splashes=[],sprites={};
 function sprite(radius){
  var sr=Math.max(.5,Math.round(radius*2)/2),c=sprites[sr];if(c)return c;
  var pad=Math.ceil(2*dpr),size=Math.ceil(sr*2+pad*2),s=document.createElement('canvas');s.width=size;s.height=size;
  var x=s.getContext('2d'),m=size/2,lit=sr/(4.4*dpr);
  x.fillStyle='rgba(96,139,196,'+(.18+lit*.22)+')';x.beginPath();x.arc(m,m,sr,0,Math.PI*2);x.fill();
  x.strokeStyle='rgba(70,98,148,'+(.35+lit*.35)+')';x.lineWidth=.9*dpr;x.stroke();
  x.fillStyle='rgba(255,255,255,'+(.32+lit*.3)+')';x.beginPath();x.arc(m-sr*.32,m-sr*.36,Math.max(.45*dpr,sr*.24),0,Math.PI*2);x.fill();
  return sprites[sr]=s}
 function seed(head){head=head||0;var mg=8*dpr,aw=Math.max(1,width-mg*2),ah=Math.max(1,floorY-mg*2);
  drops.push({x:mg+Math.random()*aw,y:mg+Math.random()*ah,r:(.5+head*.7)*dpr,rMax:(2.1+Math.random()*2.3)*dpr,grow:(.0022+Math.random()*.0032)*dpr,running:false,vy:0})}
 function resize(){
  var cw=innerWidth,ch=innerHeight;dpr=Math.min(window.devicePixelRatio||1,2);
  width=canvas.width=Math.max(1,Math.floor(cw*dpr));height=canvas.height=Math.max(1,Math.floor(ch*dpr));
  canvas.style.width=cw+'px';canvas.style.height=ch+'px';floorY=Math.max(1,height-2*dpr);
  baseMaxDrops=Math.max(80,Math.min(240,Math.round(width*height/(dpr*dpr)/5200)));maxDrops=Math.round(baseMaxDrops*OPT.dropAmount);
  drops=[];splashes=[];sprites={};var n=Math.round(maxDrops*.62);for(var i=0;i<n;i++)seed(Math.random()*3)}
 function step(now,ms){
  ms=ms==null?1:ms;
  if(drops.length<maxDrops&&Math.random()<.34*ms)seed();
  if(now-lastCascade>6400){lastCascade=now;drops.filter(function(d){return !d.running}).sort(function(a,b){return b.r-a.r}).slice(0,3).forEach(function(d){d.running=true;d.vy=.35*dpr})}
  for(var i=drops.length-1;i>=0;i--){var d=drops[i];
   if(!d.running){d.r+=d.grow*ms;if(d.r>=d.rMax){d.running=true;d.vy=.3*dpr}continue}
   d.vy=Math.min(d.vy+.075*dpr*ms,5.4*dpr);d.y+=d.vy*ms;
   for(var j=drops.length-1;j>=0;j--){var o=drops[j];if(o===d||o.running)continue;
    var ox=Math.abs(o.x-d.x)<d.r+o.r+1.5*dpr,oy=o.y>d.y-d.r&&o.y<d.y+d.vy+d.r;
    if(ox&&oy){d.r=Math.sqrt(d.r*d.r+o.r*o.r);drops.splice(j,1);if(j<i)i--}}
   if(d.y>=floorY){splashes.push({x:d.x,y:floorY,r0:d.r,born:now});drops.splice(i,1)}}
  splashes=splashes.filter(function(s){return now-s.born<760})}
 function draw(now){
  ctx.clearRect(0,0,width,height);
  drops.forEach(function(d){var s=sprite(d.r);ctx.drawImage(s,d.x-s.width/2,d.y-s.height/2)});
  splashes.forEach(function(s){var p=(now-s.born)/760;if(p<0||p>1)return;var r=s.r0+p*16*dpr;
   ctx.strokeStyle='rgba(75,108,158,'+(1-p)*.52+')';ctx.lineWidth=1.1*dpr;ctx.beginPath();ctx.ellipse(s.x,s.y,r,r*.34,0,0,Math.PI*2);ctx.stroke()})}
 /* The hero paints its own opaque blue, so the shared canvas is mirrored (blitted, not re-simulated) into the hero's backdrop. */
 var mir=null,mctx=null;
 function mirror(){
  var hero=document.querySelector('.hero');
  if(!hero){mir=null;return}
  if(!mir||mir.parentNode!==hero){mir=document.createElement('canvas');mir.className='cond-mirror';mir.setAttribute('aria-hidden','true');hero.appendChild(mir);mctx=mir.getContext('2d')}
  var r=hero.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  var w=Math.max(1,Math.floor(r.width*dpr)),h=Math.max(1,Math.floor(r.height*dpr));
  if(mir.width!==w||mir.height!==h){mir.width=w;mir.height=h}
  mctx.clearRect(0,0,w,h);mctx.drawImage(canvas,Math.round(-r.left*dpr),Math.round(-r.top*dpr))}
 function render(now){maxDrops=Math.round(baseMaxDrops*OPT.dropAmount);var dl=lastFrame?Math.min(50,now-lastFrame):16.67;lastFrame=now;simulatedNow+=dl*OPT.speed;step(simulatedNow,OPT.speed);draw(simulatedNow);mirror()}
 var frame=0,mq=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');
 function still(){for(var i=0;i<420;i++){simulatedNow+=16.67;step(simulatedNow,1)}draw(simulatedNow);mirror()}
 function tick(now){render(now);frame=document.hidden?0:requestAnimationFrame(tick)}
 function start(){if(frame)return;lastFrame=0;if(mq&&mq.matches){still();return}frame=requestAnimationFrame(tick)}
 function stop(){if(frame){cancelAnimationFrame(frame);frame=0}}
 var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){stop();resize();if(mq&&mq.matches)still();start()},120)});
 document.addEventListener('visibilitychange',function(){document.hidden?stop():start()});
 if(mq&&mq.addEventListener)mq.addEventListener('change',function(){stop();resize();start()});
 addEventListener('pagehide',function(){stop();drops=[];splashes=[];sprites={}});
 resize();start();
})();

/* <LightLines /> — vanilla-JS port of Vengeance UI's light-lines.tsx (MIT, github.com/Ashutoshx7/VengeanceUI, src/components/ui/light-lines.tsx).
   Geometry (17 lines, 17 light paths), animation maths (random 1–30.5 s durations, staggered starts, translateY ±1080 loop,
   IntersectionObserver gating), markup structure and default props are taken unchanged from the source.
   Port-only additions: reduced-motion → lights are not animated; the container is created with DOM APIs instead of React/Tailwind. */
var LightLines=(function(){
var NS='http://www.w3.org/2000/svg';
var LINES=[["1253.6", "4.5"], ["873.3", "1.8"], ["1100", "1.8"], ["1547.1", "4.5"], ["615", "4.5"], ["684.6", "1.8"], ["1369.4", "1.8"], ["1310.2", "0.9"], ["1233.4", "0.9"], ["124.2", "0.9"], ["1818.4", "4.5"], ["70.3", "4.5"], ["1618.6", "1.8"], ["455.9", "1.8"], ["328.7", "1.8"], ["300.8", "4.6"], ["1666.4", "0.9"]];
var LIGHTS=[["1", "M619.5,298.4H615v19.5h4.5V298.4z M619.5,674.8H615v9.8h4.5V674.8z M619.5,135.1H615v5.6h4.5V135.1z M619.5,55.5H615v68.7h4.5V55.5z"], ["2", "M1258.2,531.9h-4.5v8.1h4.5V531.9z M1258.2,497.9h-4.5v17.9h4.5V497.9z M1258.2,0h-4.5v25.3h4.5V0z M1258.2,252.2h-4.5v42.4h4.5V252.2z"], ["3", "M875.1,123.8h-1.8v4h1.8V123.8z M875.1,289.4h-1.8v24.1h1.8V289.4z M875.1,0h-1.8v31.4h1.8V0z M875.1,50.2h-1.8v11.5h1.8V50.2z"], ["4", "M1101.8,983.8h-1.8v8.2h1.8V983.8z M1101.8,1075.9h-1.8v4.1h1.8V1075.9z M1101.8,873.7h-1.8v4.2h1.8V873.7z M1101.8,851h-1.8v18.2h1.8V851z"], ["5", "M686.4,822.7h-1.8v3.8h1.8V822.7z M686.4,928.4h-1.8v23h1.8V928.4z M686.4,1043.8h-1.8v36.2h1.8V1043.8z"], ["6", "M1551.6,860.9h-4.4v-34.1h4.4V860.9z M1551.6,533.5h-4.4v-13.9h4.4V533.5z M1551.6,1080h-4.4v-89.1h4.4V1080z"], ["7", "M1311.1,707.7h-0.9V698h0.9V707.7z M1311.1,436.8h-0.9v-58.9h0.9V436.8z M1311.1,140.7h-0.9V48h0.9V140.7z"], ["8", "M125.1,514.5h-0.9v-9.7h0.9V514.5z M125.1,243.6h-0.9v-58.9h0.9V243.6z"], ["9", "M305.4,806.7h-4.6v-42.5h4.6V806.7z M305.4,398.5h-4.6v-17.3h4.6V398.5z M305.4,1080h-4.6V968.8h4.6V1080z"], ["10", "M1822.9,170.7h-4.5v13.7h4.5V170.7z M1822.9,435.1h-4.5v6.8h4.5V435.1z M1822.9,55.9h-4.5v4h4.5V55.9z M1822.9,0h-4.5v48.3h4.5V0z"], ["11", "M1666.4,331.5h0.9v9.7h-0.9V331.5z M1666.4,602.4h0.9v58.9h-0.9V602.4z M1666.4,898.5h0.9v92.7h-0.9V898.5z"], ["12", "M1620.4,200.7h-1.8v6.4h1.8V200.7z M1620.4,469.1h-1.8v39h1.8V469.1z M1620.4,0h-1.8v51h1.8V0z M1620.4,81.3h-1.8V100h1.8V81.3z"], ["13", "M74.8,201h-4.5v16.2h4.5V201z M74.8,512.3h-4.5v8.1h4.5V512.3z M74.8,65.8h-4.5v4.6h4.5V65.8z M74.8,0h-4.5v56.8h4.5V0z"], ["14", "M1371.2,655.3h-1.8v6.3h1.8V655.3z M1371.2,829.7h-1.8v37.9h1.8V829.7z M1371.2,1020.3h-1.8v59.7h1.8V1020.3z"], ["15", "M1234.3,898.1h-0.9v-4.9h0.9V898.1z M1234.3,762.5h-0.9v-29.5h0.9V762.5z M1234.3,614.4h-0.9v-46.4h0.9V614.4z"], ["16", "M457.7,1010.8h-1.8v-18.1h1.8V1010.8z M457.7,507.5h-1.8V398h1.8V507.5z"], ["17", "M330.5,170.7h-1.8v13.7h1.8V170.7z M330.5,435.1h-1.8v6.8h1.8V435.1z M330.5,55.9h-1.8v4h1.8V55.9z M330.5,0h-1.8v48.3h1.8V0z"]];
var DOWN=[4, 5, 6, 7, 8, 11, 12, 13, 14, 15, 16],UP=[1, 2, 3, 9, 10, 17];
function mount(host,o){
 o=o||{};
 var linesOpacity=o.linesOpacity!=null?o.linesOpacity:.05,lightsOpacity=o.lightsOpacity!=null?o.lightsOpacity:.9,speed=o.speedMultiplier||1,
  from=o.gradientFrom||'#2462F6',to=o.gradientTo||'#5999F8',lightColor=o.lightColor||'#fff',lineColor=o.lineColor||'#fff';
 var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var c=document.createElement('div');c.className='ll';c.setAttribute('aria-hidden','true');c.style.background='linear-gradient(180deg, '+from+' 0%, '+to+' 100%)';
 var svg=document.createElementNS(NS,'svg');svg.setAttribute('class','ll-svg');svg.setAttribute('viewBox','0 0 1920 1080');svg.setAttribute('preserveAspectRatio','none');
 var gl=document.createElementNS(NS,'g');gl.style.opacity=linesOpacity;
 LINES.forEach(function(l){var r=document.createElementNS(NS,'rect');r.setAttribute('class','line');r.setAttribute('x',l[0]);r.setAttribute('width',l[1]);r.setAttribute('height',1080);r.style.fill=lineColor;gl.appendChild(r)});
 var gg=document.createElementNS(NS,'g');gg.style.opacity=lightsOpacity;
 var els={};LIGHTS.forEach(function(l){var p=document.createElementNS(NS,'path');p.setAttribute('class','light'+l[0]+' light');p.setAttribute('d',l[1]);p.style.fill=lightColor;gg.appendChild(p);els[l[0]]=p});
 svg.appendChild(gl);svg.appendChild(gg);c.appendChild(svg);host.insertBefore(c,host.firstChild);
 if(reduced)return {destroy:function(){c.remove()}};
 var all=DOWN.map(function(n){return {el:els[n],from:-1080,to:1080}}).concat(UP.map(function(n){return {el:els[n],from:1080,to:-1080}}));
 all.forEach(function(a){a.duration=((Math.floor(Math.random()*59)+2)*.5+.5)/speed;a.start=performance.now()-Math.random()*5000});
 var visible=false,raf=0;
 function animate(time){
  if(!c.isConnected)return;
  if(!visible){raf=requestAnimationFrame(animate);return}
  all.forEach(function(a){var elapsed=(time-a.start)/1000,progress=(elapsed%a.duration)/a.duration;a.el.style.transform='translateY('+(a.from+(a.to-a.from)*progress)+'px)'});
  raf=requestAnimationFrame(animate)}
 var io=new IntersectionObserver(function(es){visible=es[0].isIntersecting},{threshold:0});io.observe(c);
 raf=requestAnimationFrame(animate);
 return {destroy:function(){cancelAnimationFrame(raf);io.disconnect();c.remove()}}
}
return {mount:mount}})();

/* Draws "SEJAL BANKEY" (white on black) to a canvas with the same aspect ratio as the hero, so the particle component —
   which fits its source image to the container height — shows the whole name at any screen size. */
window.makeNameCanvas=function(w,h){
 var dpr=1,W=Math.max(2,Math.round(w*dpr)),H=Math.max(2,Math.round(h*dpr)),cv=document.createElement('canvas');cv.width=W;cv.height=H;
 var g=cv.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='alphabetic';
 var fam="Kanit,'Arial Narrow',Arial,sans-serif",weight=700,narrow=W/H<1.05||w<700,lines=narrow?['SEJAL','BANKEY']:['SEJAL BANKEY'];
 function setF(px){g.font=weight+' '+px+'px '+fam}
 var px=100;setF(px);var widest=Math.max.apply(null,lines.map(function(t){return g.measureText(t).width}));
 var target=W*(narrow?.82:.84);px=px*target/widest;
 /* keep within height too */
 var maxH=H*.62;if(px*(narrow?2:1)*0.74>maxH)px=maxH/((narrow?2:1)*0.74);
 setF(px);var cap=px*.72,lh=px*.86,total=cap+(lines.length-1)*lh,y0=(H-total)/2+cap;
 lines.forEach(function(t,i){g.fillText(t,W/2,y0+i*lh)});
 return cv};

/* =====================================================================
   VengeanceUI components, ported to vanilla JS (this portfolio has no React).
   Source: github.com/Ashutoshx7/VengeanceUI · public/r/{expandable-bento-grid,gooey-search,spotlight-navbar,social-flip-button,creepy-button}.json
   The DOM structure, inline styles, variants, delays, SVG filter and spring settings are copied from those files.
   framer-motion is replaced by a small spring solver (same stiffness / damping / duration + bounce model).
   ===================================================================== */
var VUI=(function(){
 var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function h(tag,attrs,html){var e=document.createElement(tag);if(attrs)for(var k in attrs){if(k==='style')e.style.cssText=attrs[k];else e.setAttribute(k,attrs[k])}if(html!=null)e.innerHTML=html;return e}

 /* ---- spring: framer-motion style. {stiffness,damping,mass} or {duration (s), bounce}. ---- */
 function params(o){
  var m=o.mass||1;
  if(o.duration!=null){var z=Math.max(.05,Math.min(1,1-(o.bounce||0))),w=Math.log(1000)/(z*o.duration);return{k:w*w*m,c:2*z*w*m,m:m}}
  return{k:o.stiffness==null?100:o.stiffness,c:o.damping==null?10:o.damping,m:m}}
 function Anim(v,apply){this.x=v;this.v=0;this.raf=0;this.t=0;this.apply=apply;apply&&apply(v)}
 Anim.prototype.stop=function(){cancelAnimationFrame(this.raf);clearTimeout(this.t);this.raf=0};
 Anim.prototype.to=function(target,o,onDone,delay){
  var me=this,p=params(o||{}),from=me.x;me.stop();
  function go(){
   if(reduce){me.x=target;me.v=0;me.apply&&me.apply(target);onDone&&onDone();return}
   var last=performance.now();
   (function step(now){
    var dt=Math.min(.064,(now-last)/1000);last=now;var n=Math.max(1,Math.ceil(dt/.004)),s=dt/n;
    for(var i=0;i<n;i++){var a=(-p.k*(me.x-target)-p.c*me.v)/p.m;me.v+=a*s;me.x+=me.v*s}
    var range=Math.max(1e-3,Math.abs(target-from));
    if(Math.abs(me.x-target)<range*.001+1e-4&&Math.abs(me.v)<range*.01+1e-3){me.x=target;me.v=0;me.apply&&me.apply(me.x);me.raf=0;onDone&&onDone();return}
    me.apply&&me.apply(me.x);me.raf=requestAnimationFrame(step)})(last)}
  if(delay)me.t=setTimeout(go,delay*1000);else go();return me};

 /* =================================================================
    GooeySearch  (gooey-search.tsx)
    props: items | onSearch, placeholder, buttonLabel, onSelect, debounceMs=500, maxResults=5
    ================================================================= */
 function unsupported(){var ua=navigator.userAgent.toLowerCase();return(ua.includes('safari')&&!ua.includes('chrome')&&!ua.includes('chromium')&&!ua.includes('android')&&!ua.includes('firefox'))||ua.includes('crios')}
 var gsUid=0;
 var SEARCH_SVG='<path d="M10 6.5C10 8.433 8.433 10 6.5 10C4.567 10 3 8.433 3 6.5C3 4.567 4.567 3 6.5 3C8.433 3 10 4.567 10 6.5ZM9.30884 10.0159C8.53901 10.6318 7.56251 11 6.5 11C4.01472 11 2 8.98528 2 6.5C2 4.01472 4.01472 2 6.5 2C8.98528 2 11 4.01472 11 6.5C11 7.56251 10.6318 8.53901 10.0159 9.30884L12.8536 12.1464C13.0488 12.3417 13.0488 12.6583 12.8536 12.8536C12.6583 13.0488 12.3417 13.0488 12.1464 12.8536L9.30884 10.0159Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>';
 var INFO_SVG='<path d="M7.49991 0.876892C3.84222 0.876892 0.877075 3.84204 0.877075 7.49972C0.877075 11.1574 3.84222 14.1226 7.49991 14.1226C11.1576 14.1226 14.1227 11.1574 14.1227 7.49972C14.1227 3.84204 11.1576 0.876892 7.49991 0.876892ZM1.82707 7.49972C1.82707 4.36671 4.36689 1.82689 7.49991 1.82689C10.6329 1.82689 13.1727 4.36671 13.1727 7.49972C13.1727 10.6327 10.6329 13.1726 7.49991 13.1726C4.36689 13.1726 1.82707 10.6327 1.82707 7.49972ZM8.24992 4.49999C8.24992 4.9142 7.91413 5.24999 7.49992 5.24999C7.08571 5.24999 6.74992 4.9142 6.74992 4.49999C6.74992 4.08577 7.08571 3.74999 7.49992 3.74999C7.91413 3.74999 8.24992 4.08577 8.24992 4.49999ZM6.00003 5.99999H6.50003H7.50003C7.77618 5.99999 8.00003 6.22384 8.00003 6.49999V9.99999H8.50003H9.00003V11H8.50003H7.50003H6.50003H6.00003V9.99999H6.50003H7.00003V6.99999H6.50003H6.00003V5.99999Z" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"/>';
 var LOAD_LINES=[[128,32,128,64],[195.88,60.12,173.25,82.75],[224,128,192,128],[195.88,195.88,173.25,173.25],[128,224,128,192],[60.12,195.88,82.75,173.25],[32,128,64,128],[60.12,60.12,82.75,82.75]];
 function gooeySearch(root,o){
  o=o||{};var items=o.items||[],onSearch=o.onSearch,placeholder=o.placeholder||'Type to search...',buttonLabel=o.buttonLabel||'Search',onSelect=o.onSelect,debounceMs=o.debounceMs==null?500:o.debounceMs,maxResults=o.maxResults||5;
  var uns=unsupported(),fid='gooey-search-'+(++gsUid),step=1,results=[],loading=false,searchText='',nodes={},timer=0,seq=0;
  root.classList.add('gs');
  root.innerHTML='<svg aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs><filter id="'+fid+'"><feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur"/><feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -15" result="goo"/><feComposite in="SourceGraphic" in2="goo" operator="atop"/></filter></defs></svg>';
  var goo=h('div',{class:'gs-goo',style:'filter:'+(uns?'none':'url(#'+fid+')')});
  var wrap=h('div',{class:'gs-res',role:'listbox','aria-label':'Search results'});
  var btn=h('div',{class:'gs-btn',role:'button',tabindex:'0','aria-label':'Open search',style:'padding:'+(uns?'5px 10px':'10px 20px')});
  var lbl=h('span',{class:'gs-lbl'},esc(buttonLabel));btn.appendChild(lbl);
  var ico=h('div',{class:'gs-ico',style:'width:'+(uns?36:46)+'px;height:'+(uns?36:46)+'px;opacity:0;pointer-events:none'});
  goo.appendChild(wrap);goo.appendChild(btn);goo.appendChild(ico);root.appendChild(goo);
  var live=h('div',{class:'gs-sr','aria-live':'polite'});root.appendChild(live);
  /* button: x 0 -> -30, width 100 -> 180 (spring .75 / .15) */
  var bs=1,bw=new Anim(100,function(v){btn.style.width=v+'px'}),bx=new Anim(0,function(v){btn.style.transform='translateX('+v+'px) scale('+bs+')'});
  function btnT(){btn.style.transform='translateX('+bx.x+'px) scale('+bs+')'}
  var ix=new Anim(-50,function(v){ico.style.transform='translateX('+v+'px)'}),io=new Anim(0,function(v){ico.style.opacity=v});
  function setIcon(){ico.innerHTML=loading?'<svg class="gooey-search-loading" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" aria-label="Loading" role="status" style="width:20px;height:20px"><rect width="256" height="256" fill="none"/>'+LOAD_LINES.map(function(l){return '<line x1="'+l[0]+'" y1="'+l[1]+'" x2="'+l[2]+'" y2="'+l[3]+'" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/>'}).join('')+'</svg>':'<svg class="gs-sv" width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">'+SEARCH_SVG+'</svg>'}
  var input;
  function open(){
   if(step!==1)return;step=2;btn.removeAttribute('role');btn.removeAttribute('tabindex');btn.removeAttribute('aria-label');
   bw.to(180,{duration:.75,bounce:.15});bx.to(-30,{duration:.75,bounce:.15},null);
   lbl.remove();
   input=h('input',{type:'text',class:'gooey-search-input',placeholder:placeholder,'aria-label':'Search input',autocomplete:'off',spellcheck:'false'});btn.appendChild(input);
   input.addEventListener('input',function(){searchText=input.value;clearTimeout(timer);timer=setTimeout(function(){run(searchText)},debounceMs)});
   input.addEventListener('keydown',onKey);
   setIcon();ico.classList.add('on');ix.to(16,{duration:.85,bounce:.15},null,.1);io.to(1,{duration:.4,bounce:0},null,.1);
   input.focus()}
  function close(refocus){
   if(step!==2)return;step=1;clearTimeout(timer);seq++;searchText='';loading=false;
   clearResults();if(input){input.remove();input=null}
   btn.appendChild(lbl);btn.setAttribute('role','button');btn.setAttribute('tabindex','0');btn.setAttribute('aria-label','Open search');
   bw.to(100,{duration:.75,bounce:.15});bx.to(0,{duration:.75,bounce:.15});ix.to(-50,{duration:.6,bounce:.1});io.to(0,{duration:.4,bounce:0});
   if(refocus)btn.focus()}
  btn.addEventListener('click',function(){if(step===1)open()});
  btn.addEventListener('keydown',function(e){if(step===1&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open()}});
  btn.addEventListener('pointerenter',function(){if(step===1&&!reduce){bs=1.05;btnT()}});
  btn.addEventListener('pointerleave',function(){bs=1;btnT()});
  btn.addEventListener('pointerdown',function(){if(step===1){bs=.95;btnT()}});
  btn.addEventListener('pointerup',function(){bs=1;btnT()});
  function onKey(e){
   if(e.key==='Escape'){e.preventDefault();close(true)}
   else if(e.key==='ArrowDown'){var f=wrap.querySelector('[role=option]');if(f){e.preventDefault();f.focus()}}
   else if(e.key==='Enter'){var f2=wrap.querySelector('[role=option]');if(f2&&results.length){e.preventDefault();pick(results[0])}}}
  function pick(item){if(onSelect)onSelect(item);close(false)}
  /* results: key -> node. initial {y:0,scale:.3,blur(10px)} -> animate {y:(i+1)*50,scale:1,blur(0)} spring .75 / bounce .35, delay i*.12 */
  function clearResults(){Object.keys(nodes).forEach(function(k){leave(k)});results=[]}
  function leave(k){var n=nodes[k];if(!n)return;delete nodes[k];n.el.setAttribute('aria-hidden','true');n.el.style.pointerEvents='none';
   n.y.to(uns?0:-4,{duration:.35,bounce:.1});n.s.to(.8,{duration:.35,bounce:.1},function(){n.el.remove()});n.el.style.transition='opacity .3s ease';n.el.style.opacity='0'}
  function render(){
   Object.keys(nodes).forEach(function(k){if(results.indexOf(k)<0)leave(k)});
   results.forEach(function(item,index){
    var n=nodes[item];
    if(!n){
     var el=h('div',{class:'gs-item',role:item===o.emptyLabel?'status':'option',tabindex:item===o.emptyLabel?'-1':'0',style:'padding:'+(uns?'7.5px 10px':'12.5px 20px')+';left:'+(uns?0:-30)+'px;filter:'+(uns?'none':'blur(10px)')});
     if(o.titleOf&&o.titleOf(item))el.title=o.titleOf(item);
     el.innerHTML='<div class="gs-row"><svg class="gs-info" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 15" fill="none" aria-hidden="true" style="opacity:0;transition:opacity .25s ease '+(index*.12+.3)+'s">'+INFO_SVG+'</svg><span class="gs-txt" style="opacity:0;transition:opacity .25s ease '+(index*.12+.3)+'s">'+esc(item)+'</span></div>';
     var yA=new Anim(0,null),sA=new Anim(.3,null);n={el:el,y:yA,s:sA,hv:1};
     function ap(){el.style.transform='translateY('+yA.x+'px) scale('+(sA.x*n.hv)+')'}yA.apply=ap;sA.apply=ap;ap();
     if(item!==o.emptyLabel){
      el.addEventListener('click',function(){pick(item)});
      el.addEventListener('keydown',function(e){
       if(e.key==='Enter'){e.preventDefault();pick(item)}
       else if(e.key==='Escape'){e.preventDefault();close(true)}
       else if(e.key==='ArrowDown'){var nx=el.nextElementSibling;if(nx){e.preventDefault();nx.focus()}}
       else if(e.key==='ArrowUp'){e.preventDefault();var pv=el.previousElementSibling;(pv||input).focus()}});
      el.addEventListener('pointerenter',function(){n.hv=1.02;ap()});el.addEventListener('pointerleave',function(){n.hv=1;ap()})}
     nodes[item]=n;wrap.appendChild(el);
     /* force styles then animate in */
     void el.offsetWidth;
     el.style.transition='filter .75s ease-in-out '+(index*.12)+'s';el.style.filter='blur(0px)';
     el.querySelector('.gs-info').style.opacity=1;el.querySelector('.gs-txt').style.opacity=1}
    n.y.to((index+1)*50,{duration:.75,bounce:.35},null,index*.12);n.s.to(1,{duration:.75,bounce:.35},null,index*.12)});
   live.textContent=results.length&&results[0]!==o.emptyLabel?results.length+' result'+(results.length>1?'s':'')+' found':(searchText?'No results':'')}
  function run(q){
   var my=++seq;
   if(!q){loading=false;setIcon();results=[];render();return}
   loading=true;setIcon();
   Promise.resolve(onSearch?onSearch(q):items.filter(function(it){return it.toLowerCase().indexOf(q.trim().toLowerCase())>-1})).then(function(data){
    if(my!==seq)return;results=data.slice(0,maxResults);if(!results.length&&o.emptyLabel)results=[o.emptyLabel];loading=false;setIcon();render()},function(){if(my===seq){loading=false;setIcon()}})}
  document.addEventListener('pointerdown',function away(e){if(!root.isConnected){document.removeEventListener('pointerdown',away);return}if(step===2&&!root.contains(e.target)&&!searchText)close(false)});
  return {close:close,open:open,destroy:function(){clearTimeout(timer);[bw,bx,ix,io].forEach(function(a){a.stop()})}};
 }

 /* =================================================================
    SpotlightNavbar  (spotlight-navbar.tsx)
    props: items [{label,href}], onItemClick(item,index), defaultActiveIndex
    ================================================================= */
 function spotlightNav(host,o){
  var items=o.items,active=o.defaultActiveIndex==null?0:o.defaultActiveIndex,hover=null;
  host.classList.add('sn');
  host.innerHTML='<nav class="spotlight-nav spotlight-nav-bg glass-border spotlight-nav-shadow" aria-label="Main"><ul>'+items.map(function(it,i){return '<li><a href="'+esc(it.href)+'" data-index="'+i+'"'+(it.sec?' data-sec="'+esc(it.sec)+'"':'')+'>'+esc(it.label)+'</a></li>'}).join('')+'</ul><div class="sn-spot" style="opacity:0"></div><div class="sn-amb"></div></nav>';
  var nav=host.querySelector('nav'),spot=host.querySelector('.sn-spot'),amb=host.querySelector('.sn-amb'),links=[].slice.call(host.querySelectorAll('a'));
  var sx=new Anim(0,function(v){nav.style.setProperty('--spotlight-x',v+'px')}),ax=new Anim(0,function(v){nav.style.setProperty('--ambience-x',v+'px')});
  function target(i){var li=links[i];if(!li)return null;var nr=nav.getBoundingClientRect(),ir=li.getBoundingClientRect();return ir.left-nr.left+ir.width/2}
  function paintActive(){links.forEach(function(a,i){a.classList.toggle('on',i===active);if(i===active)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});amb.style.opacity=active<0?0:1}
  function moveAmb(jump){var t=target(active);if(t==null)return;if(jump){ax.stop();ax.x=t;ax.v=0;ax.apply(t)}else ax.to(t,{stiffness:200,damping:20})}
  nav.addEventListener('mousemove',function(e){var r=nav.getBoundingClientRect(),x=e.clientX-r.left;hover=x;spot.style.opacity=1;sx.stop();sx.x=x;sx.v=0;sx.apply(x)});
  nav.addEventListener('mouseleave',function(){hover=null;spot.style.opacity=0;var t=target(active);if(t!=null){sx.x=sx.x;sx.to(t,{stiffness:200,damping:20})}});
  links.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();set(i);o.onItemClick&&o.onItemClick(items[i],i)})});
  function set(i){if(i===active)return;active=i;paintActive();moveAmb(false)}
  paintActive();
  /* first paint: ambience springs in from x=0, as in the original; re-measure when fonts load / on resize */
  requestAnimationFrame(function(){moveAmb(false);var t=target(active);if(t!=null){sx.x=t;sx.apply(t)}});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){moveAmb(true)});
  addEventListener('resize',function(){moveAmb(true)});
  return {setActive:set,el:nav};
 }

 /* =================================================================
    SocialFlipButton  (social-flip-button.tsx)
    props: items [{letter, icon(svg html), label, href?, onClick?}]
    ================================================================= */
 function socialFlip(root,o){
  var items=o.items,hovered=false,tip=-1,flips=[];
  root.classList.add('sf');
  root.innerHTML='<div class="sf-box"><div class="sf-lines" aria-hidden="true"><div class="sf-line sf-top"></div><div class="sf-line sf-bot"></div></div></div>';
  var box=root.querySelector('.sf-box'),top=root.querySelector('.sf-top'),bot=root.querySelector('.sf-bot');
  /* border lines: x -100% -> 100% / 100% -> -100%, 2.5s linear, infinite */
  var t0=performance.now();(function loop(now){if(!root.isConnected)return;if(!reduce){var p=((now-t0)/2500)%1;top.style.transform='translateX('+(-100+200*p)+'%)';bot.style.transform='translateX('+(100-200*p)+'%)'}requestAnimationFrame(loop)})(t0);
  items.forEach(function(it,i){
   var tag=it.href?'a':'button',attrs={class:'sf-node','aria-label':it.label+(it.href&&it.href.indexOf('http')===0?' (opens in a new tab)':'')};
   if(it.href){attrs.href=it.href;if(it.external){attrs.target='_blank';attrs.rel='noopener noreferrer'}}else attrs.type='button';
   var n=h(tag,attrs);
   if(it.sec)n.setAttribute('data-sec',it.sec);
   n.innerHTML='<div class="sf-tip" role="tooltip" style="opacity:0">'+esc(it.label)+'<div class="sf-arrow"></div></div><div class="sf-flip" style="transform-style:preserve-3d"><div class="sf-front" aria-hidden="true">'+esc(it.letter)+'</div><div class="sf-back" aria-hidden="true">'+it.icon+'</div></div>';
   var fl=new Anim(0,function(v){n.querySelector('.sf-flip').style.transform='rotateY('+v+'deg)'});
   var ty=new Anim(10,null),ts=new Anim(.8,null),tel=n.querySelector('.sf-tip');
   function tp(){tel.style.transform='translate(-50%,'+ty.x+'px) scale('+ts.x+')'}ty.apply=tp;ts.apply=tp;tp();
   flips.push({fl:fl,ty:ty,ts:ts,tel:tel});
   n.addEventListener('mouseenter',function(){showTip(i)});n.addEventListener('mouseleave',function(){showTip(-1)});
   n.addEventListener('focus',function(){showTip(i);flip(true)});n.addEventListener('blur',function(){showTip(-1)});
   n.addEventListener('click',function(e){if(it.onClick){e.preventDefault();it.onClick(e,n)}});
   box.appendChild(n)});
  function flip(v){hovered=v;flips.forEach(function(f,i){f.fl.to(v?180:0,{duration:.8,stiffness:120,damping:15},null,i*.08)})}
  function showTip(i){tip=i;flips.forEach(function(f,k){var on=i===k&&hovered;f.tel.style.transition='opacity .2s ease-out';f.tel.style.opacity=on?1:0;f.ty.to(on?-50:10,{stiffness:400,damping:30});f.ts.to(on?1:.8,{stiffness:400,damping:30})})}
  box.addEventListener('mouseenter',function(){flip(true)});
  box.addEventListener('mouseleave',function(){flip(false);showTip(-1)});
  box.addEventListener('focusout',function(e){if(!box.contains(e.relatedTarget)){flip(false);showTip(-1)}});
  /* touch has no hover: the first tap flips the tiles, the next tap activates a tile */
  box.addEventListener('pointerdown',function(e){if(e.pointerType==='touch'&&!hovered){box._first=true;flip(true)}else box._first=false});
  box.addEventListener('click',function(e){if(box._first){e.preventDefault();e.stopPropagation();box._first=false}},true);
  document.addEventListener('pointerdown',function away(e){if(!root.isConnected){document.removeEventListener('pointerdown',away);return}if(hovered&&e.pointerType==='touch'&&!box.contains(e.target)){flip(false);showTip(-1)}});
  return {flip:flip};
 }

 /* =================================================================
    CreepyButton  (creepy-button.tsx)
    ================================================================= */
 function creepyButton(root,o){
  var btn=h('button',{class:'creepy',type:'button'});
  btn.innerHTML='<span class="cr-eyes" aria-hidden="true"><span class="cr-eye"><span class="cr-pupil"></span></span><span class="cr-eye"><span class="cr-pupil"></span></span></span><span class="cr-cover">'+o.label+'</span><span class="cr-ph" aria-hidden="true">'+o.label+'</span>';
  if(o.sec)btn.setAttribute('data-sec',o.sec);if(o.className)btn.className+=' '+o.className;
  root.appendChild(btn);
  var eyes=btn.querySelector('.cr-eyes'),pupils=[].slice.call(btn.querySelectorAll('.cr-pupil')),cover=btn.querySelector('.cr-cover'),eyeEls=[].slice.call(btn.querySelectorAll('.cr-eye'));
  var rot=new Anim(0,function(v){cover.style.transform='rotate('+v+'deg)'});
  function look(cx,cy){var r=eyes.getBoundingClientRect(),dx=cx-(r.left+r.width/2),dy=cy-(r.top+r.height/2),ang=Math.atan2(-dy,dx)+Math.PI/2,d=Math.hypot(dx,dy),x=Math.sin(ang)*Math.min(d,180)/180,y=Math.cos(ang)*Math.min(d,75)/75;
   pupils.forEach(function(p){p.style.transform='translate(calc(-50% + '+x*50+'%), calc(-50% + '+y*50+'%))'})}
  function reset(){pupils.forEach(function(p){p.style.transform='translate(-50%, -50%)'});rot.to(0,{stiffness:300,damping:20,mass:.8})}
  btn.addEventListener('mousemove',function(e){look(e.clientX,e.clientY);rot.to(-12,{stiffness:300,damping:20,mass:.8})});
  btn.addEventListener('touchmove',function(e){var t=e.touches[0];if(t)look(t.clientX,t.clientY)},{passive:true});
  btn.addEventListener('mouseleave',reset);
  btn.addEventListener('focus',function(){if(btn.matches(':focus-visible'))rot.to(-12,{stiffness:300,damping:20,mass:.8})});btn.addEventListener('blur',function(){rot.to(0,{stiffness:300,damping:20,mass:.8})});
  /* blink: height 0.75em -> 0.75em -> 0 -> 0.75em, times [0,.92,.96,1], 3s linear infinite */
  var t0=performance.now();(function loop(now){if(!btn.isConnected)return;if(!reduce){var p=((now-t0)/3000)%1,k=p<.92?1:p<.96?1-(p-.92)/.04:(p-.96)/.04;eyeEls.forEach(function(e){e.style.height=(.75*k).toFixed(3)+'em'})}requestAnimationFrame(loop)})(t0);
  return {el:btn};
 }
  /* =================================================================
    ExpandableBentoGrid  (expandable-bento-grid.tsx)
    items: {id,title,subtitle,description,content(HTML),icon(HTML)}.
    Structure copied from the component: card grid -> fixed overlay (fade) + expanded card (shared-element
    "layout" transition from the card's box to the expanded box), X button, Escape, outside click, body scroll lock.
    ================================================================= */
 function expandableBento(root,o){
  var items=o.items,active=null,uid='bg'+Math.floor(Math.random()*1e6);
  var EASE='cubic-bezier(.4,0,.1,1)',DUR=450;
  root.classList.add('xb');
  var ul=h('ul',{class:'xb-grid'});
  items.forEach(function(it){
   var card=h('li',{class:'xb-card',tabindex:'0',role:'button','aria-haspopup':'dialog','aria-label':'Open certificate: '+it.title,'data-id':it.id},
    '<div class="xb-row"><div class="xb-img">'+(it.icon||'')+'</div><div class="xb-txt"><h3>'+esc(it.title)+'</h3><p>'+esc(it.subtitle||'')+'</p></div></div>');
   card.addEventListener('click',function(){open(it,card)});
   card.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(it,card)}});
   ul.appendChild(card)});
  root.appendChild(ul);
  function flip(el,from,to,done){
   if(reduce){done&&done();return}
   var dx=from.left-to.left,dy=from.top-to.top,sx=from.width/to.width,sy=from.height/to.height;
   var a=el.animate([{transformOrigin:'0 0',transform:'translate('+dx+'px,'+dy+'px) scale('+sx+','+sy+')'},{transformOrigin:'0 0',transform:'none'}],{duration:DUR,easing:EASE});
   a.onfinish=function(){done&&done()}}
  var overlay,wrap,prevFocus,keyH,lastCard;
  function open(it,card){
   if(active)return;active=it;lastCard=card;prevFocus=document.activeElement;
   var first=card.getBoundingClientRect();
   overlay=h('div',{class:'xb-ov'});
   wrap=h('div',{class:'xb-wrap'},
    '<button type="button" class="xb-x" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>'+
    '<div class="xb-exp" role="dialog" aria-modal="true" aria-labelledby="'+uid+'-t"><div class="xb-head"><div class="xb-hico">'+(it.icon||'')+'</div></div><div class="xb-in"><div class="xb-hd"><div><h3 id="'+uid+'-t">'+esc(it.title)+'</h3><p>'+esc(it.description||'')+'</p></div></div><div class="xb-body">'+it.content+'</div></div></div>');
   document.body.appendChild(overlay);document.body.appendChild(wrap);
   document.body.style.overflow='hidden';
   var exp=wrap.querySelector('.xb-exp'),inn=wrap.querySelector('.xb-in');
   card.style.visibility='hidden';
   var last=exp.getBoundingClientRect();
   if(!reduce){overlay.animate([{opacity:0},{opacity:1}],{duration:200,fill:'forwards'});inn.animate([{opacity:0},{opacity:0,offset:.3},{opacity:1}],{duration:DUR+80});flip(exp,first,last)}
   wrap.querySelector('.xb-x').addEventListener('click',close);
   overlay.addEventListener('click',close);
   wrap.addEventListener('mousedown',function(e){if(!exp.contains(e.target)&&e.target!==wrap.querySelector('.xb-x')&&!wrap.querySelector('.xb-x').contains(e.target))close()});
   keyH=function(e){if(e.key==='Escape')close();else if(e.key==='Tab'){var f=wrap.querySelectorAll('button,a[href]');if(!f.length)return;var a=document.activeElement;if(e.shiftKey&&a===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}}};
   document.addEventListener('keydown',keyH);
   wrap.querySelector('.xb-x').focus({preventScroll:true})}
  function close(){
   if(!active)return;var it=active;active=null;document.removeEventListener('keydown',keyH);
   var exp=wrap.querySelector('.xb-exp'),inn=wrap.querySelector('.xb-in'),card=lastCard,w=wrap,ov=overlay;
   var to=card.getBoundingClientRect(),from=exp.getBoundingClientRect();
   function fin(){card.style.visibility='';w.remove();ov.remove();document.body.style.overflow='';prevFocus&&prevFocus.focus&&prevFocus.focus({preventScroll:true})}
   if(reduce){fin();return}
   w.querySelector('.xb-x').style.opacity=0;inn.animate([{opacity:1},{opacity:0}],{duration:120,fill:'forwards'});
   ov.animate([{opacity:1},{opacity:0}],{duration:DUR,fill:'forwards'});
   var dx=to.left-from.left,dy=to.top-from.top,sx=to.width/from.width,sy=to.height/from.height;
   var a=exp.animate([{transformOrigin:'0 0',transform:'none'},{transformOrigin:'0 0',transform:'translate('+dx+'px,'+dy+'px) scale('+sx+','+sy+')'}],{duration:DUR,easing:EASE,fill:'forwards'});
   a.onfinish=fin}
  return {open:open,close:close};
 }
 return {expandableBento:expandableBento,gooeySearch:gooeySearch,spotlightNav:spotlightNav,socialFlip:socialFlip,creepyButton:creepyButton};
})();


/* =====================================================================
   <ProjectCarousel /> · variant: wave (project-wave) · DOM + CSS
   ProjectCarousel.mount(rootEl, { items:[{id,title,who,cat,sum,m,href,cover,n,big}], resolve:fn, onOpen:fn })
   ===================================================================== */
var ProjectCarousel=(function(){
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function mount(root,o){
  var items=o.items,NP=items.length,res=o.resolve||function(x){return x};
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.innerHTML=
   '<div class="pc-bg" aria-hidden="true"><div class="pc-g pc-g1"></div><div class="pc-g pc-g2"></div><div class="pc-vls"></div><div class="pc-big" data-big="a"></div><div class="pc-big" data-big="b"></div></div>'+
   '<div class="pc-stage" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Project case studies"><div class="pc-track">'+
   items.map(function(p,i){return '<a class="pc-card" data-i="'+i+'" href="'+p.href+'" aria-label="'+esc(p.title)+' ('+(i+1)+' of '+NP+')"><div class="pc-hd"><div class="pc-av">SB</div><div><b>Sejal Bankey</b><span>'+esc(p.who)+'</span></div><div class="pc-no">'+p.n+'</div></div><div class="pc-img"><img loading="lazy" decoding="async" draggable="false" src="'+esc(res(p.cover))+'" alt="Cover of the '+esc(p.short||p.title)+' case study"></div><div class="pc-tt">'+esc(p.title)+'</div><div class="pc-sm">'+esc(p.sum)+'</div><div class="pc-mt">'+p.m.map(function(x){return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join('')+'</div><div class="pc-ft"><em>'+esc(p.cat)+'</em><i>View case study →</i></div></a>'}).join('')+
   '</div><div class="pc-sr" aria-live="polite"></div></div>'+
   '<div class="pc-ui"><button class="pc-btn" type="button" data-a="prev" aria-label="Previous project">←</button><div class="pc-dots" role="tablist" aria-label="Choose project">'+items.map(function(p,i){return '<button type="button" role="tab" data-d="'+i+'" aria-label="Show '+esc(p.short||p.title)+'"><u></u></button>'}).join('')+'</div><button class="pc-btn" type="button" data-a="next" aria-label="Next project">→</button><button class="pc-btn pc-orient" type="button" data-a="orient" aria-pressed="false" aria-label="Switch to vertical layout" title="Horizontal / vertical"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/></svg></button><span class="pc-hint">Drag · Swipe · Scroll sideways · ← →</span></div>';
  var stage=root.querySelector('.pc-stage'),cards=[].slice.call(root.querySelectorAll('.pc-card')),dots=[].slice.call(root.querySelectorAll('.pc-dots button')),
      live=root.querySelector('.pc-sr'),bA=root.querySelector('[data-big=a]'),bB=root.querySelector('[data-big=b]'),vls=root.querySelector('.pc-vls'),ob=root.querySelector('.pc-orient'),lines=[];
  [12,28,45,62,78,94].forEach(function(x){var l=document.createElement('div');l.className='pc-vl';l.style.left=x+'%';l.innerHTML='<i></i>';vls.appendChild(l);lines.push(l.firstChild)});
  var pos=0,target=0,vel=0,last=performance.now(),W=500,Wh=500,Wv=400,orient=0,orientT=0,drag=null,hover=false,vis=true,lastAct=0,timer=0,PERIOD=4200,announced=-1,moved=0,hv=cards.map(function(){return 0}),hoverIdx=-1;
  function wrap(d){return ((d+NP/2)%NP+NP)%NP-NP/2}
  function size(){var sw=root.clientWidth;Wh=sw<700?Math.min(sw*.78,400):Math.min(sw*.34,500);Wv=Math.min(Wh,(innerHeight*.86/1.75)/1.22);}
  size();addEventListener('resize',size);
  new IntersectionObserver(function(es){vis=es[0].isIntersecting},{threshold:.1}).observe(root);
  function go(n){target=n;lastAct=performance.now();timer=0}
  function cur(){return ((Math.round(target)%NP)+NP)%NP}
  function setOrient(v){orientT=v;ob.setAttribute('aria-pressed',v?'true':'false');ob.setAttribute('aria-label',v?'Switch to horizontal layout':'Switch to vertical layout');root.classList.toggle('is-vertical',!!v);lastAct=performance.now()}
  root.addEventListener('click',function(e){var b=e.target.closest('[data-a],[data-d]');if(!b)return;var a=b.getAttribute('data-a');
   if(a==='prev')go(Math.round(target)-1);else if(a==='next')go(Math.round(target)+1);else if(a==='orient')setOrient(orientT?0:1);
   else if(b.hasAttribute('data-d')){var i=+b.getAttribute('data-d');go(Math.round(target)+wrap(i-Math.round(target)))}});
  stage.addEventListener('keydown',function(e){var fwd=orientT?'ArrowDown':'ArrowRight',back=orientT?'ArrowUp':'ArrowLeft';
   if(e.key===fwd||e.key==='ArrowRight'&&!orientT){e.preventDefault();go(Math.round(target)+1)}else if(e.key===back||e.key==='ArrowLeft'&&!orientT){e.preventDefault();go(Math.round(target)-1)}
   else if(e.key==='Home'){go(Math.round(target)+wrap(0-Math.round(target)))}else if(e.key==='Enter'&&e.target===stage){cards[cur()].click()}});
  root.addEventListener('mouseenter',function(){hover=true});root.addEventListener('mouseleave',function(){hover=false;hoverIdx=-1});
  root.addEventListener('focusin',function(){hover=true});root.addEventListener('focusout',function(){hover=false});
  cards.forEach(function(c,i){c.addEventListener('pointerenter',function(ev){if(ev.pointerType==='mouse')hoverIdx=i});c.addEventListener('pointerleave',function(){if(hoverIdx===i)hoverIdx=-1});c.addEventListener('dragstart',function(e){e.preventDefault()})});
  function unit(){return W*1.08*(orient>.5?1.1:1)}
  function axis(e){return orient>.5?e.clientY:e.clientX}
  stage.addEventListener('pointerdown',function(e){if(e.button>0)return;var ax=axis(e);drag={a:ax,p:pos,la:ax,lt:performance.now(),v:0};moved=0;vel=0;lastAct=performance.now()});
  addEventListener('pointermove',function(e){if(!drag)return;var ax=axis(e),dx=ax-drag.a;moved=Math.max(moved,Math.abs(dx));if(moved>6)stage.classList.add('drag');var now=performance.now(),dt=Math.max(1,now-drag.lt);drag.v=(drag.la-ax)/dt/unit()*1000;drag.la=ax;drag.lt=now;pos=target=drag.p-dx/unit();lastAct=now},{passive:true});
  function up(){if(!drag)return;var v=drag.v;drag=null;stage.classList.remove('drag');if(moved>6){target=Math.round(pos+Math.max(-1,Math.min(1,v*.35)));lastAct=performance.now()}}
  addEventListener('pointerup',up);addEventListener('pointercancel',up);
  stage.addEventListener('click',function(e){var c=e.target.closest('.pc-card');if(moved>6){e.preventDefault();moved=0;return}if(!c){var st=document.elementsFromPoint(e.clientX,e.clientY);for(var k=0;k<st.length&&!c;k++)if(st[k].classList&&st[k].classList.contains('pc-card'))c=st[k]}if(!c)return;e.preventDefault();var i=+c.getAttribute('data-i');if(o.onOpen)o.onOpen(items[i],e);else if(items[i]&&items[i].href)location.hash=items[i].href.replace(/^.*#/,'#')});
  var wacc=0,wt=0;
  stage.addEventListener('wheel',function(e){var h=Math.abs(e.deltaX)>Math.abs(e.deltaY);if(!h)return;e.preventDefault();wacc+=e.deltaX;clearTimeout(wt);wt=setTimeout(function(){wacc=0},160);if(Math.abs(wacc)>70){go(Math.round(target)+(wacc>0?1:-1));wacc=0}},{passive:false});
  function frame(now){
   if(!root.isConnected)return;
   var dt=Math.min(.05,(now-last)/1000);last=now;
   var ko=reduce?1:1-Math.exp(-dt*6);orient+=(orientT-orient)*ko;if(Math.abs(orientT-orient)<.001)orient=orientT;
   W=Wh+(Wv-Wh)*orient;root.style.setProperty('--W',W.toFixed(1)+'px');
   var H=W*1.22,sh=W*1.3+110,sv=H*1.75;stage.style.height=(sh+(sv-sh)*orient).toFixed(0)+'px';
   if(!reduce&&vis&&!hover&&!drag&&now-lastAct>PERIOD*1.4){timer+=dt*1000;if(timer>=PERIOD){timer=0;target=Math.round(target)+1}}
   if(!drag){var np=pos+(target-pos)*(reduce?1:1-Math.exp(-dt*7.5));vel=(np-pos)/Math.max(dt,.001);pos=np;if(Math.abs(target-pos)<.0004){pos=target;vel=0}}
   var sp=Math.min(1,Math.abs(vel)/3.2);
   cards.forEach(function(c,i){
    var d=wrap(i-pos),a=Math.abs(d),sc=1-.3*Math.min(a,1.15),ax=a<1?Math.pow(a,.9):1+(a-1)*.6;
    hv[i]+=((hoverIdx===i&&a<1.5?1:0)-hv[i])*(reduce?1:1-Math.exp(-dt*10));var h=hv[i];
    var along=Math.sign(d)*ax; /* wave: position along axis, offset across axis follows a sine */
    var wave=Math.sin(d*1.15)*W*.13;
    var xH=along*W*1.08,yH=wave+a*W*.02, xV=-wave*1.1, yV=along*H*.72;
    var x=xH+(xV-xH)*orient,y=yH+(yV-yH)*orient;
    var z=-Math.min(a,1.3)*W*.42+h*W*.22,ry=(-d*9)*(1-orient)*(1-h*.7),rx=(d*7)*orient*(1-h*.7);
    var hold=a<.5?1+.02*Math.sin(now/1800):1,op=a>1.6?0:a>1.1?1-(a-1.1)/.5:1;
    c.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,'+z.toFixed(1)+'px) rotateY('+ry.toFixed(2)+'deg) rotateX('+rx.toFixed(2)+'deg) scale('+(sc*hold*(1+.05*h)).toFixed(4)+')';
    c.style.opacity=op.toFixed(3);c.style.zIndex=Math.round(100-a*10+h*20);
    c.style.filter='brightness('+(1-.5*Math.min(a,1)*(1-h*.6)).toFixed(3)+')'+(sp>.05?' blur('+(sp*1.1*Math.min(a+.3,1)).toFixed(2)+'px)':'');
    c.style.boxShadow='0 '+(30+a*20).toFixed(0)+'px '+(70+a*30).toFixed(0)+'px -24px rgba(0,0,0,.85),0 8px 24px -8px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.06)';
    var im=c.querySelector('img');if(im)im.style.transform='translate('+(-d*W*.06*(1-orient)).toFixed(1)+'px,'+(-d*W*.04*orient).toFixed(1)+'px) scale('+(1.04+.03*Math.sin(now/2400)*(a<.6?1:0)).toFixed(4)+')';
    c.tabIndex=a<.5?0:-1;c.setAttribute('aria-hidden',a>1.2?'true':'false');c.style.pointerEvents=op<.2?'none':'auto'});
   var fl=Math.floor(pos),fr=pos-fl,i0=((fl%NP)+NP)%NP,i1=(i0+1)%NP;
   bA.textContent=items[i0].big;bB.textContent=items[i1].big;bA.style.opacity=(1-fr).toFixed(3);bB.style.opacity=fr.toFixed(3);
   bA.style.transform='translate3d('+(-fr*240).toFixed(1)+'px,-50%,0)';bB.style.transform='translate3d('+((1-fr)*240).toFixed(1)+'px,-50%,0)';
   lines.forEach(function(l,i){var y=((now/1000*60*(1+i*.15)+i*340)%1300)-260;l.style.transform='translateY('+y.toFixed(1)+'px)'});
   var c=cur();dots.forEach(function(b,i){b.classList.toggle('on',i===c);b.setAttribute('aria-selected',i===c);b.firstChild.style.transform='scaleX('+(i===c?(hover||drag||reduce?1:Math.min(1,.15+timer/PERIOD)):0)+')'});
   if(c!==announced){announced=c;live.textContent='Project '+(c+1)+' of '+NP+': '+items[c].title}
   requestAnimationFrame(frame)}
  requestAnimationFrame(frame);
  return {go:go,setOrientation:setOrient};
 }
 return {mount:mount};
})();

var CharFollow=(function(){
function mount(host,o){var src=o.src;


var cv=document.createElement('canvas');cv.width=768;cv.height=1024;cv.setAttribute('role','img');cv.setAttribute('aria-label','Illustrated portrait of Sejal Bankey; her head and eyes follow your cursor');host.appendChild(cv);var g=cv.getContext('2d'),S=2,W=384,H=512;
var img=new Image(),ready=false;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
// head layer: everything above the neckline, feathered into the body
var hd=document.createElement('canvas');hd.width=W*S;hd.height=H*S;
var EYES=[{x:136,y:215,r:11,cx:134,cy:215,rx:17,ry:8.5,rot:0},{x:202,y:205,r:11.5,cx:206,cy:205,rx:17,ry:10,rot:-.25}];
var SCL='#efe5df',PIV={x:192,y:340};
img.onload=function(){
  var h=hd.getContext('2d');h.scale(S,S);h.drawImage(img,0,0,W,H);
  h.globalCompositeOperation='destination-in';
  var gr=h.createLinearGradient(0,300,0,375);gr.addColorStop(0,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');
  h.fillStyle=gr;h.fillRect(0,0,W,H);ready=true;};
img.src=src;
// state: target (cursor) -> eyes (fast) -> head (slow)
var tgt={x:0,y:0},eye={x:0,y:0},head={x:0,y:0},last=0,idle=1,seqT=0;
var SEQ=[[0,0],[0,-1],[.7,-.7],[1,0],[.7,.7],[0,1],[-.7,.7],[-1,0],[-.7,-.7],[0,0]];
function aim(e){var r=cv.getBoundingClientRect();
  var cx=r.left+r.width*.5,cy=r.top+r.height*.42,m=Math.max(innerWidth,innerHeight)*.38;
  var x=(e.clientX-cx)/m,y=(e.clientY-cy)/m,d=Math.hypot(x,y);if(d>1){x/=d;y/=d}
  tgt.x=x;tgt.y=y;last=performance.now();idle=0}
addEventListener('pointermove',aim,{passive:true});
addEventListener('pointerdown',aim,{passive:true});
addEventListener('pointerleave',function(){last=performance.now()-1500});
function ease(a,b,k){return a+(b-a)*k}
function draw(){
  if(!ready)return;
  g.setTransform(S,0,0,S,0,0);g.clearRect(0,0,W,H);
  g.drawImage(img,0,0,W,H);                               // shoulders stay put
  var hx=head.x,hy=head.y;
  g.save();
  g.translate(PIV.x+hx*9,PIV.y+hy*7);g.rotate(hx*.055);g.scale(1-.018*Math.abs(hx),1+hy*.012);g.translate(-PIV.x,-PIV.y);
  g.clearRect(0,0,W,300);                                 // hide the static head under the moving one
  g.drawImage(hd,0,0,W,H);
  // eyes lead: iris slides inside the eye opening
  for(var i=0;i<2;i++){var E=EYES[i];
    g.save();g.beginPath();g.ellipse(E.cx,E.cy,E.rx,E.ry,E.rot,0,6.2832);g.clip();
    g.fillStyle=SCL;g.fillRect(E.cx-E.rx-2,E.cy-E.ry-2,E.rx*2+4,E.ry*2+4);
    var dx=Math.max(-1,Math.min(1,eye.x-head.x*.6))*5.5,dy=Math.max(-1,Math.min(1,eye.y-head.y*.6))*2.6;
    g.beginPath();g.arc(E.x+dx,E.y+dy,E.r+.5,0,6.2832);g.clip();
    g.drawImage(img,E.x-E.r-1,E.y-E.r-1,E.r*2+2,E.r*2+2,E.x+dx-E.r-1,E.y+dy-E.r-1,E.r*2+2,E.r*2+2);
    g.restore();}
  g.restore();
}
var t0=performance.now();
function tick(t){
  if(!document.body.contains(cv)){removeEventListener('pointermove',aim);removeEventListener('pointerdown',aim);return}
  var dt=Math.min(50,t-(tick.p||t));tick.p=t;
  if(t-last>2500){ // idle: sweep centre → up → upper-right → right → … → centre
    idle=1;seqT+=dt/1100;var i=Math.floor(seqT)%SEQ.length,j=(i+1)%SEQ.length,f=seqT%1;
    f=f<.55?0:(f-.55)/.45;f=f*f*(3-2*f);tgt.x=ease(SEQ[i][0],SEQ[j][0],f);tgt.y=ease(SEQ[i][1],SEQ[j][1],f);}
  var ke=1-Math.pow(1-.22,dt/16.7),kh=1-Math.pow(1-.07,dt/16.7);
  if(RM){eye.x=eye.y=head.x=head.y=0}else{
    eye.x=ease(eye.x,tgt.x,ke);eye.y=ease(eye.y,tgt.y,ke);
    head.x=ease(head.x,tgt.x,kh);head.y=ease(head.y,tgt.y,kh);}
  draw();requestAnimationFrame(tick);}
requestAnimationFrame(tick);
window.__set=function(x,y){last=performance.now()+1e9;tgt.x=x;tgt.y=y;eye.x=head.x=x;eye.y=head.y=y};

}
return {mount:mount};})();

/* Aapke Lawyer — full case study page (Servodel Solutions Pvt. Ltd.). Built only from the supplied app screens and the project brief:
   no research, metrics, testing or feedback is claimed. Missing material is marked as a placeholder. Uses cases/aapke/*.webp (genuine screen crops). */
var APKC=(function(){
 var A,esc,pad,ARROW,internLinks;
 function im(n,alt,cls){return '<img class="'+(cls||'')+'" src="'+A('cases/aapke/'+n+'.webp')+'" alt="'+esc(alt)+'" decoding="async">'}
 function ph(n,alt,zoom){return '<div class="ac-ph"><img'+(zoom?' class="in-zoom"':'')+' src="'+A('cases/aapke/'+n+'.webp')+'" alt="'+esc(alt)+'" decoding="async"></div>'}
 function sec(i,t,body,cls){return '<section class="ac-sec '+(cls||'')+'" aria-labelledby="ac-h'+i+'"><div class="wrap"><div class="ac-hd rv"><div class="eyebrow"><b>'+pad(i)+'</b> / 11</div><h2 id="ac-h'+i+'">'+t+'</h2></div>'+body+'</div></section>'}
 var SCR={
  Client:[['g-c-splash','Splash','A single call to action on a full-bleed legal backdrop keeps the first step unmistakable: “Get started”.'],
   ['g-c-role','Role selection','The Client / Advocate switch is a two-button pair; the selected role turns solid white so the choice reads at a glance.'],
   ['g-c-login','Login','Email and password sit in one translucent card, with Apple and Google sign-in below a clear “OR” divider.'],
   ['g-c-register','Register','A long form is split into labelled fields with an OTP step, and the primary action stays disabled until the form is complete.'],
   ['g-c-register2','Register, filled in','The filled state shows the form with realistic values, so validation and spacing can be judged with real content.'],
   ['g-c-home','Client home','A greeting, a large hero card and four tool tiles sit above a four-item bottom bar: Home, Subscription, Case Status, Profile.']],
  Advocate:[['g-a-role','Role selection','Same entry screen as the Client path, now with Advocate selected, so both users start from one consistent place.'],
   ['g-a-login','Login','The login pattern is shared with the Client journey, so the two roles feel like one product.'],
   ['g-a-register','Register','The Advocate form adds professional fields: bio, Bar Council ID, area of expertise, experience, office address, availability by weekday and court of practice.'],
   ['g-a-home','Advocate home','A profile card with ratings and a helpful review leads the screen, followed by the same four tool tiles and bottom bar.']]};
 function row(role){return '<div class="ac-row"><div class="ac-rowh rv"><h3>'+role+' journey</h3><span>'+SCR[role].length+' screens</span></div><div class="ac-scroll" tabindex="0" role="group" aria-label="'+role+' screens, scroll sideways">'+SCR[role].map(function(s,i){return '<figure class="ac-card rv" style="--d:'+(i*70)+'ms">'+ph(s[0],'Aapke Lawyer '+role+' '+s[1]+' screen',1)+'<figcaption><b>'+pad(i+1)+' · '+esc(s[1])+'</b><span>'+esc(s[2])+'</span></figcaption></figure>'}).join('')+'</div></div>'}
 function node(img,label,state,cls){return '<li class="ac-n '+(cls||'')+'">'+(img?'<div class="ac-nt">'+im(img,label+' screen')+'</div>':'<div class="ac-nt ac-none"><span>Screen not supplied</span></div>')+'<b>'+esc(label)+'</b><em class="'+(state?'ok':'pr')+'">'+(state?'Confirmed in supplied screens':'Proposed, no screen supplied')+'</em></li>'}
 var MOD=[
  ['Search Advocate','Helps a client find and connect with a suitable advocate.','Named in the product brief. No screen was supplied.',0],
  ['Research (Bare Acts)','Gives access to Bare Acts, the text of statutes, inside the app.','Tile shown on both home screens.',1],
  ['Judgements','An entry point to legal judgements.','Tile shown on both home screens.',1],
  ['AI Legal Research','An entry point to AI-assisted legal research.','Tile shown on both home screens.',1],
  ['Document Drafting','Supports preparing legal documents.','Tile shown on both home screens.',1],
  ['Cases & Practice Management','Organises cases and practice-related work for advocates.','“Case Status” appears in the bottom bar. No screen was supplied.',0]];
 var STG=[['Understand','Product context, users and requirements.','discover'],['Research','Review available references and identify design opportunities.','caseStudy'],['Define','Organise user needs, priorities and product flows.','define'],['Structure','Create the information architecture and wireframes.','structure'],['Design','Develop the visual interface and high-fidelity screens.','visualUI'],['Refine','Review consistency, usability and screen interactions.','refine']];
 function html(p,H){
 A=H.A;esc=H.esc;pad=H.pad;ARROW=H.ARROW;internLinks=H.internLinks;
  var L=p.links;
  var hero='<header class="ac-hero"><div class="wrap ac-hw"><div class="ac-ht"><a class="back" href="#/" data-back="internship">← Internship Experience</a><div class="eyebrow ac-in"><b>01</b> / Servodel Solutions Pvt. Ltd. · UI/UX Designer</div><h1 class="ac-in" style="--d:80ms">Aapke Lawyer</h1><p class="ac-big ac-in" style="--d:160ms">Making Legal Assistance More Accessible Through Thoughtful UX</p><p class="ac-lead ac-in" style="--d:240ms">Aapke Lawyer is a legal-tech mobile app that brings advocate discovery, legal research tools, document drafting and practice management into one place, with separate journeys for Clients and Advocates.</p><dl class="ac-meta ac-in" style="--d:320ms"><div><dt>Role</dt><dd>UI/UX Designer</dd></div><div><dt>Company</dt><dd>Servodel Solutions Pvt. Ltd.</dd></div><div><dt>Duration</dt><dd>3 months</dd></div><div><dt>Category</dt><dd>Legal-tech mobile application</dd></div></dl><div class="proto-act ac-in" style="--d:400ms">'+internLinks(p,false)+'</div></div><div class="ac-hv" aria-hidden="false"><div class="ac-fan"><div class="ac-p p1">'+im('g-c-role','Aapke Lawyer role selection screen')+'</div><div class="ac-p p2">'+im('g-c-home','Aapke Lawyer client home screen')+'</div><div class="ac-p p3">'+im('g-a-home','Aapke Lawyer advocate home screen')+'</div></div></div></div></header>';
  var s2=sec(2,'Project overview','<div class="ac-two"><div class="rv"><p class="ac-p1">Aapke Lawyer serves two groups: <b>Clients</b> looking for legal help and <b>Advocates</b> who practise law. The product direction combines a marketplace, where clients find advocates, with a legal workspace of research, drafting and case tools.</p><p class="ac-p1">I worked on it as a UI/UX Designer over three months at Servodel Solutions Pvt. Ltd., designing the interface and the connected screen flows for both user types.</p></div><div class="ac-pair rv"><figure>'+ph('g-c-role','Client role selection screen')+'<figcaption>Client</figcaption></figure><figure class="off">'+ph('g-a-role','Advocate role selection screen')+'<figcaption>Advocate</figcaption></figure></div></div>');
  var PR=['Helping clients discover and connect with suitable advocates.','Making legal information and research tools easier to access.','Organizing legal drafting and practice-related workflows.','Creating distinct experiences for clients and advocates.'];
  var s3=sec(3,'The problem','<p class="ac-note rv">These are product design challenges, not verified research findings.</p><ol class="ac-prob">'+PR.map(function(t,i){return '<li class="rv" style="--d:'+(i*80)+'ms"><span>'+pad(i+1)+'</span><p>'+t+'</p></li>'}).join('')+'</ol>');
  var GO=['Simplify client onboarding and advocate discovery.','Make the Client and Advocate entry points clear.','Improve navigation across the legal tools.','Make complex legal workflows easier to understand.','Build a consistent, professional, trustworthy interface.'];
  var s4=sec(4,'Project goals','<ul class="ac-goals">'+GO.map(function(t,i){return '<li class="rv" style="--d:'+(i*70)+'ms"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span>'+t+'</span></li>'}).join('')+'</ul>');
  var s5=sec(5,'My design process','<div class="ac-proc">'+STG.map(function(s,i){return '<div class="ac-st rv" style="--d:'+(i*80)+'ms"><div class="ac-ill" role="img" aria-label="Illustration for the '+s[0]+' stage">'+ILLUS[s[2]]+'</div><div class="ac-sn">'+pad(i+1)+'</div><h3>'+s[0]+'</h3><p>'+s[1]+'</p></div>'}).join('')+'</div><p class="ac-note rv">This describes how I approached the work. No interviews, usability tests or other research activities are claimed.</p>');
  var cf=[['g-c-splash','Splash',1],['g-c-role','Client selection',1],['g-c-login','Login',1],['g-c-register','Register',1]],af=[['g-a-role','Advocate selection',1],['g-a-login','Login',1],['g-a-register','Register',1],['g-a-home','Advocate workspace',1]];
  var s6=sec(6,'User types and user flows','<div class="ac-fl rv"><h3>Client flow</h3><ol class="ac-rail">'+node('g-c-splash','Welcome',1)+node('g-c-role','Client selection',1)+node('g-c-login','Login',1)+node('g-c-register','Register',1)+node('','Find an Advocate',0)+node('','Review available information',0)+node('g-c-home','Client home',1)+'</ol><p class="ac-fnote">Submitting a request or continuing the connection flow is the intended next step; no screens for it were supplied.</p></div><div class="ac-fl rv"><h3>Advocate flow</h3><ol class="ac-rail">'+node('g-a-role','Welcome and Advocate selection',1)+node('g-a-login','Login',1)+node('g-a-register','Register',1)+node('g-a-home','Advocate workspace',1)+node('','Legal tools and practice management',0)+'</ol><p class="ac-fnote">The home screen shows the tool entry points; the screens behind them were not supplied.</p></div>');
  var s7=sec(7,'Information architecture and key features','<div class="ac-mods">'+MOD.map(function(m,i){return '<div class="ac-mod rv'+(m[4]?' '+m[4]:'')+'" style="--d:'+(i*70)+'ms"><span class="ac-mn">'+pad(i+1)+'</span><h3>'+esc(m[0])+'</h3><p>'+esc(m[1])+'</p><em class="'+(m[3]?'ok':'pr')+'">'+esc(m[2])+'</em></div>'}).join('')+'</div><div class="ac-tiles rv">'+im('d-tiles','Close-up of the four tool tiles on the home screen','in-zoom')+'<p>The four tool tiles as shown on the home screen. They are the visible entry points to the modules above.</p></div><p class="ac-note rv">Module descriptions come from the product brief and the labels in the screens. No feature has been independently tested or validated.</p>');
  var HOT=[[62,11,'Greeting and a clear page title set the context.'],[90,31,'Profile card: identity, location, court, experience and ratings in one block.'],[84,55,'A single bold arrow button is the card’s main action.'],[50,78,'Tool tiles use a photo, an icon and a label.'],[50,96,'A four-item bottom bar anchors navigation.']];
  var SW=[['#100001','Deep brown, form and footer areas'],['#CA966C','Warm tan, header gradient'],['#E5C79F','Soft cream, selected and highlight surfaces'],['#37241D','Dark umber, cards']];
  var s8=sec(8,'UI design and visual system','<div class="ac-ui"><div class="ac-anno rv"><div class="ac-an-i">'+im('g-a-home','Annotated Advocate home screen')+HOT.map(function(h,i){return '<button type="button" class="ac-h" style="left:'+h[0]+'%;top:'+h[1]+'%" data-h="'+i+'" aria-label="Note '+(i+1)+': '+esc(h[2])+'">'+(i+1)+'</button>'}).join('')+'</div></div><div class="ac-notes rv"><p class="ac-p1">Annotations are my observations of the shipped screens. Select a number to read it.</p><ol class="ac-nl">'+HOT.map(function(h,i){return '<li data-n="'+i+'"><b>'+(i+1)+'</b><span>'+esc(h[2])+'</span></li>'}).join('')+'</ol></div></div><div class="ac-det"><figure class="rv">'+im('d-profile','Close-up of the advocate profile card','in-zoom')+'<figcaption><b>Visual hierarchy.</b> Large heading, then a rounded profile card, then tiles. Weight and size lead the eye from greeting to identity to tools.</figcaption></figure><figure class="rv">'+im('d-register','Close-up of the registration form','in-zoom')+'<figcaption><b>Form design.</b> Stacked labels above fields, a bold page title and a bottom call to action that stays disabled until the form is complete.</figcaption></figure><figure class="rv">'+im('d-roles','Close-up of the role selection buttons','in-zoom')+'<figcaption><b>Role selection.</b> Two equal buttons; the selected one turns solid white.</figcaption></figure><figure class="rv">'+im('d-nav','Close-up of the bottom navigation bar','in-zoom')+'<figcaption><b>Navigation.</b> Four items with icons and labels; the active tab is a white pill.</figcaption></figure></div><div class="ac-sw rv"><h3>Colour palette</h3><p class="ac-fnote">Sampled from the screens. Typeface is not named because it cannot be identified from the screenshots.</p><ul>'+SW.map(function(c){return '<li><i style="background:'+c[0]+'"></i><b>'+c[0]+'</b><span>'+c[1]+'</span></li>'}).join('')+'</ul><p class="ac-p1">Card treatment: full-bleed legal photography under a dark brown overlay, with translucent “glass” form cards and large rounded tiles.</p></div>');
  var s9=sec(9,'Final screens and product experience','<p class="ac-p1 rv">The screens below are crops of the real app UI. Click any screen to enlarge it.</p>'+row('Client')+row('Advocate'),'ac-dark');
  var s10=sec(10,'Challenges and learnings','<div class="ac-ch"><div class="rv"><h3>Two users, one product</h3><p>Clients and Advocates share the entry and login screens, then split at registration and on the home screen. The challenge was keeping them recognisably one app while giving each its own content.</p></div><div class="rv"><h3>Many legal tools</h3><p>Four tools sit as tiles on the home screen, with Case Status and Subscription in the bottom bar. Giving each a clear label and equal weight keeps the structure scannable.</p></div><div class="rv"><h3>Complex workflows made approachable</h3><p>Long forms such as Advocate registration are broken into labelled fields, and a gated primary button shows when the form is ready.</p></div></div><div class="in-todo rv"><b>To be added</b><p>Add personal learnings, stakeholder feedback or measured outcomes here if you want them included. None are claimed.</p></div>');
  var s11=sec(11,'Conclusion','<div class="ac-end"><div class="rv"><p class="ac-p1">Three months on Aapke Lawyer at Servodel Solutions Pvt. Ltd. gave me hands-on experience designing a multi-user legal-tech product: two user types, shared patterns, connected flows and a set of legal tools, all in one consistent interface.</p><div class="proto-act"><a class="btn solid back" href="#/" data-back="projects" data-force="1">Back to projects '+ARROW+'</a><a class="btn back" href="#/" data-back="internship" data-force="1">Internship Experience</a></div></div><div class="ac-fan end rv" aria-hidden="true"><div class="ac-p p1">'+im('g-c-login','')+'</div><div class="ac-p p2">'+im('g-c-home','')+'</div><div class="ac-p p3">'+im('g-a-register','')+'</div></div></div>');
  return '<article class="ac">'+hero+s2+s3+s4+s5+s6+s7+s8+s9+s10+s11+'</article>';
 }
 function mount(root){
  var an=root.querySelector('.ac-anno');if(!an)return;
  var hs=[].slice.call(root.querySelectorAll('.ac-h')),ls=[].slice.call(root.querySelectorAll('.ac-nl li'));
  function on(i){hs.forEach(function(h,k){h.classList.toggle('on',k===i)});ls.forEach(function(l,k){l.classList.toggle('on',k===i)})}
  hs.forEach(function(h){var i=+h.dataset.h;h.addEventListener('click',function(){on(i)});h.addEventListener('mouseenter',function(){on(i)});h.addEventListener('focus',function(){on(i)})});
  ls.forEach(function(l,i){l.addEventListener('mouseenter',function(){on(i)});l.addEventListener('click',function(){on(i)})});on(0)}
 return {html:html,mount:mount}})();

var LF_HTML="\n\n<!-- HERO -->\n<section class=\"lf-hero\">\n  <div>\n    <div class=\"lf-eyebrow\">UX case study</div>\n    <h1 style=\"margin-top:16px\">LocalFurnish</h1>\n    <p class=\"lf-tag\">Local furniture makers, online.</p>\n    <p class=\"lf-lede\">Customise a piece, compare quotes from nearby carpenters, and negotiate the price, all in one website.</p>\n    <div class=\"lf-team\"><div><small>Team</small>Sejal Bankey</div><div><small>&nbsp;</small>Sakshi Deokar</div></div>\n    <div class=\"lf-swatches\" aria-hidden=\"true\"><i style=\"background:var(--sheesham)\"></i><i style=\"background:var(--teak)\"></i><i style=\"background:var(--mango)\"></i><i style=\"background:var(--ply)\"></i></div>\n  </div>\n  <div class=\"lf-stage\">\n    <div class=\"lf-shot lf-s1\"><img class=\"in-zoom\" src=\"IMG01\" alt=\"LocalFurnish home screen\" width=\"800\" height=\"907\"></div>\n    <div class=\"lf-shot lf-s2\"><img class=\"in-zoom\" src=\"IMG02\" alt=\"Quote comparison screen\" width=\"800\" height=\"907\"></div>\n  </div>\n</section>\n\n<section style=\"padding-top:0;border-top:0\">\n  <div class=\"lf-eyebrow\" style=\"margin-bottom:12px\">The website at a glance</div>\n  <div class=\"lf-strip\">\n    <figure><div class=\"lf-shot\"><img class=\"in-zoom\" src=\"IMG03\" alt=\"Explore\" width=\"800\" height=\"907\"></div><figcaption>Browse nearby</figcaption></figure>\n    <figure><div class=\"lf-shot\"><img class=\"in-zoom\" src=\"IMG04\" alt=\"Budget step\" width=\"800\" height=\"907\"></div><figcaption>Set a budget</figcaption></figure>\n    <figure><div class=\"lf-shot\"><img class=\"in-zoom\" src=\"IMG05\" alt=\"Material step\" width=\"800\" height=\"907\"></div><figcaption>Pick a material</figcaption></figure>\n    <figure><div class=\"lf-shot\"><img class=\"in-zoom\" src=\"IMG06\" alt=\"Review and price\" width=\"800\" height=\"907\"></div><figcaption>See the price</figcaption></figure>\n    <figure><div class=\"lf-shot\"><img class=\"in-zoom\" src=\"IMG07\" alt=\"My quotes\" width=\"800\" height=\"907\"></div><figcaption>Track quotes</figcaption></figure>\n    <figure><div class=\"lf-shot\"><img class=\"in-zoom\" src=\"IMG08\" alt=\"Chat\" width=\"800\" height=\"907\"></div><figcaption>Chat with the maker</figcaption></figure>\n  </div>\n</section>\n\n<!-- PROBLEM -->\n<section id=\"lf-problem\" data-lfsec=\"problem\">\n  <div class=\"lf-sec-head rv\">\n    <div class=\"lf-eyebrow\">The problem</div>\n    <h2>Great makers are hard to find online.</h2>\n    <p class=\"lf-lede\">Local carpenters sell offline. Online stores sell fixed catalogues. Buyers in smaller cities are stuck in between.</p>\n  </div>\n  <div class=\"lf-sides\">\n    <div class=\"lf-side rv lf-sell\">\n      <div class=\"lf-eyebrow\">Sellers</div><h3>Skilled, but invisible</h3>\n      <ul class=\"lf-mini\">\n        <li><span class=\"lf-ic\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 10h16l-1-5H5l-1 5zM5 10v9h14v-9\"/></svg></span>No online storefront</li>\n        <li><span class=\"lf-ic\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 5h14v10H9l-4 4V5z\"/></svg></span>Prices settled over calls and chats</li>\n        <li><span class=\"lf-ic\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M4 12h16M12 4c3 3 3 13 0 16M12 4c-3 3-3 13 0 16\"/></svg></span>Few customers beyond walk-ins</li>\n      </ul>\n    </div>\n    <div class=\"lf-side rv lf-buy\">\n      <div class=\"lf-eyebrow\">Buyers</div><h3>Want it made for them</h3>\n      <ul class=\"lf-mini\">\n        <li><span class=\"lf-ic\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 17L17 3l4 4L7 21H3v-4zM14 6l4 4\"/></svg></span>Need the right size and wood</li>\n        <li><span class=\"lf-ic\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 3v18M16 7c0-2-2-3-4-3s-4 1-4 3 2 3 4 4 4 2 4 4-2 3-4 3-4-1-4-3\"/></svg></span>Unsure what it will cost</li>\n        <li><span class=\"lf-ic\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/></svg></span>Visit many shops to compare</li>\n      </ul>\n    </div>\n  </div>\n  <div class=\"lf-card rv lf-mt\" style=\"background:var(--dark);color:var(--on-dark);border:0\">\n    <div class=\"lf-eyebrow\" style=\"color:var(--ply)\">What the buyer wants</div>\n    <p style=\"font-family:var(--font-display);font-size:clamp(1.4rem,3.4vw,2.2rem);line-height:1.2;margin-top:10px;text-wrap:balance\">Tell a local maker my size, wood and budget, see the cost, and order with confidence.</p>\n  </div>\n</section>\n\n<!-- RESEARCH -->\n<section id=\"lf-research\" data-lfsec=\"research\">\n  <div class=\"lf-sec-head rv\">\n    <div class=\"lf-eyebrow\">Research</div>\n    <h2>A big market, mostly offline.</h2>\n    <p class=\"lf-lede\">Most furniture is still made and sold by small local players, and the market keeps growing.</p>\n  </div>\n  <div class=\"lf-grid lf-g2\">\n    <div class=\"lf-card rv\">\n      <h3>Who sells it</h3>\n      <div class=\"lf-bar\" role=\"img\" aria-label=\"About 80 percent small and unorganised, about 20 percent organised\"><div class=\"lf-a\">Small and local ~80%</div><div class=\"lf-b\">~20%</div></div>\n      <p class=\"lf-small\" style=\"margin-top:12px\">Four in five sales go through small, unorganised sellers.</p>\n    </div>\n    <div class=\"lf-card rv\">\n      <h3>Market size, USD</h3>\n      <div role=\"img\" aria-label=\"2025 29.27 billion, 2026 31.51 billion, 2031 forecast 45.52 billion\">\n        <div class=\"lf-hb\"><span>2025</span><div class=\"lf-track\"><div class=\"lf-fill\" style=\"width:64.3%\">$29.3B</div></div></div>\n        <div class=\"lf-hb\"><span>2026</span><div class=\"lf-track\"><div class=\"lf-fill\" style=\"width:69.2%\">$31.5B</div></div></div>\n        <div class=\"lf-hb\"><span>2031</span><div class=\"lf-track\"><div class=\"lf-fill\" style=\"width:100%\">$45.5B</div></div></div>\n      </div>\n      <p class=\"lf-small\" style=\"margin-top:12px\">Forecast to grow by about half in six years.</p>\n    </div>\n  </div>\n  <div class=\"lf-card rv lf-mt\" style=\"display:flex;flex-wrap:wrap;gap:12px 32px;align-items:center;justify-content:space-between\">\n    <p style=\"font-weight:500;max-width:46ch\">Price matters most in smaller towns, and offline is still how most people buy.</p>\n    <p class=\"lf-small\" style=\"display:flex;gap:16px;flex-wrap:wrap\">Read more:\n      <a href=\"https://www.ikea.com/in/en/files/pdf/78/62/78623ce0/thought-leadership-paper_full_strategic-roadmap-for-furniture-sector-of-india.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Government furniture roadmap, 2021</a>\n      <a href=\"https://www.mordorintelligence.com/industry-reports/india-furniture-market\" target=\"_blank\" rel=\"noopener noreferrer\">Mordor Intelligence market report</a></p>\n  </div>\n</section>\n\n<!-- AUDIENCE -->\n<section id=\"lf-audience\" data-lfsec=\"audience\">\n  <div class=\"lf-sec-head rv\">\n    <div class=\"lf-eyebrow\">Who it is for</div>\n    <h2>One buyer, one maker.</h2>\n    <p class=\"lf-lede\">Two starting personas, based on our project brief. We have not interviewed users yet.</p>\n  </div>\n  <div class=\"lf-grid lf-g2\">\n    <article class=\"lf-card rv lf-persona\">\n      <header><div class=\"lf-avatar\" style=\"background:var(--teak)\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 11l9-7 9 7M5 10v10h14V10\"/></svg></div><div><h3>Home buyer</h3><span class=\"lf-small\">Smaller city</span></div></header>\n      <div><h4>Wants</h4><ul><li>Furniture within budget</li><li>Local, one-of-a-kind designs</li><li>Safe, easy buying</li></ul></div>\n      <div><h4>Struggles with</h4><ul><li>Hidden charges</li><li>Late delivery, poor installation</li><li>Few local shops online</li></ul></div>\n    </article>\n    <article class=\"lf-card rv lf-persona\">\n      <header><div class=\"lf-avatar\" style=\"background:var(--sheesham)\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 10h16l-1-5H5l-1 5zM5 10v9h14v-9\"/></svg></div><div><h3>Local carpenter</h3><span class=\"lf-small\">Small workshop</span></div></header>\n      <div><h4>Wants</h4><ul><li>More customers</li><li>Control over pricing</li><li>All offers in one place</li></ul></div>\n      <div><h4>Struggles with</h4><ul><li>Endless calls and WhatsApp</li><li>Awkward bargaining</li><li>No online presence</li></ul></div>\n    </article>\n  </div>\n</section>\n\n<!-- COMPETITION -->\n<section id=\"lf-competition\" data-lfsec=\"competition\">\n  <div class=\"lf-sec-head rv\">\n    <div class=\"lf-eyebrow\">Competition</div>\n    <h2>Others sell the factory. We sell the neighbourhood.</h2>\n  </div>\n  <div class=\"lf-scroller\"><div class=\"lf-matrix\" role=\"table\" aria-label=\"Competitor comparison\">\n    <div class=\"lf-h\">Platform</div><div class=\"lf-h\">Local makers</div><div class=\"lf-h\">Made to order</div><div class=\"lf-h\">Negotiate price</div><div class=\"lf-h\">Small-town reach</div>\n    <div>Pepperfry</div><div><i class=\"lf-dot lf-n\">\u00d7</i></div><div><i class=\"lf-dot lf-n\">\u00d7</i></div><div><i class=\"lf-dot lf-n\">\u00d7</i></div><div><i class=\"lf-dot lf-p\">~</i></div>\n    <div>Urban Ladder</div><div><i class=\"lf-dot lf-n\">\u00d7</i></div><div><i class=\"lf-dot lf-n\">\u00d7</i></div><div><i class=\"lf-dot lf-n\">\u00d7</i></div><div><i class=\"lf-dot lf-p\">~</i></div>\n    <div>IKEA, Godrej, Nilkamal</div><div><i class=\"lf-dot lf-n\">\u00d7</i></div><div><i class=\"lf-dot lf-n\">\u00d7</i></div><div><i class=\"lf-dot lf-n\">\u00d7</i></div><div><i class=\"lf-dot lf-n\">\u00d7</i></div>\n    <div>Furlenco, CityFurnish</div><div><i class=\"lf-dot lf-n\">\u00d7</i></div><div><i class=\"lf-dot lf-n\">\u00d7</i></div><div><i class=\"lf-dot lf-n\">\u00d7</i></div><div><i class=\"lf-dot lf-n\">\u00d7</i></div>\n    <div class=\"lf-us\">LocalFurnish</div><div class=\"lf-us\"><i class=\"lf-dot lf-y\">\u2713</i></div><div class=\"lf-us\"><i class=\"lf-dot lf-y\">\u2713</i></div><div class=\"lf-us\"><i class=\"lf-dot lf-y\">\u2713</i></div><div class=\"lf-us\"><i class=\"lf-dot lf-y\">\u2713</i></div>\n  </div></div>\n  <p class=\"lf-src\">Our own comparison from the project brief and public news, not a full audit. \u201c~\u201d means partly: Pepperfry announced a push into smaller towns in 2016, and Urban Ladder runs stores in several cities. Furlenco now also sells furniture, so renting is not the gap, local custom work is.</p>\n</section>\n\n<!-- STRUCTURE -->\n<section id=\"lf-ia\" data-lfsec=\"ia\">\n  <div class=\"lf-sec-head rv\">\n    <div class=\"lf-eyebrow\">Website structure</div>\n    <h2>Built around one journey.</h2>\n    <p class=\"lf-lede\">Customise, negotiate, order.</p>\n  </div>\n  <div class=\"lf-card rv lf-scroller\">\n    <div class=\"lf-sm-root\">Furniture marketplace</div>\n    <div class=\"lf-sitemap\">\n      <div class=\"lf-sm-col\"><div class=\"lf-sm-top lf-live\">Home <small>built</small></div><div class=\"lf-sm-i\">Location</div><div class=\"lf-sm-i\">Search</div><div class=\"lf-sm-i\">Categories</div><div class=\"lf-sm-i\">Recommended</div><div class=\"lf-sm-i\">Local makers</div><div class=\"lf-sm-i\">Recently viewed</div><div class=\"lf-sm-i\">Build custom</div></div>\n      <div class=\"lf-sm-col\"><div class=\"lf-sm-top lf-live\">Explore <small>built</small></div><div class=\"lf-sm-i\">Search</div><div class=\"lf-sm-i\">Categories</div><div class=\"lf-sm-i\">Filters</div><div class=\"lf-sm-i lf-sub\">Price, distance, rating</div><div class=\"lf-sm-i lf-sub\">Material, delivery</div><div class=\"lf-sm-i\">Results</div></div>\n      <div class=\"lf-sm-col\"><div class=\"lf-sm-top\">Product <small>planned</small></div><div class=\"lf-sm-i\">Images</div><div class=\"lf-sm-i\">Details</div><div class=\"lf-sm-i\">Reviews</div><div class=\"lf-sm-i\">Seller info</div><div class=\"lf-sm-i\">Delivery</div><div class=\"lf-sm-i\">Pricing type</div></div>\n      <div class=\"lf-sm-col\"><div class=\"lf-sm-top lf-live\">Builder <small>built</small></div><div class=\"lf-sm-i\">Budget</div><div class=\"lf-sm-i\">Type</div><div class=\"lf-sm-i\">Size</div><div class=\"lf-sm-i\">Material</div><div class=\"lf-sm-i\">Finish</div><div class=\"lf-sm-i\">Design</div><div class=\"lf-sm-i\">Review</div></div>\n      <div class=\"lf-sm-col\"><div class=\"lf-sm-top lf-live\">Quotes <small>built</small></div><div class=\"lf-sm-i\">Custom quotes</div><div class=\"lf-sm-i\">Compare</div><div class=\"lf-sm-i\">Negotiate</div><div class=\"lf-sm-i\">History</div></div>\n      <div class=\"lf-sm-col\"><div class=\"lf-sm-top\">Orders <small>planned</small></div><div class=\"lf-sm-i\">Confirmed</div><div class=\"lf-sm-i\">In production</div><div class=\"lf-sm-i\">Ready</div><div class=\"lf-sm-i\">Delivered</div></div>\n      <div class=\"lf-sm-col\"><div class=\"lf-sm-top lf-live\">Chat <small>built</small></div><div class=\"lf-sm-i\">Negotiations</div><div class=\"lf-sm-i\">Quotes</div><div class=\"lf-sm-i\">Orders</div></div>\n      <div class=\"lf-sm-col\"><div class=\"lf-sm-top\">Profile <small>planned</small></div><div class=\"lf-sm-i\">Saved items</div><div class=\"lf-sm-i\">Addresses</div><div class=\"lf-sm-i\">Payments</div><div class=\"lf-sm-i\">Help</div></div>\n    </div>\n  </div>\n  <div class=\"lf-keyrow\"><span><i style=\"background:var(--accent)\"></i>In the prototype</span><span><i style=\"background:var(--dark)\"></i>Planned</span></div>\n</section>\n\n<!-- FLOWS -->\n<section id=\"lf-flows\" data-lfsec=\"flows\">\n  <div class=\"lf-sec-head rv\">\n    <div class=\"lf-eyebrow\">User flows</div>\n    <h2>Four journeys, step by step.</h2>\n    <p class=\"lf-lede\">Each step shows the real screen. Dashed steps are planned.</p>\n  </div>\n  <div class=\"lf-grid\"><div class=\"lf-journey rv\"><div class=\"lf-jhead\"><span class=\"lf-jnum\">1</span><h3>Find furniture nearby</h3><span class=\"lf-jgoal\">Goal: a trusted maker close by</span></div><div class=\"lf-jtrack\"><div class=\"lf-jstep\"><span class=\"lf-jdot\">1</span><div class=\"lf-jthumb\"><img class=\"in-zoom\" src=\"IMG01\" alt=\"\" style=\"object-position:top\" width=\"800\" height=\"907\"></div><div class=\"lf-jlabel\">Open Home<small>Browse or build</small></div></div><div class=\"lf-jstep\"><span class=\"lf-jdot\">2</span><div class=\"lf-jthumb\"><img class=\"in-zoom\" src=\"IMG03\" alt=\"\" style=\"object-position:top\" width=\"800\" height=\"907\"></div><div class=\"lf-jlabel\">Pick a category<small>Beds, sofas, tables</small></div></div><div class=\"lf-jstep\"><span class=\"lf-jdot\">3</span><div class=\"lf-jthumb\"><img class=\"in-zoom\" src=\"IMG03\" alt=\"\" style=\"object-position:center 30%\" width=\"800\" height=\"907\"></div><div class=\"lf-jlabel\">Sort by nearest<small>Closest makers first</small></div></div><div class=\"lf-jstep\"><span class=\"lf-jdot\">4</span><div class=\"lf-jthumb\"><img class=\"in-zoom\" src=\"IMG03\" alt=\"\" style=\"object-position:center 62%\" width=\"800\" height=\"907\"></div><div class=\"lf-jlabel\">Compare cards<small>Price, km, rating</small></div></div><div class=\"lf-jstep lf-plan\"><span class=\"lf-jdot\">5</span><div class=\"lf-jthumb lf-soon\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c1-5 15-5 16 0\"/></svg></div><div class=\"lf-jlabel\">Open seller profile<small>Coming next</small></div></div></div></div><div class=\"lf-journey rv\"><div class=\"lf-jhead\"><span class=\"lf-jnum\">2</span><h3>Design your own piece</h3><span class=\"lf-jgoal\">Goal: a quote request in 7 steps</span></div><div class=\"lf-jtrack\"><div class=\"lf-jstep\"><span class=\"lf-jdot\">1</span><div class=\"lf-jthumb\"><img class=\"in-zoom\" src=\"IMG04\" alt=\"\" style=\"object-position:top\" width=\"800\" height=\"907\"></div><div class=\"lf-jlabel\">Budget<small>Set a limit</small></div></div><div class=\"lf-jstep\"><span class=\"lf-jdot\">2</span><div class=\"lf-jthumb\"><img class=\"in-zoom\" src=\"IMG09\" alt=\"\" style=\"object-position:top\" width=\"800\" height=\"907\"></div><div class=\"lf-jlabel\">Type<small>Bed, sofa, desk</small></div></div><div class=\"lf-jstep\"><span class=\"lf-jdot\">3</span><div class=\"lf-jthumb\"><img class=\"in-zoom\" src=\"IMG10\" alt=\"\" style=\"object-position:top\" width=\"800\" height=\"907\"></div><div class=\"lf-jlabel\">Size<small>Price per size</small></div></div><div class=\"lf-jstep\"><span class=\"lf-jdot\">4</span><div class=\"lf-jthumb\"><img class=\"in-zoom\" src=\"IMG05\" alt=\"\" style=\"object-position:top\" width=\"800\" height=\"907\"></div><div class=\"lf-jlabel\">Material<small>Price per wood</small></div></div><div class=\"lf-jstep\"><span class=\"lf-jdot\">5</span><div class=\"lf-jthumb\"><img class=\"in-zoom\" src=\"IMG11\" alt=\"\" style=\"object-position:top\" width=\"800\" height=\"907\"></div><div class=\"lf-jlabel\">Finish<small>Pick a look</small></div></div><div class=\"lf-jstep\"><span class=\"lf-jdot\">6</span><div class=\"lf-jthumb\"><img class=\"in-zoom\" src=\"IMG12\" alt=\"\" style=\"object-position:top\" width=\"800\" height=\"907\"></div><div class=\"lf-jlabel\">Design<small>Headboard, storage</small></div></div><div class=\"lf-jstep\"><span class=\"lf-jdot\">7</span><div class=\"lf-jthumb\"><img class=\"in-zoom\" src=\"IMG06\" alt=\"\" style=\"object-position:top\" width=\"800\" height=\"907\"></div><div class=\"lf-jlabel\">Review<small>Full price breakdown</small></div></div></div></div><div class=\"lf-journey rv\"><div class=\"lf-jhead\"><span class=\"lf-jnum\">3</span><h3>Compare, negotiate, order</h3><span class=\"lf-jgoal\">Goal: an agreed price with one maker</span></div><div class=\"lf-jtrack\"><div class=\"lf-jstep\"><span class=\"lf-jdot\">1</span><div class=\"lf-jthumb\"><img class=\"in-zoom\" src=\"IMG07\" alt=\"\" style=\"object-position:top\" width=\"800\" height=\"907\"></div><div class=\"lf-jlabel\">Track quotes<small>Status at a glance</small></div></div><div class=\"lf-jstep\"><span class=\"lf-jdot\">2</span><div class=\"lf-jthumb\"><img class=\"in-zoom\" src=\"IMG02\" alt=\"\" style=\"object-position:top\" width=\"800\" height=\"907\"></div><div class=\"lf-jlabel\">Compare makers<small>Price, distance, delivery</small></div></div><div class=\"lf-jstep\"><span class=\"lf-jdot\">3</span><div class=\"lf-jthumb\"><img class=\"in-zoom\" src=\"IMG02\" alt=\"\" style=\"object-position:center 38%\" width=\"800\" height=\"907\"></div><div class=\"lf-jlabel\">Choose<small>Accept or negotiate</small></div><div class=\"lf-jfork\"><span class=\"lf-ok\">Accept</span><span class=\"lf-ng\">Negotiate</span></div></div><div class=\"lf-jstep\"><span class=\"lf-jdot\">4</span><div class=\"lf-jthumb\"><img class=\"in-zoom\" src=\"IMG08\" alt=\"\" style=\"object-position:top\" width=\"800\" height=\"907\"></div><div class=\"lf-jlabel\">Chat with the maker<small>Thread tied to the quote</small></div></div><div class=\"lf-jstep lf-plan\"><span class=\"lf-jdot\">5</span><div class=\"lf-jthumb lf-soon\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 8h13l-3-3M20 16H7l3 3\"/></svg></div><div class=\"lf-jlabel\">Counter-offers<small>Coming next</small></div></div><div class=\"lf-jstep lf-plan\"><span class=\"lf-jdot\">6</span><div class=\"lf-jthumb lf-soon\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 12l5 5 9-10\"/></svg></div><div class=\"lf-jlabel\">Order confirmed<small>Coming next</small></div></div><div class=\"lf-jstep lf-plan\"><span class=\"lf-jdot\">7</span><div class=\"lf-jthumb lf-soon\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 8l9-5 9 5v8l-9 5-9-5V8zM3 8l9 5 9-5M12 13v8\"/></svg></div><div class=\"lf-jlabel\">Track the order<small>Coming next</small></div></div></div></div><div class=\"lf-journey rv\"><div class=\"lf-jhead\"><span class=\"lf-jnum\">4</span><h3>Sell as a carpenter</h3><span class=\"lf-jgoal\">Goal: an order, without phone calls</span></div><div class=\"lf-jtrack\"><div class=\"lf-jstep lf-plan\"><span class=\"lf-jdot\">1</span><div class=\"lf-jthumb lf-soon\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 10h16l-1-5H5l-1 5zM5 10v9h14v-9\"/></svg></div><div class=\"lf-jlabel\">List an item<small>Photos and details</small></div></div><div class=\"lf-jstep lf-plan\"><span class=\"lf-jdot\">2</span><div class=\"lf-jthumb lf-soon\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 12l9-9h9v9l-9 9-9-9z\"/><circle cx=\"16\" cy=\"8\" r=\"1.5\"/></svg></div><div class=\"lf-jlabel\">Choose pricing<small>Fixed, negotiable, quote</small></div></div><div class=\"lf-jstep lf-plan\"><span class=\"lf-jdot\">3</span><div class=\"lf-jthumb lf-soon\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 16V11a6 6 0 1112 0v5l2 2H4l2-2zM10 20a2 2 0 004 0\"/></svg></div><div class=\"lf-jlabel\">Get an offer<small>Notification</small></div></div><div class=\"lf-jstep lf-plan\"><span class=\"lf-jdot\">4</span><div class=\"lf-jthumb lf-soon\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 8h13l-3-3M20 16H7l3 3\"/></svg></div><div class=\"lf-jlabel\">Respond<small>Accept, counter, decline</small></div></div><div class=\"lf-jstep lf-plan\"><span class=\"lf-jdot\">5</span><div class=\"lf-jthumb lf-soon\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 12l5 5 9-10\"/></svg></div><div class=\"lf-jlabel\">Order confirmed<small>Both sides see it</small></div></div></div></div></div>\n  <div class=\"lf-jkey\"><span><i style=\"background:var(--accent)\"></i>Built in the prototype</span><span><i style=\"background:var(--surface);border:2px dashed var(--muted)\"></i>Planned next</span><span>Scroll each journey sideways</span></div>\n</section>\n\n<!-- PROCESS -->\n<section id=\"lf-process\" data-lfsec=\"process\">\n  <div class=\"lf-sec-head rv\">\n    <div class=\"lf-eyebrow\">Design process</div>\n    <h2>We added price to every step.</h2>\n    <p class=\"lf-lede\">The first idea had five steps and no prices. The prototype has seven, with budget first.</p>\n  </div>\n  <figure style=\"margin:0 auto;max-width:640px\">\n    <div class=\"lf-shot\"><img class=\"in-zoom\" src=\"IMG13\" alt=\"Custom order builder: five steps from furniture type to design\" width=\"557\" height=\"501\"></div>\n    <p class=\"lf-cap\" style=\"text-align:center\">Custom order builder concept: pick, size, material, finish, design.</p>\n  </figure>\n  <div class=\"lf-tiles lf-mt2\">\n    <div class=\"lf-tile rv\"><span class=\"lf-ic\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 3v18M16 7c0-2-2-3-4-3s-4 1-4 3 2 3 4 4 4 2 4 4-2 3-4 3-4-1-4-3\"/></svg></span><h3>Budget first</h3><p>No more guessing what it will cost.</p></div>\n    <div class=\"lf-tile rv\"><span class=\"lf-ic\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 7h16M4 12h16M4 17h10\"/></svg></span><h3>Price on every choice</h3><p>See \u201c+\u20b915,000\u201d before you tap.</p></div>\n    <div class=\"lf-tile rv\"><span class=\"lf-ic\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 12l5 5 9-10\"/></svg></span><h3>Easy to go back</h3><p>Ticks show progress. Edit any step later.</p></div>\n    <div class=\"lf-tile rv\"><span class=\"lf-ic\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/></svg></span><h3>Distance on cards</h3><p>Local trust shows up front.</p></div>\n  </div>\n  <div class=\"lf-card rv lf-mt2\" style=\"padding:clamp(18px,4vw,36px)\">\n    <div class=\"lf-eyebrow\">Success measures</div>\n    <h3 style=\"margin:8px 0 6px;font-size:clamp(1.5rem,3.4vw,2.2rem)\">How we will measure success</h3>\n    <p class=\"lf-small\" style=\"margin-bottom:22px\">Six numbers that follow the customise, negotiate, order journey.</p>\n    <div class=\"lf-shot\" style=\"max-width:740px;margin-inline:auto\"><img class=\"in-zoom\" src=\"IMG14\" alt=\"Six key performance indicators\" width=\"557\" height=\"298\"></div>\n  </div>\n  <div class=\"lf-card rv lf-mt2\"><h3>Pricing idea</h3><p class=\"lf-small\" style=\"margin-top:6px\">Sellers choose: fixed price, negotiable, or custom quote.</p>\n    <div><div class=\"lf-shot lf-mt\" style=\"max-width:720px;margin-inline:auto\"><img class=\"in-zoom\" src=\"IMG15\" alt=\"Concept board of pricing types and negotiation steps\" width=\"910\" height=\"870\"></div></div></div>\n  <figure class=\"lf-mt2 rv\" style=\"margin-inline:0\">\n    <div><div class=\"lf-shot\"><img class=\"in-zoom\" src=\"IMG16\" alt=\"MoSCoW prioritisation: must have, should have, could have, won't have this time\" width=\"1400\" height=\"1099\"></div></div>\n    <p class=\"lf-cap\"><span class=\"lf-badge\">What we built first</span>Features ranked by importance to the core journey. Tap to enlarge.</p>\n  </figure>\n  <figure class=\"lf-mt2 rv\" style=\"margin-inline:0\">\n    <div><div class=\"lf-shot\"><img class=\"in-zoom\" src=\"IMG17\" alt=\"Value Proposition Canvas for the LocalFurnish website: gains, pains, jobs, products and services\" width=\"1600\" height=\"1069\"></div></div>\n    <p class=\"lf-cap\"><span class=\"lf-badge\">Value proposition</span>What buyers want, what hurts, and how the website helps. Tap to enlarge.</p>\n  </figure>\n</section>\n\n<!-- SOLUTION -->\n<section id=\"lf-solution\" data-lfsec=\"solution\">\n  <div class=\"lf-sec-head rv\">\n    <div class=\"lf-eyebrow\">The solution</div>\n    <h2>The live prototype.</h2>\n    <p class=\"lf-lede\">Real screens, with the key decisions marked.</p>\n  </div>\n\n  <div class=\"lf-anno rv\">\n    <div class=\"lf-pic\"><div class=\"lf-shot\"><img class=\"in-zoom\" src=\"IMG01\" alt=\"Home screen\" width=\"800\" height=\"907\"></div>\n      <button type=\"button\" class=\"lf-pin\" style=\"left:17%;top:47%\" data-pin=\"1\" aria-label=\"Note 1\">1</button><button type=\"button\" class=\"lf-pin\" style=\"left:37%;top:74%\" data-pin=\"2\" aria-label=\"Note 2\">2</button><button type=\"button\" class=\"lf-pin\" style=\"left:50%;top:94%\" data-pin=\"3\" aria-label=\"Note 3\">3</button></div>\n    <div class=\"lf-notes\"><div class=\"lf-eyebrow\">Home</div><h3 style=\"margin-top:6px\">Browse or build</h3>\n      <ol><li><b>1</b><span>\u201cBuild Custom Furniture\u201d comes first</span></li><li><b>2</b><span>Category tiles show how much is available</span></li><li><b>3</b><span>Build is one tap away from anywhere</span></li></ol></div>\n  </div>\n\n  <div class=\"lf-anno rv lf-flip\">\n    <div class=\"lf-pic\"><div class=\"lf-shot\"><img class=\"in-zoom\" src=\"IMG03\" alt=\"Explore screen\" width=\"800\" height=\"907\"></div>\n      <button type=\"button\" class=\"lf-pin\" style=\"left:29%;top:14.4%\" data-pin=\"1\" aria-label=\"Note 1\">1</button><button type=\"button\" class=\"lf-pin\" style=\"left:32%;top:21%\" data-pin=\"2\" aria-label=\"Note 2\">2</button><button type=\"button\" class=\"lf-pin\" style=\"left:18%;top:56%\" data-pin=\"3\" aria-label=\"Note 3\">3</button></div>\n    <div class=\"lf-notes\"><div class=\"lf-eyebrow\">Explore</div><h3 style=\"margin-top:6px\">Trust at a glance</h3>\n      <ol><li><b>1</b><span>Search, filter, and sort by nearest</span></li><li><b>2</b><span>Quick category chips</span></li><li><b>3</b><span>Maker, distance, price and rating on each card</span></li></ol></div>\n  </div>\n\n  <div class=\"lf-anno rv\">\n    <div class=\"lf-pic\"><div class=\"lf-shot\"><img class=\"in-zoom\" src=\"IMG05\" alt=\"Material step\" width=\"800\" height=\"907\"></div>\n      <button type=\"button\" class=\"lf-pin\" style=\"left:37%;top:9%\" data-pin=\"1\" aria-label=\"Note 1\">1</button><button type=\"button\" class=\"lf-pin\" style=\"left:92%;top:33%\" data-pin=\"2\" aria-label=\"Note 2\">2</button><button type=\"button\" class=\"lf-pin\" style=\"left:88%;top:85%\" data-pin=\"3\" aria-label=\"Note 3\">3</button></div>\n    <div class=\"lf-notes\"><div class=\"lf-eyebrow\">Builder, step 4 of 7</div><h3 style=\"margin-top:6px\">A long task, made simple</h3>\n      <ol><li><b>1</b><span>Progress bar with ticks</span></li><li><b>2</b><span>Cost of each material shown</span></li><li><b>3</b><span>Continue unlocks after a choice</span></li></ol>\n      <div class=\"lf-chart rv lf-mt\"><h3>Extra cost by material</h3>\n        <div class=\"lf-hb\"><span>Teak</span><div class=\"lf-track\"><div class=\"lf-fill\" style=\"width:100%;background:var(--teak)\">+\u20b920,000</div></div></div>\n        <div class=\"lf-hb\"><span>Sheesham</span><div class=\"lf-track\"><div class=\"lf-fill\" style=\"width:75%;background:var(--sheesham)\">+\u20b915,000</div></div></div>\n        <div class=\"lf-hb\"><span>Mango</span><div class=\"lf-track\"><div class=\"lf-fill\" style=\"width:50%;background:var(--mango);color:#2C1811\">+\u20b910,000</div></div></div>\n        <div class=\"lf-hb\"><span>Plywood</span><div class=\"lf-track\"><div class=\"lf-fill\" style=\"width:25%;background:var(--ply);color:#2C1811;justify-content:flex-start;padding-left:10px;padding-right:0\">+\u20b95,000</div></div></div>\n      </div></div>\n  </div>\n\n  <div class=\"lf-anno rv lf-flip\">\n    <div class=\"lf-pic\"><div class=\"lf-shot\"><img class=\"in-zoom\" src=\"IMG06\" alt=\"Review and price\" width=\"800\" height=\"907\"></div>\n      <button type=\"button\" class=\"lf-pin\" style=\"left:87.5%;top:60%\" data-pin=\"1\" aria-label=\"Note 1\">1</button><button type=\"button\" class=\"lf-pin\" style=\"left:87.5%;top:64%\" data-pin=\"2\" aria-label=\"Note 2\">2</button><button type=\"button\" class=\"lf-pin\" style=\"left:35%;top:70%\" data-pin=\"3\" aria-label=\"Note 3\">3</button><button type=\"button\" class=\"lf-pin\" style=\"left:50%;top:76%\" data-pin=\"4\" aria-label=\"Note 4\">4</button></div>\n    <div class=\"lf-notes\"><div class=\"lf-eyebrow\">Review, step 7 of 7</div><h3 style=\"margin-top:6px\">No price surprises</h3>\n      <ol><li><b>1</b><span>Every cost listed</span></li><li><b>2</b><span>\u201cUnder budget by\u201d in green</span></li><li><b>3</b><span>Clear note: this is an estimate</span></li><li><b>4</b><span>One action: request a quote</span></li></ol>\n      <div class=\"lf-chart rv lf-mt\"><h3>Where a \u20b975,000 budget goes</h3>\n        <div class=\"lf-stack\" role=\"img\" aria-label=\"Base 25,000, size 2,000, material 15,000, left over 33,000\">\n          <div style=\"width:33.3%;background:var(--dark);color:var(--on-dark)\">Base \u20b925,000</div>\n          <div style=\"width:2.7%;background:var(--accent)\"></div>\n          <div style=\"width:20%;background:var(--sheesham);color:#fff\">\u20b915,000</div>\n          <div style=\"width:44%;background:color-mix(in srgb,var(--ok) 25%,transparent);color:var(--ok)\">Left \u20b933,000</div>\n        </div>\n        <div class=\"lf-legend\"><span><i style=\"background:var(--dark)\"></i>Base bed</span><span><i style=\"background:var(--accent)\"></i>Queen size \u20b92,000</span><span><i style=\"background:var(--sheesham)\"></i>Sheesham</span></div>\n        <p class=\"lf-src\">Example total \u20b942,000, from the prototype\u2019s review screen.</p>\n      </div></div>\n  </div>\n\n  <div class=\"lf-anno rv\">\n    <div class=\"lf-pic\"><div class=\"lf-shot\"><img class=\"in-zoom\" src=\"IMG02\" alt=\"Quote comparison\" width=\"800\" height=\"907\"></div>\n      <button type=\"button\" class=\"lf-pin\" style=\"left:89%;top:29%\" data-pin=\"1\" aria-label=\"Note 1\">1</button><button type=\"button\" class=\"lf-pin\" style=\"left:50%;top:34%\" data-pin=\"2\" aria-label=\"Note 2\">2</button><button type=\"button\" class=\"lf-pin\" style=\"left:50%;top:40.6%\" data-pin=\"3\" aria-label=\"Note 3\">3</button><button type=\"button\" class=\"lf-pin\" style=\"left:87.5%;top:79%\" data-pin=\"4\" aria-label=\"Note 4\">4</button></div>\n    <div class=\"lf-notes\"><div class=\"lf-eyebrow\">Quotes</div><h3 style=\"margin-top:6px\">Three makers, one screen</h3>\n      <ol><li><b>1</b><span>\u201cWithin Budget\u201d on each price</span></li><li><b>2</b><span>Same four facts per maker</span></li><li><b>3</b><span>Accept or negotiate</span></li><li><b>4</b><span>Over-budget quotes flagged in red</span></li></ol>\n      <div class=\"lf-chart rv lf-mt\"><h3>Quotes vs a \u20b91,00,000 budget</h3>\n        <div style=\"margin-top:34px;position:relative\">\n          <div class=\"lf-budgetline\" style=\"left:83.3%\"><span class=\"lf-budgetlabel\">Budget</span></div>\n          <div class=\"lf-hb\"><span>Shree</span><div class=\"lf-track\"><div class=\"lf-fill lf-pos\" style=\"width:81.7%\">\u20b998,000</div></div></div>\n          <div class=\"lf-hb\"><span>Rajan</span><div class=\"lf-track\"><div class=\"lf-fill lf-pos\" style=\"width:72.9%\">\u20b987,500</div></div></div>\n          <div class=\"lf-hb\"><span>Classic</span><div class=\"lf-track\"><div class=\"lf-fill lf-neg\" style=\"width:93.3%\">\u20b91,12,000</div></div></div>\n        </div></div></div>\n  </div>\n\n  <div class=\"lf-mt2\">\n    <h3 style=\"margin-bottom:6px\">Design system</h3>\n    <p class=\"lf-small\" style=\"margin-bottom:18px\">Colours taken from the live screens.</p>\n    <div class=\"lf-ds rv\">\n      <div class=\"lf-card rv\"><div class=\"lf-eyebrow\">Colour</div>\n        <div class=\"lf-chips lf-mt\">\n          <div class=\"lf-sw\"><i style=\"background:#2C1811\"></i><b>Espresso</b><code>#2C1811</code></div>\n          <div class=\"lf-sw\"><i style=\"background:#8B5F3C\"></i><b>Tan</b><code>#8B5F3C</code></div>\n          <div class=\"lf-sw\"><i style=\"background:#F7EEE5\"></i><b>Cream</b><code>#F7EEE5</code></div>\n          <div class=\"lf-sw\"><i style=\"background:#FFFEF8\"></i><b>Card</b><code>#FFFEF8</code></div>\n        </div>\n        <div class=\"lf-chips lf-mt\">\n          <div class=\"lf-sw\"><i style=\"background:#7B3F1D\"></i><b>Sheesham</b><code>#7B3F1D</code></div>\n          <div class=\"lf-sw\"><i style=\"background:#A0522E\"></i><b>Teak</b><code>#A0522E</code></div>\n          <div class=\"lf-sw\"><i style=\"background:#CE8540\"></i><b>Mango</b><code>#CE8540</code></div>\n          <div class=\"lf-sw\"><i style=\"background:#DEB887\"></i><b>Plywood</b><code>#DEB887</code></div>\n        </div></div>\n      <div class=\"lf-card rv\"><div class=\"lf-eyebrow\">Type</div>\n        <p style=\"font-family:var(--font-display);font-size:2.2rem;line-height:1.1;margin-top:14px\">Crafted to order</p>\n        <p class=\"lf-small\">Serif for titles and prices</p>\n        <p style=\"font-size:1.05rem;margin-top:16px;font-weight:500\">Choose your material</p>\n        <p class=\"lf-small\">Clean sans for labels and buttons</p></div>\n      <div class=\"lf-card rv\"><div class=\"lf-eyebrow\">Components</div>\n        <div class=\"lf-btnrow lf-mt\"><span class=\"lf-b lf-p\">Request Custom Quote</span><span class=\"lf-b lf-d\">Continue \u2192</span><span class=\"lf-b lf-g\">Negotiate</span><span class=\"lf-b lf-dis\">Continue \u2192</span></div>\n        <div class=\"lf-btnrow lf-mt\"><span class=\"lf-pill lf-in\">Within Budget</span><span class=\"lf-pill lf-over\">+\u20b912,000 over</span><span class=\"lf-pill lf-wait\">Waiting for Quotes</span></div></div>\n    </div>\n  </div>\n</section>\n";
var LF_FOOT="LocalFurnish case study by Sejal Bankey and Sakshi Deokar. Screens captured from the live prototype in October 2026.";

(function(){
'use strict';
/* ====== Edit these: your links. A link left empty is simply not shown. ====== */
var LINKS={Resume:'Sejal_Bankey_Resume.pdf',LinkedIn:'https://www.linkedin.com/in/sejal-bankey-037a61373',Behance:'https://www.behance.net/sejalbankey',Instagram:'',WhatsApp:''};
var EMAIL='sjlban2000@gmail.com';
var PHONE='8839619420',PHONE_HREF='tel:+918839619420';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var view=$('#view');
function A(p){if(window.ALIAS&&ALIAS[p])p=ALIAS[p];return 'assets/'+p}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function pad(n){return n<10?'0'+n:''+n}
var ARROW='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
function tag(k){return '<span class="tg '+k+'">'+TAGS[k]+'</span>'}
var PIC={konecranes:['01','08'],setu:['01','09'],uidai:['01','12'],farming:['01','29'],localfurnish:['01','02']};
var MOTIF={
 konecranes:'<div class="mo bars" aria-hidden="true"><i style="--h:90%"></i><i style="--h:55%"></i><i style="--h:75%"></i><i style="--h:35%"></i><i style="--h:100%"></i></div>',
 setu:'<div class="mo route" aria-hidden="true"><svg viewBox="0 0 130 48" width="130" height="48"><path d="M4 40 C30 40 30 8 60 8 S90 40 126 14"/></svg></div>',
 uidai:'<div class="mo split" aria-hidden="true"><i></i></div>',
 farming:'<div class="mo layers" aria-hidden="true"><i></i><i></i><i></i></div>',localfurnish:''};
function byId(id){return PROJECTS.filter(function(p){return p.id===id})[0]||INTERN.items.filter(function(p){return p.id===id})[0]}

/* ---------- blocks ---------- */
function blk(b){
 if(b.p) return '<div class="blk"><p>'+esc(b.p)+'</p></div>';
 if(b.call) return '<div class="blk"><div class="call">'+tag(b.call[0])+'<p>'+esc(b.call[1])+'</p></div></div>';
 if(b.quote) return '<div class="blk"><blockquote class="quote">“'+esc(b.quote)+'”</blockquote></div>';
 if(b.cards) return '<div class="blk wide"><div class="cards">'+b.cards.map(function(c){return '<div class="cd">'+tag(c[0])+'<h3>'+esc(c[1])+'</h3><p>'+esc(c[2])+'</p></div>'}).join('')+'</div></div>';
 if(b.stats) return '<div class="blk wide"><div class="stats'+(b.tag==='T'?' dash':'')+'">'+b.stats.map(function(s){return '<div class="st"><b>'+esc(s[0])+'</b><span>'+esc(s[1])+'</span></div>'}).join('')+'</div>'+(b.note?'<p class="note">'+tag(b.tag||'R')+' '+esc(b.note)+'</p>':'')+'</div>';
 if(b.table) return '<div class="blk wide"><div class="tbl"><table><thead><tr>'+b.table[0].map(function(h){return '<th scope="col">'+esc(h)+'</th>'}).join('')+'</tr></thead><tbody>'+b.table.slice(1).map(function(r){return '<tr>'+r.map(function(c){return '<td>'+esc(c)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div></div>';
 if(b.steps) return '<div class="blk"><div class="steps">'+b.steps.map(function(s){return '<div class="sp"><div><h3>'+esc(s[0])+'</h3><p>'+esc(s[1])+'</p></div></div>'}).join('')+'</div></div>';
 if(b.list) return '<div class="blk"><ul class="list">'+b.list.map(function(i){return '<li>'+esc(i)+'</li>'}).join('')+'</ul></div>';
 if(b.flow) return '<div class="blk"><div class="flow">'+b.flow.map(function(i){return '<span>'+esc(i)+'</span>'}).join('')+'</div></div>';
 return '';
}

/* ---------- home ---------- */
function home(){
 var words=['Designing','digital','experiences','with','<em>clarity,</em>','purpose,','and','impact.'];
 var h1=words.map(function(w,i){return '<span class="w"><span style="--i:'+i+'">'+w+'</span></span>'}).join(' ');
 var mqItems=[];PROJECTS.forEach(function(p){PIC[p.id].forEach(function(n){mqItems.push([p,n])})});
 var mq=mqItems.concat(mqItems).map(function(m,i){var dup=i>=mqItems.length;return '<a class="mq" href="#/p/'+m[0].id+'" '+(dup?'tabindex="-1" aria-hidden="true"':'aria-label="Open case study: '+esc(m[0].short)+'"')+'><img loading="lazy" decoding="async" width="230" height="290" src="'+A('cases/'+m[0].id+'/'+m[1]+'.jpg')+'" alt="'+(dup?'':esc(m[0].short)+' case study page')+'"><span>'+esc(m[0].short)+'</span></a>'}).join('');
 var cards=PROJECTS.map(function(p,i){var pic=PIC[p.id];
  return '<a class="card rv" style="--i:'+i+'" href="#/p/'+p.id+'" aria-label="View case study: '+esc(p.title)+'"><div class="txt"><div><div class="num" aria-hidden="true">'+p.n+'</div><h3>'+esc(p.title)+'</h3><p class="sum">'+esc(p.card)+'</p></div><div><div class="eyebrow" style="margin-bottom:18px"><b>●</b> '+esc(p.kind)+'</div><span class="go"><i aria-hidden="true">→</i>View case study</span></div></div><div class="vis"><img class="a" loading="lazy" decoding="async" src="'+A('cases/'+p.id+'/'+pic[0]+'.jpg')+'" alt="Cover page of the '+esc(p.short)+' case study"><img class="b" loading="lazy" decoding="async" src="'+A('cases/'+p.id+'/'+pic[1]+'.jpg')+'" alt="Interior page from the '+esc(p.short)+' case study">'+MOTIF[p.id]+'</div></a>'}).join('');
 var proc=[['Understand','Frame the context and the real question.'],['Research','Interviews, surveys, desk research, audits.'],['Define','Personas, journeys, a problem to design against.'],['Explore','Sketches, flows and architecture before layout.'],['Design','Wireframes, system and key screens.'],['Validate','Walkthroughs and tests. Targets stay targets.'],['Iterate','Feed findings back and list what to test next.']].map(function(s,i){return '<div class="step" style="--i:'+i+'"><div class="dot">'+pad(i+1)+'</div><h3>'+s[0]+'</h3><p>'+s[1]+'</p></div>'}).join('');
 function lk(k,solid){var u=LINKS[k];return u?'<a class="btn'+(solid?' solid':'')+'" href="'+esc(k==='Resume'?A(u):u)+'" '+(k==='Resume'?'data-pdf="Sejal_Bankey_Resume.pdf" ':'')+'target="_blank" rel="noopener">'+(k==='Resume'?'View Resume (PDF)':k)+ARROW+'</a>':''}
 return ''+
 '<header class="hero" id="top"><div class="hero-top"><div class="portrait-char fade" style="--d:300ms"><div id="char-root"></div></div></div>'+
 '<h1 class="sr-only">Sejal Bankey</h1><div class="ip" id="ip-root"></div><div class="eyebrow fade" style="--d:500ms;padding:0 16px"><b>●</b> Final-Year UI/UX Design Student</div>'+
 '<div class="hero-bot"><h2 class="hl" aria-label="Designing digital experiences with clarity, purpose, and impact.">'+h1+'</h2><p class="lead fade" style="--d:900ms">I’m a UI/UX designer exploring how research, thoughtful interactions, and emerging technologies can make complex experiences simpler and more meaningful.</p><div class="cta fade" style="--d:1100ms"><span id="cta-root"></span></div></div>'+
 '<div class="meta eyebrow"><div class="wrap"><span>Sejal Bankey · Portfolio 2026</span><span>Scroll ↓</span></div></div></header>'+
 '<section id="projects" class="pc-sec" aria-labelledby="pj-h"><div class="wrap" style="position:relative;z-index:1"><div class="sec-h rv"><h2 id="pj-h">Projects</h2><p>Five case studies, each shown once. Drag, swipe, scroll sideways or use the arrows to move through the wave; tap any card or its View case study button to open it.</p></div></div><div id="pc-root"></div></section>'+
 internSection()+
 AboutMe.html(A)+
 '<section id="recognition" aria-labelledby="rc-h"><div class="wrap"><div class="sec-h rv"><h2 id="rc-h">Recognition</h2><p>Two certificates. Select one to expand it.</p></div><div id="xb-root" class="rv"></div></div></section>'+
 resumeSection(lk)+
 '<section id="contact" class="contact"><div class="wrap"><div class="eyebrow rv"><b>●</b> Contact</div><h2 class="rv">Let’s make complex things <em>clear.</em></h2><a class="mail rv" href="mailto:'+EMAIL+'">'+EMAIL+'</a><p class="rv" style="margin:-14px 0 30px;color:var(--mut)"><a href="'+PHONE_HREF+'" style="text-decoration:none;border-bottom:1px solid var(--line)">'+PHONE+'</a> · India</p><div class="row rv"><div class="sf-wrap"><div id="sf-root"></div></div></div><p class="eyebrow rv" style="margin-top:28px">Hover contact</p></div></section>';
}

/* ---------- case study ---------- */

/* ---------- Internship Experience ---------- */
function shotPh(label,cls){return '<div class="in-ph '+(cls||'')+'" role="img" aria-label="Screenshot placeholder: '+esc(label)+'"><span>Screenshot placeholder</span><b>'+esc(label)+'</b></div>'}
var APK=['welcome','login','home'],APKALT=['Aapke Lawyer welcome and role selection screen','Aapke Lawyer login screen','Aapke Lawyer client home dashboard'];
function phoneMock(p,real){return '<div class="in-phones" data-par>'+p.shots.map(function(s,i){return '<div class="in-phone" style="--r:'+(i-1)+'"><div class="in-notch"></div><div class="in-screen">'+(real?'<img class="in-real" src="'+A('cases/aapke/'+APK[i]+'.webp')+'" alt="'+APKALT[i]+'" loading="lazy" decoding="async">':shotPh(s))+'</div></div>'}).join('')+'</div>'}
function browserMock(p,real){return '<div class="in-browser" data-par><div class="in-bar"><i></i><i></i><i></i><span>'+esc(p.links[0].u.replace('https://',''))+'</span></div><div class="in-screen">'+(real?'<img class="in-real'+(real===2?' in-zoom':'')+'" src="'+A('cases/furniture/home.jpg')+'" alt="Homepage of the Vastu &amp; Co. furniture website" loading="lazy" decoding="async">':shotPh(p.shots.join(' · '),'wide'))+'</div></div>'}
var APKG={Client:[['c-splash','Splash'],['c-role','Role selection'],['c-login','Login'],['c-register','Register'],['c-register2','Register, filled in'],['c-home','Client home']],Advocate:[['a-role','Role selection'],['a-login','Login'],['a-register','Register'],['a-home','Advocate home']]};
function apkGallery(){return '<div class="ig" data-ig data-role="Client" data-i="0"><div class="ig-tabs" role="tablist" aria-label="App role">'+Object.keys(APKG).map(function(r,i){return '<button type="button" role="tab" class="ig-tab" data-role="'+r+'" aria-selected="'+(i===0)+'">'+r+' journey</button>'}).join('')+'</div><div class="ig-main"><div class="ig-phone"><img class="in-zoom" alt="" decoding="async"></div><div class="ig-side"><p class="ig-cap" aria-live="polite"></p><div class="ig-list" role="group" aria-label="Screens"></div><p class="ig-hint">Select a screen, or click the image to enlarge it.</p></div></div></div>'}
function igInit(el){
 var img=el.querySelector('.ig-phone img'),list=el.querySelector('.ig-list'),cap=el.querySelector('.ig-cap'),tabs=[].slice.call(el.querySelectorAll('.ig-tab'));
 function paint(role,i,fresh){var set=APKG[role];i=Math.max(0,Math.min(set.length-1,i));el.dataset.role=role;el.dataset.i=i;
  tabs.forEach(function(t){t.setAttribute('aria-selected',t.dataset.role===role)});
  list.innerHTML=set.map(function(s,k){return '<button type="button" class="ig-it" aria-pressed="'+(k===i)+'" data-i="'+k+'"><b>'+pad(k+1)+'</b>'+esc(s[1])+'</button>'}).join('');
  img.src=A('cases/aapke/g-'+set[i][0]+'.webp');img.alt='Aapke Lawyer, '+role+' journey: '+set[i][1]+' screen';cap.textContent=role+' · '+set[i][1];
  if(fresh&&!reduce){img.classList.remove('ig-sw');void img.offsetWidth;img.classList.add('ig-sw')}}
 tabs.forEach(function(t){t.addEventListener('click',function(){paint(t.dataset.role,0,true)})});
 list.addEventListener('click',function(e){var b=e.target.closest('.ig-it');if(b){paint(el.dataset.role,+b.dataset.i,true);var nb=list.querySelectorAll('.ig-it')[+b.dataset.i];nb&&nb.focus({preventScroll:true})}});
 list.addEventListener('keydown',function(e){var d=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();var n=APKG[el.dataset.role].length,i=(+el.dataset.i+d+n)%n;paint(el.dataset.role,i,true);list.querySelectorAll('.ig-it')[i].focus({preventScroll:true})});
 paint('Client',0,false)}
function openZoom(src,alt){
 var z=document.createElement('div');z.className='zm';z.setAttribute('role','dialog');z.setAttribute('aria-modal','true');z.setAttribute('aria-label',alt||'Enlarged image');
 z.innerHTML='<button type="button" class="zm-x" aria-label="Close enlarged image">×</button><img src="'+src+'" alt="'+esc(alt||'')+'">';
 function close(){document.removeEventListener('keydown',kd);z.remove();document.body.style.overflow='';prev&&prev.focus&&prev.focus({preventScroll:true})}
 function kd(e){if(e.key==='Escape')close()}
 var prev=document.activeElement;document.body.appendChild(z);document.body.style.overflow='hidden';document.addEventListener('keydown',kd);
 z.addEventListener('click',close);z.querySelector('.zm-x').focus()}
function internLinks(p,withCase){
 return p.links.map(function(k,i){return '<a class="btn'+(i===0?' solid':'')+'" href="'+esc(k.u)+'" target="_blank" rel="noopener noreferrer">'+esc(k.l)+' '+ARROW+'</a>'}).join('')+(withCase?'<a class="btn" href="#/p/'+p.id+'">View Case Study '+ARROW+'</a>':'')}

/* ---------- Résumé (content from my résumé PDF, Projects section omitted) ---------- */
var RESUME=[
 {h:'About me',rows:[{p:'UI/UX designer with hands-on experience across healthcare, agriculture, and government service design. I turn ambiguous, real-world problems into user flows, wireframes, and functional prototypes — most recently designing a decision-ready maintenance guidance system for an international team through Demola Global, recognized as the top project in the cohort.'}]},
 {h:'Experience',rows:[
  {t:'UI/UX Design Intern',s:'Servodel Solutions Pvt. Limited',p:'Working across two live products — Aapkelawyer (a legal services platform) and an e-commerce website — owning the end-to-end UX process from user research and flows through wireframing, prototyping, and final UI design. Collaborating with developers and stakeholders to turn business requirements into intuitive, user-tested interfaces.'},
  {t:'Industrial Project — Decision-Ready Maintenance Guidance',s:'Demola Global',p:'Tackled the challenge of how condition-monitoring insights can be transformed into decision-ready guidance that helps different maintenance roles understand urgency, trust recommendations, and coordinate timely action within real industrial workflows. Identified the core problem through research, then designed the UI and interactive prototype (Figma) that translated raw monitoring data into role-specific, decision-ready guidance. Presented the solution to the client, whose team recognized our work as the top project in the cohort.',link:{l:'View live prototype',u:'https://math-crank-81314852.figma.site'}}]},
 {h:'Education',rows:[{t:'Bachelor of UI/UX Design',s:'D. Y. Patil School of Design, Lohegaon',m:'2023 – 2027 (Final Year)'}]},
 {h:'Skills',rows:[{t:'Design tools',tags:['Figma','Adobe Illustrator','Miro','FigJam']},{t:'Design skills',tags:['Wireframing','Prototyping','User Research','Information Architecture','User Flows','Design Systems','Usability Testing','Interaction Design','Visual Design','Design Thinking','Brochure Design']}]},
 {h:'Certifications',rows:[
  {t:'Decision-Ready Maintenance Guidance 2',s:'Demola Global · April 2026',p:'Certified for co-creating with a multidisciplinary international team (professionals + university students) over a 10-week Demola process. Signed by Ville Kairamo, CEO, Demola Global.'},
  {t:'AI for Design Workshop',p:'Completed a workshop on applying AI tools within the UI/UX design process.'},
  {t:'UX India',p:'Shortlisted for the Top 50.'}]}
];
function resumeSection(lk){
 return '<section id="resume" style="padding-top:0" aria-labelledby="rs-h"><div class="wrap"><div class="sec-h rv"><h2 id="rs-h">Resume</h2><p>UI/UX Designer · India</p></div>'+
 '<div class="row rv rs-links">'+lk('LinkedIn',true)+lk('Behance')+'<a class="btn" href="mailto:'+EMAIL+'">Email '+ARROW+'</a></div>'+
 '<div class="rs">'+RESUME.map(function(s,i){return '<div class="rs-sec rv" style="--d:'+(i*60)+'ms"><h3 class="rs-h">'+esc(s.h)+'</h3><div class="rs-rows">'+s.rows.map(function(r){
  return '<div class="rs-row">'+(r.t?'<div class="rs-top"><h4>'+esc(r.t)+'</h4>'+(r.m?'<span class="rs-m">'+esc(r.m)+'</span>':'')+'</div>':'')+(r.s?'<div class="rs-s">'+esc(r.s)+'</div>':'')+(r.p?'<p>'+esc(r.p)+'</p>':'')+(r.tags?'<ul class="in-tags">'+r.tags.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul>':'')+(r.link?'<a class="rs-a" href="'+esc(r.link.u)+'" target="_blank" rel="noopener noreferrer">'+esc(r.link.l)+' '+ARROW+'</a>':'')+'</div>'}).join('')+'</div></div>'}).join('')+'</div></div></section>'}
function internSection(){
 return '<section id="internship" class="intern" aria-labelledby="in-h"><div class="wrap"><div class="sec-h rv"><h2 id="in-h">Internship Experience</h2><p>A live product designed during my internship.</p></div>'+
 '<div class="in-ctx rv"><b>'+esc(INTERN.company)+'</b><span>— '+esc(INTERN.role)+'</span></div>'+
 '<div class="in-grid">'+INTERN.items.map(function(p,i){return '<article class="in-card rv" data-id="'+p.id+'" style="--d:'+(i*160)+'ms"><div class="in-media">'+(p.id==='aapke'?phoneMock(p,true):browserMock(p,true))+'</div><div class="in-body"><div class="eyebrow"><b>'+p.n+'</b> / '+esc(p.kind)+'</div><h3>'+esc(p.title)+'</h3><p>'+esc(p.blurb)+'</p><ul class="in-tags" aria-label="Tags">'+p.tags.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul><div class="in-cta">'+internLinks(p,false)+'</div></div></article>'}).join('')+'</div></div></section>'}
function internCase(p){
 if(p.id==='aapke')return APKC.html(p,{A:A,esc:esc,pad:pad,ARROW:ARROW,internLinks:internLinks});
 var idx=INTERN.items.indexOf(p),nx=INTERN.items[(idx+1)%INTERN.items.length];
 var facts=p.facts.map(function(f){return '<div><dt>'+esc(f[0])+'</dt><dd>'+esc(f[1])+'</dd></div>'}).join('');
 var toc=p.secs.map(function(s,i){return '<a href="#s'+i+'" data-toc="s'+i+'">'+pad(i+1)+' · '+esc(s.h)+'</a>'}).join('');
 var body=p.secs.map(function(s,i){var h='<div class="cs-sec" id="s'+i+'"><div class="eyebrow"><b>'+pad(i+1)+'</b> / '+pad(p.secs.length)+'</div><h2>'+esc(s.h)+'</h2>';
  (s.p||[]).forEach(function(t){h+='<p class="in-p">'+esc(t)+'</p>'});
  if(s.flow)h+='<div class="in-flow" role="img" aria-label="Flow: Welcome, role selection, then Client or Advocate, each through login, registration and home dashboard"><span>Welcome</span><i>→</i><span>Role selection</span><i>→</i><div class="in-fork"><div><em>Client</em><span>Login</span><i>→</i><span>Register</span><i>→</i><span>Client home</span></div><div><em>Advocate</em><span>Login</span><i>→</i><span>Register</span><i>→</i><span>Advocate home</span></div></div></div>';
  if(s.shots)h+='<div class="in-shots">'+(p.id==='aapke'?apkGallery():browserMock(p,2)+'<p class="ig-hint" style="text-align:center">Homepage of the live website. Click the image to enlarge it.</p>')+'</div>';
  if(s.live)h+='<p class="in-p">The real project can be explored directly:</p><div class="in-cta">'+internLinks(p,false)+'</div>';
  if(s.contrib)h+='<blockquote class="in-q"><b>From my résumé</b>'+esc(INTERN.contrib)+'</blockquote>';
  if(s.todo)h+='<div class="in-todo"><b>To be added</b><p>'+esc(s.todo)+'</p></div>';
  return h+'</div>'}).join('');
 return '<article><div class="cs-top"><div class="wrap"><a class="back" href="#/" data-back="internship">← Internship Experience</a><div class="eyebrow"><b>'+p.n+'</b> / '+esc(INTERN.company)+' — '+esc(INTERN.role)+'</div><h1>'+esc(p.title)+'</h1><p class="tag">'+esc(p.blurb)+'</p><ul class="in-tags" aria-label="Tags">'+p.tags.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul><dl class="facts">'+facts+'</dl><div class="proto-act">'+internLinks(p,false)+'</div></div></div>'+
 '<div class="wrap"><div class="cs-body"><nav class="toc" aria-label="Case study sections">'+toc+'</nav><div>'+body+'</div></div>'+
 (INTERN.items.length>1?'<a class="next" href="#/p/'+nx.id+'"><div class="eyebrow">Next internship project · '+nx.n+'</div><h2>'+esc(nx.title)+' →</h2></a>':'<a class="next back" href="#/" data-back="internship"><div class="eyebrow">Back to</div><h2>Internship Experience →</h2></a>')+'</div></article>';
}

/* ---------- LocalFurnish: native conversion of the supplied case-study HTML ---------- */
var LF_TOC=[['problem','Problem'],['research','Research'],['audience','Audience'],['competition','Competition'],['ia','Structure'],['flows','Flows'],['process','Process'],['solution','Solution']];
function lfCase(p){
 var idx=PROJECTS.indexOf(p),nx=PROJECTS[(idx+1)%PROJECTS.length];
 var protoBtn='<a class="lf-btn" href="'+esc(p.proto)+'" target="_blank" rel="noopener noreferrer">View Prototype '+ARROW+'</a>';
 var html=LF_HTML.replace('<div class="lf-swatches"','<div class="lf-protorow">'+protoBtn+'</div><div class="lf-swatches"').replace(/IMG(\d\d)/g,function(m,n){return A('cases/localfurnish/'+n+'.webp')});
 return '<article class="lfp"><div class="lf-top"><div class="wrap"><a class="back" href="#/" data-back="projects">← Back to Projects</a><div class="eyebrow"><b>'+p.n+'</b> / '+esc(p.kind)+'</div></div></div>'+
 '<div class="lf"><div class="lf-main lf-wrap">'+html+'</div><footer class="lf-wrap lf-foot">'+LF_FOOT+'</footer></div>'+
 '<div class="wrap lf-end"><div class="proto-act"><a class="btn solid" href="'+esc(p.proto)+'" target="_blank" rel="noopener noreferrer">View Prototype '+ARROW+'</a><a class="btn back" href="#/" data-back="projects" data-force="1">Back to Projects</a></div><a class="next" href="#/p/'+nx.id+'"><div class="eyebrow">Next project · '+nx.n+'</div><h2>'+esc(nx.title)+' →</h2></a></div></article>'}
function lfMount(root){
 var lf=root.querySelector('.lf');if(!lf)return;
 [].slice.call(lf.querySelectorAll('.lf-anno')).forEach(function(an){
  var pins=[].slice.call(an.querySelectorAll('.lf-pin')),lis=[].slice.call(an.querySelectorAll('.lf-notes li'));
  function on(i){pins.forEach(function(p,k){p.classList.toggle('on',k===i)});lis.forEach(function(l,k){l.classList.toggle('on',k===i)})}
  pins.forEach(function(p,i){['mouseenter','focus','click'].forEach(function(ev){p.addEventListener(ev,function(){on(i)})})});
  lis.forEach(function(l,i){['mouseenter','click'].forEach(function(ev){l.addEventListener(ev,function(){on(i)})})});
  an.addEventListener('mouseleave',function(){on(-1)})})}

/* ---------- Continuous original case study (one seamless column cut from the source PDF) ---------- */
function projectContinuous(p){
 var idx=PROJECTS.indexOf(p),nx=PROJECTS[(idx+1)%PROJECTS.length],pv=PROJECTS[(idx+PROJECTS.length-1)%PROJECTS.length],S=p.cont.secs;
 var toc=S.map(function(s,i){return '<a href="#s'+i+'" data-toc="s'+i+'">'+(i&&!/^\d/.test(s.h)?pad(i)+' · ':'')+esc(s.h)+'</a>'}).join('');
 var acts=(p.live?'<a class="btn solid" href="'+esc(p.live)+'" target="_blank" rel="noopener noreferrer">View Live Prototype '+ARROW+'</a>':'')+(p.figma?'<a class="btn solid" href="'+esc(p.figma)+'" target="_blank" rel="noopener noreferrer">View Figma Design '+ARROW+'</a>':'')+(p.proto?'<a class="btn solid" href="'+esc(p.proto)+'" target="_blank" rel="noopener noreferrer">View Interactive Prototype '+ARROW+'</a>':'')+(p.id==='farming'?'<a class="btn solid" href="'+PROTO_URL+'" target="_blank" rel="noopener noreferrer">View Interactive Prototype '+ARROW+'</a>':'');
 var fm=p.id==='farming';
 var body=S.map(function(s,i){
  var extra=s.video?'<figure class="fvid"><video controls playsinline preload="metadata" poster="'+esc(A('cases/farming/proto/field-poster.jpg'))+'" aria-label="Field video of the irrigation pump setup"><source src="'+esc(A('cases/farming/proto/field.mp4'))+'" type="video/mp4"></video></figure>':'';
  var act=s.protoBtn?'<div class="ct-act"><a class="btn solid" href="'+PROTO_URL+'" target="_blank" rel="noopener noreferrer">View Interactive Prototype '+ARROW+'</a></div>':'';
  return '<section class="cs-sec ct-sec rv" id="s'+i+'" aria-label="'+esc(s.h)+'">'+(s.imgs||[pad(i+1)]).map(function(f,k){return '<img loading="'+(i<2&&!k?'eager':'lazy')+'" decoding="async" width="'+(s.w||1200)+'" src="'+A('cases/'+p.id+'/c/'+f+'.jpg')+'" alt="'+esc((s.alts&&s.alts[k])||s.alt)+'">'}).join('')+extra+act+(s.txt?'<div class="sr-only">'+esc(s.txt)+'</div>':'')+'</section>'}).join('');
 return '<article class="ct" style="--ctbg:'+esc(p.cont.bg)+'"><div class="ct-top"><div class="wrap"><a class="back" href="#/" data-back="projects">'+(fm?'← Back to Projects':'← All projects')+'</a><div class="eyebrow"><b>'+p.n+'</b> / '+esc(p.kind)+' · '+esc(p.ctx)+'</div><h1 class="sr-only">'+esc(p.title)+'</h1>'+(acts?'<div class="ct-acts">'+acts+'</div>':'')+'</div></div>'+
 '<div class="wrap ct-wrap"><div class="cs-body"><nav class="toc" aria-label="Case study sections">'+toc+'</nav><div class="ct-scroll"><div class="ct-frame">'+body+'</div><p class="ct-hint">Swipe sideways to read at full size.</p></div></div>'+
 (fm?'<div class="proto-act ct-end"><a class="btn solid" href="'+PROTO_URL+'" target="_blank" rel="noopener noreferrer">View Interactive Prototype '+ARROW+'</a><a class="btn back" href="#/" data-back="projects" data-force="1">Back to Projects</a></div>':'')+'<a class="prev" href="#/p/'+pv.id+'"><div class="eyebrow">← Previous project · '+pv.n+'</div><h3>'+esc(pv.title)+'</h3></a><a class="next" href="#/p/'+nx.id+'"><div class="eyebrow">Next project · '+nx.n+'</div><h2>'+esc(nx.title)+' →</h2></a></div></article>';
}
function project(p){
 if(p.lf)return lfCase(p);
 if(p.cont)return projectContinuous(p);
 if(p.secs)return internCase(p);
 if(p.original)return projectOriginal(p);
 var idx=PROJECTS.indexOf(p),nx=PROJECTS[(idx+1)%PROJECTS.length],pv=PROJECTS[(idx+PROJECTS.length-1)%PROJECTS.length];
 var role=p.role?'<div class="role"><b>My role</b><p>'+esc(p.role)+'</p></div>':'<div class="role ph"><b>My role · placeholder</b><p>The source document does not state my individual contribution. Edit this line in <code>data.js</code> (<code>role</code>) with exactly what I did versus the team.</p></div>';
 var legend='<div class="legend" aria-label="Evidence labels">Every claim carries a label: '+['F','I','P','S','V','T'].map(tag).join('')+'</div>';
 var facts=p.facts.map(function(f){return '<div><dt>'+esc(f[0])+'</dt><dd>'+esc(f[1])+'</dd></div>'}).join('');
 var toc=p.blocks.map(function(b,i){return '<a href="#s'+i+'" data-toc="s'+i+'">'+b.l+' · '+esc(b.h)+'</a>'}).join('')+'<a href="#orig" data-toc="orig">Original pages</a>';
 var body=p.blocks.map(function(b,i){return '<div class="cs-sec" id="s'+i+'"><div class="eyebrow"><b>'+b.l+'</b> / '+pad(p.blocks.length)+'</div><h2>'+esc(b.h)+'</h2>'+b.b.map(blk).join('')+'</div>'}).join('');
 var n=IMG[p.id],pages='';for(var i=1;i<=n;i++){pages+='<button type="button" class="pg" data-lb="'+i+'" aria-label="Open page '+i+' of '+n+' full size"><img loading="'+(i<2?'eager':'lazy')+'" decoding="async" width="1200" height="1500" src="'+A('cases/'+p.id+'/'+pad(i)+'.jpg')+'" alt="'+esc(p.short)+' original case study, part '+i+' of '+n+'"></button>'}
 return '<article><div class="cs-top"><div class="wrap"><a class="back" href="#/" data-back="projects">← All projects</a><div class="eyebrow"><b>'+p.n+'</b> / '+esc(p.kind)+' · '+esc(p.ctx)+'</div><h1>'+esc(p.title)+'</h1><p class="tag">'+esc(p.tagline)+'</p><dl class="facts">'+facts+'</dl>'+role+(p.live?'<div class="proto-act"><a class="btn solid" href="'+esc(p.live)+'" target="_blank" rel="noopener noreferrer">View Live Prototype '+ARROW+'</a><span>Opens the published Figma Sites prototype in a new tab.</span></div>':'')+(p.figma?'<div class="proto-act"><a class="btn solid" href="'+esc(p.figma)+'" target="_blank" rel="noopener noreferrer">View Figma Design '+ARROW+'</a><span>Opens the design file in Figma in a new tab.</span></div>':'')+legend+'</div></div>'+
 '<div class="wrap"><div class="hero-img rv"><img width="1200" height="520" src="'+A('cases/'+p.id+'/'+PIC[p.id][0]+'.jpg')+'" alt="Cover of the '+esc(p.short)+' case study"></div><div class="cs-body"><nav class="toc" aria-label="Case study sections">'+toc+'</nav><div>'+body+'<div class="cs-sec orig" id="orig"><div class="eyebrow"><b>●</b> Source</div><h2>Original case study pages</h2><p>The complete original document, unedited, so every figure, chart and screen can be checked against the write-up above.</p><div class="pages" data-n="'+n+'" data-id="'+p.id+'">'+pages+'</div></div></div></div>'+
 '<a class="prev" href="#/p/'+pv.id+'"><div class="eyebrow">← Previous project · '+pv.n+'</div><h3>'+esc(pv.title)+'</h3></a><a class="next" href="#/p/'+nx.id+'"><div class="eyebrow">Next project · '+nx.n+'</div><h2>'+esc(nx.title)+' →</h2></a></div></article>';
}

/* ---------- farming: the original PDF, section by section ---------- */
var PROTO_URL='https://www.figma.com/design/4zOKEZfRw6NTqrVg1Fu6Up/UX-DESIGN-PROJECT?node-id=1200-1664&t=Ql9NvJIosYfmlIxc-1';
function projectOriginal(p){
 var idx=PROJECTS.indexOf(p),nx=PROJECTS[(idx+1)%PROJECTS.length],pv=PROJECTS[(idx+PROJECTS.length-1)%PROJECTS.length],N=IMG[p.id],S=p.sections;
 var role='<div class="role ph"><b>My role · placeholder</b><p>The source document does not state my individual contribution. Edit this line in <code>data.js</code> (<code>role</code>) with exactly what I did versus the team.</p></div>';
 var facts=p.facts.map(function(f){return '<div><dt>'+esc(f[0])+'</dt><dd>'+esc(f[1])+'</dd></div>'}).join('');
 var toc=S.map(function(s,i){return '<a href="#s'+i+'" data-toc="s'+i+'">'+pad(i+1)+' · '+esc(s.h)+'</a>'}).join('');
 var body=S.map(function(s,i){
  var imgs=s.imgs.map(function(n,k){return '<button type="button" class="pg" data-lb="'+n+'" aria-label="Open '+esc(s.alt[k])+' full size"><img loading="'+(n<3?'eager':'lazy')+'" decoding="async" width="1920" src="'+A('cases/'+p.id+'/'+pad(n)+'.jpg')+'" alt="'+esc(s.alt[k])+'"></button>'}).join('');
  var extra='';
  if(s.video)extra='<figure class="fvid"><video controls playsinline preload="metadata" poster="'+esc(A('cases/farming/proto/field-poster.jpg'))+'" aria-label="Field video of the irrigation pump setup"><source src="'+esc(A('cases/farming/proto/field.mp4'))+'" type="video/mp4"></video><figcaption>Field video of the irrigation setup shown in the photo above.</figcaption></figure>';
  if(s.proto)extra='<div class="proto-act"><a class="btn solid" href="'+PROTO_URL+'" target="_blank" rel="noopener noreferrer">View Interactive Prototype '+ARROW+'</a><span>Opens the original MorphFlow prototype in Figma.</span></div>';
  return '<div class="cs-sec" id="s'+i+'"><div class="eyebrow"><b>'+pad(i+1)+'</b> / '+pad(S.length)+'</div><h2>'+esc(s.h)+'</h2><div class="pages fm-pages" data-n="'+N+'" data-id="'+p.id+'">'+imgs+'</div>'+extra+'</div>'}).join('');
 return '<article class="fm"><div class="cs-top"><div class="wrap"><a class="back" href="#/" data-back="projects">← All projects</a><div class="eyebrow"><b>'+p.n+'</b> / '+esc(p.kind)+' · '+esc(p.ctx)+'</div><h1>'+esc(p.title)+'</h1><p class="tag">'+esc(p.tagline)+'</p><dl class="facts">'+facts+'</dl>'+role+'<p class="fm-note">This is my original case study, shown section by section exactly as I made it. Select any image to view it full size.</p></div></div>'+
 '<div class="wrap"><div class="cs-body"><nav class="toc" aria-label="Case study sections">'+toc+'</nav><div>'+body+'</div></div>'+
 '<a class="prev" href="#/p/'+pv.id+'"><div class="eyebrow">← Previous project · '+pv.n+'</div><h3>'+esc(pv.title)+'</h3></a><a class="next" href="#/p/'+nx.id+'"><div class="eyebrow">Next project · '+nx.n+'</div><h2>'+esc(nx.title)+' →</h2></a></div></article>';
}

/* ---------- head tracking (pre-rendered frames, one crisp frame per tick) ---------- */
var headRAF=0;
function initHead(){
 var cv=$('#head');if(!cv)return;var g=cv.getContext('2d'),N=64,frames=[],loaded=0,center=new Image(),idx=-1,cur=0,mx=0,my=0,moved=false;
 center.onload=function(){if(idx<0)g.drawImage(center,0,0,400,400)};center.src=A('frames/center.webp');
 for(var k=0;k<N;k++){var im=new Image();im.onload=function(){loaded++};im.src=A('frames/f'+pad(k)+'.webp');frames.push(im)}
 if(reduce)return;
 function lerp(a,b,t){var d=Math.atan2(Math.sin(b-a),Math.cos(b-a));return a+d*t}
 window.addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;moved=true},{passive:true});
 (function loop(){
  if(!$('#head')){return}
  var r=cv.getBoundingClientRect(),dx=mx-(r.left+r.width/2),dy=my-(r.top+r.height*.45),dead=!moved||Math.hypot(dx,dy)<Math.min(innerWidth,innerHeight)*.12,want;
  if(dead)want=-2;else{cur=lerp(cur,Math.atan2(dy,dx),.26);var a=((cur%(Math.PI*2))+Math.PI*2)%(Math.PI*2);want=Math.round(a/(Math.PI*2)*N)%N}
  if(want!==idx&&loaded===N){idx=want;g.clearRect(0,0,400,400);g.drawImage(want===-2?center:frames[want],0,0,400,400)}
  headRAF=requestAnimationFrame(loop)})();
}

/* ---------- hero: Interactive Particles on the name ---------- */
var heroFX=null;
function nameFallback(root){ /* no WebGL / CDN unreachable: show the name as a still image, never an empty hero */
 if(!root.isConnected||root.querySelector('canvas'))return;
 var cv=window.makeNameCanvas(root.clientWidth||innerWidth,root.clientHeight||innerHeight);cv.className='ip-canvas ip-fb';cv.setAttribute('aria-hidden','true');root.appendChild(cv)}
function mountHero(){
 var root=$('#ip-root');if(!root)return;if(heroFX){heroFX.destroy();heroFX=null}
 var tries=0,done=false;
 function go(){ if(done||!root.isConnected)return;
  if(window.InteractiveParticles){done=true;heroFX=window.InteractiveParticles.mount(root,{background:'transparent',idleSweep:true,onFail:function(){nameFallback(root)}})}
  else if(tries++<50)setTimeout(go,100);else{done=true;nameFallback(root)}}
 var fontsReady=(document.fonts&&document.fonts.load)?Promise.race([document.fonts.load("700 100px Kanit"),new Promise(function(r){setTimeout(r,1500)})]):Promise.resolve();
 fontsReady.then(go,go)}

/* ---------- interactions ---------- */
var io;
function reveal(){
 if(io)io.disconnect();
 io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.04,rootMargin:"0px 0px -4% 0px"});
 $$('.rv').forEach(function(el,i){if(reduce){el.classList.add('in')}else io.observe(el)});
}
function stackFx(){
 var cards=$$('.card');if(!cards.length||reduce||window.innerWidth<=900)return;
 cards.forEach(function(c,i){var nxt=cards[i+1];if(!nxt)return;var top=c.getBoundingClientRect().top,nt=nxt.getBoundingClientRect().top;
  var d=Math.max(0,Math.min(1,1-(nt-(top+40))/(c.offsetHeight*.9)));c.style.transform='scale('+(1-d*.05)+')';c.style.filter='brightness('+(1-d*.35)+')'})
}
function spy(sel,attr,list){
 var y=innerHeight*.35,cur=null;list.forEach(function(el){if(el.getBoundingClientRect().top<=y)cur=el});
 return cur}
/* Spotlight Navbar (VengeanceUI) */
var NAV_ITEMS=[{label:'Home',href:'#/',sec:'top'},{label:'About',href:'#about',sec:'about'},{label:'Projects',href:'#projects',sec:'projects'},{label:'Resume',href:'#resume',sec:'resume'},{label:'Contact',href:'#contact',sec:'contact'}];
var NAV_OF={top:0,about:1,skills:1,recognition:1,projects:2,internship:2,resume:3,contact:4},navLock=0;
var SN=VUI.spotlightNav($('#sn-root'),{items:NAV_ITEMS,defaultActiveIndex:0,onItemClick:function(it,i){navLock=Date.now()+1100}});

function parFx(){if(reduce)return;$$('[data-par]').forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight+50)return;var o=((r.top+r.height/2)-innerHeight/2)/innerHeight;el.style.setProperty('--py',(-o*18).toFixed(1)+'px')})}
function onScroll(){
 var h=document.documentElement,p=h.scrollTop/((h.scrollHeight-h.clientHeight)||1);$('#progress').style.transform='scaleX('+Math.min(1,p)+')';
 stackFx();parFx();
 var secs=$$('#top,#projects,#internship,#about,#skills,#recognition,#resume,#contact');
 if(!secs.length)SN.setActive(-1);
 if(secs.length&&Date.now()>navLock){var cur=spy('','',secs),id=cur&&cur.id;SN.setActive(id in NAV_OF?NAV_OF[id]:0)}
 var tocs=$$('.toc a');if(tocs.length){var ss=$$('.cs-sec'),c=spy('','',ss),cid=c&&c.id;tocs.forEach(function(a){a.classList.toggle('on',a.getAttribute('data-toc')===cid)})}
}
var ticking=false;window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(function(){ticking=false;onScroll()})}},{passive:true});
window.addEventListener('resize',onScroll);


/* ---------- router ---------- */
var pending=null;
var lastHomeY=null,pendingY=null;
function route(first){
 var h=location.hash||'#/',m=h.match(/^#\/p\/([a-z]+)/),p=m&&byId(m[1]);
 if(p&&!first&&document.body.dataset.page==='home')lastHomeY=window.pageYOffset;
 cancelAnimationFrame(headRAF);
 function paint(){
  if(p){view.innerHTML=project(p);document.title=p.title+' · Sejal Bankey';document.body.dataset.page='case'}
  else{view.innerHTML=home();document.title='Sejal Bankey · UI/UX Designer Portfolio';document.body.dataset.page='home'}
  window.scrollTo({top:0,behavior:'instant'});view.classList.remove('out');reveal();initHead();var hh=$('#top');if(hh)LightLines.mount(hh);if(!$('#ip-root')&&heroFX){heroFX.destroy();heroFX=null}mountHero();var cr=$('#char-root');if(cr)CharFollow.mount(cr,{src:A('frames/char.webp')});var pr=$('#pc-root');if(pr)ProjectCarousel.mount(pr,{items:PROJECTS,resolve:A});mountVUI();wire();$$('[data-ig]').forEach(igInit);APKC.mount(document);lfMount(document);
  var proc=$('#proc');if(proc){var po=new IntersectionObserver(function(es){if(es[0].isIntersecting){proc.classList.add('in');po.disconnect()}},{threshold:.3});if(reduce)proc.classList.add('in');else po.observe(proc)}
  if(!p&&pendingY!=null){var y=pendingY;pendingY=null;pending=null;window.scrollTo({top:y,behavior:'instant'})}
  else if(!p&&pending){var t=document.getElementById(pending);pending=null;if(t)setTimeout(function(){t.scrollIntoView()},30)}
  onScroll();view.focus&&view.focus({preventScroll:true});
 }
 if(first||reduce){paint()}else{view.classList.add('out');setTimeout(paint,320)}
}

/* ---------- VengeanceUI mounts: Gooey Search, Creepy Button, Social Flip Button ---------- */
var SEARCH_SKIP={href:1,cover:1,imgs:1,video:1,proto:1,original:1,id:1,n:1,card:0};
function flatText(o,out){
 if(o==null)return;if(typeof o==='string'){out.push(o);return}
 if(Array.isArray(o)){o.forEach(function(x){flatText(x,out)});return}
 if(typeof o==='object')Object.keys(o).forEach(function(k){if(!SEARCH_SKIP[k])flatText(o[k],out)})}
function searchIndex(){
 return PROJECTS.map(function(p){
  var t=[];flatText([p.title,p.short,p.kind,p.ctx,p.tagline,p.card,p.who,p.cat,p.sum,p.facts,p.role,p.blocks,p.sections&&p.sections.map(function(s){return [s.h,s.alt]})],t);
  return {p:p,head:(p.title+' '+p.short+' '+p.kind+' '+p.ctx).toLowerCase(),all:t.join(' ').toLowerCase()}})}
function searchProjects(q){
 var toks=q.toLowerCase().trim().split(/\s+/).filter(Boolean);if(!toks.length)return [];
 var idx=searchIndex(),hits=[];
 idx.forEach(function(r,i){if(toks.every(function(t){return r.all.indexOf(t)>-1}))hits.push({p:r.p,s:toks.every(function(t){return r.head.indexOf(t)>-1})?0:1,i:i})});
 hits.sort(function(a,b){return a.s-b.s||a.i-b.i});return hits.map(function(h){return h.p})}
var SVGI={linkedin:'<svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true"><path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8c0-14.3 5.7-27.9 15.8-38S39.6 0 53.8 0s27.9 5.7 38 15.8 15.8 23.8 15.8 38c0 29.7-24.1 54.3-53.8 54.3M447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z"/></svg>',instagram:'<svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true"><path d="M224.3 141a115 115 0 1 0-.6 230 115 115 0 1 0 .6-230m-.6 40.4a74.6 74.6 0 1 1 .6 149.2 74.6 74.6 0 1 1-.6-149.2m93.4-45.1a26.8 26.8 0 1 1 53.6 0 26.8 26.8 0 1 1-53.6 0m129.7 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8M399 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1"/></svg>',whatsapp:'<svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157m-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1s56.2 81.2 56.1 130.5c0 101.8-84.9 184.6-186.6 184.6m101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8s-14.3 18-17.6 21.8c-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2s-9.7 1.4-14.8 6.9c-5.1 5.6-19.4 19-19.4 46.3s19.9 53.7 22.6 57.4c2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4s4.6-24.1 3.2-26.4c-1.3-2.5-5-3.9-10.5-6.6"/></svg>',mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>',file:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>'};
var vuiGS=null;
function mountVUI(){
 AboutMe.mount($('#about'));
 var gs=$('#gs-root');
 if(gs&&!vuiGS){var byLabel={};PROJECTS.forEach(function(p){byLabel[p.short]=p});
  vuiGS=VUI.gooeySearch(gs,{placeholder:'Search projects…',buttonLabel:'Search',debounceMs:350,maxResults:5,emptyLabel:'No results',
   onSearch:function(q){return searchProjects(q).map(function(p){return p.short})},
   titleOf:function(l){return byLabel[l]?byLabel[l].title:''},
   onSelect:function(l){var p=byLabel[l];if(p)location.hash='#/p/'+p.id}})}
  var xb=$('#xb-root');
 if(xb)VUI.expandableBento(xb,{items:[
  {id:1,title:'Design Pitch 2026 — Top 50 Honoree',subtitle:'UMO Design Foundation · UXINDIA Design Leadership Week 2026',description:'Certificate of Recognition presented to Sejal Bankey as a Top 50 Honoree at Design Pitch 2026.',
   icon:'<img src="'+A('cases/certs/01.jpg')+'" alt="" loading="lazy" decoding="async">',
   content:'<img class="xb-cert" src="'+A('cases/certs/01.jpg')+'" alt="Certificate of Recognition: Sejal Bankey, Top 50 Honoree at Design Pitch 2026, presented by UMO Design Foundation" decoding="async"><dl class="xb-facts"><div><dt>Award</dt><dd>Top 50 Honoree</dd></div><div><dt>Event</dt><dd>Design Pitch 2026</dd></div><div><dt>Organization</dt><dd>UMO Design Foundation</dd></div><div><dt>Recognition</dt><dd>UXINDIA Design Leadership Week 2026, Bengaluru, India</dd></div></dl>'},
  {id:2,title:'Demola Global — Co-Creation Project',subtitle:'Decision-Ready Maintenance Guidance 2 · 13 April 2026',description:'Certificate of participation in a multidisciplinary co-creation team, issued by Demola Global.',
   icon:'<img src="'+A('cases/certs/02.jpg')+'" alt="" loading="lazy" decoding="async">',
   content:'<img class="xb-cert" src="'+A('cases/certs/02.jpg')+'" alt="Demola Global certificate: Sejal Bankey was part of a multidisciplinary co-creation team on Decision-Ready Maintenance Guidance 2, dated 2026-04-13" decoding="async"><dl class="xb-facts"><div><dt>Project</dt><dd>Decision-Ready Maintenance Guidance 2</dd></div><div><dt>Organization</dt><dd>Demola Global</dd></div><div><dt>Recognition</dt><dd>Certificate of participation in a multidisciplinary co-creation team</dd></div><div><dt>Date on certificate</dt><dd>13 April 2026</dd></div></dl>'}]});
 var cta=$('#cta-root');if(cta)VUI.creepyButton(cta,{label:'View My Projects',sec:'projects'});
 var sf=$('#sf-root');
 if(sf)VUI.socialFlip(sf,{items:[
  {letter:'C',label:'LinkedIn',icon:SVGI.linkedin,link:'LinkedIn'},
  {letter:'O',label:'Send me an email',href:'mailto:'+EMAIL,icon:SVGI.mail},
  {letter:'N',label:'Instagram',icon:SVGI.instagram,link:'Instagram'},
  {letter:'T',label:'WhatsApp',icon:SVGI.whatsapp,link:'WhatsApp'},
  {letter:'A',label:'Send me an email',href:'mailto:'+EMAIL,icon:SVGI.mail},
  {letter:'C',label:'About me',href:'#about',sec:'about',icon:SVGI.user},
  {letter:'T',label:'Resume',href:'#resume',sec:'resume',icon:SVGI.file}].filter(function(it){return !it.link||LINKS[it.link]}).map(function(it,i,arr){
   if(it.link){it.href=LINKS[it.link];it.external=true}
   it.letter=(arr.length===7?'CONTACT':'HELLO'.slice(0,arr.length))[i]||it.letter;
   return it})})
}
function wire(){
 /* contact, copy: handled by the Social Flip Button tile */
}
document.addEventListener('click',function(e){
 var zi=e.target.closest('img.in-zoom');if(zi){openZoom(zi.currentSrc||zi.src,zi.alt);return}
 var im=e.target.closest('.in-card .in-media');if(im&&!e.target.closest('a')){location.hash='#/p/'+im.closest('.in-card').dataset.id;return}
 var bk=e.target.closest('a.back[data-back]');
 if(bk){e.preventDefault();var to=bk.getAttribute('data-back');if(lastHomeY!=null&&!bk.hasAttribute('data-force')){pendingY=lastHomeY;pending=null}else{pendingY=null;pending=to}if(document.body.dataset.page==='case')location.hash='#/';else{var tt=document.getElementById(to);if(tt)tt.scrollIntoView()}return}
 var s=e.target.closest('[data-sec]');
 if(s){e.preventDefault();var id=s.getAttribute('data-sec');if(id==='top'){if(document.body.dataset.page==='case'){location.hash='#/'}else window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});return}
  if(document.body.dataset.page==='case'){pending=id;location.hash='#/'}else{var t=document.getElementById(id);if(t)t.scrollIntoView({behavior:reduce?'auto':'smooth'})}return}
 var t=e.target.closest('.toc a');
 if(t){e.preventDefault();var el=document.getElementById(t.getAttribute('data-toc'));if(el)el.scrollIntoView({behavior:reduce?'auto':'smooth'})}
 var sec=e.target.closest('.card');
});
(function(){var so=document.getElementById('soc');if(so)so.innerHTML=['LinkedIn','Behance'].map(function(k){return LINKS[k]?'<a href="'+LINKS[k]+'" target="_blank" rel="noopener">'+k+'</a>':''}).join('')})();
window.addEventListener('hashchange',function(){route(false)});
route(true);

/* lightbox for original case study pages */
(function(){var lb,cur=0,n=0,id='',last;
function src(i){return A('cases/'+id+'/'+pad(i)+'.jpg')}
function show(i){cur=((i-1+n)%n)+1;lb.querySelector('img').src=src(cur);lb.querySelector('.lc').textContent=cur+' / '+n}
function open(c,i,t){id=c.getAttribute('data-id');n=+c.getAttribute('data-n');last=t;
 if(!lb){lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Full size case study page');
  lb.innerHTML='<button class="lx" aria-label="Close">×</button><button class="lp" aria-label="Previous page">←</button><img alt=""><button class="ln" aria-label="Next page">→</button><div class="lc" aria-live="polite"></div>';document.body.appendChild(lb);
  lb.addEventListener('click',function(e){var t=e.target;if(t===lb||t.classList.contains('lx'))close();else if(t.classList.contains('lp'))show(cur-1);else if(t.classList.contains('ln'))show(cur+1)})}
 lb.classList.add('on');document.body.style.overflow='hidden';show(i);lb.querySelector('.lx').focus()}
function close(){lb.classList.remove('on');document.body.style.overflow='';last&&last.focus()}
document.addEventListener('click',function(e){var b=e.target.closest('.pg');if(b)open(b.closest('.pages'),+b.getAttribute('data-lb'),b)});
document.addEventListener('keydown',function(e){if(!lb||!lb.classList.contains('on'))return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='ArrowRight')show(cur+1);else if(e.key==='Tab'){var f=lb.querySelectorAll('button');var a=document.activeElement;if(e.shiftKey&&a===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}}});
})();
})();



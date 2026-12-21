var re=Object.defineProperty;var oe=(e,i,t)=>i in e?re(e,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[i]=t;var _=(e,i,t)=>oe(e,typeof i!="symbol"?i+"":i,t);(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))l(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&l(n)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function l(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const X1=1,ee=20,ae=["+","−","×","÷"],m1=e=>Number.isInteger(e)&&e>=X1&&e<=ee;function se(e){const i={"+":[],"−":[],"×":[],"÷":[]};for(let t=X1;t<=ee;t++)m1(e-t)&&i["+"].push(`${t}+${e-t}`),m1(t-e)&&i["−"].push(`${t}−${t-e}`),e%t===0&&m1(e/t)&&i["×"].push(`${t}×${e/t}`),m1(t*e)&&i["÷"].push(`${t*e}÷${t}`);return i}const ce={"+":6,"−":3,"×":1,"÷":1};function ne(e,i){const t=se(e),l=ae.map(n=>({weight:ce[n],items:t[n]})).filter(n=>n.items.length>0);if(!l.length)throw new Error(`No sum makes ${e}`);let r=i()*l.reduce((n,f)=>n+f.weight,0);const s=l.find(n=>(r-=n.weight)<0)??l[l.length-1];return s.items[Math.floor(i()*s.items.length)]}function fe(e,i){return[String(e),ne(e,i)]}const de={"+":"#e0457b","−":"#2b7fd6","×":"#1f9e6e","÷":"#c26a00"};function Y1(e){const i=[0,130,120,84,60,54][e.length]??48,t=e.split(/([+−×÷])/).map((l,r)=>{const s=de[l];return`<tspan${s?` fill="${s}"`:""}${r?' dx="5"':""}>${l}</tspan>`}).join("");return`<svg class="cartoon number" viewBox="0 0 200 200" aria-hidden="true"><text x="100" y="104" text-anchor="middle" dominant-baseline="central" font-size="${i}" font-weight="900" fill="#3a2c6b">${t}</text></svg>`}const w=(e,i,t)=>`
  <radialGradient id="g${e}" cx="38%" cy="34%" r="70%">
    <stop offset="0" stop-color="${i}"/>
    <stop offset="1" stop-color="${t}"/>
  </radialGradient>`,$='<ellipse cx="72" cy="66" rx="20" ry="12" fill="#fff" opacity=".35" transform="rotate(-35 72 66)"/>',a=(e,i,t=7)=>`<circle cx="${e}" cy="${i}" r="${t}" fill="#222"/><circle cx="${e+t*.35}" cy="${i-t*.35}" r="${t*.38}" fill="#fff"/>`,k=(e,i,t=9)=>`<path d="M${e-t} ${i} Q${e} ${i+t*.9} ${e+t} ${i}" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>`,c=(e,i)=>`<ellipse cx="${e}" cy="${i}" rx="7" ry="4.5" fill="#ff6f91" opacity=".45"/>`,O=(e,i,t,l,r=-90)=>Array.from({length:e},(s,n)=>{const f=(r+360/e*n)*Math.PI/180,d=l[n%l.length];return`${(i+d*Math.cos(f)).toFixed(1)},${(t+d*Math.sin(f)).toFixed(1)}`}).join(" "),E1=e=>`${e}<g transform="translate(200 0) scale(-1 1)">${e}</g>`,Q1=(e,i="#4fc3f7")=>`<path d="M20 ${e} Q40 ${e-10} 60 ${e} T100 ${e} T140 ${e} T180 ${e}" stroke="${i}" stroke-width="6" fill="none" stroke-linecap="round"/>`,pe={orca:()=>`
    <path d="M50 116 C40 104 26 98 14 78 C28 82 38 86 44 92 C40 80 44 70 52 62 C58 82 60 98 62 112 Z" fill="#1f2a33"/>
    <path d="M92 82 C94 58 100 38 106 22 C114 40 124 62 128 80 Z" fill="#1f2a33"/>
    <path d="M44 116 C50 84 90 72 128 74 C160 76 186 96 186 118 C186 140 160 152 120 152 C84 152 52 142 44 116 Z" fill="#263238"/>
    <path d="M186 120 C178 142 150 152 118 150 C96 148 80 142 72 134 C110 140 156 136 186 120 Z" fill="#fff"/>
    <path d="M112 120 C124 116 138 124 134 134 C124 138 112 132 112 120 Z" fill="#cfd8dc" opacity=".55"/>
    <ellipse cx="146" cy="98" rx="17" ry="9" fill="#fff" transform="rotate(-12 146 98)"/>
    <path d="M102 136 Q94 156 80 160 Q100 162 116 140 Z" fill="#1f2a33"/>
    ${a(150,99,6)}
    <path d="M160 126 Q172 132 184 122" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${c(160,116)}`,narwhal:()=>`
    <path d="M136 92 L192 24 L144 100 Z" fill="#fff3d6" stroke="#d7c49e" stroke-width="2" stroke-linejoin="round"/>
    ${[0,1,2,3,4,5].map(e=>{const i=.12+e*.14,t=140+52*i,l=96-72*i,r=7*(1-i);return`<path d="M${(t-r).toFixed(1)} ${(l-r*.4).toFixed(1)} L${(t+r).toFixed(1)} ${(l+r*.9).toFixed(1)}" stroke="#c9b58a" stroke-width="2.5" stroke-linecap="round"/>`}).join("")}
    <path d="M48 122 C38 110 26 104 14 84 C28 88 38 92 42 98 C38 86 42 76 50 68 C56 88 58 104 60 118 Z" fill="#7d93ab"/>
    <path d="M42 122 C46 92 80 82 112 84 C146 86 166 104 166 126 C166 148 140 160 108 160 C76 160 46 148 42 122 Z" fill="#94aac2"/>
    <path d="M60 140 C88 156 136 158 164 136 C156 152 134 160 108 160 C84 160 66 152 60 140 Z" fill="#e3ebf3"/>
    ${[[78,106,5],[96,98,4],[72,124,4],[112,104,3],[90,118,3]].map(([e,i,t])=>`<circle cx="${e}" cy="${i}" r="${t}" fill="#7d93ab"/>`).join("")}
    <path d="M104 146 Q96 164 82 168 Q102 170 118 150 Z" fill="#7d93ab"/>
    ${a(138,112,7)}${k(148,132,9)}${c(132,130)}`,beluga:()=>`
    <path d="M52 124 C42 112 28 106 16 86 C30 90 40 94 46 100 C42 88 46 78 54 70 C60 90 62 106 64 120 Z" fill="#d7e3ee" stroke="#a9bccd" stroke-width="3" stroke-linejoin="round"/>
    <path d="M46 126 C46 98 78 88 104 90 C110 66 132 52 154 56 C178 60 188 82 184 102 L192 112 C190 122 180 126 170 126 C156 148 130 158 100 158 C70 158 46 148 46 126 Z" fill="#f4f8fc" stroke="#a9bccd" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="142" cy="72" rx="16" ry="9" fill="#fff" transform="rotate(-25 142 72)"/>
    <path d="M100 140 Q92 160 78 164 Q98 166 114 144 Z" fill="#d7e3ee" stroke="#a9bccd" stroke-width="3" stroke-linejoin="round"/>
    ${a(150,98,7)}
    <path d="M172 116 Q182 122 190 114" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${c(158,116)}`,walrus:()=>`
    <path d="M40 170 C30 120 50 76 100 74 C150 76 170 120 160 170 Z" fill="#a1785e"/>
    ${E1('<path d="M58 140 C40 150 28 166 30 176 C46 178 62 168 72 154 Z" fill="#8a6450"/>')}
    <ellipse cx="100" cy="72" rx="48" ry="44" fill="#b08468"/>
    <path d="M88 108 L84 168 L98 110 Z M112 108 L116 168 L102 110 Z" fill="#fffaf0" stroke="#d8cbb0" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="84" cy="98" rx="20" ry="16" fill="#e0b896"/>
    <ellipse cx="116" cy="98" rx="20" ry="16" fill="#e0b896"/>
    ${[[76,94],[86,102],[72,104],[124,94],[114,102],[128,104]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="2.2" fill="#7a5644"/>`).join("")}
    ${E1('<path d="M68 96 L40 88 M68 102 L38 104 M70 108 L42 118" stroke="#7a5644" stroke-width="2.5" stroke-linecap="round"/>')}
    <ellipse cx="100" cy="84" rx="9" ry="6" fill="#5d4037"/>
    ${a(82,60,7)}${a(118,60,7)}${c(68,76)}${c(132,76)}`,"sea-lion":()=>`
    <path d="M24 180 C30 160 60 152 100 152 C140 152 170 160 176 180 Z" fill="#b0bec5"/>
    <path d="M66 160 C46 164 32 174 38 180 C58 180 74 172 80 162 Z" fill="#4e342e"/>
    <path d="M64 162 C54 124 72 96 96 82 C100 70 104 60 112 54 L146 62 C142 80 132 90 128 100 C126 124 124 144 116 162 Z" fill="#6d4c41"/>
    <path d="M100 104 C114 110 122 128 118 160 L98 160 C104 138 104 120 100 104 Z" fill="#8d6e63"/>
    <path d="M118 116 C128 132 136 150 142 166 C128 170 114 162 110 152 Z" fill="#4e342e"/>
    <circle cx="124" cy="52" r="26" fill="#6d4c41"/>
    <path d="M138 46 C154 42 174 46 180 56 C176 66 156 68 140 64 Z" fill="#a1887f"/>
    <ellipse cx="178" cy="54" rx="5" ry="4" fill="#222"/>
    <path d="M160 64 l-6 10 M166 64 l0 11 M172 63 l5 9" stroke="#3e2723" stroke-width="2" stroke-linecap="round"/>
    <path d="M104 40 Q98 34 100 28" stroke="#4e342e" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${a(128,44,7)}${c(122,62)}`,"sea-otter":()=>`
    ${Q1(150)}
    <path d="M150 104 C162 86 176 78 186 82 C188 94 176 104 160 110 Z" fill="#6d4c41"/>
    <path d="M146 114 C160 104 178 104 188 112 C184 122 168 126 150 124 Z" fill="#6d4c41"/>
    <path d="M60 104 C70 82 120 80 160 96 C174 102 176 126 160 134 C120 148 72 146 60 130 Z" fill="#8d6e63"/>
    <path d="M78 104 C100 92 136 96 152 108 C150 124 120 136 84 130 Z" fill="#a1887f"/>
    <polygon points="${O(9,112,112,[20,20],180).split(" ").slice(0,5).join(" ")} 112,128" fill="#ffccbc"/>
    <path d="M112 128 L96 110 M112 128 L104 104 M112 128 L112 102 M112 128 L120 104 M112 128 L128 110" stroke="#ff8a65" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="96" cy="120" rx="9" ry="7" fill="#6d4c41"/>
    <ellipse cx="128" cy="120" rx="9" ry="7" fill="#6d4c41"/>
    <circle cx="44" cy="96" r="12" fill="#6d4c41"/>
    <circle cx="58" cy="106" r="32" fill="#8d6e63"/>
    <ellipse cx="54" cy="114" rx="24" ry="18" fill="#efe1d1"/>
    <ellipse cx="54" cy="108" rx="6" ry="4.5" fill="#3e2723"/>
    <path d="M46 112 l-16 -4 M46 116 l-16 2 M62 112 l16 -4 M62 116 l16 2" stroke="#8d6e63" stroke-width="2" stroke-linecap="round"/>
    ${a(44,94,6)}${a(66,94,6)}${k(54,118,6)}`,manatee:()=>`
    ${Q1(176)}
    <path d="M54 120 L34 120" stroke="#7b8794" stroke-width="22" stroke-linecap="round"/>
    <ellipse cx="30" cy="120" rx="20" ry="26" fill="#7b8794"/>
    <path d="M40 124 C40 90 80 76 120 78 C160 80 184 100 184 124 C184 148 160 160 116 160 C74 160 40 152 40 124 Z" fill="#9aa6b2"/>
    <path d="M70 146 C100 160 150 160 176 140 C168 154 146 160 116 160 C94 160 78 154 70 146 Z" fill="#b7c1cb"/>
    <path d="M112 146 Q104 166 90 172 Q112 172 126 150 Z" fill="#7b8794"/>
    <ellipse cx="170" cy="118" rx="20" ry="16" fill="#b7c1cb"/>
    ${[[162,114],[170,120],[178,114],[164,124],[176,124]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="1.8" fill="#5f6b77"/>`).join("")}
    <path d="M184 114 l10 -4 M186 120 l10 0 M184 126 l10 4" stroke="#5f6b77" stroke-width="2" stroke-linecap="round"/>
    ${a(148,102,6)}${k(172,132,6)}${c(150,124)}`,squid:()=>`
    ${[70,84,98,112,126].map((e,i)=>{const t=i<2?-1:i>2?1:0;return`<path d="M${e+2} 128 q${t*4} 18 ${t*-2+(i%2?4:-4)} 30" stroke="#ef6f6c" stroke-width="10" fill="none" stroke-linecap="round"/>`}).join("")}
    <path d="M86 130 C74 150 64 164 56 180" stroke="#ef6f6c" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M114 130 C126 150 136 164 144 180" stroke="#ef6f6c" stroke-width="7" fill="none" stroke-linecap="round"/>
    <ellipse cx="54" cy="181" rx="8" ry="6" fill="#ef6f6c"/><ellipse cx="146" cy="181" rx="8" ry="6" fill="#ef6f6c"/>
    <path d="M100 18 C88 34 56 46 52 64 C66 66 74 62 78 58 Z" fill="#e85f5c"/>
    <path d="M100 18 C112 34 144 46 148 64 C134 66 126 62 122 58 Z" fill="#e85f5c"/>
    <path d="M100 18 C124 40 132 80 128 116 C126 132 74 132 72 116 C68 80 76 40 100 18 Z" fill="#f47c79"/>
    ${[[92,56,4],[108,70,3],[90,84,3],[112,44,3]].map(([e,i,t])=>`<circle cx="${e}" cy="${i}" r="${t}" fill="#ffb3a7"/>`).join("")}
    <ellipse cx="84" cy="102" rx="11" ry="12" fill="#fff"/><ellipse cx="116" cy="102" rx="11" ry="12" fill="#fff"/>
    ${a(85,104,7)}${a(115,104,7)}${k(100,118,6)}${c(76,120)}${c(124,120)}`,cuttlefish:()=>{const e=Array.from({length:48},(i,t)=>{const l=t/48*2*Math.PI,r=t%2?1:1.07;return`${(98+66*r*Math.cos(l)).toFixed(1)},${(100+44*r*Math.sin(l)).toFixed(1)}`}).join(" ");return`
    ${[88,96,104,112,120].map((i,t)=>`<path d="M156 ${i} q14 ${(t-2)*3} 28 ${(t-2)*9}" stroke="#a1662f" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("")}
    <polygon points="${e}" fill="#b39ddb" stroke="#b39ddb" stroke-width="12" stroke-linejoin="round"/>
    <polygon points="${e}" fill="none" stroke="#8e6fc9" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="100" cy="100" rx="58" ry="36" fill="#c98a4b"/>
    ${[58,74,90].map(i=>`<path d="M${i} 74 Q${i+8} 100 ${i} 126" stroke="#9c6230" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")}
    <circle cx="130" cy="92" r="17" fill="#fff"/>
    <circle cx="130" cy="92" r="12" fill="#ffd54f"/>
    <path d="M119 88 L124 97 L130 91 L136 97 L141 88 L136 92 L130 86 L124 92 Z" fill="#222" stroke="#222" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="136" cy="85" r="2.5" fill="#fff"/>
    ${k(146,114,6)}${c(122,116)}`},stingray:()=>`
    <path d="M100 150 C104 168 118 178 140 182 C160 186 176 180 186 170" stroke="#8d7766" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M182 166 L192 168 L186 176 Z" fill="#8d7766"/>
    <path d="M100 28 C116 46 150 74 186 96 C152 114 120 138 100 158 C80 138 48 114 14 96 C50 74 84 46 100 28 Z" fill="#c4a484"/>
    <path d="M100 40 C112 56 130 74 148 90 C132 104 114 120 100 136 C86 120 68 104 52 90 C70 74 88 56 100 40 Z" fill="#d6b896"/>
    ${[[60,98,4],[140,98,4],[78,116,3],[122,116,3],[100,132,3],[70,82,3],[130,82,3]].map(([e,i,t])=>`<circle cx="${e}" cy="${i}" r="${t}" fill="#a68769"/>`).join("")}
    ${a(88,78,7)}${a(112,78,7)}${k(100,96,8)}${c(78,94)}${c(122,94)}`,"manta-ray":()=>`
    <path d="M100 136 Q104 164 96 186" stroke="#263f57" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M100 60 C120 62 150 70 194 52 C178 96 150 128 100 140 C50 128 22 96 6 52 C50 70 80 62 100 60 Z" fill="#2d4a66"/>
    <path d="M100 76 C120 78 136 90 140 104 C126 124 112 132 100 134 C88 132 74 124 60 104 C64 90 80 78 100 76 Z" fill="#e8eef4"/>
    <path d="M80 66 C72 56 72 42 80 34 C86 44 90 54 92 64 Z M120 66 C128 56 128 42 120 34 C114 44 110 54 108 64 Z" fill="#2d4a66"/>
    <path d="M86 112 h28 M88 120 h24" stroke="#c3d0dc" stroke-width="3" stroke-linecap="round"/>
    <path d="M44 66 Q70 84 100 84 Q130 84 156 66" stroke="#3f6285" stroke-width="3" fill="none" opacity=".7"/>
    ${a(78,78,6)}${a(122,78,6)}${k(100,96,9)}${c(80,98)}${c(120,98)}`,pufferfish:()=>`
    <path d="M36 104 L12 80 Q20 104 12 128 Z" fill="#ffca28"/>
    <polygon points="${O(28,104,104,[70,56])}" fill="#f9a825" stroke="#f9a825" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="104" cy="104" r="58" fill="#ffe066"/>
    <path d="M58 120 C70 154 138 162 158 124 C146 146 76 150 58 120 Z" fill="#fff4c2"/>
    ${[[78,70],[104,60],[130,70],[70,96],[140,94]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="4" fill="#e0a800"/>`).join("")}
    <path d="M100 112 C88 104 80 116 90 124 Z" fill="#ffca28"/>
    ${a(116,92,10)}${a(146,94,8)}
    <ellipse cx="160" cy="118" rx="7" ry="6" fill="#ff8a80" stroke="#222" stroke-width="3"/>
    ${c(128,116)}`,swordfish:()=>`
    <path d="M150 96 L198 90 L150 104 Z" fill="#90a4ae"/>
    <path d="M44 100 C34 82 24 66 12 52 C24 58 34 62 40 66 Z M44 100 C34 118 24 134 12 148 C24 142 34 138 40 134 Z" fill="#283593"/>
    <path d="M78 82 C82 54 92 36 104 26 C104 46 108 66 118 80 Z" fill="#283593"/>
    <path d="M36 100 C56 82 110 74 150 88 C160 92 164 98 162 102 C160 108 156 112 146 114 C110 126 56 120 36 100 Z" fill="#3949ab"/>
    <path d="M56 108 C90 122 130 122 150 112 C120 126 80 126 56 108 Z" fill="#c5cae9"/>
    <path d="M96 114 Q88 134 74 140 Q96 140 110 118 Z" fill="#283593"/>
    ${a(138,96,6)}
    <path d="M144 108 Q152 112 158 106" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${c(132,108)}`,hammerhead:()=>`
    <path d="M100 150 L80 186 L100 172 L114 190 Z" fill="#6c879c"/>
    <path d="M86 92 C62 102 40 122 30 140 C54 132 72 124 90 116 Z M114 92 C138 102 160 122 170 140 C146 132 128 124 110 116 Z" fill="#6c879c"/>
    <path d="M100 60 C118 70 120 110 112 140 C108 158 104 168 100 172 C96 168 92 158 88 140 C80 110 82 70 100 60 Z" fill="#7f9bb0"/>
    <path d="M100 84 L94 108 L106 108 Z" fill="#5d7689"/>
    <path d="M18 48 C18 38 60 36 100 40 C140 36 182 38 182 48 C182 60 140 64 100 66 C60 64 18 60 18 48 Z" fill="#7f9bb0"/>
    <path d="M22 54 C40 64 160 64 178 54" stroke="#eef4f7" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="30" cy="48" r="10" fill="#fff"/><circle cx="170" cy="48" r="10" fill="#fff"/>
    ${a(30,48,6)}${a(170,48,6)}${k(100,50,10)}${c(60,54)}${c(140,54)}`,"whale-shark":()=>`
    <path d="M42 108 C32 90 22 72 12 56 C28 66 40 78 48 90 Z M42 112 C34 126 26 138 16 148 C30 144 40 136 50 126 Z" fill="#3d5a7a"/>
    <path d="M88 80 L100 52 L118 78 Z" fill="#3d5a7a"/>
    <path d="M36 110 C60 82 120 72 168 84 C184 88 190 100 190 112 C190 128 176 140 150 142 C100 146 60 136 36 110 Z" fill="#4f7099"/>
    <path d="M70 128 C100 142 150 144 188 120 C182 134 168 142 150 142 C110 146 86 140 70 128 Z" fill="#dfe8f2"/>
    <path d="M110 136 Q100 156 84 160 Q108 160 124 140 Z" fill="#3d5a7a"/>
    ${[[60,104],[74,96],[90,90],[106,86],[122,84],[80,110],[96,104],[112,100],[128,98],[100,118],[116,114],[132,112],[144,90],[66,118]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="3.5" fill="#fff"/>`).join("")}
    <path d="M140 96 v28 M146 94 v30" stroke="#3d5a7a" stroke-width="2.5" stroke-linecap="round"/>
    ${a(166,100,6)}
    <path d="M162 120 Q176 126 190 116" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${c(172,112)}`,eel:()=>`
    <path d="M20 184 C16 160 40 150 56 160 C70 168 88 170 94 150 C100 128 72 116 78 94 C84 72 112 66 132 70" stroke="#8bb33a" stroke-width="26" fill="none" stroke-linecap="round"/>
    <path d="M20 184 C16 160 40 150 56 160 C70 168 88 170 94 150 C100 128 72 116 78 94 C84 72 112 66 132 70" stroke="#c7e27a" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="0 14"/>
    <path d="M124 54 C140 38 178 42 184 62 C188 76 176 86 162 86 L130 88 Z" fill="#9bc444"/>
    <path d="M150 72 L186 66 C184 80 172 88 156 86 Z" fill="#c62828"/>
    <path d="M150 72 L186 66 C182 72 170 76 156 76 Z" fill="#fff"/>
    ${a(156,56,7)}${c(142,72)}`,"sea-urchin":()=>`
    ${Array.from({length:28},(e,i)=>{const t=i*360/28,l=i%2?80:70;return`<line x1="100" y1="106" x2="${(100+l*Math.cos(t*Math.PI/180)).toFixed(1)}" y2="${(106+l*Math.sin(t*Math.PI/180)).toFixed(1)}" stroke="${i%2?"#7e57c2":"#9575cd"}" stroke-width="5" stroke-linecap="round"/>`}).join("")}
    <circle cx="100" cy="106" r="50" fill="#673ab7"/>
    <ellipse cx="80" cy="80" rx="14" ry="8" fill="#fff" opacity=".3" transform="rotate(-35 80 80)"/>
    ${a(84,102,8)}${a(116,102,8)}${k(100,118,8)}${c(72,118)}${c(128,118)}`,prawn:()=>{const e=[0,1,2,3,4,5].map(i=>{const t=(-20+i*34)*Math.PI/180,l=96+40*Math.cos(t),r=104+40*Math.sin(t);return{x:l,y:r,r:24-i*2.4}});return`
    <path d="M150 70 C170 50 182 30 190 18 M146 66 C150 44 150 28 148 14" stroke="#e57373" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${[0,1,2,3].map(i=>`<path d="M${118-i*12} ${126+i*6} l${-4+i} 18" stroke="#ef8a80" stroke-width="4" stroke-linecap="round"/>`).join("")}
    ${e.slice().reverse().map(i=>`<circle cx="${i.x.toFixed(1)}" cy="${i.y.toFixed(1)}" r="${i.r.toFixed(1)}" fill="#ff9e95" stroke="#ef7b72" stroke-width="3"/>`).join("")}
    <path d="M64 128 L26 134 L42 146 L40 170 Z" fill="#ff8a80" stroke="#ef7b72" stroke-width="3" stroke-linejoin="round"/>
    <path d="M110 62 C130 50 158 58 160 76 C160 92 144 98 126 92 C110 86 104 72 110 62 Z" fill="#ffb0a8" stroke="#ef7b72" stroke-width="3"/>
    ${a(140,70,7)}${k(146,84,6)}${c(128,84)}`},"hermit-crab":()=>`
    <path d="M70 140 L46 150 M74 150 L52 166" stroke="#e53935" stroke-width="7" stroke-linecap="round"/>
    <path d="M78 120 L46 116" stroke="#e53935" stroke-width="9" stroke-linecap="round"/>
    <path d="M40 108 L58.8 101.2 A20 20 0 1 1 46.8 89.2 Z" fill="#ef5350" transform="rotate(-150 40 108) translate(-4 -4)"/>
    <path d="M70 108 L62 70 M84 106 L84 66" stroke="#e53935" stroke-width="5" stroke-linecap="round"/>
    <circle cx="62" cy="64" r="10" fill="#fff"/><circle cx="84" cy="60" r="10" fill="#fff"/>
    ${a(62,65,5.5)}${a(84,61,5.5)}
    <ellipse cx="82" cy="128" rx="28" ry="24" fill="#ef5350"/>
    ${k(78,130,7)}${c(66,134)}
    <path d="M90 156 C80 120 100 76 140 70 C176 66 194 98 186 128 C178 156 150 168 120 166 Z" fill="#ffcc80"/>
    <path d="M140 118 C128 118 124 104 134 98 C148 90 164 104 160 120 C156 140 130 146 116 134 C100 120 104 92 124 84 C150 74 180 90 182 118" stroke="#f08a24" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M96 156 C108 162 130 166 150 160" stroke="#f08a24" stroke-width="4" fill="none" stroke-linecap="round"/>`},C=e=>e.toFixed(1),he=(e,i,t,l,r,s,n,f="#fff")=>Array.from({length:r},(d,h)=>{const u=h/r,m=(h+1)/r,g=(u+m)/2,y=l1=>[e+(t-e)*l1,i+(l-i)*l1],[Z,S]=y(u),[P,K]=y(m),[L1,k1]=y(g);return`<path d="M${C(Z)} ${C(S)} L${C(L1)} ${C(k1+n*s)} L${C(P)} ${C(K)} Z" fill="${f}"/>`}).join(""),G1=(e,i="#4fc3f7")=>`<path d="M14 ${e} Q34 ${e-10} 54 ${e} T94 ${e} T134 ${e} T174 ${e} T194 ${e-4}" stroke="${i}" stroke-width="6" fill="none" stroke-linecap="round"/>`,ke=(e,i,t,l,r,s)=>{const n=Math.round(s*48);return Array.from({length:n+1},(f,d)=>{const h=d/n,u=t*Math.pow(l/t,h),m=(r+h*s*360)*Math.PI/180;return`${C(e+u*Math.cos(m))},${C(i+u*Math.sin(m))}`}).join(" ")},ue={"sea-anemone":()=>{const e=["M74 106 C54 104 36 96 26 76","M78 100 C62 86 52 66 54 40","M88 96 C80 74 80 50 84 26","M100 94 C106 72 96 50 104 22","M112 96 C120 74 120 50 118 26","M122 100 C138 86 148 66 146 40","M126 106 C146 104 164 96 174 76"],i=[[26,76],[54,40],[84,26],[104,22],[118,26],[146,40],[174,76]];return`
    ${e.map(t=>`<path d="${t}" stroke="#ff6fa8" stroke-width="13" fill="none" stroke-linecap="round"/>`).join("")}
    ${i.map(([t,l])=>`<circle cx="${t}" cy="${l}" r="8" fill="#b146c2"/>`).join("")}
    <path d="M26 184 C24 164 52 156 100 158 C148 156 176 164 174 184 Z" fill="#8d99ae"/>
    <ellipse cx="66" cy="170" rx="10" ry="4" fill="#b8c1cf"/>
    <path d="M70 102 C68 128 64 150 60 168 L140 168 C136 150 132 128 130 102 Z" fill="#ff8a65"/>
    <ellipse cx="100" cy="102" rx="30" ry="9" fill="#f4511e"/>
    <path d="M76 120 v40 M124 120 v40" stroke="#ffab91" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    ${a(88,130,7)}${a(112,130,7)}${k(100,144,8)}${c(80,146)}${c(120,146)}`},"sea-slug":()=>{const e=Array.from({length:7},(t,l)=>{const r=(-160+l*23)*Math.PI/180,s=62+40*Math.cos(r),n=102+40*Math.sin(r);return`<path d="M62 104 L${C(s)} ${C(n)}" stroke="#ff9800" stroke-width="8" stroke-linecap="round"/><circle cx="${C(s)}" cy="${C(n)}" r="6" fill="#ffd54f"/>`}).join(""),i=[36,52,68,84,100,116,132,148,162].map(t=>`<circle cx="${t}" cy="${t>150?146:150}" r="10" fill="#ff9800"/>`).join("");return`
    ${e}
    <path d="M140 106 Q136 82 126 64 M156 108 Q160 84 170 66" stroke="#ff9800" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cx="126" cy="62" r="7" fill="#ffd54f"/><circle cx="170" cy="64" r="7" fill="#ffd54f"/>
    ${i}<circle cx="24" cy="140" r="10" fill="#ff9800"/><circle cx="176" cy="132" r="10" fill="#ff9800"/>
    <path d="M20 138 C24 110 60 98 110 100 C152 100 180 112 180 130 C180 146 156 150 110 150 L44 150 C28 150 18 148 20 138 Z" fill="#8e44ad"/>
    <path d="M34 132 C60 118 120 114 170 124" stroke="#d1a3ff" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${[[46,140],[74,142],[98,138],[60,118],[88,114]].map(([t,l])=>`<circle cx="${t}" cy="${l}" r="4" fill="#ffd54f"/>`).join("")}
    ${a(140,124,6)}${a(162,122,6)}${k(152,136,7)}${c(132,138)}`},oyster:e=>{const i=Array.from({length:10},(l,r)=>{const s=(-180+r*20)*Math.PI/180;return`<circle cx="${C(100+72*Math.cos(s))}" cy="${C(94+58*Math.sin(s))}" r="${r%2?9:11}" fill="#8a7b6c"/>`}).join(""),t=Array.from({length:10},(l,r)=>{const s=(0+r*20)*Math.PI/180;return`<circle cx="${C(100+70*Math.cos(s))}" cy="${C(120+54*Math.sin(s))}" r="${r%2?9:11}" fill="#8a7b6c"/>`}).join("");return`
    <defs><radialGradient id="g${e}" cx="35%" cy="32%" r="70%">
      <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9d2f0"/></radialGradient></defs>
    ${i}
    <path d="M28 98 C28 50 62 36 100 36 C138 36 172 50 172 98 Z" fill="#9e8f80"/>
    <path d="M40 98 C40 60 68 48 100 48 C132 48 160 60 160 98 Z" fill="#efe4f7"/>
    <path d="M56 96 C58 72 76 62 100 62 C124 62 142 72 144 96" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>
    ${t}
    <path d="M30 116 C30 156 66 176 100 176 C134 176 170 156 170 116 Z" fill="#9e8f80"/>
    <ellipse cx="100" cy="116" rx="70" ry="16" fill="#efe4f7"/>
    <ellipse cx="100" cy="116" rx="54" ry="10" fill="#e1cfee"/>
    <circle cx="100" cy="106" r="17" fill="url(#g${e})"/>
    <ellipse cx="94" cy="100" rx="5" ry="3.5" fill="#fff" transform="rotate(-30 94 100)"/>
    <path d="M48 142 Q60 150 72 146 M128 146 Q140 150 152 142 M84 166 Q100 170 116 166" stroke="#7a6c5e" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${a(82,146,6)}${a(118,146,6)}${k(100,156,7)}${c(70,156)}${c(130,156)}`},scallop:()=>{const f=(m,g=1)=>{const y=m*Math.PI/180;return[100+84*g*Math.cos(y),168+140*g*Math.sin(y)]},d=15.11111111111111;let h=`M100 168 L${f(-158).map(C).join(" ")}`;for(let m=0;m<9;m++){const[g,y]=f(-158+d*(m+.5),1.1),[Z,S]=f(-158+d*(m+1));h+=` Q${C(g)} ${C(y)} ${C(Z)} ${C(S)}`}h+=" Z";const u=Array.from({length:8},(m,g)=>{const[y,Z]=f(-158+d*(g+1),.98);return`<path d="M100 168 L${C(y)} ${C(Z)}" stroke="#f57c00" stroke-width="4" stroke-linecap="round"/>`}).join("");return`
    <path d="M100 172 L58 182 L66 156 Z M100 172 L142 182 L134 156 Z" fill="#ff9e40"/>
    <path d="${h}" fill="#ffb74d" stroke="#ffb74d" stroke-width="6" stroke-linejoin="round"/>
    ${u}
    <ellipse cx="100" cy="114" rx="34" ry="22" fill="#ffcc80"/>
    ${a(88,108,7)}${a(112,108,7)}${k(100,122,8)}${c(76,122)}${c(124,122)}`},anglerfish:()=>{const e=i=>128-(i-120)*14/58;return`
    <path d="M112 70 C116 40 134 22 158 28" stroke="#5c6bc0" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="162" cy="38" r="20" fill="#fff59d" opacity=".55"/>
    <circle cx="162" cy="38" r="10" fill="#ffeb3b"/>
    <circle cx="159" cy="35" r="3.5" fill="#fff"/>
    <path d="M46 118 L16 90 Q26 118 16 148 Z" fill="#3a4580"/>
    <path d="M70 70 Q84 50 100 66 Z" fill="#3a4580"/>
    <path d="M40 118 C40 76 78 62 112 66 C150 70 180 96 180 124 C180 154 150 168 110 168 C70 168 40 154 40 118 Z" fill="#4a5899"/>
    <path d="M60 140 C80 162 130 166 160 150 C140 166 90 170 60 140 Z" fill="#6f7fc4"/>
    <circle cx="70" cy="100" r="5" fill="#6f7fc4"/><circle cx="58" cy="122" r="4" fill="#6f7fc4"/><circle cx="84" cy="84" r="3.5" fill="#6f7fc4"/>
    <path d="M122 128 Q150 ${e(150)-2} 176 ${e(176)} Q170 152 140 150 Q122 144 122 128 Z" fill="#2a1438"/>
    <path d="M136 146 Q152 140 164 144 Q156 152 140 150 Z" fill="#ef6f8f"/>
    ${he(130,e(130)+.5,170,e(170)+.5,4,5,1)}
    <path d="M86 128 Q70 140 74 156 Q90 146 96 132 Z" fill="#3a4580"/>
    <circle cx="124" cy="98" r="16" fill="#fff"/>
    ${a(127,98,9)}${c(108,118)}`},"flying-fish":()=>`
    ${G1(176)}
    <g transform="rotate(-12 100 110)">
      <path d="M92 116 C80 140 60 154 36 162 C50 144 62 128 76 116 Z" fill="#7cc8f5"/>
      <path d="M46 112 L14 82 Q28 112 8 146 Z" fill="#2f6fbf"/>
      <path d="M44 112 C64 96 120 92 162 104 C174 108 180 112 176 116 C142 128 82 130 44 112 Z" fill="#3f7fd0"/>
      <path d="M60 118 C90 128 140 126 176 116 C142 128 90 132 60 118 Z" fill="#d6ebff"/>
      <path d="M76 120 C100 126 150 124 170 117 C140 130 96 130 76 120 Z" fill="#d6ebff"/>
      <path d="M120 104 C104 66 76 38 26 26 C38 46 42 54 44 64 C38 70 34 80 38 90 C64 92 92 102 110 112 Z" fill="#8fd3ff"/>
      <path d="M116 106 L34 34 M114 108 L42 62 M112 110 L42 86" stroke="#4aa3e0" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      ${a(150,106,6)}
      <path d="M164 114 Q170 117 176 114" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${c(152,117)}
    </g>
    <circle cx="40" cy="186" r="4" fill="#4fc3f7"/><circle cx="56" cy="190" r="3" fill="#4fc3f7"/>`,blobfish:()=>`
    <path d="M24 136 C10 144 12 160 28 160 Z M176 136 C190 144 188 160 172 160 Z" fill="#f48fb1"/>
    <path d="M26 148 C14 96 46 44 100 44 C154 44 186 96 174 148 C166 180 34 180 26 148 Z" fill="#f8b3c4"/>
    <ellipse cx="72" cy="66" rx="18" ry="10" fill="#fff" opacity=".4" transform="rotate(-25 72 66)"/>
    <path d="M60 92 Q72 86 84 92 M116 92 Q128 86 140 92" stroke="#e07a98" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${a(72,102,7)}${a(128,102,7)}
    <path d="M84 104 C74 124 72 150 100 154 C128 150 126 124 116 104 C110 98 90 98 84 104 Z" fill="#f48fb1"/>
    <ellipse cx="94" cy="116" rx="5" ry="8" fill="#fff" opacity=".45"/>
    <path d="M84 166 Q100 174 116 166" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${c(56,124)}${c(144,124)}`,lionfish:e=>{const i=Array.from({length:8},(l,r)=>{const s=64+r*11,n=84-Math.sin(r/7*Math.PI)*8,f=s-14,d=22+Math.abs(r-3)*5;return`<path d="M${s} ${C(n)} L${f} ${d}" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M${s} ${C(n)} L${f} ${d}" stroke="#d32f2f" stroke-width="6" stroke-dasharray="7 6"/>`}).join(""),t=(l,r,s,n,f,d)=>{const h=Array.from({length:d},(u,m)=>{const g=(s+(n-s)*m/(d-1))*Math.PI/180;return[l+f*Math.cos(g),r+f*Math.sin(g)]});return`<polygon points="${l},${r} ${h.map(([u,m])=>`${C(u)},${C(m)}`).join(" ")}" fill="#ffcdd2" opacity=".8"/>
        ${h.map(([u,m])=>`<path d="M${l} ${r} L${C(u)} ${C(m)}" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M${l} ${r} L${C(u)} ${C(m)}" stroke="#d32f2f" stroke-width="5" stroke-dasharray="6 5"/>`).join("")}`};return`
    <defs><clipPath id="c${e}"><ellipse cx="104" cy="112" rx="58" ry="34"/></clipPath></defs>
    <polygon points="64,84 50,22 80,90" fill="#ffcdd2" opacity=".7"/>
    <polygon points="64,84 50,22 72,26 83,35 94,40 105,35 116,30 127,32 130,84" fill="#ffcdd2" opacity=".7"/>
    ${i}
    ${t(56,112,150,210,38,5)}
    ${t(116,132,100,170,62,7)}
    <ellipse cx="104" cy="112" rx="58" ry="34" fill="#fff"/>
    <g clip-path="url(#c${e})">
      ${[54,74,94,114,134,152].map(l=>`<path d="M${l} 70 Q${l+8} 112 ${l} 150" stroke="#e53935" stroke-width="11" fill="none"/>`).join("")}
    </g>
    ${t(116,132,100,170,62,7).replace(/opacity=".8"/,'opacity="0"')}
    <circle cx="140" cy="102" r="13" fill="#fff"/>
    ${a(142,102,7)}${k(150,122,7)}${c(132,122)}`},sunfish:()=>`
    <path d="M58 62 C56 40 62 22 76 12 C88 30 92 48 90 58 Z" fill="#78909c"/>
    <path d="M58 138 C56 160 62 178 76 188 C88 170 92 152 90 142 Z" fill="#78909c"/>
    ${[70,86,100,114,130].map(i=>`<circle cx="38" cy="${i}" r="10" fill="#90a4ae"/>`).join("")}
    <path d="M40 100 C40 56 76 40 112 40 C152 40 180 68 180 100 C180 132 152 160 112 160 C76 160 40 144 40 100 Z" fill="#a7b8c3"/>
    <path d="M52 126 C70 150 120 162 160 140 C140 160 90 164 52 126 Z" fill="#dfe7ec"/>
    <path d="M44 100 C44 120 56 140 70 148 C76 130 76 70 70 52 C56 60 44 80 44 100 Z" fill="#90a4ae" opacity=".6"/>
    ${[[96,70],[120,62],[108,134],[84,118],[138,140]].map(([i,t])=>`<circle cx="${i}" cy="${t}" r="5" fill="#cfd8dc"/>`).join("")}
    <path d="M130 108 Q120 122 132 132 Q140 120 130 108 Z" fill="#78909c"/>
    ${a(152,88,8)}
    <ellipse cx="174" cy="106" rx="6" ry="7" fill="#37474f"/>
    ${c(158,110)}`,"sea-cucumber":()=>{const e=[[44,100],[64,92],[86,90],[108,90],[130,90],[152,96]].map(([l,r])=>`<circle cx="${l}" cy="${r}" r="9" fill="#e57373"/>`).join(""),i=[[52,120],[74,112],[96,122],[118,112],[72,136],[104,140],[46,140],[126,132]].map(([l,r])=>`<circle cx="${l}" cy="${r}" r="6" fill="#ffab91"/>`).join("");return`
    <path d="M20 168 Q60 158 100 166 T180 164" stroke="#d7c4a4" stroke-width="8" fill="none" stroke-linecap="round"/>
    ${[-50,-25,0,25,50].map(l=>{const r=l*Math.PI/180,s=172+16*Math.cos(r),n=124+16*Math.sin(r);return`<path d="M168 124 L${C(s)} ${C(n)}" stroke="#ffd54f" stroke-width="6" stroke-linecap="round"/><circle cx="${C(s)}" cy="${C(n)}" r="5" fill="#ffca28"/>`}).join("")}
    ${e}
    <path d="M24 128 C20 100 56 90 100 92 C140 90 172 96 172 124 C172 152 140 156 100 154 C60 156 28 156 24 128 Z" fill="#ef6f6c"/>
    ${i}
    <path d="M30 150 C60 158 140 158 166 146" stroke="#c94f4f" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${[40,62,84,106,128].map(l=>`<circle cx="${l}" cy="158" r="4" fill="#c94f4f"/>`).join("")}
    ${a(138,116,7)}${a(158,114,6)}${k(150,132,7)}${c(132,134)}`},"blue-tang":e=>`
    <defs><clipPath id="c${e}"><ellipse cx="106" cy="100" rx="64" ry="46"/></clipPath></defs>
    <path d="M50 100 L18 68 Q30 100 18 132 Z" fill="#ffd600"/>
    <path d="M60 64 C90 46 140 48 160 72 L150 80 C120 64 90 62 60 74 Z" fill="#1d4fb8"/>
    <path d="M62 136 C90 154 130 152 150 132 L140 124 C110 138 90 138 62 128 Z" fill="#1d4fb8"/>
    <ellipse cx="106" cy="100" rx="64" ry="46" fill="#1e63d6"/>
    <g clip-path="url(#c${e})">
      <path d="M154 78 C126 58 76 60 40 92 C58 96 66 110 72 132 C78 106 94 92 118 88 C136 85 148 84 154 78 Z" fill="#1a1a2e"/>
      <ellipse cx="92" cy="100" rx="16" ry="8" fill="#1e63d6" transform="rotate(-20 92 100)"/>
    </g>
    <path d="M48 96 L44 104 L50 112 Z" fill="#ffd600"/>
    <path d="M128 112 Q118 128 132 134 Q138 122 128 112 Z" fill="#ffd600"/>
    <circle cx="146" cy="96" r="12" fill="#fff"/>
    ${a(148,96,7)}${k(156,116,7)}${c(140,118)}`,angelfish:e=>`
    <defs><clipPath id="c${e}">
      <path d="M160 100 C150 78 120 60 92 66 C70 72 60 88 58 100 C60 112 70 128 92 134 C120 140 150 122 160 100 Z"/>
      <path d="M102 68 C92 44 72 24 50 14 C58 40 62 62 70 84 Z"/>
      <path d="M102 132 C92 156 72 176 50 186 C58 160 62 138 70 116 Z"/>
    </clipPath></defs>
    <path d="M62 100 L30 78 Q38 100 30 122 Z" fill="#ffe082"/>
    <path d="M114 128 C112 150 104 168 96 184" stroke="#ffd54f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g clip-path="url(#c${e})">
      <rect x="20" y="0" width="160" height="200" fill="#ffe9a8"/>
      <path d="M58 0 L58 200" stroke="#3a3a46" stroke-width="12"/>
      <path d="M92 0 Q86 100 92 200" stroke="#3a3a46" stroke-width="14"/>
      <path d="M126 50 Q122 100 126 150" stroke="#3a3a46" stroke-width="10"/>
      <path d="M50 10 C58 40 62 60 70 84" stroke="#3a3a46" stroke-width="4" fill="none" opacity=".4"/>
    </g>
    <path d="M118 126 C118 150 112 168 106 184" stroke="#ffd54f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="140" cy="90" r="11" fill="#fff"/>
    ${a(142,90,6)}${k(150,108,6)}${c(132,110)}`,tuna:()=>`
    <path d="M50 104 L22 54 Q42 104 22 154 Z" fill="#1f3c88"/>
    <path d="M92 80 L104 46 L120 78 Z" fill="#1f3c88"/>
    <path d="M86 126 L100 146 L108 126 Z" fill="#9fb3c8"/>
    <path d="M40 104 C70 76 120 70 158 86 C174 94 184 102 182 108 C172 122 140 130 100 130 C70 130 50 120 40 104 Z" fill="#c9d6e3"/>
    <path d="M40 104 C70 76 120 70 158 86 C174 94 184 102 182 106 C150 96 100 94 40 104 Z" fill="#2a56b8"/>
    <path d="M52 108 C90 102 140 104 176 110" stroke="#eaf1f8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
    ${[56,66,76].map(e=>`<path d="M${e} ${e===56?92:88-(e-66)*.4} l4 -9 l4 9 Z" fill="#ffd600"/>`).join("")}
    ${[56,66,76].map(e=>`<path d="M${e} ${e===56?116:120} l4 8 l4 -8 Z" fill="#ffd600"/>`).join("")}
    <path d="M134 106 Q112 118 96 132 Q120 124 138 114 Z" fill="#2a56b8"/>
    ${a(158,98,7)}
    <path d="M168 114 Q174 117 180 112" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${c(158,114)}`,salmon:()=>`
    ${G1(170)}
    <circle cx="44" cy="186" r="4" fill="#4fc3f7"/><circle cx="62" cy="184" r="3" fill="#4fc3f7"/><circle cx="30" cy="190" r="3" fill="#4fc3f7"/>
    <g transform="translate(0 -8) rotate(-28 100 104)">
      <path d="M46 110 L14 82 Q28 112 14 142 Z" fill="#7d93ab"/>
      <path d="M94 84 Q102 66 118 82 Z" fill="#6d8299"/>
      <path d="M58 92 Q62 84 70 90 Z" fill="#6d8299"/>
      <path d="M40 110 C70 82 130 78 166 96 C178 102 184 108 180 114 C150 134 80 138 40 110 Z" fill="#f8bbd0"/>
      <path d="M40 110 C70 82 130 78 166 96 C172 99 176 102 178 104 C140 98 90 98 40 110 Z" fill="#7d93ab"/>
      <path d="M50 112 C90 104 140 104 176 108" stroke="#f06292" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>
      <path d="M60 120 C100 130 150 128 178 116 C150 134 96 136 60 120 Z" fill="#fff"/>
      ${[[70,98],[86,94],[102,92],[120,92],[138,94],[94,100],[112,98],[78,104]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="2.6" fill="#2b2b3a"/>`).join("")}
      <path d="M128 120 Q110 130 102 140 Q120 136 132 126 Z" fill="#e57373"/>
      ${a(156,102,6)}
      <path d="M170 116 Q176 118 181 114" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${c(154,116)}
    </g>`,cod:()=>`
    <path d="M38 106 L14 80 L14 134 Z" fill="#8a7f4a" stroke="#8a7f4a" stroke-width="6" stroke-linejoin="round"/>
    <path d="M128 80 C126 60 142 56 150 82 Z M94 76 C92 56 112 54 120 78 Z M58 84 C56 66 76 64 84 80 Z" fill="#8a7f4a"/>
    <path d="M110 128 C108 146 126 148 128 126 Z M66 124 C64 142 84 144 88 126 Z" fill="#8a7f4a"/>
    <path d="M30 106 C56 80 120 72 160 86 C176 92 184 102 182 110 C170 130 130 138 90 136 C60 134 40 124 30 106 Z" fill="#a69a5e"/>
    <path d="M60 124 C96 136 150 134 180 116 C168 132 130 140 92 138 C76 137 66 132 60 124 Z" fill="#f1ead0"/>
    <path d="M40 108 C80 96 130 92 166 104" stroke="#f1ead0" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${[[54,98],[70,90],[86,86],[104,84],[122,84],[140,88],[76,106],[96,104],[116,102],[60,114],[86,118],[134,104],[108,116]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="3" fill="#6b6136"/>`).join("")}
    <path d="M150 112 Q136 124 128 132 Q144 130 154 120 Z" fill="#8a7f4a"/>
    <path d="M170 124 Q170 136 164 142" stroke="#8a7f4a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="163" cy="144" r="3.5" fill="#8a7f4a"/>
    ${a(158,98,7)}
    <path d="M168 116 Q176 120 182 112" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${c(150,114)}`,nautilus:e=>{const l=Array.from({length:9},(s,n)=>{const f=(110+n*26)*Math.PI/180,d=f+.25,h=86+34*Math.cos(f),u=96+34*Math.sin(f),m=86+80*Math.cos(d),g=96+80*Math.sin(d),y=86+56*Math.cos(f+.22),Z=96+56*Math.sin(f+.22);return`<path d="M${C(h)} ${C(u)} Q${C(y)} ${C(Z)} ${C(m)} ${C(g)}" stroke="#c0622f" stroke-width="9" fill="none" stroke-linecap="round"/>`}).join("");return`
    <defs><clipPath id="c${e}"><circle cx="86" cy="96" r="66"/></clipPath></defs>
    ${["M140 128 C150 150 148 166 140 178","M148 128 C162 148 164 164 160 180","M154 124 C172 140 178 154 180 170","M158 118 C176 126 186 134 190 148"].map(s=>`<path d="${s}" stroke="#e8a77c" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("")}
    <circle cx="86" cy="96" r="66" fill="#fff4e3"/>
    <g clip-path="url(#c${e})">${l}</g>
    <polyline points="${ke(92,100,6,40,60,1.6)}" stroke="#c0622f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="92" cy="100" r="6" fill="#c0622f"/>
    <circle cx="86" cy="96" r="66" fill="none" stroke="#e0b48a" stroke-width="4"/>
    <path d="M128 70 C156 74 172 96 166 124 C160 136 140 140 128 132 C138 112 138 88 128 70 Z" fill="#d9894f"/>
    <path d="M132 76 C152 82 162 98 160 112" stroke="#f0b483" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="150" cy="110" r="10" fill="#fff"/>
    ${a(152,110,6)}
    <path d="M150 126 Q156 130 162 126" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>`},parrotfish:()=>`
    <path d="M44 102 L14 72 Q30 102 14 132 Z" fill="#ff7eb6"/>
    <path d="M44 102 L24 84 Q32 102 24 120 Z" fill="#26c6da"/>
    <path d="M62 64 C90 48 132 50 150 66 L140 74 C114 62 88 62 62 74 Z" fill="#ff7eb6"/>
    <path d="M66 140 C92 154 126 152 142 138 L132 130 C110 140 90 140 66 130 Z" fill="#ff7eb6"/>
    <path d="M40 102 C40 66 80 56 112 56 C150 56 172 80 172 104 C172 130 148 150 112 150 C80 150 40 140 40 102 Z" fill="#1ec7a8"/>
    ${[[70,84],[92,78],[114,78],[70,108],[92,102],[114,102],[80,128],[102,126]].map(([e,i])=>`<path d="M${e} ${i} q8 8 0 16" stroke="#7ff0d6" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("")}
    <path d="M128 74 Q138 96 150 92 M134 112 Q146 124 158 118" stroke="#ff7eb6" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M160 90 C176 86 190 96 190 106 C190 116 176 124 160 120 C166 110 166 100 160 90 Z" fill="#e9f7f3"/>
    <path d="M166 106 Q178 104 189 106" stroke="#7fb5a8" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M118 112 Q104 124 104 136 Q118 130 126 118 Z" fill="#ff7eb6"/>
    <circle cx="144" cy="88" r="11" fill="#ffd54f"/>
    ${a(146,88,6)}${c(142,108)}`,sawfish:()=>{const e=(t,l)=>l?`<path d="M${t-3} 97 L${t} 87 L${t+3} 97 Z" fill="#fff8e1"/>`:`<path d="M${t-3} 109 L${t} 119 L${t+3} 109 Z" fill="#fff8e1"/>`;return`
    ${[132,144,156,168,180].map(t=>e(t,!0)+e(t,!1)).join("")}
    <path d="M120 96 L184 96 Q192 96 192 103 Q192 110 184 110 L120 110 Z" fill="#b39a7a"/>
    <path d="M36 104 L10 70 L18 104 L8 130 Z" fill="#8f7a5e"/>
    <path d="M70 86 L82 56 L98 86 Z M44 98 L50 80 L60 96 Z" fill="#8f7a5e"/>
    <path d="M100 116 C96 140 80 156 64 162 C70 146 76 130 80 116 Z" fill="#8f7a5e"/>
    <path d="M30 104 C50 84 100 80 128 92 C134 96 134 110 128 114 C100 126 50 124 30 104 Z" fill="#a8916f"/>
    <path d="M50 112 C80 122 110 122 130 112 C110 126 76 128 50 112 Z" fill="#efe2cc"/>
    ${a(112,96,6)}
    <path d="M116 110 Q122 113 128 110" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${c(108,110)}`},coral:()=>{const e=["M100 150 C84 130 70 110 60 84","M60 84 L40 62","M60 84 L64 46","M100 140 L100 70","M100 72 L84 36","M100 72 L118 32","M100 150 C118 130 132 110 142 84","M142 84 L164 62","M142 84 L136 46","M72 112 L44 108 L28 88","M130 112 L158 110 L174 92"],i=[[40,62],[64,46],[84,36],[118,32],[164,62],[136,46],[28,88],[174,92]];return`
    ${e.map(t=>`<path d="${t}" stroke="#ff7b8a" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}
    ${i.map(([t,l])=>`<circle cx="${t}" cy="${l}" r="9" fill="#ffb3bd"/>`).join("")}
    ${[[70,100],[96,96],[130,98],[52,74],[150,72]].map(([t,l])=>`<circle cx="${t}" cy="${l}" r="3" fill="#ffd0d6"/>`).join("")}
    <path d="M30 186 C30 168 60 162 100 164 C140 162 170 168 170 186 Z" fill="#a1887f"/>
    <path d="M78 172 C76 150 80 128 100 124 C120 128 124 150 122 172 Z" fill="#ff7b8a"/>
    ${a(92,146,6)}${a(108,146,6)}${k(100,158,6)}${c(84,158)}${c(116,158)}`}},C1='<path d="M24 170 L176 162" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>',o1=`<path d="M22 180 L178 180" stroke="#7cb342" stroke-width="8" stroke-linecap="round"/>
    <path d="M40 180 l-4 -10 M46 180 l2 -11 M150 180 l-3 -10 M157 180 l3 -11" stroke="#7cb342" stroke-width="4" stroke-linecap="round"/>`,Z1=e=>`<path d="M20 ${e} Q40 ${e-10} 60 ${e} T100 ${e} T140 ${e} T180 ${e}" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>`,a1=(e,i,t=6,l="#fff")=>`<circle cx="${e}" cy="${i}" r="${t+3}" fill="${l}"/>${a(e,i,t)}`,me={"blue-tit":()=>`
    ${C1}
    <path d="M86 150 v14 M106 150 v14" stroke="#78909c" stroke-width="4" stroke-linecap="round"/>
    <path d="M50 122 L18 136 L28 112 Z" fill="#1e88e5"/>
    <ellipse cx="96" cy="118" rx="52" ry="40" fill="#ffd600"/>
    <path d="M46 112 C52 86 82 80 104 90 C100 116 82 136 56 138 C48 132 44 122 46 112 Z" fill="#26a69a"/>
    <path d="M52 112 C66 106 84 108 98 98 C92 122 76 134 58 136 Z" fill="#42a5f5"/>
    <path d="M58 122 L88 112" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <circle cx="124" cy="72" r="38" fill="#fff"/>
    <path d="M88 64 C90 36 152 30 160 62 C140 54 110 52 88 64 Z" fill="#1e88e5"/>
    <path d="M88 64 C110 52 140 54 160 62" stroke="#fff" stroke-width="5" fill="none"/>
    <path d="M90 78 C112 72 136 74 160 76" stroke="#1a237e" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M90 82 C96 108 120 114 146 104" stroke="#1a237e" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M138 104 C144 112 136 118 128 112 Z" fill="#1a237e"/>
    ${a1(132,76,6)}
    <path d="M160 76 L174 82 L160 88 Z" fill="#37474f"/>
    ${c(126,94)}`,blackbird:()=>`
    ${C1}
    <path d="M90 150 v14 M108 150 v14" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>
    <path d="M56 116 L14 150 L24 156 L66 132 Z" fill="#212121"/>
    <ellipse cx="96" cy="118" rx="50" ry="36" fill="#263238"/>
    <path d="M52 110 C70 96 102 100 112 116 C96 134 70 136 52 110 Z" fill="#37474f"/>
    <circle cx="128" cy="82" r="30" fill="#263238"/>
    <circle cx="136" cy="76" r="10" fill="#ffb300"/>
    ${a(136,76,6)}
    <path d="M154 78 L182 88 L154 96 Z" fill="#ff9800"/>
    <path d="M154 88 L182 88" stroke="#e65100" stroke-width="2"/>
    ${c(134,98)}`,sparrow:()=>`
    ${C1}
    <path d="M88 150 v14 M108 150 v14" stroke="#bc8f6f" stroke-width="4" stroke-linecap="round"/>
    <path d="M52 116 L16 128 L24 106 Z" fill="#6d4c41"/>
    <ellipse cx="98" cy="118" rx="52" ry="38" fill="#d7ccc8"/>
    <path d="M46 116 C50 90 86 82 108 94 C104 120 84 136 58 138 C50 132 46 124 46 116 Z" fill="#8d6e63"/>
    <path d="M56 104 l16 -4 M54 118 l20 -6 M62 130 l20 -8 M80 96 l14 -2" stroke="#4e342e" stroke-width="4" stroke-linecap="round"/>
    <path d="M64 124 L94 110" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <circle cx="126" cy="76" r="34" fill="#d7ccc8"/>
    <path d="M94 66 C98 40 148 36 156 62 C136 56 112 58 94 66 Z" fill="#90a4ae"/>
    <path d="M96 68 C110 60 126 64 128 76 C116 80 104 80 96 92 C92 84 92 74 96 68 Z" fill="#8d4e2a"/>
    <path d="M130 94 C140 92 150 96 152 104 C146 116 132 118 124 108 C122 100 124 96 130 94 Z" fill="#212121"/>
    ${a(138,72,6)}
    <path d="M156 72 L172 80 L156 88 Z" fill="#5d4037"/>
    ${c(144,90)}`,starling:()=>`
    ${o1}
    <path d="M88 150 L84 178 M108 150 L112 178 M78 178 h12 M106 178 h12" stroke="#f48fb1" stroke-width="4" stroke-linecap="round"/>
    <path d="M54 118 L22 128 L28 108 Z" fill="#212121"/>
    <ellipse cx="98" cy="118" rx="52" ry="38" fill="#263238"/>
    <path d="M56 104 C70 90 104 92 114 110 C100 128 72 132 56 104 Z" fill="#00897b" opacity=".85"/>
    <path d="M80 136 C96 144 124 140 140 124 C134 146 100 156 80 136 Z" fill="#7e57c2" opacity=".85"/>
    <circle cx="128" cy="76" r="30" fill="#263238"/>
    <path d="M108 60 C118 50 140 50 150 62 C136 66 120 66 108 60 Z" fill="#7e57c2" opacity=".85"/>
    <path d="M104 92 C114 104 132 106 146 96 C134 110 112 112 104 92 Z" fill="#00897b" opacity=".85"/>
    ${[[64,120],[80,128],[96,132],[112,126],[126,116],[72,108],[104,140],[122,138],[88,112],[136,130],[118,98],[110,82]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="2.8" fill="#fff"/>`).join("")}
    ${a1(134,72,6,"#90a4ae")}
    <path d="M152 70 L188 80 L152 88 Z" fill="#fdd835"/>`,magpie:()=>`<g transform="translate(100 100) scale(1.2) translate(-100 -100)">
    <path d="M28 136 L172 128" stroke="#8d6e63" stroke-width="9" stroke-linecap="round"/>
    <path d="M58 106 L22 168 L36 174 L76 120 Z" fill="#212121"/>
    <path d="M46 128 L30 158 L36 161 L54 132 Z" fill="#00897b"/>
    <path d="M80 118 v12 M100 118 v12" stroke="#37474f" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="98" cy="94" rx="44" ry="30" fill="#212121"/>
    <path d="M90 118 C110 126 136 118 140 98 C130 86 112 88 100 96 C92 102 88 110 90 118 Z" fill="#fff"/>
    <path d="M56 88 C70 70 98 70 106 86 C96 104 76 110 56 88 Z" fill="#fff"/>
    <path d="M60 96 C74 104 92 104 104 92 C100 108 80 114 60 96 Z" fill="#1e88e5"/>
    <circle cx="132" cy="62" r="28" fill="#212121"/>
    ${a1(140,56,6)}
    <path d="M156 56 L178 64 L156 72 Z" fill="#37474f"/></g>`,crow:()=>`
    ${o1}
    <path d="M88 156 L84 178 M112 156 L116 178 M74 178 h20 M106 178 h20" stroke="#424242" stroke-width="5" stroke-linecap="round"/>
    <path d="M50 110 L16 140 L40 146 L62 128 Z" fill="#111"/>
    <ellipse cx="96" cy="118" rx="54" ry="44" fill="#212121"/>
    <path d="M50 104 C66 88 106 92 118 116 C100 138 66 138 50 104 Z" fill="#37474f"/>
    <circle cx="124" cy="68" r="34" fill="#212121"/>
    ${a1(128,60,7)}
    <path d="M148 56 C168 56 186 66 190 74 C178 84 160 86 148 84 Z" fill="#424242"/>
    <path d="M150 72 L188 74" stroke="#111" stroke-width="2.5"/>
    ${c(132,82)}`,pigeon:()=>`
    ${o1}
    <path d="M90 156 L88 178 M112 156 L114 178 M80 178 h16 M106 178 h16" stroke="#f06292" stroke-width="5" stroke-linecap="round"/>
    <path d="M52 118 L16 128 L20 112 Z" fill="#546e7a"/>
    <ellipse cx="98" cy="124" rx="56" ry="40" fill="#90a4ae"/>
    <path d="M48 116 C60 96 98 96 110 118 C96 138 64 140 48 116 Z" fill="#b0bec5"/>
    <path d="M60 116 L92 112 M64 126 L94 124" stroke="#455a64" stroke-width="5" stroke-linecap="round"/>
    <path d="M110 96 C120 82 140 80 150 92 C152 110 140 124 122 124 C112 118 108 106 110 96 Z" fill="#7e57c2"/>
    <path d="M114 94 C124 84 140 84 148 94 C140 106 124 108 114 94 Z" fill="#26a69a"/>
    <circle cx="134" cy="66" r="24" fill="#78909c"/>
    ${a1(140,62,5,"#ff9800")}
    <path d="M156 64 L172 70 L156 76 Z" fill="#424242"/>
    <ellipse cx="157" cy="64" rx="4" ry="3" fill="#eceff1"/>
    ${c(136,78)}`,seagull:()=>`
    <rect x="80" y="160" width="44" height="30" rx="4" fill="#8d6e63"/>
    <path d="M80 172 h44" stroke="#6d4c41" stroke-width="3"/>
    <path d="M90 146 v16 M110 146 v16" stroke="#ffb74d" stroke-width="5" stroke-linecap="round"/>
    <path d="M52 112 L18 118 L22 102 Z" fill="#fff" stroke="#cfd8dc" stroke-width="2"/>
    <ellipse cx="98" cy="118" rx="56" ry="36" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M42 108 C56 88 104 88 128 104 C110 122 70 128 42 108 Z" fill="#90a4ae"/>
    <path d="M56 100 C46 100 34 102 20 106 C30 112 42 114 54 112 Z" fill="#212121"/>
    <circle cx="34" cy="107" r="2.5" fill="#fff"/>
    <circle cx="128" cy="70" r="32" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    ${a(134,62,6)}
    <path d="M152 70 L188 72 C188 80 182 84 176 84 L152 84 Z" fill="#fdd835"/>
    <circle cx="178" cy="80" r="4" fill="#e53935"/>
    ${c(132,84)}`,goose:()=>`
    ${o1}
    <path d="M86 150 L86 176 M110 150 L110 176" stroke="#ff9800" stroke-width="5" stroke-linecap="round"/>
    <path d="M74 178 L86 172 L98 178 Z M98 178 L110 172 L122 178 Z" fill="#ff9800"/>
    <path d="M42 118 L18 100 L26 130 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M118 120 C126 96 122 72 120 50" stroke="#cfd8dc" stroke-width="26" fill="none" stroke-linecap="round"/>
    <ellipse cx="88" cy="128" rx="56" ry="32" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M118 120 C126 96 122 72 120 50" stroke="#fff" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="M50 120 C70 106 100 108 116 122 C98 136 70 136 50 120 Z" fill="#eceff1"/>
    <path d="M60 124 C74 118 90 118 104 124" stroke="#cfd8dc" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="124" cy="46" r="22" fill="#fff"/>
    <path d="M140 38 L170 48 C170 54 166 58 160 58 L140 56 Z" fill="#ff9800"/>
    <circle cx="142" cy="40" r="5" fill="#ff9800"/>
    ${a(128,40,5)}${c(126,56)}`,kingfisher:()=>`
    ${Z1(182)}
    ${C1.replace("170","150").replace("162","146")}
    <path d="M92 136 v14 M106 136 v12" stroke="#e53935" stroke-width="4" stroke-linecap="round"/>
    <path d="M56 116 L34 132 L48 136 Z" fill="#0277bd"/>
    <ellipse cx="94" cy="110" rx="42" ry="32" fill="#ff7043"/>
    <path d="M52 104 C56 80 90 72 110 84 C108 108 88 128 64 128 C56 122 52 114 52 104 Z" fill="#0288d1"/>
    <path d="M60 96 C70 86 88 84 100 90" stroke="#4dd0e1" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="70" cy="110" r="2.5" fill="#4dd0e1"/><circle cx="80" cy="104" r="2.5" fill="#4dd0e1"/><circle cx="78" cy="116" r="2.5" fill="#4dd0e1"/>
    <circle cx="118" cy="68" r="30" fill="#0288d1"/>
    <path d="M98 74 C110 70 126 74 132 82 C120 92 104 90 98 74 Z" fill="#ff7043"/>
    <path d="M118 92 C126 92 132 96 132 100 C124 102 118 100 118 92 Z" fill="#fff"/>
    <path d="M100 60 C114 54 132 58 142 64" stroke="#4dd0e1" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${a(126,66,6)}
    <path d="M144 66 L192 76 L144 82 Z" fill="#263238"/>
    <path d="M164 80 C166 92 172 98 178 96 C176 104 166 104 160 98 L152 104 L152 90 L158 94 C158 88 160 84 164 80 Z" fill="#b0bec5"/>
    <circle cx="170" cy="94" r="1.8" fill="#222"/>`,woodpecker:()=>`
    <rect x="138" y="10" width="40" height="184" rx="8" fill="#8d6e63"/>
    <path d="M150 30 v30 M164 80 v30 M150 130 v40" stroke="#6d4c41" stroke-width="4" stroke-linecap="round"/>
    <circle cx="160" cy="62" r="5" fill="#5d4037"/>
    <path d="M110 140 L126 150 M110 152 L126 156" stroke="#616161" stroke-width="4" stroke-linecap="round"/>
    <path d="M70 140 L58 186 L74 186 L84 146 Z" fill="#212121"/>
    <ellipse cx="94" cy="114" rx="32" ry="46" fill="#212121"/>
    <ellipse cx="104" cy="118" rx="22" ry="36" fill="#f5f5f5"/>
    <path d="M70 92 C76 84 84 84 86 92 L82 120 C76 116 70 104 70 92 Z" fill="#fff"/>
    <path d="M72 128 h10 M70 140 h10 M74 104 h8" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <path d="M96 146 C104 150 116 148 120 140 C118 156 100 160 96 146 Z" fill="#e53935"/>
    <circle cx="104" cy="58" r="28" fill="#fff"/>
    <path d="M78 52 C80 28 124 24 132 48 C116 40 94 40 78 52 Z" fill="#212121"/>
    <path d="M76 56 C76 40 86 34 94 36 C88 44 84 54 82 66 Z" fill="#e53935"/>
    <path d="M90 70 C100 82 116 84 126 76" stroke="#212121" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${a(112,54,6)}
    <path d="M128 50 L142 56 L128 62 Z" fill="#455a64"/>
    ${c(112,70)}
    <path d="M144 70 l8 -4 M146 46 l8 2 M144 58 l10 0" stroke="#d7ccc8" stroke-width="3" stroke-linecap="round"/>`,heron:()=>`
    ${Z1(184)}
    <path d="M86 120 L82 178 M100 120 L110 178" stroke="#ffb300" stroke-width="5" stroke-linecap="round"/>
    <path d="M34 104 C32 78 88 72 114 88 C130 98 124 126 98 130 C70 134 36 126 34 104 Z" fill="#90a4ae"/>
    <path d="M34 104 C52 92 90 92 110 110 C86 122 54 122 34 104 Z" fill="#607d8b"/>
    <path d="M36 104 L20 116 L40 114 Z" fill="#455a64"/>
    <path d="M108 96 C126 84 128 70 114 60 C100 50 104 36 120 34" stroke="#b0bec5" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M108 96 C126 84 128 70 114 60 C100 50 104 36 120 34" stroke="#eceff1" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="118" cy="66" r="2" fill="#455a64"/><circle cx="122" cy="74" r="2" fill="#455a64"/><circle cx="122" cy="82" r="2" fill="#455a64"/>
    <circle cx="124" cy="36" r="14" fill="#fff"/>
    <path d="M112 30 C120 26 132 28 138 34" stroke="#212121" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M114 30 C102 28 94 32 86 40" stroke="#212121" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${a(128,36,4)}
    <path d="M136 34 L182 44 L136 46 Z" fill="#ffb300"/>`,hummingbird:()=>`
    <path d="M150 196 C150 170 144 150 140 132" stroke="#43a047" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M146 166 C160 158 170 162 172 170 C160 174 152 172 146 166 Z" fill="#66bb6a"/>
    <path d="M140 132 C128 120 134 96 150 92 C152 104 160 112 170 112 C170 128 156 140 140 132 Z" fill="#ec407a"/>
    <path d="M140 132 C136 112 144 96 160 96 C170 104 172 122 160 132 Z" fill="#f48fb1"/>
    <circle cx="152" cy="122" r="5" fill="#fdd835"/>
    <path d="M42 130 L18 150 L30 154 L52 140 Z" fill="#1b5e20"/>
    <g opacity=".45">
      <ellipse cx="66" cy="66" rx="14" ry="44" fill="#b2dfdb" transform="rotate(-30 66 66)"/>
      <ellipse cx="86" cy="62" rx="14" ry="44" fill="#e0f2f1" transform="rotate(10 86 62)"/>
    </g>
    <ellipse cx="74" cy="118" rx="34" ry="22" fill="#43a047" transform="rotate(-24 74 118)"/>
    <path d="M58 128 C70 136 88 130 98 116 C94 132 76 142 58 128 Z" fill="#e8f5e9"/>
    <circle cx="100" cy="94" r="20" fill="#43a047"/>
    <path d="M86 104 C94 114 108 112 114 104 C108 98 94 98 86 104 Z" fill="#e91e63"/>
    ${a(104,88,5)}
    <path d="M118 92 L154 110 L116 98 Z" fill="#263238"/>
    <path d="M112 122 l6 4 M120 116 l6 4" stroke="#90a4ae" stroke-width="2" stroke-linecap="round"/>`,ostrich:()=>`
    <path d="M86 128 L80 186 M108 128 L118 186" stroke="#f48fb1" stroke-width="7" stroke-linecap="round"/>
    <path d="M70 190 h16 M112 190 h16" stroke="#f48fb1" stroke-width="6" stroke-linecap="round"/>
    <path d="M116 100 C126 80 124 56 120 36" stroke="#f8bbd0" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M32 98 C22 82 36 66 50 74 C52 60 72 58 78 70 C86 58 106 62 108 76 C124 76 134 92 126 106 C124 128 100 136 78 134 C52 134 34 120 32 98 Z" fill="#263238"/>
    <path d="M32 98 C18 92 14 104 22 112 C14 118 20 130 32 124 C38 118 38 104 32 98 Z" fill="#fff"/>
    <path d="M50 110 C60 120 86 122 96 112" stroke="#fafafa" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M56 100 C66 106 80 106 90 100" stroke="#455a64" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="122" cy="30" rx="18" ry="15" fill="#f8bbd0"/>
    <path d="M112 18 l-2 -8 M118 16 l0 -8 M124 16 l3 -8" stroke="#795548" stroke-width="3" stroke-linecap="round"/>
    <circle cx="126" cy="26" r="7" fill="#fff"/>
    ${a(127,27,5)}
    <path d="M120 20 l2 -4 M126 19 l1 -4 M132 21 l2 -4" stroke="#222" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M136 30 C150 28 158 32 160 36 C154 40 144 40 136 38 Z" fill="#ffab91"/>
    ${c(118,38)}`,emu:()=>`
    <path d="M90 130 L86 160 L92 184 M112 130 L118 160 L112 184" stroke="#78909c" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M80 188 h16 M104 188 h18" stroke="#78909c" stroke-width="6" stroke-linecap="round"/>
    <path d="M112 100 C124 82 124 62 122 44" stroke="#5c6bc0" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M116 90 C122 78 122 66 120 56" stroke="#7986cb" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M30 112 C30 82 60 66 92 70 C120 74 136 92 132 112 C136 116 132 122 126 122 L128 130 L118 126 L116 136 L106 128 L100 140 L92 128 L84 140 L78 128 L68 138 L64 126 L52 134 L50 122 L38 126 L40 118 C32 118 28 116 30 112 Z" fill="#8d6e63"/>
    <path d="M44 96 l10 6 M60 86 l8 8 M80 82 l6 10 M100 84 l2 10 M58 106 l10 6 M82 102 l4 10 M104 100 l2 10 M118 96 l-2 10" stroke="#5d4037" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="122" cy="38" rx="17" ry="15" fill="#5d4037"/>
    <path d="M108 30 l-6 -6 M114 24 l-2 -8 M122 22 l2 -8 M130 24 l5 -6" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>
    <circle cx="127" cy="36" r="7" fill="#ffcc80"/>
    ${a(128,37,5)}
    <path d="M136 40 L156 44 L136 50 Z" fill="#37474f"/>`,kiwi:()=>`
    ${o1}
    <path d="M86 158 L82 178 M110 158 L114 178 M72 178 h16 M106 178 h18" stroke="#bcaaa4" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="94" cy="118" rx="64" ry="50" fill="#8d6e63"/>
    ${Array.from({length:14},(e,i)=>{const t=(-170+i*14)*(Math.PI/180),l=94+62*Math.cos(t),r=118+48*Math.sin(t);return`<path d="M${l.toFixed(1)} ${r.toFixed(1)} l${(6*Math.cos(t+.5)).toFixed(1)} ${(6*Math.sin(t+.5)).toFixed(1)}" stroke="#6d4c41" stroke-width="4" stroke-linecap="round"/>`}).join("")}
    <path d="M52 112 l8 6 M66 132 l8 6 M74 100 l8 6 M92 136 l8 4 M96 108 l8 6 M62 150 l8 4" stroke="#6d4c41" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="140" cy="98" r="26" fill="#8d6e63"/>
    ${a(146,92,5)}
    <path d="M162 104 C174 116 182 136 186 162" stroke="#f5deb3" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${c(144,110)}`,pelican:()=>`
    ${Z1(184)}
    <path d="M36 118 L16 112 L24 128 Z" fill="#eceff1" stroke="#cfd8dc" stroke-width="2"/>
    <ellipse cx="86" cy="140" rx="56" ry="34" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M40 130 C56 116 92 118 106 132 C90 146 58 148 40 130 Z" fill="#cfd8dc"/>
    <path d="M44 134 C58 142 82 144 96 138" stroke="#455a64" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M110 132 C118 108 112 86 108 66" stroke="#fff" stroke-width="22" fill="none" stroke-linecap="round"/>
    <circle cx="110" cy="52" r="22" fill="#fff"/>
    <path d="M102 34 C108 26 118 26 122 32" stroke="#ffe082" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${a(116,48,5)}
    <path d="M126 46 L188 60 L182 66 L126 60 Z" fill="#ffb300"/>
    <path d="M126 60 L182 66 C176 98 150 108 132 100 C122 92 120 74 126 60 Z" fill="#ff8a65"/>
    <path d="M140 84 C150 78 160 80 164 86 C160 92 150 94 140 88 L132 94 L134 80 Z" fill="#90a4ae"/>
    <circle cx="156" cy="84" r="1.8" fill="#222"/>
    ${c(108,64)}`,stork:()=>`
    <path d="M52 100 L18 112 M54 106 L22 124" stroke="#e53935" stroke-width="5" stroke-linecap="round"/>
    <path d="M72 94 C86 66 104 42 128 22 C130 44 118 74 104 96 Z" fill="#eceff1" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M128 22 C122 34 116 44 108 54 L118 62 C124 50 128 36 128 22 Z" fill="#212121"/>
    <path d="M48 104 C44 92 60 88 74 90 L120 88 C132 90 136 98 128 106 C118 114 96 116 80 114 C64 114 50 112 48 104 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M66 104 C88 100 112 100 120 106 C100 130 74 156 40 170 C46 146 54 124 66 104 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M40 170 C46 156 52 146 58 136 L72 144 C62 154 52 162 40 170 Z" fill="#212121"/>
    <path d="M124 94 C138 86 144 74 146 60" stroke="#cfd8dc" stroke-width="14" fill="none" stroke-linecap="round"/>
    <path d="M124 94 C138 86 144 74 146 60" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cx="150" cy="54" r="14" fill="#fff"/>
    ${a(154,50,4)}
    <path d="M160 52 L194 64 L160 62 Z" fill="#e53935"/>
    <path d="M180 60 L178 90" stroke="#90a4ae" stroke-width="3"/>
    <path d="M164 90 C164 84 192 84 192 90 L190 114 C188 124 166 124 164 114 Z" fill="#90caf9"/>
    <path d="M164 90 L178 86 L192 90 L178 98 Z" fill="#64b5f6"/>
    <circle cx="178" cy="104" r="8" fill="#ffccbc"/>
    <path d="M174 104 h1 M181 104 h1" stroke="#222" stroke-width="2.5" stroke-linecap="round"/>`,vulture:()=>`
    <path d="M20 176 L180 168 M140 170 L160 150 M60 174 L44 156" stroke="#8d6e63" stroke-width="9" stroke-linecap="round"/>
    <path d="M84 158 v14 M110 158 v14" stroke="#757575" stroke-width="5" stroke-linecap="round"/>
    <path d="M74 150 L64 186 L94 186 L94 156 Z" fill="#4e342e"/>
    <path d="M40 130 C30 98 56 84 74 96 C86 74 124 74 136 96 C152 86 172 104 160 132 C156 156 128 166 100 166 C72 166 46 156 40 130 Z" fill="#5d4037"/>
    <path d="M60 116 C68 136 76 150 92 156 M140 116 C132 136 124 150 108 156" stroke="#3e2723" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M66 92 C70 76 82 78 86 84 C88 72 112 72 114 84 C118 78 130 76 134 92 C126 108 74 108 66 92 Z" fill="#efebe9"/>
    <path d="M100 96 C96 80 98 70 102 62" stroke="#f8bbd0" stroke-width="12" fill="none" stroke-linecap="round"/>
    <ellipse cx="104" cy="48" rx="22" ry="20" fill="#f8bbd0"/>
    ${a(102,44,6)}
    <path d="M120 42 C132 40 142 46 140 60 C136 56 130 54 122 56 Z" fill="#fff8e1"/>
    <path d="M136 54 C140 56 141 60 140 62 C136 60 134 58 134 56 Z" fill="#424242"/>
    ${c(108,60)}`},v=(e=168)=>`<path d="M26 ${e+4} L174 ${e-4}" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>`,S1=e=>`<g transform="translate(200 0) scale(-1 1)">${e}</g>`,g1=(e,i,t,l,r,s)=>Array.from({length:e},(n,f)=>`<g transform="rotate(${l+(r-l)*f/(e-1)} ${i} ${t})">${s(f)}</g>`).join(""),Ce={falcon:()=>`
    ${v(166)}
    <path d="M86 150 L80 190 L120 190 L114 150 Z" fill="#455a64"/>
    <path d="M83 168 h34 M81 180 h38" stroke="#90a4ae" stroke-width="3"/>
    <path d="M64 88 C46 120 52 160 82 176 C84 140 80 110 64 88 Z M136 88 C154 120 148 160 118 176 C116 140 120 110 136 88 Z" fill="#455a64"/>
    <path d="M60 120 q8 -4 12 2 M58 136 q8 -4 14 2 M140 120 q-8 -4 -12 2 M142 136 q-8 -4 -14 2" stroke="#78909c" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="120" rx="38" ry="50" fill="#607d8b"/>
    <ellipse cx="100" cy="130" rx="26" ry="36" fill="#fff8e1"/>
    <path d="M86 116 q4 3 8 0 M106 116 q4 3 8 0 M80 128 q4 3 8 0 M96 128 q4 3 8 0 M112 128 q4 3 8 0 M84 140 q4 3 8 0 M104 140 q4 3 8 0 M92 152 q4 3 8 0 M108 152 q4 3 8 0" stroke="#546e7a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M86 162 v10 M92 162 v10 M108 162 v10 M114 162 v10" stroke="#fdd835" stroke-width="5" stroke-linecap="round"/>
    <circle cx="100" cy="64" r="34" fill="#37474f"/>
    <path d="M74 80 C78 98 90 104 100 104 C110 104 122 98 126 80 C118 90 82 90 74 80 Z" fill="#fff8e1"/>
    <path d="M70 66 C72 80 78 92 84 98 C90 90 90 80 88 72 Z M130 66 C128 80 122 92 116 98 C110 90 110 80 112 72 Z" fill="#212121"/>
    <circle cx="86" cy="62" r="10" fill="#fdd835"/><circle cx="114" cy="62" r="10" fill="#fdd835"/>
    ${a(86,62,7)}${a(114,62,7)}
    <path d="M92 74 Q100 70 108 74 Q106 86 99 92 Q100 82 92 74 Z" fill="#546e7a"/>
    <path d="M92 74 Q100 68 108 74 Q100 78 92 74 Z" fill="#fdd835"/>`,hawk:()=>{const e=`
      <path d="M90 96 C70 80 40 74 12 84 L22 92 L14 100 L26 104 L20 112 L34 114 L30 122 C56 120 76 118 90 124 Z" fill="#6d4c41"/>
      <path d="M90 100 C72 90 52 88 36 92 C52 100 72 108 90 114 Z" fill="#a1887f"/>
      <path d="M40 100 l6 4 M52 100 l6 5 M64 102 l6 5 M76 104 l6 5" stroke="#6d4c41" stroke-width="3" stroke-linecap="round"/>`;return`
    <path d="M88 138 L72 180 Q100 192 128 180 L112 138 Z" fill="#a1887f"/>
    <path d="M78 164 Q100 172 122 164 M74 176 Q100 186 126 176" stroke="#5d4037" stroke-width="4" fill="none"/>
    ${e}${S1(e)}
    <ellipse cx="100" cy="114" rx="22" ry="32" fill="#f3e5c8"/>
    <path d="M90 104 h8 M102 104 h8 M86 116 h8 M98 116 h8 M108 116 h6 M90 128 h8 M102 128 h8 M95 140 h10" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/>
    <path d="M92 146 v8 M108 146 v8" stroke="#fdd835" stroke-width="5" stroke-linecap="round"/>
    <circle cx="100" cy="72" r="22" fill="#795548"/>
    <path d="M84 64 Q98 58 112 62" stroke="#f3e5c8" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${a(104,70,6)}
    <path d="M116 68 C130 66 138 76 132 88 C128 82 122 80 116 82 Z" fill="#ffca28"/>
    <path d="M128 80 C132 82 134 86 132 88 C128 86 126 84 126 82 Z" fill="#37474f"/>`},turkey:()=>`
    ${g1(9,100,124,-64,64,()=>'<ellipse cx="100" cy="68" rx="15" ry="48" fill="#d4a373"/>')}
    ${g1(9,100,124,-64,64,()=>'<ellipse cx="100" cy="74" rx="14" ry="42" fill="#3e2723"/>')}
    ${g1(9,100,124,-64,64,e=>`<ellipse cx="100" cy="80" rx="13" ry="36" fill="${e%2?"#8d6e63":"#a1887f"}"/>`)}
    <path d="M88 156 v24 m-8 4 l8 -4 l8 4 M112 156 v24 m-8 4 l8 -4 l8 4" stroke="#ef9a9a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="100" cy="134" rx="42" ry="32" fill="#5d4037"/>
    <path d="M70 126 q8 6 16 0 M92 134 q8 6 16 0 M114 126 q8 6 16 0 M80 146 q8 6 16 0 M104 146 q8 6 16 0" stroke="#8d6e63" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M90 116 C90 100 110 100 110 116 Z" fill="#b3e5fc"/>
    <circle cx="100" cy="88" r="20" fill="#b3e5fc"/>
    ${a(92,84,5)}${a(108,84,5)}
    <path d="M100 100 C92 102 90 112 96 118 C102 122 110 116 106 104 Z" fill="#e53935"/>
    <path d="M94 92 L106 92 L100 102 Z" fill="#ffb300"/>
    <path d="M100 88 C94 92 92 102 90 110 C88 116 96 116 96 110 C96 102 100 96 104 92 Z" fill="#e53935"/>`,wren:()=>`
    ${v(170)}
    <path d="M88 150 v18 M104 150 v18" stroke="#d7a99a" stroke-width="4" stroke-linecap="round"/>
    <path d="M62 96 L36 34 L62 34 L80 90 Z" fill="#8d6e63"/>
    <path d="M44 48 h14 M48 60 h14 M52 72 h14" stroke="#5d4037" stroke-width="3" stroke-linecap="round"/>
    <circle cx="100" cy="112" r="50" fill="#a1887f"/>
    <path d="M70 130 C80 160 130 160 140 126 C130 140 90 146 70 130 Z" fill="#ffe0b2"/>
    <path d="M58 104 C70 94 96 96 104 112 C92 130 66 126 58 104 Z" fill="#8d6e63"/>
    <path d="M70 104 l6 6 M80 102 l6 6 M90 104 l6 6" stroke="#5d4037" stroke-width="3" stroke-linecap="round"/>
    <path d="M104 80 Q124 70 146 80" stroke="#ffe0b2" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${a(124,90,7)}
    <path d="M146 92 L176 96 L146 102 Z" fill="#5d4037"/>
    ${c(126,110)}`,goldfinch:()=>`
    ${v(168)}
    <path d="M88 148 v18 M104 148 v18" stroke="#d7a99a" stroke-width="4" stroke-linecap="round"/>
    <path d="M58 118 L18 100 L24 116 L16 128 Z" fill="#212121"/>
    <path d="M20 106 l10 4 M20 124 l10 -4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="96" cy="120" rx="50" ry="38" fill="#d7b98e"/>
    <path d="M70 138 C90 160 130 156 138 128 C120 144 90 146 70 138 Z" fill="#fff8e1"/>
    <path d="M52 112 C66 94 104 94 116 116 C104 136 66 138 52 112 Z" fill="#212121"/>
    <path d="M62 112 C76 104 96 104 110 114" stroke="#ffeb3b" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cx="62" cy="124" r="3" fill="#fff"/><circle cx="72" cy="128" r="3" fill="#fff"/><circle cx="82" cy="130" r="3" fill="#fff"/>
    <circle cx="128" cy="78" r="32" fill="#fff"/>
    <path d="M98 68 C100 46 128 40 144 52 C134 54 124 60 120 72 C116 86 110 98 102 100 C98 92 96 80 98 68 Z" fill="#212121"/>
    <path d="M140 52 C156 56 164 70 160 88 C150 90 142 84 138 76 C134 66 134 58 140 52 Z" fill="#e53935"/>
    ${a(132,72,6)}
    <path d="M158 70 L180 78 L158 86 Z" fill="#ffe0b2"/>
    ${c(132,94)}`,swallow:()=>`
    <path d="M70 104 C50 100 32 92 14 74 C34 86 52 92 72 96 Z" fill="#1a237e"/>
    <path d="M70 108 C50 116 32 128 16 148 C36 134 54 124 74 116 Z" fill="#1a237e"/>
    <path d="M106 110 C94 140 70 166 40 182 C74 168 96 146 116 114 Z" fill="#283593"/>
    <path d="M56 102 C60 80 110 72 140 84 C152 92 152 112 138 118 C112 126 72 120 56 102 Z" fill="#283593"/>
    <path d="M70 110 C90 122 124 124 144 110 C140 128 110 132 86 126 C78 122 72 116 70 110 Z" fill="#fff8e1"/>
    <path d="M104 98 C110 66 132 38 170 18 C150 44 136 72 124 104 Z" fill="#1a237e"/>
    <circle cx="146" cy="96" r="20" fill="#283593"/>
    <path d="M152 104 C160 110 162 116 156 120 C146 122 138 118 136 112 C142 110 148 108 152 104 Z" fill="#e53935"/>
    <path d="M160 86 C166 88 168 94 164 98 C162 94 160 90 160 86 Z" fill="#e53935"/>
    ${a(150,92,6)}
    <path d="M164 96 L180 100 L164 104 Z" fill="#212121"/>`,cuckoo:()=>`
    <path d="M18 76 L100 16 L182 76 Z" fill="#5d4037"/>
    <path d="M30 70 L100 22 L170 70" stroke="#8d6e63" stroke-width="5" fill="none" stroke-linejoin="round"/>
    <rect x="34" y="66" width="132" height="122" rx="6" fill="#8d6e63"/>
    <path d="M70 128 V82 C70 62 130 62 130 82 V128 Z" fill="#3e2723"/>
    <path d="M70 82 C70 70 60 66 52 72 V132 L70 128 Z M130 82 C130 70 140 66 148 72 V132 L130 128 Z" fill="#a1887f"/>
    <circle cx="100" cy="160" r="20" fill="#fff8e1" stroke="#5d4037" stroke-width="3"/>
    <path d="M100 160 V146 M100 160 L110 164" stroke="#3e2723" stroke-width="3" stroke-linecap="round"/>
    <path d="M66 128 H150" stroke="#d7ccc8" stroke-width="5" stroke-linecap="round"/>
    <path d="M70 104 L52 98 L58 112 Z" fill="#546e7a"/>
    <ellipse cx="100" cy="108" rx="30" ry="20" fill="#78909c"/>
    <path d="M86 112 C94 126 118 126 126 110 C114 116 96 118 86 112 Z" fill="#fff"/>
    <path d="M94 118 h8 M106 118 h8 M100 123 h8" stroke="#546e7a" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="120" cy="82" r="18" fill="#78909c"/>
    ${a(122,78,5)}
    <path d="M134 76 L160 66 L138 82 Z" fill="#ffca28"/>
    <path d="M134 84 L158 92 L136 88 Z" fill="#ffca28"/>
    ${c(122,92)}`,budgie:()=>`
    ${v(160)}
    <path d="M94 150 L88 196 L104 196 L106 150 Z" fill="#1e88e5"/>
    <ellipse cx="100" cy="116" rx="38" ry="46" fill="#66bb6a"/>
    <path d="M66 90 C50 120 58 152 82 160 C84 130 80 108 66 90 Z M134 90 C150 120 142 152 118 160 C116 130 120 108 134 90 Z" fill="#c5e1a5"/>
    <path d="M62 106 q6 4 10 0 M60 120 q6 4 12 0 M62 134 q6 4 12 0 M68 148 q6 4 10 0 M128 106 q6 4 10 0 M128 120 q6 4 12 0 M126 134 q6 4 12 0 M122 148 q6 4 10 0" stroke="#212121" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M90 156 v8 M110 156 v8" stroke="#90a4ae" stroke-width="6" stroke-linecap="round"/>
    <circle cx="100" cy="64" r="34" fill="#ffeb3b"/>
    <path d="M70 52 q6 -5 12 0 M70 44 q6 -5 12 0 M118 52 q6 -5 12 0 M118 44 q6 -5 12 0 M84 36 q6 -5 12 0 M104 36 q6 -5 12 0" stroke="#212121" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${a(86,62,6)}${a(114,62,6)}
    <path d="M93 70 Q100 66 107 70 Q100 74 93 70 Z" fill="#42a5f5"/>
    <path d="M94 72 Q100 70 106 72 Q104 82 100 86 Q96 82 94 72 Z" fill="#ffb74d"/>
    <circle cx="86" cy="90" r="3.5" fill="#212121"/><circle cx="100" cy="94" r="3.5" fill="#212121"/><circle cx="114" cy="90" r="3.5" fill="#212121"/>
    <circle cx="74" cy="86" r="5" fill="#7e57c2"/><circle cx="126" cy="86" r="5" fill="#7e57c2"/>`,cockatoo:()=>`
    ${v(168)}
    <path d="M86 150 L76 196 L100 196 L106 150 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    ${g1(5,96,70,-70,10,e=>`<path d="M96 70 C86 50 88 28 96 ${8+e*3} C104 28 106 50 96 70 Z" fill="#fdd835"/>`)}
    <path d="M100 44 C136 44 140 84 134 112 C130 140 120 162 98 162 C72 162 62 134 64 104 C66 70 72 44 100 44 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M70 100 C62 126 74 156 96 154 C96 128 88 108 70 100 Z" fill="#eceff1" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M78 116 q6 4 10 0 M80 130 q6 4 10 0" stroke="#cfd8dc" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="104" cy="86" rx="9" ry="6" fill="#fff59d"/>
    <circle cx="112" cy="70" r="10" fill="#e3f2fd"/>
    ${a(113,70,6)}
    <path d="M124 66 C146 62 156 84 142 102 C138 90 130 84 122 86 Z" fill="#37474f"/>
    <path d="M124 86 C132 84 138 92 140 102 C130 100 124 94 124 86 Z" fill="#546e7a"/>
    <path d="M88 160 v8 M110 160 v8" stroke="#757575" stroke-width="6" stroke-linecap="round"/>`,albatross:()=>{const e=`<path d="M88 92 C64 80 36 76 10 86 C14 94 24 96 34 96 C54 96 72 100 88 108 Z" fill="#37474f"/>
      <path d="M86 98 C68 92 48 90 30 92 C50 96 70 102 86 106 Z" fill="#eceff1"/>`;return`
    <path d="M14 162 Q34 148 54 162 T94 162 T134 162 T174 162 T194 162" stroke="#4fc3f7" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M6 182 Q26 168 46 182 T86 182 T126 182 T166 182 T206 182" stroke="#29b6f6" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M36 158 q6 -8 12 -2 M116 158 q6 -8 12 -2" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${e}${S1(e)}
    <path d="M86 118 L78 134 L100 130 L122 134 L114 118 Z" fill="#cfd8dc"/>
    <ellipse cx="100" cy="102" rx="22" ry="26" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <circle cx="104" cy="70" r="20" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M100 82 C102 76 102 72 104 68" stroke="#fff" stroke-width="6"/>
    <path d="M94 62 Q102 58 110 62" stroke="#90a4ae" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${a(104,68,5)}
    <path d="M114 70 C130 68 146 72 150 82 C150 88 146 90 144 86 C138 82 126 82 116 82 Z" fill="#f8bbd0"/>
    <path d="M144 76 C150 78 152 84 148 90 C146 86 144 82 142 80 Z" fill="#ffb300"/>
    ${c(98,80)}`},pheasant:()=>`
    <path d="M30 186 H176" stroke="#8d6e63" stroke-width="6" stroke-linecap="round"/>
    <path d="M62 116 L6 184 L20 186 L74 132 Z" fill="#b5793e"/>
    <path d="M20 162 l10 6 M30 152 l10 6 M40 142 l10 6 M50 132 l10 6 M60 122 l8 6" stroke="#5d4037" stroke-width="3" stroke-linecap="round"/>
    <path d="M92 148 L86 184 M114 148 L120 184 M86 184 l-8 2 M86 184 l6 2 M120 184 l-6 2 M120 184 l8 2" stroke="#8d6e63" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="100" cy="124" rx="46" ry="32" fill="#e07b39"/>
    <path d="M70 116 q5 5 10 0 M86 124 q5 5 10 0 M102 116 q5 5 10 0 M76 136 q5 5 10 0 M94 140 q5 5 10 0 M114 132 q5 5 10 0" stroke="#8d3d12" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M62 116 C76 100 104 102 112 118 C98 132 76 132 62 116 Z" fill="#c8a165"/>
    <path d="M122 110 C124 94 128 84 132 74 L152 80 C148 92 144 104 140 118 Z" fill="#1b5e20"/>
    <path d="M122 108 Q132 102 142 112" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="144" cy="66" r="20" fill="#1b5e20"/>
    <path d="M136 58 C130 48 132 40 140 46 Z M148 52 C148 42 156 40 156 50 Z" fill="#1b5e20"/>
    <ellipse cx="148" cy="66" rx="11" ry="14" fill="#e53935"/>
    ${a(148,62,5)}
    <path d="M160 62 L176 68 L160 74 Z" fill="#fff59d"/>`,jay:()=>`
    ${v(168)}
    <path d="M88 148 v18 M104 148 v18" stroke="#a1887f" stroke-width="4" stroke-linecap="round"/>
    <path d="M58 116 L16 104 L18 122 L56 128 Z" fill="#212121"/>
    <path d="M58 112 L50 122 L58 130 Z" fill="#fff"/>
    <ellipse cx="96" cy="118" rx="50" ry="38" fill="#d7a99a"/>
    <path d="M72 138 C92 158 128 152 136 126 C120 142 92 144 72 138 Z" fill="#efdcd4"/>
    <path d="M50 114 C64 96 104 98 116 118 C100 136 66 136 50 114 Z" fill="#212121"/>
    <path d="M62 118 C76 128 94 128 108 120 L106 110 C92 104 74 104 62 110 Z" fill="#fff"/>
    <path d="M86 102 L110 106 L112 120 L88 118 Z" fill="#1e88e5"/>
    <path d="M92 103 v15 M100 104 v15 M107 105 v14" stroke="#0d47a1" stroke-width="3"/>
    <circle cx="128" cy="78" r="32" fill="#d7a99a"/>
    <path d="M104 62 C112 46 136 42 150 54" stroke="#efdcd4" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M112 56 l4 6 M124 50 l2 7 M136 50 l0 7" stroke="#424242" stroke-width="3" stroke-linecap="round"/>
    <path d="M150 86 C146 96 140 104 132 108 C130 100 136 92 146 84 Z" fill="#212121"/>
    <circle cx="136" cy="72" r="8" fill="#e3f2fd"/>
    ${a(137,72,5)}
    <path d="M156 70 L180 78 L156 86 Z" fill="#424242"/>`,bullfinch:()=>`
    ${v(170)}
    <path d="M88 154 v12 M112 154 v12" stroke="#6d4c41" stroke-width="4" stroke-linecap="round"/>
    <path d="M86 150 L80 186 L120 186 L114 150 Z" fill="#212121"/>
    <circle cx="100" cy="106" r="58" fill="#90a4ae"/>
    <path d="M44 104 C40 136 60 158 82 162 C74 136 64 116 44 104 Z M156 104 C160 136 140 158 118 162 C126 136 136 116 156 104 Z" fill="#212121"/>
    <path d="M48 120 C56 128 64 132 70 132 M152 120 C144 128 136 132 130 132" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="122" rx="40" ry="42" fill="#f0607a"/>
    <path d="M48 84 C50 50 150 50 152 84 C148 92 132 86 128 94 C120 80 80 80 72 94 C68 86 52 92 48 84 Z" fill="#212121"/>
    <path d="M72 94 C80 80 120 80 128 94 C124 102 112 106 100 106 C88 106 76 102 72 94 Z" fill="#f0607a"/>
    ${a(84,88,7)}${a(116,88,7)}
    <path d="M88 96 Q100 90 112 96 Q108 110 100 112 Q92 110 88 96 Z" fill="#212121"/>
    ${c(76,108)}${c(124,108)}`,canary:()=>`
    ${v(170)}
    <path d="M78 150 v18 M96 150 v18" stroke="#f8bbd0" stroke-width="4" stroke-linecap="round"/>
    <path d="M46 116 L14 106 L18 132 Z" fill="#fbc02d"/>
    <ellipse cx="86" cy="122" rx="46" ry="36" fill="#ffeb3b"/>
    <path d="M54 116 C66 100 96 102 104 122 C92 138 64 136 54 116 Z" fill="#fdd835"/>
    <path d="M64 118 q6 5 12 0 M78 122 q6 5 12 0" stroke="#f9a825" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="112" cy="82" r="30" fill="#ffeb3b"/>
    ${a(118,76,6)}
    <path d="M136 76 L156 70 L140 84 Z" fill="#ffab91"/>
    <path d="M138 86 L156 94 L136 92 Z" fill="#ffab91"/>
    ${c(116,96)}
    <g fill="#5c6bc0" stroke="#5c6bc0" stroke-width="3" stroke-linecap="round">
      <ellipse cx="158" cy="54" rx="6" ry="4.5" stroke="none" transform="rotate(-20 158 54)"/><path d="M163 53 V30" fill="none"/>
      <ellipse cx="176" cy="40" rx="6" ry="4.5" stroke="none" transform="rotate(-20 176 40)"/><path d="M181 39 V16 L163 21 V30" fill="none"/>
      <ellipse cx="134" cy="36" rx="5" ry="4" stroke="none" transform="rotate(-20 134 36)"/><path d="M138 35 V18 q6 4 8 10" fill="none"/>
    </g>`,kookaburra:()=>`
    ${v(172)}
    <path d="M90 156 v12 M108 156 v12" stroke="#8d6e63" stroke-width="5" stroke-linecap="round"/>
    <path d="M78 150 L58 194 L84 196 L96 154 Z" fill="#d84315"/>
    <path d="M70 168 l14 4 M64 182 l16 4" stroke="#3e2723" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="96" cy="128" rx="38" ry="38" fill="#fff8e1"/>
    <path d="M60 112 C52 140 64 164 94 164 C88 140 80 120 60 112 Z" fill="#6d4c41"/>
    <circle cx="70" cy="136" r="4" fill="#4fc3f7"/><circle cx="78" cy="146" r="4" fill="#4fc3f7"/><circle cx="68" cy="150" r="4" fill="#4fc3f7"/>
    <circle cx="92" cy="74" r="44" fill="#fff8e1"/>
    <path d="M50 64 C56 36 100 26 126 40 C112 44 104 50 100 58 Z" fill="#8d6e63"/>
    <path d="M52 76 C70 70 88 70 104 76 L104 84 C88 80 70 80 52 86 Z" fill="#5d4037"/>
    <circle cx="84" cy="78" r="9" fill="#fff8e1"/>${a(84,78,6)}
    <path d="M104 70 C130 62 160 64 182 72 C160 74 134 78 108 84 Z" fill="#37474f"/>
    <path d="M108 92 C132 92 156 94 176 100 C154 108 128 110 106 104 Z" fill="#ffe0b2"/>
    <path d="M108 84 L172 80 L108 94 Z" fill="#c62828"/>
    ${c(82,96)}`,crane:()=>{const e=`<path d="M90 104 C74 82 52 60 24 40 L30 52 L18 54 L30 62 L18 68 L34 74 L26 82 C48 94 70 110 92 118 Z" fill="#90a4ae"/>
      <path d="M24 40 L30 52 L18 54 L30 62 L18 68 L34 74 L26 82 C34 80 42 72 44 60 C38 52 30 46 24 40 Z" fill="#37474f"/>`;return`
    <path d="M40 188 H160" stroke="#8d6e63" stroke-width="6" stroke-linecap="round"/>
    <path d="M94 126 L88 154 L94 184 M108 126 L114 154 L108 184" stroke="#37474f" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M94 184 l-10 2 M94 184 l6 2 M108 184 l-6 2 M108 184 l10 2" stroke="#37474f" stroke-width="4" stroke-linecap="round"/>
    ${e}${S1(e)}
    <path d="M78 116 C64 124 60 140 70 146 C76 136 84 130 92 126 Z" fill="#455a64"/>
    <ellipse cx="100" cy="114" rx="26" ry="20" fill="#b0bec5"/>
    <path d="M100 100 C100 80 104 66 108 50" stroke="#263238" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path d="M110 54 C112 66 110 80 108 92" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="108" cy="42" r="13" fill="#263238"/>
    <path d="M100 32 C104 26 114 26 116 32 Z" fill="#e53935"/>
    <path d="M112 44 C116 40 120 44 120 50" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="108" cy="39" r="5" fill="#fff"/>${a(109,39,3.5)}
    <path d="M118 38 L146 44 L118 48 Z" fill="#8d6e63"/>`},chaffinch:()=>`
    ${v(168)}
    <path d="M88 148 v18 M104 148 v18" stroke="#d7a99a" stroke-width="4" stroke-linecap="round"/>
    <path d="M58 116 L16 102 L18 124 L56 128 Z" fill="#455a64"/>
    <path d="M22 108 L40 112 M22 120 L40 120" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="96" cy="120" rx="50" ry="38" fill="#e8977a"/>
    <path d="M72 140 C92 160 128 154 136 128 C120 144 92 146 72 140 Z" fill="#fbe9e7"/>
    <path d="M50 116 C56 100 76 94 96 98 L104 112 C90 128 64 132 50 116 Z" fill="#8d6e63"/>
    <path d="M54 118 C66 100 98 100 110 120 C96 138 66 138 54 118 Z" fill="#263238"/>
    <path d="M60 112 C74 104 92 106 104 114 M62 126 C74 130 88 130 100 126" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="128" cy="80" r="32" fill="#e8977a"/>
    <path d="M98 74 C98 48 132 38 152 52 C142 56 132 62 126 66 C116 70 108 76 98 74 Z" fill="#78909c"/>
    ${a(134,74,6)}
    <path d="M156 72 L178 80 L156 88 Z" fill="#90a4ae"/>
    ${c(132,96)}`,dodo:()=>`
    <path d="M30 186 H176" stroke="#8d6e63" stroke-width="6" stroke-linecap="round"/>
    <path d="M86 156 v26 m-10 4 l10 -4 l10 4 M110 156 v26 m-10 4 l10 -4 l10 4" stroke="#fdd835" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M44 110 C28 96 24 80 32 72 C38 84 44 90 50 94 C40 82 40 66 48 60 C52 76 58 86 64 92 Z" fill="#fff8e1"/>
    <ellipse cx="94" cy="124" rx="56" ry="44" fill="#90a4ae"/>
    <path d="M78 104 C96 96 116 108 112 128 C100 138 82 132 74 120 Z" fill="#cfd8dc"/>
    <path d="M86 112 q4 4 8 0 M90 122 q4 4 8 0" stroke="#90a4ae" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M118 104 C118 90 124 84 132 82 L144 98 C136 104 128 108 118 104 Z" fill="#90a4ae"/>
    <circle cx="132" cy="70" r="26" fill="#b0bec5"/>
    <ellipse cx="138" cy="66" rx="12" ry="11" fill="#eceff1"/>
    ${a(138,66,6)}
    <path d="M148 58 C168 54 186 64 186 82 C186 92 178 96 174 90 C172 84 166 82 158 84 C152 84 148 80 146 76 Z" fill="#c0ca33"/>
    <path d="M174 72 C182 74 186 80 186 86 C184 92 178 94 174 90 C176 84 176 78 174 72 Z" fill="#8d6e63"/>
    <path d="M150 74 Q164 78 176 78" stroke="#827717" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${c(130,86)}`,raven:()=>`
    <path d="M22 190 C20 160 50 148 100 148 C150 148 182 160 178 190 Z" fill="#9e9e9e"/>
    <path d="M50 164 C70 156 100 154 120 158" stroke="#bdbdbd" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M84 140 v12 m-6 4 l6 -4 l6 4 M104 140 v12 m-6 4 l6 -4 l6 4" stroke="#424242" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M56 112 L14 118 L22 130 L16 140 L60 128 Z" fill="#212121"/>
    <ellipse cx="94" cy="112" rx="52" ry="36" fill="#263238"/>
    <path d="M52 104 C66 84 108 86 124 110 C106 134 66 132 52 104 Z" fill="#1c262b"/>
    <path d="M62 102 C76 94 96 94 110 104 M64 114 C78 120 94 120 106 116" stroke="#5c6bc0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M110 98 C112 70 126 52 146 52 C162 52 172 62 172 76 L160 92 L150 110 L144 100 L138 120 L130 106 L122 124 L118 108 Z" fill="#263238"/>
    <path d="M128 60 C136 54 148 54 154 58" stroke="#5c6bc0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    <circle cx="148" cy="68" r="8" fill="#fff"/>${a(149,68,5)}
    <path d="M164 62 C176 58 192 66 194 80 C186 76 176 78 164 84 Z" fill="#111"/>
    <path d="M164 84 C176 80 186 80 192 82 C184 88 174 92 162 90 Z" fill="#37474f"/>`},z=(e,i,t=.5)=>i.map(([l,r,s])=>`<circle cx="${l}" cy="${r}" r="${s}" fill="${e}" opacity="${t}"/>`).join(""),E=(e,i="#1d2a6b",t="#070b26")=>`
  <defs>
    <radialGradient id="k${e}" cx="50%" cy="50%" r="55%">
      <stop offset="0" stop-color="${i}"/>
      <stop offset="1" stop-color="${t}"/>
    </radialGradient>
    <clipPath id="s${e}"><circle cx="100" cy="100" r="84"/></clipPath>
  </defs>
  <circle cx="100" cy="100" r="84" fill="url(#k${e})"/>`,ge=[[40,70,1.6],[58,40,1.4],[150,46,1.8],[168,92,1.4],[140,162,1.6],[64,156,1.5],[34,116,1.3],[118,30,1.3],[176,128,1.2],[96,176,1.3],[84,52,1.1],[156,140,1.1]],Q=(e=ge)=>e.map(([i,t,l])=>`<circle cx="${i}" cy="${t}" r="${l}" fill="#fff" opacity=".85"/>`).join(""),L=(e,i,t,l="#fff")=>`<polygon points="${O(8,e,i,[t,t*.25])}" fill="${l}"/>`,A=(e,i,t=1)=>`
  <radialGradient id="${e}">
    <stop offset="0" stop-color="${i}" stop-opacity="${t}"/>
    <stop offset="1" stop-color="${i}" stop-opacity="0"/>
  </radialGradient>`,Me={ceres:e=>`
    <defs>${w(e,"#d9d6d2","#6f6a66")}</defs>
    <circle cx="100" cy="100" r="60" fill="url(#g${e})"/>
    ${z("#5d5854",[[76,82,12],[128,120,15],[84,134,7],[140,82,6],[104,150,5]],.5)}
    <circle cx="112" cy="96" r="13" fill="#5d5854" opacity=".55"/>
    <circle cx="112" cy="96" r="5" fill="#fff"/>
    <circle cx="121" cy="100" r="3" fill="#fff"/>
    <circle cx="104" cy="102" r="2.5" fill="#fff"/>
    ${$}`,pluto:e=>`
    <defs>${w(e,"#f1d9bd","#a0705a")}
      <clipPath id="c${e}"><circle cx="100" cy="100" r="62"/></clipPath></defs>
    <circle cx="100" cy="100" r="62" fill="url(#g${e})"/>
    <g clip-path="url(#c${e})">
      <path d="M30 76 C50 64 64 86 58 106 C52 128 70 146 50 160 L28 160 Z" fill="#6b3b2e" opacity=".75"/>
      <path d="M118 114 C104 102 96 112 100 124 C104 138 122 152 130 160 C140 150 156 138 158 124 C160 110 148 102 136 112 Z" fill="#fff8f0"/>
      <circle cx="146" cy="78" r="6" fill="#8a5644" opacity=".5"/>
      <circle cx="90" cy="64" r="4" fill="#8a5644" opacity=".5"/>
    </g>
    ${$}`,haumea:e=>`
    <defs>${w(e,"#ffffff","#8f8bb0")}</defs>
    <g transform="rotate(-20 100 100)">
      <path d="M18 100 A82 22 0 0 1 182 100" fill="none" stroke="#6e66a8" stroke-width="6"/>
      <ellipse cx="100" cy="100" rx="66" ry="38" fill="url(#g${e})" stroke="#8f8bb0" stroke-width="2"/>
      <ellipse cx="124" cy="106" rx="14" ry="8" fill="#8b4f6b" opacity=".45"/>
      <path d="M18 100 A82 22 0 0 0 182 100" fill="none" stroke="#6e66a8" stroke-width="6"/>
    </g>
    <ellipse cx="72" cy="82" rx="18" ry="9" fill="#fff" opacity=".55" transform="rotate(-25 72 82)"/>`,makemake:e=>`
    <defs>${w(e,"#e8b48c","#8a4a2c")}</defs>
    <circle cx="100" cy="100" r="60" fill="url(#g${e})"/>
    <path d="M60 92 C78 84 96 98 118 90 C132 86 146 92 154 100" stroke="#a65d38" stroke-width="10" fill="none" stroke-linecap="round" opacity=".55"/>
    <path d="M56 124 C76 116 100 130 124 122 C134 118 142 120 148 124" stroke="#6e3820" stroke-width="8" fill="none" stroke-linecap="round" opacity=".45"/>
    ${z("#6e3820",[[130,70,6],[86,148,5]],.5)}
    ${$}`,gonggong:e=>`
    <defs>${w(e,"#ff9f8a","#a8302a")}</defs>
    <circle cx="100" cy="100" r="58" fill="url(#g${e})"/>
    ${z("#842420",[[80,116,13],[126,88,9],[124,134,7],[96,76,5],[146,114,5]],.45)}
    <circle cx="164" cy="48" r="9" fill="#c9b0ab"/>
    <circle cx="161" cy="45" r="3" fill="#fff" opacity=".5"/>
    ${$}`,orcus:e=>`
    <defs>${w(e,"#c9ccd6","#5c6070")}
      <radialGradient id="v${e}" cx="38%" cy="34%" r="70%"><stop offset="0" stop-color="#e8dccc"/><stop offset="1" stop-color="#8c7f70"/></radialGradient></defs>
    <circle cx="92" cy="108" r="60" fill="url(#g${e})"/>
    ${z("#4d5160",[[70,98,11],[112,132,13],[116,86,6],[76,140,5]],.5)}
    <ellipse cx="64" cy="74" rx="20" ry="12" fill="#fff" opacity=".35" transform="rotate(-35 64 74)"/>
    <circle cx="162" cy="46" r="18" fill="url(#v${e})"/>
    <circle cx="168" cy="52" r="4" fill="#7a6e60" opacity=".5"/>`,sedna:e=>`
    <defs>${w(e,"#ff7a5c","#7a1010")}</defs>
    <circle cx="100" cy="100" r="58" fill="url(#g${e})"/>
    <path d="M58 108 C80 98 104 116 132 104 C142 100 150 104 156 110" stroke="#5e0c0c" stroke-width="9" fill="none" stroke-linecap="round" opacity=".45"/>
    ${z("#5e0c0c",[[124,76,8],[84,136,7],[128,136,5]],.45)}
    ${$}`,eris:e=>`
    <defs>${w(e,"#ffffff","#a8acb8")}
      <radialGradient id="v${e}" cx="38%" cy="34%" r="70%"><stop offset="0" stop-color="#d7d9e0"/><stop offset="1" stop-color="#6e7282"/></radialGradient></defs>
    <circle cx="92" cy="106" r="62" fill="url(#g${e})"/>
    ${z("#9a9eac",[[72,96,10],[116,128,12],[114,84,5],[78,140,6]],.45)}
    <ellipse cx="64" cy="72" rx="20" ry="12" fill="#fff" opacity=".5" transform="rotate(-35 64 72)"/>
    <circle cx="164" cy="46" r="13" fill="url(#v${e})"/>`,quaoar:e=>`
    <defs>${w(e,"#e0a98e","#7a4a3c")}
      <radialGradient id="v${e}" cx="38%" cy="34%" r="70%"><stop offset="0" stop-color="#dcd2c8"/><stop offset="1" stop-color="#7d7068"/></radialGradient></defs>
    <g transform="rotate(16 96 104)">
      <ellipse cx="96" cy="104" rx="80" ry="20" fill="none" stroke="#d8c6b4" stroke-width="3" stroke-dasharray="10 7" stroke-dashoffset="0" opacity=".9"/>
      <circle cx="96" cy="104" r="50" fill="url(#g${e})"/>
      ${z("#5e382c",[[80,96,8],[112,118,10],[108,82,4]],.45)}
      <path d="M16 104 A80 20 0 0 0 176 104" fill="none" stroke="#d8c6b4" stroke-width="3" stroke-dasharray="10 7" opacity=".9"/>
    </g>
    <ellipse cx="72" cy="78" rx="16" ry="9" fill="#fff" opacity=".35" transform="rotate(-35 72 78)"/>
    <circle cx="166" cy="40" r="11" fill="url(#v${e})"/>`,io:e=>`
    <defs>${w(e,"#fff7a0","#d9a520")}</defs>
    <circle cx="100" cy="100" r="62" fill="url(#g${e})"/>
    <circle cx="78" cy="94" r="10" fill="#e0712a" opacity=".85"/><circle cx="78" cy="94" r="4" fill="#5a2a12"/>
    <circle cx="124" cy="124" r="13" fill="#c94a1f" opacity=".8"/><circle cx="124" cy="124" r="5" fill="#4a1e0c"/>
    <circle cx="130" cy="78" r="7" fill="#f2f2f2"/><circle cx="130" cy="78" r="3" fill="#6a3a1a"/>
    <circle cx="88" cy="140" r="6" fill="#e0712a" opacity=".8"/>
    <circle cx="104" cy="66" r="4" fill="#5a2a12" opacity=".7"/>
    <circle cx="146" cy="108" r="4" fill="#5a2a12" opacity=".6"/>
    <path d="M120 46 Q124 30 132 24 M120 46 Q114 30 104 28" stroke="#ff9a3c" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>
    ${$}`,europa:e=>`
    <defs>${w(e,"#fffaf2","#c8b8a2")}
      <clipPath id="c${e}"><circle cx="100" cy="100" r="62"/></clipPath></defs>
    <circle cx="100" cy="100" r="62" fill="url(#g${e})"/>
    <g clip-path="url(#c${e})" fill="none" stroke="#b5643c" stroke-linecap="round" opacity=".75">
      <path d="M36 70 Q90 92 168 60" stroke-width="4"/>
      <path d="M30 120 Q100 96 170 138" stroke-width="4"/>
      <path d="M70 36 Q86 100 64 170" stroke-width="3"/>
      <path d="M140 40 Q118 110 150 168" stroke-width="3"/>
      <path d="M40 150 Q100 140 150 100" stroke-width="2.5"/>
      <path d="M90 34 Q120 70 170 92" stroke-width="2.5"/>
    </g>
    ${$}`,titan:e=>`
    <defs>${w(e,"#ffd27a","#c26a12")}
      <clipPath id="c${e}"><circle cx="100" cy="100" r="64"/></clipPath>
      ${A(`h${e}`,"#ffcc66",.55)}</defs>
    <circle cx="100" cy="100" r="80" fill="url(#h${e})"/>
    <circle cx="100" cy="100" r="64" fill="url(#g${e})"/>
    <g clip-path="url(#c${e})" fill="none" stroke-linecap="round">
      <path d="M30 84 Q100 72 170 84" stroke="#ffe6a8" stroke-width="10" opacity=".5"/>
      <path d="M30 116 Q100 128 170 116" stroke="#b25a10" stroke-width="10" opacity=".35"/>
      <path d="M40 146 Q100 154 160 146" stroke="#ffe6a8" stroke-width="8" opacity=".4"/>
    </g>
    <circle cx="100" cy="100" r="64" fill="none" stroke="#ffe0a0" stroke-width="5" opacity=".7"/>
    ${$}`,comet:e=>`
    <defs>
      <linearGradient id="t${e}" x1="1" y1="1" x2="0" y2="0">
        <stop offset="0" stop-color="#2fa8f0"/>
        <stop offset=".6" stop-color="#5cc4ff" stop-opacity=".6"/>
        <stop offset="1" stop-color="#8ad8ff" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="d${e}" x1="1" y1="1" x2="0" y2="0">
        <stop offset="0" stop-color="#ffb52e"/>
        <stop offset="1" stop-color="#ffd36b" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="h${e}">
        <stop offset="0" stop-color="#fffbe0"/>
        <stop offset=".45" stop-color="#9fe4ff"/>
        <stop offset="1" stop-color="#3aa8f0" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <path d="M128 158 C96 130 52 86 16 34 C30 30 40 24 46 16 C80 64 120 104 160 128 Z" fill="url(#t${e})"/>
    <path d="M136 162 C96 150 56 128 18 98 C58 116 100 132 146 142 Z" fill="url(#d${e})"/>
    <path d="M150 146 C110 112 76 76 50 36 M146 150 C100 120 66 92 34 58" stroke="#e8f8ff" stroke-width="3" fill="none" opacity=".8" stroke-linecap="round"/>
    <circle cx="150" cy="146" r="40" fill="url(#h${e})"/>
    <circle cx="150" cy="146" r="20" fill="#fff" stroke="#2fa8f0" stroke-width="4"/>
    <ellipse cx="145" cy="140" rx="6" ry="4" fill="#bdeeff" transform="rotate(-35 145 140)"/>
    ${L(44,156,9,"#ffb300")}
    ${L(172,40,8,"#ffb300")}
    ${L(96,26,5,"#ffb300")}`,asteroid:e=>`
    <defs>${w(e,"#c7b39a","#5e4d3e")}</defs>
    <path d="M44 92 C36 62 64 34 98 38 C126 40 140 30 160 52 C180 74 170 100 164 120 C158 146 132 168 100 164 C72 162 60 150 48 132 C40 120 48 108 44 92 Z" fill="url(#g${e})"/>
    <path d="M44 92 C36 62 64 34 98 38 C126 40 140 30 160 52 C180 74 170 100 164 120 C158 146 132 168 100 164 C72 162 60 150 48 132 C40 120 48 108 44 92 Z" fill="none" stroke="#4a3c30" stroke-width="3" opacity=".5"/>
    <circle cx="86" cy="80" r="13" fill="#4a3c30" opacity=".45"/><circle cx="84" cy="77" r="13" fill="none" stroke="#e8d8c2" stroke-width="2" opacity=".5"/>
    <circle cx="132" cy="118" r="17" fill="#4a3c30" opacity=".45"/><circle cx="130" cy="115" r="17" fill="none" stroke="#e8d8c2" stroke-width="2" opacity=".5"/>
    <circle cx="80" cy="132" r="8" fill="#4a3c30" opacity=".45"/>
    <circle cx="140" cy="70" r="6" fill="#4a3c30" opacity=".45"/>
    <circle cx="108" cy="100" r="4" fill="#4a3c30" opacity=".45"/>
    ${$}`,"orion-nebula":e=>`
    ${E(e,"#1a1f55","#060820")}
    <defs>${A(`p${e}`,"#ff6fb5",.9)}${A(`t${e}`,"#3fe0d0",.85)}${A(`w${e}`,"#fff3e0",1)}${A(`v${e}`,"#9a6bff",.7)}</defs>
    <g clip-path="url(#s${e})">
      ${Q()}
      <ellipse cx="88" cy="112" rx="70" ry="54" fill="url(#p${e})" transform="rotate(-20 88 112)"/>
      <ellipse cx="128" cy="78" rx="52" ry="40" fill="url(#v${e})"/>
      <ellipse cx="112" cy="104" rx="46" ry="36" fill="url(#t${e})"/>
      <path d="M50 140 C70 110 92 96 110 90 C92 108 80 126 76 150 Z" fill="#c23a7a" opacity=".55"/>
      <path d="M150 128 C138 108 120 100 104 100 C124 112 134 128 136 150 Z" fill="#c23a7a" opacity=".45"/>
      <circle cx="108" cy="100" r="26" fill="url(#w${e})"/>
      ${L(104,98,9)}${L(114,104,6)}${L(100,108,5)}${L(112,92,5)}
    </g>`,"crab-nebula":e=>`
    ${E(e,"#14204e","#060820")}
    <defs>${A(`b${e}`,"#7fb8ff",.9)}${A(`w${e}`,"#ffffff",1)}</defs>
    <g clip-path="url(#s${e})">
      ${Q()}
      <path d="M48 104 C40 74 64 48 100 48 C138 46 162 72 156 102 C152 130 128 152 98 152 C66 152 54 130 48 104 Z" fill="#4a5fbf" opacity=".55"/>
      <ellipse cx="102" cy="100" rx="50" ry="40" fill="url(#b${e})"/>
      <g fill="none" stroke-linecap="round" stroke-width="5">
        <path d="M50 100 C60 80 74 76 80 60 M80 60 C88 70 96 66 100 52" stroke="#ff8a3d"/>
        <path d="M100 52 C112 64 124 56 134 58 C142 72 154 78 154 96" stroke="#ff6b2e"/>
        <path d="M154 96 C146 110 156 124 144 136 C130 136 124 150 108 150" stroke="#ff8a3d"/>
        <path d="M108 150 C96 140 84 152 70 142 C66 126 52 120 50 100" stroke="#ff6b2e"/>
        <path d="M66 86 Q90 98 82 120 M118 66 Q108 92 132 110 M92 134 Q110 118 138 124 M76 72 Q100 84 128 80" stroke="#ffb347" stroke-width="3.5"/>
        <path d="M60 116 Q76 104 72 92 M140 86 Q126 98 146 112" stroke="#e84a2a" stroke-width="3"/>
      </g>
      <circle cx="102" cy="100" r="14" fill="url(#w${e})"/>
      ${L(102,100,7)}
    </g>`,"ring-nebula":e=>`
    ${E(e,"#151b48","#05071c")}
    <defs>
      <radialGradient id="r${e}">
        <stop offset="0" stop-color="#bff3ff"/>
        <stop offset=".45" stop-color="#4fb5ff"/>
        <stop offset=".62" stop-color="#9be06b"/>
        <stop offset=".75" stop-color="#ffb347"/>
        <stop offset=".88" stop-color="#ff5a3c"/>
        <stop offset="1" stop-color="#ff3a3a" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g clip-path="url(#s${e})">
      ${Q()}
      <ellipse cx="100" cy="100" rx="68" ry="58" fill="url(#r${e})" transform="rotate(-20 100 100)"/>
      <ellipse cx="100" cy="100" rx="50" ry="41" fill="none" stroke="#ff7a3c" stroke-width="10" opacity=".55" transform="rotate(-20 100 100)"/>
      <ellipse cx="100" cy="100" rx="26" ry="21" fill="#7cd0ff" opacity=".5" transform="rotate(-20 100 100)"/>
      <circle cx="100" cy="100" r="4" fill="#fff"/>
    </g>`,"pillars-of-creation":e=>`
    ${E(e,"#2f8f94","#0b2a3a")}
    <defs>
      ${A(`t${e}`,"#9ff5e0",.8)}
      <linearGradient id="p${e}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e3a46a"/>
        <stop offset=".25" stop-color="#9a5a34"/>
        <stop offset="1" stop-color="#4a2a1c"/>
      </linearGradient>
    </defs>
    <g clip-path="url(#s${e})">
      <circle cx="110" cy="80" r="70" fill="url(#t${e})"/>
      ${Q([[40,70,1.6],[150,40,1.6],[170,110,1.4],[120,160,1.3],[80,40,1.2],[160,150,1.4]])}
      <path d="M44 190 C46 150 40 120 46 96 C50 80 46 64 56 56 C68 52 74 62 72 78 C70 96 80 120 78 150 L82 190 Z" fill="url(#p${e})"/>
      <path d="M90 190 C94 160 90 140 96 122 C100 108 98 96 106 92 C116 90 120 100 116 114 C112 132 122 156 124 190 Z" fill="url(#p${e})"/>
      <path d="M134 190 C136 170 132 156 138 142 C142 132 148 128 154 134 C158 142 152 156 156 172 L160 190 Z" fill="url(#p${e})"/>
      <path d="M52 60 C58 54 66 56 68 62" stroke="#ffe2b0" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M100 96 C104 92 110 92 112 96" stroke="#ffe2b0" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M142 136 C146 132 150 132 152 136" stroke="#ffe2b0" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${L(128,56,6)}${L(66,120,4,"#ffe9c0")}
    </g>`,"spiral-galaxy":e=>`
    ${E(e,"#1d2266","#070a24")}
    <defs>
      ${A(`a${e}`,"#8fb4ff",.9)}
      <radialGradient id="o${e}"><stop offset="0" stop-color="#fffbe6"/><stop offset=".5" stop-color="#ffe08a"/><stop offset="1" stop-color="#ffcf6b" stop-opacity="0"/></radialGradient>
    </defs>
    <g clip-path="url(#s${e})">
      ${Q()}
      <circle cx="100" cy="100" r="70" fill="url(#a${e})" opacity=".6"/>
      <g fill="none" stroke-linecap="round" transform="rotate(-20 100 100)">
        ${[0,120,240].map(i=>`<g transform="rotate(${i} 100 100)">
          <path d="M100 100 C122 84 146 96 146 118 C146 146 116 164 86 156 C64 150 48 132 44 112" stroke="#6f98ff" stroke-width="14" opacity=".45"/>
          <path d="M100 100 C122 84 146 96 146 118 C146 146 116 164 86 156 C64 150 48 132 44 112" stroke="#dbe8ff" stroke-width="5"/>
          <circle cx="132" cy="148" r="3" fill="#ff8fc8" stroke="none"/><circle cx="58" cy="140" r="2.5" fill="#ff8fc8" stroke="none"/>
        </g>`).join("")}
      </g>
      <circle cx="100" cy="100" r="30" fill="url(#o${e})"/>
      <circle cx="100" cy="100" r="8" fill="#fffbe8"/>
    </g>`,"ring-galaxy":e=>`
    ${E(e,"#141a4a","#05071c")}
    <defs>
      <radialGradient id="o${e}"><stop offset="0" stop-color="#fff8d8"/><stop offset=".55" stop-color="#ffd25c"/><stop offset="1" stop-color="#ffb030" stop-opacity="0"/></radialGradient>
      <radialGradient id="r${e}">
        <stop offset=".6" stop-color="#4f8cff" stop-opacity="0"/>
        <stop offset=".74" stop-color="#6fb2ff" stop-opacity=".9"/>
        <stop offset=".82" stop-color="#d4ecff"/>
        <stop offset=".9" stop-color="#6fb2ff" stop-opacity=".8"/>
        <stop offset="1" stop-color="#4f8cff" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g clip-path="url(#s${e})">
      ${Q()}
      <circle cx="100" cy="100" r="76" fill="url(#r${e})"/>
      ${Array.from({length:14},(i,t)=>{const l=t*360/14+8,r=100+62*Math.cos(l*Math.PI/180),s=100+62*Math.sin(l*Math.PI/180);return`<circle cx="${r.toFixed(1)}" cy="${s.toFixed(1)}" r="${t%3?2:3}" fill="#fff"/>`}).join("")}
      <circle cx="100" cy="100" r="30" fill="url(#o${e})"/>
      <circle cx="100" cy="100" r="9" fill="#fffbe8"/>
    </g>`,"milky-way":e=>`
    ${E(e,"#1b1f52","#06081e")}
    <defs>
      <linearGradient id="m${e}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#b9c8ff" stop-opacity="0"/>
        <stop offset=".3" stop-color="#c9b8ff" stop-opacity=".55"/>
        <stop offset=".5" stop-color="#fff4dc" stop-opacity=".95"/>
        <stop offset=".7" stop-color="#ffc9a8" stop-opacity=".55"/>
        <stop offset="1" stop-color="#b9c8ff" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <g clip-path="url(#s${e})">
      ${Q()}
      <g transform="rotate(-35 100 100)">
        <rect x="0" y="62" width="200" height="76" fill="url(#m${e})"/>
        <path d="M10 104 C40 96 60 110 90 100 C120 92 140 108 190 98" stroke="#3a2a4a" stroke-width="6" fill="none" opacity=".55" stroke-linecap="round"/>
        ${Array.from({length:40},(i,t)=>{const l=14+t*37%172,r=100+Math.sin(t*2.3)*22*Math.cos(t*.7);return`<circle cx="${l}" cy="${r.toFixed(1)}" r="${(.8+t*7%5*.35).toFixed(2)}" fill="#fff"/>`}).join("")}
      </g>
      ${L(60,52,7)}${L(148,150,6)}${L(150,56,5,"#ffe9a8")}
    </g>`,"black-hole":e=>`
    ${E(e,"#1a1030","#050308")}
    <defs>
      <radialGradient id="r${e}">
        <stop offset=".42" stop-color="#ff6a00" stop-opacity="0"/>
        <stop offset=".5" stop-color="#fff0b0"/>
        <stop offset=".62" stop-color="#ffb02e"/>
        <stop offset=".8" stop-color="#e8530e" stop-opacity=".8"/>
        <stop offset="1" stop-color="#8a1e00" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g clip-path="url(#s${e})">
      ${Q()}
      <circle cx="100" cy="100" r="76" fill="url(#r${e})"/>
      <path d="M72 64 A40 40 0 0 1 150 92" stroke="#fff6d0" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
      <circle cx="100" cy="100" r="34" fill="#000"/>
    </g>`,"star-cluster":e=>`
    ${E(e,"#1a2a6e","#060a26")}
    <defs>${A(`h${e}`,"#7fb4ff",.5)}${A(`w${e}`,"#e6f2ff",1)}</defs>
    <g clip-path="url(#s${e})">
      ${Q()}
      <circle cx="100" cy="100" r="74" fill="url(#h${e})"/>
      ${[[70,72,13],[116,60,11],[138,100,14],[96,108,16],[62,124,10],[118,142,11],[150,66,8],[82,150,7]].map(([i,t,l])=>`<circle cx="${i}" cy="${t}" r="${l*2}" fill="url(#w${e})"/>${L(i,t,l,"#eaf4ff")}<circle cx="${i}" cy="${t}" r="${l*.3}" fill="#fff"/>`).join("")}
    </g>`},j=(e,i,t,l,r,s,n=2,f=4)=>{let d=`<rect x="${e}" y="${i}" width="${t}" height="${l}" rx="1.5" fill="${r}" stroke="${s}" stroke-width="2"/>`;for(let h=1;h<n;h++)d+=`<line x1="${e+t*h/n}" y1="${i}" x2="${e+t*h/n}" y2="${i+l}" stroke="${s}" stroke-width="1.5"/>`;for(let h=1;h<f;h++)d+=`<line x1="${e}" y1="${i+l*h/f}" x2="${e+t}" y2="${i+l*h/f}" stroke="${s}" stroke-width="1.5"/>`;return d},X=(e,i="#ffffff",t="#9aa3b2",l=!1)=>`
  <linearGradient id="${e}" x1="0" y1="0" x2="${l?0:1}" y2="${l?1:0}">
    <stop offset="0" stop-color="${t}"/><stop offset=".45" stop-color="${i}"/><stop offset="1" stop-color="${t}"/>
  </linearGradient>`,H1=(e,i,t)=>Array.from({length:6},(l,r)=>{const s=(60*r-90)*Math.PI/180;return`${(e+t*Math.cos(s)).toFixed(1)},${(i+t*Math.sin(s)).toFixed(1)}`}).join(" "),R1=(e,i,t,l,r,s)=>`
  <g transform="translate(${e} ${i}) scale(${t})">
    <!-- far-side wheels -->
    <g fill="${s}" opacity=".55">
      <circle cx="44" cy="146" r="15"/><circle cx="92" cy="146" r="15"/><circle cx="142" cy="146" r="15"/>
    </g>
    <!-- RTG power unit at the back -->
    <path d="M16 96 L34 84 L44 104 L26 116 Z" fill="#6b6f78"/>
    <path d="M18 98 L32 89 M22 105 L37 95 M26 112 L41 102" stroke="#9aa0ab" stroke-width="2"/>
    <!-- deck -->
    <path d="M26 94 L168 94 L172 128 L30 128 Z" fill="${l}" stroke="${r}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="40" y="84" width="56" height="14" rx="3" fill="${r}"/>
    <rect x="104" y="86" width="26" height="10" rx="2" fill="#c9cfd8"/>
    <!-- mast with camera head -->
    <rect x="146" y="44" width="7" height="56" fill="#dfe3ea" stroke="#7a808c" stroke-width="2"/>
    <rect x="132" y="26" width="38" height="22" rx="5" fill="#eef1f6" stroke="#7a808c" stroke-width="3"/>
    <circle cx="144" cy="37" r="5" fill="#2b3550"/><circle cx="158" cy="37" r="5" fill="#2b3550"/>
    <circle cx="145.5" cy="35.5" r="1.8" fill="#fff"/><circle cx="159.5" cy="35.5" r="1.8" fill="#fff"/>
    <!-- arm -->
    <path d="M168 112 L184 104 L186 124" stroke="#7a808c" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- rocker-bogie legs -->
    <path d="M52 128 L36 152 M52 128 L84 152 M126 128 L102 152 M126 128 L150 152" stroke="#5c6270" stroke-width="5" stroke-linecap="round"/>
    <!-- near wheels -->
    <g>
      ${[36,86,136].map(n=>`<circle cx="${n+0}" cy="154" r="19" fill="${s}"/><circle cx="${n}" cy="154" r="8" fill="#c3c8d0"/><circle cx="${n}" cy="154" r="19" fill="none" stroke="#2a2d33" stroke-width="2" stroke-dasharray="4 3"/>`).join("")}
    </g>
  </g>`,we={iss:e=>`
    <defs>${X(`m${e}`,"#ffffff","#a9b0bc",!0)}</defs>
    <!-- truss -->
    <rect x="16" y="94" width="168" height="12" fill="#c8ccd4" stroke="#6f7582" stroke-width="2"/>
    <path d="M16 94 ${Array.from({length:14},(i,t)=>`L${22+t*12} 106 L${28+t*12} 94`).join(" ")}" stroke="#8a909c" stroke-width="1.5" fill="none"/>
    <!-- solar wings: four pairs, gold -->
    ${[20,44,136,160].map(i=>`
      <rect x="${i+8}" y="40" width="4" height="120" fill="#6f7582"/>
      ${j(i,30,20,60,"#f2b632","#a86d12",2,5)}
      ${j(i,110,20,60,"#f2b632","#a86d12",2,5)}`).join("")}
    <!-- white radiators -->
    <rect x="76" y="106" width="10" height="34" fill="#f4f6fa" stroke="#8a909c" stroke-width="1.5"/>
    <rect x="114" y="106" width="10" height="34" fill="#f4f6fa" stroke="#8a909c" stroke-width="1.5"/>
    <!-- modules -->
    <rect x="92" y="48" width="16" height="110" rx="6" fill="url(#m${e})" stroke="#6f7582" stroke-width="2"/>
    <rect x="70" y="120" width="60" height="16" rx="7" fill="url(#m${e})" stroke="#6f7582" stroke-width="2"/>
    <rect x="88" y="150" width="24" height="18" rx="6" fill="#e8ebf0" stroke="#6f7582" stroke-width="2"/>
    <circle cx="100" cy="100" r="8" fill="#e8ebf0" stroke="#6f7582" stroke-width="2"/>
    <!-- small blue panels on the Russian module -->
    ${j(64,156,20,10,"#2f5bd3","#16307a",2,1)}
    ${j(116,156,20,10,"#2f5bd3","#16307a",2,1)}`,tiangong:e=>`
    <defs>${X(`m${e}`,"#ffffff","#b3b8c4",!0)}${X(`n${e}`,"#ffffff","#b3b8c4")}</defs>
    <!-- big wings on the two lab modules -->
    <rect x="26" y="70" width="4" height="10" fill="#6f7582"/>
    <rect x="170" y="70" width="4" height="10" fill="#6f7582"/>
    ${j(16,22,24,50,"#2f5bd3","#14307e",2,4)}
    ${j(16,78,24,50,"#2f5bd3","#14307e",2,4)}
    ${j(160,22,24,50,"#2f5bd3","#14307e",2,4)}
    ${j(160,78,24,50,"#2f5bd3","#14307e",2,4)}
    <!-- lab modules: the top of the T -->
    <rect x="36" y="64" width="128" height="22" rx="10" fill="url(#m${e})" stroke="#6f7582" stroke-width="2.5"/>
    <rect x="60" y="64" width="8" height="22" fill="#f2c94c" opacity=".8"/>
    <rect x="132" y="64" width="8" height="22" fill="#f2c94c" opacity=".8"/>
    <!-- core module: the stem of the T -->
    <rect x="86" y="72" width="28" height="82" rx="10" fill="url(#n${e})" stroke="#6f7582" stroke-width="2.5"/>
    <rect x="86" y="104" width="28" height="7" fill="#d8443a"/>
    <circle cx="100" cy="75" r="13" fill="#eef0f4" stroke="#6f7582" stroke-width="2.5"/>
    <!-- smaller core wings, sideways -->
    <rect x="62" y="128" width="24" height="4" fill="#6f7582"/>
    <rect x="114" y="128" width="24" height="4" fill="#6f7582"/>
    ${j(40,120,28,20,"#2f5bd3","#14307e",3,2)}
    ${j(132,120,28,20,"#2f5bd3","#14307e",3,2)}
    <!-- visiting Shenzhou capsule -->
    <rect x="92" y="154" width="16" height="14" fill="#c9cdd6" stroke="#6f7582" stroke-width="2"/>
    <path d="M90 168 L110 168 L114 184 L86 184 Z" fill="#e8eaee" stroke="#6f7582" stroke-width="2" stroke-linejoin="round"/>
    ${j(64,172,22,10,"#2f5bd3","#14307e",2,1)}
    ${j(114,172,22,10,"#2f5bd3","#14307e",2,1)}`,hubble:e=>`
    <defs>${X(`m${e}`,"#ffffff","#9aa3b2",!0)}</defs>
    <g transform="rotate(-28 100 100)">
      <!-- solar wings on booms -->
      <rect x="70" y="56" width="4" height="22" fill="#6f7582"/>
      <rect x="70" y="122" width="4" height="22" fill="#6f7582"/>
      ${j(34,40,96,20,"#2f5bd3","#14307e",6,2)}
      ${j(34,140,96,20,"#2f5bd3","#14307e",6,2)}
      <!-- tube -->
      <rect x="18" y="72" width="64" height="56" rx="6" fill="#e9ecf1" stroke="#6f7582" stroke-width="3"/>
      <rect x="76" y="76" width="94" height="48" rx="4" fill="url(#m${e})" stroke="#6f7582" stroke-width="3"/>
      <path d="M96 76 V124 M120 76 V124 M144 76 V124" stroke="#9aa3b2" stroke-width="2"/>
      <path d="M24 84 H76 M24 100 H76 M24 116 H76" stroke="#c4c9d2" stroke-width="2"/>
      <!-- open aperture with door flipped up -->
      <ellipse cx="170" cy="100" rx="7" ry="24" fill="#1d2233" stroke="#6f7582" stroke-width="3"/>
      <path d="M170 76 L194 58 L196 66 L172 82 Z" fill="#dfe3ea" stroke="#6f7582" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- antenna -->
      <line x1="40" y1="128" x2="34" y2="146" stroke="#6f7582" stroke-width="3"/>
      <ellipse cx="32" cy="150" rx="8" ry="4" fill="#f4f6fa" stroke="#6f7582" stroke-width="2"/>
    </g>`,voyager:e=>`
    <defs>
      <radialGradient id="d${e}" cx="45%" cy="40%" r="65%">
        <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c3cad6"/>
      </radialGradient>
    </defs>
    <!-- booms -->
    <line x1="100" y1="128" x2="22" y2="176" stroke="#555b66" stroke-width="4" stroke-linecap="round"/>
    <line x1="110" y1="132" x2="170" y2="166" stroke="#555b66" stroke-width="4" stroke-linecap="round"/>
    <line x1="120" y1="118" x2="186" y2="112" stroke="#555b66" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="7 3"/>
    <line x1="80" y1="96" x2="16" y2="40" stroke="#555b66" stroke-width="2" stroke-linecap="round"/>
    <line x1="84" y1="96" x2="20" y2="86" stroke="#555b66" stroke-width="2" stroke-linecap="round"/>
    <!-- RTG power cylinders -->
    <g fill="#6b6f78" stroke="#3d4048" stroke-width="2">
      <rect x="50" y="148" width="16" height="12" rx="3" transform="rotate(-32 58 154)"/>
      <rect x="36" y="157" width="16" height="12" rx="3" transform="rotate(-32 44 163)"/>
      <rect x="22" y="166" width="16" height="12" rx="3" transform="rotate(-32 30 172)"/>
    </g>
    <!-- science platform -->
    <rect x="158" y="154" width="24" height="20" rx="3" fill="#d6dbe3" stroke="#555b66" stroke-width="2.5"/>
    <circle cx="176" cy="164" r="5" fill="#2b3550"/>
    <!-- bus -->
    <path d="M82 118 L118 118 L124 132 L118 146 L82 146 L76 132 Z" fill="#e0b84a" stroke="#8a6a17" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M90 118 V146 M100 118 V146 M110 118 V146" stroke="#b78f2a" stroke-width="2"/>
    <!-- dish -->
    <ellipse cx="100" cy="72" rx="58" ry="52" fill="url(#d${e})" stroke="#7a808c" stroke-width="3"/>
    <ellipse cx="100" cy="72" rx="40" ry="35" fill="none" stroke="#d2d7df" stroke-width="2"/>
    <ellipse cx="100" cy="72" rx="20" ry="17" fill="none" stroke="#d2d7df" stroke-width="2"/>
    <path d="M60 40 L100 64 M140 40 L100 64 M100 120 L100 64" stroke="#7a808c" stroke-width="2"/>
    <circle cx="100" cy="64" r="7" fill="#9aa1ad" stroke="#5c6270" stroke-width="2"/>
    <ellipse cx="82" cy="48" rx="14" ry="8" fill="#fff" opacity=".7" transform="rotate(-30 82 48)"/>`,jwst:e=>{const t=Math.sqrt(3)*12,l=[];for(let r=-2;r<=2;r++)for(let s=-2;s<=2;s++){const n=-r-s;Math.abs(n)>2||r===0&&s===0||l.push([100+t*(r+s/2),70+1.5*12*s])}return`
    <defs>
      <linearGradient id="g${e}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff2a8"/><stop offset=".5" stop-color="#f2c232"/><stop offset="1" stop-color="#c98a12"/>
      </linearGradient>
    </defs>
    <!-- sunshield layers -->
    <path d="M14 150 L100 118 L186 150 L100 186 Z" fill="#a98ad6" stroke="#5c3f94" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M24 146 L100 118 L176 146 L100 178 Z" fill="#cdb9ef" stroke="#7b5fb5" stroke-width="2" stroke-linejoin="round"/>
    <path d="M34 142 L100 118 L166 142 L100 170 Z" fill="#e7ddf8" stroke="#9b85c9" stroke-width="2" stroke-linejoin="round"/>
    <path d="M44 138 L100 118 L156 138 L100 162 Z" fill="#f6f2fd" stroke="#b6a6d8" stroke-width="2" stroke-linejoin="round"/>
    <!-- mirror backplane -->
    <rect x="94" y="110" width="12" height="22" fill="#3d3550"/>
    ${l.map(([r,s])=>`<polygon points="${H1(r,s,12)}" fill="url(#g${e})" stroke="#7a5306" stroke-width="2" stroke-linejoin="round"/>`).join("")}
    <polygon points="${H1(100,70,12)}" fill="#3d3550"/>
    <!-- secondary mirror on three struts -->
    <path d="M60 100 L100 50 L140 100 M100 50 L100 70" stroke="#2c2738" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="100" cy="50" r="6" fill="#f2c232" stroke="#2c2738" stroke-width="2.5"/>
    <ellipse cx="80" cy="44" rx="10" ry="5" fill="#fff" opacity=".55" transform="rotate(-30 80 44)"/>`},curiosity:()=>`${R1(-2,-2,1.02,"#e7d8b9","#9b7a43","#3a3d44")}`,perseverance:()=>`${R1(-8,16,.84,"#f8f9fb","#b3442c","#4a4f58")}
    <!-- Ingenuity helicopter -->
    <g transform="translate(168 112) scale(.8)">
      <ellipse cx="0" cy="62" rx="20" ry="4" fill="#000" opacity=".12"/>
      <path d="M-8 34 L-18 60 M8 34 L18 60 M-3 36 L-7 62 M3 36 L7 62" stroke="#7a808c" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="-10" y="22" width="20" height="16" rx="3" fill="#e9eef5" stroke="#6f7582" stroke-width="2.5"/>
      <rect x="-1.5" y="-14" width="3" height="38" fill="#6f7582"/>
      ${j(-9,-24,18,8,"#2f5bd3","#14307e",2,1)}
      <rect x="-26" y="-4" width="52" height="5" rx="2.5" fill="#3a3d44"/>
      <rect x="-26" y="10" width="52" height="5" rx="2.5" fill="#3a3d44"/>
    </g>`,"space-shuttle":e=>`
    <defs>${X(`m${e}`,"#ffffff","#d4d8e0",!0)}</defs>
    <g transform="rotate(-32 100 100)">
      <!-- engine flames -->
      <path d="M14 96 Q0 100 14 104 Q-4 112 16 114 Q4 120 20 118 Z" fill="#ffb547"/>
      <!-- tail fin -->
      <path d="M30 86 L22 40 L36 40 L64 86 Z" fill="url(#m${e})" stroke="#4a4f58" stroke-width="3" stroke-linejoin="round"/>
      <!-- far wing (black underside) -->
      <path d="M74 104 L112 104 L62 148 L44 148 Z" fill="#2a2d33" stroke="#2a2d33" stroke-width="3" stroke-linejoin="round"/>
      <!-- fuselage -->
      <path d="M24 86 L150 86 Q186 90 190 104 L190 106 Q170 120 150 120 L24 120 Z" fill="url(#m${e})" stroke="#4a4f58" stroke-width="3" stroke-linejoin="round"/>
      <!-- black belly and nose -->
      <path d="M24 112 L150 112 Q176 112 190 106 Q170 120 150 120 L24 120 Z" fill="#2a2d33"/>
      <path d="M168 90 Q186 94 190 104 L190 106 Q182 108 172 108 Z" fill="#2a2d33"/>
      <!-- cockpit windows -->
      <path d="M150 90 L164 92 L166 98 L150 98 Z" fill="#2a2d33"/>
      <!-- cargo bay doors line and near wing -->
      <path d="M58 86 L58 104 M58 98 L140 98" stroke="#b9bec8" stroke-width="2"/>
      <path d="M70 112 L120 112 L96 132 L56 132 Z" fill="#2a2d33"/>
      <!-- engines -->
      <path d="M24 90 L14 92 L14 100 L24 102 Z M24 104 L14 106 L14 114 L24 116 Z" fill="#6b6f78" stroke="#3d4048" stroke-width="2"/>
      <rect x="120" y="90" width="10" height="6" rx="1" fill="#d8443a" opacity=".85"/>
    </g>`,"saturn-v":e=>`
    <defs>${X(`m${e}`,"#ffffff","#c7ccd6")}</defs>
    <g transform="translate(100 0) scale(1.2 1) translate(-100 0)">
    <!-- flame -->
    <path d="M78 166 Q84 190 100 196 Q116 190 122 166 Z" fill="#ffb547"/>
    <path d="M88 166 Q92 182 100 186 Q108 182 112 166 Z" fill="#fff1a8"/>
    <!-- escape tower and capsule -->
    <line x1="100" y1="6" x2="100" y2="24" stroke="#d8443a" stroke-width="4"/>
    <path d="M96 22 L104 22 L106 30 L94 30 Z" fill="#d8443a"/>
    <path d="M100 26 L114 44 L86 44 Z" fill="#c7ccd6" stroke="#4a4f58" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- third stage -->
    <rect x="88" y="44" width="24" height="30" fill="url(#m${e})" stroke="#4a4f58" stroke-width="2.5"/>
    <path d="M88 74 L112 74 L118 86 L82 86 Z" fill="url(#m${e})" stroke="#4a4f58" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="88" y="52" width="24" height="5" fill="#2a2d33"/>
    <!-- second stage -->
    <rect x="82" y="86" width="36" height="34" fill="url(#m${e})" stroke="#4a4f58" stroke-width="2.5"/>
    <rect x="82" y="86" width="36" height="6" fill="#2a2d33"/>
    <rect x="82" y="112" width="18" height="8" fill="#2a2d33"/>
    <!-- first stage -->
    <rect x="82" y="120" width="36" height="42" fill="url(#m${e})" stroke="#4a4f58" stroke-width="2.5"/>
    <rect x="82" y="120" width="9" height="14" fill="#2a2d33"/><rect x="100" y="120" width="9" height="14" fill="#2a2d33"/>
    <rect x="91" y="134" width="9" height="14" fill="#2a2d33"/><rect x="109" y="134" width="9" height="14" fill="#2a2d33"/>
    <!-- fins -->
    <path d="M82 142 L66 166 L82 166 Z" fill="#2a2d33"/>
    <path d="M118 142 L134 166 L118 166 Z" fill="#2a2d33"/>
    <rect x="80" y="162" width="40" height="6" rx="2" fill="#4a4f58"/>
    </g>`,sputnik:e=>`
    <defs>
      <radialGradient id="g${e}" cx="35%" cy="32%" r="70%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#c3c9d4"/><stop offset="1" stop-color="#6f7684"/>
      </radialGradient>
    </defs>
    <!-- four long antennae trailing back -->
    <g stroke="#5c6270" stroke-width="4" stroke-linecap="round">
      <line x1="96" y1="96" x2="186" y2="132"/>
      <line x1="96" y1="96" x2="176" y2="176"/>
      <line x1="92" y1="100" x2="132" y2="188"/>
      <line x1="92" y1="100" x2="186" y2="160"/>
    </g>
    <circle cx="80" cy="80" r="50" fill="url(#g${e})" stroke="#5c6270" stroke-width="3"/>
    <path d="M32 92 Q80 112 128 92" stroke="#8d95a3" stroke-width="2.5" fill="none"/>
    <!-- antenna roots -->
    <circle cx="112" cy="110" r="5" fill="#5c6270"/>
    <circle cx="100" cy="120" r="5" fill="#5c6270"/>
    <circle cx="122" cy="100" r="5" fill="#5c6270"/>
    <circle cx="116" cy="116" r="5" fill="#5c6270"/>
    <ellipse cx="62" cy="58" rx="18" ry="10" fill="#fff" opacity=".7" transform="rotate(-35 62 58)"/>`,"lunar-module":e=>`
    <defs>
      <linearGradient id="f${e}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffe27a"/><stop offset=".5" stop-color="#e0a21a"/><stop offset="1" stop-color="#f5c542"/>
      </linearGradient>
    </defs>
    <!-- legs -->
    <g stroke="#8a8f99" stroke-width="5" stroke-linecap="round" fill="none">
      <path d="M50 120 L22 168 M62 140 L22 168"/>
      <path d="M150 120 L178 168 M138 140 L178 168"/>
      <path d="M86 146 L80 176 M114 146 L120 176"/>
    </g>
    <ellipse cx="22" cy="170" rx="12" ry="4" fill="#8a8f99"/>
    <ellipse cx="178" cy="170" rx="12" ry="4" fill="#8a8f99"/>
    <ellipse cx="80" cy="178" rx="10" ry="3.5" fill="#8a8f99"/>
    <ellipse cx="120" cy="178" rx="10" ry="3.5" fill="#8a8f99"/>
    <!-- gold foil descent stage -->
    <path d="M46 106 L154 106 L160 128 L150 148 L50 148 L40 128 Z" fill="url(#f${e})" stroke="#8a6200" stroke-width="3" stroke-linejoin="round"/>
    <path d="M60 112 L72 130 L64 144 M104 110 L96 126 L108 142 M138 112 L130 128 L142 144" stroke="#b37d06" stroke-width="2" fill="none"/>
    <!-- descent engine -->
    <path d="M90 148 L110 148 L116 160 L84 160 Z" fill="#5c6270"/>
    <!-- grey angular ascent stage -->
    <path d="M56 106 L62 70 L82 52 L124 52 L144 72 L146 106 Z" fill="#c9cdd6" stroke="#4a4f58" stroke-width="3" stroke-linejoin="round"/>
    <path d="M100 52 L100 106 M62 70 L144 72" stroke="#9aa1ad" stroke-width="2"/>
    <rect x="114" y="78" width="26" height="22" fill="#9aa1ad" stroke="#4a4f58" stroke-width="2"/>
    <path d="M70 60 L88 60 L82 76 L68 76 Z" fill="#20263a" stroke="#4a4f58" stroke-width="2" stroke-linejoin="round"/>
    <rect x="86" y="84" width="20" height="22" fill="#e8eaee" stroke="#4a4f58" stroke-width="2"/>
    <!-- antennae -->
    <line x1="118" y1="52" x2="128" y2="30" stroke="#4a4f58" stroke-width="3"/>
    <ellipse cx="130" cy="26" rx="12" ry="7" fill="#f4f6fa" stroke="#4a4f58" stroke-width="2.5" transform="rotate(-20 130 26)"/>
    <line x1="74" y1="52" x2="66" y2="30" stroke="#4a4f58" stroke-width="2.5"/>`,astronaut:e=>`
    <defs>
      <linearGradient id="v${e}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffe680"/><stop offset=".6" stop-color="#f0b429"/><stop offset="1" stop-color="#c98a12"/>
      </linearGradient>
    </defs>
    <!-- backpack -->
    <rect x="52" y="86" width="96" height="70" rx="14" fill="#c9cdd6" stroke="#6f7582" stroke-width="3"/>
    <!-- legs and boots -->
    <rect x="70" y="140" width="26" height="34" rx="10" fill="#fbfcfe" stroke="#6f7582" stroke-width="3"/>
    <rect x="104" y="140" width="26" height="34" rx="10" fill="#fbfcfe" stroke="#6f7582" stroke-width="3"/>
    <rect x="66" y="168" width="32" height="14" rx="6" fill="#8a909c"/>
    <rect x="102" y="168" width="32" height="14" rx="6" fill="#8a909c"/>
    <!-- arms: one waving -->
    <path d="M66 104 Q44 116 40 140" stroke="#6f7582" stroke-width="24" stroke-linecap="round" fill="none"/>
    <path d="M66 104 Q44 116 40 140" stroke="#fbfcfe" stroke-width="18" stroke-linecap="round" fill="none"/>
    <circle cx="40" cy="146" r="10" fill="#8a909c"/>
    <path d="M134 104 Q160 96 166 72" stroke="#6f7582" stroke-width="24" stroke-linecap="round" fill="none"/>
    <path d="M134 104 Q160 96 166 72" stroke="#fbfcfe" stroke-width="18" stroke-linecap="round" fill="none"/>
    <circle cx="167" cy="64" r="10" fill="#8a909c"/>
    <!-- body -->
    <rect x="62" y="94" width="76" height="60" rx="22" fill="#fbfcfe" stroke="#6f7582" stroke-width="3"/>
    <rect x="84" y="112" width="32" height="22" rx="4" fill="#dfe3ea" stroke="#6f7582" stroke-width="2"/>
    <circle cx="93" cy="123" r="4" fill="#d8443a"/><circle cx="107" cy="123" r="4" fill="#2f5bd3"/>
    <rect x="66" y="104" width="12" height="8" rx="1" fill="#2f5bd3"/>
    <!-- helmet -->
    <circle cx="100" cy="62" r="44" fill="#fbfcfe" stroke="#6f7582" stroke-width="3"/>
    <rect x="70" y="98" width="60" height="10" rx="5" fill="#c9cdd6" stroke="#6f7582" stroke-width="2"/>
    <ellipse cx="100" cy="64" rx="34" ry="28" fill="url(#v${e})" stroke="#8a6200" stroke-width="2.5"/>
    ${a(88,62,6)}${a(112,62,6)}
    ${k(100,74,7)}
    ${c(80,74)}${c(120,74)}
    <path d="M76 50 Q84 40 96 40" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`},M=e=>e.toFixed(1),s1=e=>`${e}<g transform="translate(200 0) scale(-1 1)">${e}</g>`,be=(e,i,t,l,r,s,n,f=14)=>{const d=t*Math.PI/180,[h,u,m,g]=[Math.cos(d),Math.sin(d),-Math.sin(d),Math.cos(d)];return Array.from({length:f+1},(y,Z)=>{const S=Z/f,P=l+r*S,K=s*Math.sin(S*Math.PI*1.6+n)*S;return[e+h*P+m*K,i+u*P+g*K]})},ye={"blue-whale":()=>`
    <path d="M152 82 C148 68 150 56 152 44" stroke="#7cc4ff" stroke-width="10" stroke-linecap="round" fill="none"/>
    <circle cx="144" cy="38" r="11" fill="#7cc4ff"/><circle cx="160" cy="36" r="10" fill="#7cc4ff"/><circle cx="152" cy="26" r="11" fill="#7cc4ff"/>
    <path d="M44 106 L14 84 Q26 110 14 136 L44 116 Z" fill="#46678c"/>
    <path d="M34 112 C54 94 96 80 136 80 C168 80 186 94 188 110 C188 126 168 134 138 136 C96 138 58 130 34 112 Z" fill="#5b7fa6"/>
    <path d="M118 124 C148 128 176 124 188 112 C186 128 166 135 138 136 C126 136 118 132 118 124 Z" fill="#b5cce2"/>
    <path d="M128 128 L184 120 M132 133 L178 127" stroke="#8eabc8" stroke-width="2" stroke-linecap="round"/>
    ${[[60,108,4],[78,98,5],[96,92,3.5],[92,110,4],[114,90,4.5],[112,104,3],[70,118,3],[132,92,3]].map(([e,i,t])=>`<ellipse cx="${e}" cy="${i}" rx="${t*1.4}" ry="${t}" fill="#86a6c8" opacity=".8"/>`).join("")}
    <path d="M62 100 L72 88 L80 98 Z" fill="#46678c" stroke="#46678c" stroke-width="3" stroke-linejoin="round"/>
    <path d="M124 128 Q114 148 96 154 Q120 154 138 130 Z" fill="#46678c"/>
    ${a(160,108,6)}
    <path d="M152 122 Q170 124 186 114" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${c(150,116)}`,"sperm-whale":()=>`
    <path d="M178 58 C182 46 186 38 190 30" stroke="#7cc4ff" stroke-width="8" stroke-linecap="round" fill="none"/>
    <circle cx="186" cy="26" r="8" fill="#7cc4ff"/><circle cx="176" cy="22" r="7" fill="#7cc4ff"/>
    <path d="M54 116 C42 106 28 98 16 78 C30 82 40 86 44 92 C40 80 44 70 52 62 C58 82 60 98 62 112 Z" fill="#555c68"/>
    <path d="M44 118 C60 96 82 70 112 62 L172 58 C184 58 190 66 190 78 L190 118 C190 132 182 138 170 138 L120 142 C88 144 60 134 44 118 Z" fill="#6c7480"/>
    <path d="M112 62 L172 58 C184 58 190 66 190 78 L190 84 C160 76 130 74 104 70 Z" fill="#7f8894"/>
    <path d="M116 142 L168 137 C174 142 170 150 162 151 L124 153 C116 152 112 145 116 142 Z" fill="#ece6df"/>
    <path d="M68 108 q8 -5 16 0 M84 122 q8 -5 16 0 M90 92 q8 -5 16 0 M70 126 q6 -4 12 0" stroke="#555c68" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M126 140 Q112 158 96 162 Q118 164 136 144 Z" fill="#555c68"/>
    ${a(146,108,7)}
    <path d="M152 128 Q164 134 176 128" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${c(144,126)}`,porpoise:()=>`
    ${[[168,52,5],[178,38,4],[170,26,3]].map(([e,i,t])=>`<circle cx="${e}" cy="${i}" r="${t}" fill="none" stroke="#7fb8d6" stroke-width="2.5"/>`).join("")}
    <path d="M48 108 C36 100 24 90 16 76 C28 82 36 84 42 82 C38 72 40 64 46 58 C52 72 56 86 58 100 Z" fill="#3e4a55"/>
    <path d="M94 80 L110 50 L122 78 Z" fill="#3e4a55" stroke="#3e4a55" stroke-width="5" stroke-linejoin="round"/>
    <path d="M42 110 C56 84 96 72 134 74 C166 76 184 92 184 110 C184 128 166 140 136 142 C100 146 58 136 42 110 Z" fill="#56636f"/>
    <path d="M64 126 C94 140 152 142 182 118 C178 132 162 140 136 142 C104 146 78 138 64 126 Z" fill="#e3e9ed"/>
    <path d="M118 134 Q110 152 96 158 Q116 158 132 138 Z" fill="#3e4a55"/>
    ${a(156,102,7)}
    <path d="M166 120 Q174 126 182 118" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${c(150,118)}`,dugong:()=>`
    ${[150,160,170,180].map((e,i)=>`<path d="M${e} 188 Q${e+(i%2?8:-8)} 170 ${e+(i%2?-2:4)} ${150+i*4}" stroke="#66bb6a" stroke-width="6" fill="none" stroke-linecap="round"/>`).join("")}
    <path d="M52 112 C40 104 28 90 12 84 C20 102 20 122 12 142 C28 136 40 124 52 120 Z" fill="#9c8878"/>
    <path d="M44 118 C46 88 80 74 118 74 C154 74 172 92 176 108 C180 124 168 142 140 148 C110 156 66 154 44 118 Z" fill="#b8a494"/>
    <path d="M58 134 C88 150 130 152 162 140 C144 152 104 158 58 134 Z" fill="#d8c9bb"/>
    <ellipse cx="174" cy="128" rx="16" ry="14" fill="#cdb9a8"/>
    ${[[168,126],[176,124],[182,130],[170,134],[178,136]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="1.8" fill="#7a6656"/>`).join("")}
    <path d="M116 142 Q110 162 96 168 Q118 168 132 146 Z" fill="#9c8878"/>
    ${a(150,102,7)}${c(150,120)}
    <path d="M164 140 Q172 146 182 142" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>`,"elephant-seal":()=>`
    <ellipse cx="100" cy="182" rx="90" ry="10" fill="#e8cf9a"/>
    <path d="M34 172 L10 154 L14 184 Z" fill="#76665c"/>
    <path d="M22 178 C24 150 60 132 94 126 C102 96 114 72 132 64 C158 54 180 72 178 102 C176 132 160 160 140 178 Z" fill="#8f7d71"/>
    <path d="M104 176 C120 160 132 140 136 118 C150 138 152 162 142 178 Z" fill="#a99689"/>
    <path d="M118 158 C116 168 110 176 100 180 L134 180 C134 170 128 162 118 158 Z" fill="#76665c"/>
    <path d="M60 150 q10 -6 20 0 M50 164 q10 -6 20 0" stroke="#76665c" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="164" cy="112" rx="10" ry="13" fill="#7b2e3a"/>
    <ellipse cx="164" cy="118" rx="6" ry="5" fill="#ff8a95"/>
    <path d="M146 70 C170 62 190 80 188 104 C186 118 176 122 170 114 C172 98 166 90 148 90 Z" fill="#a8958a"/>
    <ellipse cx="180" cy="112" rx="4" ry="3" fill="#4e3f37"/>
    ${a(140,80,7)}${c(134,98)}`,"leopard-seal":()=>`
    <path d="M38 120 L12 100 L18 122 L12 144 Z" fill="#6f7a85"/>
    <path d="M30 122 C48 96 96 84 138 86 C170 88 190 102 190 120 C190 136 170 144 140 144 C100 148 54 144 30 122 Z" fill="#9ba7b2"/>
    <path d="M58 134 C100 148 160 148 190 124 C186 140 168 146 140 146 C100 150 74 144 58 134 Z" fill="#e0e6eb"/>
    ${[[56,112],[72,104],[88,116],[96,98],[110,108],[62,124],[124,96],[80,128],[104,124]].map(([e,i],t)=>`<ellipse cx="${e}" cy="${i}" rx="${t%2?4:5}" ry="${t%2?3:3.5}" fill="#4f5a66"/>`).join("")}
    <path d="M112 136 Q104 162 82 172 Q112 170 128 140 Z" fill="#6f7a85"/>
    <path d="M140 124 Q166 136 190 120" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M150 128 l3 5 l3 -4 M164 131 l3 5 l3 -5 M178 127 l3 4 l2 -5" stroke="#fff" stroke-width="2" fill="none" stroke-linejoin="round"/>
    <ellipse cx="186" cy="110" rx="4" ry="3" fill="#333"/>
    ${a(160,104,7)}${c(150,122)}`,mussel:e=>`
    <defs><linearGradient id="g${e}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#4f5fb0"/><stop offset="1" stop-color="#232a55"/></linearGradient></defs>
    ${[[52,150,30,178],[58,156,48,186],[48,146,20,164]].map(([i,t,l,r])=>`<path d="M${i} ${t} Q${(i+l)/2+8} ${(t+r)/2} ${l} ${r}" stroke="#b08a4a" stroke-width="3" fill="none" stroke-linecap="round"/>`).join("")}
    <g transform="rotate(-38 100 100)">
      <path d="M14 102 C30 78 100 58 154 60 C182 62 194 84 188 104 C180 128 144 140 100 136 C58 132 24 120 14 102 Z" fill="url(#g${e})" stroke="#8a6d3b" stroke-width="5" stroke-linejoin="round"/>
      ${[.45,.65,.85].map(i=>`<path d="M${M(14+174*i)} ${M(62+6*(1-i))} C${M(24+180*i)} ${M(80)} ${M(24+180*i)} ${M(118)} ${M(14+160*i)} ${M(134-4*(1-i))}" stroke="#7d8ad0" stroke-width="2.5" fill="none" opacity=".6"/>`).join("")}
      <ellipse cx="130" cy="76" rx="26" ry="7" fill="#fff" opacity=".3" transform="rotate(-6 130 76)"/>
    </g>
    ${a(92,104,7)}${a(118,86,7)}
    <path d="M100 124 Q116 126 124 110" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${c(88,124)}${c(134,104)}`,clam:e=>{const i="M100 34 C140 32 180 76 180 124 C180 158 150 170 100 170 C50 170 20 158 20 124 C20 76 60 32 100 34 Z",t=[190,166,142,118,94,70,46].map((l,r)=>`<ellipse cx="100" cy="30" rx="${l*1.15}" ry="${l}" fill="${r%2?"#f6e3c4":"#e4bf8f"}"/>`).join("");return`
    <defs><clipPath id="c${e}"><path d="${i}"/></clipPath></defs>
    <path d="M62 166 C60 184 140 184 138 166 Z" fill="#ff9eb0"/>
    <path d="M168 136 C182 128 190 116 186 108 C178 110 168 120 162 128 Z" fill="#ffc2cd" stroke="#e98aa0" stroke-width="2"/>
    <g clip-path="url(#c${e})">${t}</g>
    <path d="${i}" fill="none" stroke="#9e7bb5" stroke-width="5"/>
    <path d="M84 34 Q100 22 116 34" stroke="#9e7bb5" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${a(80,118,7)}${a(120,118,7)}${k(100,134,8)}${c(64,136)}${c(136,136)}`},limpet:()=>{const e=[96,38];return`
    <path d="M10 176 C30 156 170 154 190 176 L190 190 L10 190 Z" fill="#8d9aa3"/>
    <path d="M30 174 q8 -6 16 0 M140 176 q8 -6 16 0" stroke="#6f7d86" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="158" rx="80" ry="12" fill="#ffccbc"/>
    <path d="M22 154 C40 120 72 50 90 40 C96 36 102 36 106 42 C130 72 164 122 178 154 C150 166 50 166 22 154 Z" fill="#d9b48a"/>
    ${Array.from({length:9},(t,l)=>{const r=36+l*16;return`<path d="M${e[0]} ${e[1]} L${r} 152" stroke="#9c6f45" stroke-width="${l%2?3:5}" stroke-linecap="round" opacity=".7"/>`}).join("")}
    <path d="M42 124 C70 134 130 134 158 124 M60 90 C80 98 118 98 136 90" stroke="#b5875b" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>
    <ellipse cx="80" cy="70" rx="8" ry="16" fill="#fff" opacity=".35" transform="rotate(30 80 70)"/>
    <ellipse cx="100" cy="130" rx="36" ry="18" fill="#e9cba6"/>
    ${a(86,126,7)}${a(114,126,7)}${k(100,136,7)}${c(70,140)}${c(130,140)}`},whelk:()=>`
    <path d="M14 172 C20 152 150 146 186 160 C190 172 178 180 160 180 L30 182 C20 182 12 178 14 172 Z" fill="#c9b8a8"/>
    <path d="M30 140 C26 112 22 96 26 80" stroke="#b5a291" stroke-width="10" fill="none" stroke-linecap="round"/>
    <g transform="translate(114 100) rotate(66) scale(.88) translate(-100 -100)">
      <path d="M100 8 C110 26 124 44 136 62 C168 86 172 130 142 152 C130 160 118 170 110 192 L100 192 C98 172 90 160 76 152 C36 132 38 84 68 62 C80 46 92 28 100 8 Z" fill="#f3d3a4"/>
      <path d="M86 40 Q102 48 114 36 M76 58 Q104 72 128 54 M62 84 Q104 104 154 80 M54 116 Q104 134 162 110 M64 142 Q102 156 146 140" stroke="#b5703a" stroke-width="7" fill="none" stroke-linecap="round" opacity=".75"/>
      <path d="M76 152 C84 158 96 170 100 192 L110 192 C112 176 122 162 138 154 C118 160 92 160 76 152 Z" fill="#e8bf8a"/>
    </g>
    <path d="M30 152 L22 118 M50 148 L58 116" stroke="#c9b8a8" stroke-width="6" stroke-linecap="round"/>
    <circle cx="22" cy="116" r="4" fill="#222"/><circle cx="58" cy="114" r="4" fill="#222"/>
    <ellipse cx="40" cy="156" rx="28" ry="22" fill="#c9b8a8"/>
    ${a(31,152,6)}${a(50,152,6)}
    <path d="M34 164 Q40 169 46 164" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${c(26,164)}${c(56,164)}`,barnacle:()=>{const e=(t,l,r,s)=>`
      <path d="M${t-r} ${l} L${t-r*.4} ${l-s} L${t+r*.4} ${l-s} L${t+r} ${l} Z" fill="#f2ede2" stroke="#c9bfae" stroke-width="3" stroke-linejoin="round"/>
      <path d="M${t-r*.55} ${l} L${t-r*.2} ${l-s} M${t+r*.55} ${l} L${t+r*.2} ${l-s} M${t} ${l} L${t} ${l-s}" stroke="#d6ccb9" stroke-width="3"/>
      <ellipse cx="${t}" cy="${l-s}" rx="${r*.4}" ry="${r*.14}" fill="#7e6f63"/>`;return`
    <path d="M8 186 C20 160 180 158 192 186 Z" fill="#78868f"/>
    ${[-60,-40,-20,0,20,40,60].map(t=>{const l=(t-90)*Math.PI/180,[r,s]=[100+56*Math.cos(l),72+56*Math.sin(l)];return`<path d="M100 74 Q${M(100+30*Math.cos(l)+t*.3)} ${M(72+40*Math.sin(l))} ${M(r)} ${M(s)}" stroke="#ffab91" stroke-width="4" fill="none" stroke-linecap="round"/>`}).join("")}
    ${e(40,176,26,40)}${e(164,178,24,36)}
    ${e(100,176,50,102)}
    ${a(86,128,7)}${a(114,128,7)}${k(100,144,8)}${c(74,146)}${c(126,146)}`},periwinkle:()=>`
    <path d="M10 184 C40 168 70 192 100 178 C130 166 160 190 190 176 L190 192 L10 192 Z" fill="#7cb342"/>
    <path d="M20 168 C40 172 150 172 176 166 C180 156 166 150 150 150 L40 152 C24 154 18 160 20 168 Z" fill="#a99c93"/>
    <path d="M34 140 C28 124 22 112 16 104 M50 138 C52 124 52 112 50 100" stroke="#a99c93" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="16" cy="102" r="4" fill="#222"/><circle cx="50" cy="98" r="4" fill="#222"/>
    <ellipse cx="42" cy="152" rx="28" ry="20" fill="#a99c93"/>
    <circle cx="112" cy="98" r="62" fill="#6b5230"/>
    <path d="M60 64 C76 40 96 34 116 38" stroke="#6b5230" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M112 98 m-8 0 a8 8 0 1 1 16 0 a16 16 0 1 1 -32 0 a24 24 0 1 1 48 0 a32 32 0 1 1 -64 0 a40 40 0 1 1 80 0 a48 48 0 1 1 -96 0"
      stroke="#d4a64a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>
    <ellipse cx="88" cy="66" rx="18" ry="10" fill="#fff" opacity=".25" transform="rotate(-35 88 66)"/>
    ${a(32,148,6)}${a(52,148,6)}
    <path d="M36 160 Q42 165 48 160" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${c(26,160)}${c(58,160)}`,conch:e=>`
    <defs><radialGradient id="g${e}" cx="40%" cy="50%" r="70%">
      <stop offset="0" stop-color="#ff7f98"/><stop offset=".6" stop-color="#ffb3c1"/><stop offset="1" stop-color="#ffd9df"/></radialGradient></defs>
    <path d="M104 52 C136 24 182 26 188 60 C192 98 184 142 158 176 C136 190 108 182 98 162 Z" fill="url(#g${e})" stroke="#f08ca0" stroke-width="3"/>
    <path d="M150 62 C166 90 164 140 140 172" stroke="#e85d7a" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M44 80 L30 50 L42 46 L34 24 L54 34 L60 16 L76 36 L92 34 L100 56 Z" fill="#f2d3a6" stroke="#d6aa72" stroke-width="3" stroke-linejoin="round"/>
    <path d="M40 56 Q60 54 74 42 M50 74 Q76 66 92 50" stroke="#d6aa72" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M36 98 C34 66 66 48 100 52 C126 56 136 92 128 128 C122 158 108 180 90 186 C66 172 38 132 36 98 Z" fill="#f2d3a6"/>
    ${[[50,62],[70,52],[92,50],[114,56]].map(([i,t])=>`<path d="M${i-8} ${t+6} L${i} ${t-10} L${i+8} ${t+6} Z" fill="#e8c08a" stroke="#d6aa72" stroke-width="2" stroke-linejoin="round"/>`).join("")}
    <path d="M44 122 Q84 134 124 118 M60 152 Q90 160 116 150" stroke="#d6aa72" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${a(70,96,7)}${a(102,94,7)}${k(86,110,8)}${c(58,112)}${c(116,108)}`,krill:()=>`
    <path d="M176 84 Q168 36 112 24 M182 90 Q196 50 178 20" stroke="#ff8a75" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${[72,86,100,114,128,142].map((i,t)=>`<path d="M${i} 120 L${i-6} 146 M${i-6} 146 l-6 4 M${i-6} 146 l2 7" stroke="#ff8a75" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="${t%2?.85:1}"/>`).join("")}
    <path d="M42 100 L14 82 L20 102 L14 124 L44 110 Z" fill="#ff8a75" opacity=".9"/>
    <path d="M36 104 C58 80 120 70 162 78 C184 82 192 98 186 110 C178 124 150 126 120 124 C80 122 52 116 36 104 Z" fill="#ff9d87" opacity=".95"/>
    <path d="M120 78 C150 72 182 80 188 100 C170 92 140 88 120 92 Z" fill="#ff7a64"/>
    ${[56,74,92,110].map(i=>`<path d="M${i} ${M(96-(i-40)*.12)} Q${i+6} 106 ${i} ${M(120-(i-40)*.02)}" stroke="#ff7a64" stroke-width="3" fill="none"/>`).join("")}
    ${[64,90,116,142].map(i=>`<circle cx="${i}" cy="121" r="6" fill="#80deea" opacity=".45"/><circle cx="${i}" cy="121" r="3" fill="#00bcd4"/>`).join("")}
    <ellipse cx="150" cy="92" rx="10" ry="6" fill="#fff" opacity=".35"/>
    ${a(168,90,10)}
    <path d="M172 110 Q178 114 184 108" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>`,"mantis-shrimp":()=>`
    <path d="M44 116 L16 98 L22 120 L14 144 L46 130 Z" fill="#1e88e5" stroke="#ff7043" stroke-width="4" stroke-linejoin="round"/>
    ${[66,84,102,120].map(e=>`<path d="M${e} 136 L${e-4} 156" stroke="#ff5722" stroke-width="5" stroke-linecap="round"/>`).join("")}
    <path d="M36 124 C48 98 100 88 150 92 C172 94 182 108 176 122 C168 138 122 144 82 142 C56 140 40 136 36 124 Z" fill="#43b05c"/>
    <path d="M36 124 C48 98 70 94 86 92 L86 141 C60 140 40 136 36 124 Z" fill="#26c6da"/>
    ${[54,70,86,102,118].map(e=>`<path d="M${e} ${e<80?100:94} Q${e+8} 118 ${e} 140" stroke="${e<80?"#00838f":"#2e7d32"}" stroke-width="3" fill="none"/>`).join("")}
    ${[[60,110],[94,108],[128,104]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="3" fill="#ffeb3b"/>`).join("")}
    <path d="M150 132 L162 158 L136 164" stroke="#e53935" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="134" cy="164" rx="10" ry="8" fill="#ff80ab"/>
    <path d="M160 96 L154 66 M174 98 L182 68" stroke="#43b05c" stroke-width="7" stroke-linecap="round"/>
    <path d="M178 104 C190 96 194 84 186 78" stroke="#ff9800" stroke-width="3" fill="none"/>
    <ellipse cx="192" cy="96" rx="5" ry="10" fill="#ff9800" transform="rotate(-20 192 96)"/>
    <ellipse cx="152" cy="58" rx="12" ry="13" fill="#4dd0e1"/><ellipse cx="184" cy="60" rx="12" ry="13" fill="#4dd0e1"/>
    <path d="M140 58 h24 M172 60 h24" stroke="#00838f" stroke-width="3"/>
    ${a(152,58,6)}${a(184,60,6)}
    <path d="M160 118 Q168 124 176 118" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${c(156,108)}`,"spider-crab":()=>{const e=[[82,78,44,44,18,66],[78,92,32,80,16,116],[80,106,36,124,24,164],[86,118,58,150,50,186]].map(([t,l,r,s,n,f])=>`<path d="M${t} ${l} L${r} ${s} L${n} ${f}" stroke="#e07a3c" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${r}" cy="${s}" r="5" fill="#f4a261"/>`).join("");return`
    ${s1(e)}${s1(`<path d="M90 64 L74 40 L68 22" stroke="#e07a3c" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M68 22 l-6 -6 M68 22 l2 -9" stroke="#e07a3c" stroke-width="4" stroke-linecap="round"/>`)}
    <path d="M94 56 L90 40 L100 52 L110 40 L106 56 Z" fill="#d86a2c"/>
    <path d="M100 52 C124 52 136 72 134 100 C132 126 118 142 100 142 C82 142 68 126 66 100 C64 72 76 52 100 52 Z" fill="#f08a4b"/>
    ${[[84,112],[116,112],[100,128],[78,92],[122,92],[92,120],[108,120]].map(([t,l])=>`<circle cx="${t}" cy="${l}" r="3" fill="#f9c08f"/>`).join("")}
    <path d="M112 134 C118 120 128 124 124 112" stroke="#66bb6a" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${a(88,78,7)}${a(112,78,7)}${k(100,96,7)}${c(78,98)}${c(122,98)}`},"king-crab":()=>{const e=l=>{const r=`M${l[0]} ${l[1]} L${l[2]} ${l[3]} L${l[4]} ${l[5]}`,s=[.3,.6].map(n=>[l[0]+(l[2]-l[0])*n,l[1]+(l[3]-l[1])*n]).concat([.35,.7].map(n=>[l[2]+(l[4]-l[2])*n,l[3]+(l[5]-l[3])*n])).map(([n,f])=>`<circle cx="${M(n)}" cy="${M(f)}" r="3" fill="#ff8a80"/>`).join("");return`<path d="${r}" stroke="#b71c1c" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${s}`},i=[[72,92,34,70,14,96],[72,106,30,112,18,146],[78,118,48,148,40,182]].map(e).join("");return`
    ${s1(i)}${s1(`<path d="M84 70 L68 46" stroke="#b71c1c" stroke-width="12" stroke-linecap="round"/>
      <path d="M60 40 L74 34 A14 14 0 1 1 66 26 Z" fill="#d32f2f" transform="rotate(10 60 40)"/>`)}
    <polygon points="${O(28,100,102,[52,44])}" fill="#d32f2f" stroke="#d32f2f" stroke-width="6" stroke-linejoin="round"/>
    <ellipse cx="100" cy="106" rx="40" ry="34" fill="#e53935"/>
    ${[[78,86],[122,86],[70,112],[130,112],[90,130],[110,130],[100,74]].map(([l,r])=>`<path d="M${l-4} ${r+3} L${l} ${r-5} L${l+4} ${r+3} Z" fill="#ff8a80"/>`).join("")}
    ${a(86,100,7)}${a(114,100,7)}${k(100,114,8)}${c(74,120)}${c(126,120)}`},"horseshoe-crab":()=>`
    <path d="M100 146 L100 188" stroke="#6d5634" stroke-width="9" stroke-linecap="round"/>
    <path d="M62 100 L138 100 L128 150 L72 150 Z" fill="#8a6c40" stroke="#6d5634" stroke-width="4" stroke-linejoin="round"/>
    ${s1(`${[108,120,132].map(e=>`<path d="M${M(62+(e-100)*.2)} ${e} L${M(50+(e-100)*.2)} ${e+4} L${M(64+(e-100)*.2)} ${e+8}" fill="#6d5634"/>`).join("")}`)}
    <path d="M86 112 L86 140 M100 108 L100 144 M114 112 L114 140" stroke="#6d5634" stroke-width="3" stroke-linecap="round"/>
    <path d="M18 112 C18 50 58 20 100 20 C142 20 182 50 182 112 C160 104 132 100 100 100 C68 100 40 104 18 112 Z" fill="#a3834f" stroke="#6d5634" stroke-width="4" stroke-linejoin="round"/>
    <path d="M30 102 C34 58 64 34 100 34 C136 34 166 58 170 102" stroke="#c4a36f" stroke-width="5" fill="none"/>
    <path d="M100 36 L100 98 M70 48 C64 64 62 82 64 100 M130 48 C136 64 138 82 136 100" stroke="#7d6339" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="62" cy="62" rx="5" ry="8" fill="#4a3a22" transform="rotate(-20 62 62)"/><ellipse cx="138" cy="62" rx="5" ry="8" fill="#4a3a22" transform="rotate(20 138 62)"/>
    ${a(84,70,7)}${a(116,70,7)}${k(100,84,7)}${c(76,88)}${c(124,88)}`,"brittle-star":()=>`
    ${[0,1,2,3,4].map(i=>{const t=be(100,104,-90+72*i,14,74,16,i*1.3),l="M"+t.map(([n,f])=>`${M(n)} ${M(f)}`).join(" L"),r=n=>"M"+t.slice(0,n).map(([f,d])=>`${M(f)} ${M(d)}`).join(" L"),s=t.slice(2,-1).filter((n,f)=>f%2===0).map(([n,f],d)=>`<circle cx="${M(n)}" cy="${M(f)}" r="${M(4.5-d*.5)}" fill="#a3245a"/>`).join("");return`<path d="${l}" stroke="#e0508a" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="${r(10)}" stroke="#e0508a" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="${r(5)}" stroke="#e0508a" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${s}`}).join("")}
    <polygon points="${O(10,100,104,[30,25],-90)}" fill="#e0508a" stroke="#e0508a" stroke-width="8" stroke-linejoin="round"/>
    <polygon points="${O(5,100,104,[16],-90)}" fill="#f48fb1" opacity=".7"/>
    ${a(90,100,6)}${a(110,100,6)}${k(100,112,6)}`,"sand-dollar":e=>{const i=[0,1,2,3,4].map(l=>{const r=-90+72*l,s=[26,33,40,47,54].map(n=>{const f=r*Math.PI/180,[d,h]=[-Math.sin(f),Math.cos(f)],u=4.5*Math.sin((n-18)/42*Math.PI);return[-1,1].map(m=>`<circle cx="${M(100+n*Math.cos(f)+m*u*d)}" cy="${M(100+n*Math.sin(f)+m*u*h)}" r="2" fill="#a3825c"/>`).join("")}).join("");return`<ellipse cx="100" cy="60" rx="8" ry="22" fill="#e2cba8" stroke="#b8976c" stroke-width="2.5" transform="rotate(${72*l} 100 100)"/>${s}`}).join(""),t=[0,1,2,3,4].map(l=>`<rect x="96" y="150" width="8" height="18" rx="4" fill="#c8a982" transform="rotate(${-36+72*l+36} 100 100) rotate(0)"/>`).join("");return`
    <defs><radialGradient id="g${e}" cx="42%" cy="38%" r="70%">
      <stop offset="0" stop-color="#fbf1df"/><stop offset="1" stop-color="#e3cfae"/></radialGradient></defs>
    <circle cx="100" cy="100" r="82" fill="url(#g${e})" stroke="#cdb08a" stroke-width="5"/>
    ${t}
    ${i}
    <circle cx="100" cy="100" r="5" fill="#b8976c"/>
    ${a(84,80,6)}${a(116,80,6)}${k(100,128,7)}${c(70,112)}${c(130,112)}`},sponge:()=>{const e=(i,t,l,r)=>`
      <path d="M${i-l} ${t} C${i-l-6} ${t+60} ${i-l+4} 150 ${i-l*.6} 176 L${i+l*.6} 176 C${i+l-4} 150 ${i+l+6} ${t+60} ${i+l} ${t} Z" fill="${r}"/>
      <ellipse cx="${i}" cy="${t}" rx="${l}" ry="${l*.36}" fill="${r}"/>
      <ellipse cx="${i}" cy="${t+1}" rx="${l*.72}" ry="${l*.22}" fill="#4a1d63"/>
      ${Array.from({length:Math.floor((150-t)/18)},(s,n)=>n).map(s=>`<circle cx="${i+(s%3-1)*l*.5}" cy="${t+24+s*18}" r="3" fill="#d9a3ec" opacity=".8"/>`).join("")}`;return`
    <path d="M12 186 C24 166 176 164 188 186 Z" fill="#a1887f"/>
    ${e(46,78,26,"#9c4dcc")}${e(156,96,24,"#9c4dcc")}
    ${e(100,30,34,"#ab5fd6")}
    ${a(88,100,7)}${a(112,100,7)}${k(100,114,8)}${c(78,118)}${c(122,118)}`},"man-o-war":e=>{const i=[60,72,84,96,108,120,132,144].map((l,r)=>{const s=40+r*37%30,n=r%2?1:-1;return`<path d="M${l} 116 q${n*8} ${s/3} 0 ${M(s*2/3)} q${-n*8} ${s/3} 0 ${M(s*2/3)}" stroke="${r%3?"#3949ab":"#7e57c2"}" stroke-width="4" fill="none" stroke-linecap="round"/>
          <circle cx="${l}" cy="${M(116+s*2/3)}" r="3.5" fill="#5c6bc0"/>`}).join(""),t=Array.from({length:6},(l,r)=>`Q${62+r*18} ${r%2?22:34} ${70+r*18} ${r%2?36:30}`).join(" ");return`
    <defs><linearGradient id="g${e}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b9b2ff"/><stop offset="1" stop-color="#6d8bff"/></linearGradient></defs>
    ${i}
    <path d="M48 70 C50 50 52 40 52 36 ${t} C166 48 162 60 158 70 C130 78 76 78 48 70 Z" fill="#ff8ad8" stroke="#e05cbc" stroke-width="3" stroke-linejoin="round"/>
    <path d="M32 100 C26 72 58 56 100 60 C146 64 182 74 180 102 C178 118 150 122 110 120 C70 120 36 118 32 100 Z" fill="url(#g${e})" opacity=".95"/>
    <ellipse cx="66" cy="78" rx="16" ry="7" fill="#fff" opacity=".45" transform="rotate(-15 66 78)"/>
    <path d="M14 116 Q34 106 54 116 M146 116 Q166 106 186 116" stroke="#4fc3f7" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${a(90,94,7)}${a(122,94,7)}${k(106,106,7)}${c(78,108)}${c(134,108)}`},"christmas-tree-worm":()=>{const e=(i,t,l)=>[0,1,2,3,4,5].map(r=>{const s=132-r*18,n=34-r*5;return`<path d="M${i-n} ${s} Q${i} ${s-30} ${i+n} ${s} Q${i+n*.5} ${s+8} ${i} ${s+4} Q${i-n*.5} ${s+8} ${i-n} ${s} Z" fill="${t}" stroke="${l}" stroke-width="2.5" stroke-linejoin="round"/>`}).join("")+`<circle cx="${i}" cy="28" r="5" fill="${l}"/>`;return`
    ${e(62,"#ef5350","#ffcdd2")}${e(138,"#ef5350","#ffcdd2")}
    <path d="M8 190 C8 150 40 140 70 146 C90 134 112 134 130 146 C160 140 192 150 192 190 Z" fill="#c27f9a"/>
    ${[[30,172],[54,162],[150,164],[174,176],[40,184],[160,184]].map(([i,t])=>`<circle cx="${i}" cy="${t}" r="5" fill="#e0a8bd"/>`).join("")}
    <ellipse cx="100" cy="164" rx="38" ry="22" fill="#fff3e0"/>
    ${a(88,160,7)}${a(112,160,7)}${k(100,172,6)}${c(76,172)}${c(124,172)}`},"dumbo-octopus":()=>`
    <ellipse cx="44" cy="66" rx="28" ry="16" fill="#ffab91" transform="rotate(-30 44 66)"/>
    <ellipse cx="156" cy="66" rx="28" ry="16" fill="#ffab91" transform="rotate(30 156 66)"/>
    <path d="M54 98 C42 128 26 150 20 166 Q40 156 50 172 Q64 158 76 178 Q90 162 100 180 Q110 162 124 178 Q136 158 150 172 Q160 156 180 166 C174 150 158 128 146 98 Z" fill="#ff7a59"/>
    ${[[50,172],[76,178],[100,180],[124,178],[150,172]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="5" fill="#ff7a59"/>`).join("")}
    <path d="M66 120 L56 160 M86 124 L84 166 M114 124 L116 166 M134 120 L144 160" stroke="#f45f3e" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    <path d="M48 104 C44 50 72 26 100 26 C128 26 156 50 152 104 C140 118 60 118 48 104 Z" fill="#ff8a65"/>
    <ellipse cx="76" cy="50" rx="14" ry="8" fill="#fff" opacity=".35" transform="rotate(-30 76 50)"/>
    ${a(82,82,9)}${a(118,82,9)}${k(100,98,7)}${c(68,100)}${c(132,100)}`,"sea-snake":()=>{const e="M30 136 C36 80 74 72 86 108 C96 140 126 156 140 116 C148 92 152 76 160 66";return`
    <path d="M36 128 C20 140 14 168 26 176 C40 172 46 150 44 132 Z" fill="#8fd0ef" stroke="#1d2733" stroke-width="3"/>
    <path d="M24 150 L42 148 M24 164 L38 162" stroke="#1d2733" stroke-width="6"/>
    <path d="${e}" stroke="#8fd0ef" stroke-width="24" fill="none" stroke-linecap="round"/>
    <path d="${e}" stroke="#1d2733" stroke-width="24" fill="none" stroke-dasharray="12 16" stroke-dashoffset="-6"/>
    <path d="M178 54 L192 48 M192 48 l5 -4 M192 48 l5 3" stroke="#e53935" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="164" cy="60" rx="24" ry="17" fill="#8fd0ef" transform="rotate(-20 164 60)"/>
    <path d="M144 72 C142 58 146 48 152 44" stroke="#1d2733" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${a(166,54,6)}
    <path d="M168 68 Q176 70 182 62" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${c(160,70)}`}},N1=e=>`${e}<g transform="translate(200 0) scale(-1 1)">${e}</g>`,A1=(e,i="#e8d3a2")=>`<path d="M14 ${e} Q50 ${e-8} 100 ${e} T186 ${e} L186 186 L14 186 Z" fill="${i}"/>`,F=(e,i,t,l="c")=>`<defs><clipPath id="${l}${e}"><path d="${i}"/></clipPath></defs><g clip-path="url(#${l}${e})">${t}</g>`,b=(e,i)=>e.map(([t,l,r])=>`<circle cx="${t}" cy="${l}" r="${r}" fill="${i}"/>`).join(""),$e={"marine-iguana":()=>`
    <path d="M18 172 C30 150 70 144 110 146 C150 148 178 156 186 176 L186 184 L14 184 Z" fill="#3b3a3f"/>
    <path d="M40 160 Q60 152 80 158 M120 156 Q140 150 160 160" stroke="#55545c" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M70 134 C46 138 26 146 22 162 C20 172 32 174 36 166 C40 156 54 150 72 148 Z" fill="#4a4f55"/>
    <path d="M60 140 C60 116 92 104 122 104 C134 92 146 74 164 72 C182 72 190 86 186 98 C182 108 170 112 156 112 C150 130 130 148 100 150 C76 150 60 150 60 140 Z" fill="#4f565e"/>
    <path d="M72 140 C90 132 112 130 132 122 C126 138 110 148 90 148 Z" fill="#b5543c" opacity=".85"/>
    <path d="M96 116 C110 110 124 112 132 106 C128 118 112 124 98 124 Z" fill="#5f8f7f"/>
    ${[[66,118],[78,110],[90,104],[102,100],[114,96],[126,90],[136,82],[146,74],[156,68]].map(([e,i])=>`<path d="M${e-6} ${i+6} L${e} ${i-10} L${e+6} ${i+5} Z" fill="#9aa3a8"/>`).join("")}
    <ellipse cx="170" cy="78" rx="14" ry="6" fill="#f4f1ea"/>
    <circle cx="160" cy="76" r="3" fill="#f4f1ea"/><circle cx="182" cy="82" r="2.5" fill="#f4f1ea"/>
    <path d="M76 144 L68 162 M68 162 l-6 4 M68 162 l0 6 M68 162 l6 4" stroke="#3f454b" stroke-width="6" stroke-linecap="round"/>
    <path d="M132 136 L138 160 M138 160 l-6 4 M138 160 l2 6 M138 160 l8 2" stroke="#3f454b" stroke-width="6" stroke-linecap="round"/>
    ${a(166,90,6)}
    <path d="M168 104 Q178 108 186 100" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${c(160,102)}`,"moray-eel":e=>`
    <path d="M14 184 L14 120 C30 92 56 80 84 84 C100 70 130 70 146 84 C164 96 176 130 186 150 L186 184 Z" fill="#8d7f72"/>
    <path d="M30 140 C40 124 60 118 70 128 M140 104 C154 110 164 126 168 140" stroke="#a69a8d" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="96" cy="140" rx="42" ry="34" fill="#2f2520"/>
    ${F(e,"M54 168 C48 140 60 110 86 96 C110 82 148 78 172 92 C186 100 186 122 172 128 C154 134 130 128 118 132 C100 140 96 156 100 174 Z",`<path d="M54 168 C48 140 60 110 86 96 C110 82 148 78 172 92 C186 100 186 122 172 128 C154 134 130 128 118 132 C100 140 96 156 100 174 Z" fill="#e2c046"/>
      ${b([[66,150,6],[74,128,5],[86,112,6],[92,136,4],[104,100,5],[112,118,4],[120,92,4],[134,104,5],[80,160,4],[150,90,4],[140,122,3]],"#5b3a1e")}`)}
    <path d="M120 106 C140 96 166 96 184 104 L184 112 C168 112 152 116 136 128 C130 120 124 112 120 106 Z" fill="#e2c046"/>
    <path d="M140 116 C156 112 172 112 184 112 C178 124 160 130 140 126 Z" fill="#b23a3a"/>
    <path d="M150 113 l3 5 l3 -5 M162 112 l3 5 l3 -5 M174 112 l3 5 l3 -5" stroke="#fff" stroke-width="2" fill="#fff" stroke-linejoin="round"/>
    ${a(146,96,7)}
    ${c(134,110)}`,mackerel:e=>{const i="M38 104 C64 76 138 72 180 100 C184 104 184 107 180 110 C138 132 64 130 38 104 Z";return`
    <path d="M46 104 L14 72 Q28 104 14 136 Z" fill="#2e6f7e"/>
    <path d="M86 80 L96 62 L110 78 Z M120 78 L126 66 L134 80 Z" fill="#2e6f7e"/>
    <path d="M110 128 L118 140 L130 126 Z" fill="#b0bec5"/>
    ${[56,64,72].map(t=>`<path d="M${t} ${92-(72-t)*.2} l4 -7 l4 6 Z M${t} ${116+(72-t)*.2} l4 7 l4 -6 Z" fill="#e2b93b"/>`).join("")}
    ${F(e,i,`<path d="${i}" fill="#e6edf2"/>
      <path d="M30 70 L190 70 L190 100 C150 96 110 100 30 108 Z" fill="#2f8a8a"/>
      ${[70,82,94,106,118,130,142].map((t,l)=>`<path d="M${t} 74 q${l%2?6:-6} 8 0 14 q${l%2?-6:6} 7 0 14" stroke="#14323f" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")}
      <path d="M40 112 C80 116 130 112 182 104" stroke="#c7d3db" stroke-width="3" fill="none"/>
      <path d="M150 88 C146 98 146 110 152 120" stroke="#9fb3bf" stroke-width="3" fill="none"/>`)}
    <path d="M122 106 L104 120 L130 112 Z" fill="#9fb3bf"/>
    ${a(162,98,6)}${k(170,110,5)}${c(158,112)}`},sardine:e=>{const i=(t,l,r,s)=>{const n="M40 100 C60 82 130 80 176 98 C180 100 180 104 176 106 C130 122 60 120 40 100 Z";return`<g transform="translate(${t} ${l}) scale(${r})">
        <path d="M48 100 L20 80 Q30 100 20 120 Z" fill="#3a6fa0"/>
        <path d="M96 84 L106 70 L118 84 Z" fill="#3a6fa0"/>
        ${F(e+s,n,`<path d="${n}" fill="#eef3f7"/><path d="M30 76 L190 76 L190 96 C140 92 90 96 30 102 Z" fill="#3f7fbf"/>
          ${b([[120,104,3.5],[108,105,3],[96,106,3]],"#2b4f78")}
          <path d="M50 108 C90 114 140 110 176 102" stroke="#cdd9e3" stroke-width="2.5" fill="none"/>`)}
        ${a(158,96,6)}${k(166,106,4)}</g>`};return`${i(-2,-24,.8,"a")}${i(42,6,.8,"b")}${i(-6,40,.9,"c")}`},haddock:e=>{const i="M40 108 C56 72 140 70 178 102 C184 108 182 114 176 118 C140 142 60 140 40 108 Z";return`
    <path d="M48 108 L16 80 Q24 108 16 136 Z" fill="#5f5866"/>
    <path d="M114 78 L122 50 L140 84 Z" fill="#5f5866"/>
    <path d="M78 76 L88 58 L104 74 Z M60 84 L64 70 L76 80 Z" fill="#5f5866"/>
    <path d="M70 130 L76 148 L96 134 Z M104 134 L110 150 L128 134 Z" fill="#8d8795"/>
    ${F(e,i,`<path d="${i}" fill="#f1f1f4"/>
      <path d="M30 60 L190 60 L190 104 C150 108 100 110 30 114 Z" fill="#7a7184"/>
      <path d="M44 112 C80 106 120 98 176 102" stroke="#1d1a21" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M152 88 C146 98 146 112 154 124" stroke="#5f5866" stroke-width="3" fill="none"/>`)}
    <ellipse cx="134" cy="112" rx="9" ry="7" fill="#1d1a21" transform="rotate(-15 134 112)"/>
    <path d="M136 120 L118 132 L142 126 Z" fill="#8d8795"/>
    ${a(162,100,6)}${k(172,114,5)}${c(158,116)}`},plaice:()=>`
    <path d="M42 100 L16 74 Q24 100 16 126 Z" fill="#8a6a4f"/>
    <ellipse cx="106" cy="100" rx="78" ry="62" fill="#8a6a4f"/>
    ${Array.from({length:22},(e,i)=>{const t=i/22*Math.PI*2;if(Math.abs(Math.cos(t)+1)<.15)return"";const l=106+62*Math.cos(t),r=100+48*Math.sin(t),s=106+76*Math.cos(t),n=100+60*Math.sin(t);return`<path d="M${l.toFixed(1)} ${r.toFixed(1)} L${s.toFixed(1)} ${n.toFixed(1)}" stroke="#735640" stroke-width="2.5"/>`}).join("")}
    <ellipse cx="106" cy="100" rx="64" ry="50" fill="#a9825f"/>
    <path d="M60 100 C90 96 130 96 168 100" stroke="#93704f" stroke-width="3" fill="none"/>
    ${b([[66,84,6],[84,72,7],[104,66,6],[92,92,7],[70,112,7],[88,124,6],[110,132,7],[114,112,6],[130,124,5],[124,80,6],[140,70,5],[138,106,5]],"#ff7a1a")}
    <path d="M150 66 C160 72 172 84 176 98" stroke="#93704f" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${a(154,80,6)}${a(166,94,6)}
    <path d="M158 116 Q168 120 174 110" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${c(150,108)}`,"sea-bass":e=>{const i="M38 106 C56 70 136 64 178 100 C184 106 184 112 178 116 C136 146 56 142 38 106 Z";return`
    <path d="M46 106 L16 78 Q22 106 16 134 Z" fill="#6b8596"/>
    <path d="M70 78 L74 52 L82 74 L88 48 L96 72 L102 46 L110 70 L116 50 L120 70 Z" fill="#7d97a8" stroke="#55707f" stroke-width="2" stroke-linejoin="round"/>
    <path d="M124 70 C132 60 146 64 152 78 Z" fill="#7d97a8"/>
    <path d="M86 136 L92 152 L112 138 Z" fill="#a8bac6"/>
    ${F(e,i,`<path d="${i}" fill="#e9eef1"/>
      <path d="M30 56 L190 56 L190 98 C150 104 100 104 30 112 Z" fill="#8aa3b3"/>
      ${[60,76,92,108,124].flatMap(t=>[96,110,124].map(l=>`<path d="M${t} ${l} q6 -6 12 0" stroke="#fff" stroke-width="2" fill="none" opacity=".55"/>`)).join("")}
      <path d="M148 84 C140 96 140 114 150 126" stroke="#55707f" stroke-width="3.5" fill="none"/>`)}
    <ellipse cx="146" cy="96" rx="5" ry="6" fill="#3e5260"/>
    <path d="M130 112 L110 124 L136 120 Z" fill="#a8bac6"/>
    <path d="M168 112 Q176 118 184 108" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${a(162,96,7)}${c(158,114)}`},barracuda:e=>{const i="M34 100 C60 80 140 78 176 92 L186 98 L178 104 C140 118 60 120 34 100 Z";return`<g transform="translate(0 -50) scale(1 1.5)">
    <path d="M42 100 L14 74 Q24 100 14 126 Z" fill="#5d7380"/>
    <path d="M84 84 L92 66 L102 82 Z M60 88 L64 76 L72 88 Z" fill="#5d7380"/>
    <path d="M60 110 L64 122 L74 112 Z" fill="#8ea2ad"/>
    ${F(e,i,`<path d="${i}" fill="#e8eef1"/>
      <path d="M20 70 L190 70 L190 94 C140 94 90 98 20 102 Z" fill="#6f8794"/>
      ${[56,72,88,104,120,136].map(t=>`<path d="M${t} 82 L${t-8} 104" stroke="#3d4f59" stroke-width="5" stroke-linecap="round"/>`).join("")}
      ${b([[48,108,3],[60,110,3],[72,112,2.5]],"#2c3a42")}`)}
    <path d="M150 104 L186 98 L188 104 C170 110 160 110 150 108 Z" fill="#cdd8de"/>
    <path d="M156 102 l3 -5 l3 5 M166 101 l3 -5 l3 5 M176 100 l3 -5 l3 5" stroke="#fff" stroke-width="2" fill="#fff" stroke-linejoin="round"/>
    <path d="M110 104 L96 114 L116 110 Z" fill="#8ea2ad"/>
    </g>${a(150,88,6)}`},marlin:e=>{const i="M40 104 C60 80 128 76 164 94 C170 98 170 106 164 110 C128 126 60 128 40 104 Z";return`
    <g transform="rotate(-22 100 104)">
    <path d="M160 100 L196 92 L162 106 Z" fill="#1d4e89"/>
    <path d="M48 104 L18 66 Q34 104 18 142 Z" fill="#1d4e89"/>
    <path d="M96 84 C100 60 112 46 128 40 C126 58 122 76 126 90 Z" fill="#1d4e89"/>
    <path d="M128 90 C112 90 100 88 96 84 L100 92 Z" fill="#1d4e89"/>
    <path d="M100 116 L92 140 L118 118 Z" fill="#1d4e89"/>
    ${F(e,i,`<path d="${i}" fill="#e3edf4"/>
      <path d="M30 70 L190 70 L190 100 C140 100 90 104 30 110 Z" fill="#1f5fa8"/>
      ${[60,74,88,102,116,130].map(t=>`<path d="M${t} 82 L${t} 116" stroke="#8fd0ff" stroke-width="4" stroke-linecap="round"/>`).join("")}`)}
    <path d="M134 108 L114 124 L140 114 Z" fill="#1d4e89"/>
    ${a(150,98,6)}${c(146,110)}
    </g>
    <path d="M28 174 Q46 160 64 172 Q82 158 100 172 Q118 160 136 174" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${b([[54,152,5],[70,144,4],[40,146,3],[86,154,3]],"#4fc3f7")}`},grouper:()=>`
    <path d="M52 104 C34 76 16 78 16 104 C16 130 34 132 52 104 Z" fill="#c62828"/>
    <path d="M58 76 C80 52 130 46 150 62 L144 74 Z" fill="#c62828"/>
    ${[70,86,102,118,134].map(e=>`<path d="M${e} ${68-(e-70)*.06} l3 -12 l4 10" fill="#c62828"/>`).join("")}
    <path d="M80 136 C90 156 110 158 120 144 Z" fill="#c62828"/>
    <path d="M44 104 C46 64 126 52 168 84 C186 98 186 120 172 132 C128 160 46 148 44 104 Z" fill="#e53935"/>
    ${b([[64,96,5],[78,84,5],[94,76,5],[72,116,5],[88,102,5],[104,92,5],[86,128,5],[102,116,5],[118,104,5],[114,80,5],[104,136,5],[120,126,5],[134,116,4],[64,132,4]],"#1565c0")}
    ${b([[64,96,3],[78,84,3],[94,76,3],[72,116,3],[88,102,3],[104,92,3],[86,128,3],[102,116,3],[118,104,3],[114,80,3],[104,136,3],[120,126,3],[134,116,2.5],[64,132,2.5]],"#81d4fa")}
    <path d="M136 80 C128 96 128 118 138 132" stroke="#b71c1c" stroke-width="3" fill="none"/>
    <path d="M150 112 C162 108 176 112 186 108 C186 122 174 130 160 128 Z" fill="#ef9a9a"/>
    <path d="M156 116 Q170 120 184 112" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M132 112 C118 116 112 128 114 136 C124 132 132 124 138 114 Z" fill="#c62828"/>
    ${a(156,90,8)}${c(150,108)}`,mudskipper:()=>`
    <path d="M14 150 C50 140 150 140 186 152 L186 184 L14 184 Z" fill="#8d6e4f"/>
    <ellipse cx="60" cy="166" rx="14" ry="4" fill="#7a5c41"/><ellipse cx="140" cy="172" rx="18" ry="5" fill="#7a5c41"/>
    <path d="M48 136 L18 118 Q22 134 20 148 Z" fill="#7d7461"/>
    <path d="M70 118 C66 92 92 80 112 98 Z" fill="#6d8fb0" stroke="#3d5f86" stroke-width="3" stroke-linejoin="round"/>
    ${b([[80,102,2.5],[92,94,2.5],[100,100,2],[86,110,2]],"#e3f2fd")}
    <path d="M40 138 C54 120 100 110 140 104 C162 100 182 112 182 128 C182 142 164 148 140 148 C100 150 56 150 40 138 Z" fill="#8f8670"/>
    <path d="M60 144 C100 148 150 148 176 138 C170 148 156 150 140 150 C100 152 70 150 60 144 Z" fill="#c5bca4"/>
    ${b([[70,128,3],[86,124,3.5],[102,120,3],[96,134,3],[118,116,3],[114,132,3],[80,140,2.5]],"#5ec8f2")}
    <path d="M118 138 C110 150 104 158 96 162 C112 164 124 156 130 144 Z" fill="#7d7461"/>
    <circle cx="146" cy="96" r="14" fill="#8f8670"/><circle cx="168" cy="98" r="14" fill="#8f8670"/>
    <circle cx="146" cy="94" r="10" fill="#fff"/><circle cx="168" cy="96" r="10" fill="#fff"/>
    ${a(148,94,6)}${a(170,96,6)}
    <path d="M160 132 Q172 140 182 130" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${c(152,126)}`,triggerfish:e=>{const i="M40 104 C56 58 120 46 168 92 C176 100 176 110 168 116 C120 156 56 150 40 104 Z";return`
    <path d="M48 104 L16 80 L22 104 L16 128 Z" fill="#263238"/>
    <path d="M28 90 L22 104 L28 118 Z" fill="#fff"/>
    <path d="M100 60 L92 34 L114 58 Z" fill="#37474f"/>
    <path d="M58 76 C68 58 86 52 98 58 Z M58 132 C68 150 86 156 98 150 Z" fill="#f7ecd2" stroke="#a8956a" stroke-width="2.5" stroke-linejoin="round"/>
    ${F(e,i,`<path d="${i}" fill="#f7ecd2"/>
      <path d="M66 160 C76 124 108 108 142 116 L140 160 Z" fill="#2b2f33"/>
      ${[46,60,74].map(t=>`<path d="M${t} 132 L${t+22} 76" stroke="#2b2f33" stroke-width="7" stroke-linecap="round"/>`).join("")}
      <path d="M60 128 L80 80" stroke="#2196f3" stroke-width="3" stroke-linecap="round"/>
      <path d="M118 80 L150 70 M116 90 L156 82 M120 100 L160 94" stroke="#2196f3" stroke-width="4" stroke-linecap="round"/>
      <path d="M174 108 L132 110 L108 120" stroke="#5d4037" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M156 122 C136 124 114 130 92 144" stroke="#ffb300" stroke-width="5" fill="none" stroke-linecap="round"/>`)}
    <path d="${i}" fill="none" stroke="#a8956a" stroke-width="3"/>
    <ellipse cx="172" cy="106" rx="7" ry="6" fill="#ffb300"/>
    ${a(136,86,7)}${c(148,102)}`},butterflyfish:()=>`
    <path d="M44 104 L18 84 L24 104 L18 124 Z" fill="#ffd54f"/>
    <path d="M44 104 C44 52 110 34 146 70 C156 80 162 92 166 98 L186 102 L166 108 C160 118 154 128 146 136 C110 172 44 156 44 104 Z" fill="#ffd21f"/>
    <path d="M44 104 C44 64 90 44 120 52 C100 60 74 66 60 84 C52 96 52 112 60 124 C74 142 100 148 120 156 C90 164 44 146 44 104 Z" fill="#ffc400"/>
    <path d="M128 52 C138 72 140 120 128 152 L118 154 C130 120 128 76 116 50 Z" fill="#212121"/>
    <circle cx="70" cy="80" r="10" fill="#212121"/><circle cx="70" cy="80" r="13" fill="none" stroke="#fff" stroke-width="3"/>
    <path d="M58 140 C80 150 110 154 130 150" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M60 68 C80 58 104 56 124 60" stroke="#fff3b0" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M100 120 L84 134 L106 128 Z" fill="#ffb300"/>
    ${a(126,92,7)}
    <path d="M168 106 Q176 110 184 104" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${c(144,108)}`,boxfish:()=>`
    <path d="M48 104 L20 84 Q26 104 20 124 Z" fill="#f9c80e"/>
    <path d="M100 62 C104 50 116 48 120 58 Z M100 146 C104 158 116 160 120 150 Z" fill="#f9c80e"/>
    <rect x="44" y="56" width="128" height="96" rx="34" fill="#ffdd1f"/>
    <rect x="56" y="64" width="100" height="22" rx="11" fill="#fff59d" opacity=".55"/>
    ${b([[66,80,6],[84,70,5],[104,78,6],[124,70,5],[76,100,5],[96,98,6],[116,104,5],[64,122,6],[84,124,5],[104,132,6],[126,126,5],[140,140,4],[138,84,4]],"#1b1b1b")}
    ${b([[64.5,78.5,2],[102.5,76.5,2],[94.5,96.5,2],[62.5,120.5,2],[102.5,130.5,2]],"#fff")}
    <path d="M132 112 L122 124 L140 120 Z" fill="#f9c80e"/>
    <ellipse cx="176" cy="114" rx="9" ry="8" fill="#ff9e80"/>
    <ellipse cx="178" cy="114" rx="4" ry="3.5" fill="#c2185b"/>
    ${a(152,92,8)}${c(158,112)}`,frogfish:()=>`
    <path d="M22 178 C40 158 80 154 110 158 C150 160 174 166 182 180 L182 184 L22 184 Z" fill="#8d6e63"/>
    <path d="M44 126 L18 108 Q20 130 30 144 Z" fill="#f57c00"/>
    <path d="M42 130 C36 84 70 56 112 58 C154 60 180 90 176 126 C172 158 140 168 108 166 C70 164 46 156 42 130 Z" fill="#ff9800"/>
    ${b([[66,90,6],[86,74,5],[60,124,5],[76,140,6],[128,70,4],[100,148,5],[150,146,5],[70,108,4]],"#ffb74d")}
    ${b([[56,100,3],[96,86,3],[84,120,3],[120,150,3],[62,146,3]],"#e65100")}
    <path d="M118 60 C120 44 132 34 146 30" stroke="#e65100" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="148" cy="30" r="7" fill="#ffee58"/>
    <path d="M118 112 C132 128 160 130 176 112 C172 132 156 142 140 140 C126 138 118 128 118 112 Z" fill="#bf360c"/>
    <path d="M118 112 C132 124 160 126 176 112" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M86 140 C80 158 70 168 58 172 L84 174 C94 166 100 156 102 146 Z" fill="#f57c00"/>
    <path d="M58 172 l-4 6 M64 172 l0 7 M72 172 l3 6" stroke="#e65100" stroke-width="4" stroke-linecap="round"/>
    <circle cx="146" cy="86" r="14" fill="#ffb74d"/>
    ${a(146,86,8)}${c(126,104)}`,stonefish:()=>`
    ${A1(160)}
    ${b([[34,170,4],[170,172,5],[150,178,3]],"#cdb57f")}
    <path d="M24 156 C26 120 54 96 92 90 C120 86 150 92 170 112 C184 126 186 144 180 158 C140 166 70 166 24 156 Z" fill="#7b6e66"/>
    ${[[52,108],[66,98],[82,92],[98,88],[114,88],[130,92]].map(([e,i])=>`<path d="M${e-6} ${i+4} L${e} ${i-16} L${e+6} ${i+4} Z" fill="#8f817a" stroke="#5f544e" stroke-width="2" stroke-linejoin="round"/>`).join("")}
    <path d="M40 132 C50 120 70 118 80 128 C70 140 52 142 40 132 Z" fill="#9c5a4c" opacity=".8"/>
    <path d="M94 138 C104 128 124 130 128 142 C118 150 100 150 94 138 Z" fill="#a98a52" opacity=".8"/>
    <path d="M60 110 C70 104 84 106 86 114 C78 120 64 118 60 110 Z" fill="#a98a52" opacity=".7"/>
    ${b([[48,146,4],[70,150,3],[110,116,4],[96,104,3],[144,150,4],[32,148,3],[122,124,3]],"#5f544e")}
    ${b([[58,128,3],[88,140,3],[136,134,3],[76,108,2.5]],"#c9b8a8")}
    <path d="M140 116 C154 124 170 122 182 110 C180 128 168 136 154 134 C144 132 140 124 140 116 Z" fill="#5a3d36"/>
    <path d="M140 116 C154 124 170 122 182 110" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="142" cy="100" r="11" fill="#8f817a"/><circle cx="164" cy="98" r="11" fill="#8f817a"/>
    ${a(142,98,7)}${a(164,96,7)}`,"sea-dragon":()=>{const e=(i,t,l,r=1,s=r*1.5)=>`<path d="M0 0 C${6*s} ${-8*s} ${10*s} ${-20*s} ${4*s} ${-30*s} C${-2*s} ${-22*s} ${-8*s} ${-12*s} 0 0 Z" fill="#c6d74a" stroke="#97a92a" stroke-width="2" transform="translate(${i} ${t}) rotate(${l})"/>`;return`<g>
    ${e(60,136,-70)}${e(62,140,-120,.9)}${e(46,160,-100,.8)}
    ${e(86,98,-20)}${e(102,94,10,.9)}${e(78,112,-160,.9)}${e(112,118,150)}${e(96,128,190,.8)}
    ${e(130,84,-10,.7)}${e(134,72,30,.7)}
    <path d="M30 156 C20 144 26 130 38 132 C48 134 46 148 38 148" stroke="#f9a03f" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M40 132 C56 124 66 136 78 132 C96 126 90 104 100 98 C114 90 128 98 136 88" stroke="#f9a03f" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="M44 134 C58 128 66 138 78 134" stroke="#ffd180" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${[[70,132],[86,124],[94,110],[108,96],[122,94]].map(([i,t])=>`<path d="M${i-5} ${t-4} L${i+5} ${t+4}" stroke="#d97f1f" stroke-width="2.5" stroke-linecap="round"/>`).join("")}
    <path d="M128 80 C134 66 150 62 160 70 L186 76 L186 84 L162 88 C150 94 134 92 128 80 Z" fill="#f9a03f"/>
    <path d="M140 70 C150 66 160 68 166 74" stroke="#ffd180" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${a(148,76,6)}${c(150,86)}</g>`},"garden-eel":()=>{const e=(i,t,l,r)=>`
      <path d="${i}" stroke="#9e9e9e" stroke-width="17" fill="none" stroke-linecap="round"/>
      <path d="${i}" stroke="#fdfdfd" stroke-width="12" fill="none" stroke-linecap="round"/>
      <g transform="translate(${t} ${l}) rotate(${r})">
        <ellipse cx="6" cy="0" rx="13" ry="9" fill="#fdfdfd" stroke="#9e9e9e" stroke-width="2.5"/>
        ${a(8,-2,4.5)}<path d="M12 5 Q16 7 19 3" stroke="#222" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      </g>`;return`
    ${A1(160)}
    <ellipse cx="50" cy="164" rx="12" ry="4" fill="#a8916a"/><ellipse cx="102" cy="168" rx="12" ry="4" fill="#a8916a"/><ellipse cx="152" cy="164" rx="12" ry="4" fill="#a8916a"/>
    ${e("M50 164 C50 130 38 110 46 80 C50 66 56 60 62 56",62,56,-40)}
    ${e("M102 168 C102 136 112 112 104 88 C100 74 104 58 114 46",114,46,-50)}
    ${e("M152 164 C152 140 144 118 152 100 C158 88 164 84 170 82",170,82,-20)}
    ${b([[48,140,2.2],[42,112,2.2],[46,94,2],[104,150,2.2],[108,120,2.2],[104,100,2],[104,78,2],[150,146,2.2],[146,124,2.2],[152,104,2]],"#333")}
    ${b([[52,126,1.8],[102,134,1.8],[154,132,1.8],[108,64,1.6]],"#333")}`},"great-white-shark":e=>{const i="M30 112 C56 72 136 62 180 98 C186 104 186 112 180 118 C136 152 56 150 30 112 Z";return`
    <path d="M40 112 L12 70 Q26 104 16 146 Z" fill="#4d5a64"/>
    <path d="M86 80 L100 32 L126 76 Z" fill="#4d5a64"/>
    ${F(e,i,`<path d="${i}" fill="#f7f9fa"/>
      <path d="M20 60 L190 60 L190 108 L170 112 L162 106 L148 116 L134 110 L118 124 L100 116 L84 128 L66 120 L48 126 L20 120 Z" fill="#5f6d78"/>
      <path d="M134 94 v18 M141 92 v20 M148 92 v18" stroke="#3e4a53" stroke-width="2.5" stroke-linecap="round"/>`)}
    <path d="M108 124 L84 158 L124 128 Z" fill="#4d5a64"/>
    <path d="M150 116 C160 110 176 108 184 112 C180 128 164 134 150 126 Z" fill="#7a1f2b"/>
    <path d="M150 116 C160 110 176 108 184 112" stroke="#e57373" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M154 115 l3 6 l3 -7 l3 7 l3 -7 l3 7 l3 -7 l3 6 l3 -6" stroke="#fff" stroke-width="2" fill="#fff" stroke-linejoin="round"/>
    <path d="M154 126 l3 -5 l3 5 l3 -5 l3 5 l3 -5 l3 5" stroke="#fff" stroke-width="2" fill="#fff" stroke-linejoin="round"/>
    ${a(160,96,6)}`},"tiger-shark":e=>{const i="M32 110 C58 78 130 70 172 96 C184 104 184 116 174 120 C132 140 60 140 32 110 Z";return`
    <path d="M42 110 L12 66 Q28 104 22 112 L14 140 Z" fill="#6f7b6a"/>
    <path d="M90 84 L106 44 L128 80 Z" fill="#6f7b6a"/>
    <path d="M58 92 L62 82 L70 92 Z" fill="#6f7b6a"/>
    ${F(e,i,`<path d="${i}" fill="#f3f1e8"/>
      <path d="M20 60 L190 60 L190 112 C150 120 90 126 20 120 Z" fill="#8a967f"/>
      ${[48,62,76,90,104,118,132].map((t,l)=>`<path d="M${t} 84 q${l%2?4:-4} 10 0 ${18+l%3*4}" stroke="#454f40" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")}
      <path d="M146 96 v14 M152 94 v16" stroke="#454f40" stroke-width="2.5" stroke-linecap="round"/>`)}
    <path d="M110 122 L94 154 L130 126 Z" fill="#6f7b6a"/>
    ${a(162,98,6)}
    <path d="M156 116 Q168 122 180 114" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${c(158,108)}`},"basking-shark":()=>`
    <path d="M38 100 L12 62 Q24 100 18 104 L10 138 Z" fill="#6a625c"/>
    <path d="M78 74 L94 30 L116 70 Z" fill="#6a625c"/>
    <path d="M30 100 C50 70 110 58 150 66 C170 70 184 80 186 90 L182 96 C168 120 160 136 140 140 C100 146 50 132 30 100 Z" fill="#857c75"/>
    <path d="M60 124 C90 140 126 144 146 138 C120 150 80 144 60 124 Z" fill="#a69e97"/>
    <ellipse cx="160" cy="112" rx="24" ry="28" fill="#4a1f24"/>
    <ellipse cx="160" cy="112" rx="18" ry="22" fill="#2b1013"/>
    ${[-14,-7,0,7,14].map(e=>`<path d="M${160+e} ${92+Math.abs(e)*.6} L${160+e} ${132-Math.abs(e)*.6}" stroke="#c9a7a0" stroke-width="2"/>`).join("")}
    <ellipse cx="160" cy="112" rx="24" ry="28" fill="none" stroke="#d48f8f" stroke-width="4"/>
    ${[112,122,132].map(e=>`<path d="M${e} ${76+(e-112)*.3} C${e-8} 96 ${e-8} 118 ${e} ${136-(e-112)*.2}" stroke="#5c5550" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join("")}
    <path d="M100 130 L86 160 L118 134 Z" fill="#6a625c"/>
    ${a(158,76,6)}`,"nurse-shark":()=>`
    ${A1(160)}
    <path d="M38 118 C28 100 18 96 14 98 C20 110 24 126 30 138 Z" fill="#a37b46"/>
    <path d="M84 102 C86 88 96 82 104 82 C104 92 104 98 108 104 Z M58 108 C60 96 68 92 76 92 C76 100 76 104 80 108 Z" fill="#a37b46"/>
    <path d="M28 132 C40 112 100 100 140 102 C166 104 186 116 184 132 C182 148 160 152 140 152 C100 152 44 150 28 132 Z" fill="#c29a5b"/>
    <path d="M56 146 C90 152 150 154 180 140 C174 152 160 154 140 154 C100 154 70 152 56 146 Z" fill="#dcbf8e"/>
    <path d="M118 144 C110 156 94 164 82 166 C100 170 120 164 132 150 Z" fill="#a37b46"/>
    <path d="M176 138 C178 146 176 152 172 156 M168 140 C170 148 168 154 164 158" stroke="#5d3f1a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M150 136 Q160 142 170 138" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${a(158,118,6)}${c(150,130)}`,skate:()=>`
    <path d="M96 150 C94 166 92 176 98 186 L102 186 C108 176 106 166 104 150 Z" fill="#e6c9bd"/>
    <path d="M94 170 L88 176 L96 178 Z M106 170 L112 176 L104 178 Z" fill="#e6c9bd"/>
    <path d="M100 14 C112 36 120 50 140 62 C160 74 180 84 186 96 C176 112 148 126 124 136 C116 140 110 146 100 152 C90 146 84 140 76 136 C52 126 24 112 14 96 C20 84 40 74 60 62 C80 50 88 36 100 14 Z" fill="#f8ece6"/>
    <path d="M100 14 C112 36 120 50 140 62 C160 74 180 84 186 96 C176 112 148 126 124 136 C116 140 110 146 100 152 C90 146 84 140 76 136 C52 126 24 112 14 96 C20 84 40 74 60 62 C80 50 88 36 100 14 Z" fill="none" stroke="#e6b8ae" stroke-width="4" stroke-linejoin="round"/>
    ${N1('<path d="M80 140 C70 150 70 160 80 164 C88 160 92 150 90 144 Z" fill="#f3ddd5"/>')}
    ${N1('<path d="M64 98 q-4 4 0 8 M62 108 q-4 4 0 8 M62 118 q-4 4 0 8 M64 128 q-4 4 0 8" stroke="#d9a49a" stroke-width="3" fill="none" stroke-linecap="round"/>')}
    ${a(86,82,7)}${a(114,82,7)}
    ${k(100,102,12)}${c(76,96)}${c(124,96)}`,"eagle-ray":()=>`
    <path d="M100 140 C100 160 104 176 124 184" stroke="#26334a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M100 58 C122 66 150 64 184 90 C164 98 140 106 124 120 C114 128 108 138 100 144 C92 138 86 128 76 120 C60 106 36 98 16 90 C50 64 78 66 100 58 Z" fill="#2f3e5a"/>
    <path d="M86 62 C84 44 88 24 100 18 C112 24 116 44 114 62 C110 68 90 68 86 62 Z" fill="#3a4b6b"/>
    ${b([[40,88,3.5],[52,82,4],[62,92,4],[74,84,3.5],[70,104,4],[84,96,3.5],[86,116,3.5],[56,98,3],[96,128,3],[100,104,3.5],[100,86,3]],"#fff")}
    ${b([[160,88,3.5],[148,82,4],[138,92,4],[126,84,3.5],[130,104,4],[116,96,3.5],[114,116,3.5],[144,98,3],[104,128,3]],"#fff")}
    <path d="M86 70 C72 76 60 76 46 80" stroke="#4a5d80" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M114 70 C128 76 140 76 154 80" stroke="#4a5d80" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${a(88,56,6)}${a(112,56,6)}${k(100,38,5)}`,"leatherback-turtle":e=>{const i="M30 100 C46 72 96 62 132 72 C150 78 158 90 158 100 C158 110 150 122 132 128 C96 138 46 128 30 100 Z";return`
    <path d="M128 82 C140 60 154 34 176 18 C176 40 160 70 140 90 Z" fill="#3b4a55"/>
    <path d="M128 118 C140 140 154 166 176 182 C176 160 160 130 140 110 Z" fill="#3b4a55"/>
    <path d="M48 84 C38 74 26 72 18 76 C24 84 34 90 46 92 Z M48 116 C38 126 26 128 18 124 C24 116 34 110 46 108 Z" fill="#3b4a55"/>
    ${b([[160,50,2],[150,70,2],[164,156,2],[150,134,2]],"#cfd8dc")}
    <ellipse cx="168" cy="100" rx="22" ry="18" fill="#3b4a55"/>
    <ellipse cx="172" cy="94" rx="5" ry="4" fill="#f48fb1"/>
    ${F(e,i,`<path d="${i}" fill="#27323a"/>
      ${[78,88,100,112,122].map(t=>`<path d="M24 ${100+(t-100)*1.4} C70 ${t} 120 ${100+(t-100)*.9} 160 100" stroke="#55646f" stroke-width="4" fill="none"/>`).join("")}
      ${b([[60,86,2],[80,96,2],[104,84,2],[120,108,2],[70,112,2],[96,118,2],[136,94,2],[50,100,1.6],[112,74,1.6]],"#e0e6ea")}`)}
    ${a(176,104,5)}
    <path d="M178 114 Q184 116 188 112" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>`}},W=(e,i,t,l="c")=>`<defs><clipPath id="${l}${e}"><path d="${i}"/></clipPath></defs><g clip-path="url(#${l}${e})">${t}</g>`,G=(e,i)=>e.map(([t,l,r])=>`<circle cx="${t}" cy="${l}" r="${r}" fill="${i}"/>`).join(""),q1=(e,i="#e8d3a2")=>`<path d="M14 ${e} Q50 ${e-8} 100 ${e} T186 ${e} L186 186 L14 186 Z" fill="${i}"/>`,_e=(e,i,t=8)=>`<ellipse cx="${e}" cy="${i}" rx="${t}" ry="${t*.8}" fill="#d9e86a"/>
  <ellipse cx="${e}" cy="${i}" rx="${t*.28}" ry="${t*.75}" fill="#222"/>
  <circle cx="${e+t*.35}" cy="${i-t*.35}" r="${t*.22}" fill="#fff"/>`,je={herring:e=>{const i="M30 104 C56 68 140 66 184 98 C188 102 188 106 184 110 C140 140 56 140 30 104 Z";return`
    <path d="M40 104 L16 70 Q22 70 28 76 L34 100 Z M40 104 L16 138 Q22 138 28 132 L34 108 Z" fill="#2f5f8a"/>
    <path d="M34 98 L34 110 L44 104 Z" fill="#2f5f8a"/>
    <path d="M88 76 C92 66 100 60 106 60 C112 64 116 70 118 76 Z" fill="#2f5f8a"/>
    <path d="M100 130 L106 146 L120 132 Z" fill="#a9bccb"/>
    ${W(e,i,`<path d="${i}" fill="#eef4f8"/>
      <path d="M20 60 L190 60 L190 98 C140 94 90 98 20 104 Z" fill="#3a78b0"/>
      <path d="M20 96 C80 92 140 94 190 100 L190 106 C140 100 80 100 20 104 Z" fill="#8fd3e8" opacity=".8"/>
      <path d="M44 120 C90 128 140 124 184 108" stroke="#d3dee6" stroke-width="3" fill="none"/>
      <path d="M150 80 C142 96 142 114 152 128" stroke="#7d9ab0" stroke-width="3.5" fill="none"/>`)}
    <path d="M128 112 L106 126 L134 120 Z" fill="#a9bccb"/>
    <ellipse cx="80" cy="88" rx="22" ry="4" fill="#fff" opacity=".35" transform="rotate(-8 80 88)"/>
    ${a(164,96,7)}${k(174,112,5)}${c(158,114)}
    ${G([[178,64,5],[168,48,3.5],[184,38,2.5]],"#b3e5fc")}`},"john-dory":e=>{const i="M36 104 C36 50 86 30 128 40 C166 50 182 80 180 104 C182 128 166 158 128 168 C86 178 36 158 36 104 Z";return`
    <path d="M42 104 L16 84 Q22 104 16 124 Z" fill="#8a8a3c"/>
    ${[60,76,92,108,124].map((t,l)=>{const r=50-(l<3?(3-l)*-3:0)+Math.abs(t-110)*.18,s=14+Math.abs(t-92)*.25;return`<path d="M${t-6} ${r+6} L${t+2} ${s} L${t+8} ${r+6} Z" fill="#9e9a44"/>
      <path d="M${t+2} ${s} C${t-12} ${s+4} ${t-26} ${s+14} ${t-34} ${s+30}" stroke="#c8c06a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}).join("")}
    <path d="M60 158 L58 184 L76 164 Z M86 166 L88 186 L102 168 Z M112 166 L118 184 L126 162 Z" fill="#9e9a44"/>
    ${W(e,i,`<path d="${i}" fill="#cbb95c"/>
      <path d="M30 30 L190 30 L190 64 C140 60 80 66 30 80 Z" fill="#9c9346" opacity=".7"/>
      <path d="M30 150 C80 140 140 140 190 146 L190 180 L30 180 Z" fill="#e3d590" opacity=".8"/>
      <path d="M66 70 C84 90 86 124 68 144" stroke="#b09f45" stroke-width="3" fill="none" opacity=".7"/>`)}
    <circle cx="104" cy="108" r="21" fill="#f2d44a"/>
    <circle cx="104" cy="108" r="15" fill="#2d2a1c"/>
    <path d="M150 64 C140 90 140 124 150 150" stroke="#a8963f" stroke-width="3.5" fill="none"/>
    <path d="M168 98 C178 96 188 100 188 108 C186 116 178 118 170 116 Z" fill="#e3d590"/>
    <path d="M170 108 Q180 112 188 106" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M146 118 L126 136 L152 128 Z" fill="#9e9a44"/>
    ${a(158,82,8)}${c(162,124)}`},gurnard:e=>{const i="M28 108 C50 92 100 76 146 72 C176 70 188 90 184 108 C180 122 166 128 148 126 C100 126 50 124 28 108 Z";return`
    ${q1(172)}
    <path d="M36 108 L14 88 Q22 108 14 128 Z" fill="#c63a2e"/>
    <path d="M104 80 L108 58 L116 76 L122 56 L130 74 Z" fill="#c63a2e"/>
    <path d="M56 94 L60 82 L68 92 L74 82 L80 90 L86 82 L90 88" fill="#c63a2e" stroke="#c63a2e" stroke-width="4" stroke-linejoin="round"/>
    ${W(e,i,`<path d="${i}" fill="#e2493a"/>
      <path d="M20 116 C80 116 140 120 190 112 L190 140 L20 140 Z" fill="#f6b39a"/>
      ${G([[50,104,2.5],[70,98,2.5],[150,86,3],[164,82,2.5],[40,108,2]],"#a72519")}
      <path d="M150 74 C160 88 166 102 168 120" stroke="#b02c20" stroke-width="3" fill="none"/>`)}
    <path d="M138 104 C120 72 82 54 54 58 C66 78 66 104 58 132 C82 144 120 132 138 112 Z" fill="#2c84c8"/>
    <path d="M136 104 C120 78 88 64 64 66 C74 84 74 106 68 126 C90 134 118 124 136 110 Z" fill="#8c3d36"/>
    <path d="M136 106 L70 72 M136 107 L72 96 M136 108 L72 116 M136 110 L76 128" stroke="#5e2420" stroke-width="2.5"/>
    ${G([[92,78,3],[86,102,3],[96,122,2.5],[110,90,2.5],[112,112,2.5]],"#7ad1ff")}
    ${[[136,122,126,160],[148,124,146,162],[160,122,166,160]].map(([t,l,r,s])=>`<path d="M${t} ${l} Q${(t+r)/2+6} ${(l+s)/2} ${r} ${s}" stroke="#e2493a" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M${r-4} ${s+2} L${r+4} ${s+2}" stroke="#a72519" stroke-width="4" stroke-linecap="round"/>`).join("")}
    <path d="M174 110 Q182 112 186 106" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${a(164,90,7)}${c(170,102)}`},wrasse:e=>{const i="M34 106 C50 76 130 66 172 88 C186 96 188 112 176 120 C130 146 50 138 34 106 Z";return`
    <path d="M42 106 L16 82 Q20 106 16 130 Z" fill="#2f6fe0"/>
    <path d="M60 84 C80 66 130 60 158 74 L150 84 C120 76 90 80 64 90 Z" fill="#ff8a1e"/>
    <path d="M62 84 C82 68 128 62 156 74" stroke="#2f6fe0" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M60 128 C80 146 120 148 140 136 Z" fill="#ff8a1e"/>
    <path d="M62 130 C82 146 118 148 138 136" stroke="#2f6fe0" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${W(e,i,`<path d="${i}" fill="#ff7a12"/>
      <path d="M20 118 C80 128 140 126 190 108 L190 150 L20 150 Z" fill="#ffb347"/>
      <path d="M136 72 C148 80 162 84 190 82 M132 96 C150 104 170 106 190 102 M140 120 C156 122 172 118 190 116 M140 74 C132 90 132 110 142 124" stroke="#2f6fe0" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M40 104 C70 96 100 96 118 100" stroke="#2f6fe0" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`)}
    <path d="M124 110 L104 124 L130 118 Z" fill="#2f6fe0"/>
    <path d="M176 110 Q182 116 186 108" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${a(162,94,7)}${c(162,112)}`},lumpsucker:()=>`
    <path d="M14 160 C40 140 160 138 186 162 L186 184 L14 184 Z" fill="#7a7f86"/>
    <path d="M40 156 C60 148 80 150 96 156 M120 152 C140 146 160 150 172 158" stroke="#959aa1" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M40 112 L20 92 Q24 112 20 132 Z" fill="#4f7390"/>
    <path d="M70 58 C80 40 110 38 120 54 Z" fill="#4f7390"/>
    <path d="M40 106 C40 62 80 40 116 42 C160 44 180 80 176 112 C172 140 150 154 112 154 C70 154 40 142 40 106 Z" fill="#5f87a6"/>
    <path d="M60 128 C80 148 140 152 168 128 C164 146 140 156 110 156 C80 156 62 146 60 128 Z" fill="#f08a3c"/>
    <path d="M70 132 C90 144 130 146 156 132" stroke="#f6b07a" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${G([[62,84,6],[80,66,6],[102,58,6],[124,58,6],[70,106,5],[92,86,5],[112,78,5],[146,66,5],[86,112,4],[52,102,5],[104,104,4],[130,94,4]],"#7ea3c0")}
    ${G([[62,84,2.5],[80,66,2.5],[102,58,2.5],[124,58,2.5],[70,106,2],[92,86,2],[112,78,2],[146,66,2]],"#a9c6dc")}
    <path d="M120 120 C128 106 148 104 152 118 C148 130 130 132 120 120 Z" fill="#4f7390"/>
    <path d="M154 114 Q164 122 172 112" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${a(152,88,9)}${c(166,104)}`,pipefish:()=>`
    <path d="M30 186 C24 150 40 120 30 86 C24 64 34 40 30 20" stroke="#4caf50" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M170 186 C178 160 164 140 172 112" stroke="#66bb6a" stroke-width="8" fill="none" stroke-linecap="round"/>
    <g transform="translate(28 160) rotate(-38)">
      <path d="M0 0 L-12 -10 Q-8 0 -12 10 Z" fill="#c78b46"/>
      <path d="M0 -6 C40 -9 120 -10 160 -10 L166 -6 L166 6 L160 10 C120 10 40 9 0 6 Z" fill="#a8703a"/>
      ${Array.from({length:16},(t,l)=>{const r=16+l*13.125*.78;return`<path d="M${r.toFixed(1)} -9 L${r.toFixed(1)} 9" stroke="#6b4423" stroke-width="2.5"/>`}).join("")}
      <path d="M2 4 C40 6 120 7 162 6" stroke="#d9a466" stroke-width="3" fill="none"/>
      <path d="M86 -9 L92 -20 L106 -20 L110 -10 Z" fill="#d9a466" opacity=".9"/>
      <path d="M160 -10 C168 -16 182 -14 186 -8 C190 -4 190 4 186 8 C182 14 168 14 160 10 Z" fill="#a8703a"/>
      <path d="M184 -3 L212 -3 L214 0 L212 3 L184 3 Z" fill="#a8703a"/>
      <circle cx="214" cy="0" r="3.5" fill="#6b4423"/>
      ${a(176,-2,6)}
      ${c(172,8)}
    </g>`,blenny:()=>`
    <path d="M14 70 C20 40 60 24 100 26 C150 28 182 52 186 90 L186 186 L14 186 Z" fill="#8c7f6e"/>
    <path d="M30 60 C50 48 70 46 90 50 M130 40 C150 44 166 56 172 72 M24 150 C40 140 60 142 70 152 M140 160 C160 152 176 158 184 168" stroke="#a69a88" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="44" cy="92" rx="10" ry="8" fill="#e57373"/><ellipse cx="168" cy="132" rx="9" ry="7" fill="#ffb74d"/>
    <ellipse cx="160" cy="58" rx="8" ry="6" fill="#ba68c8"/>
    <ellipse cx="102" cy="116" rx="60" ry="52" fill="#3e352d"/>
    <ellipse cx="102" cy="122" rx="50" ry="42" fill="#2a231e"/>
    <path d="M58 168 C56 118 72 82 104 80 C136 82 150 118 148 168 Z" fill="#c9a64a"/>
    <path d="M66 168 C66 140 78 132 104 132 C130 132 140 140 140 168 Z" fill="#e8d38a"/>
    ${G([[74,120,4],[134,118,4],[70,146,3.5],[138,146,3.5],[104,90,3]],"#8a6d2a")}
    <path d="M72 92 C66 80 70 66 78 64 C76 72 82 74 80 82 C86 76 90 82 86 92 Z" fill="#d84d2e"/>
    <path d="M136 92 C142 80 138 66 130 64 C132 72 126 74 128 82 C122 76 118 82 122 92 Z" fill="#d84d2e"/>
    <circle cx="86" cy="106" r="13" fill="#fff"/><circle cx="122" cy="106" r="13" fill="#fff"/>
    ${a(88,108,8)}${a(120,108,8)}
    <path d="M90 132 Q104 144 118 132" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${c(74,128)}${c(134,128)}`,catshark:e=>{const i="M20 112 C40 100 90 88 140 90 C166 92 184 100 186 112 C184 124 166 130 140 130 C90 132 40 124 20 112 Z";return`
    ${q1(174)}<g transform="translate(0 -46) scale(1 1.4)">
    <path d="M40 110 L14 74 C18 92 20 104 22 112 L26 132 Z" fill="#b89766"/>
    <path d="M60 100 L66 84 L78 98 Z" fill="#b89766"/>
    <path d="M92 94 L102 74 L116 92 Z" fill="#b89766"/>
    <path d="M70 124 L64 138 L82 128 Z M100 126 L98 140 L112 130 Z" fill="#b89766"/>
    <path d="M134 126 C130 140 118 150 108 152 C118 140 120 132 122 126 Z" fill="#b89766"/>
    ${W(e,i,`<path d="${i}" fill="#d9bb86"/>
      <path d="M10 118 C70 124 130 126 190 114 L190 140 L10 140 Z" fill="#f2e3c2"/>
      ${G([[40,108,2.5],[52,104,3],[64,110,2.5],[76,102,3],[88,108,3],[98,98,2.5],[110,106,3],[122,98,3],[132,106,2.5],[144,98,3],[156,104,2.5],[166,98,2.5],[84,116,2.5],[118,116,2.5],[60,118,2],[140,116,2.5],[30,112,2]],"#4e3a24")}
      <path d="M150 104 L150 120 M156 104 L156 120 M162 104 L162 120" stroke="#b89766" stroke-width="2"/>`)}
    <path d="M170 120 Q178 124 184 116" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </g>${_e(170,100,7)}`},"moorish-idol":e=>{const i="M56 104 C56 66 86 46 116 50 C140 54 156 80 168 98 C158 118 142 150 116 156 C86 162 56 142 56 104 Z";return`
    <path d="M62 104 L36 86 L36 122 Z" fill="#222"/>
    <path d="M44 90 L44 118" stroke="#fff" stroke-width="3"/>
    <path d="M80 58 C88 40 100 28 110 22 C112 36 116 46 124 54 Z" fill="#fff"/>
    <path d="M110 22 C90 22 66 30 50 48 C38 62 28 80 20 96" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M78 150 C86 172 110 176 122 152 Z" fill="#f6d33a"/>
    <path d="M86 154 C94 166 108 168 116 154" stroke="#222" stroke-width="4" fill="none"/>
    ${W(e,i,`<path d="${i}" fill="#fff"/>
      <rect x="40" y="30" width="26" height="140" fill="#f6d33a"/>
      <path d="M66 30 L94 30 L98 170 L66 170 Z" fill="#222"/>
      <path d="M120 30 L132 30 L132 170 L116 170 Z" fill="#f6d33a"/>
      <path d="M132 30 L150 30 L152 170 L132 170 Z" fill="#222"/>
      <path d="M152 30 L190 30 L190 170 L152 170 Z" fill="#f6d33a"/>`)}
    <path d="M160 92 C170 90 180 92 186 96 C180 100 170 102 160 100 Z" fill="#f0a030"/>
    ${a(142,86,6)}${k(176,100,3)}${c(146,104)}`},mandarinfish:e=>{const i="M40 112 C40 76 86 62 126 66 C162 70 182 92 180 112 C178 132 158 146 126 146 C86 148 40 140 40 112 Z";return`
    <path d="M46 112 C30 92 16 90 14 112 C16 134 30 132 46 112 Z" fill="#2b5fd9"/>
    <path d="M22 102 Q30 112 22 122" stroke="#ff7a1a" stroke-width="3" fill="none"/>
    <path d="M64 76 C58 52 70 34 86 32 C96 46 98 62 92 70 Z" fill="#ff7a1a"/>
    <path d="M70 70 C68 54 74 44 84 40" stroke="#2b5fd9" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M96 68 C104 50 130 44 150 56 L140 72 Z" fill="#2b5fd9"/>
    <path d="M104 64 C114 54 130 52 144 58" stroke="#ff7a1a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M70 140 C80 166 120 170 140 142 Z" fill="#2b5fd9"/>
    <path d="M80 146 C90 160 116 162 130 146" stroke="#ff7a1a" stroke-width="3.5" fill="none"/>
    ${W(e,i,`<path d="${i}" fill="#2b5fd9"/>
      <path d="M44 92 C60 80 72 100 88 90 C104 80 108 100 124 92 C140 84 150 96 166 88" stroke="#ff7a1a" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M44 116 C58 104 70 126 86 114 C100 104 110 124 126 114 C140 106 152 120 170 110" stroke="#ff7a1a" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M50 136 C64 126 76 144 92 134 C106 126 118 142 134 132 C146 126 156 136 170 130" stroke="#ff7a1a" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M44 92 C60 80 72 100 88 90 C104 80 108 100 124 92 C140 84 150 96 166 88 M44 116 C58 104 70 126 86 114 C100 104 110 124 126 114 C140 106 152 120 170 110 M50 136 C64 126 76 144 92 134 C106 126 118 142 134 132 C146 126 156 136 170 130" stroke="#3fd0c9" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${G([[66,104,4],[108,104,4],[150,100,3.5],[72,126,3.5],[114,126,3.5],[60,80,3]],"#4fe3a0")}`)}
    <path d="M130 120 C118 136 112 150 118 160 C128 150 138 136 142 122 Z" fill="#ff7a1a"/>
    <path d="M128 124 C122 136 120 146 122 154" stroke="#2b5fd9" stroke-width="3" fill="none"/>
    <circle cx="156" cy="98" r="11" fill="#ff7a1a"/>
    <path d="M172 116 Q178 122 184 114" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${a(156,98,7)}${c(166,120)}`},damselfish:()=>{const e=(i,t,l)=>`<g transform="translate(${i} ${t}) scale(${l})">
      <path d="M50 100 L24 76 L34 100 L24 124 Z" fill="#1e88e5"/>
      <path d="M70 76 C90 58 130 56 150 74 L140 82 C120 74 96 76 76 84 Z" fill="#1565c0"/>
      <path d="M80 124 C96 140 124 140 136 128 Z" fill="#1565c0"/>
      <path d="M44 100 C50 70 120 62 156 82 C172 92 174 110 158 120 C120 140 50 132 44 100 Z" fill="#1fa2ff"/>
      <path d="M60 90 C80 76 120 72 146 82" stroke="#7fdcff" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M100 96 C110 96 120 100 128 110" stroke="#7fdcff" stroke-width="3" fill="none" opacity=".7"/>
      <path d="M124 104 L108 116 L130 112 Z" fill="#1565c0"/>
      <path d="M154 112 Q162 118 168 110" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${a(148,94,7)}${c(144,112)}</g>`;return`
    <path d="M14 186 C20 170 40 164 60 172 C80 164 110 166 130 174 C150 166 176 170 186 186 Z" fill="#ff8a80"/>
    <path d="M40 180 L36 146 M36 156 L26 140 M36 160 L48 142 M150 180 L156 140 M156 152 L168 136 M154 162 L142 146" stroke="#ff8a80" stroke-width="8" fill="none" stroke-linecap="round"/>
    ${e(-14,-44,1.08)}
    ${e(108,82,.42)}
    ${G([[176,40,4],[166,28,3],[182,22,2]],"#b3e5fc")}`}},Y=(e,i,t,l="c")=>`<defs><clipPath id="${l}${e}"><path d="${i}"/></clipPath></defs><g clip-path="url(#${l}${e})">${t}</g>`,c1=(e,i)=>e.map(([t,l,r])=>`<circle cx="${t}" cy="${l}" r="${r}" fill="${i}"/>`).join(""),M1=(e,i,t,l=1)=>`<g transform="translate(${e} ${i}) rotate(${t}) scale(${l})">
    <path d="M0 -7 C10 -8 18 -6 22 -10 L34 -14 C40 -6 40 6 34 14 L22 10 C18 6 10 8 0 7 Z" fill="#33507a"/>
    <path d="M0 -6 C8 -6 16 -5 22 -6 C24 0 24 0 22 6 C16 5 8 6 0 6 Z" fill="#4a6c9a"/>
    <path d="M26 -8 L34 -11 M26 0 L38 0 M26 8 L34 11" stroke="#5f80ad" stroke-width="2" stroke-linecap="round"/>
  </g>`,Le={oarfish:()=>{const e="M18 170 C36 188 64 176 78 150 C94 122 118 130 134 108 C148 88 146 70 162 60";return`
    <path d="${e}" transform="translate(-5 -9)" stroke="#e53935" stroke-width="22" fill="none" stroke-linecap="round" stroke-dasharray="5 3"/>
    <path d="${e}" transform="translate(-3 -6)" stroke="#e53935" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="${e}" stroke="#cfd8e2" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="${e}" transform="translate(-1 -3)" stroke="#f4f7fa" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/>
    <path d="${e}" transform="translate(2 5)" stroke="#a9b5c2" stroke-width="3" fill="none" stroke-dasharray="2 9" stroke-linecap="round"/>
    <path d="M150 52 C146 36 142 26 136 16 M156 48 C156 34 156 24 154 14 M162 46 C166 34 170 26 176 18 M146 56 C138 46 132 40 124 34"
      stroke="#e53935" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${c1([[136,16,5],[154,14,5],[176,18,5],[124,34,5]],"#e53935")}
    <path d="M156 78 C150 98 142 112 132 124 M162 78 C162 100 160 114 152 128" stroke="#e53935" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="134" cy="126" rx="5" ry="3.5" fill="#e53935"/><ellipse cx="152" cy="130" rx="5" ry="3.5" fill="#e53935"/>
    <ellipse cx="166" cy="62" rx="20" ry="16" fill="#cfd8e2" transform="rotate(-25 166 62)"/>
    <ellipse cx="162" cy="56" rx="10" ry="5" fill="#f4f7fa" transform="rotate(-25 162 56)"/>
    ${a(170,58,6)}
    <path d="M174 72 Q180 74 184 68" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${c(160,70)}`},coelacanth:e=>{const i="M42 104 C50 70 120 56 166 80 C184 92 188 112 176 126 C134 154 54 144 42 104 Z";return`
    <path d="M48 104 C34 84 22 70 14 64 C18 84 20 96 22 104 C20 112 18 124 14 144 C22 138 34 124 48 104 Z" fill="#33507a"/>
    <path d="M34 104 C26 100 18 100 12 104 C18 108 26 108 34 104 Z" fill="#4a6c9a"/>
    <path d="M90 66 C92 46 106 34 118 32 C118 46 116 58 118 68 Z" fill="#33507a"/>
    ${M1(64,80,-120,.9)}
    ${M1(62,130,120,.9)}
    ${M1(104,136,110,.95)}
    ${Y(e,i,`<path d="${i}" fill="#3f6595"/>
      <path d="M30 120 C80 140 140 140 190 112 L190 160 L30 160 Z" fill="#33507a" opacity=".5"/>
      ${[[70,92,7,5],[88,112,6,4],[100,82,6,4],[118,104,7,5],[132,78,5,4],[76,122,5,3.5],[112,126,5,3.5],[56,106,4,3],[142,120,4,3]].map(([t,l,r,s])=>`<ellipse cx="${t}" cy="${l}" rx="${r}" ry="${s}" fill="#e8f0f8" transform="rotate(-20 ${t} ${l})"/>`).join("")}
      <path d="M150 76 C142 92 142 114 152 132" stroke="#2a4468" stroke-width="3.5" fill="none"/>`)}
    ${M1(136,112,135,.95)}
    ${a(164,96,7)}${k(174,112,6)}${c(160,114)}`},remora:e=>{const i="M24 122 C46 104 120 96 170 108 C182 112 184 120 182 126 C150 140 70 144 24 122 Z";return`
    <path d="M14 14 L186 14 L186 46 C150 66 90 72 14 66 Z" fill="#6f8494"/>
    <path d="M14 56 C80 62 140 58 186 40 L186 50 C150 68 90 74 14 68 Z" fill="#e9eef2"/>
    <path d="M60 64 C70 80 90 88 104 88 C96 78 92 70 92 66 Z" fill="#5c7080"/>
    <g transform="translate(0 -33.6) scale(1 1.3)">
    <path d="M30 122 L14 104 Q22 122 14 142 Z" fill="#6a7580"/>
    <path d="M56 112 C80 106 106 104 124 106 L120 112 C100 110 80 112 58 116 Z M56 132 C80 138 104 138 122 134 L118 128 C100 132 80 132 58 128 Z" fill="#6a7580"/>
    ${Y(e,i,`<path d="${i}" fill="#a9b3bc"/>
      <path d="M20 117 C70 120 130 120 186 116 L186 124 C130 128 70 128 20 125 Z" fill="#3d4650"/>
      <path d="M20 128 C70 132 130 132 186 126 L186 150 L20 150 Z" fill="#cfd6dc"/>`)}
    <ellipse cx="146" cy="92" rx="26" ry="9" fill="#48525c"/>
    <ellipse cx="146" cy="92" rx="22" ry="6" fill="#8e9aa5"/>
    ${[130,136,142,148,154,160].map(t=>`<path d="M${t} 87 L${t} 97" stroke="#48525c" stroke-width="2.2"/>`).join("")}
    <path d="M128 98 C140 104 156 104 168 100 L166 106 C152 108 140 108 128 104 Z" fill="#a9b3bc"/>
    <path d="M166 124 C174 126 182 124 186 120 L184 128 C176 132 168 130 164 128 Z" fill="#8e9aa5"/>
    </g>
    ${a(164,115,7)}
    <path d="M168 130 Q176 134 182 128" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${c(156,128)}`},"lemon-shark":e=>{const i="M30 110 C56 80 128 70 168 92 C186 102 188 116 176 124 C132 146 60 142 30 110 Z";return`
    <path d="M40 110 L12 70 Q28 104 22 112 L14 144 Z" fill="#a98a44"/>
    <path d="M110 84 L120 48 L140 82 Z" fill="#a98a44"/>
    <path d="M58 94 L64 62 L82 90 Z" fill="#a98a44"/>
    ${Y(e,i,`<path d="${i}" fill="#f6ecc8"/>
      <path d="M20 60 L190 60 L190 110 C150 118 90 124 20 118 Z" fill="#cfae5c"/>
      <path d="M20 80 C80 74 140 76 190 84" stroke="#dcc27e" stroke-width="6" fill="none"/>
      <path d="M140 98 v14 M146 96 v16 M152 96 v14" stroke="#8a6f34" stroke-width="2.5" stroke-linecap="round"/>`)}
    <path d="M112 124 L94 156 L132 128 Z" fill="#a98a44"/>
    <path d="M62 124 L58 138 L74 128 Z" fill="#a98a44"/>
    ${a(164,100,6)}
    <path d="M160 118 Q170 124 182 116" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${c(158,110)}`},"zebra-shark":e=>{const i="M60 108 C80 82 140 76 172 96 C186 106 186 120 174 126 C140 142 90 138 60 108 Z",t="M66 100 C46 98 28 96 12 94 C10 100 12 106 16 110 C34 114 50 116 68 118 Z",l=[[96,96,4],[112,90,4.5],[128,88,4],[144,92,3.5],[104,112,4],[122,106,4.5],[140,108,4],[156,102,3.5],[86,108,3.5],[114,124,3],[132,122,3.5],[160,116,3],[76,104,3],[50,102,3],[36,104,3],[24,102,2.5],[60,110,2.5],[44,110,2.5]];return`<g transform="translate(0 -41.6) scale(1 1.4)">
    <path d="M14 92 C12 84 16 78 22 78 C24 86 26 92 28 96 Z" fill="#c9b48b"/>
    <path d="M100 86 L112 58 L128 84 Z" fill="#c9b48b"/>
    <path d="M70 98 L78 82 L88 96 Z" fill="#c9b48b"/>
    ${Y(e,t,`<path d="${t}" fill="#efe2c4"/><path d="M10 106 C30 110 50 114 70 116 L70 124 L10 124 Z" fill="#d9c8a2"/>`,"t")}
    ${Y(e,i,`<path d="${i}" fill="#f4ead2"/>
      <path d="M50 124 C90 134 140 136 190 120 L190 150 L50 150 Z" fill="#fbf6ea"/>`)}
    ${c1(l,"#5a3a22")}
    <path d="M92 92 C116 80 140 80 164 90 M96 100 C118 92 140 92 162 98" stroke="#c9b48b" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M24 98 C40 98 56 100 70 102" stroke="#c9b48b" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M110 128 L100 150 L128 130 Z" fill="#c9b48b"/>
    <path d="M176 122 l2 8 M170 124 l1 8" stroke="#8a7350" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    ${a(164,104,7)}
    <path d="M158 124 Q166 128 174 122" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${c(154,118)}`},wobbegong:e=>{const i="M184 100 C184 72 166 58 140 62 C126 64 118 72 108 72 C96 66 86 50 72 56 C66 64 80 76 82 84 C64 88 46 92 32 96 L14 98 L14 104 L32 106 C46 110 64 114 82 118 C80 126 66 138 72 146 C86 152 96 136 108 130 C118 130 126 138 140 140 C166 144 184 128 184 100 Z";return`
    <path d="M14 90 C10 100 10 104 14 112 L30 104 L30 98 Z" fill="#7a5a32"/>
    ${Y(e,i,`<path d="${i}" fill="#a77d45"/>
      ${[[150,82,9],[160,112,8],[132,100,10],[112,86,7],[108,114,7],[88,100,7],[66,100,5],[48,101,4],[140,128,6],[140,72,5],[80,64,5],[82,138,5]].map(([t,l,r])=>`<circle cx="${t}" cy="${l}" r="${r+3}" fill="#5d4121"/><circle cx="${t}" cy="${l}" r="${r}" fill="#d8b47a"/><circle cx="${t}" cy="${l}" r="${r*.4}" fill="#7a5a32"/>`).join("")}
      ${c1([[122,112,2],[124,88,2],[96,92,2],[98,110,2],[150,98,2],[170,96,2],[56,96,1.6],[58,106,1.6],[76,92,1.6]],"#f3e2bd")}`)}
    ${Array.from({length:13},(t,l)=>{const r=(-70+l*11.666666666666666)*Math.PI/180,s=162+24*Math.cos(r),n=100+36*Math.sin(r),f=l%2?9:13,d=s+f*Math.cos(r),h=n+f*Math.sin(r);return`<path d="M${s.toFixed(1)} ${n.toFixed(1)} L${d.toFixed(1)} ${h.toFixed(1)}" stroke="#7a5a32" stroke-width="4" stroke-linecap="round"/>
        <circle cx="${(d+2*Math.cos(r+1)).toFixed(1)}" cy="${(h+2*Math.sin(r+1)).toFixed(1)}" r="3" fill="#7a5a32"/>`}).join("")}
    ${a(150,88,6)}${a(150,112,6)}
    <path d="M170 90 Q176 100 170 110" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>`},"mako-shark":e=>{const i="M36 104 C60 78 130 70 168 90 L188 100 L170 110 C130 132 60 130 36 104 Z";return`
    <defs><linearGradient id="m${e}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1e2a7a"/><stop offset=".6" stop-color="#3a52c4"/><stop offset="1" stop-color="#6f86e6"/>
    </linearGradient></defs>
    <path d="M46 104 C34 88 24 70 14 52 C30 60 38 72 42 82 Z M46 104 C34 120 24 138 14 156 C30 148 38 136 42 126 Z" fill="#26339a"/>
    <path d="M38 96 L50 104 L38 112 Z" fill="#26339a"/>
    <path d="M94 82 L110 40 L130 80 Z" fill="#26339a"/>
    <path d="M58 94 L62 86 L68 94 Z M58 114 L62 122 L68 114 Z" fill="#26339a"/>
    ${Y(e,i,`<path d="${i}" fill="#f4f6fb"/>
      <path d="M20 60 L196 60 L196 100 C160 106 120 110 20 112 Z" fill="url(#m${e})"/>
      <path d="M50 92 C90 82 140 82 180 94" stroke="#8fa3f2" stroke-width="3" fill="none" opacity=".7"/>
      <path d="M140 94 v14 M146 92 v16 M152 92 v14" stroke="#1e2a7a" stroke-width="2.5" stroke-linecap="round"/>`)}
    <path d="M44 104 L60 98 L60 110 Z" fill="#3a52c4"/>
    <path d="M110 118 L88 156 L130 122 Z" fill="#26339a"/>
    ${a(162,96,7)}
    <path d="M154 114 C164 118 174 116 182 108" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M160 114 l3 4 l3 -4 l3 4 l3 -4 l3 3" stroke="#fff" stroke-width="2" fill="none" stroke-linejoin="round"/>`},guitarfish:e=>{const i="M186 100 C176 92 160 84 144 72 C128 60 108 58 96 70 C90 78 86 88 80 92 L80 108 C86 112 90 122 96 130 C108 142 128 140 144 128 C160 116 176 108 186 100 Z";return`<g transform="translate(0 -30.0) scale(1 1.3)">
    <path d="M84 92 C64 94 44 96 30 98 L30 102 C44 104 64 106 84 108 Z" fill="#b08a5e"/>
    <path d="M36 100 C26 88 20 78 14 66 C24 72 30 80 34 88 Z M36 100 C28 108 22 118 16 126 C26 122 32 114 34 108 Z" fill="#9a7650"/>
    <path d="M30 98 L18 100 L30 102 Z" fill="#9a7650"/>
    <path d="M90 96 C82 98 80 100 82 104 L88 104 Z" fill="#b08a5e"/>
    <path d="M76 98 C72 84 66 76 58 74 C60 84 64 92 66 99 Z" fill="#9a7650"/>
    <path d="M50 99 C48 88 42 82 36 80 C38 88 40 94 42 99 Z" fill="#9a7650"/>
    <path d="M100 126 C96 138 88 144 80 146 C88 136 90 128 92 122 Z M100 74 C96 62 88 56 80 54 C88 64 90 72 92 78 Z" fill="#b08a5e"/>
    ${Y(e,i,`<path d="${i}" fill="#c9a57a"/>
      <path d="M186 100 C160 96 130 96 96 100 C130 104 160 104 186 100 Z" fill="#b08a5e"/>
      ${c1([[118,80,3],[132,76,3],[110,118,3],[126,124,3],[140,88,2.5],[140,112,2.5],[104,92,2.5],[104,108,2.5],[96,76,2.5],[96,124,2.5]],"#f2e1c4")}
      <path d="M184 100 L150 100" stroke="#e3caa4" stroke-width="5" stroke-linecap="round"/>`)}
    ${c1([[60,100,2.5],[70,99,2.5],[48,100,2]],"#f2e1c4")}
    </g>
    ${a(140,90,6.5)}${a(140,110,6.5)}
    ${c(126,82)}${c(126,118)}`},"pilot-whale":()=>`
    <path d="M46 112 C36 104 24 96 14 80 C26 84 34 88 40 92 C34 82 34 72 40 64 C48 80 52 96 56 108 Z" fill="#1c1e24"/>
    <path d="M44 114 C64 92 98 82 126 82 C136 64 160 58 176 66 C190 74 190 98 184 112 C178 128 160 136 140 138 C100 142 64 132 44 114 Z" fill="#2b2e36"/>
    <path d="M132 82 C140 70 160 66 172 72" stroke="#4a4e5a" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M92 86 C94 64 108 50 122 46 C118 60 118 72 122 84 Z" fill="#1c1e24"/>
    <path d="M84 130 C100 136 124 138 140 136 C124 144 100 142 84 130 Z" fill="#6e7380"/>
    <path d="M140 124 C152 124 160 126 166 128 C158 132 148 132 140 128 Z" fill="#6e7380"/>
    <path d="M128 128 C116 146 98 156 80 158 C98 162 122 154 138 134 Z" fill="#1c1e24"/>
    ${a(156,100,7)}
    <path d="M168 116 Q178 118 186 110" stroke="#d8dbe3" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${c(152,114)}`,"minke-whale":e=>{const i="M36 108 C56 92 96 84 132 86 C156 88 176 94 190 104 C176 116 154 124 130 126 C94 128 58 122 36 108 Z";return`<g transform="translate(0 -33.0) scale(1 1.3)">
    <path d="M44 108 L14 86 Q26 108 14 132 L44 114 Z" fill="#3a434e"/>
    ${Y(e,i,`<path d="${i}" fill="#f2f4f6"/>
      <path d="M20 70 L196 70 L196 104 C170 108 140 110 120 112 C90 114 60 114 20 112 Z" fill="#4c5662"/>
      <path d="M60 104 C80 96 100 96 110 100 C100 104 80 108 60 104 Z" fill="#7d8894"/>
      ${[118,124,130].map(t=>`<path d="M128 ${t} L184 ${t-8-(t-118)*.5}" stroke="#c7ced6" stroke-width="2" stroke-linecap="round"/>`).join("")}`)}
    <path d="M76 92 C80 84 86 78 92 76 C90 82 90 86 92 90 Z" fill="#3a434e"/>
    <path d="M152 98 L186 100" stroke="#3a434e" stroke-width="2" stroke-linecap="round" opacity=".6"/>
    ${Y(e,"M118 116 C108 132 94 144 76 150 C96 152 118 142 132 120 Z",`<path d="M118 116 C108 132 94 144 76 150 C96 152 118 142 132 120 Z" fill="#3a434e"/>
      <path d="M90 130 L130 140 L130 150 L90 140 Z" fill="#fff"/>`,"f")}
    </g>
    
    <path d="M152 114 Q170 116 186 104" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${a(150,102,6)}${c(142,116)}`}},w1=(e=166)=>`<path d="M24 ${e+4} L176 ${e-4}" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>`,F1=`<path d="M22 180 L178 180" stroke="#7cb342" stroke-width="8" stroke-linecap="round"/>
    <path d="M40 180 l-4 -10 M46 180 l2 -11 M150 180 l-3 -10 M157 180 l3 -11" stroke="#7cb342" stroke-width="4" stroke-linecap="round"/>`,V=e=>`<path d="M20 ${e} Q40 ${e-10} 60 ${e} T100 ${e} T140 ${e} T180 ${e}" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>`,xe='<path d="M18 180 Q100 170 182 180" stroke="#e0b97a" stroke-width="10" fill="none" stroke-linecap="round"/>',x=(e,i,t=6,l="#fff")=>`<circle cx="${e}" cy="${i}" r="${t+3}" fill="${l}"/>${a(e,i,t)}`,B1=e=>`<g transform="translate(200 0) scale(-1 1)">${e}</g>`,e1=(e,i,t=3,l=3)=>e.map(([r,s])=>`<ellipse cx="${r}" cy="${s}" rx="${t}" ry="${l}" fill="${i}"/>`).join(""),Ze=(e,i)=>e.map(([t,l])=>`<path d="M${t-4} ${l} q4 -4 8 0" stroke="${i}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join(""),Se={"snowy-owl":()=>`
    <ellipse cx="46" cy="120" rx="16" ry="42" fill="#fafafa" stroke="#e0e0e0" stroke-width="3" transform="rotate(12 46 120)"/>
    <ellipse cx="154" cy="120" rx="16" ry="42" fill="#fafafa" stroke="#e0e0e0" stroke-width="3" transform="rotate(-12 154 120)"/>
    <ellipse cx="100" cy="110" rx="60" ry="70" fill="#fff" stroke="#e0e0e0" stroke-width="3"/>
    ${Ze([[72,128],[94,136],[116,128],[134,142],[80,150],[104,156],[124,162],[62,144],[140,124],[88,170],[112,172],[40,110],[48,134],[160,110],[152,134],[84,48],[114,46],[100,40]],"#37474f")}
    <ellipse cx="100" cy="84" rx="46" ry="32" fill="#fff" stroke="#eceff1" stroke-width="3"/>
    <circle cx="80" cy="82" r="14" fill="#ffd600"/><circle cx="120" cy="82" r="14" fill="#ffd600"/>
    ${a(80,82,8)}${a(120,82,8)}
    <path d="M94 96 L106 96 L100 108 Z" fill="#37474f"/>
    ${c(68,104)}${c(132,104)}
    <ellipse cx="82" cy="178" rx="14" ry="8" fill="#fff" stroke="#e0e0e0" stroke-width="3"/>
    <ellipse cx="118" cy="178" rx="14" ry="8" fill="#fff" stroke="#e0e0e0" stroke-width="3"/>
    <path d="M74 184 v4 M82 185 v4 M90 184 v4 M110 184 v4 M118 185 v4 M126 184 v4" stroke="#37474f" stroke-width="3" stroke-linecap="round"/>`,"barn-owl":()=>`
    ${w1(172)}
    <ellipse cx="54" cy="128" rx="16" ry="38" fill="#d39a52" transform="rotate(12 54 128)"/>
    <ellipse cx="146" cy="128" rx="16" ry="38" fill="#d39a52" transform="rotate(-12 146 128)"/>
    ${e1([[50,112],[56,132],[48,146],[150,112],[144,132],[152,146]],"#90a4ae",2.5,2.5)}
    <ellipse cx="100" cy="128" rx="48" ry="46" fill="#e6b46a"/>
    <ellipse cx="100" cy="140" rx="32" ry="34" fill="#fffaf0"/>
    ${e1([[90,130],[108,136],[96,150],[114,154],[86,160],[104,166]],"#bf8a4a",1.8,1.8)}
    <ellipse cx="100" cy="76" rx="58" ry="50" fill="#e6b46a"/>
    ${e1([[64,46],[80,36],[120,36],[136,46],[100,30]],"#90a4ae",2.5,2.5)}
    <path d="M100 60 C88 36 46 38 48 76 C50 106 78 122 100 134 C122 122 150 106 152 76 C154 38 112 36 100 60 Z" fill="#fffdf7" stroke="#c98a3c" stroke-width="5"/>
    <path d="M100 62 L100 92" stroke="#f3dfc0" stroke-width="6" stroke-linecap="round"/>
    ${a(78,80,9)}${a(122,80,9)}
    <path d="M94 94 Q100 112 106 94 Z" fill="#f2b8a0"/>
    ${c(72,104)}${c(128,104)}
    <path d="M84 170 v8 M92 170 v8 M108 170 v8 M116 170 v8" stroke="#bdbdbd" stroke-width="5" stroke-linecap="round"/>`,"great-tit":()=>`
    ${w1(170)}
    <path d="M88 156 L82 190 L118 190 L112 156 Z" fill="#546e7a"/>
    <ellipse cx="56" cy="126" rx="18" ry="38" fill="#78909c" transform="rotate(14 56 126)"/>
    <ellipse cx="144" cy="126" rx="18" ry="38" fill="#78909c" transform="rotate(-14 144 126)"/>
    <path d="M48 112 L62 140 M152 112 L138 140" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="100" cy="124" rx="46" ry="46" fill="#ffd600"/>
    <path d="M62 104 C70 92 84 88 92 92 L80 104 Z M138 104 C130 92 116 88 108 92 L120 104 Z" fill="#9ccc65"/>
    <path d="M88 96 L112 96 L106 164 Q100 172 94 164 Z" fill="#212121"/>
    <circle cx="100" cy="68" r="40" fill="#212121"/>
    <ellipse cx="78" cy="82" rx="16" ry="13" fill="#fff"/>
    <ellipse cx="122" cy="82" rx="16" ry="13" fill="#fff"/>
    ${x(84,62,6)}${x(116,62,6)}
    <path d="M94 80 L106 80 L100 90 Z" fill="#90a4ae"/>
    <path d="M90 168 v8 M110 168 v8" stroke="#78909c" stroke-width="4" stroke-linecap="round"/>`,"long-tailed-tit":()=>`
    <path d="M60 136 L184 126" stroke="#8d6e63" stroke-width="9" stroke-linecap="round"/>
    <path d="M86 100 C60 124 36 152 16 178 L30 186 C52 160 76 136 100 114 Z" fill="#fff" stroke="#e0e0e0" stroke-width="2"/>
    <path d="M90 106 C66 128 44 154 24 178 L28 181 C50 158 72 134 96 112 Z" fill="#212121"/>
    <path d="M112 122 v10 M128 122 v10" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>
    <circle cx="118" cy="88" r="44" fill="#fafafa"/>
    <path d="M90 122 C76 110 74 90 84 76 C96 86 112 100 138 104 C140 120 116 132 90 122 Z" fill="#f8bbd0"/>
    <path d="M76 84 C80 60 100 46 122 44 C112 52 106 62 110 74 C98 82 86 84 76 84 Z" fill="#212121"/>
    <path d="M78 92 C90 84 110 86 124 96 C108 100 92 102 78 92 Z" fill="#424242"/>
    <path d="M84 100 C96 96 110 98 120 104" stroke="#f48fb1" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M110 74 C116 60 136 54 150 62" stroke="#212121" stroke-width="10" fill="none" stroke-linecap="round"/>
    ${x(140,80,6,"#ffcc80")}
    <path d="M160 82 L170 86 L160 90 Z" fill="#212121"/>
    ${c(144,98)}`,greenfinch:()=>`
    ${w1()}
    <path d="M88 150 v14 M108 150 v14" stroke="#c9a3a3" stroke-width="4" stroke-linecap="round"/>
    <path d="M52 116 L16 132 L24 106 Z" fill="#558b2f"/>
    <path d="M50 116 L20 128" stroke="#ffeb3b" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="98" cy="118" rx="52" ry="38" fill="#9ccc65"/>
    <ellipse cx="108" cy="132" rx="38" ry="20" fill="#c5e1a5"/>
    <path d="M46 114 C52 88 86 82 108 94 C104 120 84 136 58 138 C50 132 46 124 46 114 Z" fill="#689f38"/>
    <path d="M46 118 C50 126 54 134 60 138 L76 134 C64 128 54 120 46 118 Z" fill="#78909c"/>
    <path d="M54 108 C70 102 88 100 104 96" stroke="#ffeb3b" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="126" cy="76" r="34" fill="#8bc34a"/>
    <path d="M128 76 L146 74" stroke="#558b2f" stroke-width="6" stroke-linecap="round"/>
    ${a(134,70,6)}
    <path d="M150 62 L178 76 L150 90 Z" fill="#f8bbd0"/>
    <path d="M150 76 L176 76" stroke="#d48aa3" stroke-width="2"/>
    ${c(134,92)}`,nuthatch:()=>`
    <path d="M18 14 L18 190 L52 190 L52 14 Z" fill="#8d6e63"/>
    <path d="M28 30 q6 14 0 28 M40 80 q-6 16 0 30 M30 130 q6 14 0 30" stroke="#6d4c41" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M50 78 L64 82 M50 66 L60 76 M50 104 L66 104 M50 116 L62 108" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>
    <g transform="rotate(62 108 100)">
      <path d="M58 100 L22 92 L28 112 L58 112 Z" fill="#546e7a"/>
      <ellipse cx="102" cy="108" rx="54" ry="34" fill="#ffb74d"/>
      <path d="M48 106 C52 80 92 70 132 76 C152 80 166 92 168 104 C128 100 88 104 48 106 Z" fill="#607d9b"/>
      <path d="M64 92 C80 86 96 86 110 90" stroke="#90a4ae" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="142" cy="116" rx="24" ry="14" fill="#fff"/>
      <path d="M114 98 C132 92 152 94 170 102" stroke="#212121" stroke-width="8" fill="none" stroke-linecap="round"/>
      ${x(148,96,6)}
      <path d="M166 96 L194 104 L166 110 Z" fill="#37474f"/>
      ${c(144,116)}
    </g>`,"song-thrush":()=>`
    ${F1}
    <path d="M94 152 L90 178 M112 152 L116 178 M82 178 h14 M110 178 h14" stroke="#f48fb1" stroke-width="4" stroke-linecap="round"/>
    <path d="M62 136 L26 164 L40 172 L74 148 Z" fill="#8d6e63"/>
    <ellipse cx="100" cy="120" rx="48" ry="44" fill="#fff8e1" transform="rotate(-25 100 120)"/>
    <path d="M54 116 C54 86 80 70 106 74 C88 100 80 128 74 158 C60 148 54 132 54 116 Z" fill="#a1887f"/>
    <path d="M60 118 C64 100 74 92 86 90 C80 110 76 128 74 146 C64 140 60 130 60 118 Z" fill="#8d6e63"/>
    ${e1([[68,110],[72,124],[76,102]],"#fff3c4",2.5,2.5)}
    ${[[112,98],[128,100],[100,112],[118,114],[136,114],[106,128],[124,130],[140,128],[96,142],[114,144],[130,144],[104,158],[120,158]].map(([e,i])=>`<path d="M${e-4} ${i-3} L${e+4} ${i-3} L${e} ${i+5} Z" fill="#5d4037"/>`).join("")}
    <circle cx="126" cy="66" r="30" fill="#a1887f"/>
    <path d="M110 80 C120 92 140 92 152 78 C146 70 120 70 110 80 Z" fill="#fff3e0"/>
    ${a(134,60,6)}
    <path d="M152 58 L176 66 L152 74 Z" fill="#6d4c41"/>
    ${c(132,82)}
    <path d="M150 180 C148 168 158 160 168 164 C178 168 176 180 166 180 Z" fill="#ffcc80"/>
    <path d="M166 172 m-4 0 a4 4 0 1 1 6 4" stroke="#a1887f" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M140 182 L178 182" stroke="#c8e6c9" stroke-width="2"/>`,yellowhammer:()=>`
    ${w1()}
    <path d="M88 150 v14 M108 150 v14" stroke="#d7a98c" stroke-width="4" stroke-linecap="round"/>
    <path d="M52 116 L16 132 L24 106 Z" fill="#6d4c41"/>
    <path d="M50 122 L22 128" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="98" cy="118" rx="52" ry="38" fill="#ffeb3b"/>
    <path d="M90 140 l10 -4 M110 142 l10 -5 M96 128 l10 -3" stroke="#c0763e" stroke-width="3" stroke-linecap="round"/>
    <path d="M46 114 C52 88 86 82 108 94 C104 120 84 136 58 138 C50 132 46 124 46 114 Z" fill="#b5673a"/>
    <path d="M56 104 l16 -4 M54 118 l20 -6 M62 130 l20 -8 M80 96 l14 -2" stroke="#4e342e" stroke-width="4" stroke-linecap="round"/>
    <circle cx="126" cy="76" r="34" fill="#ffeb3b"/>
    <path d="M100 58 C112 46 132 44 146 50" stroke="#afb42b" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M112 86 C120 94 136 94 146 88" stroke="#afb42b" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${a(134,70,6)}
    <path d="M154 70 L174 78 L154 86 Z" fill="#78909c"/>
    ${c(130,96)}`,skylark:()=>`
    <path d="M40 180 C46 160 80 156 120 160 C150 162 162 170 166 180 Z" fill="#9ccc65"/>
    <path d="M56 170 l-4 -12 M66 168 l2 -14 M140 170 l4 -12" stroke="#7cb342" stroke-width="4" stroke-linecap="round"/>
    <path d="M86 146 v14 M104 146 v14" stroke="#d7a98c" stroke-width="4" stroke-linecap="round"/>
    <path d="M52 118 L14 132 L22 106 Z" fill="#8d6e63"/>
    <path d="M50 124 L18 130" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="94" cy="120" rx="50" ry="34" fill="#f3e5cc"/>
    <path d="M114 100 l4 6 M124 106 l4 6 M110 112 l4 6" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/>
    <path d="M44 116 C50 90 84 84 104 96 C100 120 82 134 58 136 C50 130 44 124 44 116 Z" fill="#b08d65"/>
    <path d="M58 106 q6 -6 12 0 M76 100 q6 -6 12 0 M56 120 q6 -6 12 0 M74 116 q6 -6 12 0 M66 130 q6 -6 12 0" stroke="#5d4037" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M104 64 L94 26 L124 56 Z" fill="#8d6e63"/>
    <circle cx="124" cy="80" r="28" fill="#c8a97e"/>
    <path d="M106 66 l4 4 M116 60 l3 5 M104 80 l4 2" stroke="#6d4c41" stroke-width="3" stroke-linecap="round"/>
    <path d="M118 68 C126 62 138 62 146 68" stroke="#f5e6c8" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${a(132,76,6)}
    <path d="M148 74 L170 70 L150 82 Z" fill="#6d4c41"/>
    <path d="M148 86 L166 92 L150 82 Z" fill="#6d4c41"/>
    <path d="M172 62 q8 12 0 24 M182 54 q12 20 0 40" stroke="#ff8a65" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${c(128,96)}`,lapwing:()=>`
    ${F1}
    <path d="M90 146 L86 178 M108 146 L112 178 M78 178 h14 M106 178 h14" stroke="#e57373" stroke-width="4" stroke-linecap="round"/>
    <path d="M52 112 L22 104 L22 126 L52 124 Z" fill="#fff"/>
    <path d="M24 106 L24 124 L34 124 L34 106 Z" fill="#212121"/>
    <ellipse cx="96" cy="118" rx="50" ry="32" fill="#fff"/>
    <path d="M52 124 C58 136 70 142 82 142 L70 128 Z" fill="#ffab40"/>
    <path d="M46 116 C50 88 96 80 132 96 C112 104 82 112 46 116 Z" fill="#1b5e20"/>
    <path d="M60 104 C78 94 100 92 116 96 C100 102 80 106 60 104 Z" fill="#7b1fa2" opacity=".55"/>
    <path d="M110 96 C122 92 140 96 146 108 C140 118 124 120 112 114 Z" fill="#212121"/>
    <path d="M118 56 C104 30 84 24 68 34" stroke="#212121" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M116 58 C104 40 92 36 80 42" stroke="#212121" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="128" cy="78" r="26" fill="#fff"/>
    <path d="M102 72 C106 54 140 50 152 70 C136 66 116 66 102 72 Z" fill="#212121"/>
    <path d="M128 88 C136 96 146 94 150 86" stroke="#212121" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${a(136,76,6)}
    <path d="M152 76 L168 80 L152 86 Z" fill="#212121"/>
    ${c(124,94)}`,oystercatcher:()=>`
    ${xe}
    <path d="M150 176 C150 166 166 166 166 176 Z" fill="#ffccbc"/>
    <path d="M82 146 L80 176 M100 146 L102 176" stroke="#f48fb1" stroke-width="6" stroke-linecap="round"/>
    <path d="M48 112 L16 108 L22 128 L48 124 Z" fill="#212121"/>
    <path d="M46 118 L22 118" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="88" cy="122" rx="48" ry="32" fill="#fff"/>
    <path d="M40 120 C42 92 80 84 116 92 C130 96 134 110 126 116 C100 112 70 116 40 120 Z" fill="#212121"/>
    <path d="M50 114 C70 108 92 108 112 110" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="118" cy="80" r="28" fill="#212121"/>
    <circle cx="126" cy="74" r="10" fill="#e53935"/>
    ${a(126,74,6)}
    <path d="M140 76 L186 92 L184 98 L140 92 Z" fill="#ff6d00"/>
    <circle cx="124" cy="94" r="5" fill="#ff6f91" opacity=".45"/>`,curlew:()=>`
    ${V(178)}
    <path d="M80 136 L74 176 M96 136 L100 176" stroke="#78909c" stroke-width="5" stroke-linecap="round"/>
    <path d="M44 104 L14 108 L24 124 L48 118 Z" fill="#a1887f"/>
    <path d="M18 112 l10 2 M22 118 l10 0" stroke="#6d4c41" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="86" cy="110" rx="48" ry="32" fill="#e8d3b0"/>
    <path d="M70 128 l6 -4 M88 132 l6 -4 M104 126 l6 -4 M118 112 l6 -4 M108 104 l6 -4" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/>
    <path d="M40 106 C44 82 80 76 106 86 C102 108 84 122 58 124 C48 120 40 114 40 106 Z" fill="#a1887f"/>
    <path d="M52 98 q6 -6 12 0 M70 92 q6 -6 12 0 M54 110 q6 -6 12 0 M72 106 q6 -6 12 0 M88 100 q6 -6 12 0" stroke="#5d4037" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="116" cy="68" r="24" fill="#d7bf98"/>
    <path d="M104 56 l4 4 M114 50 l3 5 M100 68 l4 2" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/>
    <path d="M134 64 C164 62 182 86 186 126 L180 128 C174 96 160 78 136 76 Z" fill="#5d4037"/>
    ${a(122,64,6)}
    ${c(116,80)}`,avocet:()=>`
    ${V(178)}
    <path d="M80 126 L72 174 M96 126 L102 174" stroke="#64b5f6" stroke-width="5" stroke-linecap="round"/>
    <path d="M44 104 L18 110 L26 118 L46 114 Z" fill="#fff" stroke="#cfd8dc" stroke-width="2"/>
    <ellipse cx="86" cy="106" rx="48" ry="26" fill="#fff" stroke="#e0e0e0" stroke-width="2"/>
    <path d="M44 100 C60 92 84 90 108 94" stroke="#212121" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M60 116 C76 120 96 118 112 110" stroke="#212121" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M40 104 L22 112 L40 112 Z" fill="#212121"/>
    <path d="M112 98 C126 84 126 70 128 60" stroke="#fff" stroke-width="20" fill="none" stroke-linecap="round"/>
    <circle cx="132" cy="54" r="20" fill="#fff"/>
    <path d="M114 50 C114 30 146 28 152 48 C140 42 126 44 122 56 C120 70 124 84 118 98 C108 84 112 64 114 50 Z" fill="#212121"/>
    ${x(136,52,5)}
    <path d="M150 58 C166 60 178 54 186 40 C178 60 166 66 150 64 Z" fill="#212121"/>
    ${c(136,66)}`,cormorant:()=>{const e=`<path d="M88 92 C66 66 36 58 14 66 L24 76 L14 84 L28 90 L18 100 L34 104 L26 114 L44 116 L40 126 L60 124 C72 120 82 114 90 112 Z" fill="#263238"/>
      <path d="M82 96 C66 82 46 76 30 78 M84 104 C68 96 52 94 36 96 M84 110 C70 106 58 106 46 110" stroke="#4e6b5e" stroke-width="3" fill="none" stroke-linecap="round"/>`;return`
    <path d="M28 186 C32 164 60 154 100 154 C140 154 168 164 172 186 Z" fill="#90a4ae"/>
    <path d="M50 174 C70 166 90 166 108 170" stroke="#b0bec5" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${e}${B1(e)}
    <path d="M86 150 L80 162 L96 160 M110 150 L108 162 L122 160" stroke="#212121" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M92 140 L88 162 L112 162 L108 140 Z" fill="#1c262b"/>
    <ellipse cx="100" cy="112" rx="28" ry="40" fill="#212121"/>
    <path d="M100 82 C98 70 98 64 102 56" stroke="#212121" stroke-width="20" fill="none" stroke-linecap="round"/>
    <circle cx="104" cy="50" r="20" fill="#212121"/>
    <path d="M102 62 C108 70 118 70 124 62 L118 56 Z" fill="#ffb300"/>
    <path d="M90 60 C94 70 104 72 108 66" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${x(110,44,5,"#26a69a")}
    <path d="M120 48 L148 52 C152 54 152 60 146 60 L146 56 L120 58 Z" fill="#78909c"/>`},gannet:()=>`
    ${V(178)}
    <path d="M30 172 C34 156 60 150 100 150 C140 150 164 158 170 172 Z" fill="#78909c"/>
    <path d="M84 150 L80 160 L94 158 M106 150 L104 160 L118 158" stroke="#455a64" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M50 118 L14 128 L24 104 Z" fill="#fff" stroke="#cfd8dc" stroke-width="2"/>
    <ellipse cx="94" cy="116" rx="52" ry="36" fill="#fff" stroke="#e0e0e0" stroke-width="2"/>
    <path d="M44 112 C52 92 88 88 112 98 C104 118 80 130 54 130 C46 126 42 120 44 112 Z" fill="#f5f5f5" stroke="#cfd8dc" stroke-width="2"/>
    <path d="M44 112 C46 120 50 126 56 130 L30 136 Z" fill="#212121"/>
    <path d="M110 98 C118 86 120 76 122 68" stroke="#fff" stroke-width="30" fill="none" stroke-linecap="round"/>
    <circle cx="126" cy="60" r="28" fill="#ffd54f"/>
    <path d="M100 60 C104 40 140 32 152 52 C136 48 116 52 100 60 Z" fill="#ffca28"/>
    <path d="M148 52 L190 68 L148 78 Z" fill="#b0bec5"/>
    <path d="M148 64 L188 68" stroke="#546e7a" stroke-width="2"/>
    <path d="M150 52 L134 62 L150 78" stroke="#212121" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="132" cy="56" r="9" fill="#bbdefb"/>
    ${a(132,56,5.5)}
    ${c(124,76)}`,tern:()=>`
    ${V(180)}<g transform="translate(100 104) scale(1.12) translate(-100 -100)">
    <path d="M66 98 L14 74 L36 100 L14 120 Z" fill="#fff" stroke="#cfd8dc" stroke-width="2"/>
    <path d="M96 94 C84 76 70 60 58 50 C78 54 98 66 112 90 Z" fill="#b0bec5"/>
    <ellipse cx="98" cy="100" rx="46" ry="19" fill="#fff" stroke="#e0e0e0" stroke-width="2"/>
    <path d="M86 96 C90 66 112 36 148 18 C136 44 122 72 110 98 Z" fill="#cfd8dc" stroke="#b0bec5" stroke-width="2"/>
    <path d="M136 26 C140 22 144 20 148 18 C144 26 140 34 136 40 Z" fill="#37474f"/>
    <circle cx="140" cy="96" r="16" fill="#fff"/>
    <path d="M124 94 C126 78 150 76 156 92 C146 88 136 88 124 94 Z" fill="#212121"/>
    ${x(144,92,4.5)}
    <path d="M154 92 L178 99 L154 104 Z" fill="#e53935"/>
    <path d="M170 97 L178 99 L170 101.5 Z" fill="#212121"/>
    ${c(140,106)}</g>`,moorhen:()=>`
    <ellipse cx="100" cy="178" rx="70" ry="10" fill="#66bb6a"/>
    <path d="M100 178 L120 170" stroke="#43a047" stroke-width="3"/>
    <path d="M86 140 L82 176 M108 140 L114 176" stroke="#c0ca33" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 176 L82 176 L100 172 M68 180 L82 176 M100 176 L114 176 L136 172 M108 182 L114 176 L130 182" stroke="#c0ca33" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M54 108 L22 78 L30 100 L50 120 Z" fill="#37474f"/>
    <path d="M26 82 L34 100 L44 106 L40 92 Z" fill="#fff"/>
    <ellipse cx="94" cy="116" rx="48" ry="32" fill="#37474f"/>
    <path d="M48 108 C56 86 92 80 120 92 C108 110 76 114 48 108 Z" fill="#5d4037"/>
    <path d="M60 128 C76 120 100 118 118 120" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="130" cy="74" r="26" fill="#37474f"/>
    <path d="M142 54 C152 52 158 60 156 70 L146 72 Z" fill="#e53935"/>
    <path d="M150 66 L176 76 L150 84 Z" fill="#e53935"/>
    <path d="M166 72 L176 76 L166 80 Z" fill="#ffd600"/>
    ${x(136,70,5,"#e57373")}
    ${c(130,90)}`,coot:()=>`
    ${V(176)}
    <path d="M24 176 C30 140 60 122 100 124 C134 126 156 142 162 170 Z" fill="#212121"/>
    <path d="M24 176 C40 168 60 166 80 170" stroke="#37474f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M60 140 C76 130 100 128 120 132" stroke="#37474f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M118 132 C124 112 124 100 122 92" stroke="#212121" stroke-width="30" fill="none" stroke-linecap="round"/>
    <circle cx="124" cy="78" r="32" fill="#212121"/>
    <path d="M140 46 C154 44 160 56 156 70 L144 70 Z" fill="#fff"/>
    <path d="M148 66 L182 82 L148 94 Z" fill="#fff" stroke="#e0e0e0" stroke-width="2"/>
    <path d="M152 80 L180 82" stroke="#e0e0e0" stroke-width="2"/>
    ${x(130,72,6,"#e53935")}
    ${k(120,98,6)}
    ${c(116,96)}`,"mandarin-duck":()=>`
    ${V(178)}
    <path d="M38 146 L16 126 L26 152 Z" fill="#5d4037"/>
    <path d="M28 150 C28 124 60 112 100 114 C132 116 150 132 152 154 C150 168 132 172 100 172 C60 172 28 166 28 150 Z" fill="#d7a86e"/>
    <path d="M40 152 C62 142 88 142 110 150" stroke="#bf8a4a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M62 122 C70 94 84 70 102 56 C110 74 108 100 98 122 Z" fill="#ff7043"/>
    <path d="M70 120 C78 98 88 80 100 66 M82 121 C88 102 96 84 102 70" stroke="#e64a19" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M62 122 C70 94 84 70 102 56" stroke="#fff" stroke-width="3" fill="none"/>
    <path d="M120 120 C146 120 160 140 156 160 C144 166 130 164 120 156 C114 144 114 130 120 120 Z" fill="#6a1b9a"/>
    <path d="M112 124 C108 138 108 150 114 160" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M104 126 C100 138 100 150 106 160" stroke="#212121" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M112 90 C110 110 122 126 140 126 C150 124 156 114 154 100 Z" fill="#ff8f00"/>
    <path d="M118 104 L132 122 M126 100 L140 120 M136 100 L148 116" stroke="#e65100" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="134" cy="76" r="28" fill="#fff3e0"/>
    <path d="M106 76 C102 50 132 40 152 54 C138 54 124 62 106 76 Z" fill="#2e7d32"/>
    <path d="M108 74 C94 72 84 62 80 50 C96 54 114 56 128 60 Z" fill="#6a1b9a"/>
    <path d="M112 74 C118 60 142 58 154 68 C142 68 130 70 112 74 Z" fill="#fff"/>
    ${a(142,72,5)}
    <path d="M158 78 L180 86 L158 94 Z" fill="#e53935"/>
    <circle cx="178" cy="86" r="3" fill="#ffccbc"/>
    ${c(138,92)}`,grebe:()=>`
    ${V(178)}<g transform="translate(96 108) scale(1.12) translate(-100 -100)">
    <path d="M24 160 C24 140 60 130 100 134 C130 136 146 146 148 164 C140 172 110 174 80 172 C50 170 24 168 24 160 Z" fill="#6d4c41"/>
    <path d="M36 160 C60 150 100 150 136 158 C120 166 80 168 36 160 Z" fill="#d7a86e"/>
    <path d="M118 144 C126 120 124 100 126 82" stroke="#5d4037" stroke-width="26" fill="none" stroke-linecap="round"/>
    <path d="M126 144 C134 120 134 100 136 84" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round"/>
    <path d="M104 64 C92 76 96 104 118 108 C128 108 136 98 134 88 C124 88 112 80 104 64 Z" fill="#e65100"/>
    <path d="M104 64 C96 72 96 90 102 100" stroke="#212121" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="132" cy="64" r="20" fill="#fff"/>
    <path d="M112 58 C114 42 144 38 152 56 C140 50 126 50 112 58 Z" fill="#212121"/>
    <path d="M118 46 L98 22 L126 40 Z M128 42 L114 14 L140 40 Z" fill="#212121"/>
    ${x(138,60,5,"#e53935")}
    <path d="M150 60 L176 66 L150 72 Z" fill="#f48fb1"/>
    ${c(136,76)}</g>`,"red-kite":()=>{const e=`<path d="M88 92 C70 70 44 58 12 66 L22 74 L12 82 L24 88 L16 96 L30 98 L26 106 C50 108 72 112 90 116 Z" fill="#b5532a"/>
      <path d="M88 96 C72 84 56 80 44 82 C58 92 74 102 90 110 Z" fill="#d97a45"/>
      <ellipse cx="42" cy="82" rx="12" ry="7" fill="#f5f5f5" transform="rotate(10 42 82)"/>
      <path d="M12 66 L22 74 L12 82 L24 88 L16 96 L30 98 L26 82 Z" fill="#212121"/>`;return`
    ${e}${B1(e)}
    <path d="M86 128 L66 186 L100 160 L134 186 L114 128 Z" fill="#e8743b"/>
    <path d="M84 140 L74 178 M116 140 L126 178" stroke="#c75a26" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="100" cy="106" rx="20" ry="34" fill="#c0612f"/>
    <path d="M94 96 v8 M106 100 v8 M98 114 v8 M104 122 v6" stroke="#7a3b1a" stroke-width="3" stroke-linecap="round"/>
    <circle cx="100" cy="64" r="18" fill="#cfd8dc"/>
    ${a(93,62,4.5)}${a(107,62,4.5)}
    <path d="M95 70 L105 70 L100 80 Z" fill="#ffca28"/>
    <path d="M100 78 L100 82" stroke="#37474f" stroke-width="3" stroke-linecap="round"/>`},buzzard:()=>`
    <path d="M70 150 L130 150 L130 192 L70 192 Z" fill="#8d6e63"/>
    <path d="M66 144 L134 144 L134 154 L66 154 Z" fill="#6d4c41"/>
    <path d="M84 166 v18 M110 162 v22" stroke="#6d4c41" stroke-width="3" stroke-linecap="round"/>
    <path d="M70 120 L50 182 L76 186 L92 130 Z" fill="#6d4c41"/>
    <path d="M60 154 L80 158 M56 168 L76 172" stroke="#a1887f" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="100" cy="110" rx="42" ry="46" fill="#795548"/>
    <path d="M70 116 C84 126 112 128 132 116 C134 104 130 96 124 90 C112 100 90 102 76 98 C70 102 68 110 70 116 Z" fill="#efe0cc"/>
    <path d="M86 108 l4 4 M100 112 l4 4 M114 108 l4 4" stroke="#a1887f" stroke-width="3" stroke-linecap="round"/>
    <path d="M58 92 C54 120 64 146 90 152 C92 126 82 104 58 92 Z" fill="#5d4037"/>
    <path d="M64 110 q8 -4 12 2 M66 124 q8 -4 14 2 M72 138 q8 -4 12 2" stroke="#a1887f" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M88 150 L84 146 M96 150 L96 144 M110 150 L112 144 M118 150 L122 146" stroke="#ffca28" stroke-width="5" stroke-linecap="round"/>
    <circle cx="116" cy="58" r="30" fill="#8d6e63"/>
    <path d="M112 74 C120 84 136 82 140 72 C130 74 120 72 112 74 Z" fill="#efe0cc"/>
    ${x(124,52,6,"#ffe082")}
    <path d="M140 50 L148 48 L148 64 L140 62 Z" fill="#ffca28"/>
    <path d="M146 46 C162 46 166 62 156 72 C154 66 150 62 146 62 Z" fill="#37474f"/>
    ${c(124,70)}`,kestrel:()=>`
    ${F1}
    <path d="M84 132 L42 160 L50 178 L68 182 L94 144 Z" fill="#90a4ae"/>
    <path d="M44 164 L52 176 L70 178" stroke="#212121" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M96 100 C76 72 58 46 30 24 C44 56 58 84 84 112 Z" fill="#8d4a26"/>
    <path d="M30 24 C36 30 42 36 46 42 L40 46 C36 38 33 30 30 24 Z" fill="#212121"/>
    <ellipse cx="104" cy="114" rx="42" ry="28" fill="#ffe0b2" transform="rotate(-40 104 114)"/>
    ${e1([[96,126],[110,122],[102,138],[120,112],[88,140]],"#5d4037",2.5,2.5)}
    <path d="M92 104 C88 70 86 44 76 16 C98 40 112 70 116 100 Z" fill="#c1652f"/>
    <path d="M76 16 C80 22 84 30 86 38 L94 32 C90 26 84 20 76 16 Z" fill="#212121"/>
    ${e1([[92,80],[98,60],[104,88],[90,46],[98,98]],"#3e2723",3,3)}
    <circle cx="138" cy="80" r="26" fill="#90a4ae"/>
    <path d="M120 90 C128 104 146 108 156 98 C146 94 134 92 120 90 Z" fill="#fff3e0"/>
    <path d="M138 90 L134 104" stroke="#37474f" stroke-width="5" stroke-linecap="round"/>
    ${x(146,76,6,"#ffe082")}
    <path d="M160 80 C172 80 176 92 168 100 C166 96 164 94 160 94 Z" fill="#37474f"/>
    <path d="M157 80 L162 80 L162 94 L157 94 Z" fill="#ffca28"/>
    ${c(136,98)}`,osprey:()=>{const e=`<path d="M90 92 C76 58 50 40 16 52 L26 60 L16 66 L28 72 L20 80 L34 82 L30 90 C54 92 74 104 92 116 Z" fill="#fafafa" stroke="#e0e0e0" stroke-width="2"/>
      <path d="M90 92 C76 58 50 40 16 52 C44 50 66 62 82 88 Z" fill="#5d4037"/>
      <path d="M16 52 L26 60 L16 66 L28 72 L20 80 L34 82 L30 90 L34 66 Z" fill="#4e342e"/>
      <ellipse cx="60" cy="70" rx="8" ry="5" fill="#4e342e" transform="rotate(20 60 70)"/>`;return`
    ${e}${B1(e)}
    <path d="M90 136 L84 164 L116 164 L110 136 Z" fill="#eceff1"/>
    <path d="M86 156 h28" stroke="#8d6e63" stroke-width="3"/>
    <ellipse cx="100" cy="112" rx="22" ry="32" fill="#fff"/>
    <path d="M84 96 C92 104 108 104 116 96" stroke="#a1887f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M92 140 L90 160 M108 140 L110 160" stroke="#b0bec5" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 170 C76 154 114 154 128 166 L144 156 L142 182 L128 172 C112 184 76 184 60 170 Z" fill="#90caf9"/>
    <path d="M72 166 C88 160 108 160 120 166" stroke="#64b5f6" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${a(70,168,3)}
    <path d="M84 162 l6 -6 l6 6 M104 162 l6 -6 l6 6" stroke="#ffca28" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="100" cy="64" r="22" fill="#fff"/>
    <path d="M80 56 C84 40 116 40 120 56 C110 50 90 50 80 56 Z" fill="#6d4c41"/>
    <path d="M78 64 L122 64" stroke="#4e342e" stroke-width="8" stroke-linecap="round"/>
    ${x(91,64,4.5,"#ffd54f")}${x(109,64,4.5,"#ffd54f")}
    <path d="M95 72 L105 72 L100 82 Z" fill="#37474f"/>`},goldcrest:()=>`
    <path d="M18 160 L184 150" stroke="#795548" stroke-width="8" stroke-linecap="round"/>
    ${Array.from({length:12},(e,i)=>{const t=26+i*13.5,l=160-i*.6;return`<path d="M${t} ${l} l-8 14 M${t} ${l} l8 14 M${t+6} ${l} l-6 -12" stroke="#2e7d32" stroke-width="3.5" stroke-linecap="round"/>`}).join("")}
    <path d="M90 152 v8 M106 152 v8" stroke="#a1887f" stroke-width="4" stroke-linecap="round"/>
    <path d="M52 112 L22 128 L32 104 Z" fill="#558b2f"/>
    <circle cx="100" cy="100" r="56" fill="#aed581"/>
    <ellipse cx="108" cy="126" rx="44" ry="28" fill="#f1f8e9"/>
    <path d="M48 104 C52 78 80 70 102 80 C100 108 82 126 58 130 C50 124 46 114 48 104 Z" fill="#689f38"/>
    <path d="M56 98 C68 92 82 92 96 90 M60 110 C72 104 84 104 94 102" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M58 104 C70 98 82 98 94 96" stroke="#212121" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M78 58 C94 42 128 40 146 56" stroke="#212121" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="M80 56 C96 44 126 42 144 56" stroke="#ffd600" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path d="M96 48 C108 44 120 44 130 48" stroke="#ff9800" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="128" cy="80" r="12" fill="#f1f8e9"/>
    ${a(128,80,8)}
    <path d="M154 82 L170 86 L154 90 Z" fill="#37474f"/>
    ${c(136,100)}`},R=(e=168)=>`<path d="M24 ${e+4} L176 ${e-4}" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>`,N=(e=180)=>`<path d="M22 ${e} L178 ${e}" stroke="#7cb342" stroke-width="8" stroke-linecap="round"/>
    <path d="M40 ${e} l-4 -10 M46 ${e} l2 -11 M150 ${e} l-3 -10 M157 ${e} l3 -11" stroke="#7cb342" stroke-width="4" stroke-linecap="round"/>`,b1=e=>`<path d="M20 ${e} Q40 ${e-10} 60 ${e} T100 ${e} T140 ${e} T180 ${e}" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>`,D=(e,i,t=6,l="#fff")=>`<circle cx="${e}" cy="${i}" r="${t+3}" fill="${l}"/>${a(e,i,t)}`,P1=(e,i,t=8,l="#eceff1")=>`<circle cx="${e}" cy="${i}" r="${t}" fill="${l}" stroke="#222" stroke-width="2"/><circle cx="${e}" cy="${i}" r="${t*.42}" fill="#222"/><circle cx="${e+t*.3}" cy="${i-t*.3}" r="${t*.2}" fill="#fff"/>`,n1=(e,i,t,l,r,s=5)=>`<path d="M${e} ${t} L${e-2} ${l} M${i} ${t} L${i+2} ${l} M${e-10} ${l} h14 M${i-4} ${l} h14" stroke="${r}" stroke-width="${s}" stroke-linecap="round"/>`,q=(e,i,t,l,r)=>`<path d="M${e} ${t} v${l-t} M${i} ${t} v${l-t}" stroke="${r}" stroke-width="4" stroke-linecap="round"/>`,i1=(e,i,t)=>e.map(([l,r])=>`<circle cx="${l}" cy="${r}" r="${i}" fill="${t}"/>`).join(""),Ae={jackdaw:()=>`
    ${N()}
    ${n1(90,110,152,178,"#37474f")}
    <path d="M54 116 L18 138 L30 150 L64 130 Z" fill="#212121"/>
    <ellipse cx="96" cy="120" rx="52" ry="38" fill="#37474f"/>
    <path d="M50 110 C66 94 102 98 114 118 C98 138 66 138 50 110 Z" fill="#263238"/>
    <circle cx="126" cy="74" r="34" fill="#37474f"/>
    <path d="M94 70 C96 92 108 106 124 110 C108 112 92 104 88 90 C86 82 90 74 94 70 Z" fill="#b0bec5"/>
    <path d="M96 66 C100 50 112 42 128 42 C110 50 104 60 102 78 C100 90 108 100 120 106 C104 106 94 88 96 66 Z" fill="#cfd8dc"/>
    <path d="M110 48 C124 38 148 40 158 58 C146 54 130 54 118 62 Z" fill="#212121"/>
    ${P1(136,70,9)}
    <path d="M156 70 L178 78 L156 86 Z" fill="#212121"/>
    ${c(140,92)}`,dove:()=>`
    ${R(170)}
    ${q(92,110,150,168,"#f48fb1")}
    <path d="M56 118 L16 126 L20 104 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="98" cy="122" rx="54" ry="36" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M46 112 C58 88 98 88 116 110 C98 130 64 134 46 112 Z" fill="#eceff1"/>
    <path d="M58 106 C70 100 86 100 98 106 M60 116 C72 112 86 112 100 116" stroke="#cfd8dc" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="130" cy="76" r="30" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    ${a(138,70,6)}
    <path d="M156 76 L170 82 L156 88 Z" fill="#f48fb1"/>
    <path d="M164 84 C172 96 180 108 184 122" stroke="#689f38" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="174" cy="96" rx="8" ry="4" fill="#7cb342" transform="rotate(40 174 96)"/>
    <ellipse cx="184" cy="104" rx="8" ry="4" fill="#7cb342" transform="rotate(-30 184 104)"/>
    <ellipse cx="176" cy="114" rx="8" ry="4" fill="#7cb342" transform="rotate(60 176 114)"/>
    ${c(134,92)}`,partridge:()=>`
    ${N()}
    ${n1(92,112,150,178,"#e53935")}
    <path d="M50 120 L22 128 L30 110 Z" fill="#8d6e63"/>
    <ellipse cx="100" cy="122" rx="56" ry="38" fill="#bcaaa4"/>
    <path d="M46 116 C52 92 86 84 110 96 C100 120 80 132 56 136 C48 130 44 124 46 116 Z" fill="#a1887f"/>
    <path d="M118 96 C146 96 156 120 150 140 C138 150 122 150 116 140 Z" fill="#90a4ae"/>
    ${[0,1,2,3].map(e=>`<path d="M${70+e*14} ${128-e*2} l8 22" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M${76+e*14} ${128-e*2} l8 22" stroke="#212121" stroke-width="3" stroke-linecap="round"/><path d="M${82+e*14} ${128-e*2} l8 22" stroke="#d84315" stroke-width="4" stroke-linecap="round"/>`).join("")}
    <circle cx="130" cy="74" r="30" fill="#a1887f"/>
    <path d="M110 84 C118 104 142 108 156 90 C150 78 132 76 120 78 Z" fill="#212121"/>
    <path d="M116 84 C124 98 140 100 150 88 C142 82 128 80 116 84 Z" fill="#fff"/>
    <path d="M118 66 C130 58 148 60 156 68" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${D(140,74,5.5,"#e53935")}
    <path d="M156 72 L172 78 L156 84 Z" fill="#e53935"/>`,grouse:()=>`
    <path d="M22 180 L178 180" stroke="#6d4c41" stroke-width="8" stroke-linecap="round"/>
    ${i1([[34,168],[42,160],[30,156],[160,166],[170,158],[164,150],[176,168]],5,"#ab47bc")}
    <path d="M36 180 L36 160 M166 180 L168 152" stroke="#558b2f" stroke-width="3"/>
    <path d="M52 124 L20 134 L26 110 Z" fill="#3e2723"/>
    <ellipse cx="98" cy="124" rx="56" ry="42" fill="#8d4e2a"/>
    <path d="M46 116 C54 92 90 86 112 98 C104 124 82 136 56 138 C48 132 44 124 46 116 Z" fill="#6d3a1f"/>
    ${i1([[60,112],[74,104],[88,100],[66,126],[82,120],[96,112],[110,134],[126,140],[96,146],[80,140],[140,126],[118,120]],3,"#3e2723")}
    <ellipse cx="84" cy="164" rx="14" ry="10" fill="#fff"/>
    <ellipse cx="112" cy="164" rx="14" ry="10" fill="#fff"/>
    <path d="M74 172 l-4 6 M84 174 v6 M94 172 l4 6 M102 172 l-4 6 M112 174 v6 M122 172 l4 6" stroke="#9e9e9e" stroke-width="3" stroke-linecap="round"/>
    <circle cx="130" cy="76" r="32" fill="#8d4e2a"/>
    <path d="M120 58 C126 44 148 44 154 58 C146 62 128 62 120 58 Z" fill="#e53935"/>
    ${a(138,72,6)}
    <path d="M158 76 L174 82 L158 88 Z" fill="#3e2723"/>
    ${c(134,94)}`,quail:()=>`
    ${N()}
    ${n1(92,110,152,178,"#8d6e63",4)}
    <path d="M52 122 L26 126 L32 110 Z" fill="#8d6e63"/>
    <ellipse cx="98" cy="126" rx="56" ry="38" fill="#78909c"/>
    <path d="M60 138 C80 160 124 160 146 136 C138 124 120 118 100 120 C82 122 66 128 60 138 Z" fill="#ffe0b2"/>
    ${[[84,138],[100,134],[116,134],[132,138],[92,148],[108,148],[124,148]].map(([e,i])=>`<path d="M${e-6} ${i} Q${e} ${i+6} ${e+6} ${i}" stroke="#795548" stroke-width="2.5" fill="none"/>`).join("")}
    <path d="M46 118 C52 96 84 92 102 104 C94 124 74 132 54 132 Z" fill="#8d6e63"/>
    <path d="M58 112 l22 -2 M60 122 l24 -4" stroke="#ffe0b2" stroke-width="3" stroke-linecap="round"/>
    <circle cx="128" cy="82" r="30" fill="#78909c"/>
    <path d="M128 56 C126 38 136 24 152 22 C160 22 164 30 158 36 C150 40 140 44 134 58 Z" fill="#212121"/>
    <path d="M110 66 C122 58 140 58 152 66" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M128 86 C130 104 146 110 158 98 C158 88 156 82 150 78 C140 82 134 84 128 86 Z" fill="#212121"/>
    <path d="M126 88 C128 108 146 116 160 100" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M100 76 C104 64 118 60 128 64" stroke="#8d6e63" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${a(138,76,6)}
    <path d="M156 78 L170 84 L156 90 Z" fill="#37474f"/>`,"guinea-fowl":()=>`
    ${N()}
    ${n1(88,112,150,178,"#78909c")}
    <path d="M28 132 C26 82 70 68 112 76 C146 82 160 110 154 132 C146 156 116 160 90 160 C58 160 32 152 28 132 Z" fill="#37474f"/>
    ${i1([[46,116],[60,104],[76,96],[94,92],[112,96],[40,132],[56,122],[72,114],[90,108],[108,112],[126,108],[52,140],[68,132],[86,126],[104,128],[122,124],[140,120],[64,148],[82,144],[100,144],[118,142],[136,136]],3.2,"#fff")}
    <path d="M130 98 C130 80 134 66 140 58" stroke="#37474f" stroke-width="16" fill="none" stroke-linecap="round"/>
    <circle cx="146" cy="56" r="20" fill="#4fc3f7"/>
    <path d="M140 38 L146 18 L154 38 Z" fill="#d7a86e"/>
    <path d="M134 50 C138 42 152 40 158 48" stroke="#eceff1" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${a(150,54,5)}
    <path d="M164 56 L178 60 L164 66 Z" fill="#ff8a65"/>
    <path d="M154 70 C156 82 164 82 164 70 Z" fill="#e53935"/>
    <path d="M140 72 C140 82 150 82 150 72 Z" fill="#e53935"/>`,macaw:()=>`
    <path d="M60 196 L84 104 L118 104 L100 196 Z" fill="#1e88e5"/>
    <path d="M76 190 L90 110 L104 110 L92 190 Z" fill="#1565c0"/>
    <path d="M26 112 L174 100" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>
    <path d="M86 104 v8 M106 104 v8" stroke="#424242" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="98" cy="72" rx="34" ry="46" fill="#1e88e5"/>
    <path d="M100 40 C128 42 136 70 130 94 C124 108 108 112 98 104 C110 84 112 60 100 40 Z" fill="#ffca28"/>
    <path d="M66 64 C70 92 82 106 96 110 C80 112 66 98 64 80 Z" fill="#1565c0"/>
    <path d="M68 60 C74 80 84 92 96 100" stroke="#43a047" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="108" cy="36" r="26" fill="#1e88e5"/>
    <path d="M96 18 C104 10 120 12 128 22 C116 22 104 24 96 18 Z" fill="#43a047"/>
    <ellipse cx="114" cy="42" rx="14" ry="16" fill="#fff"/>
    <path d="M108 50 l10 2 M106 44 l10 2" stroke="#424242" stroke-width="2" stroke-linecap="round"/>
    ${a(116,34,5)}
    <path d="M126 30 C146 28 154 44 146 62 C140 56 132 54 124 54 Z" fill="#212121"/>
    <path d="M126 46 C134 46 138 52 136 58 C130 58 126 54 124 50 Z" fill="#424242"/>`,lovebird:()=>`
    ${R(168)}
    ${q(90,108,148,166,"#90a4ae")}
    <path d="M24 46 C24 36 36 32 42 42 C48 32 60 36 60 46 C60 58 42 66 42 70 C42 66 24 58 24 46 Z" fill="#ef5350"/>
    <path d="M58 124 L30 138 L36 120 Z" fill="#1e88e5"/>
    <ellipse cx="98" cy="118" rx="50" ry="40" fill="#66bb6a"/>
    <path d="M48 110 C58 88 92 86 108 102 C100 124 78 134 56 134 C50 128 46 120 48 110 Z" fill="#43a047"/>
    <path d="M56 104 C70 98 86 98 98 104" stroke="#2e7d32" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="126" cy="76" r="36" fill="#66bb6a"/>
    <path d="M104 74 C104 50 128 40 148 48 C162 56 166 76 162 92 C156 108 136 112 124 104 C112 98 104 88 104 74 Z" fill="#ffab91"/>
    <path d="M118 52 C130 42 152 46 160 62 C150 58 132 56 118 52 Z" fill="#ff7043"/>
    <circle cx="140" cy="70" r="10" fill="#fff"/>
    ${a(140,70,6)}
    <path d="M156 74 C176 74 178 96 162 100 C158 92 156 84 156 74 Z" fill="#e53935"/>
    ${c(132,92)}`,cockatiel:()=>`
    ${R(170)}
    <path d="M76 140 L52 196 L68 198 L90 146 Z" fill="#757575"/>
    ${q(92,112,154,168,"#f8bbd0")}
    <ellipse cx="100" cy="122" rx="38" ry="46" fill="#9e9e9e"/>
    <path d="M70 100 C62 120 64 148 82 162 C88 142 88 118 82 98 Z" fill="#757575"/>
    <path d="M70 108 C68 126 72 142 80 150 C82 136 80 120 76 108 Z" fill="#fff"/>
    <path d="M108 50 C102 30 104 16 116 10 C112 24 116 36 122 48 Z" fill="#fdd835"/>
    <path d="M114 50 C116 30 124 18 136 16 C128 28 126 40 126 52 Z" fill="#fdd835"/>
    <circle cx="112" cy="70" r="30" fill="#fff59d"/>
    <path d="M82 66 C84 50 96 40 108 40 C96 52 94 72 96 92 C86 88 82 78 82 66 Z" fill="#9e9e9e"/>
    <circle cx="124" cy="84" r="9" fill="#ff7043"/>
    ${a(120,64,6)}
    <path d="M136 66 C148 68 148 82 138 86 C136 80 134 74 136 66 Z" fill="#9e9e9e"/>
`,hornbill:()=>`
    ${R(172)}
    ${q(80,98,150,170,"#424242")}
    <path d="M48 124 L30 186 L52 188 L64 132 Z" fill="#fff"/>
    <path d="M40 152 L36 166 L56 168 L58 154 Z" fill="#212121"/>
    <ellipse cx="80" cy="122" rx="42" ry="36" fill="#212121"/>
    <path d="M44 120 C54 104 84 102 96 116 C84 132 60 136 44 120 Z" fill="#fff"/>
    <path d="M50 126 C62 120 80 120 92 126" stroke="#212121" stroke-width="5" fill="none"/>
    <path d="M90 88 C96 110 112 120 112 120 C96 128 80 116 76 98 Z" fill="#fff59d"/>
    <circle cx="94" cy="76" r="28" fill="#212121"/>
    ${D(100,72,5,"#ef5350")}
    <path d="M110 70 C140 58 172 72 186 102 C164 90 136 86 112 90 Z" fill="#fdd835"/>
    <path d="M112 90 C136 86 164 90 186 102 C164 104 132 104 114 98 Z" fill="#fbc02d"/>
    <path d="M100 54 C120 36 160 42 172 64 C170 74 162 76 152 72 C138 64 120 64 110 70 Z" fill="#ffb300"/>
    <path d="M120 52 C136 46 156 50 166 62" stroke="#e65100" stroke-width="3" fill="none" stroke-linecap="round"/>`,roadrunner:()=>`
    <path d="M18 182 L182 182" stroke="#d7a86e" stroke-width="6" stroke-linecap="round"/>
    <circle cx="28" cy="170" r="8" fill="#e0c9a6"/><circle cx="40" cy="174" r="6" fill="#e0c9a6"/><circle cx="20" cy="176" r="5" fill="#e0c9a6"/>
    <path d="M96 140 L80 160 L58 172 M112 140 L124 162 L142 176" stroke="#4fc3f7" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M50 172 l10 0 M140 176 l10 -2" stroke="#4fc3f7" stroke-width="5" stroke-linecap="round"/>
    <path d="M70 116 C50 90 30 58 18 26 L32 22 C48 54 70 84 90 104 Z" fill="#5d4037"/>
    <path d="M34 34 l10 -4 M42 50 l10 -4 M52 66 l10 -4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="104" cy="122" rx="40" ry="26" fill="#8d6e63" transform="rotate(-18 104 122)"/>
    <path d="M98 136 C114 148 140 136 146 116 C130 120 112 126 98 136 Z" fill="#efebe9"/>
    ${[[80,116],[94,110],[108,104],[88,126],[102,120],[116,114],[124,104]].map(([e,i])=>`<path d="M${e} ${i} l8 -3" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`).join("")}
    <path d="M130 104 C134 92 138 80 144 70" stroke="#8d6e63" stroke-width="18" fill="none" stroke-linecap="round"/>
    <circle cx="146" cy="60" r="20" fill="#8d6e63"/>
    <path d="M132 48 L112 30 L134 40 L124 20 L142 40 L144 22 L150 42 Z" fill="#3e2723"/>
    <path d="M142 64 C150 66 156 64 160 60 C160 70 150 74 142 72 Z" fill="#4fc3f7"/>
    <path d="M158 66 C162 68 164 72 162 76 C158 74 156 70 158 66 Z" fill="#ef5350"/>
    ${D(150,56,4.5)}
    <path d="M162 52 L190 58 L162 64 Z" fill="#37474f"/>`,cassowary:()=>`
    ${N(184)}
    <path d="M80 150 L74 182 M110 150 L116 182" stroke="#90a4ae" stroke-width="12" stroke-linecap="round"/>
    <path d="M60 184 h24 M106 184 h24" stroke="#90a4ae" stroke-width="7" stroke-linecap="round"/>
    <path d="M28 120 C28 92 60 78 96 80 C130 82 140 104 136 126 C132 150 110 160 84 160 C56 160 28 148 28 120 Z" fill="#212121"/>
    ${[[34,128],[44,142],[58,152],[74,158],[92,158],[108,154],[122,144]].map(([e,i])=>`<path d="M${e} ${i-6} l-4 12" stroke="#424242" stroke-width="5" stroke-linecap="round"/>`).join("")}
    <path d="M44 104 C60 92 84 92 100 98" stroke="#424242" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M120 98 C128 80 132 62 136 48" stroke="#1e88e5" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="M124 92 C128 82 130 74 132 66" stroke="#8e24aa" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M130 80 C122 92 124 104 132 104 C138 100 136 88 130 80 Z" fill="#e53935"/>
    <path d="M138 80 C140 92 148 98 152 92 C152 86 146 80 138 80 Z" fill="#e53935"/>
    <circle cx="140" cy="42" r="18" fill="#29b6f6"/>
    <path d="M126 34 C124 18 130 6 140 4 C152 6 156 18 152 34 Z" fill="#a1887f"/>
    <path d="M132 30 C132 18 136 10 142 8" stroke="#d7ccc8" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${D(146,42,5,"#ffe082")}
    <path d="M154 42 L178 52 L154 56 Z" fill="#424242"/>`,"secretary-bird":()=>`
    ${N(184)}
    <path d="M98 128 L90 158 L84 182 M114 128 L120 154 L132 180" stroke="#ffab91" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M92 124 L88 152 L96 152 L104 124 Z M108 124 L116 150 L124 148 L116 124 Z" fill="#212121"/>
    <path d="M74 182 h16 M128 180 h14" stroke="#ffab91" stroke-width="4" stroke-linecap="round"/>
    <path d="M66 112 L20 168 L28 174 L78 120 Z" fill="#212121"/>
    <path d="M70 116 L36 172 L42 176 L80 122 Z" fill="#9e9e9e"/>
    <ellipse cx="104" cy="106" rx="42" ry="28" fill="#b0bec5"/>
    <path d="M62 102 C76 84 108 88 120 104 C106 124 76 126 62 102 Z" fill="#212121"/>
    <path d="M126 98 C130 82 134 68 138 54" stroke="#b0bec5" stroke-width="18" fill="none" stroke-linecap="round"/>
    <path d="M124 44 L92 28 M124 50 L88 44 M126 38 L98 16 M128 54 L94 60 M130 36 L112 10" stroke="#212121" stroke-width="5" stroke-linecap="round"/>
    <circle cx="94" cy="28" r="3.5" fill="#212121"/><circle cx="90" cy="44" r="3.5" fill="#212121"/><circle cx="100" cy="17" r="3.5" fill="#212121"/>
    <circle cx="140" cy="48" r="20" fill="#cfd8dc"/>
    <path d="M136 38 C150 30 164 40 162 54 C154 58 142 58 136 52 Z" fill="#ff7043"/>
    ${a(148,44,5)}
    <path d="M158 46 C172 44 180 52 176 60 C170 56 164 56 158 58 Z" fill="#455a64"/>
    ${c(140,60)}`,shoebill:()=>`
    ${b1(184)}
    <path d="M70 146 L66 178 M90 146 L94 178" stroke="#455a64" stroke-width="6" stroke-linecap="round"/>
    <path d="M40 126 L18 150 L36 154 Z" fill="#546e7a"/>
    <ellipse cx="72" cy="120" rx="44" ry="36" fill="#78909c"/>
    <path d="M34 112 C46 92 78 92 92 108 C78 130 50 132 34 112 Z" fill="#607d8b"/>
    <path d="M90 104 C94 92 96 84 98 76" stroke="#78909c" stroke-width="26" fill="none" stroke-linecap="round"/>
    <circle cx="100" cy="62" r="34" fill="#90a4ae"/>
    <path d="M76 40 C78 30 86 28 90 32 C88 36 84 40 76 40 Z" fill="#78909c"/>
    ${P1(102,54,8,"#fff59d")}
    <path d="M114 44 C150 38 182 54 186 76 C184 92 168 104 140 104 C124 104 114 96 110 84 Z" fill="#d7ccc8"/>
    <path d="M114 74 C134 78 160 80 184 78" stroke="#8d6e63" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M176 64 C186 70 188 80 180 90 C178 80 176 72 176 64 Z" fill="#8d6e63"/>
    ${i1([[132,60],[146,58],[158,62],[140,90],[154,92]],3,"#bcaaa4")}`,spoonbill:()=>`
    ${b1(184)}
    <path d="M78 140 L74 182 M98 140 L102 182" stroke="#e57373" stroke-width="5" stroke-linecap="round"/>
    <path d="M44 112 L18 120 L24 100 Z" fill="#f48fb1"/>
    <ellipse cx="82" cy="114" rx="46" ry="32" fill="#f8bbd0"/>
    <path d="M38 104 C52 84 88 84 104 104 C90 126 56 128 38 104 Z" fill="#ec407a"/>
    <path d="M60 116 L84 112" stroke="#d81b60" stroke-width="4" stroke-linecap="round"/>
    <path d="M114 106 C128 94 128 76 118 62" stroke="#fff" stroke-width="20" fill="none" stroke-linecap="round"/>
    <circle cx="122" cy="52" r="22" fill="#fff"/>
    <path d="M114 36 C120 30 134 30 140 38 C132 42 120 42 114 36 Z" fill="#f8bbd0"/>
    ${a(128,48,5)}
    <path d="M140 50 L172 62 L168 70 L138 60 Z" fill="#9e9d24"/>
    <ellipse cx="176" cy="70" rx="13" ry="10" fill="#afb42b" transform="rotate(24 176 70)"/>
    <path d="M144 56 L172 66" stroke="#827717" stroke-width="2"/>
    ${c(124,64)}`,ibis:()=>`
    ${b1(184)}
    <path d="M82 140 L78 182 M100 140 L104 182" stroke="#ef5350" stroke-width="5" stroke-linecap="round"/>
    <path d="M44 106 L16 118 L22 96 Z" fill="#d32f2f"/>
    <path d="M30 104 L16 118 L22 96 Z" fill="#212121"/>
    <ellipse cx="86" cy="112" rx="48" ry="32" fill="#ff5722"/>
    <path d="M40 102 C54 82 92 82 108 102 C92 124 58 126 40 102 Z" fill="#e64a19"/>
    <path d="M42 102 C48 96 54 92 60 90 C56 100 50 106 42 102 Z" fill="#212121"/>
    <path d="M116 104 C128 92 128 76 120 62" stroke="#ff5722" stroke-width="18" fill="none" stroke-linecap="round"/>
    <circle cx="124" cy="52" r="22" fill="#ff5722"/>
    ${D(132,48,5)}
    <path d="M142 48 C164 50 178 66 182 92" stroke="#bf360c" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M176 82 C180 88 182 94 182 98" stroke="#212121" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${c(126,64)}`,egret:()=>`
    ${b1(184)}
    <path d="M82 138 L78 182 M100 138 L104 182" stroke="#212121" stroke-width="5" stroke-linecap="round"/>
    <path d="M70 182 h12 M100 182 h12" stroke="#fdd835" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 104 C40 110 26 126 16 148 M64 110 C44 122 34 138 28 156 M58 100 C36 100 22 110 14 126" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>
    <ellipse cx="84" cy="110" rx="44" ry="30" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M44 104 C58 88 90 88 104 104" stroke="#cfd8dc" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M118 102 C138 90 112 72 116 56 C118 48 122 44 126 42" stroke="#cfd8dc" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="M118 102 C138 90 112 72 116 56 C118 48 122 44 126 42" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round"/>
    <circle cx="130" cy="38" r="20" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M114 30 C100 26 90 30 82 36" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${a(136,34,5)}
    <path d="M146 30 L188 40 L146 46 Z" fill="#fdd835"/>
    ${c(132,50)}`,condor:()=>`
    <path d="M100 96 C80 70 50 62 14 72 L18 80 L12 88 L22 94 L16 102 L28 106 L24 114 C50 112 76 112 96 122 Z" fill="#212121"/>
    <path d="M100 96 C120 70 150 62 186 72 L182 80 L188 88 L178 94 L184 102 L172 106 L176 114 C150 112 124 112 104 122 Z" fill="#212121"/>
    <path d="M90 104 C70 92 48 88 30 92 C48 98 68 104 84 114 Z" fill="#eceff1"/>
    <path d="M110 104 C130 92 152 88 170 92 C152 98 132 104 116 114 Z" fill="#eceff1"/>
    <path d="M84 120 L80 164 L100 156 L120 164 L116 120 Z" fill="#212121"/>
    <ellipse cx="100" cy="114" rx="24" ry="30" fill="#263238"/>
    <ellipse cx="100" cy="86" rx="26" ry="12" fill="#fff"/>
    <circle cx="100" cy="64" r="22" fill="#d39486"/>
    <path d="M92 44 C94 36 106 36 108 44 C106 48 94 48 92 44 Z" fill="#c62828"/>
    ${a(92,62,5)}${a(108,62,5)}
    <path d="M94 72 L106 72 L100 86 Z" fill="#424242"/>
    <path d="M96 72 L104 72 L100 80 Z" fill="#fafafa"/>
    ${c(84,74)}${c(116,74)}`,"blue-jay":()=>`
    ${R(170)}
    ${q(90,108,150,168,"#37474f")}
    <path d="M56 116 L16 140 L26 154 L66 130 Z" fill="#1e88e5"/>
    <path d="M26 142 L22 146 L28 152 L34 148 Z M36 136 L32 142 L40 146 L44 140 Z" fill="#fff"/>
    <path d="M24 146 l8 -6 M34 140 l8 -6" stroke="#212121" stroke-width="2.5"/>
    <ellipse cx="98" cy="118" rx="52" ry="38" fill="#eceff1"/>
    <path d="M46 116 C50 88 88 80 112 94 C106 120 84 136 58 138 C48 132 44 124 46 116 Z" fill="#1e88e5"/>
    <path d="M56 112 l10 -4 M64 124 l12 -6 M78 104 l10 -4" stroke="#212121" stroke-width="3" stroke-linecap="round"/>
    <path d="M60 118 l8 -3 M70 130 l10 -5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <circle cx="126" cy="78" r="32" fill="#eceff1"/>
    <path d="M94 74 C96 50 110 34 104 14 C122 22 136 34 140 48 C150 48 158 56 160 68 C140 62 116 64 94 74 Z" fill="#1e88e5"/>
    <path d="M100 88 C110 108 134 114 156 96" stroke="#212121" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M152 68 C156 72 156 80 150 82" stroke="#212121" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${a(138,72,6)}
    <path d="M158 72 L178 80 L158 86 Z" fill="#212121"/>
    ${c(134,92)}`,cardinal:()=>`
    ${R(170)}
    ${q(90,108,150,168,"#8d6e63")}
    <path d="M56 118 L16 140 L26 154 L66 132 Z" fill="#c62828"/>
    <ellipse cx="98" cy="118" rx="52" ry="38" fill="#e53935"/>
    <path d="M46 116 C50 90 86 82 110 96 C104 120 84 136 58 138 C48 132 44 124 46 116 Z" fill="#c62828"/>
    <path d="M58 110 C70 104 84 102 96 104" stroke="#b71c1c" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="126" cy="78" r="32" fill="#e53935"/>
    <path d="M96 74 C98 52 104 30 96 14 C118 24 134 40 140 52 C122 52 106 60 96 74 Z" fill="#e53935"/>
    <path d="M140 66 C152 60 164 66 168 76 C166 92 152 102 136 98 C132 88 132 74 140 66 Z" fill="#212121"/>
    ${D(140,72,5,"#e53935")}
    <path d="M152 70 L176 80 L152 92 Z" fill="#ff8a65"/>
    <path d="M152 81 L176 80" stroke="#e64a19" stroke-width="2"/>`,kakapo:()=>`
    ${N()}
    <path d="M82 166 v12 M118 166 v12 M74 178 h18 M110 178 h18" stroke="#90a4ae" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="100" cy="122" rx="66" ry="54" fill="#7cb342"/>
    ${[[54,112],[64,132],[52,150],[148,112],[138,132],[150,150],[80,160],[120,160]].map(([e,i])=>`<path d="M${e-8} ${i} Q${e} ${i+6} ${e+8} ${i}" stroke="#33691e" stroke-width="3" fill="none" stroke-linecap="round"/>`).join("")}
    <path d="M70 144 C80 172 120 172 130 144 C122 132 78 132 70 144 Z" fill="#c0ca33"/>
    <circle cx="100" cy="72" r="52" fill="#7cb342"/>
    ${[[60,46],[76,30],[100,24],[124,30],[140,46]].map(([e,i])=>`<path d="M${e-8} ${i} Q${e} ${i+6} ${e+8} ${i}" stroke="#33691e" stroke-width="3" fill="none" stroke-linecap="round"/>`).join("")}
    <ellipse cx="100" cy="82" rx="42" ry="34" fill="#d4e157"/>
    <path d="M64 88 l-14 4 M64 96 l-14 8 M136 88 l14 4 M136 96 l14 8" stroke="#afb42b" stroke-width="3" stroke-linecap="round"/>
    ${D(80,74,7,"#827717")}${D(120,74,7,"#827717")}
    <path d="M90 84 C90 76 110 76 110 84 C110 98 104 108 100 110 C96 108 90 98 90 84 Z" fill="#eceff1"/>
    <path d="M94 84 C98 82 102 82 106 84" stroke="#b0bec5" stroke-width="2" fill="none"/>
    ${c(74,96)}${c(126,96)}`,hoopoe:()=>`
    ${N()}
    ${n1(90,108,150,178,"#616161",4)}
    <path d="M52 112 L16 120 L24 136 L60 124 Z" fill="#212121"/>
    <path d="M24 120 l4 14 M36 118 l4 12" stroke="#fff" stroke-width="5"/>
    <ellipse cx="96" cy="120" rx="50" ry="34" fill="#ffab76"/>
    <path d="M46 112 C54 90 92 88 112 102 C102 124 80 134 56 134 C48 128 44 120 46 112 Z" fill="#212121"/>
    <path d="M58 100 L64 130 M74 94 L80 130 M90 94 L94 126 M104 98 L106 116" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <circle cx="126" cy="78" r="28" fill="#ffab76"/>
    ${[-62,-40,-18,4,26].map((e,i)=>`<g transform="rotate(${e} 118 66)"><path d="M118 66 C110 50 110 ${30-i} 118 ${18-i%2*4} C126 ${30-i} 126 50 118 66 Z" fill="#ff8a50"/><path d="M118 ${18-i%2*4} C114 24 114 28 113 32 L123 32 C122 28 122 24 118 ${18-i%2*4} Z" fill="#212121"/><path d="M113 34 L123 34" stroke="#fff" stroke-width="3"/></g>`).join("")}
    ${a(134,76,6)}
    <path d="M150 78 C166 80 180 90 186 104" stroke="#424242" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${c(130,94)}`,"bee-eater":()=>`
    ${R(170)}
    ${q(88,104,152,168,"#5d4037")}
    <path d="M60 122 L16 140 L20 148 L62 132 Z" fill="#43a047"/>
    <path d="M40 132 L8 146 L10 152 L42 140 Z" fill="#2e7d32"/>
    <ellipse cx="96" cy="122" rx="50" ry="34" fill="#26c6da"/>
    <path d="M46 116 C52 92 88 86 110 100 C100 124 80 134 56 136 C48 130 44 124 46 116 Z" fill="#43a047"/>
    <path d="M58 106 C72 96 92 94 104 100 C94 108 76 110 58 106 Z" fill="#a1887f"/>
    <path d="M66 112 C80 106 96 106 106 110" stroke="#1e88e5" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="126" cy="78" r="30" fill="#26c6da"/>
    <path d="M98 74 C98 52 116 44 132 46 C146 48 154 58 156 68 C136 64 114 66 98 74 Z" fill="#8d4e2a"/>
    <path d="M108 86 C116 104 138 108 154 96 C150 86 134 84 120 84 Z" fill="#fdd835"/>
    <path d="M110 92 C122 104 140 106 154 96" stroke="#212121" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M110 74 C126 68 146 70 158 76 L156 82 C142 80 124 80 110 82 Z" fill="#212121"/>
    <path d="M100 60 C110 56 120 56 128 58" stroke="#fdd835" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${D(136,76,5,"#e53935")}
    <path d="M156 74 C168 74 180 80 186 90 C176 86 166 84 156 84 Z" fill="#212121"/>
    <ellipse cx="184" cy="88" rx="7" ry="5" fill="#fdd835"/>
    <path d="M181 84 v8 M186 84 v8" stroke="#212121" stroke-width="2"/>
    <ellipse cx="182" cy="81" rx="4" ry="3" fill="#e3f2fd"/>`,"blue-footed-booby":()=>`
    <path d="M24 176 C30 158 60 154 100 154 C140 154 170 158 176 176 Z" fill="#a1887f"/>
    <path d="M84 140 L80 156 M110 140 L124 146" stroke="#29b6f6" stroke-width="8" stroke-linecap="round"/>
    <path d="M56 160 C58 146 76 144 92 150 L94 162 C80 166 66 166 56 160 Z" fill="#29b6f6"/>
    <path d="M118 150 C124 132 144 126 156 132 L152 144 C144 142 134 146 128 156 Z" fill="#29b6f6"/>
    <path d="M64 160 l6 -8 M74 162 l4 -10 M84 162 l2 -10 M128 150 l10 -8 M134 152 l12 -6 M126 144 l8 -10" stroke="#0288d1" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M58 104 L22 106 L30 90 Z" fill="#5d4037"/>
    <ellipse cx="96" cy="110" rx="42" ry="40" fill="#fff"/>
    <path d="M56 96 C60 74 88 68 104 82 C98 110 82 128 60 128 C54 118 54 106 56 96 Z" fill="#795548"/>
    <path d="M62 92 C72 88 84 88 94 92 M64 104 C74 100 84 100 92 104" stroke="#5d4037" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="114" cy="56" r="28" fill="#efebe9"/>
    ${[[100,44],[108,38],[118,36],[96,54],[104,62]].map(([e,i])=>`<path d="M${e} ${i} l4 3" stroke="#a1887f" stroke-width="2.5" stroke-linecap="round"/>`).join("")}
    ${P1(124,52,7,"#fff176")}
    <path d="M134 50 L172 64 L134 70 Z" fill="#78909c"/>
    ${c(120,70)}`,waxwing:()=>`
    ${R(170)}
    <path d="M150 166 v14" stroke="#5d4037" stroke-width="3"/>
    ${i1([[146,184],[156,182],[150,190]],6,"#e53935")}
    ${q(86,104,150,168,"#37474f")}
    <path d="M56 116 L20 128 L26 152 L60 132 Z" fill="#78909c"/>
    <path d="M20 128 L28 126 L34 148 L26 152 Z" fill="#fdd835"/>
    <ellipse cx="96" cy="120" rx="50" ry="36" fill="#d7a88a"/>
    <path d="M46 116 C52 92 88 86 110 100 C100 124 80 134 56 136 C48 130 44 124 46 116 Z" fill="#78909c"/>
    <path d="M60 120 L96 106" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <path d="M56 126 L88 116" stroke="#fdd835" stroke-width="4" stroke-linecap="round"/>
    ${i1([[64,112],[74,108],[84,104]],3.5,"#e53935")}
    <circle cx="126" cy="80" r="30" fill="#d7a88a"/>
    <path d="M110 58 C106 40 92 30 74 28 C88 40 92 52 100 64 Z" fill="#c48a6a"/>
    <path d="M100 66 C102 46 118 36 134 48 C124 52 110 58 100 66 Z" fill="#c48a6a"/>
    <path d="M108 72 C124 66 146 68 160 76 L156 86 C142 82 124 82 108 82 Z" fill="#212121"/>
    <path d="M136 92 C144 90 152 92 156 98 C150 106 138 106 134 98 Z" fill="#212121"/>
    ${D(138,76,5,"#d7a88a")}
    <path d="M156 76 L172 82 L156 88 Z" fill="#212121"/>`},Fe={sun:e=>`
    <defs>${w(e,"#fff59a","#ffb300")}</defs>
    <g class="spin" style="transform-origin:100px 100px">
      ${Array.from({length:12},(i,t)=>{const l=t%2?"#ff9800":"#ffc107";return`<path d="M100 8 L114 40 L86 40 Z" fill="${l}" stroke="${l}" stroke-width="6" stroke-linejoin="round" transform="rotate(${t*30} 100 100)"/>`}).join("")}
    </g>
    <circle cx="100" cy="100" r="56" fill="url(#g${e})"/>
    <circle cx="100" cy="100" r="56" fill="none" stroke="#ff9800" stroke-width="4" opacity=".6"/>
    ${$}`,mercury:e=>`
    <defs>${w(e,"#d6ccc2","#8d7f74")}</defs>
    <circle cx="100" cy="100" r="58" fill="url(#g${e})"/>
    <circle cx="80" cy="118" r="12" fill="#7a6d63" opacity=".55"/>
    <circle cx="124" cy="84" r="9" fill="#7a6d63" opacity=".5"/>
    <circle cx="118" cy="128" r="6" fill="#7a6d63" opacity=".5"/>
    <circle cx="90" cy="80" r="5" fill="#7a6d63" opacity=".45"/>
    <circle cx="140" cy="110" r="5" fill="#7a6d63" opacity=".45"/>
    ${$}`,venus:e=>`
    <defs>${w(e,"#fff3c4","#e0a84f")}
      <clipPath id="c${e}"><circle cx="100" cy="100" r="66"/></clipPath></defs>
    <circle cx="100" cy="100" r="66" fill="url(#g${e})"/>
    <g clip-path="url(#c${e})" fill="none" stroke="#fff6dc" stroke-width="9" stroke-linecap="round" opacity=".7">
      <path d="M30 78 Q70 60 100 80 T170 74"/>
      <path d="M30 112 Q66 96 104 114 T172 108"/>
      <path d="M44 144 Q80 130 112 146 T168 140"/>
    </g>
    ${$}`,earth:e=>`
    <defs>${w(e,"#7fd3ff","#1e6fd9")}
      <clipPath id="c${e}"><circle cx="100" cy="100" r="68"/></clipPath></defs>
    <circle cx="100" cy="100" r="68" fill="url(#g${e})"/>
    <g clip-path="url(#c${e})">
      <path d="M52 64 C66 48 92 52 96 68 C100 82 84 86 88 100 C92 116 74 128 62 116 C50 104 58 92 48 84 C40 76 44 70 52 64 Z" fill="#4caf50"/>
      <path d="M118 96 C130 84 152 90 158 104 C164 120 150 140 134 146 C120 150 116 134 122 124 C126 114 110 106 118 96 Z" fill="#43a047"/>
      <path d="M110 46 C120 40 136 44 138 54 C134 60 120 60 110 56 Z" fill="#66bb6a"/>
      <path d="M40 132 Q70 124 96 140" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" opacity=".85"/>
      <path d="M112 72 Q136 62 160 74" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".85"/>
      <ellipse cx="100" cy="34" rx="34" ry="8" fill="#fff" opacity=".9"/>
    </g>
    ${$}`,moon:e=>`
    <defs>${w(e,"#f4f4f8","#a9acbd")}</defs>
    <circle cx="100" cy="100" r="62" fill="url(#g${e})"/>
    <circle cx="78" cy="88" r="14" fill="#9a9db0" opacity=".55"/>
    <circle cx="122" cy="118" r="18" fill="#9a9db0" opacity=".5"/>
    <circle cx="126" cy="74" r="8" fill="#9a9db0" opacity=".5"/>
    <circle cx="84" cy="132" r="7" fill="#9a9db0" opacity=".5"/>
    <circle cx="100" cy="104" r="4" fill="#9a9db0" opacity=".5"/>
    ${$}`,mars:e=>`
    <defs>${w(e,"#ff9b6b","#c1440e")}
      <clipPath id="c${e}"><circle cx="100" cy="100" r="62"/></clipPath></defs>
    <circle cx="100" cy="100" r="62" fill="url(#g${e})"/>
    <g clip-path="url(#c${e})">
      <ellipse cx="100" cy="40" rx="30" ry="10" fill="#fff"/>
      <path d="M58 98 C76 88 96 104 116 96 C130 90 146 98 150 108 C136 116 120 108 104 116 C86 124 68 112 58 98 Z" fill="#a8380c" opacity=".7"/>
      <circle cx="80" cy="134" r="9" fill="#a8380c" opacity=".55"/>
      <circle cx="132" cy="70" r="6" fill="#a8380c" opacity=".5"/>
    </g>
    ${$}`,jupiter:e=>`
    <defs>${w(e,"#ffe6c7","#c98a4b")}
      <clipPath id="c${e}"><circle cx="100" cy="100" r="74"/></clipPath></defs>
    <circle cx="100" cy="100" r="74" fill="url(#g${e})"/>
    <g clip-path="url(#c${e})">
      <rect x="20" y="52" width="160" height="12" fill="#d9925a" opacity=".8"/>
      <rect x="20" y="76" width="160" height="16" fill="#f3d2a6"/>
      <rect x="20" y="98" width="160" height="12" fill="#b8703c" opacity=".8"/>
      <rect x="20" y="120" width="160" height="14" fill="#e8b27d"/>
      <rect x="20" y="142" width="160" height="10" fill="#c07a45" opacity=".8"/>
      <ellipse cx="128" cy="126" rx="18" ry="11" fill="#d8482f"/>
      <ellipse cx="128" cy="126" rx="10" ry="5" fill="#ef7a5c"/>
    </g>
    ${$}`,saturn:e=>`
    <defs>${w(e,"#fff3c0","#d4a44a")}</defs>
    <g transform="rotate(-18 100 100)">
      <path d="M18 100 A82 24 0 0 1 182 100" fill="none" stroke="#c9a15b" stroke-width="12"/>
      <path d="M30 100 A70 18 0 0 1 170 100" fill="none" stroke="#efd99a" stroke-width="6"/>
      <circle cx="100" cy="100" r="52" fill="url(#g${e})"/>
      <path d="M52 86 Q100 78 148 86" stroke="#e5be6f" stroke-width="8" fill="none" opacity=".7"/>
      <path d="M50 108 Q100 116 150 108" stroke="#e5be6f" stroke-width="8" fill="none" opacity=".7"/>
      <path d="M18 100 A82 24 0 0 0 182 100" fill="none" stroke="#c9a15b" stroke-width="12"/>
      <path d="M30 100 A70 18 0 0 0 170 100" fill="none" stroke="#efd99a" stroke-width="6"/>
    </g>
    ${$}`,uranus:e=>`
    <defs>${w(e,"#d9fffb","#4fc3c7")}</defs>
    <g transform="rotate(-8 100 100)">
      <path d="M100 16 A14 84 0 0 0 100 184" fill="none" stroke="#a7e6e2" stroke-width="6"/>
      <circle cx="100" cy="100" r="58" fill="url(#g${e})"/>
      <path d="M100 16 A14 84 0 0 1 100 184" fill="none" stroke="#a7e6e2" stroke-width="6"/>
    </g>
    ${$}`,neptune:e=>`
    <defs>${w(e,"#8fb4ff","#2442b8")}
      <clipPath id="c${e}"><circle cx="100" cy="100" r="60"/></clipPath></defs>
    <circle cx="100" cy="100" r="60" fill="url(#g${e})"/>
    <g clip-path="url(#c${e})">
      <path d="M50 80 Q100 70 150 80" stroke="#c7d7ff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".7"/>
      <path d="M60 124 Q100 116 140 126" stroke="#c7d7ff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".6"/>
      <ellipse cx="82" cy="104" rx="14" ry="8" fill="#1a2f86"/>
      <path d="M96 98 Q110 94 120 100" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
    </g>
    ${$}`,whale:()=>`
    <path d="M118 66 Q114 44 102 36 M118 66 Q122 42 136 34" stroke="#7cc4ff" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="98" cy="30" r="5" fill="#7cc4ff"/><circle cx="140" cy="28" r="5" fill="#7cc4ff"/>
    <path d="M56 118 C44 108 30 100 20 80 C34 84 42 88 46 94 C42 82 46 72 54 64 C60 84 62 100 64 114 Z" fill="#3b7dd0"/>
    <path d="M48 118 C48 84 80 70 116 70 C152 70 178 92 178 120 C178 146 150 158 112 158 C78 158 52 146 48 118 Z" fill="#4a90e2"/>
    <path d="M70 136 C96 152 146 152 174 132 C164 150 140 158 112 158 C88 158 74 150 70 136 Z" fill="#cfe3fb"/>
    <path d="M100 138 Q92 154 78 158 Q96 160 112 146 Z" fill="#3b7dd0"/>
    ${a(142,108)}${k(158,124,10)}${c(150,128)}`,octopus:()=>`
    ${Array.from({length:6},(e,i)=>{const t=58+i*16.8,l=i<3?-1:1;return`<path d="M${t} 108 q${l*-8} 30 ${l*6} 46 q${l*8} 10 ${l*-2} 16" stroke="#ec5f8c" stroke-width="14" fill="none" stroke-linecap="round"/>`}).join("")}
    <path d="M50 112 C46 50 154 50 150 112 C140 124 60 124 50 112 Z" fill="#f06292"/>
    <circle cx="78" cy="64" r="7" fill="#f8a5c2"/><circle cx="124" cy="58" r="5" fill="#f8a5c2"/><circle cx="132" cy="80" r="4" fill="#f8a5c2"/>
    ${a(84,90,8)}${a(116,90,8)}${k(100,104,8)}${c(70,104)}${c(130,104)}`,shark:()=>`
    <path d="M44 110 L14 72 L24 110 L12 146 Z" fill="#6c879c"/>
    <path d="M94 84 L112 44 L132 82 Z" fill="#6c879c"/>
    <path d="M32 110 C62 80 132 72 178 104 C182 108 182 112 178 114 C132 136 62 138 32 110 Z" fill="#7f9bb0"/>
    <path d="M72 120 C112 132 152 128 178 114 C134 138 96 138 72 120 Z" fill="#eef4f7"/>
    <path d="M110 124 L96 152 L130 126 Z" fill="#6c879c"/>
    <path d="M126 100 v14 M134 98 v16 M142 98 v14" stroke="#5d7689" stroke-width="3" stroke-linecap="round"/>
    ${a(156,100,6)}
    <path d="M150 116 Q162 122 174 114" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>`,turtle:()=>`
    <path d="M40 120 L24 116 L40 110 Z" fill="#8bc34a"/>
    <ellipse cx="66" cy="136" rx="16" ry="11" fill="#9ccc65"/><ellipse cx="134" cy="136" rx="16" ry="11" fill="#9ccc65"/>
    <path d="M150 112 C156 100 160 96 166 94" stroke="#9ccc65" stroke-width="18" stroke-linecap="round"/>
    <circle cx="170" cy="92" r="20" fill="#9ccc65"/>
    <path d="M44 122 C44 66 156 66 156 122 Z" fill="#5f9e45"/>
    <path d="M80 94 L100 82 L120 94 L118 114 L82 114 Z" fill="#8bc34a"/>
    <path d="M58 112 C58 98 66 90 74 86 L78 112 Z M142 112 C142 98 134 90 126 86 L122 112 Z" fill="#8bc34a"/>
    <rect x="38" y="114" width="124" height="14" rx="7" fill="#4e8a3a"/>
    ${a(176,86,5)}${k(176,100,6)}`,jellyfish:e=>`
    <defs><linearGradient id="g${e}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d7bfff"/><stop offset="1" stop-color="#9c6ade"/></linearGradient></defs>
    ${[62,81,100,119,138].map((i,t)=>`<path d="M${i} 104 q${t%2?9:-9} 14 0 28 q${t%2?-9:9} 14 0 28 q${t%2?9:-9} 10 0 20" stroke="#b388ff" stroke-width="6" fill="none" stroke-linecap="round"/>`).join("")}
    <path d="M44 104 C44 46 156 46 156 104 Q142 114 128 104 Q114 114 100 104 Q86 114 72 104 Q58 114 44 104 Z" fill="url(#g${e})"/>
    <ellipse cx="76" cy="66" rx="12" ry="7" fill="#fff" opacity=".45" transform="rotate(-30 76 66)"/>
    ${a(84,84,7)}${a(116,84,7)}${k(100,94,7)}${c(72,96)}${c(128,96)}`,crab:()=>{const e=`<path d="M60 112 L44 98" stroke="#f4511e" stroke-width="10" stroke-linecap="round"/>
      <path d="M36 92 L54.8 85.2 A20 20 0 1 1 42.8 73.2 Z" fill="#ff7043" transform="rotate(10 36 92)"/>`,i='<path d="M58 124 L30 132 M60 134 L34 148 M66 142 L44 162" stroke="#f4511e" stroke-width="7" stroke-linecap="round"/>',t=l=>`${l}<g transform="translate(200 0) scale(-1 1)">${l}</g>`;return`
    ${t(e)}${t(i)}
    <path d="M86 98 L80 66 M114 98 L120 66" stroke="#f4511e" stroke-width="6" stroke-linecap="round"/>
    <circle cx="80" cy="62" r="11" fill="#fff"/><circle cx="120" cy="62" r="11" fill="#fff"/>
    ${a(80,63,6)}${a(120,63,6)}
    <ellipse cx="100" cy="122" rx="50" ry="34" fill="#ff7043"/>
    <ellipse cx="86" cy="108" rx="14" ry="7" fill="#ffab91" opacity=".7"/>
    ${k(100,126,10)}${c(76,128)}${c(124,128)}`},starfish:()=>`
    <polygon points="${O(10,100,106,[78,34])}" fill="#ffb74d" stroke="#ffb74d" stroke-width="16" stroke-linejoin="round"/>
    <polygon points="${O(10,100,106,[78,34])}" fill="none" stroke="#fb8c00" stroke-width="3" stroke-linejoin="round" opacity=".5"/>
    ${[[100,52],[150,92],[132,148],[68,148],[50,92]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="4" fill="#fff3e0"/>`).join("")}
    ${a(88,100,6)}${a(112,100,6)}${k(100,114,8)}${c(80,116)}${c(120,116)}`,seahorse:()=>`<g transform="translate(-20 -24) scale(1.2)">
    <path d="M96 138 C90 166 112 182 128 170 C140 160 130 144 116 150" stroke="#ffa726" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M78 96 C60 88 58 112 74 116 Z" fill="#ffcc80"/>
    <ellipse cx="102" cy="106" rx="26" ry="38" fill="#ffa726" transform="rotate(-10 102 106)"/>
    <path d="M110 80 C124 92 128 116 116 136" stroke="#ffe0b2" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M114 96 h10 M116 108 h10 M114 120 h10" stroke="#ffa726" stroke-width="3" stroke-linecap="round"/>
    <path d="M94 42 L98 26 L106 38 L112 24 L116 40 Z" fill="#fb8c00"/>
    <rect x="118" y="52" width="40" height="14" rx="7" fill="#ffa726"/>
    <circle cx="108" cy="60" r="24" fill="#ffa726"/>
    ${a(112,54,6)}${c(118,68)}</g>`,dolphin:()=>`
    <path d="M30 168 Q50 158 70 168 T110 168 T150 168 T190 168" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M44 100 C30 92 18 80 14 66 C26 72 36 74 42 72 C38 60 40 52 46 46 C52 60 56 76 58 92 Z" fill="#3d84c6"/>
    <path d="M92 70 C96 50 108 38 122 34 C116 48 116 60 120 72 Z" fill="#3d84c6"/>
    <path d="M44 100 C56 72 96 62 132 70 C154 74 168 86 172 98 L192 104 C190 112 180 114 170 112 C156 130 120 140 88 134 C64 128 48 116 44 100 Z" fill="#4f9be0"/>
    <path d="M64 118 C92 132 140 132 170 112 C156 130 120 140 88 134 C76 131 68 126 64 118 Z" fill="#d9ebfb"/>
    <path d="M102 128 Q94 146 80 152 Q100 152 116 132 Z" fill="#3d84c6"/>
    ${a(150,94,6)}
    <path d="M172 106 Q182 110 190 106" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${c(158,108)}`,clownfish:()=>`
    <path d="M52 100 L18 70 Q26 100 18 130 Z" fill="#ff8a1e" stroke="#222" stroke-width="3" stroke-linejoin="round"/>
    <path d="M86 62 Q110 36 134 66 Z M90 138 Q112 160 128 136 Z" fill="#ff8a1e" stroke="#222" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="108" cy="100" rx="64" ry="42" fill="#ff8a1e"/>
    <path d="M68 66 C60 86 60 114 68 134 L84 140 C76 116 76 84 84 60 Z" fill="#fff" stroke="#222" stroke-width="3"/>
    <path d="M114 58 C104 82 104 118 114 142 L130 140 C120 116 120 84 130 60 Z" fill="#fff" stroke="#222" stroke-width="3"/>
    <ellipse cx="108" cy="100" rx="64" ry="42" fill="none" stroke="#222" stroke-width="3"/>
    ${a(148,90,8)}${k(150,110,8)}${c(140,112)}`,seal:()=>`
    <path d="M24 170 Q44 160 64 170 T104 170 T144 170 T184 170" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M40 150 L14 134 L22 160 Z" fill="#78909c"/>
    <path d="M36 156 C40 120 80 104 112 96 C126 70 126 50 132 44 C150 38 172 52 168 74 C164 98 150 140 128 156 C100 162 60 164 36 156 Z" fill="#90a4ae"/>
    <path d="M100 150 C96 132 106 124 116 128 C116 140 112 150 100 150 Z" fill="#78909c"/>
    <ellipse cx="158" cy="76" rx="14" ry="10" fill="#cfd8dc"/>
    <ellipse cx="166" cy="70" rx="5" ry="4" fill="#222"/>
    <path d="M150 78 l-20 -4 M150 82 l-20 2 M172 80 l14 -4 M172 84 l14 2" stroke="#546e7a" stroke-width="2" stroke-linecap="round"/>
    ${a(140,58,7)}${a(160,54,6)}${c(140,78)}
    <circle cx="166" cy="30" r="14" fill="#e53935"/><path d="M156 22 Q166 30 176 22" stroke="#fff" stroke-width="3" fill="none"/>`,lobster:()=>{const e=`<path d="M74 100 L52 70" stroke="#d84315" stroke-width="9" stroke-linecap="round"/>
      <path d="M52 72 C30 70 22 46 34 30 C40 44 48 50 58 50 C54 40 56 32 62 26 C72 40 70 62 52 72 Z" fill="#f4511e"/>`,i='<path d="M80 116 L56 122 M80 128 L56 138 M82 140 L60 154" stroke="#d84315" stroke-width="5" stroke-linecap="round"/>',t=l=>`${l}<g transform="translate(200 0) scale(-1 1)">${l}</g>`;return`
    ${t(e)}${t(i)}
    <path d="M90 78 Q70 40 40 22 M110 78 Q130 40 160 22" stroke="#d84315" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M84 160 L66 186 L100 178 L134 186 L116 160 Z" fill="#f4511e"/>
    <ellipse cx="100" cy="152" rx="18" ry="14" fill="#ff7043"/>
    <ellipse cx="100" cy="132" rx="22" ry="14" fill="#ff7043"/>
    <ellipse cx="100" cy="104" rx="28" ry="32" fill="#ff7043"/>
    <path d="M80 132 h40 M82 150 h36" stroke="#d84315" stroke-width="3" stroke-linecap="round"/>
    ${a(90,92,6)}${a(110,92,6)}${k(100,108,7)}${c(82,112)}${c(118,112)}`},owl:()=>`
    <path d="M58 64 L60 30 L84 54 Z M142 64 L140 30 L116 54 Z" fill="#6d4c41"/>
    <ellipse cx="100" cy="112" rx="56" ry="64" fill="#8d6e63"/>
    <ellipse cx="54" cy="122" rx="14" ry="34" fill="#6d4c41" transform="rotate(10 54 122)"/>
    <ellipse cx="146" cy="122" rx="14" ry="34" fill="#6d4c41" transform="rotate(-10 146 122)"/>
    <ellipse cx="100" cy="136" rx="34" ry="36" fill="#d7ccc8"/>
    <path d="M84 128 l6 6 l6 -6 M104 128 l6 6 l6 -6 M94 144 l6 6 l6 -6 M84 158 l6 6 l6 -6 M104 158 l6 6 l6 -6" stroke="#a1887f" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="78" cy="90" r="22" fill="#fff" stroke="#ffb74d" stroke-width="5"/>
    <circle cx="122" cy="90" r="22" fill="#fff" stroke="#ffb74d" stroke-width="5"/>
    ${a(80,92,11)}${a(120,92,11)}
    <path d="M92 108 L108 108 L100 124 Z" fill="#ffa000"/>
    <path d="M80 174 v8 M88 174 v8 M112 174 v8 M120 174 v8" stroke="#ffa000" stroke-width="5" stroke-linecap="round"/>`,penguin:()=>`
    <ellipse cx="82" cy="178" rx="16" ry="7" fill="#ff9800"/><ellipse cx="118" cy="178" rx="16" ry="7" fill="#ff9800"/>
    <ellipse cx="48" cy="118" rx="12" ry="36" fill="#263238" transform="rotate(20 48 118)"/>
    <ellipse cx="152" cy="118" rx="12" ry="36" fill="#263238" transform="rotate(-20 152 118)"/>
    <ellipse cx="100" cy="110" rx="52" ry="68" fill="#37474f"/>
    <ellipse cx="100" cy="130" rx="36" ry="46" fill="#fff"/>
    <circle cx="86" cy="80" r="18" fill="#fff"/><circle cx="114" cy="80" r="18" fill="#fff"/>
    ${a(88,78,6)}${a(112,78,6)}
    <path d="M90 92 L110 92 L100 106 Z" fill="#ff9800"/>
    ${c(76,96)}${c(124,96)}`,flamingo:()=>`
    <path d="M94 118 L94 184 M106 118 L118 150 L96 154" stroke="#f48fb1" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M118 92 C142 80 140 60 124 54 C108 48 110 30 126 28" stroke="#f06292" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M52 92 C52 70 90 66 118 80 C134 90 130 116 104 120 C78 124 52 114 52 92 Z" fill="#f06292"/>
    <path d="M64 96 C78 84 102 86 114 98 C100 110 78 110 64 96 Z" fill="#ec407a"/>
    <path d="M52 92 L36 84 L44 100 Z" fill="#ec407a"/>
    <circle cx="130" cy="32" r="14" fill="#f06292"/>
    <path d="M136 24 L160 34 L154 50 C150 44 146 40 136 40 Z" fill="#fff"/>
    <path d="M154 38 L160 34 L154 50 Z" fill="#222"/>
    ${a(132,28,4)}`,parrot:()=>`
    <path d="M30 168 L170 160" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>
    <path d="M92 150 L82 196 L100 196 L108 150 Z" fill="#1e88e5"/>
    <path d="M100 30 C136 30 140 70 134 104 C130 136 120 160 100 160 C74 160 64 132 66 100 C68 64 74 30 100 30 Z" fill="#e53935"/>
    <path d="M70 92 C64 120 76 152 98 150 C96 124 88 102 70 92 Z" fill="#1e88e5"/>
    <path d="M70 92 C74 104 84 112 92 118 C86 104 80 96 70 92 Z" fill="#fdd835"/>
    <circle cx="112" cy="64" r="15" fill="#fff"/>
    ${a(114,64,6)}
    <path d="M126 64 C148 62 156 86 140 102 C138 90 130 82 122 84 Z" fill="#fff3e0"/>
    <path d="M124 84 C132 82 138 90 140 102 C130 100 124 94 124 84 Z" fill="#424242"/>
    <path d="M88 160 v8 M110 160 v8" stroke="#757575" stroke-width="6" stroke-linecap="round"/>`,duck:()=>`
    <path d="M30 172 Q50 162 70 172 T110 172 T150 172 T190 172" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M44 126 L24 110 L40 136 Z" fill="#fbc02d"/>
    <ellipse cx="96" cy="134" rx="58" ry="36" fill="#ffd54f"/>
    <path d="M70 126 C84 140 110 144 124 132" stroke="#fbc02d" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="124" cy="80" r="32" fill="#ffd54f"/>
    <ellipse cx="160" cy="88" rx="20" ry="8" fill="#ff9800"/>
    <path d="M142 90 Q160 94 178 88" stroke="#e65100" stroke-width="3" fill="none"/>
    ${a(132,72,6)}${c(130,92)}`,swan:()=>`
    <path d="M24 170 Q44 160 64 170 T104 170 T144 170 T184 170" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M128 120 C152 102 150 72 132 62 C116 54 120 34 138 34" stroke="#cfd8dc" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="M36 128 C36 98 90 94 120 110 C132 116 150 118 162 108 C166 140 132 158 98 158 C64 158 36 150 36 128 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M128 120 C152 102 150 72 132 62 C116 54 120 34 138 34" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M60 124 C80 112 108 116 126 130 C104 134 80 134 60 124 Z" fill="#eceff1"/>
    <circle cx="140" cy="36" r="13" fill="#fff"/>
    <path d="M146 30 L168 40 L146 46 Z" fill="#ff7043"/>
    <path d="M144 30 L150 30 L150 44 L144 44 Z" fill="#222"/>
    ${a(138,32,4)}`,toucan:()=>`
    <path d="M30 168 L170 164" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>
    <path d="M70 150 L62 192 L86 192 L90 150 Z" fill="#263238"/>
    <ellipse cx="82" cy="110" rx="38" ry="56" fill="#263238"/>
    <ellipse cx="96" cy="88" rx="20" ry="22" fill="#fff59d"/>
    <path d="M70 152 C80 160 94 158 100 150" stroke="#e53935" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="86" cy="64" r="11" fill="#64b5f6"/>
    ${a(86,64,5)}
    <path d="M100 56 C138 48 178 58 186 72 C172 90 132 90 102 82 Z" fill="#ff9800"/>
    <path d="M100 56 C138 48 178 58 186 72 C160 64 128 62 102 66 Z" fill="#fdd835"/>
    <path d="M176 64 C182 66 185 69 186 72 C182 77 178 80 172 82 Z" fill="#e53935"/>
    <path d="M78 164 v8 M94 164 v8" stroke="#64b5f6" stroke-width="6" stroke-linecap="round"/>`,peacock:()=>`
    ${Array.from({length:9},(i,t)=>`<g transform="rotate(${-80+t*20} 100 132)">
        <ellipse cx="100" cy="74" rx="16" ry="38" fill="#43a047"/>
        <circle cx="100" cy="56" r="10" fill="#fdd835"/><circle cx="100" cy="56" r="6.5" fill="#00acc1"/><circle cx="100" cy="56" r="3.5" fill="#1a237e"/>
      </g>`).join("")}
    <path d="M92 160 v20 M108 160 v20" stroke="#8d6e63" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="100" cy="132" rx="20" ry="32" fill="#1565c0"/>
    <path d="M100 76 v-14 M92 78 l-6 -12 M108 78 l6 -12" stroke="#1565c0" stroke-width="3" stroke-linecap="round"/>
    <circle cx="100" cy="60" r="4" fill="#1e88e5"/><circle cx="85" cy="65" r="4" fill="#1e88e5"/><circle cx="115" cy="65" r="4" fill="#1e88e5"/>
    <circle cx="100" cy="94" r="16" fill="#1e88e5"/>
    ${a(94,92,4)}${a(106,92,4)}
    <path d="M96 100 L104 100 L100 108 Z" fill="#ffb300"/>`,puffin:()=>`
    <ellipse cx="84" cy="180" rx="16" ry="6" fill="#ff7043"/><ellipse cx="118" cy="180" rx="16" ry="6" fill="#ff7043"/>
    <ellipse cx="100" cy="122" rx="48" ry="58" fill="#263238"/>
    <ellipse cx="100" cy="136" rx="32" ry="40" fill="#fff"/>
    <ellipse cx="56" cy="126" rx="12" ry="32" fill="#1c262b" transform="rotate(16 56 126)"/>
    <circle cx="100" cy="64" r="38" fill="#263238"/>
    <ellipse cx="96" cy="70" rx="26" ry="22" fill="#eceff1"/>
    <path d="M110 58 C134 52 150 66 146 84 C138 92 120 92 110 86 Z" fill="#ff7043"/>
    <path d="M112 62 C126 60 132 66 132 74 C126 70 118 70 112 72 Z" fill="#ffca28"/>
    <path d="M110 58 L110 86" stroke="#37474f" stroke-width="5"/>
    ${a(92,64,6)}${c(86,80)}`,eagle:()=>`
    <path d="M30 172 L170 166" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>
    <path d="M82 150 L70 190 L130 190 L118 150 Z" fill="#5d4037"/>
    <path d="M60 96 C40 120 44 150 70 162 C72 130 70 112 60 96 Z M140 96 C160 120 156 150 130 162 C128 130 130 112 140 96 Z" fill="#4e342e"/>
    <ellipse cx="100" cy="122" rx="42" ry="48" fill="#6d4c41"/>
    <path d="M90 160 v12 M100 160 v12 M110 160 v12" stroke="#fbc02d" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 70 C60 36 140 36 140 70 C140 92 124 104 100 104 C76 104 60 92 60 70 Z" fill="#fff"/>
    <path d="M60 92 C70 104 130 104 140 92 C136 108 120 114 100 114 C80 114 64 108 60 92 Z" fill="#fff"/>
    <path d="M112 66 C134 62 152 72 150 90 C146 98 138 100 134 92 C130 84 122 82 112 84 Z" fill="#fbc02d"/>
    <path d="M86 58 L112 62" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>
    ${a(98,68,6)}`,robin:()=>`
    <path d="M30 170 L170 162" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>
    <path d="M90 150 v14 M110 150 v14" stroke="#6d4c41" stroke-width="4" stroke-linecap="round"/>
    <path d="M44 108 L16 96 L26 124 Z" fill="#795548"/>
    <circle cx="100" cy="106" r="54" fill="#8d6e63"/>
    <path d="M58 76 C70 66 110 64 132 84 C148 100 146 136 122 152 C94 160 66 150 58 120 C54 104 54 88 58 76 Z" fill="#ef6c3a"/>
    <ellipse cx="100" cy="142" rx="30" ry="14" fill="#f5f5f5"/>
    <path d="M60 110 C66 136 86 150 104 152 C84 156 64 146 58 124 Z" fill="#795548"/>
    ${a(116,92,7)}
    <path d="M146 96 L164 102 L146 108 Z" fill="#4e342e"/>
    ${c(128,112)}`,chicken:()=>`
    <path d="M86 160 v18 m-8 4 l8 -4 l8 4 M114 160 v18 m-8 4 l8 -4 l8 4" stroke="#ff9800" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M52 106 C34 92 30 70 40 56 C46 72 52 78 62 82 Z" fill="#f5f5f5" stroke="#e0e0e0" stroke-width="3"/>
    <ellipse cx="100" cy="122" rx="56" ry="44" fill="#fff" stroke="#e0e0e0" stroke-width="3"/>
    <path d="M70 118 C84 104 108 108 116 124 C100 140 80 136 70 118 Z" fill="#eeeeee"/>
    <circle cx="132" cy="70" r="28" fill="#fff" stroke="#e0e0e0" stroke-width="3"/>
    <path d="M118 46 C116 32 126 30 130 40 C130 28 142 28 142 40 C146 32 156 36 150 50 Z" fill="#e53935"/>
    <path d="M156 70 L174 78 L156 86 Z" fill="#ffa000"/>
    <path d="M154 86 C160 96 150 104 146 94 Z" fill="#e53935"/>
    ${a(140,64,6)}${c(138,84)}`},Be={...Fe,...Me,...we,...pe,...ue,...ye,...$e,...je,...Le,...me,...Ce,...Se,...Ae};let Pe=0;function y1(e){const i=Be[e];if(!i)return Y1(e);const t=`${e}${Pe++}`;return`<svg class="cartoon" viewBox="0 0 200 200" aria-hidden="true">${i(t)}</svg>`}function p(e,i={},...t){const l=document.createElement(e);for(const[r,s]of Object.entries(i))s===void 0||s===!1||l.setAttribute(r,s===!0?"":String(s));return l.append(...t),l}function ve(e){const i=document.createElement("template");return i.innerHTML=e.trim(),i.content.firstElementChild}const I=e=>new Promise(i=>setTimeout(i,e)),I1=()=>typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function Ye(e,i){e.addEventListener("pointerdown",t=>{!t.isPrimary||t.button>0||(t.preventDefault(),i(t))}),e.addEventListener("click",t=>{t.detail===0&&i(t)})}const De=10;function H(e,i){let t=null;e.addEventListener("pointerdown",r=>{!r.isPrimary||r.button>0||(t={id:r.pointerId,x:r.clientX,y:r.clientY})}),e.addEventListener("pointermove",r=>{t?.id===r.pointerId&&Math.hypot(r.clientX-t.x,r.clientY-t.y)>De&&(t=null)});const l=()=>t=null;e.addEventListener("pointercancel",l),e.addEventListener("pointerleave",l),e.addEventListener("pointerup",r=>{t?.id===r.pointerId&&(t=null,r.preventDefault(),i(r))}),e.addEventListener("click",r=>{r.detail===0&&i(r)})}const h1={space:["sun","mercury","venus","earth","moon","mars","jupiter","saturn","uranus","neptune","ceres","pluto","haumea","makemake","gonggong","orcus","sedna","eris","quaoar","io","europa","titan","comet","asteroid","orion-nebula","crab-nebula","ring-nebula","pillars-of-creation","spiral-galaxy","ring-galaxy","milky-way","black-hole","star-cluster","iss","tiangong","hubble","voyager","jwst","curiosity","perseverance","space-shuttle","saturn-v","sputnik","lunar-module","astronaut"],sea:["whale","octopus","shark","turtle","jellyfish","crab","starfish","seahorse","dolphin","clownfish","seal","lobster","orca","narwhal","beluga","walrus","sea-lion","sea-otter","manatee","squid","cuttlefish","stingray","manta-ray","pufferfish","swordfish","hammerhead","whale-shark","eel","sea-urchin","prawn","hermit-crab","sea-anemone","sea-slug","oyster","scallop","anglerfish","flying-fish","blobfish","lionfish","sunfish","sea-cucumber","blue-tang","angelfish","tuna","salmon","cod","nautilus","parrotfish","sawfish","coral","blue-whale","sperm-whale","porpoise","dugong","elephant-seal","leopard-seal","mussel","clam","limpet","whelk","barnacle","periwinkle","conch","krill","mantis-shrimp","spider-crab","king-crab","horseshoe-crab","brittle-star","sand-dollar","sponge","man-o-war","christmas-tree-worm","dumbo-octopus","sea-snake","marine-iguana","moray-eel","mackerel","sardine","haddock","plaice","sea-bass","barracuda","marlin","grouper","mudskipper","triggerfish","butterflyfish","boxfish","frogfish","stonefish","sea-dragon","garden-eel","great-white-shark","tiger-shark","basking-shark","nurse-shark","skate","eagle-ray","leatherback-turtle","herring","john-dory","gurnard","wrasse","lumpsucker","pipefish","blenny","catshark","moorish-idol","mandarinfish","damselfish","oarfish","coelacanth","remora","lemon-shark","zebra-shark","wobbegong","mako-shark","guitarfish","pilot-whale","minke-whale"],fish:["whale","dolphin","orca","narwhal","beluga","blue-whale","sperm-whale","porpoise","shark","hammerhead","whale-shark","great-white-shark","tiger-shark","basking-shark","nurse-shark","sawfish","stingray","manta-ray","eagle-ray","skate","clownfish","seahorse","pufferfish","swordfish","eel","moray-eel","garden-eel","anglerfish","flying-fish","blobfish","lionfish","sunfish","blue-tang","angelfish","tuna","salmon","cod","parrotfish","mackerel","sardine","haddock","plaice","sea-bass","barracuda","marlin","grouper","mudskipper","triggerfish","butterflyfish","boxfish","frogfish","stonefish","sea-dragon","herring","john-dory","gurnard","wrasse","lumpsucker","pipefish","blenny","catshark","moorish-idol","mandarinfish","damselfish","oarfish","coelacanth","remora","lemon-shark","zebra-shark","wobbegong","mako-shark","guitarfish","pilot-whale","minke-whale"],birds:["owl","penguin","flamingo","parrot","duck","swan","toucan","peacock","puffin","eagle","robin","chicken","blue-tit","blackbird","sparrow","starling","magpie","crow","pigeon","seagull","goose","kingfisher","woodpecker","heron","hummingbird","ostrich","emu","kiwi","pelican","stork","vulture","falcon","turkey","wren","goldfinch","swallow","cuckoo","budgie","cockatoo","albatross","pheasant","jay","bullfinch","canary","hawk","kookaburra","crane","chaffinch","dodo","raven","snowy-owl","barn-owl","great-tit","long-tailed-tit","greenfinch","nuthatch","song-thrush","yellowhammer","skylark","lapwing","oystercatcher","curlew","avocet","cormorant","gannet","tern","moorhen","coot","mandarin-duck","grebe","red-kite","buzzard","kestrel","osprey","goldcrest","jackdaw","dove","partridge","grouse","quail","guinea-fowl","macaw","lovebird","cockatiel","hornbill","roadrunner","cassowary","secretary-bird","shoebill","spoonbill","ibis","egret","condor","blue-jay","cardinal","kakapo","hoopoe","bee-eater","blue-footed-booby","waxwing"],numbers:["1","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16","17","18","19","20"]},Te=Object.keys(h1),Ee=[...new Set(Object.values(h1).flat())],Qe={space:{name:"Space",sample:"saturn"},sea:{name:"Sea",sample:"turtle"},fish:{name:"Fish",sample:"clownfish"},birds:{name:"Birds",sample:"owl"},numbers:{name:"Numbers",sample:"7"}},o=(e,i,t)=>({id:e,name:i,colour:t}),J1=["#ffe9a8","#cdeffd","#ffd6e0","#d8f3d0","#e6dbff","#ffe0cc","#d0f5ee"],Ge=Object.fromEntries(h1.numbers.map((e,i)=>[e,o(e,e,J1[i%J1.length])])),t1={...Ge,sun:o("sun","The Sun","#ffe9a8"),mercury:o("mercury","Mercury","#e6dcd2"),venus:o("venus","Venus","#fff1c9"),earth:o("earth","Earth","#cdeffd"),moon:o("moon","The Moon","#d9dcef"),mars:o("mars","Mars","#ffd2c2"),jupiter:o("jupiter","Jupiter","#f7dfc4"),saturn:o("saturn","Saturn","#f5ecc2"),uranus:o("uranus","Uranus","#c9f4ef"),neptune:o("neptune","Neptune","#cbd8ff"),ceres:o("ceres","Ceres","#d9dcef"),pluto:o("pluto","Pluto","#cbd8ff"),haumea:o("haumea","Haumea","#e6dbff"),makemake:o("makemake","Makemake","#ffe9a8"),gonggong:o("gonggong","Gonggong","#c9f4ef"),orcus:o("orcus","Orcus","#ffd2c2"),sedna:o("sedna","Sedna","#f5ecc2"),eris:o("eris","Eris","#e6dcd2"),quaoar:o("quaoar","Quaoar","#d9dcef"),io:o("io","Io","#cbd8ff"),europa:o("europa","Europa","#e6dbff"),titan:o("titan","Titan","#ffe9a8"),comet:o("comet","Comet","#c9f4ef"),asteroid:o("asteroid","Asteroid","#ffd2c2"),"orion-nebula":o("orion-nebula","Orion Nebula","#f5ecc2"),"crab-nebula":o("crab-nebula","Crab Nebula","#e6dcd2"),"ring-nebula":o("ring-nebula","Ring Nebula","#d9dcef"),"pillars-of-creation":o("pillars-of-creation","Pillars of Creation","#cbd8ff"),"spiral-galaxy":o("spiral-galaxy","Spiral galaxy","#e6dbff"),"ring-galaxy":o("ring-galaxy","Ring galaxy","#ffe9a8"),"milky-way":o("milky-way","The Milky Way","#c9f4ef"),"black-hole":o("black-hole","Black hole","#ffd2c2"),"star-cluster":o("star-cluster","Star cluster","#f5ecc2"),iss:o("iss","Space station","#e6dcd2"),tiangong:o("tiangong","Tiangong","#d9dcef"),hubble:o("hubble","Hubble","#cbd8ff"),voyager:o("voyager","Voyager","#e6dbff"),jwst:o("jwst","James Webb","#ffe9a8"),curiosity:o("curiosity","Curiosity","#c9f4ef"),perseverance:o("perseverance","Perseverance","#ffd2c2"),"space-shuttle":o("space-shuttle","Space shuttle","#f5ecc2"),"saturn-v":o("saturn-v","Saturn V","#e6dcd2"),sputnik:o("sputnik","Sputnik","#d9dcef"),"lunar-module":o("lunar-module","Lunar module","#cbd8ff"),astronaut:o("astronaut","Astronaut","#e6dbff"),whale:o("whale","Whale","#cfe6ff"),octopus:o("octopus","Octopus","#ffd6e0"),shark:o("shark","Shark","#d4eef7"),turtle:o("turtle","Turtle","#d8f3d0"),jellyfish:o("jellyfish","Jellyfish","#e6dbff"),crab:o("crab","Crab","#ffe0cc"),starfish:o("starfish","Starfish","#fff0c4"),seahorse:o("seahorse","Seahorse","#d0f5ee"),dolphin:o("dolphin","Dolphin","#d6e9fb"),clownfish:o("clownfish","Clownfish","#ffe4cc"),seal:o("seal","Seal","#e3e6ee"),lobster:o("lobster","Lobster","#ffd9d2"),orca:o("orca","Orca","#d6e9fb"),narwhal:o("narwhal","Narwhal","#ffe4cc"),beluga:o("beluga","Beluga","#e3e6ee"),walrus:o("walrus","Walrus","#ffd9d2"),"sea-lion":o("sea-lion","Sea lion","#d8f3d0"),"sea-otter":o("sea-otter","Sea otter","#e6dbff"),manatee:o("manatee","Manatee","#fff0c4"),squid:o("squid","Squid","#d0f5ee"),cuttlefish:o("cuttlefish","Cuttlefish","#ffd6e0"),stingray:o("stingray","Stingray","#efe3d2"),"manta-ray":o("manta-ray","Manta ray","#dcecff"),pufferfish:o("pufferfish","Pufferfish","#fff3c2"),swordfish:o("swordfish","Swordfish","#d4f0ec"),hammerhead:o("hammerhead","Hammerhead shark","#ffe6c8"),"whale-shark":o("whale-shark","Whale shark","#d6e9fb"),eel:o("eel","Eel","#ffe4cc"),"sea-urchin":o("sea-urchin","Sea urchin","#e3e6ee"),prawn:o("prawn","Prawn","#ffd9d2"),"hermit-crab":o("hermit-crab","Hermit crab","#d8f3d0"),"sea-anemone":o("sea-anemone","Sea anemone","#e6dbff"),"sea-slug":o("sea-slug","Sea slug","#fff0c4"),oyster:o("oyster","Oyster","#d0f5ee"),scallop:o("scallop","Scallop","#ffd6e0"),anglerfish:o("anglerfish","Anglerfish","#efe3d2"),"flying-fish":o("flying-fish","Flying fish","#dcecff"),blobfish:o("blobfish","Blobfish","#fff3c2"),lionfish:o("lionfish","Lionfish","#d4f0ec"),sunfish:o("sunfish","Sunfish","#ffe6c8"),"sea-cucumber":o("sea-cucumber","Sea cucumber","#d6e9fb"),"blue-tang":o("blue-tang","Blue tang","#ffe4cc"),angelfish:o("angelfish","Angelfish","#e3e6ee"),tuna:o("tuna","Tuna","#ffd9d2"),salmon:o("salmon","Salmon","#d8f3d0"),cod:o("cod","Cod","#e6dbff"),nautilus:o("nautilus","Nautilus","#fff0c4"),parrotfish:o("parrotfish","Parrotfish","#d0f5ee"),sawfish:o("sawfish","Sawfish","#ffd6e0"),coral:o("coral","Coral","#efe3d2"),"blue-whale":o("blue-whale","Blue whale","#cfe6ff"),"sperm-whale":o("sperm-whale","Sperm whale","#ffd6e0"),porpoise:o("porpoise","Porpoise","#d4eef7"),dugong:o("dugong","Dugong","#d8f3d0"),"elephant-seal":o("elephant-seal","Elephant seal","#e6dbff"),"leopard-seal":o("leopard-seal","Leopard seal","#ffe0cc"),mussel:o("mussel","Mussel","#fff0c4"),clam:o("clam","Clam","#d0f5ee"),limpet:o("limpet","Limpet","#efe3d2"),whelk:o("whelk","Whelk","#dcecff"),barnacle:o("barnacle","Barnacle","#fff3c2"),periwinkle:o("periwinkle","Periwinkle","#ffe6c8"),conch:o("conch","Conch","#e3e6ee"),krill:o("krill","Krill","#ffd9d2"),"mantis-shrimp":o("mantis-shrimp","Mantis shrimp","#cfe6ff"),"spider-crab":o("spider-crab","Spider crab","#ffd6e0"),"king-crab":o("king-crab","King crab","#d4eef7"),"horseshoe-crab":o("horseshoe-crab","Horseshoe crab","#d8f3d0"),"brittle-star":o("brittle-star","Brittle star","#e6dbff"),"sand-dollar":o("sand-dollar","Sand dollar","#ffe0cc"),sponge:o("sponge","Sponge","#fff0c4"),"man-o-war":o("man-o-war","Man o' war","#d0f5ee"),"christmas-tree-worm":o("christmas-tree-worm","Christmas tree worm","#efe3d2"),"dumbo-octopus":o("dumbo-octopus","Dumbo octopus","#dcecff"),"sea-snake":o("sea-snake","Sea snake","#fff3c2"),"marine-iguana":o("marine-iguana","Marine iguana","#ffe6c8"),"moray-eel":o("moray-eel","Moray eel","#e3e6ee"),mackerel:o("mackerel","Mackerel","#ffd9d2"),sardine:o("sardine","Sardine","#cfe6ff"),haddock:o("haddock","Haddock","#ffd6e0"),plaice:o("plaice","Plaice","#d4eef7"),"sea-bass":o("sea-bass","Sea bass","#d8f3d0"),barracuda:o("barracuda","Barracuda","#e6dbff"),marlin:o("marlin","Marlin","#ffe0cc"),grouper:o("grouper","Grouper","#fff0c4"),mudskipper:o("mudskipper","Mudskipper","#d0f5ee"),triggerfish:o("triggerfish","Triggerfish","#efe3d2"),butterflyfish:o("butterflyfish","Butterflyfish","#dcecff"),boxfish:o("boxfish","Boxfish","#fff3c2"),frogfish:o("frogfish","Frogfish","#ffe6c8"),stonefish:o("stonefish","Stonefish","#e3e6ee"),"sea-dragon":o("sea-dragon","Sea dragon","#ffd9d2"),"garden-eel":o("garden-eel","Garden eel","#cfe6ff"),"great-white-shark":o("great-white-shark","Great white shark","#ffd6e0"),"tiger-shark":o("tiger-shark","Tiger shark","#d4eef7"),"basking-shark":o("basking-shark","Basking shark","#d8f3d0"),"nurse-shark":o("nurse-shark","Nurse shark","#e6dbff"),skate:o("skate","Skate","#ffe0cc"),"eagle-ray":o("eagle-ray","Eagle ray","#fff0c4"),"leatherback-turtle":o("leatherback-turtle","Leatherback turtle","#d0f5ee"),herring:o("herring","Herring","#d4eef7"),"john-dory":o("john-dory","John Dory","#ffe0cc"),gurnard:o("gurnard","Gurnard","#d0f5ee"),wrasse:o("wrasse","Wrasse","#dcecff"),lumpsucker:o("lumpsucker","Lumpsucker","#fff3c2"),pipefish:o("pipefish","Pipefish","#ffd6e0"),blenny:o("blenny","Blenny","#d8f3d0"),catshark:o("catshark","Catshark","#e6dbff"),"moorish-idol":o("moorish-idol","Moorish idol","#d4eef7"),mandarinfish:o("mandarinfish","Mandarinfish","#ffe0cc"),damselfish:o("damselfish","Damselfish","#d0f5ee"),oarfish:o("oarfish","Oarfish","#dcecff"),coelacanth:o("coelacanth","Coelacanth","#fff3c2"),remora:o("remora","Remora","#ffd6e0"),"lemon-shark":o("lemon-shark","Lemon shark","#d8f3d0"),"zebra-shark":o("zebra-shark","Zebra shark","#e6dbff"),wobbegong:o("wobbegong","Wobbegong","#d4eef7"),"mako-shark":o("mako-shark","Mako shark","#ffe0cc"),guitarfish:o("guitarfish","Guitarfish","#d0f5ee"),"pilot-whale":o("pilot-whale","Pilot whale","#dcecff"),"minke-whale":o("minke-whale","Minke whale","#fff3c2"),owl:o("owl","Owl","#efe3d2"),penguin:o("penguin","Penguin","#dcecff"),flamingo:o("flamingo","Flamingo","#ffe0ea"),parrot:o("parrot","Parrot","#d6f5d6"),duck:o("duck","Duck","#fff3c2"),swan:o("swan","Swan","#d3ecfa"),toucan:o("toucan","Toucan","#ffe6c8"),peacock:o("peacock","Peacock","#d4f0ec"),puffin:o("puffin","Puffin","#dfe7f2"),eagle:o("eagle","Eagle","#d9ecff"),robin:o("robin","Robin","#e7f3d9"),chicken:o("chicken","Chicken","#fff1d6"),"blue-tit":o("blue-tit","Blue tit","#d6e9fb"),blackbird:o("blackbird","Blackbird","#ffe4cc"),sparrow:o("sparrow","Sparrow","#e3e6ee"),starling:o("starling","Starling","#ffd9d2"),magpie:o("magpie","Magpie","#d8f3d0"),crow:o("crow","Crow","#e6dbff"),pigeon:o("pigeon","Pigeon","#fff0c4"),seagull:o("seagull","Seagull","#d0f5ee"),goose:o("goose","Goose","#ffd6e0"),kingfisher:o("kingfisher","Kingfisher","#efe3d2"),woodpecker:o("woodpecker","Woodpecker","#dcecff"),heron:o("heron","Heron","#fff3c2"),hummingbird:o("hummingbird","Hummingbird","#d4f0ec"),ostrich:o("ostrich","Ostrich","#ffe6c8"),emu:o("emu","Emu","#d6e9fb"),kiwi:o("kiwi","Kiwi","#ffe4cc"),pelican:o("pelican","Pelican","#e3e6ee"),stork:o("stork","Stork","#ffd9d2"),vulture:o("vulture","Vulture","#d8f3d0"),falcon:o("falcon","Falcon","#e6dbff"),turkey:o("turkey","Turkey","#fff0c4"),wren:o("wren","Wren","#d0f5ee"),goldfinch:o("goldfinch","Goldfinch","#ffd6e0"),swallow:o("swallow","Swallow","#efe3d2"),cuckoo:o("cuckoo","Cuckoo","#dcecff"),budgie:o("budgie","Budgie","#fff3c2"),cockatoo:o("cockatoo","Cockatoo","#d4f0ec"),albatross:o("albatross","Albatross","#ffe6c8"),pheasant:o("pheasant","Pheasant","#d6e9fb"),jay:o("jay","Jay","#ffe4cc"),bullfinch:o("bullfinch","Bullfinch","#e3e6ee"),canary:o("canary","Canary","#ffd9d2"),hawk:o("hawk","Hawk","#d8f3d0"),kookaburra:o("kookaburra","Kookaburra","#e6dbff"),crane:o("crane","Crane","#fff0c4"),chaffinch:o("chaffinch","Chaffinch","#d0f5ee"),dodo:o("dodo","Dodo","#ffd6e0"),raven:o("raven","Raven","#efe3d2"),"snowy-owl":o("snowy-owl","Snowy owl","#efe3d2"),"barn-owl":o("barn-owl","Barn owl","#dcecff"),"great-tit":o("great-tit","Great tit","#fff3c2"),"long-tailed-tit":o("long-tailed-tit","Long-tailed tit","#ffe6c8"),greenfinch:o("greenfinch","Greenfinch","#e3e6ee"),nuthatch:o("nuthatch","Nuthatch","#ffd9d2"),"song-thrush":o("song-thrush","Song thrush","#cfe6ff"),yellowhammer:o("yellowhammer","Yellowhammer","#ffd6e0"),skylark:o("skylark","Skylark","#d4eef7"),lapwing:o("lapwing","Lapwing","#d8f3d0"),oystercatcher:o("oystercatcher","Oystercatcher","#e6dbff"),curlew:o("curlew","Curlew","#ffe0cc"),avocet:o("avocet","Avocet","#fff0c4"),cormorant:o("cormorant","Cormorant","#d0f5ee"),gannet:o("gannet","Gannet","#efe3d2"),tern:o("tern","Tern","#dcecff"),moorhen:o("moorhen","Moorhen","#fff3c2"),coot:o("coot","Coot","#ffe6c8"),"mandarin-duck":o("mandarin-duck","Mandarin duck","#e3e6ee"),grebe:o("grebe","Grebe","#ffd9d2"),"red-kite":o("red-kite","Red kite","#cfe6ff"),buzzard:o("buzzard","Buzzard","#ffd6e0"),kestrel:o("kestrel","Kestrel","#d4eef7"),osprey:o("osprey","Osprey","#d8f3d0"),goldcrest:o("goldcrest","Goldcrest","#e6dbff"),jackdaw:o("jackdaw","Jackdaw","#ffe0cc"),dove:o("dove","Dove","#fff0c4"),partridge:o("partridge","Partridge","#d0f5ee"),grouse:o("grouse","Grouse","#efe3d2"),quail:o("quail","Quail","#dcecff"),"guinea-fowl":o("guinea-fowl","Guinea fowl","#fff3c2"),macaw:o("macaw","Macaw","#ffe6c8"),lovebird:o("lovebird","Lovebird","#e3e6ee"),cockatiel:o("cockatiel","Cockatiel","#ffd9d2"),hornbill:o("hornbill","Hornbill","#cfe6ff"),roadrunner:o("roadrunner","Roadrunner","#ffd6e0"),cassowary:o("cassowary","Cassowary","#d4eef7"),"secretary-bird":o("secretary-bird","Secretary bird","#d8f3d0"),shoebill:o("shoebill","Shoebill","#e6dbff"),spoonbill:o("spoonbill","Spoonbill","#ffe0cc"),ibis:o("ibis","Ibis","#fff0c4"),egret:o("egret","Egret","#d0f5ee"),condor:o("condor","Condor","#efe3d2"),"blue-jay":o("blue-jay","Blue jay","#dcecff"),cardinal:o("cardinal","Cardinal","#fff3c2"),kakapo:o("kakapo","Kakapo","#ffe6c8"),hoopoe:o("hoopoe","Hoopoe","#e3e6ee"),"bee-eater":o("bee-eater","Bee-eater","#ffd9d2"),"blue-footed-booby":o("blue-footed-booby","Blue-footed booby","#cfe6ff"),waxwing:o("waxwing","Waxwing","#ffd6e0")};function ie(e){return e==="numbers"?["sums"]:["cartoon","photo"]}const He=[4,8,12,24,32];function $1(e,i){const t=e.slice();for(let l=t.length-1;l>0;l--){const r=Math.floor(i()*(l+1));[t[l],t[r]]=[t[r],t[l]]}return t}function te(e,i,t){const l=h1[e];return ie(e).includes(i)?i!=="photo"?[...l]:l.filter(r=>(t[r]?.length??0)>=2):[]}function Re(e,i,t,l){return te(e,i,l).length>=t/2}function O1(e,i,t,l,r=Math.random,s=Date.now()){const n=te(i,t,l),f=e/2;if(n.length<f)throw new Error(`Not enough ${t} pictures for ${e} cards`);const d=$1(n,r).slice(0,f),h=[];for(const u of d)(t==="photo"?$1(l[u],r).slice(0,2):t==="sums"?fe(Number(u),r):[u,u]).forEach((g,y)=>{h.push({id:`${u}-${y}`,objectId:u,image:g,state:"down"})});return{size:e,theme:i,mode:t,cards:$1(h,r),flipped:[],matched:[],flips:0,startedAt:s}}function Ne(e,i){if(e.flipped.length>=2)return"ignored";const t=e.cards.find(s=>s.id===i);if(!t||t.state!=="down")return"ignored";if(t.state="up",e.flipped.push(t.id),e.flips++,e.flipped.length===1)return"first";const[l,r]=e.flipped.map(s=>e.cards.find(n=>n.id===s));return l.objectId===r.objectId?"match":"mismatch"}function v1(e){if(e.flipped.length<2)return null;const i=e.flipped.map(t=>e.cards.find(l=>l.id===t));return e.flipped=[],i[0].objectId===i[1].objectId?(i.forEach(t=>t.state="matched"),e.matched.push(i[0].objectId),i[0].objectId):(i.forEach(t=>t.state="down"),null)}function le(e){return e.cards.every(i=>i.state==="matched")}function qe(e){e.flipped.length===2&&v1(e);for(const i of e.cards)i.state==="up"&&(i.state="down");return e.flipped=[],e.theme??(e.theme="space"),e}function Ie(e,i=Math.random){const t=e.cards.map((s,n)=>({c:s,i:n})).filter(({c:s})=>s.state==="down"&&!e.flipped.includes(s.id));if(t.length<2)return null;const[l,r]=$1(t,i);return[e.cards[l.i],e.cards[r.i]]=[e.cards[r.i],e.cards[l.i]],[l.c.id,r.c.id]}function Je(e,i){return e.cards.filter(t=>t.objectId===i)}const U=e=>`<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,B={home:U('<path d="M8 22 24 8l16 14"/><path d="M13 19v20h22V19"/><path d="M21 39V28h6v11"/>'),back:U('<path d="M30 10 16 24l14 14"/>'),down:U('<path d="M10 18l14 14 14-14"/>'),replay:U('<path d="M38 24a14 14 0 1 1-4.1-9.9"/><path d="M36 6v9h-9"/>'),play:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M16 10v28l22-14z" fill="currentColor" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/></svg>',soundOn:U('<path d="M8 18h7l10-8v28l-10-8H8z"/><path d="M32 17a9 9 0 0 1 0 14"/><path d="M37 11a17 17 0 0 1 0 26"/>'),soundOff:U('<path d="M8 18h7l10-8v28l-10-8H8z"/><path d="m32 19 10 10M42 19 32 29"/>'),info:U('<circle cx="24" cy="24" r="18"/><path d="M24 22v11"/><path d="M24 15h.01"/>'),star:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l5.9 12.6 13.6 1.7-10 9.4 2.6 13.5L24 34.6 11.9 41.2l2.6-13.5-10-9.4 13.6-1.7z" fill="currentColor"/></svg>'};function _1(e,i,t,l,r){let s={cols:1,rows:e,width:0};const n=Array.from({length:e},(f,d)=>d+1).some(f=>e%f===0&&f>1&&f<e);for(let f=1;f<=e;f++){if(n&&e%f!==0)continue;const d=Math.ceil(e/f),h=(i-l*(f-1))/f,u=(t-l*(d-1))/d/r,m=Math.max(0,Math.floor(Math.min(h,u)));m>s.width&&(s={cols:f,rows:d,width:m})}return s}const Oe=JSON.parse(`[{"file":"sun-1.jpg","object":"sun","title":"The Sun by the Atmospheric Imaging Assembly of NASA's Solar Dynamics Observatory - 20100819","artist":"NASA/SDO (AIA)","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg"},{"file":"sun-2.jpg","object":"sun","title":"Sun920607","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Sun920607.jpg"},{"file":"sun-3.jpg","object":"sun","title":"Solar prominence from STEREO spacecraft September 29, 2008","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Solar_prominence_from_STEREO_spacecraft_September_29,_2008.jpg"},{"file":"mercury-1.jpg","object":"mercury","title":"Mercury in color - Prockter07-edit1","artist":"National Aeronautics and Space Administration/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Mercury_in_color_-_Prockter07-edit1.jpg"},{"file":"mercury-2.jpg","object":"mercury","title":"Mercury in true color","artist":"NASA/Johns Hopkins University Applied Physics Laboratory/Arizona State University/Carnegie Institution of Washington","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Mercury_in_true_color.jpg"},{"file":"mercury-3.jpg","object":"mercury","title":"Mercury Globe-MESSENGER mosaic centered at 0degN-0degE","artist":"NASA/JHUAPL","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Mercury_Globe-MESSENGER_mosaic_centered_at_0degN-0degE.jpg"},{"file":"venus-1.jpg","object":"venus","title":"Venus-real color","artist":"NASA or Ricardo Nunes","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Venus-real_color.jpg"},{"file":"venus-2.jpg","object":"venus","title":"Venus from Mariner 10","artist":"NASA/JPL-Caltech","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Venus_from_Mariner_10.jpg"},{"file":"earth-1.jpg","object":"earth","title":"The Earth seen from Apollo 17","artist":"NASA/Apollo 17 crew; taken by either Harrison Schmitt or Ron Evans","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:The_Earth_seen_from_Apollo_17.jpg"},{"file":"earth-2.png","object":"earth","title":"Africa and Europe from a Million Miles Away","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Africa_and_Europe_from_a_Million_Miles_Away.png"},{"file":"earth-3.jpg","object":"earth","title":"Earth Eastern Hemisphere","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Earth_Eastern_Hemisphere.jpg"},{"file":"moon-1.jpg","object":"moon","title":"FullMoon2010","artist":"Gregory H. Revera","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:FullMoon2010.jpg"},{"file":"moon-2.jpg","object":"moon","title":"Full Moon Luc Viatour","artist":"Luc Viatour","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Full_Moon_Luc_Viatour.jpg"},{"file":"moon-3.jpg","object":"moon","title":"Moon nearside LRO","artist":"NASA/GSFC/Arizona State University","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Moon_nearside_LRO.jpg"},{"file":"mars-1.jpg","object":"mars","title":"OSIRIS Mars true color","artist":"ESA & MPS for OSIRIS Team MPS/UPD/LAM/IAA/RSSD/INTA/UPM/DASP/IDA, CC BY-SA 3.0 IGO","license":"CC BY-SA 3.0 igo","source":"https://commons.wikimedia.org/wiki/File:OSIRIS_Mars_true_color.jpg"},{"file":"mars-2.jpg","object":"mars","title":"Mars Valles Marineris","artist":"NASA / USGS (see PIA04304 catalog page)","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Mars_Valles_Marineris.jpeg"},{"file":"mars-3.jpg","object":"mars","title":"Mars 23 aug 2003 hubble","artist":"NASA, ESA, and The Hubble Heritage Team (STScI/AURA)","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Mars_23_aug_2003_hubble.jpg"},{"file":"jupiter-1.jpg","object":"jupiter","title":"Jupiter and its shrunken Great Red Spot","artist":"NASA, ESA, and A. Simon (Goddard Space Flight Center)","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Jupiter_and_its_shrunken_Great_Red_Spot.jpg"},{"file":"jupiter-2.jpg","object":"jupiter","title":"Jupiter by Cassini-Huygens","artist":"NASA/JPL/University of Arizona","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Jupiter_by_Cassini-Huygens.jpg"},{"file":"jupiter-3.jpg","object":"jupiter","title":"Jupiter, image taken by NASA's Hubble Space Telescope, June 2019 - Edited","artist":"NASA, ESA, and A. Simon (NASA Goddard), edited by PlanetUser","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Jupiter,_image_taken_by_NASA%27s_Hubble_Space_Telescope,_June_2019_-_Edited.jpg"},{"file":"saturn-1.jpg","object":"saturn","title":"Saturn during Equinox","artist":"NASA / JPL / Space Science Institute","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Saturn_during_Equinox.jpg"},{"file":"saturn-2.jpg","object":"saturn","title":"Saturn from Cassini Orbiter (2004-10-06)","artist":"NASA/JPL/Space Science Institute","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Saturn_from_Cassini_Orbiter_(2004-10-06).jpg"},{"file":"saturn-3.jpg","object":"saturn","title":"Saturn (planet) large","artist":"Voyager 2","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Saturn_(planet)_large.jpg"},{"file":"uranus-1.jpg","object":"uranus","title":"Uranus2","artist":"NASA/JPL-Caltech","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Uranus2.jpg"},{"file":"uranus-2.jpg","object":"uranus","title":"Uranus as seen by NASA's Voyager 2 (remastered) - JPEG converted","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Uranus_as_seen_by_NASA%27s_Voyager_2_(remastered)_-_JPEG_converted.jpg"},{"file":"uranus-3.png","object":"uranus","title":"Uranus Voyager2 color calibrated","artist":"Ardenau4","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Uranus_Voyager2_color_calibrated.png"},{"file":"neptune-1.jpg","object":"neptune","title":"Neptune - Voyager 2 (29347980845) flatten crop","artist":"NASA / JPL / Voyager-ISS / Aster Cowart","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Neptune_-_Voyager_2_(29347980845)_flatten_crop.jpg"},{"file":"neptune-2.jpg","object":"neptune","title":"Neptune Full","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Neptune_Full.jpg"},{"file":"whale-1.jpg","object":"whale","title":"Humpback whale (Megaptera novaeangliae) calf Moorea 2","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Humpback_whale_(Megaptera_novaeangliae)_calf_Moorea_2.jpg"},{"file":"whale-2.jpg","object":"whale","title":"001 Humpback whale breaching in Ballena Marine National Park Photo by Giles Laurent","artist":"Giles Laurent","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:001_Humpback_whale_breaching_in_Ballena_Marine_National_Park_Photo_by_Giles_Laurent.jpg"},{"file":"whale-3.jpg","object":"whale","title":"Baleine à bosse et son baleineau 2","artist":"Jérémie Silvestro (If you can improve this photo development, ask me the RAW.)","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Baleine_%C3%A0_bosse_et_son_baleineau_2.jpg"},{"file":"octopus-1.jpg","object":"octopus","title":"Octopus vulgaris 03","artist":"H. Zell","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Octopus_vulgaris_03.jpg"},{"file":"octopus-2.jpg","object":"octopus","title":"Pulpo azul (Octopus cyanea), Nosy Tanikely, Madagascar, 2025-09-19, DD 141","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Pulpo_azul_(Octopus_cyanea),_Nosy_Tanikely,_Madagascar,_2025-09-19,_DD_141.jpg"},{"file":"octopus-3.jpg","object":"octopus","title":"Pulpo común (Octopus vulgaris), Parque natural de la Arrábida, Portugal, 2020-07-21, DD 35","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Pulpo_com%C3%BAn_(Octopus_vulgaris),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-21,_DD_35.jpg"},{"file":"shark-1.jpg","object":"shark","title":"Tiburón azul (Prionace glauca), canal Fayal-Pico, islas Azores, Portugal, 2020-07-27, DD 28","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Tibur%C3%B3n_azul_(Prionace_glauca),_canal_Fayal-Pico,_islas_Azores,_Portugal,_2020-07-27,_DD_28.jpg"},{"file":"shark-2.jpg","object":"shark","title":"Blacktip reef shark (Carcharhinus melanopterus) Moorea 4","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Blacktip_reef_shark_(Carcharhinus_melanopterus)_Moorea_4.jpg"},{"file":"shark-3.jpg","object":"shark","title":"Tiburón azul (Prionace glauca), canal Fayal-Pico, islas Azores, Portugal, 2020-07-27, DD 16","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Tibur%C3%B3n_azul_(Prionace_glauca),_canal_Fayal-Pico,_islas_Azores,_Portugal,_2020-07-27,_DD_16.jpg"},{"file":"turtle-1.jpg","object":"turtle","title":"Green sea turtle (Chelonia mydas) Moorea","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Green_sea_turtle_(Chelonia_mydas)_Moorea.jpg"},{"file":"turtle-2.jpg","object":"turtle","title":"Green turtle swimming in Kona May 2010","artist":"Brocken Inaglory","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Green_turtle_swimming_in_Kona_May_2010.jpg"},{"file":"turtle-3.jpg","object":"turtle","title":"Green turtle in Kona 2010","artist":"Brocken Inaglory","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Green_turtle_in_Kona_2010.jpg"},{"file":"jellyfish-1.jpg","object":"jellyfish","title":"Aurelia aurita (Cnidaria) Luc Viatour","artist":"Luc Viatour","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Aurelia_aurita_(Cnidaria)_Luc_Viatour.jpg"},{"file":"jellyfish-2.jpg","object":"jellyfish","title":"Aurelia aurita 2","artist":"Hans Hillewaert","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Aurelia_aurita_2.jpg"},{"file":"jellyfish-3.jpg","object":"jellyfish","title":"Pacific Sea Nettle in Aquarium","artist":"Defi22","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Pacific_Sea_Nettle_in_Aquarium.jpg"},{"file":"crab-1.jpg","object":"crab","title":"Carcinus maenas","artist":"Hans Hillewaert","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Carcinus_maenas.jpg"},{"file":"crab-2.jpg","object":"crab","title":"Lahad-Datu Sabah Mount-Silam-Red-Crab-Geosesarma-aurantium-02","artist":"CEphoto, Uwe Aranas","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Lahad-Datu_Sabah_Mount-Silam-Red-Crab-Geosesarma-aurantium-02.jpg"},{"file":"crab-3.jpg","object":"crab","title":"Sally Lightfoot Crab 2019","artist":"Nosferattus","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Sally_Lightfoot_Crab_2019.jpg"},{"file":"starfish-1.jpg","object":"starfish","title":"Fromia indica Landaagiraavaru","artist":"Frédéric Ducarme","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Fromia_indica_Landaagiraavaru.JPG"},{"file":"starfish-2.jpg","object":"starfish","title":"Estrella roja del Mediterráneo (Echinaster sepositus), Parque natural de la Arrábida, Portugal, 2020-07-31, DD 79","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Estrella_roja_del_Mediterr%C3%A1neo_(Echinaster_sepositus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-31,_DD_79.jpg"},{"file":"starfish-3.jpg","object":"starfish","title":"Common starfish - torbay","artist":"Herbythyme","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Common_starfish_-_torbay.jpg"},{"file":"seahorse-1.jpg","object":"seahorse","title":"Seahorse Skeleton Macro 8","artist":"“Jon Zander (Digon3)\\"","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Seahorse_Skeleton_Macro_8.JPG"},{"file":"seahorse-2.jpg","object":"seahorse","title":"Hippocampus erectus 329035957","artist":"Pauline Walsh Jacobson","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Hippocampus_erectus_329035957.jpg"},{"file":"seahorse-3.jpg","object":"seahorse","title":"Hippocampus reidi, pareja","artist":"Andreas März","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Hippocampus_reidi,_pareja.jpg"},{"file":"dolphin-1.jpg","object":"dolphin","title":"Tursiops truncatus 01","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Tursiops_truncatus_01.jpg"},{"file":"dolphin-2.jpg","object":"dolphin","title":"Common dolphin noaa","artist":"NOAA NMFS","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Common_dolphin_noaa.jpg"},{"file":"clownfish-1.jpg","object":"clownfish","title":"Clown fish in the Andaman Coral Reef","artist":"Ritiks","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Clown_fish_in_the_Andaman_Coral_Reef.jpg"},{"file":"clownfish-2.jpg","object":"clownfish","title":"Amphiprion ocellaris (Clown anemonefish) by Nick Hobgood","artist":"Nick Hobgood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Amphiprion_ocellaris_(Clown_anemonefish)_by_Nick_Hobgood.jpg"},{"file":"seal-1.jpg","object":"seal","title":"Seehund","artist":"Marcel Burkhard","license":"CC BY-SA 2.0 de","source":"https://commons.wikimedia.org/wiki/File:Seehund.jpg"},{"file":"seal-2.jpg","object":"seal","title":"Grey seal animal halichoerus grypus","artist":"Boyd Amanda, U.S. Fish and Wildlife Service","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Grey_seal_animal_halichoerus_grypus.jpg"},{"file":"owl-1.jpg","object":"owl","title":"Eurasian eagle-owl (44088)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Eurasian_eagle-owl_(44088).jpg"},{"file":"owl-2.jpg","object":"owl","title":"Asian Barn Owl in Joka June 2024 by Tisha Mukherjee 02","artist":"Tisha Mukherjee","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Asian_Barn_Owl_in_Joka_June_2024_by_Tisha_Mukherjee_02.jpg"},{"file":"owl-3.jpg","object":"owl","title":"Bubo bubo sibiricus - 01","artist":"Carlos Delgado","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Bubo_bubo_sibiricus_-_01.JPG"},{"file":"penguin-1.jpg","object":"penguin","title":"2019-03-03 Chinstrap penguin on Barrientos Island, Antarctica","artist":"Gordon Leggett","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:2019-03-03_Chinstrap_penguin_on_Barrientos_Island,_Antarctica.jpg"},{"file":"penguin-2.jpg","object":"penguin","title":"Penguin in Antarctica jumping out of the water","artist":"Christopher Michel","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Penguin_in_Antarctica_jumping_out_of_the_water.jpg"},{"file":"penguin-3.jpg","object":"penguin","title":"Wikimania 2018, Cape Town ( 1050603)","artist":"Matti Blume","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Wikimania_2018,_Cape_Town_(_1050603).jpg"},{"file":"flamingo-1.jpg","object":"flamingo","title":"American flamingo (Phoenicopterus ruber)","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:American_flamingo_(Phoenicopterus_ruber).JPG"},{"file":"flamingo-2.jpg","object":"flamingo","title":"Phoenicopterus ruber in São Paulo Zoo","artist":"Wilfredo Rodríguez (Wilfredor)","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Phoenicopterus_ruber_in_S%C3%A3o_Paulo_Zoo.jpg"},{"file":"flamingo-3.jpg","object":"flamingo","title":"Chilean Flamingo at Chungara Lake 01","artist":"Satdeep Gill","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Chilean_Flamingo_at_Chungara_Lake_01.jpg"},{"file":"parrot-1.jpg","object":"parrot","title":"Scarlet macaw (Ara macao cyanopterus) Copan","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Scarlet_macaw_(Ara_macao_cyanopterus)_Copan.jpg"},{"file":"parrot-2.jpg","object":"parrot","title":"Ara ararauna qtl3","artist":"Quartl","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Ara_ararauna_qtl3.jpg"},{"file":"parrot-3.jpg","object":"parrot","title":"Red-and-green macaws (Ara chloropterus)","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Red-and-green_macaws_(Ara_chloropterus).JPG"},{"file":"duck-1.jpg","object":"duck","title":"Male mallard duck 2","artist":"Acarpentier","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Male_mallard_duck_2.jpg"},{"file":"duck-2.jpg","object":"duck","title":"Female Mallard Duck Rest 3","artist":"Acarpentier","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Female_Mallard_Duck_Rest_3.jpg"},{"file":"duck-3.jpg","object":"duck","title":"Wood duck drake vocalizing in Central Park (86815)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Wood_duck_drake_vocalizing_in_Central_Park_(86815).jpg"},{"file":"swan-1.jpg","object":"swan","title":"Mute Swan (Cygnus olor) - male","artist":"Trachemys","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Mute_Swan_(Cygnus_olor)_-_male.jpg"},{"file":"swan-2.jpg","object":"swan","title":"Black-necked swan (Cygnus melancoryphus) Santiago","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Black-necked_swan_(Cygnus_melancoryphus)_Santiago.jpg"},{"file":"swan-3.jpg","object":"swan","title":"Mute swan (Cygnus olor) in Bowness-on-Windermere, England","artist":"Michal Klajban","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Mute_swan_(Cygnus_olor)_in_Bowness-on-Windermere,_England.jpg"},{"file":"toucan-1.jpg","object":"toucan","title":"Toco toucan (Ramphastos toco) close-up","artist":"AntanO","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Toco_toucan_(Ramphastos_toco)_close-up.jpg"},{"file":"toucan-2.jpg","object":"toucan","title":"006 Toco toucan in Encontro das Águas State Park Photo by Giles Laurent","artist":"Giles Laurent","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:006_Toco_toucan_in_Encontro_das_%C3%81guas_State_Park_Photo_by_Giles_Laurent.jpg"},{"file":"toucan-3.jpg","object":"toucan","title":"Keel-billed toucan in Costa Rica 03","artist":"Bernard Gagnon","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Keel-billed_toucan_in_Costa_Rica_03.jpg"},{"file":"peacock-1.jpg","object":"peacock","title":"Majestic Peacock Display at Pench National Park, India","artist":"Rohit Sharma","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Majestic_Peacock_Display_at_Pench_National_Park,_India.jpg"},{"file":"peacock-2.jpg","object":"peacock","title":"Paonroue","artist":"Jebulon","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Paonroue.JPG"},{"file":"peacock-3.jpg","object":"peacock","title":"Indian peacock (Pavo cristatus), Jardim Botânico Tropical, Lisbon, Portugal (approx. GPS location) julesvernex2","artist":"Jules Verne Times Two","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Indian_peacock_(Pavo_cristatus),_Jardim_Bot%C3%A2nico_Tropical,_Lisbon,_Portugal_(approx._GPS_location)_julesvernex2.jpg"},{"file":"puffin-1.jpg","object":"puffin","title":"Puffin (Fratercula arctica)","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Puffin_(Fratercula_arctica).jpg"},{"file":"puffin-2.jpg","object":"puffin","title":"Papageitaucher Fratercula arctica","artist":"Richard Bartz","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Papageitaucher_Fratercula_arctica.jpg"},{"file":"puffin-3.jpg","object":"puffin","title":"Atlantic puffin 062","artist":"OscarV055","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Atlantic_puffin_062.jpg"},{"file":"eagle-1.jpg","object":"eagle","title":"Bald Eagle Portrait","artist":"Saffron Blaze","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Bald_Eagle_Portrait.jpg"},{"file":"eagle-2.jpg","object":"eagle","title":"Bald Eagle Head sq","artist":"Martin Falbisoner","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Bald_Eagle_Head_sq.jpg"},{"file":"eagle-3.jpg","object":"eagle","title":"African fish eagle (Haliaeetus vocifer) Ethiopia","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:African_fish_eagle_(Haliaeetus_vocifer)_Ethiopia.jpg"},{"file":"eagle-4.jpg","object":"eagle","title":"White tailed eagle raftsund square crop","artist":"Christoph Müller (http://www.christophmueller.org)","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:White_tailed_eagle_raftsund_square_crop.jpg"},{"file":"robin-1.jpg","object":"robin","title":"Erithacus rubecula with cocked head","artist":"Francis C. Franklin","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Erithacus_rubecula_with_cocked_head.jpg"},{"file":"robin-2.jpg","object":"robin","title":"European Robin (Erithacus rubecula)","artist":"Trachemys","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:European_Robin_(Erithacus_rubecula).jpg"},{"file":"robin-3.jpg","object":"robin","title":"Erithacus rubecula 1 (Martin Mecnarowski)","artist":"Martin Mecnarowski (http://www.photomecan.eu/)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Erithacus_rubecula_1_(Martin_Mecnarowski).jpg"},{"file":"chicken-1.jpg","object":"chicken","title":"Female pair","artist":"Andrei Niemimäki from Turku, Finland","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Male_and_female_chicken_sitting_together.jpg"},{"file":"chicken-2.jpg","object":"chicken","title":"Gallus gallus domesticus - Vogelpark Steinen 03","artist":"H. Zell","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Gallus_gallus_domesticus_-_Vogelpark_Steinen_03.jpg"},{"file":"chicken-3.jpg","object":"chicken","title":"Chicken February 2009-1","artist":"Alvesgaspar","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Chicken_February_2009-1.jpg"},{"file":"chicken-4.jpg","object":"chicken","title":"Gallus gallus domesticus, Hahn","artist":"Böhringer friedrich","license":"CC BY-SA 2.5","source":"https://commons.wikimedia.org/wiki/File:Gallus_gallus_domesticus,_Hahn.JPG"},{"file":"orca-1.jpg","object":"orca","title":"Killerwhales jumping","artist":"Robert Pittman","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Killerwhales_jumping.jpg"},{"file":"orca-2.jpg","object":"orca","title":"Orca porpoising","artist":"Minette Layne from Seattle, Washington, USA","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Orca_porpoising.jpg"},{"file":"narwhal-1.jpg","object":"narwhal","title":"Нарвал в российской Арктике","artist":"пресс-служба ПАО \\"Газпром нефть\\"","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:%D0%9D%D0%B0%D1%80%D0%B2%D0%B0%D0%BB_%D0%B2_%D1%80%D0%BE%D1%81%D1%81%D0%B8%D0%B9%D1%81%D0%BA%D0%BE%D0%B9_%D0%90%D1%80%D0%BA%D1%82%D0%B8%D0%BA%D0%B5.jpg"},{"file":"narwhal-2.jpg","object":"narwhal","title":"Narwhal tail above surface","artist":"Gazprom neft","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Narwhal_tail_above_surface.jpg"},{"file":"narwhal-3.jpg","object":"narwhal","title":"Pod Monodon monoceros","artist":"Dr. Kristin Laidre, Polar Science Center, UW NOAA/OAR/OER","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Pod_Monodon_monoceros.jpg"},{"file":"beluga-1.jpg","object":"beluga","title":"Beluga03","artist":"(Greg5030)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Beluga03.jpg"},{"file":"beluga-2.jpg","object":"beluga","title":"Beluga whale","artist":"FaysaLBinDaruL","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Beluga_whale.jpg"},{"file":"beluga-3.jpg","object":"beluga","title":"Delphinapterus leucas 2","artist":"Steve Snodgrass","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Delphinapterus_leucas_2.jpg"},{"file":"walrus-1.jpg","object":"walrus","title":"Pacific Walrus - Bull (8247646168)","artist":"Joel Garlich-Miller, U.S. Fish and Wildlife Service","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Pacific_Walrus_-_Bull_(8247646168).jpg"},{"file":"walrus-2.jpg","object":"walrus","title":"Walrus2","artist":"Togiak National Wildlife Refuge","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Walrus2.jpg"},{"file":"sea-lion-1.jpg","object":"sea-lion","title":"California sea lion in La Jolla (70568)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:California_sea_lion_in_La_Jolla_(70568).jpg"},{"file":"sea-lion-2.jpg","object":"sea-lion","title":"Sea lion head","artist":"Alexdi at English Wikipedia","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Sea_lion_head.jpg"},{"file":"sea-lion-3.jpg","object":"sea-lion","title":"Southern sea lion, L'Oceanogràfic (1)","artist":"Katie Chan","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Southern_sea_lion,_L%27Oceanogr%C3%A0fic_(1).jpg"},{"file":"sea-otter-1.jpg","object":"sea-otter","title":"Sea otter cropped","artist":"Mike Baird from Morro Bay, USA","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Sea_otter_cropped.jpg"},{"file":"sea-otter-2.jpg","object":"sea-otter","title":"Sea Otter (Enhydra lutris) (25169790524) crop","artist":"Marshal Hedin from San Diego","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Sea_Otter_(Enhydra_lutris)_(25169790524)_crop.jpg"},{"file":"manatee-1.jpg","object":"manatee","title":"Manatee with calf.PD - colour corrected","artist":"Galen Rathbun","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Manatee_with_calf.PD_-_colour_corrected.jpg"},{"file":"manatee-2.jpg","object":"manatee","title":"Manatee photo","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Manatee_photo.jpg"},{"file":"squid-1.jpg","object":"squid","title":"Sepioteuthis lessoniana (Bigfin reef squid)","artist":"Nhobgood Nick Hobgood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Sepioteuthis_lessoniana_(Bigfin_reef_squid).jpg"},{"file":"squid-2.jpg","object":"squid","title":"Bigfin reef squid (11760)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Bigfin_reef_squid_(11760).jpg"},{"file":"squid-3.jpg","object":"squid","title":"Sepioteuthis sepioidea (Caribbean Reef Squid)","artist":"Nhobgood Nick Hobgood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Sepioteuthis_sepioidea_(Caribbean_Reef_Squid).jpg"},{"file":"cuttlefish-1.jpg","object":"cuttlefish","title":"Georgia Aquarium - Cuttlefish Jan 2006","artist":"Diliff","license":"CC BY 2.5","source":"https://commons.wikimedia.org/wiki/File:Georgia_Aquarium_-_Cuttlefish_Jan_2006.jpg"},{"file":"cuttlefish-2.jpg","object":"cuttlefish","title":"Ascarosepion latimanus (Reef cuttlefish) dark coloration","artist":"Nhobgood Nick Hobgood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Ascarosepion_latimanus_(Reef_cuttlefish)_dark_coloration.jpg"},{"file":"cuttlefish-3.jpg","object":"cuttlefish","title":"Sepia officinalis (aquarium)","artist":"Hans Hillewaert","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Sepia_officinalis_(aquarium).jpg"},{"file":"stingray-1.jpg","object":"stingray","title":"Stingray in shallows","artist":"PRFenelon","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Stingray_in_shallows.jpg"},{"file":"stingray-2.png","object":"stingray","title":"NOAA diver stingray Pagan 2022","artist":"NOAA Fisheries/Raymond Boland","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:NOAA_diver_stingray_Pagan_2022.png"},{"file":"manta-ray-1.jpg","object":"manta-ray","title":"Manta birostris-Thailand","artist":"jon hanson from london, UK","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Manta_birostris-Thailand.jpg"},{"file":"manta-ray-2.jpg","object":"manta-ray","title":"Manta Ray Maui Hawaii","artist":"Oceanearthling","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Manta_Ray_Maui_Hawaii.jpg"},{"file":"manta-ray-3.jpg","object":"manta-ray","title":"Manta Ray, Bali, Indonesia","artist":"7oanna","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Manta_Ray,_Bali,_Indonesia.jpg"},{"file":"manta-ray-4.jpg","object":"manta-ray","title":"Giant oceanic manta ray","artist":"Daniel Sasse","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Giant_oceanic_manta_ray.jpg"},{"file":"pufferfish-1.jpg","object":"pufferfish","title":"Puffer Fish DSC01257","artist":"Brocken Inaglory","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Puffer_Fish_DSC01257.JPG"},{"file":"pufferfish-2.jpg","object":"pufferfish","title":"Dogface puffer (colored)","artist":"Bruxton","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Dogface_puffer_(colored).jpg"},{"file":"pufferfish-3.jpg","object":"pufferfish","title":"Takifugu poecilonotus Kaikyokan","artist":"Totti","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Takifugu_poecilonotus_Kaikyokan.jpg"},{"file":"hammerhead-1.jpg","object":"hammerhead","title":"Hammerhead Shark - Marko Dimitrijevic","artist":"Marko Dimitrijevic","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Hammerhead_Shark_-_Marko_Dimitrijevic.jpg"},{"file":"hammerhead-2.jpg","object":"hammerhead","title":"Hammerhead shark","artist":"suneko","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Hammerhead_shark.jpg"},{"file":"whale-shark-1.jpg","object":"whale-shark","title":"Whale shark Georgia aquarium","artist":"User:Zac Wolf (original), en:User:Stefan (cropping)","license":"CC BY-SA 2.5","source":"https://commons.wikimedia.org/wiki/File:Whale_shark_Georgia_aquarium.jpg"},{"file":"whale-shark-2.jpg","object":"whale-shark","title":"Whale Shark AdF","artist":"Arturo de Frias Marques","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Whale_Shark_AdF.jpg"},{"file":"whale-shark-3.jpg","object":"whale-shark","title":"Rhincodon typus fgbnms","artist":"FGBNMS/Eckert","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Rhincodon_typus_fgbnms.jpg"},{"file":"eel-1.jpg","object":"eel","title":"Moray eel","artist":"Mstroeck at en.wikipedia","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Moray_eel.jpg"},{"file":"eel-2.jpg","object":"eel","title":"Anguilla anguilla France 1","artist":"mr_capgras","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Anguilla_anguilla_France_1.jpg"},{"file":"eel-3.jpg","object":"eel","title":"Anguilla anguilla head","artist":"jujurenoult","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Anguilla_anguilla_head.jpg"},{"file":"sea-urchin-1.jpg","object":"sea-urchin","title":"Strongylocentrotus purpuratus","artist":"Minette Layne from Seattle, Washington, USA","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Strongylocentrotus_purpuratus.jpg"},{"file":"sea-urchin-2.jpg","object":"sea-urchin","title":"Sea urchin","artist":"Shizhao","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Sea_urchin.jpg"},{"file":"prawn-1.jpg","object":"prawn","title":"Palaemon serratus Croazia","artist":"Etrusko25","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Palaemon_serratus_Croazia.jpg"},{"file":"prawn-2.png","object":"prawn","title":"Shrimp or prawn from Barra de Navidad, Jalisco","artist":"Heterotrofo","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Shrimp_or_prawn_from_Barra_de_Navidad,_Jalisco.png"},{"file":"hermit-crab-1.jpg","object":"hermit-crab","title":"Hermit crab","artist":"Unknown","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Hermit_crab.jpg"},{"file":"hermit-crab-2.jpg","object":"hermit-crab","title":"Coenobita compressus","artist":"Hans Hillewaert","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Coenobita_compressus.jpg"},{"file":"sea-anemone-1.jpg","object":"sea-anemone","title":"Entacmaea quadricolor (Bubble tip anemone)","artist":"Nhobgood Nick Hobgood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Entacmaea_quadricolor_(Bubble_tip_anemone).jpg"},{"file":"sea-anemone-2.jpg","object":"sea-anemone","title":"Sea anemone baja california","artist":"Tomascastelazo","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Sea_anemone_baja_california.jpg"},{"file":"sea-slug-1.jpg","object":"sea-slug","title":"Nembrotha kubaryana","artist":"Nhobgood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Nembrotha_kubaryana.jpg"},{"file":"sea-slug-2.jpg","object":"sea-slug","title":"Chromodoris annae","artist":"Steve Childs from Lancaster, UK","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Chromodoris_annae.jpg"},{"file":"oyster-1.jpg","object":"oyster","title":"Oysters","artist":"Daniel Schwen","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Oysters.jpg"},{"file":"oyster-2.jpg","object":"oyster","title":"Pearl oyster","artist":"Manfred Heyde","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Pearl_oyster.jpg"},{"file":"lionfish-1.jpg","object":"lionfish","title":"Pterois volitans Manado-e","artist":"Jens Petersen (Edit by Olegiwit)","license":"CC BY 2.5","source":"https://commons.wikimedia.org/wiki/File:Pterois_volitans_Manado-e.jpg"},{"file":"lionfish-2.jpg","object":"lionfish","title":"Red lionfish near Gilli Banta Island","artist":"Alexander Vasenin","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Red_lionfish_near_Gilli_Banta_Island.JPG"},{"file":"sunfish-1.jpg","object":"sunfish","title":"Mola mola","artist":"U.S. National Oceanic and Atmospheric Administration","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Mola_mola.jpg"},{"file":"sunfish-2.jpg","object":"sunfish","title":"Sunfish2","artist":"Per-Ola Norman","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Sunfish2.jpg"},{"file":"sea-cucumber-1.jpg","object":"sea-cucumber","title":"Sea cucumbers at North Friskies Pinnacle P5197845","artist":"Peter Southwood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Sea_cucumbers_at_North_Friskies_Pinnacle_P5197845.JPG"},{"file":"sea-cucumber-2.jpg","object":"sea-cucumber","title":"Florida Sea Cucumber Holothuria floridana crop rotate","artist":"seanpmyers","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Florida_Sea_Cucumber_Holothuria_floridana_crop_rotate.jpg"},{"file":"sea-cucumber-3.jpg","object":"sea-cucumber","title":"Actinopyga echinites1","artist":"François Michonneau","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Actinopyga_echinites1.jpg"},{"file":"blue-tang-1.jpg","object":"blue-tang","title":"Paracanthurus hepatus","artist":"Silvio Tanaka","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Paracanthurus_hepatus.jpg"},{"file":"blue-tang-2.jpg","object":"blue-tang","title":"Blue Tang","artist":"Unknown","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Blue_Tang.jpg"},{"file":"blue-tang-3.jpg","object":"blue-tang","title":"Atlantic Blue Tang (Acanthurus coeruleus)","artist":"DRVIP93","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Atlantic_Blue_Tang_(Acanthurus_coeruleus).jpg"},{"file":"angelfish-1.jpg","object":"angelfish","title":"Pomacanthus imperator","artist":"NOAA Mr. Mohammed Al Momany, Aqaba, Jordan","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Pomacanthus_imperator.jpg"},{"file":"angelfish-2.jpg","object":"angelfish","title":"Altum Angelfish (Pterophyllum altum) (3152823826)","artist":"Cliff from Arlington, Virginia, USA","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Altum_Angelfish_(Pterophyllum_altum)_(3152823826).jpg"},{"file":"angelfish-3.jpg","object":"angelfish","title":"Freshwater angelfish biodome","artist":"mendel","license":"CC BY-SA 1.0","source":"https://commons.wikimedia.org/wiki/File:Freshwater_angelfish_biodome.jpg"},{"file":"nautilus-1.jpg","object":"nautilus","title":"Nautilus Palau","artist":"Manuae","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Nautilus_belauensis_from_Palau.jpg"},{"file":"nautilus-2.jpg","object":"nautilus","title":"Nautilus pompilius","artist":"Unknown","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Nautilus_pompilius.jpg"},{"file":"parrotfish-1.jpg","object":"parrotfish","title":"Scarus ghobban","artist":"LASZLO ILYES from Cleveland, Ohio, USA","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Scarus_ghobban.jpg"},{"file":"parrotfish-2.jpg","object":"parrotfish","title":"Quoy's parrotfish (Scarus quoyi) (26887272167)","artist":"Rickard Zerpe","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Quoy%27s_parrotfish_(Scarus_quoyi)_(26887272167).jpg"},{"file":"sawfish-1.jpg","object":"sawfish","title":"Pristis pristis - Georgia Aquarium Jan 2006","artist":"Diliff","license":"CC BY 2.5","source":"https://commons.wikimedia.org/wiki/File:Pristis_pristis_-_Georgia_Aquarium_Jan_2006.jpg"},{"file":"sawfish-2.jpg","object":"sawfish","title":"Freshwater Sawfish Aquarium of the Pacific","artist":"Jerry","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Freshwater_Sawfish_Aquarium_of_the_Pacific.jpg"},{"file":"coral-1.jpg","object":"coral","title":"Coral Outcrop Flynn Reef","artist":"Toby Hudson","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Coral_Outcrop_Flynn_Reef.jpg"},{"file":"coral-2.jpg","object":"coral","title":"Soft coral peach komodo","artist":"Nhobgood Nick Hobgood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Soft_coral_peach_komodo.jpg"},{"file":"coral-3.jpg","object":"coral","title":"Coral reef aquarium","artist":"Mantragayatri","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Coral_reef_aquarium.jpg"},{"file":"blue-tit-1.jpg","object":"blue-tit","title":"Eurasian blue tit Lancashire","artist":"Francis Franklin","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Eurasian_blue_tit_Lancashire.jpg"},{"file":"blue-tit-2.jpg","object":"blue-tit","title":"Cyanistes caeruleus 3 Luc Viatour","artist":"Luc Viatour","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Cyanistes_caeruleus_3_Luc_Viatour.jpg"},{"file":"blue-tit-3.jpg","object":"blue-tit","title":"Cyanistes caeruleus sitting on branch","artist":"Martin Kunz","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Cyanistes_caeruleus_sitting_on_branch.jpg"},{"file":"blackbird-1.jpg","object":"blackbird","title":"Common Blackbird","artist":"Andreas Trepte","license":"CC BY-SA 2.5","source":"https://commons.wikimedia.org/wiki/File:Common_Blackbird.jpg"},{"file":"blackbird-2.jpg","object":"blackbird","title":"Common blackbird (Turdus merula) male, young adult","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Common_blackbird_(Turdus_merula)_male,_young_adult.jpg"},{"file":"sparrow-1.jpg","object":"sparrow","title":"Passer domesticus male (15)","artist":"Adamo","license":"CC BY 2.0 de","source":"https://commons.wikimedia.org/wiki/File:Passer_domesticus_male_(15).jpg"},{"file":"sparrow-2.jpg","object":"sparrow","title":"House sparrow male in Prospect Park (53532)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:House_sparrow_male_in_Prospect_Park_(53532).jpg"},{"file":"sparrow-3.jpg","object":"sparrow","title":"House Sparrow, England - May 09","artist":"Diliff","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:House_Sparrow,_England_-_May_09.jpg"},{"file":"starling-1.jpg","object":"starling","title":"Sturnus vulgaris 2","artist":"Emőke Dénes","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Sturnus_vulgaris_2.jpg"},{"file":"starling-2.jpg","object":"starling","title":"Sturnus vulgaris -California-8","artist":"Ingrid Taylar","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Sturnus_vulgaris_-California-8.jpg"},{"file":"starling-3.jpg","object":"starling","title":"European starling in CP (33849)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:European_starling_in_CP_(33849).jpg"},{"file":"magpie-1.jpg","object":"magpie","title":"Pica pica - Compans Caffarelli - 2012-03-16","artist":"Pierre-Selim","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Pica_pica_-_Compans_Caffarelli_-_2012-03-16.jpg"},{"file":"magpie-2.jpg","object":"magpie","title":"Eurasian magpie (Pica pica)","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Eurasian_magpie_(Pica_pica).jpg"},{"file":"crow-1.jpg","object":"crow","title":"Corvus corone -near Canford Cliffs, Poole, England-8","artist":"Ian Kirk from Broadstone, Dorset, UK","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Corvus_corone_-near_Canford_Cliffs,_Poole,_England-8.jpg"},{"file":"crow-2.jpg","object":"crow","title":"Carrion crow (Corvus corone) head","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Carrion_crow_(Corvus_corone)_head.jpg"},{"file":"crow-3.jpg","object":"crow","title":"Corvus corone Bob 20190916 t170115","artist":"Marie-Lan Taÿ Pamart","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Corvus_corone_Bob_20190916_t170115.jpg"},{"file":"pigeon-1.jpg","object":"pigeon","title":"Rock dove - natures pics","artist":"Alan D. Wilson, www.naturespicsonline.com","license":"CC BY-SA 2.5","source":"https://commons.wikimedia.org/wiki/File:Rock_dove_-_natures_pics.jpg"},{"file":"pigeon-2.jpg","object":"pigeon","title":"Common pigeon at Waterlow Park, London 01","artist":"Satdeep Gill","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Common_pigeon_at_Waterlow_Park,_London_01.jpg"},{"file":"pigeon-3.jpg","object":"pigeon","title":"Perching pigeon in Birkenhead Park","artist":"Rodhullandemu","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Perching_pigeon_in_Birkenhead_Park.jpg"},{"file":"seagull-1.jpg","object":"seagull","title":"Seagull July 2014-2","artist":"Alvesgaspar","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Seagull_July_2014-2.jpg"},{"file":"seagull-2.jpg","object":"seagull","title":"Larus argentatus, at Oslo Opera House","artist":"Johannes Østby","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Larus_argentatus,_at_Oslo_Opera_House.jpg"},{"file":"goose-1.jpg","object":"goose","title":"Greylag goose (Anser anser)","artist":"Hobbyfotowiki","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Greylag_goose_(Anser_anser).jpg"},{"file":"goose-2.jpg","object":"goose","title":"Domestic Goose","artist":"JJ Harrison","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Domestic_Goose.jpg"},{"file":"kingfisher-1.jpg","object":"kingfisher","title":"Common kingfisher (Alcedo atthis)","artist":"Vinay bhat","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Common_kingfisher_(Alcedo_atthis).jpg"},{"file":"kingfisher-2.jpg","object":"kingfisher","title":"Common Kingfisher Alcedo atthis","artist":"Andreas Trepte","license":"CC BY-SA 2.5","source":"https://commons.wikimedia.org/wiki/File:Common_Kingfisher_Alcedo_atthis.jpg"},{"file":"kingfisher-3.jpg","object":"kingfisher","title":"Common kingfisher on a branch opening its wings","artist":"Alexis LOURS","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Common_kingfisher_on_a_branch_opening_its_wings.jpg"},{"file":"woodpecker-1.jpg","object":"woodpecker","title":"Dendrocopos major 1 (Martin Mecnarowski)","artist":"Martin Mecnarowski (http://www.photomecan.eu/)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Dendrocopos_major_1_(Martin_Mecnarowski).jpg"},{"file":"woodpecker-2.jpg","object":"woodpecker","title":"European green woodpecker (21737)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:European_green_woodpecker_(21737).jpg"},{"file":"woodpecker-3.jpg","object":"woodpecker","title":"Downy woodpecker in PP (90879)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Downy_woodpecker_in_PP_(90879).jpg"},{"file":"heron-1.jpg","object":"heron","title":"Grey heron (Ardea cinerea)","artist":"Charles J. Sharp","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Grey_heron_(Ardea_cinerea).jpg"},{"file":"heron-2.jpg","object":"heron","title":"Ardea cinerea - Pak Thale","artist":"JJ Harrison (https://www.jjharrison.com.au/)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Ardea_cinerea_-_Pak_Thale.jpg"},{"file":"hummingbird-1.jpg","object":"hummingbird","title":"Anna's hummingbird (41124)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Anna%27s_hummingbird_(41124).jpg"},{"file":"hummingbird-2.jpg","object":"hummingbird","title":"Cinnamon hummingbird (Amazilia rutila) in flight Los Tarrales","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Cinnamon_hummingbird_(Amazilia_rutila)_in_flight_Los_Tarrales.jpg"},{"file":"hummingbird-3.jpg","object":"hummingbird","title":"Volcano hummingbird (Selasphorus flammula) female in flight 2","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Volcano_hummingbird_(Selasphorus_flammula)_female_in_flight_2.jpg"},{"file":"ostrich-1.jpg","object":"ostrich","title":"Struthio camelus - Etosha 2014 (1)","artist":"Yathin S Krishnappa","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Struthio_camelus_-_Etosha_2014_(1).jpg"},{"file":"ostrich-2.jpg","object":"ostrich","title":"Struthio camelus portrait Whipsnade Zoo","artist":"William Warby","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Struthio_camelus_portrait_Whipsnade_Zoo.jpg"},{"file":"ostrich-3.jpg","object":"ostrich","title":"Struthio camelus - male - Rülzheim","artist":"H. Zell","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Struthio_camelus_-_male_-_R%C3%BClzheim.jpg"},{"file":"emu-1.jpg","object":"emu","title":"Emu 1 - Tidbinbilla","artist":"JJ Harrison (https://www.jjharrison.com.au/)","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Emu_1_-_Tidbinbilla.jpg"},{"file":"emu-2.jpg","object":"emu","title":"Emu walking","artist":"Sklmsta","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Emu_walking.JPG"},{"file":"kiwi-1.jpg","object":"kiwi","title":"TeTuatahianui","artist":"Maungatautari Ecological Island Trust","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:TeTuatahianui.jpg"},{"file":"kiwi-2.jpg","object":"kiwi","title":"Apteryx mantelli -Rotorua, North Island, New Zealand-8a","artist":"The.Rohit","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Apteryx_mantelli_-Rotorua,_North_Island,_New_Zealand-8a.jpg"},{"file":"pelican-1.jpg","object":"pelican","title":"Pelecanus occidentalis","artist":"mikebaird","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Pelecanus_occidentalis.jpg"},{"file":"pelican-2.jpg","object":"pelican","title":"Pelecanus occidentalis at Bodega Harbor","artist":"Frank Schulenburg","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Pelecanus_occidentalis_at_Bodega_Harbor.jpg"},{"file":"pelican-3.jpg","object":"pelican","title":"Australian Pelican Kioloa","artist":"Toby Hudson","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Australian_Pelican_Kioloa.jpg"},{"file":"pelican-4.jpg","object":"pelican","title":"Great white pelican (Pelecanus onocrotalus) head","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Great_white_pelican_(Pelecanus_onocrotalus)_head.jpg"},{"file":"stork-1.jpg","object":"stork","title":"Zentbechhofen Störche Nest-20200319-RM-151747","artist":"Ermell","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Zentbechhofen_St%C3%B6rche_Nest-20200319-RM-151747.jpg"},{"file":"stork-2.jpg","object":"stork","title":"Vola Storks 02","artist":"Scotch Mist","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Vola_Storks_02.jpg"},{"file":"vulture-1.jpg","object":"vulture","title":"Griffon vulture takeoff","artist":"Artemy Voikhansky","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Griffon_vulture_takeoff.jpg"},{"file":"vulture-2.jpg","object":"vulture","title":"Gyps rueppellii -Nairobi National Park, Kenya-8-4c","artist":"Gyps_rueppellii_-Nairobi_National_Park,_Kenya-8.jpg: Jorge Láscar from Bogotá, Colombia derivative work: Snowmanradio (talk)","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Gyps_rueppellii_-Nairobi_National_Park,_Kenya-8-4c.jpg"},{"file":"falcon-1.jpg","object":"falcon","title":"Peregrine falcon (Australia)","artist":"Norbert Fischer","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Peregrine_falcon_(Australia).JPG"},{"file":"falcon-2.jpg","object":"falcon","title":"Brown falcon1444","artist":"Benjamint444","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Brown_falcon1444.jpg"},{"file":"turkey-1.jpg","object":"turkey","title":"Wild Turkey","artist":"Malcolm","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Wild_Turkey.jpg"},{"file":"turkey-2.jpg","object":"turkey","title":"Male wild turkey (Meleagris gallopavo) strutting","artist":"Frank Schulenburg","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Male_wild_turkey_(Meleagris_gallopavo)_strutting.jpg"},{"file":"wren-1.jpg","object":"wren","title":"Eurasian wren (Troglodytes troglodytes)","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Eurasian_wren_(Troglodytes_troglodytes).jpg"},{"file":"wren-2.jpg","object":"wren","title":"Eurasian wren 2023 12 31 02","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Eurasian_wren_2023_12_31_02.jpg"},{"file":"wren-3.jpg","object":"wren","title":"Eurasian wren Franconville 04","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Eurasian_wren_Franconville_04.jpg"},{"file":"goldfinch-1.jpg","object":"goldfinch","title":"Carduelis carduelis close up","artist":"Francis C. Franklin","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Carduelis_carduelis_close_up.jpg"},{"file":"goldfinch-2.jpg","object":"goldfinch","title":"European goldfinch (Carduelis carduelis) male","artist":"Charles J. Sharp","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:European_goldfinch_(Carduelis_carduelis)_male.jpg"},{"file":"goldfinch-3.jpg","object":"goldfinch","title":"Carduelis carduelis (2012)","artist":"Pierre Dalous","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Carduelis_carduelis_(2012).jpg"},{"file":"swallow-1.jpg","object":"swallow","title":"Landsvale","artist":"Malene Thyssen","license":"CC BY 2.5","source":"https://commons.wikimedia.org/wiki/File:Landsvale.jpg"},{"file":"swallow-2.jpg","object":"swallow","title":"Barn swallow in Montezuma (14460)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Barn_swallow_in_Montezuma_(14460).jpg"},{"file":"budgie-1.jpg","object":"budgie","title":"Melopsittacus undulatus -Australia-8","artist":"Guillaume PILLET from Cachan, France","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Melopsittacus_undulatus_-Australia-8.jpg"},{"file":"budgie-2.jpg","object":"budgie","title":"Melopsittacus undulatus - Vogelpark Steinen 02","artist":"H. Zell","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Melopsittacus_undulatus_-_Vogelpark_Steinen_02.jpg"},{"file":"cockatoo-1.jpg","object":"cockatoo","title":"Cacatua galerita Tas 2","artist":"JJ Harrison (https://www.jjharrison.com.au/)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Cacatua_galerita_Tas_2.jpg"},{"file":"cockatoo-2.jpg","object":"cockatoo","title":"Major Mitchell Cockatoo 2018","artist":"DILIN","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Major_Mitchell_Cockatoo_2018.jpg"},{"file":"albatross-1.jpg","object":"albatross","title":"Diomedea exulans in flight - SE Tasmania","artist":"JJ Harrison (https://tiny.jjharrison.com.au/t/fCEqOJC1cJUcoIOa)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Diomedea_exulans_in_flight_-_SE_Tasmania.jpg"},{"file":"albatross-2.jpg","object":"albatross","title":"Wandering Albatross- east of the Tasman Peninsula","artist":"JJ Harrison","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Wandering_Albatross-_east_of_the_Tasman_Peninsula.jpg"},{"file":"pheasant-1.jpg","object":"pheasant","title":"Phasianus colchicus 2 tom (Lukasz Lukasik)","artist":"Unknown","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Phasianus_colchicus_2_tom_(Lukasz_Lukasik).jpg"},{"file":"pheasant-2.jpg","object":"pheasant","title":"Common pheasant (Phasianus colchicus) male","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Common_pheasant_(Phasianus_colchicus)_male.jpg"},{"file":"pheasant-3.jpg","object":"pheasant","title":"Common pheasant (Phasianus colchicus) male 2","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Common_pheasant_(Phasianus_colchicus)_male_2.jpg"},{"file":"jay-1.jpg","object":"jay","title":"Garrulus glandarius 1 Luc Viatour","artist":"Luc Viatour","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Garrulus_glandarius_1_Luc_Viatour.jpg"},{"file":"jay-2.jpg","object":"jay","title":"Garrulus glandarius - Eurasian Jay 01","artist":"Zeynel Cebeci","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Garrulus_glandarius_-_Eurasian_Jay_01.jpg"},{"file":"bullfinch-1.jpg","object":"bullfinch","title":"Bullfinch male","artist":"Francis Franklin","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Bullfinch_male.jpg"},{"file":"bullfinch-2.jpg","object":"bullfinch","title":"Bullfinch in Hampshire","artist":"Andy Morffew","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Bullfinch_in_Hampshire.jpg"},{"file":"canary-1.jpg","object":"canary","title":"Serinus canaria -Parque Rural del Nublo, Gran Canaria, Spain -male-8a","artist":"Juan Emilio","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Serinus_canaria_-Parque_Rural_del_Nublo,_Gran_Canaria,_Spain_-male-8a.jpg"},{"file":"canary-2.jpg","object":"canary","title":"2 canaries (serinus canaria)","artist":"Yavor Momchilov Uzunov (talk)","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:2_canaries_(serinus_canaria).jpg"},{"file":"hawk-1.jpg","object":"hawk","title":"Red-tailed hawk (44371)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Red-tailed_hawk_(44371).jpg"},{"file":"hawk-2.jpg","object":"hawk","title":"Cooper's hawk in Prospect Park (22513)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Cooper%27s_hawk_in_Prospect_Park_(22513).jpg"},{"file":"hawk-3.jpg","object":"hawk","title":"Red-tailed hawk (23114)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Red-tailed_hawk_(23114).jpg"},{"file":"kookaburra-1.jpg","object":"kookaburra","title":"Dacelo novaeguineae waterworks","artist":"JJ Harrison (https://www.jjharrison.com.au/)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Dacelo_novaeguineae_waterworks.jpg"},{"file":"kookaburra-2.jpg","object":"kookaburra","title":"Kookaburra Perth","artist":"Shea Walsh","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Kookaburra_Perth.jpg"},{"file":"chaffinch-1.jpg","object":"chaffinch","title":"Fringilla coelebs chaffinch male edit2","artist":"MichaelMaggs – Edited (sharpened, down-sampled, contrast corrected, noise removed) by: Arad","license":"CC BY-SA 2.5","source":"https://commons.wikimedia.org/wiki/File:Fringilla_coelebs_chaffinch_male_edit2.jpg"},{"file":"chaffinch-2.jpg","object":"chaffinch","title":"Male Chaffinch - Fringilla coelebs","artist":"caroline legg","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Male_Chaffinch_-_Fringilla_coelebs.jpg"},{"file":"chaffinch-3.jpg","object":"chaffinch","title":"Chaffinch (Fringilla coelebs) male","artist":"Charles J. Sharp","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Chaffinch_(Fringilla_coelebs)_male.jpg"},{"file":"raven-1.jpg","object":"raven","title":"Corvus corax (NPS)","artist":"National Park Service","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Corvus_corax_(NPS).jpg"},{"file":"raven-2.jpg","object":"raven","title":"Jubilee and Munin, Ravens, Tower of London 2016-04-30","artist":"Colin","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Jubilee_and_Munin,_Ravens,_Tower_of_London_2016-04-30.jpg"},{"file":"pluto-1.jpg","object":"pluto","title":"Pluto-01 Stern 03 Pluto Color TXT","artist":"NASA / Johns Hopkins University Applied Physics Laboratory / Southwest Research Institute","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Pluto-01_Stern_03_Pluto_Color_TXT.jpg"},{"file":"pluto-2.jpg","object":"pluto","title":"Pluto in True Color - High-Res","artist":"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute/Alex Parker","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Pluto_in_True_Color_-_High-Res.jpg"},{"file":"io-1.jpg","object":"io","title":"Io highest resolution true color","artist":"NASA / JPL / University of Arizona","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Io_highest_resolution_true_color.jpg"},{"file":"io-2.png","object":"io","title":"Io mosaic in true color","artist":"zelario12","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Io_mosaic_in_true_color.png"},{"file":"titan-1.jpg","object":"titan","title":"Titan globe","artist":"NASA/JPL/Space Science Institute","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Titan_globe.jpg"},{"file":"titan-2.jpg","object":"titan","title":"Titan in true color by Kevin M. Gill","artist":"NASA/JPL-Caltech/SSI/Kevin M. Gill","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Titan_in_true_color_by_Kevin_M._Gill.jpg"},{"file":"comet-1.jpg","object":"comet","title":"Comet McNaught CJB","artist":"Chris Baird","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Comet_McNaught_CJB.jpg"},{"file":"comet-2.jpg","object":"comet","title":"Comet McNaught (img 4937)","artist":"ESO/H.H.Heyer","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Comet_McNaught_(img_4937).jpg"},{"file":"orion-nebula-1.jpg","object":"orion-nebula","title":"Orion Nebula - Hubble 2006 mosaic 18000","artist":"NASA, ESA, M. Robberto (Space Telescope Science Institute/ESA) and the Hubble Space Telescope Orion Treasury Project Team","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg"},{"file":"orion-nebula-2.jpg","object":"orion-nebula","title":"Hubble Optical Image of Orion Nebula (2007-orion-more-2)","artist":"(Credit: NASA/ESA/STScI/AURA/The Hubble Heritage Team )","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Hubble_Optical_Image_of_Orion_Nebula_(2007-orion-more-2).jpg"},{"file":"ring-nebula-1.jpg","object":"ring-nebula","title":"M57 The Ring Nebula","artist":"The Hubble Heritage Team (AURA/STScI/NASA)","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:M57_The_Ring_Nebula.JPG"},{"file":"ring-nebula-2.jpg","object":"ring-nebula","title":"Ring Nebula","artist":"The Hubble Heritage Team (AURA/STScI/NASA)","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Ring_Nebula.jpg"},{"file":"pillars-of-creation-1.jpg","object":"pillars-of-creation","title":"Pillars of creation 2014 HST WFC3-UVIS full-res denoised","artist":"NASA, ESA, and the Hubble Heritage Team (STScI/AURA)","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg"},{"file":"pillars-of-creation-2.jpg","object":"pillars-of-creation","title":"Pillars of Creation (NIRCam Image)","artist":"SCIENCE: NASA, ESA, CSA, STScI; IMAGE PROCESSING: Joseph DePasquale (STScI), Anton M. Koekemoer (STScI), Alyssa Pagan (STScI)","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Pillars_of_Creation_(NIRCam_Image).jpg"},{"file":"spiral-galaxy-1.png","object":"spiral-galaxy","title":"M74 Galaxy","artist":"Juan lacruz","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:M74_Galaxy.png"},{"file":"spiral-galaxy-2.png","object":"spiral-galaxy","title":"M74 3.6 5.8 8.0 microns spitzer","artist":"No machine-readable author provided. Med assumed (based on copyright claims).","license":"CC BY 2.5","source":"https://commons.wikimedia.org/wiki/File:M74_3.6_5.8_8.0_microns_spitzer.png"},{"file":"ring-galaxy-1.jpg","object":"ring-galaxy","title":"Hoag's object","artist":"NASA and The Hubble Heritage Team (STScI/AURA); Acknowledgment: Ray A. Lucas (STScI/AURA)","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Hoag%27s_object.jpg"},{"file":"ring-galaxy-2.jpg","object":"ring-galaxy","title":"Hoags Object","artist":"R. Lucas (STScI/AURA), Hubble Heritage Team, NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Hoags_Object.jpg"},{"file":"milky-way-1.jpg","object":"milky-way","title":"036 Milky Way during Perseids seen from Oeschinensee with water reflections Photo by Giles Laurent","artist":"Giles Laurent","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:036_Milky_Way_during_Perseids_seen_from_Oeschinensee_with_water_reflections_Photo_by_Giles_Laurent.jpg"},{"file":"milky-way-2.jpg","object":"milky-way","title":"Milky Way Front and Center (iotw2334a)","artist":"CTIO/NOIRLab/NSF/AURA/T. Slovinský","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Milky_Way_Front_and_Center_(iotw2334a).jpg"},{"file":"black-hole-1.jpg","object":"black-hole","title":"Black hole - Messier 87","artist":"Event Horizon Telescope","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Black_hole_-_Messier_87.jpg"},{"file":"black-hole-2.jpg","object":"black-hole","title":"Black hole - Messier 87 crop max res","artist":"Event Horizon Telescope, uploader cropped and converted TIF to JPG","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Black_hole_-_Messier_87_crop_max_res.jpg"},{"file":"star-cluster-1.jpg","object":"star-cluster","title":"Pleiades large","artist":"NASA, ESA, AURA/Caltech, Palomar Observatory The science team consists of: D. Soderblom and E. Nelan (STScI), F. Benedict and B. Arthur (U. Texas), and B. Jones (Lick Obs.)","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Pleiades_large.jpg"},{"file":"star-cluster-2.jpg","object":"star-cluster","title":"Pleiades star cluster","artist":"Gravitatas","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Pleiades_star_cluster.jpg"},{"file":"iss-1.jpg","object":"iss","title":"STS-134 International Space Station after undocking","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:STS-134_International_Space_Station_after_undocking.jpg"},{"file":"iss-2.jpg","object":"iss","title":"International Space Station after undocking of STS-132","artist":"NASA/Crew of STS-132","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:International_Space_Station_after_undocking_of_STS-132.jpg"},{"file":"tiangong-1.jpg","object":"tiangong","title":"Chinese Tiangong Space Station","artist":"Shujianyang","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Chinese_Tiangong_Space_Station.jpg"},{"file":"tiangong-2.jpg","object":"tiangong","title":"Rear view of Tiangong Space Station","artist":"China Manned Space Engineering Office","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Rear_view_of_Tiangong_Space_Station.jpg"},{"file":"hubble-1.jpg","object":"hubble","title":"Hubble 2009 close-up","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Hubble_2009_close-up.jpg"},{"file":"hubble-2.jpg","object":"hubble","title":"Hubble Space Telescope (27946391011)","artist":"NASA Hubble Space Telescope","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Hubble_Space_Telescope_(27946391011).jpg"},{"file":"voyager-1.jpg","object":"voyager","title":"Voyager spacecraft","artist":"NASA/JPL","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Voyager_spacecraft.jpg"},{"file":"voyager-2.jpg","object":"voyager","title":"Voyager spacecraft (cropped2)","artist":"NASA/JPL","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Voyager_spacecraft_(cropped2).jpg"},{"file":"jwst-1.jpg","object":"jwst","title":"James Webb Space Telescope Mirror37","artist":"NASA/MSFC/David Higginbotham/Emmett Given","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:James_Webb_Space_Telescope_Mirror37.jpg"},{"file":"jwst-2.jpg","object":"jwst","title":"James Webb Space Telescope Mirrors Will Piece Together Cosmic Puzzles (30108124923)","artist":"Chris Gunn","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:James_Webb_Space_Telescope_Mirrors_Will_Piece_Together_Cosmic_Puzzles_(30108124923).jpg"},{"file":"curiosity-1.jpg","object":"curiosity","title":"Curiosity rover first selfie at Rocknest Sol 85 (53095922486)","artist":"semeion.photo","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Curiosity_rover_first_selfie_at_Rocknest_Sol_85_(53095922486).jpg"},{"file":"curiosity-2.jpg","object":"curiosity","title":"Curiosity rover selfie at Mont Mercou Sol 3070 (53677088587)","artist":"semeion.photo","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Curiosity_rover_selfie_at_Mont_Mercou_Sol_3070_(53677088587).jpg"},{"file":"space-shuttle-1.jpg","object":"space-shuttle","title":"STS120LaunchHiRes-edit1","artist":"NASA; edited by jjron (tilt corrected)","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:STS120LaunchHiRes-edit1.jpg"},{"file":"space-shuttle-2.jpg","object":"space-shuttle","title":"Space Shuttle Columbia launching","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Space_Shuttle_Columbia_launching.jpg"},{"file":"saturn-v-1.jpg","object":"saturn-v","title":"Apollo 11 Launch2","artist":"NASA; restored by Michel Vuijlsteke","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Apollo_11_Launch2.jpg"},{"file":"saturn-v-2.jpg","object":"saturn-v","title":"Saturn V Rocket -- Johnson Space Center","artist":"Jim Evans","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Saturn_V_Rocket_--_Johnson_Space_Center.jpg"},{"file":"lunar-module-1.jpg","object":"lunar-module","title":"Apollo 15 flag, rover, LM, Irwin","artist":"Astronaut David R. Scott, Apollo 15 commander.","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Apollo_15_flag,_rover,_LM,_Irwin.jpg"},{"file":"lunar-module-2.jpg","object":"lunar-module","title":"Apollo 11 Lunar Lander - 5927 NASA","artist":"Neil Armstrong","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Apollo_11_Lunar_Lander_-_5927_NASA.jpg"},{"file":"astronaut-1.jpg","object":"astronaut","title":"STS-116 spacewalk 1","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:STS-116_spacewalk_1.jpg"},{"file":"astronaut-2.jpg","object":"astronaut","title":"Bruce McCandless II during EVA in 1984","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Bruce_McCandless_II_during_EVA_in_1984.jpg"},{"file":"blue-whale-1.jpg","object":"blue-whale","title":"Faroe stamp 402 blue whale (Balaenoptera musculus) crop","artist":"Postverk Føroya - Philatelic Office","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Faroe_stamp_402_blue_whale_(Balaenoptera_musculus)_crop.jpg"},{"file":"blue-whale-2.jpg","object":"blue-whale","title":"Blue-whale","artist":"NOAA Fisheries/Lisa Conger","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Blue-whale.jpg"},{"file":"dugong-1.jpg","object":"dugong","title":"Dugong Marsa Alam","artist":"Julien Willem","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Dugong_Marsa_Alam.jpg"},{"file":"dugong-2.jpg","object":"dugong","title":"Dugong (Dugong dugon) (Ifremer 00617-72913)","artist":"Jerome Paillet (IFREMER, Laboratoire d'Océanographie Physique et Spatiale, Centre Bretagne - ZI de la Pointe du Diable - CS 10070 - 29280 Plouzané)","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Dugong_(Dugong_dugon)_(Ifremer_00617-72913).jpg"},{"file":"elephant-seal-1.jpg","object":"elephant-seal","title":"Mirounga leonina","artist":"Butterfly austral - Serge Ouachée","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Mirounga_leonina.jpg"},{"file":"elephant-seal-2.jpg","object":"elephant-seal","title":"Mirounga angustirostris calling 1 edit","artist":"Grendelkhan","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Mirounga_angustirostris_calling_1_edit.jpg"},{"file":"leopard-seal-1.jpg","object":"leopard-seal","title":"Antarctic Sound-2016-Brown Bluff–Leopard seal (Hydrurga leptonyx) 05","artist":"Godot13","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Antarctic_Sound-2016-Brown_Bluff%E2%80%93Leopard_seal_(Hydrurga_leptonyx)_05.jpg"},{"file":"leopard-seal-2.jpg","object":"leopard-seal","title":"Antarctic Sound-2016-Brown Bluff–Leopard seal (Hydrurga leptonyx) 04","artist":"Godot13","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Antarctic_Sound-2016-Brown_Bluff%E2%80%93Leopard_seal_(Hydrurga_leptonyx)_04.jpg"},{"file":"mussel-1.jpg","object":"mussel","title":"Mytilus edulis 002","artist":"H. Zell","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Mytilus_edulis_002.jpg"},{"file":"mussel-2.jpg","object":"mussel","title":"Mytilus edulis var. flavida 01","artist":"H. Zell","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Mytilus_edulis_var._flavida_01.jpg"},{"file":"clam-1.jpg","object":"clam","title":"Mercenaria mercenaria","artist":"本人","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Mercenaria_mercenaria.jpg"},{"file":"clam-2.jpg","object":"clam","title":"LittleNeck clams USDA96c1862","artist":"Ken Hammond","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:LittleNeck_clams_USDA96c1862.jpg"},{"file":"limpet-1.jpg","object":"limpet","title":"Altamira Patella vulgata Édouard Harlé MHNT.PRE.20120.0.608","artist":"Didier Descouens","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Altamira_Patella_vulgata_%C3%89douard_Harl%C3%A9_MHNT.PRE.20120.0.608.jpg"},{"file":"limpet-2.jpg","object":"limpet","title":"Patella vulgata 01","artist":"H. Zell","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Patella_vulgata_01.JPG"},{"file":"whelk-1.jpg","object":"whelk","title":"Buccinum undatum - Hydractinia echinata 07","artist":"H. Zell","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Buccinum_undatum_-_Hydractinia_echinata_07.JPG"},{"file":"whelk-2.jpg","object":"whelk","title":"Buccinum undatum 01","artist":"H. Zell","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Buccinum_undatum_01.JPG"},{"file":"conch-1.jpg","object":"conch","title":"Lobatus gigas 01","artist":"H. Zell (original photographs and collage), Papa Lima Whiskey (derivative edit)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Lobatus_gigas_01.jpg"},{"file":"conch-2.jpg","object":"conch","title":"Strombus gigas (queen conch) 4 (49051596043)","artist":"James St. John","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Strombus_gigas_(queen_conch)_4_(49051596043).jpg"},{"file":"mantis-shrimp-1.jpg","object":"mantis-shrimp","title":"Odontodactylus scyllarus1","artist":"Jens Petersen","license":"CC BY 2.5","source":"https://commons.wikimedia.org/wiki/File:Odontodactylus_scyllarus1.jpg"},{"file":"mantis-shrimp-2.jpg","object":"mantis-shrimp","title":"Camarón mantis (Odontodactylus scyllarus), Anilao, Filipinas, 2023-08-24, DD 164","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Camar%C3%B3n_mantis_(Odontodactylus_scyllarus),_Anilao,_Filipinas,_2023-08-24,_DD_164.jpg"},{"file":"spider-crab-1.jpg","object":"spider-crab","title":"Macrocheira kaempferi","artist":"Lycaon (Hans Hillewaert)","license":"CC BY 2.5","source":"https://commons.wikimedia.org/wiki/File:Macrocheira_kaempferi.jpg"},{"file":"spider-crab-2.jpg","object":"spider-crab","title":"Giant Japanese spider crab (Macrocheira kaempferi) at the Shedd Aquarium, Chicago, IL (6802024350)","artist":"Dallas Krentzel","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Giant_Japanese_spider_crab_(Macrocheira_kaempferi)_at_the_Shedd_Aquarium,_Chicago,_IL_(6802024350).jpg"},{"file":"king-crab-1.jpg","object":"king-crab","title":"Paralithodes camtschaticus, 1","artist":"Sasha Isachenko","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Paralithodes_camtschaticus,_1.jpg"},{"file":"king-crab-2.jpg","object":"king-crab","title":"Red king crab paralithodes camtschaticus","artist":"Haddock L, U.S. Fish and Wildlife Service","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Red_king_crab_paralithodes_camtschaticus.jpg"},{"file":"horseshoe-crab-1.jpg","object":"horseshoe-crab","title":"Limulus polyphemus (aq.)","artist":"Hans Hillewaert","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Limulus_polyphemus_(aq.).jpg"},{"file":"horseshoe-crab-2.jpg","object":"horseshoe-crab","title":"Atlantic horseshoe crab (Limulus polyphemus)","artist":"Kaldari","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Atlantic_horseshoe_crab_(Limulus_polyphemus).jpg"},{"file":"brittle-star-1.jpg","object":"brittle-star","title":"Ophiocoma echinata on Agelas clathordes","artist":"LASZLO ILYES (laszlo-photo) from Cleveland, Ohio, USA","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Ophiocoma_echinata_on_Agelas_clathordes.jpg"},{"file":"brittle-star-2.jpg","object":"brittle-star","title":"ОФИУРА или ЗМЕЕХВОСТКА.Stachelhäuter (Echinodermata).Ophiuroidea 2H1A5224WI","artist":"Kora27","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:%D0%9E%D0%A4%D0%98%D0%A3%D0%A0%D0%90_%D0%B8%D0%BB%D0%B8_%D0%97%D0%9C%D0%95%D0%95%D0%A5%D0%92%D0%9E%D0%A1%D0%A2%D0%9A%D0%90.Stachelh%C3%A4uter_(Echinodermata).Ophiuroidea_2H1A5224WI.jpg"},{"file":"sand-dollar-1.jpg","object":"sand-dollar","title":"Sand dollar (Dendraster excentricus) 01","artist":"Tewy","license":"CC BY 2.5","source":"https://commons.wikimedia.org/wiki/File:Sand_dollar_(Dendraster_excentricus)_01.jpg"},{"file":"sand-dollar-2.jpg","object":"sand-dollar","title":"Eccentrik Sand Dollar - Dendraster excentricus (27806020367)","artist":"Björn S...","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Eccentrik_Sand_Dollar_-_Dendraster_excentricus_(27806020367).jpg"},{"file":"sponge-1.jpg","object":"sponge","title":"Anemones on Sponge at Bill Liltved's Reef P9030133","artist":"Pbsouthwood","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Anemones_on_Sponge_at_Bill_Liltved%27s_Reef_P9030133.jpg"},{"file":"sponge-2.jpg","object":"sponge","title":"Sea fan and sponges at Bill Liltved's Reef P9030130","artist":"Pbsouthwood","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Sea_fan_and_sponges_at_Bill_Liltved%27s_Reef_P9030130.jpg"},{"file":"man-o-war-1.jpg","object":"man-o-war","title":"Physalia physalis.009 - Praia do Ril (Burela)","artist":"Fernando Losada Rodríguez","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Physalia_physalis.009_-_Praia_do_Ril_(Burela).jpg"},{"file":"man-o-war-2.jpg","object":"man-o-war","title":"Physalia physalis.008 - Praia do Perdouro (Burela)","artist":"Fernando Losada Rodríguez","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Physalia_physalis.008_-_Praia_do_Perdouro_(Burela).jpg"},{"file":"christmas-tree-worm-1.jpg","object":"christmas-tree-worm","title":"Spirobranchus giganteus (Christmastree Worm - yellow variation)","artist":"Nhobgood Nick Hobgood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Spirobranchus_giganteus_(Christmastree_Worm_-_yellow_variation).jpg"},{"file":"christmas-tree-worm-2.jpg","object":"christmas-tree-worm","title":"Spirobranchus giganteus (Red and white christmas tree worm)","artist":"Nhobgood Nick Hobgood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Spirobranchus_giganteus_(Red_and_white_christmas_tree_worm).jpg"},{"file":"marine-iguana-1.jpg","object":"marine-iguana","title":"Iguana marina (Amblyrhynchus cristatus), Las Bachas, isla Santa Cruz, islas Galápagos, Ecuador, 2015-07-23, DD 23","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Iguana_marina_(Amblyrhynchus_cristatus),_Las_Bachas,_isla_Santa_Cruz,_islas_Gal%C3%A1pagos,_Ecuador,_2015-07-23,_DD_23.jpg"},{"file":"marine-iguana-2.jpg","object":"marine-iguana","title":"Iguana marina (Amblyrhynchus cristatus), isla Lobos, islas Galápagos, Ecuador, 2015-07-25, DD 47","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Iguana_marina_(Amblyrhynchus_cristatus),_isla_Lobos,_islas_Gal%C3%A1pagos,_Ecuador,_2015-07-25,_DD_47.JPG"},{"file":"moray-eel-1.jpg","object":"moray-eel","title":"Green Moray Eel (Gymnothorax funebris), Cozumel","artist":"P.Lindgren","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Green_Moray_Eel_(Gymnothorax_funebris),_Cozumel.jpg"},{"file":"moray-eel-2.jpg","object":"moray-eel","title":"Murión (Gymnothorax unicolor), Madeira, Portugal, 2019-05-31, DD 49","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Muri%C3%B3n_(Gymnothorax_unicolor),_Madeira,_Portugal,_2019-05-31,_DD_49.jpg"},{"file":"plaice-1.jpg","object":"plaice","title":"Pleuronectes platessa","artist":"Hans Hillewaert","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Pleuronectes_platessa.jpg"},{"file":"plaice-2.jpg","object":"plaice","title":"Pleuronectidae Pleuronectes platessa 1","artist":"NasserHalaweh","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Pleuronectidae_Pleuronectes_platessa_1.jpg"},{"file":"sea-bass-1.jpg","object":"sea-bass","title":"Dicentrarchus labrax 316467200","artist":"Pavel Kacl","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Dicentrarchus_labrax_316467200.jpg"},{"file":"sea-bass-2.jpg","object":"sea-bass","title":"Dicentrarchus labrax 177025102","artist":"Julien Renoult","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Dicentrarchus_labrax_177025102.jpg"},{"file":"grouper-1.jpg","object":"grouper","title":"Cherna arábiga (Cephalopholis hemistiktos), islas Ad Dimaniyat, Omán, 2024-08-16, DD 65","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Cherna_ar%C3%A1biga_(Cephalopholis_hemistiktos),_islas_Ad_Dimaniyat,_Om%C3%A1n,_2024-08-16,_DD_65.jpg"},{"file":"grouper-2.jpg","object":"grouper","title":"Cherna arábiga (Cephalopholis hemistiktos), islas Ad Dimaniyat, Omán, 2024-08-13, DD 92","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Cherna_ar%C3%A1biga_(Cephalopholis_hemistiktos),_islas_Ad_Dimaniyat,_Om%C3%A1n,_2024-08-13,_DD_92.jpg"},{"file":"mudskipper-1.jpg","object":"mudskipper","title":"Schlammspringer Periophthalmus sp","artist":"Holger Krisp","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Schlammspringer_Periophthalmus_sp.jpg"},{"file":"mudskipper-2.jpg","object":"mudskipper","title":"Periophthalmus novemradiatus, (Pearse's Mudskipper or Indian Dwarf Mudskipper) - Museon - Omniversum, The Hague, the Netherlands","artist":"Bj.schoenmakers","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Periophthalmus_novemradiatus,_(Pearse%27s_Mudskipper_or_Indian_Dwarf_Mudskipper)_-_Museon_-_Omniversum,_The_Hague,_the_Netherlands.jpg"},{"file":"triggerfish-1.jpg","object":"triggerfish","title":"Balistoides conspicillum 01","artist":"H. Zell","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Balistoides_conspicillum_01.jpg"},{"file":"triggerfish-2.jpg","object":"triggerfish","title":"Clown Triggerfish Balistoides conspicillum Side 1888px","artist":"Photo by and (C)2007 Derek Ramsey (Ram-Man)","license":"CC BY-SA 2.5","source":"https://commons.wikimedia.org/wiki/File:Clown_Triggerfish_Balistoides_conspicillum_Side_1888px.jpg"},{"file":"butterflyfish-1.jpg","object":"butterflyfish","title":"Pacific double-saddle butterflyfish (Chaetodon ulietensis) and other Chaetodon Moorea","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Pacific_double-saddle_butterflyfish_(Chaetodon_ulietensis)_and_other_Chaetodon_Moorea.jpg"},{"file":"butterflyfish-2.jpg","object":"butterflyfish","title":"Pez mariposa de lomo rojo (Chaetodon paucifasciatus), mar Rojo, Egipto, 2023-04-15, DD 97","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Pez_mariposa_de_lomo_rojo_(Chaetodon_paucifasciatus),_mar_Rojo,_Egipto,_2023-04-15,_DD_97.jpg"},{"file":"boxfish-1.jpg","object":"boxfish","title":"Ostracion cubicus Réunion","artist":"Philippe Bourjon","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Ostracion_cubicus_R%C3%A9union.jpg"},{"file":"boxfish-2.jpg","object":"boxfish","title":"Kofferfisch (Ostracion cubicus) 02","artist":"Norbert Potensky","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Kofferfisch_(Ostracion_cubicus)_02.jpg"},{"file":"frogfish-1.jpg","object":"frogfish","title":"Antennarius pictus - Painted FrogFish","artist":"Steve Childs","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Antennarius_pictus_-_Painted_FrogFish.jpg"},{"file":"frogfish-2.jpg","object":"frogfish","title":"Ranisapo de Commerson (Antennarius commerson), Zanzíbar, Tanzania, 2024-05-31, DD 10","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Ranisapo_de_Commerson_(Antennarius_commerson),_Zanz%C3%ADbar,_Tanzania,_2024-05-31,_DD_10.jpg"},{"file":"stonefish-1.jpg","object":"stonefish","title":"Synanceia verrucosa Prague 2011 2","artist":"Karelj","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Synanceia_verrucosa_Prague_2011_2.jpg"},{"file":"stonefish-2.jpg","object":"stonefish","title":"Synanceia verrucosa2","artist":"DanielloFlorenco","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Synanceia_verrucosa2.jpg"},{"file":"sea-dragon-1.jpg","object":"sea-dragon","title":"Oceanário de Lisboa (5) - Mar 2010","artist":"Ricardo Tulio Gandelman","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Ocean%C3%A1rio_de_Lisboa_(5)_-_Mar_2010.jpg"},{"file":"sea-dragon-2.jpg","object":"sea-dragon","title":"Phyllopteryx taeniolatus1","artist":"Richard Ling &lt;wikipedia@rling.com&gt; --&gt;Rling","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Phyllopteryx_taeniolatus1.jpg"},{"file":"garden-eel-1.jpg","object":"garden-eel","title":"Heteroconger luteolus","artist":"Marco Almbauer","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Heteroconger_luteolus.jpg"},{"file":"garden-eel-2.jpg","object":"garden-eel","title":"Heteroconger hassi (Spotted garden eel)","artist":"Hans Hillewaert","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Heteroconger_hassi_(Spotted_garden_eel).jpg"},{"file":"basking-shark-1.jpg","object":"basking-shark","title":"Cetorhinus maximus by greg skomal","artist":"Greg Skomal / NOAA Fisheries Service","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Cetorhinus_maximus_by_greg_skomal.JPG"},{"file":"basking-shark-2.jpg","object":"basking-shark","title":"Basking Shark","artist":"Unknown","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Basking_Shark.jpg"},{"file":"nurse-shark-1.jpg","object":"nurse-shark","title":"Tiburón nodriza (Ginglymostoma cirratum), San Pedro, Belice, 2025-12-18, DD 02","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Tibur%C3%B3n_nodriza_(Ginglymostoma_cirratum),_San_Pedro,_Belice,_2025-12-18,_DD_02.jpg"},{"file":"nurse-shark-2.jpg","object":"nurse-shark","title":"Tiburón nodriza (Ginglymostoma cirratum), San Pedro, Belice, 2025-12-17, DD 36","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Tibur%C3%B3n_nodriza_(Ginglymostoma_cirratum),_San_Pedro,_Belice,_2025-12-17,_DD_36.jpg"},{"file":"eagle-ray-1.jpg","object":"eagle-ray","title":"Spotted Eagle Ray (Aetobatus narinari)2","artist":"john norton","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Spotted_Eagle_Ray_(Aetobatus_narinari)2.jpg"},{"file":"eagle-ray-2.jpg","object":"eagle-ray","title":"Aetobatus narinari, Hawaii","artist":"小野 優太","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Aetobatus_narinari,_Hawaii.jpg"},{"file":"leatherback-turtle-1.jpg","object":"leatherback-turtle","title":"Taxidermied Leatherback sea turtle (Dermochelys coriacea), Lee Kong Chian Natural History Museum (104136)","artist":"Moheen Reeyad","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Taxidermied_Leatherback_sea_turtle_(Dermochelys_coriacea),_Lee_Kong_Chian_Natural_History_Museum_(104136).jpg"},{"file":"leatherback-turtle-2.jpg","object":"leatherback-turtle","title":"Close up of dermochelys coriacea leatherback turtle","artist":"Rabon David, U.S. Fish and Wildlife Service","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Close_up_of_dermochelys_coriacea_leatherback_turtle.jpg"},{"file":"snowy-owl-1.jpg","object":"snowy-owl","title":"Búho nival (Bubo scandiacus), Arcos de la Frontera, Cádiz, España, 2015-12-08, DD 03","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:B%C3%BAho_nival_(Bubo_scandiacus),_Arcos_de_la_Frontera,_C%C3%A1diz,_Espa%C3%B1a,_2015-12-08,_DD_03.JPG"},{"file":"snowy-owl-2.jpg","object":"snowy-owl","title":"Bubo scandiacus - Karlsruhe Zoo 01","artist":"H. Zell","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Bubo_scandiacus_-_Karlsruhe_Zoo_01.jpg"},{"file":"barn-owl-1.jpg","object":"barn-owl","title":"Tyto alba (Scopoli, 1769)","artist":"Michael Gäbler","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Tyto_alba_(Scopoli,_1769).jpg"},{"file":"barn-owl-2.jpg","object":"barn-owl","title":"Tyto alba - Cetrería - 01","artist":"Carlos Delgado","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Tyto_alba_-_Cetrer%C3%ADa_-_01.jpg"},{"file":"great-tit-1.jpg","object":"great-tit","title":"Parus major m","artist":"Sławek Staszczuk","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Parus_major_m.jpg"},{"file":"great-tit-2.jpg","object":"great-tit","title":"Great Tit (Parus major) 1","artist":"Darkone","license":"CC BY-SA 2.5","source":"https://commons.wikimedia.org/wiki/File:Great_Tit_(Parus_major)_1.jpg"},{"file":"long-tailed-tit-1.jpg","object":"long-tailed-tit","title":"Aegithalos caudatus front-on 2","artist":"Francis C. Franklin","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Aegithalos_caudatus_front-on_2.jpg"},{"file":"long-tailed-tit-2.jpg","object":"long-tailed-tit","title":"Long-tailed tit Gennevilliers 01","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Long-tailed_tit_Gennevilliers_01.jpg"},{"file":"greenfinch-1.jpg","object":"greenfinch","title":"Chloris chloris (profile)","artist":"Martin Kunz","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Chloris_chloris_(profile).jpg"},{"file":"greenfinch-2.jpg","object":"greenfinch","title":"Chloris chloris female","artist":"Francis C. Franklin","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Chloris_chloris_female.jpg"},{"file":"nuthatch-1.jpg","object":"nuthatch","title":"Sitta europaea wildlife 3","artist":"Paweł Kuźniar (User:Jojo)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Sitta_europaea_wildlife_3.jpg"},{"file":"nuthatch-2.jpg","object":"nuthatch","title":"Kleiber (Sitta europaea caesia) Val Roseg","artist":"Chme82","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Kleiber_(Sitta_europaea_caesia)_Val_Roseg.jpg"},{"file":"song-thrush-1.jpg","object":"song-thrush","title":"Song thrush (Turdus philomelos philomelos)","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Song_thrush_(Turdus_philomelos_philomelos).jpg"},{"file":"song-thrush-2.jpg","object":"song-thrush","title":"Song Thrush Turdus philomelos","artist":"Andreas Trepte","license":"CC BY-SA 2.5","source":"https://commons.wikimedia.org/wiki/File:Song_Thrush_Turdus_philomelos.jpg"},{"file":"yellowhammer-1.jpg","object":"yellowhammer","title":"Yellowhammer (Emberiza citrinella)","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Yellowhammer_(Emberiza_citrinella).jpg"},{"file":"yellowhammer-2.jpg","object":"yellowhammer","title":"Yellowhammer (Emberiza citrinella) male","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Yellowhammer_(Emberiza_citrinella)_male.jpg"},{"file":"skylark-1.jpg","object":"skylark","title":"Alouette des champs Zaghouan001","artist":"El Golli Mohamed","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Alouette_des_champs_Zaghouan001.jpg"},{"file":"skylark-2.jpg","object":"skylark","title":"Alauda arvensis Ehedydd","artist":"Alun Williams333","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Alauda_arvensis_Ehedydd.jpg"},{"file":"oystercatcher-1.jpg","object":"oystercatcher","title":"Austernfischer Haematopus ostralegus Iceland RB","artist":"Richard Bartz","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Austernfischer_Haematopus_ostralegus_Iceland_RB.jpg"},{"file":"oystercatcher-2.jpg","object":"oystercatcher","title":"Oystercatcher (Haematopus ostralegus) adult feeding with juvenile","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Oystercatcher_(Haematopus_ostralegus)_adult_feeding_with_juvenile.jpg"},{"file":"curlew-1.jpg","object":"curlew","title":"Curlew (Numenius arquata) in flight","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Curlew_(Numenius_arquata)_in_flight.jpg"},{"file":"curlew-2.jpg","object":"curlew","title":"Curlew (Numenius arquata) (12)","artist":"Ken Billington","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Curlew_(Numenius_arquata)_(12).jpg"},{"file":"avocet-1.jpg","object":"avocet","title":"Avocette élégante Thyna019","artist":"El Golli Mohamed","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Avocette_%C3%A9l%C3%A9gante_Thyna019.jpg"},{"file":"avocet-2.jpg","object":"avocet","title":"Pied avocet (Recurvirostra avosetta)","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Pied_avocet_(Recurvirostra_avosetta).jpg"},{"file":"gannet-1.jpg","object":"gannet","title":"Morus bassanus adu","artist":"Andreas Trepte","license":"CC BY-SA 2.5","source":"https://commons.wikimedia.org/wiki/File:Morus_bassanus_adu.jpg"},{"file":"gannet-2.jpg","object":"gannet","title":"Morus bassanus - Wilhelma 01","artist":"H. Zell","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Morus_bassanus_-_Wilhelma_01.jpg"},{"file":"tern-1.jpg","object":"tern","title":"Eidersperr sterna paradisaea suchflug","artist":"Dirk Ingo Franke","license":"CC BY-SA 2.0 de","source":"https://commons.wikimedia.org/wiki/File:Eidersperr_sterna_paradisaea_suchflug.jpg"},{"file":"tern-2.jpg","object":"tern","title":"Sterna paradisaea, Prince William Sound, Alaska 2016-07-06","artist":"Sarah Schoen, USGS","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Sterna_paradisaea,_Prince_William_Sound,_Alaska_2016-07-06.jpg"},{"file":"moorhen-1.jpg","object":"moorhen","title":"Common moorhen (Gallinula chloropus) France","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Common_moorhen_(Gallinula_chloropus)_France.jpg"},{"file":"moorhen-2.jpg","object":"moorhen","title":"Common Moorhen 2025 10 25 03","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Common_Moorhen_2025_10_25_03.jpg"},{"file":"coot-1.jpg","object":"coot","title":"Eurasian coot (Fulica atra) with chicks","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Eurasian_coot_(Fulica_atra)_with_chicks.jpg"},{"file":"coot-2.jpg","object":"coot","title":"Eurasian Coot 2025 11 30 03","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Eurasian_Coot_2025_11_30_03.jpg"},{"file":"mandarin-duck-1.jpg","object":"mandarin-duck","title":"Aix galericulata (Linnaeus 1758)","artist":"Michael Gäbler","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Aix_galericulata_(Linnaeus_1758).jpg"},{"file":"mandarin-duck-2.jpg","object":"mandarin-duck","title":"Mandarin duck (Aix galericulata)","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Mandarin_duck_(Aix_galericulata).jpg"},{"file":"grebe-1.jpg","object":"grebe","title":"Podiceps cristatus 2 - Lake Dulverton","artist":"JJ Harrison (https://www.jjharrison.com.au/)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Podiceps_cristatus_2_-_Lake_Dulverton.jpg"},{"file":"grebe-2.jpg","object":"grebe","title":"Great crested grebe 2025 10 16 03","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Great_crested_grebe_2025_10_16_03.jpg"},{"file":"red-kite-1.jpg","object":"red-kite","title":"Milvus migrans head","artist":"Tim Sträter","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Milvus_migrans_head.jpg"},{"file":"red-kite-2.jpg","object":"red-kite","title":"Obernberg am Inn Adlerwarte Rotmilan-0136","artist":"Isiwal","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Obernberg_am_Inn_Adlerwarte_Rotmilan-0136.jpg"},{"file":"buzzard-1.jpg","object":"buzzard","title":"Buteo buteo juv Log (2)","artist":"Yerpo","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Buteo_buteo_juv_Log_(2).jpg"},{"file":"buzzard-2.jpg","object":"buzzard","title":"Steppe buzzard (Buteo buteo vulpinus)","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Steppe_buzzard_(Buteo_buteo_vulpinus).jpg"},{"file":"kestrel-1.jpg","object":"kestrel","title":"Common kestrel falco tinnunculus","artist":"Andreas Trepte","license":"CC BY-SA 2.5","source":"https://commons.wikimedia.org/wiki/File:Common_kestrel_falco_tinnunculus.jpg"},{"file":"kestrel-2.jpg","object":"kestrel","title":"Common kestrel (Falco tinnunculus) female (IMGP1648r2-DNA)","artist":"Alexey V. Kurochkin","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Common_kestrel_(Falco_tinnunculus)_female_(IMGP1648r2-DNA).jpg"},{"file":"osprey-1.jpg","object":"osprey","title":"OspreyNASA","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:OspreyNASA.jpg"},{"file":"osprey-2.jpg","object":"osprey","title":"Balbuzard pecheur Lac de Tunis","artist":"El Golli Mohamed","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Balbuzard_pecheur_Lac_de_Tunis.jpg"},{"file":"goldcrest-1.jpg","object":"goldcrest","title":"Goldcrest 2025 11 21 05","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Goldcrest_2025_11_21_05.jpg"},{"file":"goldcrest-2.jpg","object":"goldcrest","title":"Goldcrest 1","artist":"Francis C. Franklin","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Goldcrest_1.jpg"},{"file":"jackdaw-1.jpg","object":"jackdaw","title":"CROP. Corvus monedula, naakka, Naantalin hautausmaa, Naantali, 8.11.2011.","artist":"Markus Rantala (Makele-90)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:CROP._Corvus_monedula,_naakka,_Naantalin_hautausmaa,_Naantali,_8.11.2011..jpg"},{"file":"jackdaw-2.jpg","object":"jackdaw","title":"Western Jackdaw 2025 05 23 03","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Western_Jackdaw_2025_05_23_03.jpg"},{"file":"dove-1.jpg","object":"dove","title":"Eurasian collared dove (Streptopelia decaocto) Rajasthan","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Eurasian_collared_dove_(Streptopelia_decaocto)_Rajasthan.jpg"},{"file":"dove-2.jpg","object":"dove","title":"Streptopelia decaocto - Eurasian Collared Dove 05","artist":"Zeynel Cebeci","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Streptopelia_decaocto_-_Eurasian_Collared_Dove_05.jpg"},{"file":"grouse-1.jpg","object":"grouse","title":"2014-04-21 Lagopus lagopus scotica, Hawsen Burn 1","artist":"MPF","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:2014-04-21_Lagopus_lagopus_scotica,_Hawsen_Burn_1.jpg"},{"file":"grouse-2.jpg","object":"grouse","title":"Lagopus lagopus scotica (red grouse)","artist":"Dunpharlain","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Lagopus_lagopus_scotica_(red_grouse).jpg"},{"file":"quail-1.jpg","object":"quail","title":"Coturnix coturnix, Fraunberg, Bayern, Deutschland 2, Ausschnitt","artist":"christoph_moning","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Coturnix_coturnix,_Fraunberg,_Bayern,_Deutschland_2,_Ausschnitt.jpg"},{"file":"quail-2.jpg","object":"quail","title":"Coturnix coturnix, Somerset East District, Eastern Cape, South Africa 1","artist":"baldcoot","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Coturnix_coturnix,_Somerset_East_District,_Eastern_Cape,_South_Africa_1.jpg"},{"file":"guinea-fowl-1.jpg","object":"guinea-fowl","title":"Helmeted guineafowl (Numida meleagris damarensis) head","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Helmeted_guineafowl_(Numida_meleagris_damarensis)_head.jpg"},{"file":"guinea-fowl-2.jpg","object":"guinea-fowl","title":"Gallina de Guinea (Numida meleagris), parque nacional Kruger, Sudáfrica, 2018-07-25, DD 48","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Gallina_de_Guinea_(Numida_meleagris),_parque_nacional_Kruger,_Sud%C3%A1frica,_2018-07-25,_DD_48.jpg"},{"file":"macaw-1.jpg","object":"macaw","title":"Ara ararauna Luc Viatour","artist":"Luc Viatour","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Ara_ararauna_Luc_Viatour.jpg"},{"file":"macaw-2.jpg","object":"macaw","title":"Ara ararauna (Linnaeus 1758)","artist":"Michael Gäbler","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Ara_ararauna_(Linnaeus_1758).jpg"},{"file":"lovebird-1.jpg","object":"lovebird","title":"Rosy-faced lovebird (Agapornis roseicollis roseicollis)","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Rosy-faced_lovebird_(Agapornis_roseicollis_roseicollis).jpg"},{"file":"lovebird-2.jpg","object":"lovebird","title":"Rosy-faced lovebird (Agapornis roseicollis roseicollis) 2","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Rosy-faced_lovebird_(Agapornis_roseicollis_roseicollis)_2.jpg"},{"file":"cockatiel-1.jpg","object":"cockatiel","title":"Nymphicus hollandicus - Forst 01","artist":"H. Zell","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Nymphicus_hollandicus_-_Forst_01.jpg"},{"file":"cockatiel-2.jpg","object":"cockatiel","title":"Nymphicus hollandicus 162198224","artist":"Rolf Lawrenz","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Nymphicus_hollandicus_162198224.jpg"},{"file":"hornbill-1.jpg","object":"hornbill","title":"Great Hornbill Goa","artist":"Rajan Hatiskar","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Great_Hornbill_Goa.jpg"},{"file":"hornbill-2.jpg","object":"hornbill","title":"Great Hornbill (Buceros bicornis)","artist":"Malyasri Bhattacharya","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Great_Hornbill_(Buceros_bicornis).jpg"},{"file":"roadrunner-1.jpg","object":"roadrunner","title":"2025-02-02 02 Greater roadrunner (Geococcyx californianus) - AZ USA","artist":"Gordon Leggett","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:2025-02-02_02_Greater_roadrunner_(Geococcyx_californianus)_-_AZ_USA.jpg"},{"file":"roadrunner-2.jpg","object":"roadrunner","title":"Grand géocoucou","artist":"Bernard Gagnon","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Grand_g%C3%A9ocoucou.jpg"},{"file":"cassowary-1.jpg","object":"cassowary","title":"Casuariidae Casuarius casuarius 1.1","artist":"NasserHalaweh","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Casuariidae_Casuarius_casuarius_1.1.jpg"},{"file":"cassowary-2.jpg","object":"cassowary","title":"Casuarius casuarius 395138117","artist":"Wairambar Rainforest","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Casuarius_casuarius_395138117.jpg"},{"file":"secretary-bird-1.jpg","object":"secretary-bird","title":"Secretario (Sagittarius serpentarius), parque nacional de Amboseli, Kenia, 2024-05-23, DD 13","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Secretario_(Sagittarius_serpentarius),_parque_nacional_de_Amboseli,_Kenia,_2024-05-23,_DD_13.jpg"},{"file":"secretary-bird-2.jpg","object":"secretary-bird","title":"Secretary bird (Sagittarius serpentarius), Buffalo Springs National Reserve","artist":"Hobbyfotowiki","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Secretary_bird_(Sagittarius_serpentarius),_Buffalo_Springs_National_Reserve.jpg"},{"file":"shoebill-1.jpg","object":"shoebill","title":"Balaeniceps rex - Weltvogelpark Walsrode 09-2010","artist":"Olaf Oliviero Riemer","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Balaeniceps_rex_-_Weltvogelpark_Walsrode_09-2010.jpg"},{"file":"shoebill-2.jpg","object":"shoebill","title":"Balaeniceps rex (Schuhschnabel - Shoebill) - Weltvogelpark Walsrode 2010-10","artist":"Olaf Oliviero Riemer","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Balaeniceps_rex_(Schuhschnabel_-_Shoebill)_-_Weltvogelpark_Walsrode_2010-10.jpg"},{"file":"spoonbill-1.jpg","object":"spoonbill","title":"2019-02-15 074 Roseate spoonbill (Platalea ajaja) at Sian Ka'an Biosphere Reserve, Mexico","artist":"Gordon Leggett","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:2019-02-15_074_Roseate_spoonbill_(Platalea_ajaja)_at_Sian_Ka%27an_Biosphere_Reserve,_Mexico.jpg"},{"file":"spoonbill-2.jpg","object":"spoonbill","title":"African Spoonbill-001","artist":"Leo za1","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:African_Spoonbill-001.jpg"},{"file":"ibis-1.jpg","object":"ibis","title":"Ibis rouge (Eudocimus ruber)","artist":"Clément Bardot","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Ibis_rouge_(Eudocimus_ruber).jpg"},{"file":"ibis-2.jpg","object":"ibis","title":"Ibis rouge (Eudocimus ruber) (1)","artist":"Gzen92","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Ibis_rouge_(Eudocimus_ruber)_(1).jpg"},{"file":"egret-1.jpg","object":"egret","title":"Egretta garzetta of Shenzhen River (6)","artist":"Dinkun Chen","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Egretta_garzetta_of_Shenzhen_River_(6).jpg"},{"file":"egret-2.jpg","object":"egret","title":"Eastern great egret (Ardea alba modesta) and Little egret (Egretta garzetta)","artist":"Shino jacob koottanad","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Eastern_great_egret_(Ardea_alba_modesta)_and_Little_egret_(Egretta_garzetta).jpg"},{"file":"condor-1.jpg","object":"condor","title":"California-Condor3-Szmurlo edit","artist":"Chuck Szmurlo","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:California-Condor3-Szmurlo_edit.jpg"},{"file":"condor-2.jpg","object":"condor","title":"Gymnogyps californianus -San Diego Zoo-8a","artist":"Stacy from San Diego","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Gymnogyps_californianus_-San_Diego_Zoo-8a.jpg"},{"file":"blue-jay-1.jpg","object":"blue-jay","title":"Blue jay in PP (30960)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Blue_jay_in_PP_(30960).jpg"},{"file":"blue-jay-2.jpg","object":"blue-jay","title":"Cyanocitta-cristata-004","artist":"Mdf","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Cyanocitta-cristata-004.jpg"},{"file":"cardinal-1.jpg","object":"cardinal","title":"Male northern cardinal in Central Park (52612)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Male_northern_cardinal_in_Central_Park_(52612).jpg"},{"file":"cardinal-2.jpg","object":"cardinal","title":"Cardinalis phoeniceus from Venezuela","artist":"Wilfredo Rodríguez (Wilfredor)","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Cardinalis_phoeniceus_from_Venezuela.jpg"},{"file":"kakapo-1.jpg","object":"kakapo","title":"Strigops habroptilus 1","artist":"Mnolf","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Strigops_habroptilus_1.jpg"},{"file":"kakapo-2.jpg","object":"kakapo","title":"Ma - Strigops habroptilus - 6","artist":"Emőke Dénes","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Ma_-_Strigops_habroptilus_-_6.jpg"},{"file":"hoopoe-1.jpg","object":"hoopoe","title":"Eurasian hoopoe (Upupa epops) juvenile in nest box 2","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Eurasian_hoopoe_(Upupa_epops)_juvenile_in_nest_box_2.jpg"},{"file":"hoopoe-2.jpg","object":"hoopoe","title":"Upupa in posa","artist":"Pamyd85","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Upupa_in_posa.jpg"},{"file":"bee-eater-1.jpg","object":"bee-eater","title":"Merops apiaster 04","artist":"Pierre Dalous","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Merops_apiaster_04.jpg"},{"file":"bee-eater-2.jpg","object":"bee-eater","title":"European bee-eaters (Merops apiaster) with dragonflies","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:European_bee-eaters_(Merops_apiaster)_with_dragonflies.jpg"},{"file":"blue-footed-booby-1.jpg","object":"blue-footed-booby","title":"Piquero patiazul (Sula nebouxii), isla Lobos, islas Galápagos, Ecuador, 2015-07-25, DD 35","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Piquero_patiazul_(Sula_nebouxii),_isla_Lobos,_islas_Gal%C3%A1pagos,_Ecuador,_2015-07-25,_DD_35.JPG"},{"file":"blue-footed-booby-2.jpg","object":"blue-footed-booby","title":"Piquero patiazul (Sula nebouxii), Punta Pitt, isla de San Cristóbal, islas Galápagos, Ecuador, 2015-07-24, DD 42","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Piquero_patiazul_(Sula_nebouxii),_Punta_Pitt,_isla_de_San_Crist%C3%B3bal,_islas_Gal%C3%A1pagos,_Ecuador,_2015-07-24,_DD_42.JPG"},{"file":"waxwing-1.jpg","object":"waxwing","title":"Cynffon Sidan Bombycilla garrulus","artist":"Alun Williams333","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Cynffon_Sidan_Bombycilla_garrulus.jpg"},{"file":"waxwing-2.jpg","object":"waxwing","title":"Bombycilla garrulus CT2","artist":"Cephas","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Bombycilla_garrulus_CT2.jpg"},{"file":"wrasse-1.jpg","object":"wrasse","title":"Chiribito (Labrus mixtus), parque natural de la Arrábida, Portugal, 2020-07-21, DD 80","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Chiribito_(Labrus_mixtus),_parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-21,_DD_80.jpg"},{"file":"wrasse-2.jpg","object":"wrasse","title":"Maragota (Labrus bergylta), Parque natural de la Arrábida, Portugal, 2020-07-21, DD 20","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Maragota_(Labrus_bergylta),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-21,_DD_20.jpg"},{"file":"lumpsucker-1.jpg","object":"lumpsucker","title":"Merivarblane","artist":"Tiit Hunt","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Merivarblane.jpg"},{"file":"lumpsucker-2.jpg","object":"lumpsucker","title":"Lumpfish-cropped","artist":"Steven G. Johnson","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Lumpfish-cropped.jpg"},{"file":"pipefish-1.jpg","object":"pipefish","title":"Doryrhamphus bicarinatus","artist":"Philippe Bourjon","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Doryrhamphus_bicarinatus.jpg"},{"file":"pipefish-2.jpg","object":"pipefish","title":"Doryrhamphus bicarinatus - 2","artist":"Sébastien Vasquez","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Doryrhamphus_bicarinatus_-_2.JPG"},{"file":"blenny-1.jpg","object":"blenny","title":"Lipophrys pholis France","artist":"jujurenoult","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Lipophrys_pholis_France.jpg"},{"file":"blenny-2.jpg","object":"blenny","title":"Lipophrys pholis 1","artist":"Gilles San Martin","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Lipophrys_pholis_1.jpg"},{"file":"moorish-idol-1.jpg","object":"moorish-idol","title":"Ídolo moro (Zanclus cornutus), Anilao, Filipinas, 2023-08-25, DD 233","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:%C3%8Ddolo_moro_(Zanclus_cornutus),_Anilao,_Filipinas,_2023-08-25,_DD_233.jpg"},{"file":"moorish-idol-2.jpg","object":"moorish-idol","title":"Idole des Maures (Zanclus cornutus)","artist":"Philippe Bourjon","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Idole_des_Maures_(Zanclus_cornutus).jpg"},{"file":"mandarinfish-1.jpg","object":"mandarinfish","title":"Synchiropus splendidus 2 Luc Viatour","artist":"Luc Viatour","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Synchiropus_splendidus_2_Luc_Viatour.jpg"},{"file":"mandarinfish-2.jpg","object":"mandarinfish","title":"Peces mandarín (Synchiropus splendidus), Anilao, Filipinas, 2023-08-24, DD 233","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Peces_mandar%C3%ADn_(Synchiropus_splendidus),_Anilao,_Filipinas,_2023-08-24,_DD_233.jpg"},{"file":"coelacanth-1.jpg","object":"coelacanth","title":"Latimeria Chalumnae - Coelacanth - NHMW","artist":"Alberto Fernandez Fernandez","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Latimeria_Chalumnae_-_Coelacanth_-_NHMW.jpg"},{"file":"coelacanth-2.jpg","object":"coelacanth","title":"Latimeria Paris","artist":"sybarite48","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Latimeria_Paris.jpg"},{"file":"zebra-shark-1.jpg","object":"zebra-shark","title":"Stegostoma fasciatum mozambique","artist":"jon hanson from London","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Stegostoma_fasciatum_mozambique.jpg"},{"file":"zebra-shark-2.jpg","object":"zebra-shark","title":"Stegostomatidae Stegostoma fasciatum 1","artist":"NasserHalaweh","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Stegostomatidae_Stegostoma_fasciatum_1.jpg"},{"file":"wobbegong-1.jpg","object":"wobbegong","title":"Orectolobus halei forster","artist":"Taso Viglas from Sydney, Australia","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Orectolobus_halei_forster.jpg"},{"file":"wobbegong-2.jpg","object":"wobbegong","title":"Spotted wobbegong","artist":"Unknown","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Spotted_wobbegong.jpg"},{"file":"guitarfish-1.jpg","object":"guitarfish","title":"Pseudobatos productus Aquarium of the Pacific","artist":"Coughdrop12","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Pseudobatos_productus_Aquarium_of_the_Pacific.jpg"},{"file":"guitarfish-2.jpg","object":"guitarfish","title":"Rhinobatos productus","artist":"Maggie Hammond","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Rhinobatos_productus.jpg"}]`),ze={photos:Oe},d1=ze.photos.filter(e=>Ee.includes(e.object)),J={};var K1;for(const e of d1)(J[K1=e.object]??(J[K1]=[])).push(e.file);function p1(e){return`./photos/${e}`}const We=new Map(d1.map(e=>[e.file,e.source]));function Ve(e){const t=We.get(e)?.split("/wiki/")[1]?.replace(/^File:/,"");return t?`https://commons.wikimedia.org/wiki/Special:FilePath/${t}?width=640`:null}function Ue(e=document){const i=new URL(p1(""),e.baseURI).pathname;e.addEventListener("error",t=>{const l=t.target;if(!(l instanceof HTMLImageElement)||l.dataset.fallback)return;const r=new URL(l.src,e.baseURI).pathname;if(!r.startsWith(i))return;const s=Ve(decodeURIComponent(r.slice(i.length)));s&&(l.dataset.fallback="1",l.src=s)},!0)}class Ke{constructor(i=!1){_(this,"ctx",null);this.muted=i}unlock(){if(!this.ctx){const i=window.AudioContext??window.webkitAudioContext;if(!i)return;this.ctx=new i}this.ctx.state==="suspended"&&this.ctx.resume()}tone(i,t,l,r="sine",s=.18){if(this.muted||!this.ctx)return;const n=this.ctx.currentTime+t,f=this.ctx.createOscillator(),d=this.ctx.createGain();f.type=r,f.frequency.setValueAtTime(i,n),d.gain.setValueAtTime(1e-4,n),d.gain.exponentialRampToValueAtTime(s,n+.03),d.gain.exponentialRampToValueAtTime(1e-4,n+l),f.connect(d).connect(this.ctx.destination),f.start(n),f.stop(n+l+.05)}flip(){this.tone(520,0,.18,"triangle",.12),this.tone(780,.05,.2,"triangle",.08)}match(){[523,659,784,1047].forEach((i,t)=>this.tone(i,t*.11,.5,"triangle",.14))}mismatch(){this.tone(330,0,.3,"sine",.12),this.tone(262,.18,.4,"sine",.12)}tap(){this.tone(660,0,.12,"sine",.1)}win(){const i=[523,587,659,784,659,784,1047];i.forEach((t,l)=>this.tone(t,l*.16,.45,"triangle",.15)),i.forEach((t,l)=>this.tone(t/2,l*.16,.45,"sine",.08))}say(i){if(!(this.muted||!("speechSynthesis"in window)))try{speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(i);t.rate=.85,t.pitch=1.15,speechSynthesis.speak(t)}catch{}}}const z1="planet-pairs:v1",W1=200;function Xe(){return{version:1,settings:{muted:!1},current:null,history:[]}}function ei(e){const i=e;return!!i&&i.version===1&&typeof i.settings=="object"&&Array.isArray(i.history)&&(i.current===null||Array.isArray(i.current?.cards))}class ii{constructor(i=ti()){_(this,"data");this.storage=i,this.data=this.load()}load(){try{const i=this.storage?.getItem(z1);if(i){const t=JSON.parse(i);if(ei(t))return t}}catch{}return Xe()}save(){try{this.storage?.setItem(z1,JSON.stringify(this.data))}catch{}}setCurrent(i){this.data.current=i,this.save()}recordWin(i,t=Date.now()){this.data.history.push({size:i.size,theme:i.theme,mode:i.mode,hard:!!i.hard,objects:[...i.matched],flips:i.flips,startedAt:i.startedAt,finishedAt:t}),this.data.history.length>W1&&this.data.history.splice(0,this.data.history.length-W1),this.data.current=null,this.save()}setHard(i){this.data.settings.hard=i,this.save()}setMuted(i){this.data.settings.muted=i,this.save()}}function ti(){try{return typeof localStorage>"u"?null:localStorage}catch{return null}}const T={splash:2400,flip:650,lookAtMatch:450,lookAtMismatch:1400,celebrate:600,fly:950,swap:1e3,winButtons:3600},j1=1.25;class li{constructor(i){_(this,"store",new ii);_(this,"sound",new Ke(this.store.data.settings.muted));_(this,"screen",null);_(this,"game",null);_(this,"wantFullscreen",!1);this.root=i;for(const t of["pointerdown","pointerup","touchend"])window.addEventListener(t,()=>this.sound.unlock(),{capture:!0});window.addEventListener("pointerup",()=>{this.wantFullscreen&&si(),this.wantFullscreen=!1},{capture:!0}),window.addEventListener("resize",()=>this.game?.layout())}start(){this.showSplash()}show(i){const t=this.screen;this.screen=i,i.classList.add("screen","entering"),this.root.append(i),requestAnimationFrame(()=>requestAnimationFrame(()=>i.classList.remove("entering"))),i.classList.contains("menu")&&!i.classList.contains("credits")&&this.scrollCue(i),t&&(t.classList.add("leaving"),setTimeout(()=>t.remove(),500))}scrollCue(i){const t=p("button",{class:"scroll-cue-btn","aria-label":"Scroll down"});t.innerHTML=B.down,H(t,()=>i.scrollBy({top:i.clientHeight*.7,behavior:"smooth"})),i.append(p("div",{class:"scroll-cue"},t));const l=()=>i.classList.toggle("more-below",i.scrollTop+i.clientHeight<i.scrollHeight-8);i.addEventListener("scroll",l,{passive:!0});const r=new ResizeObserver(l);r.observe(i);for(const s of i.children)r.observe(s);l()}showSplash(){const i=(r,s,n,f)=>`
      <div class="orbit" style="--r:${s}vmin;--dur:${n}s;--size:${f}vmin">
        <div class="orbiter">${y1(r)}</div>
      </div>`,t=ve(`
      <div class="splash">
        <div class="solar">
          ${i("earth",22,7,9)}
          ${i("saturn",34,11,12)}
          ${i("moon",13,5,6)}
          <div class="splash-sun">${y1("sun")}</div>
        </div>
        <h1 class="title">Planet Pairs</h1>
      </div>`);this.show(t),Promise.all([I(T.splash),ai()]).then(()=>this.showSizeMenu())}header(i){const t=p("div",{class:"topbar"});if(i){const n=p("button",{class:"icon-btn","aria-label":"Back"});n.innerHTML=B.back,H(n,()=>{this.sound.tap(),i()}),t.append(n)}else t.append(p("span"));const l=p("div",{class:"topbar-right"}),r=p("button",{class:"icon-btn","aria-label":"Sound on or off"}),s=()=>r.innerHTML=this.sound.muted?B.soundOff:B.soundOn;if(s(),H(r,()=>{this.sound.muted=!this.sound.muted,this.store.setMuted(this.sound.muted),s(),this.sound.tap()}),l.append(r),!i){const n=p("button",{class:"icon-btn","aria-label":"Picture credits"});n.innerHTML=B.info,H(n,()=>this.showCredits()),l.append(n)}return t.append(l),t}showSizeMenu(){this.game?.destroy(),this.game=null;const i=p("div",{class:"menu"},this.header());i.append(p("h1",{class:"title small"},"Planet Pairs"));const t=p("div",{class:"choices sizes"}),l=this.store.data.current;if(l&&!le(l)){const r=p("button",{class:"choice resume","aria-label":"Carry on playing"});r.innerHTML=`<span class="choice-icon play">${B.play}</span><span class="choice-label">Carry on</span>`,H(r,()=>{this.sound.tap(),this.startGame(qe(l))}),t.append(r)}for(const r of He){const s=p("button",{class:"choice size","aria-label":`${r} cards`}),n=_1(r,400,300,8,j1),f=p("span",{class:"mini-grid",style:`--cols:${n.cols};--rows:${n.rows}`});for(let d=0;d<r;d++)f.append(p("span",{class:"mini-card"}));s.append(f,p("span",{class:"choice-label big-number"},String(r))),H(s,()=>{this.sound.tap(),this.showModeMenu(r)}),t.append(s)}i.append(t,this.hardToggle(),p("div",{class:"app-version"},"v1.0.0 · 8479383")),this.show(i)}hardToggle(){const i=p("input",{type:"checkbox",class:"hard-input"});i.checked=!!this.store.data.settings.hard,i.addEventListener("change",()=>{this.sound.tap(),this.store.setHard(i.checked)});const t=p("label",{class:"hard-toggle"},i,p("span",{class:"hard-box","aria-hidden":"true"}));return t.append(p("span",{class:"hard-text"},"Hard mode")),t}showModeMenu(i){const t=p("div",{class:"menu"},this.header(()=>this.showSizeMenu()));t.append(p("div",{class:"menu-spacer"}));const l=p("div",{class:"choices decks"});for(const r of["cartoon","photo","sums"])for(const s of Te)ie(s).includes(r)&&l.append(this.deckButton(i,s,r));t.append(l),this.show(t)}deckButton(i,t,l){const{name:r,sample:s}=Qe[t],n=Re(t,l,i,J),f={cartoon:" cartoons",photo:" photos",sums:""}[l],d=p("button",{class:`choice mode mode-${l}${n?"":" disabled"}`,"aria-label":`${r}${f}`,"aria-disabled":!n});let h;if(l==="sums")h=`<span class="mode-pic" style="background:${t1[s].colour}">${Y1("3+4")}</span>`;else if(l==="cartoon")h=`<span class="mode-pic" style="background:${t1[s].colour}">${y1(s)}</span>`;else{const u=J[s]?.[0]??h1[t].map(m=>J[m]?.[0]).find(Boolean);h=`<span class="mode-pic photo">${u?`<img src="${p1(u)}" alt="">`:""}</span>`}return d.innerHTML=`${h}<span class="choice-label">${r}</span>`,H(d,()=>{if(!n)return;this.sound.tap();const u=O1(i,t,l,J);u.hard=!!this.store.data.settings.hard,this.startGame(u)}),d}showCredits(){const i=p("div",{class:"menu credits"},this.header(()=>this.showSizeMenu())),t=p("div",{class:"credits-body"});if(t.append(p("h2",{},"Pictures"),p("p",{},"The cartoon pictures were drawn for Planet Pairs.")),d1.length){const l=p("ul");for(const r of d1){const s=p("li");s.innerHTML=`<img src="${p1(r.file)}" alt=""><span><strong>${f1(t1[r.object].name)}</strong>: ${f1(r.title)}<br>${f1(r.artist)} · ${f1(r.license)}<br><small>${f1(r.source)}</small></span>`,l.append(s)}t.append(l)}i.append(t),this.show(i)}startGame(i){this.store.setCurrent(i),this.wantFullscreen=!0;const t=new ri(i,this.store,this.sound,{home:()=>this.showSizeMenu(),replay:()=>{const l=O1(i.size,i.theme,i.mode,J);l.hard=i.hard,this.startGame(l)}});this.game?.destroy(),this.game=t,this.show(t.el),requestAnimationFrame(()=>t.layout())}}class ri{constructor(i,t,l,r){_(this,"el");_(this,"board");_(this,"tray");_(this,"slots",[]);_(this,"cardEls",new Map);_(this,"_busy",!1);_(this,"alive",!0);this.game=i,this.store=t,this.sound=l,this.actions=r,this.el=p("div",{class:`game mode-${i.mode}${i.hard?" hard":""}`}),this.board=p("div",{class:"board"}),this.tray=p("div",{class:"tray"});for(let s=0;s<i.size/2;s++){const n=p("div",{class:"slot"});this.slots.push(n),this.tray.append(n)}this.board.style.setProperty("--deal-step",`${Math.min(.05,.8/i.size)}s`),i.cards.forEach((s,n)=>{const f=this.cardEl(s);f.style.setProperty("--i",String(n)),f.style.order=String(n),this.cardEls.set(s.id,f),this.board.append(f)}),i.matched.forEach((s,n)=>this.slots[n].append(this.stackEl(s))),this.el.append(this.homeButton(),p("div",{class:"play-area"},this.board,this.tray))}get busy(){return this._busy}set busy(i){this._busy=i,this.board.classList.toggle("busy",i)}destroy(){this.alive=!1}layout(){if(!this.alive)return;const i=innerWidth>=innerHeight;this.el.classList.toggle("landscape",i),this.el.classList.toggle("portrait",!i);const t=U1(this.board),l=Math.max(10,Math.min(t.width,t.height)*.03),r=_1(this.game.size,t.width,t.height,l,j1);this.board.style.setProperty("--cols",String(r.cols)),this.board.style.setProperty("--gap",`${l}px`),this.board.style.setProperty("--card-w",`${r.width}px`);const s=U1(this.tray),n=Math.max(6,l*.6),f=_1(this.slots.length,s.width,s.height,n*1.6,j1),d=Math.min(f.width/1.12,r.width*.8);this.tray.style.setProperty("--cols",String(f.cols)),this.tray.style.setProperty("--gap",`${n}px`),this.tray.style.setProperty("--slot-w",`${d}px`)}homeButton(){const i=p("button",{class:"hold-home","aria-label":"Hold to go home"});i.innerHTML=`${B.home}<svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21"/></svg>`;let t=0;const l=()=>{clearTimeout(t),i.classList.remove("holding")};return i.addEventListener("pointerdown",r=>{r.isPrimary&&(r.preventDefault(),i.setPointerCapture?.(r.pointerId),i.classList.add("holding"),t=window.setTimeout(()=>{l(),this.sound.tap(),this.actions.home()},1e3))}),i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("click",r=>{r.detail===0&&this.actions.home()}),i}faceEl(i,t=!1){const l=t1[i.objectId],r=p("div",{class:"face front"});return this.game.mode==="sums"?(r.classList.add("sums"),r.style.background=l.colour,r.innerHTML=Y1(i.image),t&&i.image!==i.objectId&&r.append(p("span",{class:"label"},`= ${l.name}`)),r):(this.game.mode==="photo"?(r.classList.add("photo"),this.game.theme!=="space"&&r.classList.add("fill"),r.append(p("img",{src:p1(i.image),alt:l.name,draggable:"false"}))):(r.style.background=l.colour,r.innerHTML=y1(i.objectId)),r.append(p("span",{class:"label"},l.name)),r)}cardEl(i){const t=p("button",{class:`card ${i.state}`,"data-id":i.id,"data-object":i.objectId,"aria-label":"Card"}),l=p("div",{class:"face back"});return l.innerHTML=`<span class="back-star">${B.star}</span>`,t.append(p("div",{class:"card-inner"},l,this.faceEl(i))),Ye(t,()=>void this.tapCard(i.id)),t}stackEl(i){const t=p("div",{class:"stack","data-object":i});for(const l of Je(this.game,i))t.append(p("div",{class:"stack-card","data-card":l.id},this.faceEl(l,!0)));return t}setState(i){const t=this.cardEls.get(i.id);t.classList.remove("down","up","matched"),t.classList.add(i.state);const l=this.game.mode==="sums"?i.image:t1[i.objectId].name;t.setAttribute("aria-label",i.state==="down"?"Card":l)}async tapCard(i){if(this.busy||!this.alive)return;const t=Ne(this.game,i);if(t==="ignored")return;const l=this.game.cards.find(s=>s.id===i);if(this.setState(l),this.sound.flip(),this.store.setCurrent(this.game),t==="first")return;this.busy=!0;const r=this.game.flipped.map(s=>this.game.cards.find(n=>n.id===s));if(t==="match"){if(await I(T.flip+T.lookAtMatch),!this.alive||(this.sound.match(),r.forEach(n=>this.cardEls.get(n.id).classList.add("celebrate")),await I(T.celebrate),!this.alive))return;const s=v1(this.game);if(r.forEach(n=>this.setState(n)),this.sound.say(t1[s].name),this.store.setCurrent(this.game),await this.flyToTray(r,s),!this.alive)return;le(this.game)&&(this.store.recordWin(this.game),await this.celebrateWin())}else{if(await I(T.flip+T.lookAtMismatch),!this.alive)return;if(this.sound.mismatch(),this.game.hard){const s=Ie(this.game);if(s&&(this.store.setCurrent(this.game),await this.animateSwap(s),!this.alive))return}v1(this.game),r.forEach(s=>this.setState(s)),this.store.setCurrent(this.game),await I(T.flip)}this.busy=!1}async animateSwap(i){const t=i.map(s=>this.cardEls.get(s)),l=t.map(s=>s.getBoundingClientRect());for(const s of t)s.style.order=String(this.game.cards.findIndex(n=>n.id===s.dataset.id));this.sound.flip();const r=t.map((s,n)=>{const f=s.getBoundingClientRect(),d=l[n].left-f.left,h=l[n].top-f.top,u=n?-1:1,m=Math.hypot(d,h)||1,g=-h/m*f.width*.35*u,y=d/m*f.width*.35*u;return s.classList.add("swapping"),n===0&&s.classList.add("swapping-top"),s.animate([{transform:`translate(${d}px, ${h}px)`},{transform:`translate(${d*.85}px, ${h*.85}px) scale(1.12)`,offset:.12},{transform:`translate(${d/2+g}px, ${h/2+y}px) scale(1.18) rotate(${u*6}deg)`,offset:.5},{transform:"translate(0, 0) scale(1.12)",offset:.88},{transform:"translate(0, 0) scale(1)"}],{duration:I1()?1:T.swap,easing:"ease-in-out"}).finished.finally(()=>s.classList.remove("swapping","swapping-top"))});await Promise.all(r)}async flyToTray(i,t){const l=this.slots[this.game.matched.length-1],r=this.stackEl(t);r.classList.add("arriving"),l.append(r);const s=I1()?1:T.fly,n="cubic-bezier(.45,.05,.35,1)",f=i.map((d,h)=>{const u=this.cardEls.get(d.id),m=r.querySelector(`[data-card="${d.id}"]`),g=u.getBoundingClientRect(),y=getComputedStyle(m).transform;m.style.transform="none";const Z=m.getBoundingClientRect();m.style.transform="";const S=oi(y,Z),P={x:g.left+g.width/2,y:g.top+g.height/2,w:g.width,r:0},K=S.w/g.width,L1={x:P.x+(S.x-P.x)*.45,y:P.y+(S.y-P.y)*.45-g.height*.35,w:g.width*((1+K)/2+.15),r:h?8:-8},k1=[P,L1,S],l1=[0,.45,1],D1={duration:s,delay:h*120,easing:n,fill:"both"},T1=m.animate(k1.map((x1,u1)=>({transform:V1(x1,Z),offset:l1[u1]})),D1),r1=p("div",{class:"flying-card"},this.faceEl(d));return Object.assign(r1.style,{left:`${g.left}px`,top:`${g.top}px`,width:`${g.width}px`,height:`${g.height}px`}),r1.style.setProperty("--card-w",`${g.width}px`),document.body.append(r1),u.classList.remove("celebrate"),u.classList.add("gone"),r1.animate(k1.map((x1,u1)=>({transform:V1(x1,g),opacity:u1===0?1:0,offset:l1[u1]})),D1).finished.finally(()=>r1.remove()),T1.finished.then(()=>T1.cancel())});await Promise.all(f),r.classList.remove("arriving"),r.classList.add("landed")}async celebrateWin(){if(await I(500),!this.alive)return;this.sound.win(),this.sound.say("Well done!");const i=p("div",{class:"win"}),t=p("div",{class:"stars"});for(let m=0;m<28;m++){const g=p("span",{class:"falling-star",style:`--x:${Math.random()*100}vw;--d:${2.5+Math.random()*2.5}s;--delay:${Math.random()*2}s;--hue:${Math.floor(Math.random()*360)}`});g.innerHTML=B.star,t.append(g)}const l=this.game.matched.length,r=Math.min(innerWidth,innerHeight)*.05,s=_1(l,innerWidth*.9,innerHeight*.6,r*1.4,j1),n=Math.min(s.width*.8,Math.max(70,Math.min(160,Math.min(innerWidth,innerHeight)*.15))),f=p("div",{class:"dancers",style:`--cols:${s.cols};--slot-w:${n}px;--gap:${r}px`});this.game.matched.forEach((m,g)=>{const y=p("div",{class:"dancer",style:`--i:${g}`},this.stackEl(m));f.append(y)});const d=p("div",{class:"win-buttons"}),h=p("button",{class:"big-btn again","aria-label":"Play again"});h.innerHTML=B.replay;const u=p("button",{class:"big-btn home","aria-label":"Main menu"});u.innerHTML=B.home,H(h,()=>{this.sound.tap(),this.actions.replay()}),H(u,()=>{this.sound.tap(),this.actions.home()}),d.append(h,u),i.append(t,f,d),this.el.append(i),this.tray.classList.add("emptied"),await I(T.winButtons),this.alive&&d.classList.add("shown")}}function V1(e,i){const t=e.x-(i.left+i.width/2),l=e.y-(i.top+i.height/2);return`translate(${t}px, ${l}px) scale(${e.w/i.width}) rotate(${e.r}deg)`}function oi(e,i){const t=e==="none"?new DOMMatrix:new DOMMatrix(e);return{x:i.left+i.width/2+t.e,y:i.top+i.height/2+t.f,w:i.width,r:Math.atan2(t.b,t.a)*180/Math.PI}}function ai(){const e=d1.map(i=>new Promise(t=>{const l=new Image;l.onload=l.onerror=()=>t(),l.src=p1(i.file)}));return Promise.race([Promise.all(e),I(6e3)])}function si(){if(navigator.standalone||matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches)return;const i=document.documentElement;try{if(document.fullscreenElement)return;i.requestFullscreen?i.requestFullscreen().catch(()=>{}):i.webkitRequestFullscreen?.()}catch{}}function U1(e){const i=getComputedStyle(e),t=l=>parseFloat(l)||0;return{width:e.clientWidth-t(i.paddingLeft)-t(i.paddingRight),height:e.clientHeight-t(i.paddingTop)-t(i.paddingBottom)}}function f1(e){return e.replace(/[&<>"']/g,i=>`&#${i.charCodeAt(0)};`)}for(const e of["gesturestart","gesturechange","gestureend"])document.addEventListener(e,i=>i.preventDefault());document.addEventListener("touchmove",e=>{e.target.closest?.(".menu, .credits-body")||e.preventDefault()},{passive:!1});document.addEventListener("contextmenu",e=>e.preventDefault());Ue();new li(document.getElementById("app")).start();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});

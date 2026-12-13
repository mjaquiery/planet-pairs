var me=Object.defineProperty;var ge=(e,i,t)=>i in e?me(e,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[i]=t;var M=(e,i,t)=>ge(e,typeof i!="symbol"?i+"":i,t);(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))l(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const n of a.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&l(n)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function l(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();const ce=1,ne=20,Ce=["+","−","×","÷"],T=e=>Number.isInteger(e)&&e>=ce&&e<=ne;function we(e){const i={"+":[],"−":[],"×":[],"÷":[]};for(let t=ce;t<=ne;t++)T(e-t)&&i["+"].push(`${t}+${e-t}`),T(t-e)&&i["−"].push(`${t}−${t-e}`),e%t===0&&T(e/t)&&i["×"].push(`${t}×${e/t}`),T(t*e)&&i["÷"].push(`${t*e}÷${t}`);return i}const Me={"+":6,"−":3,"×":1,"÷":1};function be(e,i){const t=we(e),l=Ce.map(n=>({weight:Me[n],items:t[n]})).filter(n=>n.items.length>0);if(!l.length)throw new Error(`No sum makes ${e}`);let o=i()*l.reduce((n,f)=>n+f.weight,0);const a=l.find(n=>(o-=n.weight)<0)??l[l.length-1];return a.items[Math.floor(i()*a.items.length)]}function ye(e,i){return[String(e),be(e,i)]}const _e={"+":"#e0457b","−":"#2b7fd6","×":"#1f9e6e","÷":"#c26a00"};function z(e){const i=[0,130,120,84,60,54][e.length]??48,t=e.split(/([+−×÷])/).map((l,o)=>{const a=_e[l];return`<tspan${a?` fill="${a}"`:""}${o?' dx="5"':""}>${l}</tspan>`}).join("");return`<svg class="cartoon number" viewBox="0 0 200 200" aria-hidden="true"><text x="100" y="104" text-anchor="middle" dominant-baseline="central" font-size="${i}" font-weight="900" fill="#3a2c6b">${t}</text></svg>`}const y=(e,i,t)=>`
  <radialGradient id="g${e}" cx="38%" cy="34%" r="70%">
    <stop offset="0" stop-color="${i}"/>
    <stop offset="1" stop-color="${t}"/>
  </radialGradient>`,_='<ellipse cx="72" cy="66" rx="20" ry="12" fill="#fff" opacity=".35" transform="rotate(-35 72 66)"/>',r=(e,i,t=7)=>`<circle cx="${e}" cy="${i}" r="${t}" fill="#222"/><circle cx="${e+t*.35}" cy="${i-t*.35}" r="${t*.38}" fill="#fff"/>`,g=(e,i,t=9)=>`<path d="M${e-t} ${i} Q${e} ${i+t*.9} ${e+t} ${i}" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>`,c=(e,i)=>`<ellipse cx="${e}" cy="${i}" rx="7" ry="4.5" fill="#ff6f91" opacity=".45"/>`,q=(e,i,t,l,o=-90)=>Array.from({length:e},(a,n)=>{const f=(o+360/e*n)*Math.PI/180,d=l[n%l.length];return`${(i+d*Math.cos(f)).toFixed(1)},${(t+d*Math.sin(f)).toFixed(1)}`}).join(" "),X=e=>`${e}<g transform="translate(200 0) scale(-1 1)">${e}</g>`,ee=(e,i="#4fc3f7")=>`<path d="M20 ${e} Q40 ${e-10} 60 ${e} T100 ${e} T140 ${e} T180 ${e}" stroke="${i}" stroke-width="6" fill="none" stroke-linecap="round"/>`,je={orca:()=>`
    <path d="M50 116 C40 104 26 98 14 78 C28 82 38 86 44 92 C40 80 44 70 52 62 C58 82 60 98 62 112 Z" fill="#1f2a33"/>
    <path d="M92 82 C94 58 100 38 106 22 C114 40 124 62 128 80 Z" fill="#1f2a33"/>
    <path d="M44 116 C50 84 90 72 128 74 C160 76 186 96 186 118 C186 140 160 152 120 152 C84 152 52 142 44 116 Z" fill="#263238"/>
    <path d="M186 120 C178 142 150 152 118 150 C96 148 80 142 72 134 C110 140 156 136 186 120 Z" fill="#fff"/>
    <path d="M112 120 C124 116 138 124 134 134 C124 138 112 132 112 120 Z" fill="#cfd8dc" opacity=".55"/>
    <ellipse cx="146" cy="98" rx="17" ry="9" fill="#fff" transform="rotate(-12 146 98)"/>
    <path d="M102 136 Q94 156 80 160 Q100 162 116 140 Z" fill="#1f2a33"/>
    ${r(150,99,6)}
    <path d="M160 126 Q172 132 184 122" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${c(160,116)}`,narwhal:()=>`
    <path d="M136 92 L192 24 L144 100 Z" fill="#fff3d6" stroke="#d7c49e" stroke-width="2" stroke-linejoin="round"/>
    ${[0,1,2,3,4,5].map(e=>{const i=.12+e*.14,t=140+52*i,l=96-72*i,o=7*(1-i);return`<path d="M${(t-o).toFixed(1)} ${(l-o*.4).toFixed(1)} L${(t+o).toFixed(1)} ${(l+o*.9).toFixed(1)}" stroke="#c9b58a" stroke-width="2.5" stroke-linecap="round"/>`}).join("")}
    <path d="M48 122 C38 110 26 104 14 84 C28 88 38 92 42 98 C38 86 42 76 50 68 C56 88 58 104 60 118 Z" fill="#7d93ab"/>
    <path d="M42 122 C46 92 80 82 112 84 C146 86 166 104 166 126 C166 148 140 160 108 160 C76 160 46 148 42 122 Z" fill="#94aac2"/>
    <path d="M60 140 C88 156 136 158 164 136 C156 152 134 160 108 160 C84 160 66 152 60 140 Z" fill="#e3ebf3"/>
    ${[[78,106,5],[96,98,4],[72,124,4],[112,104,3],[90,118,3]].map(([e,i,t])=>`<circle cx="${e}" cy="${i}" r="${t}" fill="#7d93ab"/>`).join("")}
    <path d="M104 146 Q96 164 82 168 Q102 170 118 150 Z" fill="#7d93ab"/>
    ${r(138,112,7)}${g(148,132,9)}${c(132,130)}`,beluga:()=>`
    <path d="M52 124 C42 112 28 106 16 86 C30 90 40 94 46 100 C42 88 46 78 54 70 C60 90 62 106 64 120 Z" fill="#d7e3ee" stroke="#a9bccd" stroke-width="3" stroke-linejoin="round"/>
    <path d="M46 126 C46 98 78 88 104 90 C110 66 132 52 154 56 C178 60 188 82 184 102 L192 112 C190 122 180 126 170 126 C156 148 130 158 100 158 C70 158 46 148 46 126 Z" fill="#f4f8fc" stroke="#a9bccd" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="142" cy="72" rx="16" ry="9" fill="#fff" transform="rotate(-25 142 72)"/>
    <path d="M100 140 Q92 160 78 164 Q98 166 114 144 Z" fill="#d7e3ee" stroke="#a9bccd" stroke-width="3" stroke-linejoin="round"/>
    ${r(150,98,7)}
    <path d="M172 116 Q182 122 190 114" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${c(158,116)}`,walrus:()=>`
    <path d="M40 170 C30 120 50 76 100 74 C150 76 170 120 160 170 Z" fill="#a1785e"/>
    ${X('<path d="M58 140 C40 150 28 166 30 176 C46 178 62 168 72 154 Z" fill="#8a6450"/>')}
    <ellipse cx="100" cy="72" rx="48" ry="44" fill="#b08468"/>
    <path d="M88 108 L84 168 L98 110 Z M112 108 L116 168 L102 110 Z" fill="#fffaf0" stroke="#d8cbb0" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="84" cy="98" rx="20" ry="16" fill="#e0b896"/>
    <ellipse cx="116" cy="98" rx="20" ry="16" fill="#e0b896"/>
    ${[[76,94],[86,102],[72,104],[124,94],[114,102],[128,104]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="2.2" fill="#7a5644"/>`).join("")}
    ${X('<path d="M68 96 L40 88 M68 102 L38 104 M70 108 L42 118" stroke="#7a5644" stroke-width="2.5" stroke-linecap="round"/>')}
    <ellipse cx="100" cy="84" rx="9" ry="6" fill="#5d4037"/>
    ${r(82,60,7)}${r(118,60,7)}${c(68,76)}${c(132,76)}`,"sea-lion":()=>`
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
    ${r(128,44,7)}${c(122,62)}`,"sea-otter":()=>`
    ${ee(150)}
    <path d="M150 104 C162 86 176 78 186 82 C188 94 176 104 160 110 Z" fill="#6d4c41"/>
    <path d="M146 114 C160 104 178 104 188 112 C184 122 168 126 150 124 Z" fill="#6d4c41"/>
    <path d="M60 104 C70 82 120 80 160 96 C174 102 176 126 160 134 C120 148 72 146 60 130 Z" fill="#8d6e63"/>
    <path d="M78 104 C100 92 136 96 152 108 C150 124 120 136 84 130 Z" fill="#a1887f"/>
    <polygon points="${q(9,112,112,[20,20],180).split(" ").slice(0,5).join(" ")} 112,128" fill="#ffccbc"/>
    <path d="M112 128 L96 110 M112 128 L104 104 M112 128 L112 102 M112 128 L120 104 M112 128 L128 110" stroke="#ff8a65" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="96" cy="120" rx="9" ry="7" fill="#6d4c41"/>
    <ellipse cx="128" cy="120" rx="9" ry="7" fill="#6d4c41"/>
    <circle cx="44" cy="96" r="12" fill="#6d4c41"/>
    <circle cx="58" cy="106" r="32" fill="#8d6e63"/>
    <ellipse cx="54" cy="114" rx="24" ry="18" fill="#efe1d1"/>
    <ellipse cx="54" cy="108" rx="6" ry="4.5" fill="#3e2723"/>
    <path d="M46 112 l-16 -4 M46 116 l-16 2 M62 112 l16 -4 M62 116 l16 2" stroke="#8d6e63" stroke-width="2" stroke-linecap="round"/>
    ${r(44,94,6)}${r(66,94,6)}${g(54,118,6)}`,manatee:()=>`
    ${ee(176)}
    <path d="M54 120 L34 120" stroke="#7b8794" stroke-width="22" stroke-linecap="round"/>
    <ellipse cx="30" cy="120" rx="20" ry="26" fill="#7b8794"/>
    <path d="M40 124 C40 90 80 76 120 78 C160 80 184 100 184 124 C184 148 160 160 116 160 C74 160 40 152 40 124 Z" fill="#9aa6b2"/>
    <path d="M70 146 C100 160 150 160 176 140 C168 154 146 160 116 160 C94 160 78 154 70 146 Z" fill="#b7c1cb"/>
    <path d="M112 146 Q104 166 90 172 Q112 172 126 150 Z" fill="#7b8794"/>
    <ellipse cx="170" cy="118" rx="20" ry="16" fill="#b7c1cb"/>
    ${[[162,114],[170,120],[178,114],[164,124],[176,124]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="1.8" fill="#5f6b77"/>`).join("")}
    <path d="M184 114 l10 -4 M186 120 l10 0 M184 126 l10 4" stroke="#5f6b77" stroke-width="2" stroke-linecap="round"/>
    ${r(148,102,6)}${g(172,132,6)}${c(150,124)}`,squid:()=>`
    ${[70,84,98,112,126].map((e,i)=>{const t=i<2?-1:i>2?1:0;return`<path d="M${e+2} 128 q${t*4} 18 ${t*-2+(i%2?4:-4)} 30" stroke="#ef6f6c" stroke-width="10" fill="none" stroke-linecap="round"/>`}).join("")}
    <path d="M86 130 C74 150 64 164 56 180" stroke="#ef6f6c" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M114 130 C126 150 136 164 144 180" stroke="#ef6f6c" stroke-width="7" fill="none" stroke-linecap="round"/>
    <ellipse cx="54" cy="181" rx="8" ry="6" fill="#ef6f6c"/><ellipse cx="146" cy="181" rx="8" ry="6" fill="#ef6f6c"/>
    <path d="M100 18 C88 34 56 46 52 64 C66 66 74 62 78 58 Z" fill="#e85f5c"/>
    <path d="M100 18 C112 34 144 46 148 64 C134 66 126 62 122 58 Z" fill="#e85f5c"/>
    <path d="M100 18 C124 40 132 80 128 116 C126 132 74 132 72 116 C68 80 76 40 100 18 Z" fill="#f47c79"/>
    ${[[92,56,4],[108,70,3],[90,84,3],[112,44,3]].map(([e,i,t])=>`<circle cx="${e}" cy="${i}" r="${t}" fill="#ffb3a7"/>`).join("")}
    <ellipse cx="84" cy="102" rx="11" ry="12" fill="#fff"/><ellipse cx="116" cy="102" rx="11" ry="12" fill="#fff"/>
    ${r(85,104,7)}${r(115,104,7)}${g(100,118,6)}${c(76,120)}${c(124,120)}`,cuttlefish:()=>{const e=Array.from({length:48},(i,t)=>{const l=t/48*2*Math.PI,o=t%2?1:1.07;return`${(98+66*o*Math.cos(l)).toFixed(1)},${(100+44*o*Math.sin(l)).toFixed(1)}`}).join(" ");return`
    ${[88,96,104,112,120].map((i,t)=>`<path d="M156 ${i} q14 ${(t-2)*3} 28 ${(t-2)*9}" stroke="#a1662f" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("")}
    <polygon points="${e}" fill="#b39ddb" stroke="#b39ddb" stroke-width="12" stroke-linejoin="round"/>
    <polygon points="${e}" fill="none" stroke="#8e6fc9" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="100" cy="100" rx="58" ry="36" fill="#c98a4b"/>
    ${[58,74,90].map(i=>`<path d="M${i} 74 Q${i+8} 100 ${i} 126" stroke="#9c6230" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")}
    <circle cx="130" cy="92" r="17" fill="#fff"/>
    <circle cx="130" cy="92" r="12" fill="#ffd54f"/>
    <path d="M119 88 L124 97 L130 91 L136 97 L141 88 L136 92 L130 86 L124 92 Z" fill="#222" stroke="#222" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="136" cy="85" r="2.5" fill="#fff"/>
    ${g(146,114,6)}${c(122,116)}`},stingray:()=>`
    <path d="M100 150 C104 168 118 178 140 182 C160 186 176 180 186 170" stroke="#8d7766" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M182 166 L192 168 L186 176 Z" fill="#8d7766"/>
    <path d="M100 28 C116 46 150 74 186 96 C152 114 120 138 100 158 C80 138 48 114 14 96 C50 74 84 46 100 28 Z" fill="#c4a484"/>
    <path d="M100 40 C112 56 130 74 148 90 C132 104 114 120 100 136 C86 120 68 104 52 90 C70 74 88 56 100 40 Z" fill="#d6b896"/>
    ${[[60,98,4],[140,98,4],[78,116,3],[122,116,3],[100,132,3],[70,82,3],[130,82,3]].map(([e,i,t])=>`<circle cx="${e}" cy="${i}" r="${t}" fill="#a68769"/>`).join("")}
    ${r(88,78,7)}${r(112,78,7)}${g(100,96,8)}${c(78,94)}${c(122,94)}`,"manta-ray":()=>`
    <path d="M100 136 Q104 164 96 186" stroke="#263f57" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M100 60 C120 62 150 70 194 52 C178 96 150 128 100 140 C50 128 22 96 6 52 C50 70 80 62 100 60 Z" fill="#2d4a66"/>
    <path d="M100 76 C120 78 136 90 140 104 C126 124 112 132 100 134 C88 132 74 124 60 104 C64 90 80 78 100 76 Z" fill="#e8eef4"/>
    <path d="M80 66 C72 56 72 42 80 34 C86 44 90 54 92 64 Z M120 66 C128 56 128 42 120 34 C114 44 110 54 108 64 Z" fill="#2d4a66"/>
    <path d="M86 112 h28 M88 120 h24" stroke="#c3d0dc" stroke-width="3" stroke-linecap="round"/>
    <path d="M44 66 Q70 84 100 84 Q130 84 156 66" stroke="#3f6285" stroke-width="3" fill="none" opacity=".7"/>
    ${r(78,78,6)}${r(122,78,6)}${g(100,96,9)}${c(80,98)}${c(120,98)}`,pufferfish:()=>`
    <path d="M36 104 L12 80 Q20 104 12 128 Z" fill="#ffca28"/>
    <polygon points="${q(28,104,104,[70,56])}" fill="#f9a825" stroke="#f9a825" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="104" cy="104" r="58" fill="#ffe066"/>
    <path d="M58 120 C70 154 138 162 158 124 C146 146 76 150 58 120 Z" fill="#fff4c2"/>
    ${[[78,70],[104,60],[130,70],[70,96],[140,94]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="4" fill="#e0a800"/>`).join("")}
    <path d="M100 112 C88 104 80 116 90 124 Z" fill="#ffca28"/>
    ${r(116,92,10)}${r(146,94,8)}
    <ellipse cx="160" cy="118" rx="7" ry="6" fill="#ff8a80" stroke="#222" stroke-width="3"/>
    ${c(128,116)}`,swordfish:()=>`
    <path d="M150 96 L198 90 L150 104 Z" fill="#90a4ae"/>
    <path d="M44 100 C34 82 24 66 12 52 C24 58 34 62 40 66 Z M44 100 C34 118 24 134 12 148 C24 142 34 138 40 134 Z" fill="#283593"/>
    <path d="M78 82 C82 54 92 36 104 26 C104 46 108 66 118 80 Z" fill="#283593"/>
    <path d="M36 100 C56 82 110 74 150 88 C160 92 164 98 162 102 C160 108 156 112 146 114 C110 126 56 120 36 100 Z" fill="#3949ab"/>
    <path d="M56 108 C90 122 130 122 150 112 C120 126 80 126 56 108 Z" fill="#c5cae9"/>
    <path d="M96 114 Q88 134 74 140 Q96 140 110 118 Z" fill="#283593"/>
    ${r(138,96,6)}
    <path d="M144 108 Q152 112 158 106" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${c(132,108)}`,hammerhead:()=>`
    <path d="M100 150 L80 186 L100 172 L114 190 Z" fill="#6c879c"/>
    <path d="M86 92 C62 102 40 122 30 140 C54 132 72 124 90 116 Z M114 92 C138 102 160 122 170 140 C146 132 128 124 110 116 Z" fill="#6c879c"/>
    <path d="M100 60 C118 70 120 110 112 140 C108 158 104 168 100 172 C96 168 92 158 88 140 C80 110 82 70 100 60 Z" fill="#7f9bb0"/>
    <path d="M100 84 L94 108 L106 108 Z" fill="#5d7689"/>
    <path d="M18 48 C18 38 60 36 100 40 C140 36 182 38 182 48 C182 60 140 64 100 66 C60 64 18 60 18 48 Z" fill="#7f9bb0"/>
    <path d="M22 54 C40 64 160 64 178 54" stroke="#eef4f7" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="30" cy="48" r="10" fill="#fff"/><circle cx="170" cy="48" r="10" fill="#fff"/>
    ${r(30,48,6)}${r(170,48,6)}${g(100,50,10)}${c(60,54)}${c(140,54)}`,"whale-shark":()=>`
    <path d="M42 108 C32 90 22 72 12 56 C28 66 40 78 48 90 Z M42 112 C34 126 26 138 16 148 C30 144 40 136 50 126 Z" fill="#3d5a7a"/>
    <path d="M88 80 L100 52 L118 78 Z" fill="#3d5a7a"/>
    <path d="M36 110 C60 82 120 72 168 84 C184 88 190 100 190 112 C190 128 176 140 150 142 C100 146 60 136 36 110 Z" fill="#4f7099"/>
    <path d="M70 128 C100 142 150 144 188 120 C182 134 168 142 150 142 C110 146 86 140 70 128 Z" fill="#dfe8f2"/>
    <path d="M110 136 Q100 156 84 160 Q108 160 124 140 Z" fill="#3d5a7a"/>
    ${[[60,104],[74,96],[90,90],[106,86],[122,84],[80,110],[96,104],[112,100],[128,98],[100,118],[116,114],[132,112],[144,90],[66,118]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="3.5" fill="#fff"/>`).join("")}
    <path d="M140 96 v28 M146 94 v30" stroke="#3d5a7a" stroke-width="2.5" stroke-linecap="round"/>
    ${r(166,100,6)}
    <path d="M162 120 Q176 126 190 116" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${c(172,112)}`,eel:()=>`
    <path d="M20 184 C16 160 40 150 56 160 C70 168 88 170 94 150 C100 128 72 116 78 94 C84 72 112 66 132 70" stroke="#8bb33a" stroke-width="26" fill="none" stroke-linecap="round"/>
    <path d="M20 184 C16 160 40 150 56 160 C70 168 88 170 94 150 C100 128 72 116 78 94 C84 72 112 66 132 70" stroke="#c7e27a" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="0 14"/>
    <path d="M124 54 C140 38 178 42 184 62 C188 76 176 86 162 86 L130 88 Z" fill="#9bc444"/>
    <path d="M150 72 L186 66 C184 80 172 88 156 86 Z" fill="#c62828"/>
    <path d="M150 72 L186 66 C182 72 170 76 156 76 Z" fill="#fff"/>
    ${r(156,56,7)}${c(142,72)}`,"sea-urchin":()=>`
    ${Array.from({length:28},(e,i)=>{const t=i*360/28,l=i%2?80:70;return`<line x1="100" y1="106" x2="${(100+l*Math.cos(t*Math.PI/180)).toFixed(1)}" y2="${(106+l*Math.sin(t*Math.PI/180)).toFixed(1)}" stroke="${i%2?"#7e57c2":"#9575cd"}" stroke-width="5" stroke-linecap="round"/>`}).join("")}
    <circle cx="100" cy="106" r="50" fill="#673ab7"/>
    <ellipse cx="80" cy="80" rx="14" ry="8" fill="#fff" opacity=".3" transform="rotate(-35 80 80)"/>
    ${r(84,102,8)}${r(116,102,8)}${g(100,118,8)}${c(72,118)}${c(128,118)}`,prawn:()=>{const e=[0,1,2,3,4,5].map(i=>{const t=(-20+i*34)*Math.PI/180,l=96+40*Math.cos(t),o=104+40*Math.sin(t);return{x:l,y:o,r:24-i*2.4}});return`
    <path d="M150 70 C170 50 182 30 190 18 M146 66 C150 44 150 28 148 14" stroke="#e57373" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${[0,1,2,3].map(i=>`<path d="M${118-i*12} ${126+i*6} l${-4+i} 18" stroke="#ef8a80" stroke-width="4" stroke-linecap="round"/>`).join("")}
    ${e.slice().reverse().map(i=>`<circle cx="${i.x.toFixed(1)}" cy="${i.y.toFixed(1)}" r="${i.r.toFixed(1)}" fill="#ff9e95" stroke="#ef7b72" stroke-width="3"/>`).join("")}
    <path d="M64 128 L26 134 L42 146 L40 170 Z" fill="#ff8a80" stroke="#ef7b72" stroke-width="3" stroke-linejoin="round"/>
    <path d="M110 62 C130 50 158 58 160 76 C160 92 144 98 126 92 C110 86 104 72 110 62 Z" fill="#ffb0a8" stroke="#ef7b72" stroke-width="3"/>
    ${r(140,70,7)}${g(146,84,6)}${c(128,84)}`},"hermit-crab":()=>`
    <path d="M70 140 L46 150 M74 150 L52 166" stroke="#e53935" stroke-width="7" stroke-linecap="round"/>
    <path d="M78 120 L46 116" stroke="#e53935" stroke-width="9" stroke-linecap="round"/>
    <path d="M40 108 L58.8 101.2 A20 20 0 1 1 46.8 89.2 Z" fill="#ef5350" transform="rotate(-150 40 108) translate(-4 -4)"/>
    <path d="M70 108 L62 70 M84 106 L84 66" stroke="#e53935" stroke-width="5" stroke-linecap="round"/>
    <circle cx="62" cy="64" r="10" fill="#fff"/><circle cx="84" cy="60" r="10" fill="#fff"/>
    ${r(62,65,5.5)}${r(84,61,5.5)}
    <ellipse cx="82" cy="128" rx="28" ry="24" fill="#ef5350"/>
    ${g(78,130,7)}${c(66,134)}
    <path d="M90 156 C80 120 100 76 140 70 C176 66 194 98 186 128 C178 156 150 168 120 166 Z" fill="#ffcc80"/>
    <path d="M140 118 C128 118 124 104 134 98 C148 90 164 104 160 120 C156 140 130 146 116 134 C100 120 104 92 124 84 C150 74 180 90 182 118" stroke="#f08a24" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M96 156 C108 162 130 166 150 160" stroke="#f08a24" stroke-width="4" fill="none" stroke-linecap="round"/>`},h=e=>e.toFixed(1),$e=(e,i,t,l,o,a,n,f="#fff")=>Array.from({length:o},(d,m)=>{const u=m/o,k=(m+1)/o,C=(u+k)/2,w=K=>[e+(t-e)*K,i+(l-i)*K],[b,Z]=w(u),[U,he]=w(k),[ue,ke]=w(C);return`<path d="M${h(b)} ${h(Z)} L${h(ue)} ${h(ke+n*a)} L${h(U)} ${h(he)} Z" fill="${f}"/>`}).join(""),ie=(e,i="#4fc3f7")=>`<path d="M14 ${e} Q34 ${e-10} 54 ${e} T94 ${e} T134 ${e} T174 ${e} T194 ${e-4}" stroke="${i}" stroke-width="6" fill="none" stroke-linecap="round"/>`,Le=(e,i,t,l,o,a)=>{const n=Math.round(a*48);return Array.from({length:n+1},(f,d)=>{const m=d/n,u=t*Math.pow(l/t,m),k=(o+m*a*360)*Math.PI/180;return`${h(e+u*Math.cos(k))},${h(i+u*Math.sin(k))}`}).join(" ")},xe={"sea-anemone":()=>{const e=["M74 106 C54 104 36 96 26 76","M78 100 C62 86 52 66 54 40","M88 96 C80 74 80 50 84 26","M100 94 C106 72 96 50 104 22","M112 96 C120 74 120 50 118 26","M122 100 C138 86 148 66 146 40","M126 106 C146 104 164 96 174 76"],i=[[26,76],[54,40],[84,26],[104,22],[118,26],[146,40],[174,76]];return`
    ${e.map(t=>`<path d="${t}" stroke="#ff6fa8" stroke-width="13" fill="none" stroke-linecap="round"/>`).join("")}
    ${i.map(([t,l])=>`<circle cx="${t}" cy="${l}" r="8" fill="#b146c2"/>`).join("")}
    <path d="M26 184 C24 164 52 156 100 158 C148 156 176 164 174 184 Z" fill="#8d99ae"/>
    <ellipse cx="66" cy="170" rx="10" ry="4" fill="#b8c1cf"/>
    <path d="M70 102 C68 128 64 150 60 168 L140 168 C136 150 132 128 130 102 Z" fill="#ff8a65"/>
    <ellipse cx="100" cy="102" rx="30" ry="9" fill="#f4511e"/>
    <path d="M76 120 v40 M124 120 v40" stroke="#ffab91" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    ${r(88,130,7)}${r(112,130,7)}${g(100,144,8)}${c(80,146)}${c(120,146)}`},"sea-slug":()=>{const e=Array.from({length:7},(t,l)=>{const o=(-160+l*23)*Math.PI/180,a=62+40*Math.cos(o),n=102+40*Math.sin(o);return`<path d="M62 104 L${h(a)} ${h(n)}" stroke="#ff9800" stroke-width="8" stroke-linecap="round"/><circle cx="${h(a)}" cy="${h(n)}" r="6" fill="#ffd54f"/>`}).join(""),i=[36,52,68,84,100,116,132,148,162].map(t=>`<circle cx="${t}" cy="${t>150?146:150}" r="10" fill="#ff9800"/>`).join("");return`
    ${e}
    <path d="M140 106 Q136 82 126 64 M156 108 Q160 84 170 66" stroke="#ff9800" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cx="126" cy="62" r="7" fill="#ffd54f"/><circle cx="170" cy="64" r="7" fill="#ffd54f"/>
    ${i}<circle cx="24" cy="140" r="10" fill="#ff9800"/><circle cx="176" cy="132" r="10" fill="#ff9800"/>
    <path d="M20 138 C24 110 60 98 110 100 C152 100 180 112 180 130 C180 146 156 150 110 150 L44 150 C28 150 18 148 20 138 Z" fill="#8e44ad"/>
    <path d="M34 132 C60 118 120 114 170 124" stroke="#d1a3ff" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${[[46,140],[74,142],[98,138],[60,118],[88,114]].map(([t,l])=>`<circle cx="${t}" cy="${l}" r="4" fill="#ffd54f"/>`).join("")}
    ${r(140,124,6)}${r(162,122,6)}${g(152,136,7)}${c(132,138)}`},oyster:e=>{const i=Array.from({length:10},(l,o)=>{const a=(-180+o*20)*Math.PI/180;return`<circle cx="${h(100+72*Math.cos(a))}" cy="${h(94+58*Math.sin(a))}" r="${o%2?9:11}" fill="#8a7b6c"/>`}).join(""),t=Array.from({length:10},(l,o)=>{const a=(0+o*20)*Math.PI/180;return`<circle cx="${h(100+70*Math.cos(a))}" cy="${h(120+54*Math.sin(a))}" r="${o%2?9:11}" fill="#8a7b6c"/>`}).join("");return`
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
    ${r(82,146,6)}${r(118,146,6)}${g(100,156,7)}${c(70,156)}${c(130,156)}`},scallop:()=>{const f=(k,C=1)=>{const w=k*Math.PI/180;return[100+84*C*Math.cos(w),168+140*C*Math.sin(w)]},d=15.11111111111111;let m=`M100 168 L${f(-158).map(h).join(" ")}`;for(let k=0;k<9;k++){const[C,w]=f(-158+d*(k+.5),1.1),[b,Z]=f(-158+d*(k+1));m+=` Q${h(C)} ${h(w)} ${h(b)} ${h(Z)}`}m+=" Z";const u=Array.from({length:8},(k,C)=>{const[w,b]=f(-158+d*(C+1),.98);return`<path d="M100 168 L${h(w)} ${h(b)}" stroke="#f57c00" stroke-width="4" stroke-linecap="round"/>`}).join("");return`
    <path d="M100 172 L58 182 L66 156 Z M100 172 L142 182 L134 156 Z" fill="#ff9e40"/>
    <path d="${m}" fill="#ffb74d" stroke="#ffb74d" stroke-width="6" stroke-linejoin="round"/>
    ${u}
    <ellipse cx="100" cy="114" rx="34" ry="22" fill="#ffcc80"/>
    ${r(88,108,7)}${r(112,108,7)}${g(100,122,8)}${c(76,122)}${c(124,122)}`},anglerfish:()=>{const e=i=>128-(i-120)*14/58;return`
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
    ${$e(130,e(130)+.5,170,e(170)+.5,4,5,1)}
    <path d="M86 128 Q70 140 74 156 Q90 146 96 132 Z" fill="#3a4580"/>
    <circle cx="124" cy="98" r="16" fill="#fff"/>
    ${r(127,98,9)}${c(108,118)}`},"flying-fish":()=>`
    ${ie(176)}
    <g transform="rotate(-12 100 110)">
      <path d="M92 116 C80 140 60 154 36 162 C50 144 62 128 76 116 Z" fill="#7cc8f5"/>
      <path d="M46 112 L14 82 Q28 112 8 146 Z" fill="#2f6fbf"/>
      <path d="M44 112 C64 96 120 92 162 104 C174 108 180 112 176 116 C142 128 82 130 44 112 Z" fill="#3f7fd0"/>
      <path d="M60 118 C90 128 140 126 176 116 C142 128 90 132 60 118 Z" fill="#d6ebff"/>
      <path d="M76 120 C100 126 150 124 170 117 C140 130 96 130 76 120 Z" fill="#d6ebff"/>
      <path d="M120 104 C104 66 76 38 26 26 C38 46 42 54 44 64 C38 70 34 80 38 90 C64 92 92 102 110 112 Z" fill="#8fd3ff"/>
      <path d="M116 106 L34 34 M114 108 L42 62 M112 110 L42 86" stroke="#4aa3e0" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      ${r(150,106,6)}
      <path d="M164 114 Q170 117 176 114" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${c(152,117)}
    </g>
    <circle cx="40" cy="186" r="4" fill="#4fc3f7"/><circle cx="56" cy="190" r="3" fill="#4fc3f7"/>`,blobfish:()=>`
    <path d="M24 136 C10 144 12 160 28 160 Z M176 136 C190 144 188 160 172 160 Z" fill="#f48fb1"/>
    <path d="M26 148 C14 96 46 44 100 44 C154 44 186 96 174 148 C166 180 34 180 26 148 Z" fill="#f8b3c4"/>
    <ellipse cx="72" cy="66" rx="18" ry="10" fill="#fff" opacity=".4" transform="rotate(-25 72 66)"/>
    <path d="M60 92 Q72 86 84 92 M116 92 Q128 86 140 92" stroke="#e07a98" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${r(72,102,7)}${r(128,102,7)}
    <path d="M84 104 C74 124 72 150 100 154 C128 150 126 124 116 104 C110 98 90 98 84 104 Z" fill="#f48fb1"/>
    <ellipse cx="94" cy="116" rx="5" ry="8" fill="#fff" opacity=".45"/>
    <path d="M84 166 Q100 174 116 166" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${c(56,124)}${c(144,124)}`,lionfish:e=>{const i=Array.from({length:8},(l,o)=>{const a=64+o*11,n=84-Math.sin(o/7*Math.PI)*8,f=a-14,d=22+Math.abs(o-3)*5;return`<path d="M${a} ${h(n)} L${f} ${d}" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M${a} ${h(n)} L${f} ${d}" stroke="#d32f2f" stroke-width="6" stroke-dasharray="7 6"/>`}).join(""),t=(l,o,a,n,f,d)=>{const m=Array.from({length:d},(u,k)=>{const C=(a+(n-a)*k/(d-1))*Math.PI/180;return[l+f*Math.cos(C),o+f*Math.sin(C)]});return`<polygon points="${l},${o} ${m.map(([u,k])=>`${h(u)},${h(k)}`).join(" ")}" fill="#ffcdd2" opacity=".8"/>
        ${m.map(([u,k])=>`<path d="M${l} ${o} L${h(u)} ${h(k)}" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M${l} ${o} L${h(u)} ${h(k)}" stroke="#d32f2f" stroke-width="5" stroke-dasharray="6 5"/>`).join("")}`};return`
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
    ${r(142,102,7)}${g(150,122,7)}${c(132,122)}`},sunfish:()=>`
    <path d="M58 62 C56 40 62 22 76 12 C88 30 92 48 90 58 Z" fill="#78909c"/>
    <path d="M58 138 C56 160 62 178 76 188 C88 170 92 152 90 142 Z" fill="#78909c"/>
    ${[70,86,100,114,130].map(i=>`<circle cx="38" cy="${i}" r="10" fill="#90a4ae"/>`).join("")}
    <path d="M40 100 C40 56 76 40 112 40 C152 40 180 68 180 100 C180 132 152 160 112 160 C76 160 40 144 40 100 Z" fill="#a7b8c3"/>
    <path d="M52 126 C70 150 120 162 160 140 C140 160 90 164 52 126 Z" fill="#dfe7ec"/>
    <path d="M44 100 C44 120 56 140 70 148 C76 130 76 70 70 52 C56 60 44 80 44 100 Z" fill="#90a4ae" opacity=".6"/>
    ${[[96,70],[120,62],[108,134],[84,118],[138,140]].map(([i,t])=>`<circle cx="${i}" cy="${t}" r="5" fill="#cfd8dc"/>`).join("")}
    <path d="M130 108 Q120 122 132 132 Q140 120 130 108 Z" fill="#78909c"/>
    ${r(152,88,8)}
    <ellipse cx="174" cy="106" rx="6" ry="7" fill="#37474f"/>
    ${c(158,110)}`,"sea-cucumber":()=>{const e=[[44,100],[64,92],[86,90],[108,90],[130,90],[152,96]].map(([l,o])=>`<circle cx="${l}" cy="${o}" r="9" fill="#e57373"/>`).join(""),i=[[52,120],[74,112],[96,122],[118,112],[72,136],[104,140],[46,140],[126,132]].map(([l,o])=>`<circle cx="${l}" cy="${o}" r="6" fill="#ffab91"/>`).join("");return`
    <path d="M20 168 Q60 158 100 166 T180 164" stroke="#d7c4a4" stroke-width="8" fill="none" stroke-linecap="round"/>
    ${[-50,-25,0,25,50].map(l=>{const o=l*Math.PI/180,a=172+16*Math.cos(o),n=124+16*Math.sin(o);return`<path d="M168 124 L${h(a)} ${h(n)}" stroke="#ffd54f" stroke-width="6" stroke-linecap="round"/><circle cx="${h(a)}" cy="${h(n)}" r="5" fill="#ffca28"/>`}).join("")}
    ${e}
    <path d="M24 128 C20 100 56 90 100 92 C140 90 172 96 172 124 C172 152 140 156 100 154 C60 156 28 156 24 128 Z" fill="#ef6f6c"/>
    ${i}
    <path d="M30 150 C60 158 140 158 166 146" stroke="#c94f4f" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${[40,62,84,106,128].map(l=>`<circle cx="${l}" cy="158" r="4" fill="#c94f4f"/>`).join("")}
    ${r(138,116,7)}${r(158,114,6)}${g(150,132,7)}${c(132,134)}`},"blue-tang":e=>`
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
    ${r(148,96,7)}${g(156,116,7)}${c(140,118)}`,angelfish:e=>`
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
    ${r(142,90,6)}${g(150,108,6)}${c(132,110)}`,tuna:()=>`
    <path d="M50 104 L22 54 Q42 104 22 154 Z" fill="#1f3c88"/>
    <path d="M92 80 L104 46 L120 78 Z" fill="#1f3c88"/>
    <path d="M86 126 L100 146 L108 126 Z" fill="#9fb3c8"/>
    <path d="M40 104 C70 76 120 70 158 86 C174 94 184 102 182 108 C172 122 140 130 100 130 C70 130 50 120 40 104 Z" fill="#c9d6e3"/>
    <path d="M40 104 C70 76 120 70 158 86 C174 94 184 102 182 106 C150 96 100 94 40 104 Z" fill="#2a56b8"/>
    <path d="M52 108 C90 102 140 104 176 110" stroke="#eaf1f8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
    ${[56,66,76].map(e=>`<path d="M${e} ${e===56?92:88-(e-66)*.4} l4 -9 l4 9 Z" fill="#ffd600"/>`).join("")}
    ${[56,66,76].map(e=>`<path d="M${e} ${e===56?116:120} l4 8 l4 -8 Z" fill="#ffd600"/>`).join("")}
    <path d="M134 106 Q112 118 96 132 Q120 124 138 114 Z" fill="#2a56b8"/>
    ${r(158,98,7)}
    <path d="M168 114 Q174 117 180 112" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${c(158,114)}`,salmon:()=>`
    ${ie(170)}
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
      ${r(156,102,6)}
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
    ${r(158,98,7)}
    <path d="M168 116 Q176 120 182 112" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${c(150,114)}`,nautilus:e=>{const l=Array.from({length:9},(a,n)=>{const f=(110+n*26)*Math.PI/180,d=f+.25,m=86+34*Math.cos(f),u=96+34*Math.sin(f),k=86+80*Math.cos(d),C=96+80*Math.sin(d),w=86+56*Math.cos(f+.22),b=96+56*Math.sin(f+.22);return`<path d="M${h(m)} ${h(u)} Q${h(w)} ${h(b)} ${h(k)} ${h(C)}" stroke="#c0622f" stroke-width="9" fill="none" stroke-linecap="round"/>`}).join("");return`
    <defs><clipPath id="c${e}"><circle cx="86" cy="96" r="66"/></clipPath></defs>
    ${["M140 128 C150 150 148 166 140 178","M148 128 C162 148 164 164 160 180","M154 124 C172 140 178 154 180 170","M158 118 C176 126 186 134 190 148"].map(a=>`<path d="${a}" stroke="#e8a77c" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("")}
    <circle cx="86" cy="96" r="66" fill="#fff4e3"/>
    <g clip-path="url(#c${e})">${l}</g>
    <polyline points="${Le(92,100,6,40,60,1.6)}" stroke="#c0622f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="92" cy="100" r="6" fill="#c0622f"/>
    <circle cx="86" cy="96" r="66" fill="none" stroke="#e0b48a" stroke-width="4"/>
    <path d="M128 70 C156 74 172 96 166 124 C160 136 140 140 128 132 C138 112 138 88 128 70 Z" fill="#d9894f"/>
    <path d="M132 76 C152 82 162 98 160 112" stroke="#f0b483" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="150" cy="110" r="10" fill="#fff"/>
    ${r(152,110,6)}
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
    ${r(146,88,6)}${c(142,108)}`,sawfish:()=>{const e=(t,l)=>l?`<path d="M${t-3} 97 L${t} 87 L${t+3} 97 Z" fill="#fff8e1"/>`:`<path d="M${t-3} 109 L${t} 119 L${t+3} 109 Z" fill="#fff8e1"/>`;return`
    ${[132,144,156,168,180].map(t=>e(t,!0)+e(t,!1)).join("")}
    <path d="M120 96 L184 96 Q192 96 192 103 Q192 110 184 110 L120 110 Z" fill="#b39a7a"/>
    <path d="M36 104 L10 70 L18 104 L8 130 Z" fill="#8f7a5e"/>
    <path d="M70 86 L82 56 L98 86 Z M44 98 L50 80 L60 96 Z" fill="#8f7a5e"/>
    <path d="M100 116 C96 140 80 156 64 162 C70 146 76 130 80 116 Z" fill="#8f7a5e"/>
    <path d="M30 104 C50 84 100 80 128 92 C134 96 134 110 128 114 C100 126 50 124 30 104 Z" fill="#a8916f"/>
    <path d="M50 112 C80 122 110 122 130 112 C110 126 76 128 50 112 Z" fill="#efe2cc"/>
    ${r(112,96,6)}
    <path d="M116 110 Q122 113 128 110" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${c(108,110)}`},coral:()=>{const e=["M100 150 C84 130 70 110 60 84","M60 84 L40 62","M60 84 L64 46","M100 140 L100 70","M100 72 L84 36","M100 72 L118 32","M100 150 C118 130 132 110 142 84","M142 84 L164 62","M142 84 L136 46","M72 112 L44 108 L28 88","M130 112 L158 110 L174 92"],i=[[40,62],[64,46],[84,36],[118,32],[164,62],[136,46],[28,88],[174,92]];return`
    ${e.map(t=>`<path d="${t}" stroke="#ff7b8a" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}
    ${i.map(([t,l])=>`<circle cx="${t}" cy="${l}" r="9" fill="#ffb3bd"/>`).join("")}
    ${[[70,100],[96,96],[130,98],[52,74],[150,72]].map(([t,l])=>`<circle cx="${t}" cy="${l}" r="3" fill="#ffd0d6"/>`).join("")}
    <path d="M30 186 C30 168 60 162 100 164 C140 162 170 168 170 186 Z" fill="#a1887f"/>
    <path d="M78 172 C76 150 80 128 100 124 C120 128 124 150 122 172 Z" fill="#ff7b8a"/>
    ${r(92,146,6)}${r(108,146,6)}${g(100,158,6)}${c(84,158)}${c(116,158)}`}},Q='<path d="M24 170 L176 162" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>',P=`<path d="M22 180 L178 180" stroke="#7cb342" stroke-width="8" stroke-linecap="round"/>
    <path d="M40 180 l-4 -10 M46 180 l2 -11 M150 180 l-3 -10 M157 180 l3 -11" stroke="#7cb342" stroke-width="4" stroke-linecap="round"/>`,G=e=>`<path d="M20 ${e} Q40 ${e-10} 60 ${e} T100 ${e} T140 ${e} T180 ${e}" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>`,v=(e,i,t=6,l="#fff")=>`<circle cx="${e}" cy="${i}" r="${t+3}" fill="${l}"/>${r(e,i,t)}`,Se={"blue-tit":()=>`
    ${Q}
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
    ${v(132,76,6)}
    <path d="M160 76 L174 82 L160 88 Z" fill="#37474f"/>
    ${c(126,94)}`,blackbird:()=>`
    ${Q}
    <path d="M90 150 v14 M108 150 v14" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>
    <path d="M56 116 L14 150 L24 156 L66 132 Z" fill="#212121"/>
    <ellipse cx="96" cy="118" rx="50" ry="36" fill="#263238"/>
    <path d="M52 110 C70 96 102 100 112 116 C96 134 70 136 52 110 Z" fill="#37474f"/>
    <circle cx="128" cy="82" r="30" fill="#263238"/>
    <circle cx="136" cy="76" r="10" fill="#ffb300"/>
    ${r(136,76,6)}
    <path d="M154 78 L182 88 L154 96 Z" fill="#ff9800"/>
    <path d="M154 88 L182 88" stroke="#e65100" stroke-width="2"/>
    ${c(134,98)}`,sparrow:()=>`
    ${Q}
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
    ${r(138,72,6)}
    <path d="M156 72 L172 80 L156 88 Z" fill="#5d4037"/>
    ${c(144,90)}`,starling:()=>`
    ${P}
    <path d="M88 150 L84 178 M108 150 L112 178 M78 178 h12 M106 178 h12" stroke="#f48fb1" stroke-width="4" stroke-linecap="round"/>
    <path d="M54 118 L22 128 L28 108 Z" fill="#212121"/>
    <ellipse cx="98" cy="118" rx="52" ry="38" fill="#263238"/>
    <path d="M56 104 C70 90 104 92 114 110 C100 128 72 132 56 104 Z" fill="#00897b" opacity=".85"/>
    <path d="M80 136 C96 144 124 140 140 124 C134 146 100 156 80 136 Z" fill="#7e57c2" opacity=".85"/>
    <circle cx="128" cy="76" r="30" fill="#263238"/>
    <path d="M108 60 C118 50 140 50 150 62 C136 66 120 66 108 60 Z" fill="#7e57c2" opacity=".85"/>
    <path d="M104 92 C114 104 132 106 146 96 C134 110 112 112 104 92 Z" fill="#00897b" opacity=".85"/>
    ${[[64,120],[80,128],[96,132],[112,126],[126,116],[72,108],[104,140],[122,138],[88,112],[136,130],[118,98],[110,82]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="2.8" fill="#fff"/>`).join("")}
    ${v(134,72,6,"#90a4ae")}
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
    ${v(140,56,6)}
    <path d="M156 56 L178 64 L156 72 Z" fill="#37474f"/></g>`,crow:()=>`
    ${P}
    <path d="M88 156 L84 178 M112 156 L116 178 M74 178 h20 M106 178 h20" stroke="#424242" stroke-width="5" stroke-linecap="round"/>
    <path d="M50 110 L16 140 L40 146 L62 128 Z" fill="#111"/>
    <ellipse cx="96" cy="118" rx="54" ry="44" fill="#212121"/>
    <path d="M50 104 C66 88 106 92 118 116 C100 138 66 138 50 104 Z" fill="#37474f"/>
    <circle cx="124" cy="68" r="34" fill="#212121"/>
    ${v(128,60,7)}
    <path d="M148 56 C168 56 186 66 190 74 C178 84 160 86 148 84 Z" fill="#424242"/>
    <path d="M150 72 L188 74" stroke="#111" stroke-width="2.5"/>
    ${c(132,82)}`,pigeon:()=>`
    ${P}
    <path d="M90 156 L88 178 M112 156 L114 178 M80 178 h16 M106 178 h16" stroke="#f06292" stroke-width="5" stroke-linecap="round"/>
    <path d="M52 118 L16 128 L20 112 Z" fill="#546e7a"/>
    <ellipse cx="98" cy="124" rx="56" ry="40" fill="#90a4ae"/>
    <path d="M48 116 C60 96 98 96 110 118 C96 138 64 140 48 116 Z" fill="#b0bec5"/>
    <path d="M60 116 L92 112 M64 126 L94 124" stroke="#455a64" stroke-width="5" stroke-linecap="round"/>
    <path d="M110 96 C120 82 140 80 150 92 C152 110 140 124 122 124 C112 118 108 106 110 96 Z" fill="#7e57c2"/>
    <path d="M114 94 C124 84 140 84 148 94 C140 106 124 108 114 94 Z" fill="#26a69a"/>
    <circle cx="134" cy="66" r="24" fill="#78909c"/>
    ${v(140,62,5,"#ff9800")}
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
    ${r(134,62,6)}
    <path d="M152 70 L188 72 C188 80 182 84 176 84 L152 84 Z" fill="#fdd835"/>
    <circle cx="178" cy="80" r="4" fill="#e53935"/>
    ${c(132,84)}`,goose:()=>`
    ${P}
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
    ${r(128,40,5)}${c(126,56)}`,kingfisher:()=>`
    ${G(182)}
    ${Q.replace("170","150").replace("162","146")}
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
    ${r(126,66,6)}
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
    ${r(112,54,6)}
    <path d="M128 50 L142 56 L128 62 Z" fill="#455a64"/>
    ${c(112,70)}
    <path d="M144 70 l8 -4 M146 46 l8 2 M144 58 l10 0" stroke="#d7ccc8" stroke-width="3" stroke-linecap="round"/>`,heron:()=>`
    ${G(184)}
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
    ${r(128,36,4)}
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
    ${r(104,88,5)}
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
    ${r(127,27,5)}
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
    ${r(128,37,5)}
    <path d="M136 40 L156 44 L136 50 Z" fill="#37474f"/>`,kiwi:()=>`
    ${P}
    <path d="M86 158 L82 178 M110 158 L114 178 M72 178 h16 M106 178 h18" stroke="#bcaaa4" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="94" cy="118" rx="64" ry="50" fill="#8d6e63"/>
    ${Array.from({length:14},(e,i)=>{const t=(-170+i*14)*(Math.PI/180),l=94+62*Math.cos(t),o=118+48*Math.sin(t);return`<path d="M${l.toFixed(1)} ${o.toFixed(1)} l${(6*Math.cos(t+.5)).toFixed(1)} ${(6*Math.sin(t+.5)).toFixed(1)}" stroke="#6d4c41" stroke-width="4" stroke-linecap="round"/>`}).join("")}
    <path d="M52 112 l8 6 M66 132 l8 6 M74 100 l8 6 M92 136 l8 4 M96 108 l8 6 M62 150 l8 4" stroke="#6d4c41" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="140" cy="98" r="26" fill="#8d6e63"/>
    ${r(146,92,5)}
    <path d="M162 104 C174 116 182 136 186 162" stroke="#f5deb3" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${c(144,110)}`,pelican:()=>`
    ${G(184)}
    <path d="M36 118 L16 112 L24 128 Z" fill="#eceff1" stroke="#cfd8dc" stroke-width="2"/>
    <ellipse cx="86" cy="140" rx="56" ry="34" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M40 130 C56 116 92 118 106 132 C90 146 58 148 40 130 Z" fill="#cfd8dc"/>
    <path d="M44 134 C58 142 82 144 96 138" stroke="#455a64" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M110 132 C118 108 112 86 108 66" stroke="#fff" stroke-width="22" fill="none" stroke-linecap="round"/>
    <circle cx="110" cy="52" r="22" fill="#fff"/>
    <path d="M102 34 C108 26 118 26 122 32" stroke="#ffe082" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${r(116,48,5)}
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
    ${r(154,50,4)}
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
    ${r(102,44,6)}
    <path d="M120 42 C132 40 142 46 140 60 C136 56 130 54 122 56 Z" fill="#fff8e1"/>
    <path d="M136 54 C140 56 141 60 140 62 C136 60 134 58 134 56 Z" fill="#424242"/>
    ${c(108,60)}`},j=(e=168)=>`<path d="M26 ${e+4} L174 ${e-4}" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>`,J=e=>`<g transform="translate(200 0) scale(-1 1)">${e}</g>`,N=(e,i,t,l,o,a)=>Array.from({length:e},(n,f)=>`<g transform="rotate(${l+(o-l)*f/(e-1)} ${i} ${t})">${a(f)}</g>`).join(""),Ae={falcon:()=>`
    ${j(166)}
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
    ${r(86,62,7)}${r(114,62,7)}
    <path d="M92 74 Q100 70 108 74 Q106 86 99 92 Q100 82 92 74 Z" fill="#546e7a"/>
    <path d="M92 74 Q100 68 108 74 Q100 78 92 74 Z" fill="#fdd835"/>`,hawk:()=>{const e=`
      <path d="M90 96 C70 80 40 74 12 84 L22 92 L14 100 L26 104 L20 112 L34 114 L30 122 C56 120 76 118 90 124 Z" fill="#6d4c41"/>
      <path d="M90 100 C72 90 52 88 36 92 C52 100 72 108 90 114 Z" fill="#a1887f"/>
      <path d="M40 100 l6 4 M52 100 l6 5 M64 102 l6 5 M76 104 l6 5" stroke="#6d4c41" stroke-width="3" stroke-linecap="round"/>`;return`
    <path d="M88 138 L72 180 Q100 192 128 180 L112 138 Z" fill="#a1887f"/>
    <path d="M78 164 Q100 172 122 164 M74 176 Q100 186 126 176" stroke="#5d4037" stroke-width="4" fill="none"/>
    ${e}${J(e)}
    <ellipse cx="100" cy="114" rx="22" ry="32" fill="#f3e5c8"/>
    <path d="M90 104 h8 M102 104 h8 M86 116 h8 M98 116 h8 M108 116 h6 M90 128 h8 M102 128 h8 M95 140 h10" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/>
    <path d="M92 146 v8 M108 146 v8" stroke="#fdd835" stroke-width="5" stroke-linecap="round"/>
    <circle cx="100" cy="72" r="22" fill="#795548"/>
    <path d="M84 64 Q98 58 112 62" stroke="#f3e5c8" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${r(104,70,6)}
    <path d="M116 68 C130 66 138 76 132 88 C128 82 122 80 116 82 Z" fill="#ffca28"/>
    <path d="M128 80 C132 82 134 86 132 88 C128 86 126 84 126 82 Z" fill="#37474f"/>`},turkey:()=>`
    ${N(9,100,124,-64,64,()=>'<ellipse cx="100" cy="68" rx="15" ry="48" fill="#d4a373"/>')}
    ${N(9,100,124,-64,64,()=>'<ellipse cx="100" cy="74" rx="14" ry="42" fill="#3e2723"/>')}
    ${N(9,100,124,-64,64,e=>`<ellipse cx="100" cy="80" rx="13" ry="36" fill="${e%2?"#8d6e63":"#a1887f"}"/>`)}
    <path d="M88 156 v24 m-8 4 l8 -4 l8 4 M112 156 v24 m-8 4 l8 -4 l8 4" stroke="#ef9a9a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="100" cy="134" rx="42" ry="32" fill="#5d4037"/>
    <path d="M70 126 q8 6 16 0 M92 134 q8 6 16 0 M114 126 q8 6 16 0 M80 146 q8 6 16 0 M104 146 q8 6 16 0" stroke="#8d6e63" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M90 116 C90 100 110 100 110 116 Z" fill="#b3e5fc"/>
    <circle cx="100" cy="88" r="20" fill="#b3e5fc"/>
    ${r(92,84,5)}${r(108,84,5)}
    <path d="M100 100 C92 102 90 112 96 118 C102 122 110 116 106 104 Z" fill="#e53935"/>
    <path d="M94 92 L106 92 L100 102 Z" fill="#ffb300"/>
    <path d="M100 88 C94 92 92 102 90 110 C88 116 96 116 96 110 C96 102 100 96 104 92 Z" fill="#e53935"/>`,wren:()=>`
    ${j(170)}
    <path d="M88 150 v18 M104 150 v18" stroke="#d7a99a" stroke-width="4" stroke-linecap="round"/>
    <path d="M62 96 L36 34 L62 34 L80 90 Z" fill="#8d6e63"/>
    <path d="M44 48 h14 M48 60 h14 M52 72 h14" stroke="#5d4037" stroke-width="3" stroke-linecap="round"/>
    <circle cx="100" cy="112" r="50" fill="#a1887f"/>
    <path d="M70 130 C80 160 130 160 140 126 C130 140 90 146 70 130 Z" fill="#ffe0b2"/>
    <path d="M58 104 C70 94 96 96 104 112 C92 130 66 126 58 104 Z" fill="#8d6e63"/>
    <path d="M70 104 l6 6 M80 102 l6 6 M90 104 l6 6" stroke="#5d4037" stroke-width="3" stroke-linecap="round"/>
    <path d="M104 80 Q124 70 146 80" stroke="#ffe0b2" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${r(124,90,7)}
    <path d="M146 92 L176 96 L146 102 Z" fill="#5d4037"/>
    ${c(126,110)}`,goldfinch:()=>`
    ${j(168)}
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
    ${r(132,72,6)}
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
    ${r(150,92,6)}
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
    ${r(122,78,5)}
    <path d="M134 76 L160 66 L138 82 Z" fill="#ffca28"/>
    <path d="M134 84 L158 92 L136 88 Z" fill="#ffca28"/>
    ${c(122,92)}`,budgie:()=>`
    ${j(160)}
    <path d="M94 150 L88 196 L104 196 L106 150 Z" fill="#1e88e5"/>
    <ellipse cx="100" cy="116" rx="38" ry="46" fill="#66bb6a"/>
    <path d="M66 90 C50 120 58 152 82 160 C84 130 80 108 66 90 Z M134 90 C150 120 142 152 118 160 C116 130 120 108 134 90 Z" fill="#c5e1a5"/>
    <path d="M62 106 q6 4 10 0 M60 120 q6 4 12 0 M62 134 q6 4 12 0 M68 148 q6 4 10 0 M128 106 q6 4 10 0 M128 120 q6 4 12 0 M126 134 q6 4 12 0 M122 148 q6 4 10 0" stroke="#212121" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M90 156 v8 M110 156 v8" stroke="#90a4ae" stroke-width="6" stroke-linecap="round"/>
    <circle cx="100" cy="64" r="34" fill="#ffeb3b"/>
    <path d="M70 52 q6 -5 12 0 M70 44 q6 -5 12 0 M118 52 q6 -5 12 0 M118 44 q6 -5 12 0 M84 36 q6 -5 12 0 M104 36 q6 -5 12 0" stroke="#212121" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${r(86,62,6)}${r(114,62,6)}
    <path d="M93 70 Q100 66 107 70 Q100 74 93 70 Z" fill="#42a5f5"/>
    <path d="M94 72 Q100 70 106 72 Q104 82 100 86 Q96 82 94 72 Z" fill="#ffb74d"/>
    <circle cx="86" cy="90" r="3.5" fill="#212121"/><circle cx="100" cy="94" r="3.5" fill="#212121"/><circle cx="114" cy="90" r="3.5" fill="#212121"/>
    <circle cx="74" cy="86" r="5" fill="#7e57c2"/><circle cx="126" cy="86" r="5" fill="#7e57c2"/>`,cockatoo:()=>`
    ${j(168)}
    <path d="M86 150 L76 196 L100 196 L106 150 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    ${N(5,96,70,-70,10,e=>`<path d="M96 70 C86 50 88 28 96 ${8+e*3} C104 28 106 50 96 70 Z" fill="#fdd835"/>`)}
    <path d="M100 44 C136 44 140 84 134 112 C130 140 120 162 98 162 C72 162 62 134 64 104 C66 70 72 44 100 44 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M70 100 C62 126 74 156 96 154 C96 128 88 108 70 100 Z" fill="#eceff1" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M78 116 q6 4 10 0 M80 130 q6 4 10 0" stroke="#cfd8dc" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="104" cy="86" rx="9" ry="6" fill="#fff59d"/>
    <circle cx="112" cy="70" r="10" fill="#e3f2fd"/>
    ${r(113,70,6)}
    <path d="M124 66 C146 62 156 84 142 102 C138 90 130 84 122 86 Z" fill="#37474f"/>
    <path d="M124 86 C132 84 138 92 140 102 C130 100 124 94 124 86 Z" fill="#546e7a"/>
    <path d="M88 160 v8 M110 160 v8" stroke="#757575" stroke-width="6" stroke-linecap="round"/>`,albatross:()=>{const e=`<path d="M88 92 C64 80 36 76 10 86 C14 94 24 96 34 96 C54 96 72 100 88 108 Z" fill="#37474f"/>
      <path d="M86 98 C68 92 48 90 30 92 C50 96 70 102 86 106 Z" fill="#eceff1"/>`;return`
    <path d="M14 162 Q34 148 54 162 T94 162 T134 162 T174 162 T194 162" stroke="#4fc3f7" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M6 182 Q26 168 46 182 T86 182 T126 182 T166 182 T206 182" stroke="#29b6f6" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M36 158 q6 -8 12 -2 M116 158 q6 -8 12 -2" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${e}${J(e)}
    <path d="M86 118 L78 134 L100 130 L122 134 L114 118 Z" fill="#cfd8dc"/>
    <ellipse cx="100" cy="102" rx="22" ry="26" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <circle cx="104" cy="70" r="20" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M100 82 C102 76 102 72 104 68" stroke="#fff" stroke-width="6"/>
    <path d="M94 62 Q102 58 110 62" stroke="#90a4ae" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${r(104,68,5)}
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
    ${r(148,62,5)}
    <path d="M160 62 L176 68 L160 74 Z" fill="#fff59d"/>`,jay:()=>`
    ${j(168)}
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
    ${r(137,72,5)}
    <path d="M156 70 L180 78 L156 86 Z" fill="#424242"/>`,bullfinch:()=>`
    ${j(170)}
    <path d="M88 154 v12 M112 154 v12" stroke="#6d4c41" stroke-width="4" stroke-linecap="round"/>
    <path d="M86 150 L80 186 L120 186 L114 150 Z" fill="#212121"/>
    <circle cx="100" cy="106" r="58" fill="#90a4ae"/>
    <path d="M44 104 C40 136 60 158 82 162 C74 136 64 116 44 104 Z M156 104 C160 136 140 158 118 162 C126 136 136 116 156 104 Z" fill="#212121"/>
    <path d="M48 120 C56 128 64 132 70 132 M152 120 C144 128 136 132 130 132" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="122" rx="40" ry="42" fill="#f0607a"/>
    <path d="M48 84 C50 50 150 50 152 84 C148 92 132 86 128 94 C120 80 80 80 72 94 C68 86 52 92 48 84 Z" fill="#212121"/>
    <path d="M72 94 C80 80 120 80 128 94 C124 102 112 106 100 106 C88 106 76 102 72 94 Z" fill="#f0607a"/>
    ${r(84,88,7)}${r(116,88,7)}
    <path d="M88 96 Q100 90 112 96 Q108 110 100 112 Q92 110 88 96 Z" fill="#212121"/>
    ${c(76,108)}${c(124,108)}`,canary:()=>`
    ${j(170)}
    <path d="M78 150 v18 M96 150 v18" stroke="#f8bbd0" stroke-width="4" stroke-linecap="round"/>
    <path d="M46 116 L14 106 L18 132 Z" fill="#fbc02d"/>
    <ellipse cx="86" cy="122" rx="46" ry="36" fill="#ffeb3b"/>
    <path d="M54 116 C66 100 96 102 104 122 C92 138 64 136 54 116 Z" fill="#fdd835"/>
    <path d="M64 118 q6 5 12 0 M78 122 q6 5 12 0" stroke="#f9a825" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="112" cy="82" r="30" fill="#ffeb3b"/>
    ${r(118,76,6)}
    <path d="M136 76 L156 70 L140 84 Z" fill="#ffab91"/>
    <path d="M138 86 L156 94 L136 92 Z" fill="#ffab91"/>
    ${c(116,96)}
    <g fill="#5c6bc0" stroke="#5c6bc0" stroke-width="3" stroke-linecap="round">
      <ellipse cx="158" cy="54" rx="6" ry="4.5" stroke="none" transform="rotate(-20 158 54)"/><path d="M163 53 V30" fill="none"/>
      <ellipse cx="176" cy="40" rx="6" ry="4.5" stroke="none" transform="rotate(-20 176 40)"/><path d="M181 39 V16 L163 21 V30" fill="none"/>
      <ellipse cx="134" cy="36" rx="5" ry="4" stroke="none" transform="rotate(-20 134 36)"/><path d="M138 35 V18 q6 4 8 10" fill="none"/>
    </g>`,kookaburra:()=>`
    ${j(172)}
    <path d="M90 156 v12 M108 156 v12" stroke="#8d6e63" stroke-width="5" stroke-linecap="round"/>
    <path d="M78 150 L58 194 L84 196 L96 154 Z" fill="#d84315"/>
    <path d="M70 168 l14 4 M64 182 l16 4" stroke="#3e2723" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="96" cy="128" rx="38" ry="38" fill="#fff8e1"/>
    <path d="M60 112 C52 140 64 164 94 164 C88 140 80 120 60 112 Z" fill="#6d4c41"/>
    <circle cx="70" cy="136" r="4" fill="#4fc3f7"/><circle cx="78" cy="146" r="4" fill="#4fc3f7"/><circle cx="68" cy="150" r="4" fill="#4fc3f7"/>
    <circle cx="92" cy="74" r="44" fill="#fff8e1"/>
    <path d="M50 64 C56 36 100 26 126 40 C112 44 104 50 100 58 Z" fill="#8d6e63"/>
    <path d="M52 76 C70 70 88 70 104 76 L104 84 C88 80 70 80 52 86 Z" fill="#5d4037"/>
    <circle cx="84" cy="78" r="9" fill="#fff8e1"/>${r(84,78,6)}
    <path d="M104 70 C130 62 160 64 182 72 C160 74 134 78 108 84 Z" fill="#37474f"/>
    <path d="M108 92 C132 92 156 94 176 100 C154 108 128 110 106 104 Z" fill="#ffe0b2"/>
    <path d="M108 84 L172 80 L108 94 Z" fill="#c62828"/>
    ${c(82,96)}`,crane:()=>{const e=`<path d="M90 104 C74 82 52 60 24 40 L30 52 L18 54 L30 62 L18 68 L34 74 L26 82 C48 94 70 110 92 118 Z" fill="#90a4ae"/>
      <path d="M24 40 L30 52 L18 54 L30 62 L18 68 L34 74 L26 82 C34 80 42 72 44 60 C38 52 30 46 24 40 Z" fill="#37474f"/>`;return`
    <path d="M40 188 H160" stroke="#8d6e63" stroke-width="6" stroke-linecap="round"/>
    <path d="M94 126 L88 154 L94 184 M108 126 L114 154 L108 184" stroke="#37474f" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M94 184 l-10 2 M94 184 l6 2 M108 184 l-6 2 M108 184 l10 2" stroke="#37474f" stroke-width="4" stroke-linecap="round"/>
    ${e}${J(e)}
    <path d="M78 116 C64 124 60 140 70 146 C76 136 84 130 92 126 Z" fill="#455a64"/>
    <ellipse cx="100" cy="114" rx="26" ry="20" fill="#b0bec5"/>
    <path d="M100 100 C100 80 104 66 108 50" stroke="#263238" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path d="M110 54 C112 66 110 80 108 92" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="108" cy="42" r="13" fill="#263238"/>
    <path d="M100 32 C104 26 114 26 116 32 Z" fill="#e53935"/>
    <path d="M112 44 C116 40 120 44 120 50" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="108" cy="39" r="5" fill="#fff"/>${r(109,39,3.5)}
    <path d="M118 38 L146 44 L118 48 Z" fill="#8d6e63"/>`},chaffinch:()=>`
    ${j(168)}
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
    ${r(134,74,6)}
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
    ${r(138,66,6)}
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
    <circle cx="148" cy="68" r="8" fill="#fff"/>${r(149,68,5)}
    <path d="M164 62 C176 58 192 66 194 80 C186 76 176 78 164 84 Z" fill="#111"/>
    <path d="M164 84 C176 80 186 80 192 82 C184 88 174 92 162 90 Z" fill="#37474f"/>`},Ze={sun:e=>`
    <defs>${y(e,"#fff59a","#ffb300")}</defs>
    <g class="spin" style="transform-origin:100px 100px">
      ${Array.from({length:12},(i,t)=>{const l=t%2?"#ff9800":"#ffc107";return`<path d="M100 8 L114 40 L86 40 Z" fill="${l}" stroke="${l}" stroke-width="6" stroke-linejoin="round" transform="rotate(${t*30} 100 100)"/>`}).join("")}
    </g>
    <circle cx="100" cy="100" r="56" fill="url(#g${e})"/>
    <circle cx="100" cy="100" r="56" fill="none" stroke="#ff9800" stroke-width="4" opacity=".6"/>
    ${_}`,mercury:e=>`
    <defs>${y(e,"#d6ccc2","#8d7f74")}</defs>
    <circle cx="100" cy="100" r="58" fill="url(#g${e})"/>
    <circle cx="80" cy="118" r="12" fill="#7a6d63" opacity=".55"/>
    <circle cx="124" cy="84" r="9" fill="#7a6d63" opacity=".5"/>
    <circle cx="118" cy="128" r="6" fill="#7a6d63" opacity=".5"/>
    <circle cx="90" cy="80" r="5" fill="#7a6d63" opacity=".45"/>
    <circle cx="140" cy="110" r="5" fill="#7a6d63" opacity=".45"/>
    ${_}`,venus:e=>`
    <defs>${y(e,"#fff3c4","#e0a84f")}
      <clipPath id="c${e}"><circle cx="100" cy="100" r="66"/></clipPath></defs>
    <circle cx="100" cy="100" r="66" fill="url(#g${e})"/>
    <g clip-path="url(#c${e})" fill="none" stroke="#fff6dc" stroke-width="9" stroke-linecap="round" opacity=".7">
      <path d="M30 78 Q70 60 100 80 T170 74"/>
      <path d="M30 112 Q66 96 104 114 T172 108"/>
      <path d="M44 144 Q80 130 112 146 T168 140"/>
    </g>
    ${_}`,earth:e=>`
    <defs>${y(e,"#7fd3ff","#1e6fd9")}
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
    ${_}`,moon:e=>`
    <defs>${y(e,"#f4f4f8","#a9acbd")}</defs>
    <circle cx="100" cy="100" r="62" fill="url(#g${e})"/>
    <circle cx="78" cy="88" r="14" fill="#9a9db0" opacity=".55"/>
    <circle cx="122" cy="118" r="18" fill="#9a9db0" opacity=".5"/>
    <circle cx="126" cy="74" r="8" fill="#9a9db0" opacity=".5"/>
    <circle cx="84" cy="132" r="7" fill="#9a9db0" opacity=".5"/>
    <circle cx="100" cy="104" r="4" fill="#9a9db0" opacity=".5"/>
    ${_}`,mars:e=>`
    <defs>${y(e,"#ff9b6b","#c1440e")}
      <clipPath id="c${e}"><circle cx="100" cy="100" r="62"/></clipPath></defs>
    <circle cx="100" cy="100" r="62" fill="url(#g${e})"/>
    <g clip-path="url(#c${e})">
      <ellipse cx="100" cy="40" rx="30" ry="10" fill="#fff"/>
      <path d="M58 98 C76 88 96 104 116 96 C130 90 146 98 150 108 C136 116 120 108 104 116 C86 124 68 112 58 98 Z" fill="#a8380c" opacity=".7"/>
      <circle cx="80" cy="134" r="9" fill="#a8380c" opacity=".55"/>
      <circle cx="132" cy="70" r="6" fill="#a8380c" opacity=".5"/>
    </g>
    ${_}`,jupiter:e=>`
    <defs>${y(e,"#ffe6c7","#c98a4b")}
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
    ${_}`,saturn:e=>`
    <defs>${y(e,"#fff3c0","#d4a44a")}</defs>
    <g transform="rotate(-18 100 100)">
      <path d="M18 100 A82 24 0 0 1 182 100" fill="none" stroke="#c9a15b" stroke-width="12"/>
      <path d="M30 100 A70 18 0 0 1 170 100" fill="none" stroke="#efd99a" stroke-width="6"/>
      <circle cx="100" cy="100" r="52" fill="url(#g${e})"/>
      <path d="M52 86 Q100 78 148 86" stroke="#e5be6f" stroke-width="8" fill="none" opacity=".7"/>
      <path d="M50 108 Q100 116 150 108" stroke="#e5be6f" stroke-width="8" fill="none" opacity=".7"/>
      <path d="M18 100 A82 24 0 0 0 182 100" fill="none" stroke="#c9a15b" stroke-width="12"/>
      <path d="M30 100 A70 18 0 0 0 170 100" fill="none" stroke="#efd99a" stroke-width="6"/>
    </g>
    ${_}`,uranus:e=>`
    <defs>${y(e,"#d9fffb","#4fc3c7")}</defs>
    <g transform="rotate(-8 100 100)">
      <path d="M100 16 A14 84 0 0 0 100 184" fill="none" stroke="#a7e6e2" stroke-width="6"/>
      <circle cx="100" cy="100" r="58" fill="url(#g${e})"/>
      <path d="M100 16 A14 84 0 0 1 100 184" fill="none" stroke="#a7e6e2" stroke-width="6"/>
    </g>
    ${_}`,neptune:e=>`
    <defs>${y(e,"#8fb4ff","#2442b8")}
      <clipPath id="c${e}"><circle cx="100" cy="100" r="60"/></clipPath></defs>
    <circle cx="100" cy="100" r="60" fill="url(#g${e})"/>
    <g clip-path="url(#c${e})">
      <path d="M50 80 Q100 70 150 80" stroke="#c7d7ff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".7"/>
      <path d="M60 124 Q100 116 140 126" stroke="#c7d7ff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".6"/>
      <ellipse cx="82" cy="104" rx="14" ry="8" fill="#1a2f86"/>
      <path d="M96 98 Q110 94 120 100" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
    </g>
    ${_}`,whale:()=>`
    <path d="M118 66 Q114 44 102 36 M118 66 Q122 42 136 34" stroke="#7cc4ff" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="98" cy="30" r="5" fill="#7cc4ff"/><circle cx="140" cy="28" r="5" fill="#7cc4ff"/>
    <path d="M56 118 C44 108 30 100 20 80 C34 84 42 88 46 94 C42 82 46 72 54 64 C60 84 62 100 64 114 Z" fill="#3b7dd0"/>
    <path d="M48 118 C48 84 80 70 116 70 C152 70 178 92 178 120 C178 146 150 158 112 158 C78 158 52 146 48 118 Z" fill="#4a90e2"/>
    <path d="M70 136 C96 152 146 152 174 132 C164 150 140 158 112 158 C88 158 74 150 70 136 Z" fill="#cfe3fb"/>
    <path d="M100 138 Q92 154 78 158 Q96 160 112 146 Z" fill="#3b7dd0"/>
    ${r(142,108)}${g(158,124,10)}${c(150,128)}`,octopus:()=>`
    ${Array.from({length:6},(e,i)=>{const t=58+i*16.8,l=i<3?-1:1;return`<path d="M${t} 108 q${l*-8} 30 ${l*6} 46 q${l*8} 10 ${l*-2} 16" stroke="#ec5f8c" stroke-width="14" fill="none" stroke-linecap="round"/>`}).join("")}
    <path d="M50 112 C46 50 154 50 150 112 C140 124 60 124 50 112 Z" fill="#f06292"/>
    <circle cx="78" cy="64" r="7" fill="#f8a5c2"/><circle cx="124" cy="58" r="5" fill="#f8a5c2"/><circle cx="132" cy="80" r="4" fill="#f8a5c2"/>
    ${r(84,90,8)}${r(116,90,8)}${g(100,104,8)}${c(70,104)}${c(130,104)}`,shark:()=>`
    <path d="M44 110 L14 72 L24 110 L12 146 Z" fill="#6c879c"/>
    <path d="M94 84 L112 44 L132 82 Z" fill="#6c879c"/>
    <path d="M32 110 C62 80 132 72 178 104 C182 108 182 112 178 114 C132 136 62 138 32 110 Z" fill="#7f9bb0"/>
    <path d="M72 120 C112 132 152 128 178 114 C134 138 96 138 72 120 Z" fill="#eef4f7"/>
    <path d="M110 124 L96 152 L130 126 Z" fill="#6c879c"/>
    <path d="M126 100 v14 M134 98 v16 M142 98 v14" stroke="#5d7689" stroke-width="3" stroke-linecap="round"/>
    ${r(156,100,6)}
    <path d="M150 116 Q162 122 174 114" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>`,turtle:()=>`
    <path d="M40 120 L24 116 L40 110 Z" fill="#8bc34a"/>
    <ellipse cx="66" cy="136" rx="16" ry="11" fill="#9ccc65"/><ellipse cx="134" cy="136" rx="16" ry="11" fill="#9ccc65"/>
    <path d="M150 112 C156 100 160 96 166 94" stroke="#9ccc65" stroke-width="18" stroke-linecap="round"/>
    <circle cx="170" cy="92" r="20" fill="#9ccc65"/>
    <path d="M44 122 C44 66 156 66 156 122 Z" fill="#5f9e45"/>
    <path d="M80 94 L100 82 L120 94 L118 114 L82 114 Z" fill="#8bc34a"/>
    <path d="M58 112 C58 98 66 90 74 86 L78 112 Z M142 112 C142 98 134 90 126 86 L122 112 Z" fill="#8bc34a"/>
    <rect x="38" y="114" width="124" height="14" rx="7" fill="#4e8a3a"/>
    ${r(176,86,5)}${g(176,100,6)}`,jellyfish:e=>`
    <defs><linearGradient id="g${e}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d7bfff"/><stop offset="1" stop-color="#9c6ade"/></linearGradient></defs>
    ${[62,81,100,119,138].map((i,t)=>`<path d="M${i} 104 q${t%2?9:-9} 14 0 28 q${t%2?-9:9} 14 0 28 q${t%2?9:-9} 10 0 20" stroke="#b388ff" stroke-width="6" fill="none" stroke-linecap="round"/>`).join("")}
    <path d="M44 104 C44 46 156 46 156 104 Q142 114 128 104 Q114 114 100 104 Q86 114 72 104 Q58 114 44 104 Z" fill="url(#g${e})"/>
    <ellipse cx="76" cy="66" rx="12" ry="7" fill="#fff" opacity=".45" transform="rotate(-30 76 66)"/>
    ${r(84,84,7)}${r(116,84,7)}${g(100,94,7)}${c(72,96)}${c(128,96)}`,crab:()=>{const e=`<path d="M60 112 L44 98" stroke="#f4511e" stroke-width="10" stroke-linecap="round"/>
      <path d="M36 92 L54.8 85.2 A20 20 0 1 1 42.8 73.2 Z" fill="#ff7043" transform="rotate(10 36 92)"/>`,i='<path d="M58 124 L30 132 M60 134 L34 148 M66 142 L44 162" stroke="#f4511e" stroke-width="7" stroke-linecap="round"/>',t=l=>`${l}<g transform="translate(200 0) scale(-1 1)">${l}</g>`;return`
    ${t(e)}${t(i)}
    <path d="M86 98 L80 66 M114 98 L120 66" stroke="#f4511e" stroke-width="6" stroke-linecap="round"/>
    <circle cx="80" cy="62" r="11" fill="#fff"/><circle cx="120" cy="62" r="11" fill="#fff"/>
    ${r(80,63,6)}${r(120,63,6)}
    <ellipse cx="100" cy="122" rx="50" ry="34" fill="#ff7043"/>
    <ellipse cx="86" cy="108" rx="14" ry="7" fill="#ffab91" opacity=".7"/>
    ${g(100,126,10)}${c(76,128)}${c(124,128)}`},starfish:()=>`
    <polygon points="${q(10,100,106,[78,34])}" fill="#ffb74d" stroke="#ffb74d" stroke-width="16" stroke-linejoin="round"/>
    <polygon points="${q(10,100,106,[78,34])}" fill="none" stroke="#fb8c00" stroke-width="3" stroke-linejoin="round" opacity=".5"/>
    ${[[100,52],[150,92],[132,148],[68,148],[50,92]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="4" fill="#fff3e0"/>`).join("")}
    ${r(88,100,6)}${r(112,100,6)}${g(100,114,8)}${c(80,116)}${c(120,116)}`,seahorse:()=>`<g transform="translate(-20 -24) scale(1.2)">
    <path d="M96 138 C90 166 112 182 128 170 C140 160 130 144 116 150" stroke="#ffa726" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M78 96 C60 88 58 112 74 116 Z" fill="#ffcc80"/>
    <ellipse cx="102" cy="106" rx="26" ry="38" fill="#ffa726" transform="rotate(-10 102 106)"/>
    <path d="M110 80 C124 92 128 116 116 136" stroke="#ffe0b2" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M114 96 h10 M116 108 h10 M114 120 h10" stroke="#ffa726" stroke-width="3" stroke-linecap="round"/>
    <path d="M94 42 L98 26 L106 38 L112 24 L116 40 Z" fill="#fb8c00"/>
    <rect x="118" y="52" width="40" height="14" rx="7" fill="#ffa726"/>
    <circle cx="108" cy="60" r="24" fill="#ffa726"/>
    ${r(112,54,6)}${c(118,68)}</g>`,dolphin:()=>`
    <path d="M30 168 Q50 158 70 168 T110 168 T150 168 T190 168" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M44 100 C30 92 18 80 14 66 C26 72 36 74 42 72 C38 60 40 52 46 46 C52 60 56 76 58 92 Z" fill="#3d84c6"/>
    <path d="M92 70 C96 50 108 38 122 34 C116 48 116 60 120 72 Z" fill="#3d84c6"/>
    <path d="M44 100 C56 72 96 62 132 70 C154 74 168 86 172 98 L192 104 C190 112 180 114 170 112 C156 130 120 140 88 134 C64 128 48 116 44 100 Z" fill="#4f9be0"/>
    <path d="M64 118 C92 132 140 132 170 112 C156 130 120 140 88 134 C76 131 68 126 64 118 Z" fill="#d9ebfb"/>
    <path d="M102 128 Q94 146 80 152 Q100 152 116 132 Z" fill="#3d84c6"/>
    ${r(150,94,6)}
    <path d="M172 106 Q182 110 190 106" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${c(158,108)}`,clownfish:()=>`
    <path d="M52 100 L18 70 Q26 100 18 130 Z" fill="#ff8a1e" stroke="#222" stroke-width="3" stroke-linejoin="round"/>
    <path d="M86 62 Q110 36 134 66 Z M90 138 Q112 160 128 136 Z" fill="#ff8a1e" stroke="#222" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="108" cy="100" rx="64" ry="42" fill="#ff8a1e"/>
    <path d="M68 66 C60 86 60 114 68 134 L84 140 C76 116 76 84 84 60 Z" fill="#fff" stroke="#222" stroke-width="3"/>
    <path d="M114 58 C104 82 104 118 114 142 L130 140 C120 116 120 84 130 60 Z" fill="#fff" stroke="#222" stroke-width="3"/>
    <ellipse cx="108" cy="100" rx="64" ry="42" fill="none" stroke="#222" stroke-width="3"/>
    ${r(148,90,8)}${g(150,110,8)}${c(140,112)}`,seal:()=>`
    <path d="M24 170 Q44 160 64 170 T104 170 T144 170 T184 170" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M40 150 L14 134 L22 160 Z" fill="#78909c"/>
    <path d="M36 156 C40 120 80 104 112 96 C126 70 126 50 132 44 C150 38 172 52 168 74 C164 98 150 140 128 156 C100 162 60 164 36 156 Z" fill="#90a4ae"/>
    <path d="M100 150 C96 132 106 124 116 128 C116 140 112 150 100 150 Z" fill="#78909c"/>
    <ellipse cx="158" cy="76" rx="14" ry="10" fill="#cfd8dc"/>
    <ellipse cx="166" cy="70" rx="5" ry="4" fill="#222"/>
    <path d="M150 78 l-20 -4 M150 82 l-20 2 M172 80 l14 -4 M172 84 l14 2" stroke="#546e7a" stroke-width="2" stroke-linecap="round"/>
    ${r(140,58,7)}${r(160,54,6)}${c(140,78)}
    <circle cx="166" cy="30" r="14" fill="#e53935"/><path d="M156 22 Q166 30 176 22" stroke="#fff" stroke-width="3" fill="none"/>`,lobster:()=>{const e=`<path d="M74 100 L52 70" stroke="#d84315" stroke-width="9" stroke-linecap="round"/>
      <path d="M52 72 C30 70 22 46 34 30 C40 44 48 50 58 50 C54 40 56 32 62 26 C72 40 70 62 52 72 Z" fill="#f4511e"/>`,i='<path d="M80 116 L56 122 M80 128 L56 138 M82 140 L60 154" stroke="#d84315" stroke-width="5" stroke-linecap="round"/>',t=l=>`${l}<g transform="translate(200 0) scale(-1 1)">${l}</g>`;return`
    ${t(e)}${t(i)}
    <path d="M90 78 Q70 40 40 22 M110 78 Q130 40 160 22" stroke="#d84315" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M84 160 L66 186 L100 178 L134 186 L116 160 Z" fill="#f4511e"/>
    <ellipse cx="100" cy="152" rx="18" ry="14" fill="#ff7043"/>
    <ellipse cx="100" cy="132" rx="22" ry="14" fill="#ff7043"/>
    <ellipse cx="100" cy="104" rx="28" ry="32" fill="#ff7043"/>
    <path d="M80 132 h40 M82 150 h36" stroke="#d84315" stroke-width="3" stroke-linecap="round"/>
    ${r(90,92,6)}${r(110,92,6)}${g(100,108,7)}${c(82,112)}${c(118,112)}`},owl:()=>`
    <path d="M58 64 L60 30 L84 54 Z M142 64 L140 30 L116 54 Z" fill="#6d4c41"/>
    <ellipse cx="100" cy="112" rx="56" ry="64" fill="#8d6e63"/>
    <ellipse cx="54" cy="122" rx="14" ry="34" fill="#6d4c41" transform="rotate(10 54 122)"/>
    <ellipse cx="146" cy="122" rx="14" ry="34" fill="#6d4c41" transform="rotate(-10 146 122)"/>
    <ellipse cx="100" cy="136" rx="34" ry="36" fill="#d7ccc8"/>
    <path d="M84 128 l6 6 l6 -6 M104 128 l6 6 l6 -6 M94 144 l6 6 l6 -6 M84 158 l6 6 l6 -6 M104 158 l6 6 l6 -6" stroke="#a1887f" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="78" cy="90" r="22" fill="#fff" stroke="#ffb74d" stroke-width="5"/>
    <circle cx="122" cy="90" r="22" fill="#fff" stroke="#ffb74d" stroke-width="5"/>
    ${r(80,92,11)}${r(120,92,11)}
    <path d="M92 108 L108 108 L100 124 Z" fill="#ffa000"/>
    <path d="M80 174 v8 M88 174 v8 M112 174 v8 M120 174 v8" stroke="#ffa000" stroke-width="5" stroke-linecap="round"/>`,penguin:()=>`
    <ellipse cx="82" cy="178" rx="16" ry="7" fill="#ff9800"/><ellipse cx="118" cy="178" rx="16" ry="7" fill="#ff9800"/>
    <ellipse cx="48" cy="118" rx="12" ry="36" fill="#263238" transform="rotate(20 48 118)"/>
    <ellipse cx="152" cy="118" rx="12" ry="36" fill="#263238" transform="rotate(-20 152 118)"/>
    <ellipse cx="100" cy="110" rx="52" ry="68" fill="#37474f"/>
    <ellipse cx="100" cy="130" rx="36" ry="46" fill="#fff"/>
    <circle cx="86" cy="80" r="18" fill="#fff"/><circle cx="114" cy="80" r="18" fill="#fff"/>
    ${r(88,78,6)}${r(112,78,6)}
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
    ${r(132,28,4)}`,parrot:()=>`
    <path d="M30 168 L170 160" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>
    <path d="M92 150 L82 196 L100 196 L108 150 Z" fill="#1e88e5"/>
    <path d="M100 30 C136 30 140 70 134 104 C130 136 120 160 100 160 C74 160 64 132 66 100 C68 64 74 30 100 30 Z" fill="#e53935"/>
    <path d="M70 92 C64 120 76 152 98 150 C96 124 88 102 70 92 Z" fill="#1e88e5"/>
    <path d="M70 92 C74 104 84 112 92 118 C86 104 80 96 70 92 Z" fill="#fdd835"/>
    <circle cx="112" cy="64" r="15" fill="#fff"/>
    ${r(114,64,6)}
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
    ${r(132,72,6)}${c(130,92)}`,swan:()=>`
    <path d="M24 170 Q44 160 64 170 T104 170 T144 170 T184 170" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M128 120 C152 102 150 72 132 62 C116 54 120 34 138 34" stroke="#cfd8dc" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="M36 128 C36 98 90 94 120 110 C132 116 150 118 162 108 C166 140 132 158 98 158 C64 158 36 150 36 128 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M128 120 C152 102 150 72 132 62 C116 54 120 34 138 34" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M60 124 C80 112 108 116 126 130 C104 134 80 134 60 124 Z" fill="#eceff1"/>
    <circle cx="140" cy="36" r="13" fill="#fff"/>
    <path d="M146 30 L168 40 L146 46 Z" fill="#ff7043"/>
    <path d="M144 30 L150 30 L150 44 L144 44 Z" fill="#222"/>
    ${r(138,32,4)}`,toucan:()=>`
    <path d="M30 168 L170 164" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>
    <path d="M70 150 L62 192 L86 192 L90 150 Z" fill="#263238"/>
    <ellipse cx="82" cy="110" rx="38" ry="56" fill="#263238"/>
    <ellipse cx="96" cy="88" rx="20" ry="22" fill="#fff59d"/>
    <path d="M70 152 C80 160 94 158 100 150" stroke="#e53935" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="86" cy="64" r="11" fill="#64b5f6"/>
    ${r(86,64,5)}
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
    ${r(94,92,4)}${r(106,92,4)}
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
    ${r(92,64,6)}${c(86,80)}`,eagle:()=>`
    <path d="M30 172 L170 166" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>
    <path d="M82 150 L70 190 L130 190 L118 150 Z" fill="#5d4037"/>
    <path d="M60 96 C40 120 44 150 70 162 C72 130 70 112 60 96 Z M140 96 C160 120 156 150 130 162 C128 130 130 112 140 96 Z" fill="#4e342e"/>
    <ellipse cx="100" cy="122" rx="42" ry="48" fill="#6d4c41"/>
    <path d="M90 160 v12 M100 160 v12 M110 160 v12" stroke="#fbc02d" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 70 C60 36 140 36 140 70 C140 92 124 104 100 104 C76 104 60 92 60 70 Z" fill="#fff"/>
    <path d="M60 92 C70 104 130 104 140 92 C136 108 120 114 100 114 C80 114 64 108 60 92 Z" fill="#fff"/>
    <path d="M112 66 C134 62 152 72 150 90 C146 98 138 100 134 92 C130 84 122 82 112 84 Z" fill="#fbc02d"/>
    <path d="M86 58 L112 62" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>
    ${r(98,68,6)}`,robin:()=>`
    <path d="M30 170 L170 162" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>
    <path d="M90 150 v14 M110 150 v14" stroke="#6d4c41" stroke-width="4" stroke-linecap="round"/>
    <path d="M44 108 L16 96 L26 124 Z" fill="#795548"/>
    <circle cx="100" cy="106" r="54" fill="#8d6e63"/>
    <path d="M58 76 C70 66 110 64 132 84 C148 100 146 136 122 152 C94 160 66 150 58 120 C54 104 54 88 58 76 Z" fill="#ef6c3a"/>
    <ellipse cx="100" cy="142" rx="30" ry="14" fill="#f5f5f5"/>
    <path d="M60 110 C66 136 86 150 104 152 C84 156 64 146 58 124 Z" fill="#795548"/>
    ${r(116,92,7)}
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
    ${r(140,64,6)}${c(138,84)}`},Fe={...Ze,...je,...xe,...Se,...Ae};let Be=0;function D(e){const i=Fe[e];if(!i)return z(e);const t=`${e}${Be++}`;return`<svg class="cartoon" viewBox="0 0 200 200" aria-hidden="true">${i(t)}</svg>`}function p(e,i={},...t){const l=document.createElement(e);for(const[o,a]of Object.entries(i))a===void 0||a===!1||l.setAttribute(o,a===!0?"":String(a));return l.append(...t),l}function Pe(e){const i=document.createElement("template");return i.innerHTML=e.trim(),i.content.firstElementChild}const S=e=>new Promise(i=>setTimeout(i,e)),ve=()=>typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function x(e,i){e.addEventListener("pointerdown",t=>{!t.isPrimary||t.button>0||(t.preventDefault(),i(t))}),e.addEventListener("click",t=>{t.detail===0&&i(t)})}const E={space:["sun","mercury","venus","earth","moon","mars","jupiter","saturn","uranus","neptune"],sea:["whale","octopus","shark","turtle","jellyfish","crab","starfish","seahorse","dolphin","clownfish","seal","lobster","orca","narwhal","beluga","walrus","sea-lion","sea-otter","manatee","squid","cuttlefish","stingray","manta-ray","pufferfish","swordfish","hammerhead","whale-shark","eel","sea-urchin","prawn","hermit-crab","sea-anemone","sea-slug","oyster","scallop","anglerfish","flying-fish","blobfish","lionfish","sunfish","sea-cucumber","blue-tang","angelfish","tuna","salmon","cod","nautilus","parrotfish","sawfish","coral"],birds:["owl","penguin","flamingo","parrot","duck","swan","toucan","peacock","puffin","eagle","robin","chicken","blue-tit","blackbird","sparrow","starling","magpie","crow","pigeon","seagull","goose","kingfisher","woodpecker","heron","hummingbird","ostrich","emu","kiwi","pelican","stork","vulture","falcon","turkey","wren","goldfinch","swallow","cuckoo","budgie","cockatoo","albatross","pheasant","jay","bullfinch","canary","hawk","kookaburra","crane","chaffinch","dodo","raven"],numbers:["1","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16","17","18","19","20"]},Ye=Object.keys(E),Ee=Object.values(E).flat(),Te={space:{name:"Planets",sample:"saturn"},sea:{name:"Sea",sample:"turtle"},birds:{name:"Birds",sample:"owl"},numbers:{name:"Numbers",sample:"7"}},s=(e,i,t)=>({id:e,name:i,colour:t}),te=["#ffe9a8","#cdeffd","#ffd6e0","#d8f3d0","#e6dbff","#ffe0cc","#d0f5ee"],Qe=Object.fromEntries(E.numbers.map((e,i)=>[e,s(e,e,te[i%te.length])])),B={...Qe,sun:s("sun","The Sun","#ffe9a8"),mercury:s("mercury","Mercury","#e6dcd2"),venus:s("venus","Venus","#fff1c9"),earth:s("earth","Earth","#cdeffd"),moon:s("moon","The Moon","#d9dcef"),mars:s("mars","Mars","#ffd2c2"),jupiter:s("jupiter","Jupiter","#f7dfc4"),saturn:s("saturn","Saturn","#f5ecc2"),uranus:s("uranus","Uranus","#c9f4ef"),neptune:s("neptune","Neptune","#cbd8ff"),whale:s("whale","Whale","#cfe6ff"),octopus:s("octopus","Octopus","#ffd6e0"),shark:s("shark","Shark","#d4eef7"),turtle:s("turtle","Turtle","#d8f3d0"),jellyfish:s("jellyfish","Jellyfish","#e6dbff"),crab:s("crab","Crab","#ffe0cc"),starfish:s("starfish","Starfish","#fff0c4"),seahorse:s("seahorse","Seahorse","#d0f5ee"),dolphin:s("dolphin","Dolphin","#d6e9fb"),clownfish:s("clownfish","Clownfish","#ffe4cc"),seal:s("seal","Seal","#e3e6ee"),lobster:s("lobster","Lobster","#ffd9d2"),orca:s("orca","Orca","#d6e9fb"),narwhal:s("narwhal","Narwhal","#ffe4cc"),beluga:s("beluga","Beluga","#e3e6ee"),walrus:s("walrus","Walrus","#ffd9d2"),"sea-lion":s("sea-lion","Sea lion","#d8f3d0"),"sea-otter":s("sea-otter","Sea otter","#e6dbff"),manatee:s("manatee","Manatee","#fff0c4"),squid:s("squid","Squid","#d0f5ee"),cuttlefish:s("cuttlefish","Cuttlefish","#ffd6e0"),stingray:s("stingray","Stingray","#efe3d2"),"manta-ray":s("manta-ray","Manta ray","#dcecff"),pufferfish:s("pufferfish","Pufferfish","#fff3c2"),swordfish:s("swordfish","Swordfish","#d4f0ec"),hammerhead:s("hammerhead","Hammerhead shark","#ffe6c8"),"whale-shark":s("whale-shark","Whale shark","#d6e9fb"),eel:s("eel","Eel","#ffe4cc"),"sea-urchin":s("sea-urchin","Sea urchin","#e3e6ee"),prawn:s("prawn","Prawn","#ffd9d2"),"hermit-crab":s("hermit-crab","Hermit crab","#d8f3d0"),"sea-anemone":s("sea-anemone","Sea anemone","#e6dbff"),"sea-slug":s("sea-slug","Sea slug","#fff0c4"),oyster:s("oyster","Oyster","#d0f5ee"),scallop:s("scallop","Scallop","#ffd6e0"),anglerfish:s("anglerfish","Anglerfish","#efe3d2"),"flying-fish":s("flying-fish","Flying fish","#dcecff"),blobfish:s("blobfish","Blobfish","#fff3c2"),lionfish:s("lionfish","Lionfish","#d4f0ec"),sunfish:s("sunfish","Sunfish","#ffe6c8"),"sea-cucumber":s("sea-cucumber","Sea cucumber","#d6e9fb"),"blue-tang":s("blue-tang","Blue tang","#ffe4cc"),angelfish:s("angelfish","Angelfish","#e3e6ee"),tuna:s("tuna","Tuna","#ffd9d2"),salmon:s("salmon","Salmon","#d8f3d0"),cod:s("cod","Cod","#e6dbff"),nautilus:s("nautilus","Nautilus","#fff0c4"),parrotfish:s("parrotfish","Parrotfish","#d0f5ee"),sawfish:s("sawfish","Sawfish","#ffd6e0"),coral:s("coral","Coral","#efe3d2"),owl:s("owl","Owl","#efe3d2"),penguin:s("penguin","Penguin","#dcecff"),flamingo:s("flamingo","Flamingo","#ffe0ea"),parrot:s("parrot","Parrot","#d6f5d6"),duck:s("duck","Duck","#fff3c2"),swan:s("swan","Swan","#d3ecfa"),toucan:s("toucan","Toucan","#ffe6c8"),peacock:s("peacock","Peacock","#d4f0ec"),puffin:s("puffin","Puffin","#dfe7f2"),eagle:s("eagle","Eagle","#d9ecff"),robin:s("robin","Robin","#e7f3d9"),chicken:s("chicken","Chicken","#fff1d6"),"blue-tit":s("blue-tit","Blue tit","#d6e9fb"),blackbird:s("blackbird","Blackbird","#ffe4cc"),sparrow:s("sparrow","Sparrow","#e3e6ee"),starling:s("starling","Starling","#ffd9d2"),magpie:s("magpie","Magpie","#d8f3d0"),crow:s("crow","Crow","#e6dbff"),pigeon:s("pigeon","Pigeon","#fff0c4"),seagull:s("seagull","Seagull","#d0f5ee"),goose:s("goose","Goose","#ffd6e0"),kingfisher:s("kingfisher","Kingfisher","#efe3d2"),woodpecker:s("woodpecker","Woodpecker","#dcecff"),heron:s("heron","Heron","#fff3c2"),hummingbird:s("hummingbird","Hummingbird","#d4f0ec"),ostrich:s("ostrich","Ostrich","#ffe6c8"),emu:s("emu","Emu","#d6e9fb"),kiwi:s("kiwi","Kiwi","#ffe4cc"),pelican:s("pelican","Pelican","#e3e6ee"),stork:s("stork","Stork","#ffd9d2"),vulture:s("vulture","Vulture","#d8f3d0"),falcon:s("falcon","Falcon","#e6dbff"),turkey:s("turkey","Turkey","#fff0c4"),wren:s("wren","Wren","#d0f5ee"),goldfinch:s("goldfinch","Goldfinch","#ffd6e0"),swallow:s("swallow","Swallow","#efe3d2"),cuckoo:s("cuckoo","Cuckoo","#dcecff"),budgie:s("budgie","Budgie","#fff3c2"),cockatoo:s("cockatoo","Cockatoo","#d4f0ec"),albatross:s("albatross","Albatross","#ffe6c8"),pheasant:s("pheasant","Pheasant","#d6e9fb"),jay:s("jay","Jay","#ffe4cc"),bullfinch:s("bullfinch","Bullfinch","#e3e6ee"),canary:s("canary","Canary","#ffd9d2"),hawk:s("hawk","Hawk","#d8f3d0"),kookaburra:s("kookaburra","Kookaburra","#e6dbff"),crane:s("crane","Crane","#fff0c4"),chaffinch:s("chaffinch","Chaffinch","#d0f5ee"),dodo:s("dodo","Dodo","#ffd6e0"),raven:s("raven","Raven","#efe3d2")};function fe(e){return e==="numbers"?["sums"]:["cartoon","photo"]}const Ne=[4,8,12];function O(e,i){const t=e.slice();for(let l=t.length-1;l>0;l--){const o=Math.floor(i()*(l+1));[t[l],t[o]]=[t[o],t[l]]}return t}function de(e,i,t){const l=E[e];return fe(e).includes(i)?i!=="photo"?[...l]:l.filter(o=>(t[o]?.length??0)>=2):[]}function De(e,i,t,l){return de(e,i,l).length>=t/2}function le(e,i,t,l,o=Math.random,a=Date.now()){const n=de(i,t,l),f=e/2;if(n.length<f)throw new Error(`Not enough ${t} pictures for ${e} cards`);const d=O(n,o).slice(0,f),m=[];for(const u of d)(t==="photo"?O(l[u],o).slice(0,2):t==="sums"?ye(Number(u),o):[u,u]).forEach((C,w)=>{m.push({id:`${u}-${w}`,objectId:u,image:C,state:"down"})});return{size:e,theme:i,mode:t,cards:O(m,o),flipped:[],matched:[],flips:0,startedAt:a}}function qe(e,i){if(e.flipped.length>=2)return"ignored";const t=e.cards.find(a=>a.id===i);if(!t||t.state!=="down")return"ignored";if(t.state="up",e.flipped.push(t.id),e.flips++,e.flipped.length===1)return"first";const[l,o]=e.flipped.map(a=>e.cards.find(n=>n.id===a));return l.objectId===o.objectId?"match":"mismatch"}function I(e){if(e.flipped.length<2)return null;const i=e.flipped.map(t=>e.cards.find(l=>l.id===t));return e.flipped=[],i[0].objectId===i[1].objectId?(i.forEach(t=>t.state="matched"),e.matched.push(i[0].objectId),i[0].objectId):(i.forEach(t=>t.state="down"),null)}function pe(e){return e.cards.every(i=>i.state==="matched")}function He(e){e.flipped.length===2&&I(e);for(const i of e.cards)i.state==="up"&&(i.state="down");return e.flipped=[],e.theme??(e.theme="space"),e}function Re(e,i){return e.cards.filter(t=>t.objectId===i)}const F=e=>`<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,$={home:F('<path d="M8 22 24 8l16 14"/><path d="M13 19v20h22V19"/><path d="M21 39V28h6v11"/>'),back:F('<path d="M30 10 16 24l14 14"/>'),replay:F('<path d="M38 24a14 14 0 1 1-4.1-9.9"/><path d="M36 6v9h-9"/>'),play:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M16 10v28l22-14z" fill="currentColor" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/></svg>',soundOn:F('<path d="M8 18h7l10-8v28l-10-8H8z"/><path d="M32 17a9 9 0 0 1 0 14"/><path d="M37 11a17 17 0 0 1 0 26"/>'),soundOff:F('<path d="M8 18h7l10-8v28l-10-8H8z"/><path d="m32 19 10 10M42 19 32 29"/>'),info:F('<circle cx="24" cy="24" r="18"/><path d="M24 22v11"/><path d="M24 15h.01"/>'),star:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l5.9 12.6 13.6 1.7-10 9.4 2.6 13.5L24 34.6 11.9 41.2l2.6-13.5-10-9.4 13.6-1.7z" fill="currentColor"/></svg>'};function V(e,i,t,l,o){let a={cols:1,rows:e,width:0};const n=Array.from({length:e},(f,d)=>d+1).some(f=>e%f===0&&f>1&&f<e);for(let f=1;f<=e;f++){if(n&&e%f!==0)continue;const d=Math.ceil(e/f),m=(i-l*(f-1))/f,u=(t-l*(d-1))/d/o,k=Math.max(0,Math.floor(Math.min(m,u)));k>a.width&&(a={cols:f,rows:d,width:k})}return a}const Ge=JSON.parse(`[{"file":"sun-1.jpg","object":"sun","title":"The Sun by the Atmospheric Imaging Assembly of NASA's Solar Dynamics Observatory - 20100819","artist":"NASA/SDO (AIA)","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg"},{"file":"sun-2.jpg","object":"sun","title":"Sun920607","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Sun920607.jpg"},{"file":"sun-3.jpg","object":"sun","title":"Solar prominence from STEREO spacecraft September 29, 2008","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Solar_prominence_from_STEREO_spacecraft_September_29,_2008.jpg"},{"file":"mercury-1.jpg","object":"mercury","title":"Mercury in color - Prockter07-edit1","artist":"National Aeronautics and Space Administration/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Mercury_in_color_-_Prockter07-edit1.jpg"},{"file":"mercury-2.jpg","object":"mercury","title":"Mercury in true color","artist":"NASA/Johns Hopkins University Applied Physics Laboratory/Arizona State University/Carnegie Institution of Washington","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Mercury_in_true_color.jpg"},{"file":"mercury-3.jpg","object":"mercury","title":"Mercury Globe-MESSENGER mosaic centered at 0degN-0degE","artist":"NASA/JHUAPL","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Mercury_Globe-MESSENGER_mosaic_centered_at_0degN-0degE.jpg"},{"file":"venus-1.jpg","object":"venus","title":"Venus-real color","artist":"NASA or Ricardo Nunes","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Venus-real_color.jpg"},{"file":"venus-2.jpg","object":"venus","title":"Venus from Mariner 10","artist":"NASA/JPL-Caltech","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Venus_from_Mariner_10.jpg"},{"file":"earth-1.jpg","object":"earth","title":"The Earth seen from Apollo 17","artist":"NASA/Apollo 17 crew; taken by either Harrison Schmitt or Ron Evans","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:The_Earth_seen_from_Apollo_17.jpg"},{"file":"earth-2.png","object":"earth","title":"Africa and Europe from a Million Miles Away","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Africa_and_Europe_from_a_Million_Miles_Away.png"},{"file":"earth-3.jpg","object":"earth","title":"Earth Eastern Hemisphere","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Earth_Eastern_Hemisphere.jpg"},{"file":"moon-1.jpg","object":"moon","title":"FullMoon2010","artist":"Gregory H. Revera","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:FullMoon2010.jpg"},{"file":"moon-2.jpg","object":"moon","title":"Full Moon Luc Viatour","artist":"Luc Viatour","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Full_Moon_Luc_Viatour.jpg"},{"file":"moon-3.jpg","object":"moon","title":"Moon nearside LRO","artist":"NASA/GSFC/Arizona State University","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Moon_nearside_LRO.jpg"},{"file":"mars-1.jpg","object":"mars","title":"OSIRIS Mars true color","artist":"ESA & MPS for OSIRIS Team MPS/UPD/LAM/IAA/RSSD/INTA/UPM/DASP/IDA, CC BY-SA 3.0 IGO","license":"CC BY-SA 3.0 igo","source":"https://commons.wikimedia.org/wiki/File:OSIRIS_Mars_true_color.jpg"},{"file":"mars-2.jpg","object":"mars","title":"Mars Valles Marineris","artist":"NASA / USGS (see PIA04304 catalog page)","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Mars_Valles_Marineris.jpeg"},{"file":"mars-3.jpg","object":"mars","title":"Mars 23 aug 2003 hubble","artist":"NASA, ESA, and The Hubble Heritage Team (STScI/AURA)","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Mars_23_aug_2003_hubble.jpg"},{"file":"jupiter-1.jpg","object":"jupiter","title":"Jupiter and its shrunken Great Red Spot","artist":"NASA, ESA, and A. Simon (Goddard Space Flight Center)","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Jupiter_and_its_shrunken_Great_Red_Spot.jpg"},{"file":"jupiter-2.jpg","object":"jupiter","title":"Jupiter by Cassini-Huygens","artist":"NASA/JPL/University of Arizona","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Jupiter_by_Cassini-Huygens.jpg"},{"file":"jupiter-3.jpg","object":"jupiter","title":"Jupiter, image taken by NASA's Hubble Space Telescope, June 2019 - Edited","artist":"NASA, ESA, and A. Simon (NASA Goddard), edited by PlanetUser","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Jupiter,_image_taken_by_NASA%27s_Hubble_Space_Telescope,_June_2019_-_Edited.jpg"},{"file":"saturn-1.jpg","object":"saturn","title":"Saturn during Equinox","artist":"NASA / JPL / Space Science Institute","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Saturn_during_Equinox.jpg"},{"file":"saturn-2.jpg","object":"saturn","title":"Saturn from Cassini Orbiter (2004-10-06)","artist":"NASA/JPL/Space Science Institute","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Saturn_from_Cassini_Orbiter_(2004-10-06).jpg"},{"file":"saturn-3.jpg","object":"saturn","title":"Saturn (planet) large","artist":"Voyager 2","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Saturn_(planet)_large.jpg"},{"file":"uranus-1.jpg","object":"uranus","title":"Uranus2","artist":"NASA/JPL-Caltech","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Uranus2.jpg"},{"file":"uranus-2.jpg","object":"uranus","title":"Uranus as seen by NASA's Voyager 2 (remastered) - JPEG converted","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Uranus_as_seen_by_NASA%27s_Voyager_2_(remastered)_-_JPEG_converted.jpg"},{"file":"uranus-3.png","object":"uranus","title":"Uranus Voyager2 color calibrated","artist":"Ardenau4","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Uranus_Voyager2_color_calibrated.png"},{"file":"neptune-1.jpg","object":"neptune","title":"Neptune - Voyager 2 (29347980845) flatten crop","artist":"NASA / JPL / Voyager-ISS / Aster Cowart","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Neptune_-_Voyager_2_(29347980845)_flatten_crop.jpg"},{"file":"neptune-2.jpg","object":"neptune","title":"Neptune Full","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Neptune_Full.jpg"},{"file":"whale-1.jpg","object":"whale","title":"Humpback whale (Megaptera novaeangliae) calf Moorea 2","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Humpback_whale_(Megaptera_novaeangliae)_calf_Moorea_2.jpg"},{"file":"whale-2.jpg","object":"whale","title":"001 Humpback whale breaching in Ballena Marine National Park Photo by Giles Laurent","artist":"Giles Laurent","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:001_Humpback_whale_breaching_in_Ballena_Marine_National_Park_Photo_by_Giles_Laurent.jpg"},{"file":"whale-3.jpg","object":"whale","title":"Baleine à bosse et son baleineau 2","artist":"Jérémie Silvestro (If you can improve this photo development, ask me the RAW.)","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Baleine_%C3%A0_bosse_et_son_baleineau_2.jpg"},{"file":"octopus-1.jpg","object":"octopus","title":"Octopus vulgaris 03","artist":"H. Zell","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Octopus_vulgaris_03.jpg"},{"file":"octopus-2.jpg","object":"octopus","title":"Pulpo azul (Octopus cyanea), Nosy Tanikely, Madagascar, 2025-09-19, DD 141","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Pulpo_azul_(Octopus_cyanea),_Nosy_Tanikely,_Madagascar,_2025-09-19,_DD_141.jpg"},{"file":"octopus-3.jpg","object":"octopus","title":"Pulpo común (Octopus vulgaris), Parque natural de la Arrábida, Portugal, 2020-07-21, DD 35","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Pulpo_com%C3%BAn_(Octopus_vulgaris),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-21,_DD_35.jpg"},{"file":"shark-1.jpg","object":"shark","title":"Tiburón azul (Prionace glauca), canal Fayal-Pico, islas Azores, Portugal, 2020-07-27, DD 28","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Tibur%C3%B3n_azul_(Prionace_glauca),_canal_Fayal-Pico,_islas_Azores,_Portugal,_2020-07-27,_DD_28.jpg"},{"file":"shark-2.jpg","object":"shark","title":"Blacktip reef shark (Carcharhinus melanopterus) Moorea 4","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Blacktip_reef_shark_(Carcharhinus_melanopterus)_Moorea_4.jpg"},{"file":"shark-3.jpg","object":"shark","title":"Tiburón azul (Prionace glauca), canal Fayal-Pico, islas Azores, Portugal, 2020-07-27, DD 16","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Tibur%C3%B3n_azul_(Prionace_glauca),_canal_Fayal-Pico,_islas_Azores,_Portugal,_2020-07-27,_DD_16.jpg"},{"file":"turtle-1.jpg","object":"turtle","title":"Green sea turtle (Chelonia mydas) Moorea","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Green_sea_turtle_(Chelonia_mydas)_Moorea.jpg"},{"file":"turtle-2.jpg","object":"turtle","title":"Green turtle swimming in Kona May 2010","artist":"Brocken Inaglory","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Green_turtle_swimming_in_Kona_May_2010.jpg"},{"file":"turtle-3.jpg","object":"turtle","title":"Green turtle in Kona 2010","artist":"Brocken Inaglory","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Green_turtle_in_Kona_2010.jpg"},{"file":"jellyfish-1.jpg","object":"jellyfish","title":"Aurelia aurita (Cnidaria) Luc Viatour","artist":"Luc Viatour","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Aurelia_aurita_(Cnidaria)_Luc_Viatour.jpg"},{"file":"jellyfish-2.jpg","object":"jellyfish","title":"Aurelia aurita 2","artist":"Hans Hillewaert","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Aurelia_aurita_2.jpg"},{"file":"jellyfish-3.jpg","object":"jellyfish","title":"Pacific Sea Nettle in Aquarium","artist":"Defi22","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Pacific_Sea_Nettle_in_Aquarium.jpg"},{"file":"crab-1.jpg","object":"crab","title":"Carcinus maenas","artist":"Hans Hillewaert","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Carcinus_maenas.jpg"},{"file":"crab-2.jpg","object":"crab","title":"Lahad-Datu Sabah Mount-Silam-Red-Crab-Geosesarma-aurantium-02","artist":"CEphoto, Uwe Aranas","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Lahad-Datu_Sabah_Mount-Silam-Red-Crab-Geosesarma-aurantium-02.jpg"},{"file":"crab-3.jpg","object":"crab","title":"Sally Lightfoot Crab 2019","artist":"Nosferattus","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Sally_Lightfoot_Crab_2019.jpg"},{"file":"starfish-1.jpg","object":"starfish","title":"Fromia indica Landaagiraavaru","artist":"Frédéric Ducarme","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Fromia_indica_Landaagiraavaru.JPG"},{"file":"starfish-2.jpg","object":"starfish","title":"Estrella roja del Mediterráneo (Echinaster sepositus), Parque natural de la Arrábida, Portugal, 2020-07-31, DD 79","artist":"Diego Delso","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Estrella_roja_del_Mediterr%C3%A1neo_(Echinaster_sepositus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-31,_DD_79.jpg"},{"file":"starfish-3.jpg","object":"starfish","title":"Common starfish - torbay","artist":"Herbythyme","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Common_starfish_-_torbay.jpg"},{"file":"seahorse-1.jpg","object":"seahorse","title":"Seahorse Skeleton Macro 8","artist":"“Jon Zander (Digon3)\\"","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Seahorse_Skeleton_Macro_8.JPG"},{"file":"seahorse-2.jpg","object":"seahorse","title":"Hippocampus erectus 329035957","artist":"Pauline Walsh Jacobson","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Hippocampus_erectus_329035957.jpg"},{"file":"seahorse-3.jpg","object":"seahorse","title":"Hippocampus reidi, pareja","artist":"Andreas März","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Hippocampus_reidi,_pareja.jpg"},{"file":"dolphin-1.jpg","object":"dolphin","title":"Tursiops truncatus 01","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Tursiops_truncatus_01.jpg"},{"file":"dolphin-2.jpg","object":"dolphin","title":"Common dolphin noaa","artist":"NOAA NMFS","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Common_dolphin_noaa.jpg"},{"file":"clownfish-1.jpg","object":"clownfish","title":"Clown fish in the Andaman Coral Reef","artist":"Ritiks","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Clown_fish_in_the_Andaman_Coral_Reef.jpg"},{"file":"clownfish-2.jpg","object":"clownfish","title":"Amphiprion ocellaris (Clown anemonefish) by Nick Hobgood","artist":"Nick Hobgood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Amphiprion_ocellaris_(Clown_anemonefish)_by_Nick_Hobgood.jpg"},{"file":"seal-1.jpg","object":"seal","title":"Seehund","artist":"Marcel Burkhard","license":"CC BY-SA 2.0 de","source":"https://commons.wikimedia.org/wiki/File:Seehund.jpg"},{"file":"seal-2.jpg","object":"seal","title":"Grey seal animal halichoerus grypus","artist":"Boyd Amanda, U.S. Fish and Wildlife Service","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Grey_seal_animal_halichoerus_grypus.jpg"},{"file":"owl-1.jpg","object":"owl","title":"Eurasian eagle-owl (44088)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Eurasian_eagle-owl_(44088).jpg"},{"file":"owl-2.jpg","object":"owl","title":"Asian Barn Owl in Joka June 2024 by Tisha Mukherjee 02","artist":"Tisha Mukherjee","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Asian_Barn_Owl_in_Joka_June_2024_by_Tisha_Mukherjee_02.jpg"},{"file":"owl-3.jpg","object":"owl","title":"Bubo bubo sibiricus - 01","artist":"Carlos Delgado","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Bubo_bubo_sibiricus_-_01.JPG"},{"file":"penguin-1.jpg","object":"penguin","title":"2019-03-03 Chinstrap penguin on Barrientos Island, Antarctica","artist":"Gordon Leggett","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:2019-03-03_Chinstrap_penguin_on_Barrientos_Island,_Antarctica.jpg"},{"file":"penguin-2.jpg","object":"penguin","title":"Penguin in Antarctica jumping out of the water","artist":"Christopher Michel","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Penguin_in_Antarctica_jumping_out_of_the_water.jpg"},{"file":"penguin-3.jpg","object":"penguin","title":"Wikimania 2018, Cape Town ( 1050603)","artist":"Matti Blume","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Wikimania_2018,_Cape_Town_(_1050603).jpg"},{"file":"flamingo-1.jpg","object":"flamingo","title":"American flamingo (Phoenicopterus ruber)","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:American_flamingo_(Phoenicopterus_ruber).JPG"},{"file":"flamingo-2.jpg","object":"flamingo","title":"Phoenicopterus ruber in São Paulo Zoo","artist":"Wilfredo Rodríguez (Wilfredor)","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Phoenicopterus_ruber_in_S%C3%A3o_Paulo_Zoo.jpg"},{"file":"flamingo-3.jpg","object":"flamingo","title":"Chilean Flamingo at Chungara Lake 01","artist":"Satdeep Gill","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Chilean_Flamingo_at_Chungara_Lake_01.jpg"},{"file":"parrot-1.jpg","object":"parrot","title":"Scarlet macaw (Ara macao cyanopterus) Copan","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Scarlet_macaw_(Ara_macao_cyanopterus)_Copan.jpg"},{"file":"parrot-2.jpg","object":"parrot","title":"Ara ararauna qtl3","artist":"Quartl","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Ara_ararauna_qtl3.jpg"},{"file":"parrot-3.jpg","object":"parrot","title":"Red-and-green macaws (Ara chloropterus)","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Red-and-green_macaws_(Ara_chloropterus).JPG"},{"file":"duck-1.jpg","object":"duck","title":"Male mallard duck 2","artist":"Acarpentier","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Male_mallard_duck_2.jpg"},{"file":"duck-2.jpg","object":"duck","title":"Female Mallard Duck Rest 3","artist":"Acarpentier","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Female_Mallard_Duck_Rest_3.jpg"},{"file":"duck-3.jpg","object":"duck","title":"Wood duck drake vocalizing in Central Park (86815)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Wood_duck_drake_vocalizing_in_Central_Park_(86815).jpg"},{"file":"swan-1.jpg","object":"swan","title":"Mute Swan (Cygnus olor) - male","artist":"Trachemys","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Mute_Swan_(Cygnus_olor)_-_male.jpg"},{"file":"swan-2.jpg","object":"swan","title":"Black-necked swan (Cygnus melancoryphus) Santiago","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Black-necked_swan_(Cygnus_melancoryphus)_Santiago.jpg"},{"file":"swan-3.jpg","object":"swan","title":"Mute swan (Cygnus olor) in Bowness-on-Windermere, England","artist":"Michal Klajban","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Mute_swan_(Cygnus_olor)_in_Bowness-on-Windermere,_England.jpg"},{"file":"toucan-1.jpg","object":"toucan","title":"Toco toucan (Ramphastos toco) close-up","artist":"AntanO","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Toco_toucan_(Ramphastos_toco)_close-up.jpg"},{"file":"toucan-2.jpg","object":"toucan","title":"006 Toco toucan in Encontro das Águas State Park Photo by Giles Laurent","artist":"Giles Laurent","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:006_Toco_toucan_in_Encontro_das_%C3%81guas_State_Park_Photo_by_Giles_Laurent.jpg"},{"file":"toucan-3.jpg","object":"toucan","title":"Keel-billed toucan in Costa Rica 03","artist":"Bernard Gagnon","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Keel-billed_toucan_in_Costa_Rica_03.jpg"},{"file":"peacock-1.jpg","object":"peacock","title":"Majestic Peacock Display at Pench National Park, India","artist":"Rohit Sharma","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Majestic_Peacock_Display_at_Pench_National_Park,_India.jpg"},{"file":"peacock-2.jpg","object":"peacock","title":"Paonroue","artist":"Jebulon","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Paonroue.JPG"},{"file":"peacock-3.jpg","object":"peacock","title":"Indian peacock (Pavo cristatus), Jardim Botânico Tropical, Lisbon, Portugal (approx. GPS location) julesvernex2","artist":"Jules Verne Times Two","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Indian_peacock_(Pavo_cristatus),_Jardim_Bot%C3%A2nico_Tropical,_Lisbon,_Portugal_(approx._GPS_location)_julesvernex2.jpg"},{"file":"puffin-1.jpg","object":"puffin","title":"Puffin (Fratercula arctica)","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Puffin_(Fratercula_arctica).jpg"},{"file":"puffin-2.jpg","object":"puffin","title":"Papageitaucher Fratercula arctica","artist":"Richard Bartz","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Papageitaucher_Fratercula_arctica.jpg"},{"file":"puffin-3.jpg","object":"puffin","title":"Atlantic puffin 062","artist":"OscarV055","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Atlantic_puffin_062.jpg"},{"file":"eagle-1.jpg","object":"eagle","title":"Bald Eagle Portrait","artist":"Saffron Blaze","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Bald_Eagle_Portrait.jpg"},{"file":"eagle-2.jpg","object":"eagle","title":"Bald Eagle Head sq","artist":"Martin Falbisoner","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Bald_Eagle_Head_sq.jpg"},{"file":"eagle-3.jpg","object":"eagle","title":"African fish eagle (Haliaeetus vocifer) Ethiopia","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:African_fish_eagle_(Haliaeetus_vocifer)_Ethiopia.jpg"},{"file":"eagle-4.jpg","object":"eagle","title":"White tailed eagle raftsund square crop","artist":"Christoph Müller (http://www.christophmueller.org)","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:White_tailed_eagle_raftsund_square_crop.jpg"},{"file":"robin-1.jpg","object":"robin","title":"Erithacus rubecula with cocked head","artist":"Francis C. Franklin","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Erithacus_rubecula_with_cocked_head.jpg"},{"file":"robin-2.jpg","object":"robin","title":"European Robin (Erithacus rubecula)","artist":"Trachemys","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:European_Robin_(Erithacus_rubecula).jpg"},{"file":"robin-3.jpg","object":"robin","title":"Erithacus rubecula 1 (Martin Mecnarowski)","artist":"Martin Mecnarowski (http://www.photomecan.eu/)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Erithacus_rubecula_1_(Martin_Mecnarowski).jpg"},{"file":"chicken-1.jpg","object":"chicken","title":"Female pair","artist":"Andrei Niemimäki from Turku, Finland","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Male_and_female_chicken_sitting_together.jpg"},{"file":"chicken-2.jpg","object":"chicken","title":"Gallus gallus domesticus - Vogelpark Steinen 03","artist":"H. Zell","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Gallus_gallus_domesticus_-_Vogelpark_Steinen_03.jpg"},{"file":"chicken-3.jpg","object":"chicken","title":"Chicken February 2009-1","artist":"Alvesgaspar","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Chicken_February_2009-1.jpg"},{"file":"chicken-4.jpg","object":"chicken","title":"Gallus gallus domesticus, Hahn","artist":"Böhringer friedrich","license":"CC BY-SA 2.5","source":"https://commons.wikimedia.org/wiki/File:Gallus_gallus_domesticus,_Hahn.JPG"},{"file":"orca-1.jpg","object":"orca","title":"Killerwhales jumping","artist":"Robert Pittman","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Killerwhales_jumping.jpg"},{"file":"orca-2.jpg","object":"orca","title":"Orca porpoising","artist":"Minette Layne from Seattle, Washington, USA","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Orca_porpoising.jpg"},{"file":"narwhal-1.jpg","object":"narwhal","title":"Нарвал в российской Арктике","artist":"пресс-служба ПАО \\"Газпром нефть\\"","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:%D0%9D%D0%B0%D1%80%D0%B2%D0%B0%D0%BB_%D0%B2_%D1%80%D0%BE%D1%81%D1%81%D0%B8%D0%B9%D1%81%D0%BA%D0%BE%D0%B9_%D0%90%D1%80%D0%BA%D1%82%D0%B8%D0%BA%D0%B5.jpg"},{"file":"narwhal-2.jpg","object":"narwhal","title":"Narwhal tail above surface","artist":"Gazprom neft","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Narwhal_tail_above_surface.jpg"},{"file":"narwhal-3.jpg","object":"narwhal","title":"Pod Monodon monoceros","artist":"Dr. Kristin Laidre, Polar Science Center, UW NOAA/OAR/OER","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Pod_Monodon_monoceros.jpg"},{"file":"beluga-1.jpg","object":"beluga","title":"Beluga03","artist":"(Greg5030)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Beluga03.jpg"},{"file":"beluga-2.jpg","object":"beluga","title":"Beluga whale","artist":"FaysaLBinDaruL","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Beluga_whale.jpg"},{"file":"beluga-3.jpg","object":"beluga","title":"Delphinapterus leucas 2","artist":"Steve Snodgrass","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Delphinapterus_leucas_2.jpg"},{"file":"walrus-1.jpg","object":"walrus","title":"Pacific Walrus - Bull (8247646168)","artist":"Joel Garlich-Miller, U.S. Fish and Wildlife Service","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Pacific_Walrus_-_Bull_(8247646168).jpg"},{"file":"walrus-2.jpg","object":"walrus","title":"Walrus2","artist":"Togiak National Wildlife Refuge","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Walrus2.jpg"},{"file":"sea-lion-1.jpg","object":"sea-lion","title":"California sea lion in La Jolla (70568)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:California_sea_lion_in_La_Jolla_(70568).jpg"},{"file":"sea-lion-2.jpg","object":"sea-lion","title":"Sea lion head","artist":"Alexdi at English Wikipedia","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Sea_lion_head.jpg"},{"file":"sea-lion-3.jpg","object":"sea-lion","title":"Southern sea lion, L'Oceanogràfic (1)","artist":"Katie Chan","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Southern_sea_lion,_L%27Oceanogr%C3%A0fic_(1).jpg"},{"file":"sea-otter-1.jpg","object":"sea-otter","title":"Sea otter cropped","artist":"Mike Baird from Morro Bay, USA","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Sea_otter_cropped.jpg"},{"file":"sea-otter-2.jpg","object":"sea-otter","title":"Sea Otter (Enhydra lutris) (25169790524) crop","artist":"Marshal Hedin from San Diego","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Sea_Otter_(Enhydra_lutris)_(25169790524)_crop.jpg"},{"file":"manatee-1.jpg","object":"manatee","title":"Manatee with calf.PD - colour corrected","artist":"Galen Rathbun","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Manatee_with_calf.PD_-_colour_corrected.jpg"},{"file":"manatee-2.jpg","object":"manatee","title":"Manatee photo","artist":"NASA","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Manatee_photo.jpg"},{"file":"squid-1.jpg","object":"squid","title":"Sepioteuthis lessoniana (Bigfin reef squid)","artist":"Nhobgood Nick Hobgood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Sepioteuthis_lessoniana_(Bigfin_reef_squid).jpg"},{"file":"squid-2.jpg","object":"squid","title":"Bigfin reef squid (11760)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Bigfin_reef_squid_(11760).jpg"},{"file":"squid-3.jpg","object":"squid","title":"Sepioteuthis sepioidea (Caribbean Reef Squid)","artist":"Nhobgood Nick Hobgood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Sepioteuthis_sepioidea_(Caribbean_Reef_Squid).jpg"},{"file":"cuttlefish-1.jpg","object":"cuttlefish","title":"Georgia Aquarium - Cuttlefish Jan 2006","artist":"Diliff","license":"CC BY 2.5","source":"https://commons.wikimedia.org/wiki/File:Georgia_Aquarium_-_Cuttlefish_Jan_2006.jpg"},{"file":"cuttlefish-2.jpg","object":"cuttlefish","title":"Ascarosepion latimanus (Reef cuttlefish) dark coloration","artist":"Nhobgood Nick Hobgood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Ascarosepion_latimanus_(Reef_cuttlefish)_dark_coloration.jpg"},{"file":"cuttlefish-3.jpg","object":"cuttlefish","title":"Sepia officinalis (aquarium)","artist":"Hans Hillewaert","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Sepia_officinalis_(aquarium).jpg"},{"file":"stingray-1.jpg","object":"stingray","title":"Stingray in shallows","artist":"PRFenelon","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Stingray_in_shallows.jpg"},{"file":"stingray-2.png","object":"stingray","title":"NOAA diver stingray Pagan 2022","artist":"NOAA Fisheries/Raymond Boland","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:NOAA_diver_stingray_Pagan_2022.png"},{"file":"manta-ray-1.jpg","object":"manta-ray","title":"Manta birostris-Thailand","artist":"jon hanson from london, UK","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Manta_birostris-Thailand.jpg"},{"file":"manta-ray-2.jpg","object":"manta-ray","title":"Manta Ray Maui Hawaii","artist":"Oceanearthling","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Manta_Ray_Maui_Hawaii.jpg"},{"file":"manta-ray-3.jpg","object":"manta-ray","title":"Manta Ray, Bali, Indonesia","artist":"7oanna","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Manta_Ray,_Bali,_Indonesia.jpg"},{"file":"manta-ray-4.jpg","object":"manta-ray","title":"Giant oceanic manta ray","artist":"Daniel Sasse","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Giant_oceanic_manta_ray.jpg"},{"file":"pufferfish-1.jpg","object":"pufferfish","title":"Puffer Fish DSC01257","artist":"Brocken Inaglory","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Puffer_Fish_DSC01257.JPG"},{"file":"pufferfish-2.jpg","object":"pufferfish","title":"Dogface puffer (colored)","artist":"Bruxton","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Dogface_puffer_(colored).jpg"},{"file":"pufferfish-3.jpg","object":"pufferfish","title":"Takifugu poecilonotus Kaikyokan","artist":"Totti","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Takifugu_poecilonotus_Kaikyokan.jpg"},{"file":"hammerhead-1.jpg","object":"hammerhead","title":"Hammerhead Shark - Marko Dimitrijevic","artist":"Marko Dimitrijevic","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Hammerhead_Shark_-_Marko_Dimitrijevic.jpg"},{"file":"hammerhead-2.jpg","object":"hammerhead","title":"Hammerhead shark","artist":"suneko","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Hammerhead_shark.jpg"},{"file":"whale-shark-1.jpg","object":"whale-shark","title":"Whale shark Georgia aquarium","artist":"User:Zac Wolf (original), en:User:Stefan (cropping)","license":"CC BY-SA 2.5","source":"https://commons.wikimedia.org/wiki/File:Whale_shark_Georgia_aquarium.jpg"},{"file":"whale-shark-2.jpg","object":"whale-shark","title":"Whale Shark AdF","artist":"Arturo de Frias Marques","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Whale_Shark_AdF.jpg"},{"file":"whale-shark-3.jpg","object":"whale-shark","title":"Rhincodon typus fgbnms","artist":"FGBNMS/Eckert","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Rhincodon_typus_fgbnms.jpg"},{"file":"eel-1.jpg","object":"eel","title":"Moray eel","artist":"Mstroeck at en.wikipedia","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Moray_eel.jpg"},{"file":"eel-2.jpg","object":"eel","title":"Anguilla anguilla France 1","artist":"mr_capgras","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Anguilla_anguilla_France_1.jpg"},{"file":"eel-3.jpg","object":"eel","title":"Anguilla anguilla head","artist":"jujurenoult","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Anguilla_anguilla_head.jpg"},{"file":"sea-urchin-1.jpg","object":"sea-urchin","title":"Strongylocentrotus purpuratus","artist":"Minette Layne from Seattle, Washington, USA","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Strongylocentrotus_purpuratus.jpg"},{"file":"sea-urchin-2.jpg","object":"sea-urchin","title":"Sea urchin","artist":"Shizhao","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Sea_urchin.jpg"},{"file":"prawn-1.jpg","object":"prawn","title":"Palaemon serratus Croazia","artist":"Etrusko25","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Palaemon_serratus_Croazia.jpg"},{"file":"prawn-2.png","object":"prawn","title":"Shrimp or prawn from Barra de Navidad, Jalisco","artist":"Heterotrofo","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Shrimp_or_prawn_from_Barra_de_Navidad,_Jalisco.png"},{"file":"hermit-crab-1.jpg","object":"hermit-crab","title":"Hermit crab","artist":"Unknown","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Hermit_crab.jpg"},{"file":"hermit-crab-2.jpg","object":"hermit-crab","title":"Coenobita compressus","artist":"Hans Hillewaert","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Coenobita_compressus.jpg"},{"file":"sea-anemone-1.jpg","object":"sea-anemone","title":"Entacmaea quadricolor (Bubble tip anemone)","artist":"Nhobgood Nick Hobgood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Entacmaea_quadricolor_(Bubble_tip_anemone).jpg"},{"file":"sea-anemone-2.jpg","object":"sea-anemone","title":"Sea anemone baja california","artist":"Tomascastelazo","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Sea_anemone_baja_california.jpg"},{"file":"sea-slug-1.jpg","object":"sea-slug","title":"Nembrotha kubaryana","artist":"Nhobgood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Nembrotha_kubaryana.jpg"},{"file":"sea-slug-2.jpg","object":"sea-slug","title":"Chromodoris annae","artist":"Steve Childs from Lancaster, UK","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Chromodoris_annae.jpg"},{"file":"oyster-1.jpg","object":"oyster","title":"Oysters","artist":"Daniel Schwen","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Oysters.jpg"},{"file":"oyster-2.jpg","object":"oyster","title":"Pearl oyster","artist":"Manfred Heyde","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Pearl_oyster.jpg"},{"file":"lionfish-1.jpg","object":"lionfish","title":"Pterois volitans Manado-e","artist":"Jens Petersen (Edit by Olegiwit)","license":"CC BY 2.5","source":"https://commons.wikimedia.org/wiki/File:Pterois_volitans_Manado-e.jpg"},{"file":"lionfish-2.jpg","object":"lionfish","title":"Red lionfish near Gilli Banta Island","artist":"Alexander Vasenin","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Red_lionfish_near_Gilli_Banta_Island.JPG"},{"file":"sunfish-1.jpg","object":"sunfish","title":"Mola mola","artist":"U.S. National Oceanic and Atmospheric Administration","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Mola_mola.jpg"},{"file":"sunfish-2.jpg","object":"sunfish","title":"Sunfish2","artist":"Per-Ola Norman","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Sunfish2.jpg"},{"file":"sea-cucumber-1.jpg","object":"sea-cucumber","title":"Sea cucumbers at North Friskies Pinnacle P5197845","artist":"Peter Southwood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Sea_cucumbers_at_North_Friskies_Pinnacle_P5197845.JPG"},{"file":"sea-cucumber-2.jpg","object":"sea-cucumber","title":"Florida Sea Cucumber Holothuria floridana crop rotate","artist":"seanpmyers","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Florida_Sea_Cucumber_Holothuria_floridana_crop_rotate.jpg"},{"file":"sea-cucumber-3.jpg","object":"sea-cucumber","title":"Actinopyga echinites1","artist":"François Michonneau","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Actinopyga_echinites1.jpg"},{"file":"blue-tang-1.jpg","object":"blue-tang","title":"Paracanthurus hepatus","artist":"Silvio Tanaka","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Paracanthurus_hepatus.jpg"},{"file":"blue-tang-2.jpg","object":"blue-tang","title":"Blue Tang","artist":"Unknown","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Blue_Tang.jpg"},{"file":"blue-tang-3.jpg","object":"blue-tang","title":"Atlantic Blue Tang (Acanthurus coeruleus)","artist":"DRVIP93","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Atlantic_Blue_Tang_(Acanthurus_coeruleus).jpg"},{"file":"angelfish-1.jpg","object":"angelfish","title":"Pomacanthus imperator","artist":"NOAA Mr. Mohammed Al Momany, Aqaba, Jordan","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Pomacanthus_imperator.jpg"},{"file":"angelfish-2.jpg","object":"angelfish","title":"Altum Angelfish (Pterophyllum altum) (3152823826)","artist":"Cliff from Arlington, Virginia, USA","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Altum_Angelfish_(Pterophyllum_altum)_(3152823826).jpg"},{"file":"angelfish-3.jpg","object":"angelfish","title":"Freshwater angelfish biodome","artist":"mendel","license":"CC BY-SA 1.0","source":"https://commons.wikimedia.org/wiki/File:Freshwater_angelfish_biodome.jpg"},{"file":"nautilus-1.jpg","object":"nautilus","title":"Nautilus Palau","artist":"Manuae","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Nautilus_belauensis_from_Palau.jpg"},{"file":"nautilus-2.jpg","object":"nautilus","title":"Nautilus pompilius","artist":"Unknown","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Nautilus_pompilius.jpg"},{"file":"parrotfish-1.jpg","object":"parrotfish","title":"Scarus ghobban","artist":"LASZLO ILYES from Cleveland, Ohio, USA","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Scarus_ghobban.jpg"},{"file":"parrotfish-2.jpg","object":"parrotfish","title":"Quoy's parrotfish (Scarus quoyi) (26887272167)","artist":"Rickard Zerpe","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Quoy%27s_parrotfish_(Scarus_quoyi)_(26887272167).jpg"},{"file":"sawfish-1.jpg","object":"sawfish","title":"Pristis pristis - Georgia Aquarium Jan 2006","artist":"Diliff","license":"CC BY 2.5","source":"https://commons.wikimedia.org/wiki/File:Pristis_pristis_-_Georgia_Aquarium_Jan_2006.jpg"},{"file":"sawfish-2.jpg","object":"sawfish","title":"Freshwater Sawfish Aquarium of the Pacific","artist":"Jerry","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Freshwater_Sawfish_Aquarium_of_the_Pacific.jpg"},{"file":"coral-1.jpg","object":"coral","title":"Coral Outcrop Flynn Reef","artist":"Toby Hudson","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Coral_Outcrop_Flynn_Reef.jpg"},{"file":"coral-2.jpg","object":"coral","title":"Soft coral peach komodo","artist":"Nhobgood Nick Hobgood","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Soft_coral_peach_komodo.jpg"},{"file":"coral-3.jpg","object":"coral","title":"Coral reef aquarium","artist":"Mantragayatri","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Coral_reef_aquarium.jpg"},{"file":"blue-tit-1.jpg","object":"blue-tit","title":"Eurasian blue tit Lancashire","artist":"Francis Franklin","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Eurasian_blue_tit_Lancashire.jpg"},{"file":"blue-tit-2.jpg","object":"blue-tit","title":"Cyanistes caeruleus 3 Luc Viatour","artist":"Luc Viatour","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Cyanistes_caeruleus_3_Luc_Viatour.jpg"},{"file":"blue-tit-3.jpg","object":"blue-tit","title":"Cyanistes caeruleus sitting on branch","artist":"Martin Kunz","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Cyanistes_caeruleus_sitting_on_branch.jpg"},{"file":"blackbird-1.jpg","object":"blackbird","title":"Common Blackbird","artist":"Andreas Trepte","license":"CC BY-SA 2.5","source":"https://commons.wikimedia.org/wiki/File:Common_Blackbird.jpg"},{"file":"blackbird-2.jpg","object":"blackbird","title":"Common blackbird (Turdus merula) male, young adult","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Common_blackbird_(Turdus_merula)_male,_young_adult.jpg"},{"file":"sparrow-1.jpg","object":"sparrow","title":"Passer domesticus male (15)","artist":"Adamo","license":"CC BY 2.0 de","source":"https://commons.wikimedia.org/wiki/File:Passer_domesticus_male_(15).jpg"},{"file":"sparrow-2.jpg","object":"sparrow","title":"House sparrow male in Prospect Park (53532)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:House_sparrow_male_in_Prospect_Park_(53532).jpg"},{"file":"sparrow-3.jpg","object":"sparrow","title":"House Sparrow, England - May 09","artist":"Diliff","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:House_Sparrow,_England_-_May_09.jpg"},{"file":"starling-1.jpg","object":"starling","title":"Sturnus vulgaris 2","artist":"Emőke Dénes","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Sturnus_vulgaris_2.jpg"},{"file":"starling-2.jpg","object":"starling","title":"Sturnus vulgaris -California-8","artist":"Ingrid Taylar","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Sturnus_vulgaris_-California-8.jpg"},{"file":"starling-3.jpg","object":"starling","title":"European starling in CP (33849)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:European_starling_in_CP_(33849).jpg"},{"file":"magpie-1.jpg","object":"magpie","title":"Pica pica - Compans Caffarelli - 2012-03-16","artist":"Pierre-Selim","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Pica_pica_-_Compans_Caffarelli_-_2012-03-16.jpg"},{"file":"magpie-2.jpg","object":"magpie","title":"Eurasian magpie (Pica pica)","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Eurasian_magpie_(Pica_pica).jpg"},{"file":"crow-1.jpg","object":"crow","title":"Corvus corone -near Canford Cliffs, Poole, England-8","artist":"Ian Kirk from Broadstone, Dorset, UK","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Corvus_corone_-near_Canford_Cliffs,_Poole,_England-8.jpg"},{"file":"crow-2.jpg","object":"crow","title":"Carrion crow (Corvus corone) head","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Carrion_crow_(Corvus_corone)_head.jpg"},{"file":"crow-3.jpg","object":"crow","title":"Corvus corone Bob 20190916 t170115","artist":"Marie-Lan Taÿ Pamart","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Corvus_corone_Bob_20190916_t170115.jpg"},{"file":"pigeon-1.jpg","object":"pigeon","title":"Rock dove - natures pics","artist":"Alan D. Wilson, www.naturespicsonline.com","license":"CC BY-SA 2.5","source":"https://commons.wikimedia.org/wiki/File:Rock_dove_-_natures_pics.jpg"},{"file":"pigeon-2.jpg","object":"pigeon","title":"Common pigeon at Waterlow Park, London 01","artist":"Satdeep Gill","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Common_pigeon_at_Waterlow_Park,_London_01.jpg"},{"file":"pigeon-3.jpg","object":"pigeon","title":"Perching pigeon in Birkenhead Park","artist":"Rodhullandemu","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Perching_pigeon_in_Birkenhead_Park.jpg"},{"file":"seagull-1.jpg","object":"seagull","title":"Seagull July 2014-2","artist":"Alvesgaspar","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Seagull_July_2014-2.jpg"},{"file":"seagull-2.jpg","object":"seagull","title":"Larus argentatus, at Oslo Opera House","artist":"Johannes Østby","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Larus_argentatus,_at_Oslo_Opera_House.jpg"},{"file":"goose-1.jpg","object":"goose","title":"Greylag goose (Anser anser)","artist":"Hobbyfotowiki","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Greylag_goose_(Anser_anser).jpg"},{"file":"goose-2.jpg","object":"goose","title":"Domestic Goose","artist":"JJ Harrison","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Domestic_Goose.jpg"},{"file":"kingfisher-1.jpg","object":"kingfisher","title":"Common kingfisher (Alcedo atthis)","artist":"Vinay bhat","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Common_kingfisher_(Alcedo_atthis).jpg"},{"file":"kingfisher-2.jpg","object":"kingfisher","title":"Common Kingfisher Alcedo atthis","artist":"Andreas Trepte","license":"CC BY-SA 2.5","source":"https://commons.wikimedia.org/wiki/File:Common_Kingfisher_Alcedo_atthis.jpg"},{"file":"kingfisher-3.jpg","object":"kingfisher","title":"Common kingfisher on a branch opening its wings","artist":"Alexis LOURS","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Common_kingfisher_on_a_branch_opening_its_wings.jpg"},{"file":"woodpecker-1.jpg","object":"woodpecker","title":"Dendrocopos major 1 (Martin Mecnarowski)","artist":"Martin Mecnarowski (http://www.photomecan.eu/)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Dendrocopos_major_1_(Martin_Mecnarowski).jpg"},{"file":"woodpecker-2.jpg","object":"woodpecker","title":"European green woodpecker (21737)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:European_green_woodpecker_(21737).jpg"},{"file":"woodpecker-3.jpg","object":"woodpecker","title":"Downy woodpecker in PP (90879)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Downy_woodpecker_in_PP_(90879).jpg"},{"file":"heron-1.jpg","object":"heron","title":"Grey heron (Ardea cinerea)","artist":"Charles J. Sharp","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Grey_heron_(Ardea_cinerea).jpg"},{"file":"heron-2.jpg","object":"heron","title":"Ardea cinerea - Pak Thale","artist":"JJ Harrison (https://www.jjharrison.com.au/)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Ardea_cinerea_-_Pak_Thale.jpg"},{"file":"hummingbird-1.jpg","object":"hummingbird","title":"Anna's hummingbird (41124)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Anna%27s_hummingbird_(41124).jpg"},{"file":"hummingbird-2.jpg","object":"hummingbird","title":"Cinnamon hummingbird (Amazilia rutila) in flight Los Tarrales","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Cinnamon_hummingbird_(Amazilia_rutila)_in_flight_Los_Tarrales.jpg"},{"file":"hummingbird-3.jpg","object":"hummingbird","title":"Volcano hummingbird (Selasphorus flammula) female in flight 2","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Volcano_hummingbird_(Selasphorus_flammula)_female_in_flight_2.jpg"},{"file":"ostrich-1.jpg","object":"ostrich","title":"Struthio camelus - Etosha 2014 (1)","artist":"Yathin S Krishnappa","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Struthio_camelus_-_Etosha_2014_(1).jpg"},{"file":"ostrich-2.jpg","object":"ostrich","title":"Struthio camelus portrait Whipsnade Zoo","artist":"William Warby","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Struthio_camelus_portrait_Whipsnade_Zoo.jpg"},{"file":"ostrich-3.jpg","object":"ostrich","title":"Struthio camelus - male - Rülzheim","artist":"H. Zell","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Struthio_camelus_-_male_-_R%C3%BClzheim.jpg"},{"file":"emu-1.jpg","object":"emu","title":"Emu 1 - Tidbinbilla","artist":"JJ Harrison (https://www.jjharrison.com.au/)","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Emu_1_-_Tidbinbilla.jpg"},{"file":"emu-2.jpg","object":"emu","title":"Emu walking","artist":"Sklmsta","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Emu_walking.JPG"},{"file":"kiwi-1.jpg","object":"kiwi","title":"TeTuatahianui","artist":"Maungatautari Ecological Island Trust","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:TeTuatahianui.jpg"},{"file":"kiwi-2.jpg","object":"kiwi","title":"Apteryx mantelli -Rotorua, North Island, New Zealand-8a","artist":"The.Rohit","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Apteryx_mantelli_-Rotorua,_North_Island,_New_Zealand-8a.jpg"},{"file":"pelican-1.jpg","object":"pelican","title":"Pelecanus occidentalis","artist":"mikebaird","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Pelecanus_occidentalis.jpg"},{"file":"pelican-2.jpg","object":"pelican","title":"Pelecanus occidentalis at Bodega Harbor","artist":"Frank Schulenburg","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Pelecanus_occidentalis_at_Bodega_Harbor.jpg"},{"file":"pelican-3.jpg","object":"pelican","title":"Australian Pelican Kioloa","artist":"Toby Hudson","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Australian_Pelican_Kioloa.jpg"},{"file":"pelican-4.jpg","object":"pelican","title":"Great white pelican (Pelecanus onocrotalus) head","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Great_white_pelican_(Pelecanus_onocrotalus)_head.jpg"},{"file":"stork-1.jpg","object":"stork","title":"Zentbechhofen Störche Nest-20200319-RM-151747","artist":"Ermell","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Zentbechhofen_St%C3%B6rche_Nest-20200319-RM-151747.jpg"},{"file":"stork-2.jpg","object":"stork","title":"Vola Storks 02","artist":"Scotch Mist","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Vola_Storks_02.jpg"},{"file":"stork-3.jpg","object":"stork","title":"Vola Storks 04","artist":"Scotch Mist","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Vola_Storks_04.jpg"},{"file":"vulture-1.jpg","object":"vulture","title":"Griffon vulture takeoff","artist":"Artemy Voikhansky","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Griffon_vulture_takeoff.jpg"},{"file":"vulture-2.jpg","object":"vulture","title":"Gyps rueppellii -Nairobi National Park, Kenya-8-4c","artist":"Gyps_rueppellii_-Nairobi_National_Park,_Kenya-8.jpg: Jorge Láscar from Bogotá, Colombia derivative work: Snowmanradio (talk)","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Gyps_rueppellii_-Nairobi_National_Park,_Kenya-8-4c.jpg"},{"file":"falcon-1.jpg","object":"falcon","title":"Peregrine falcon (Australia)","artist":"Norbert Fischer","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Peregrine_falcon_(Australia).JPG"},{"file":"falcon-2.jpg","object":"falcon","title":"Brown falcon1444","artist":"Benjamint444","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Brown_falcon1444.jpg"},{"file":"turkey-1.jpg","object":"turkey","title":"Wild Turkey","artist":"Malcolm","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Wild_Turkey.jpg"},{"file":"turkey-2.jpg","object":"turkey","title":"Male wild turkey (Meleagris gallopavo) strutting","artist":"Frank Schulenburg","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Male_wild_turkey_(Meleagris_gallopavo)_strutting.jpg"},{"file":"wren-1.jpg","object":"wren","title":"Eurasian wren (Troglodytes troglodytes)","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Eurasian_wren_(Troglodytes_troglodytes).jpg"},{"file":"wren-2.jpg","object":"wren","title":"Eurasian wren 2023 12 31 02","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Eurasian_wren_2023_12_31_02.jpg"},{"file":"wren-3.jpg","object":"wren","title":"Eurasian wren Franconville 04","artist":"Alexis Lours","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Eurasian_wren_Franconville_04.jpg"},{"file":"goldfinch-1.jpg","object":"goldfinch","title":"Carduelis carduelis close up","artist":"Francis C. Franklin","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Carduelis_carduelis_close_up.jpg"},{"file":"goldfinch-2.jpg","object":"goldfinch","title":"European goldfinch (Carduelis carduelis) male","artist":"Charles J. Sharp","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:European_goldfinch_(Carduelis_carduelis)_male.jpg"},{"file":"goldfinch-3.jpg","object":"goldfinch","title":"Carduelis carduelis (2012)","artist":"Pierre Dalous","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Carduelis_carduelis_(2012).jpg"},{"file":"swallow-1.jpg","object":"swallow","title":"Landsvale","artist":"Malene Thyssen","license":"CC BY 2.5","source":"https://commons.wikimedia.org/wiki/File:Landsvale.jpg"},{"file":"swallow-2.jpg","object":"swallow","title":"Barn swallow in Montezuma (14460)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Barn_swallow_in_Montezuma_(14460).jpg"},{"file":"budgie-1.jpg","object":"budgie","title":"Melopsittacus undulatus -Australia-8","artist":"Guillaume PILLET from Cachan, France","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Melopsittacus_undulatus_-Australia-8.jpg"},{"file":"budgie-2.jpg","object":"budgie","title":"Melopsittacus undulatus - Vogelpark Steinen 02","artist":"H. Zell","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Melopsittacus_undulatus_-_Vogelpark_Steinen_02.jpg"},{"file":"cockatoo-1.jpg","object":"cockatoo","title":"Cacatua galerita Tas 2","artist":"JJ Harrison (https://www.jjharrison.com.au/)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Cacatua_galerita_Tas_2.jpg"},{"file":"cockatoo-2.jpg","object":"cockatoo","title":"Major Mitchell Cockatoo 2018","artist":"DILIN","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Major_Mitchell_Cockatoo_2018.jpg"},{"file":"albatross-1.jpg","object":"albatross","title":"Diomedea exulans in flight - SE Tasmania","artist":"JJ Harrison (https://tiny.jjharrison.com.au/t/fCEqOJC1cJUcoIOa)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Diomedea_exulans_in_flight_-_SE_Tasmania.jpg"},{"file":"albatross-2.jpg","object":"albatross","title":"Wandering Albatross- east of the Tasman Peninsula","artist":"JJ Harrison","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Wandering_Albatross-_east_of_the_Tasman_Peninsula.jpg"},{"file":"pheasant-1.jpg","object":"pheasant","title":"Phasianus colchicus 2 tom (Lukasz Lukasik)","artist":"Unknown","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Phasianus_colchicus_2_tom_(Lukasz_Lukasik).jpg"},{"file":"pheasant-2.jpg","object":"pheasant","title":"Common pheasant (Phasianus colchicus) male","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Common_pheasant_(Phasianus_colchicus)_male.jpg"},{"file":"pheasant-3.jpg","object":"pheasant","title":"Common pheasant (Phasianus colchicus) male 2","artist":"Charles J. Sharp","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Common_pheasant_(Phasianus_colchicus)_male_2.jpg"},{"file":"jay-1.jpg","object":"jay","title":"Garrulus glandarius 1 Luc Viatour","artist":"Luc Viatour","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Garrulus_glandarius_1_Luc_Viatour.jpg"},{"file":"jay-2.jpg","object":"jay","title":"Garrulus glandarius - Eurasian Jay 01","artist":"Zeynel Cebeci","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Garrulus_glandarius_-_Eurasian_Jay_01.jpg"},{"file":"bullfinch-1.jpg","object":"bullfinch","title":"Bullfinch male","artist":"Francis Franklin","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Bullfinch_male.jpg"},{"file":"bullfinch-2.jpg","object":"bullfinch","title":"Bullfinch in Hampshire","artist":"Andy Morffew","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Bullfinch_in_Hampshire.jpg"},{"file":"canary-1.jpg","object":"canary","title":"Serinus canaria -Parque Rural del Nublo, Gran Canaria, Spain -male-8a","artist":"Juan Emilio","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Serinus_canaria_-Parque_Rural_del_Nublo,_Gran_Canaria,_Spain_-male-8a.jpg"},{"file":"canary-2.jpg","object":"canary","title":"2 canaries (serinus canaria)","artist":"Yavor Momchilov Uzunov (talk)","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:2_canaries_(serinus_canaria).jpg"},{"file":"hawk-1.jpg","object":"hawk","title":"Red-tailed hawk (44371)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Red-tailed_hawk_(44371).jpg"},{"file":"hawk-2.jpg","object":"hawk","title":"Cooper's hawk in Prospect Park (22513)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Cooper%27s_hawk_in_Prospect_Park_(22513).jpg"},{"file":"hawk-3.jpg","object":"hawk","title":"Red-tailed hawk (23114)","artist":"Rhododendrites","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Red-tailed_hawk_(23114).jpg"},{"file":"kookaburra-1.jpg","object":"kookaburra","title":"Dacelo novaeguineae waterworks","artist":"JJ Harrison (https://www.jjharrison.com.au/)","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Dacelo_novaeguineae_waterworks.jpg"},{"file":"kookaburra-2.jpg","object":"kookaburra","title":"Kookaburra Perth","artist":"Shea Walsh","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Kookaburra_Perth.jpg"},{"file":"chaffinch-1.jpg","object":"chaffinch","title":"Fringilla coelebs chaffinch male edit2","artist":"MichaelMaggs – Edited (sharpened, down-sampled, contrast corrected, noise removed) by: Arad","license":"CC BY-SA 2.5","source":"https://commons.wikimedia.org/wiki/File:Fringilla_coelebs_chaffinch_male_edit2.jpg"},{"file":"chaffinch-2.jpg","object":"chaffinch","title":"Male Chaffinch - Fringilla coelebs","artist":"caroline legg","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Male_Chaffinch_-_Fringilla_coelebs.jpg"},{"file":"chaffinch-3.jpg","object":"chaffinch","title":"Chaffinch (Fringilla coelebs) male","artist":"Charles J. Sharp","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Chaffinch_(Fringilla_coelebs)_male.jpg"},{"file":"raven-1.jpg","object":"raven","title":"Corvus corax (NPS)","artist":"National Park Service","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Corvus_corax_(NPS).jpg"},{"file":"raven-2.jpg","object":"raven","title":"Jubilee and Munin, Ravens, Tower of London 2016-04-30","artist":"Colin","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Jubilee_and_Munin,_Ravens,_Tower_of_London_2016-04-30.jpg"}]`),Je={photos:Ge},H=Je.photos.filter(e=>Ee.includes(e.object)),A={};var se;for(const e of H)(A[se=e.object]??(A[se]=[])).push(e.file);function R(e){return`./photos/${e}`}class Oe{constructor(i=!1){M(this,"ctx",null);this.muted=i}unlock(){if(!this.ctx){const i=window.AudioContext??window.webkitAudioContext;if(!i)return;this.ctx=new i}this.ctx.state==="suspended"&&this.ctx.resume()}tone(i,t,l,o="sine",a=.18){if(this.muted||!this.ctx)return;const n=this.ctx.currentTime+t,f=this.ctx.createOscillator(),d=this.ctx.createGain();f.type=o,f.frequency.setValueAtTime(i,n),d.gain.setValueAtTime(1e-4,n),d.gain.exponentialRampToValueAtTime(a,n+.03),d.gain.exponentialRampToValueAtTime(1e-4,n+l),f.connect(d).connect(this.ctx.destination),f.start(n),f.stop(n+l+.05)}flip(){this.tone(520,0,.18,"triangle",.12),this.tone(780,.05,.2,"triangle",.08)}match(){[523,659,784,1047].forEach((i,t)=>this.tone(i,t*.11,.5,"triangle",.14))}mismatch(){this.tone(330,0,.3,"sine",.12),this.tone(262,.18,.4,"sine",.12)}tap(){this.tone(660,0,.12,"sine",.1)}win(){const i=[523,587,659,784,659,784,1047];i.forEach((t,l)=>this.tone(t,l*.16,.45,"triangle",.15)),i.forEach((t,l)=>this.tone(t/2,l*.16,.45,"sine",.08))}say(i){if(!(this.muted||!("speechSynthesis"in window)))try{speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(i);t.rate=.85,t.pitch=1.15,speechSynthesis.speak(t)}catch{}}}const oe="planet-pairs:v1",re=200;function Ie(){return{version:1,settings:{muted:!1},current:null,history:[]}}function Ve(e){const i=e;return!!i&&i.version===1&&typeof i.settings=="object"&&Array.isArray(i.history)&&(i.current===null||Array.isArray(i.current?.cards))}class We{constructor(i=ze()){M(this,"data");this.storage=i,this.data=this.load()}load(){try{const i=this.storage?.getItem(oe);if(i){const t=JSON.parse(i);if(Ve(t))return t}}catch{}return Ie()}save(){try{this.storage?.setItem(oe,JSON.stringify(this.data))}catch{}}setCurrent(i){this.data.current=i,this.save()}recordWin(i,t=Date.now()){this.data.history.push({size:i.size,theme:i.theme,mode:i.mode,objects:[...i.matched],flips:i.flips,startedAt:i.startedAt,finishedAt:t}),this.data.history.length>re&&this.data.history.splice(0,this.data.history.length-re),this.data.current=null,this.save()}setMuted(i){this.data.settings.muted=i,this.save()}}function ze(){try{return typeof localStorage>"u"?null:localStorage}catch{return null}}const L={splash:2400,flip:650,lookAtMatch:450,lookAtMismatch:1400,celebrate:600,fly:950,winButtons:3600},W=1.25;class Ue{constructor(i){M(this,"store",new We);M(this,"sound",new Oe(this.store.data.settings.muted));M(this,"screen",null);M(this,"game",null);M(this,"wantFullscreen",!1);this.root=i;for(const t of["pointerdown","pointerup","touchend"])window.addEventListener(t,()=>this.sound.unlock(),{capture:!0});window.addEventListener("pointerup",()=>{this.wantFullscreen&&e1(),this.wantFullscreen=!1},{capture:!0}),window.addEventListener("resize",()=>this.game?.layout())}start(){this.showSplash()}show(i){const t=this.screen;this.screen=i,i.classList.add("screen","entering"),this.root.append(i),requestAnimationFrame(()=>requestAnimationFrame(()=>i.classList.remove("entering"))),t&&(t.classList.add("leaving"),setTimeout(()=>t.remove(),500))}showSplash(){const i=(o,a,n,f)=>`
      <div class="orbit" style="--r:${a}vmin;--dur:${n}s;--size:${f}vmin">
        <div class="orbiter">${D(o)}</div>
      </div>`,t=Pe(`
      <div class="splash">
        <div class="solar">
          ${i("earth",22,7,9)}
          ${i("saturn",34,11,12)}
          ${i("moon",13,5,6)}
          <div class="splash-sun">${D("sun")}</div>
        </div>
        <h1 class="title">Planet Pairs</h1>
      </div>`);this.show(t),Promise.all([S(L.splash),Xe()]).then(()=>this.showSizeMenu())}header(i){const t=p("div",{class:"topbar"});if(i){const n=p("button",{class:"icon-btn","aria-label":"Back"});n.innerHTML=$.back,x(n,()=>{this.sound.tap(),i()}),t.append(n)}else t.append(p("span"));const l=p("div",{class:"topbar-right"}),o=p("button",{class:"icon-btn","aria-label":"Sound on or off"}),a=()=>o.innerHTML=this.sound.muted?$.soundOff:$.soundOn;if(a(),x(o,()=>{this.sound.muted=!this.sound.muted,this.store.setMuted(this.sound.muted),a(),this.sound.tap()}),l.append(o),!i){const n=p("button",{class:"icon-btn","aria-label":"Picture credits"});n.innerHTML=$.info,x(n,()=>this.showCredits()),l.append(n)}return t.append(l),t}showSizeMenu(){this.game?.destroy(),this.game=null;const i=p("div",{class:"menu"},this.header());i.append(p("h1",{class:"title small"},"Planet Pairs"));const t=p("div",{class:"choices"}),l=this.store.data.current;if(l&&!pe(l)){const o=p("button",{class:"choice resume","aria-label":"Carry on playing"});o.innerHTML=`<span class="choice-icon play">${$.play}</span><span class="choice-label">Carry on</span>`,x(o,()=>{this.sound.tap(),this.startGame(He(l))}),t.append(o)}for(const o of Ne){const a=p("button",{class:"choice size","aria-label":`${o} cards`}),n=V(o,400,300,8,W),f=p("span",{class:"mini-grid",style:`--cols:${n.cols};--rows:${n.rows}`});for(let d=0;d<o;d++)f.append(p("span",{class:"mini-card"}));a.append(f,p("span",{class:"choice-label big-number"},String(o))),x(a,()=>{this.sound.tap(),this.showModeMenu(o)}),t.append(a)}i.append(t),this.show(i)}showModeMenu(i){const t=p("div",{class:"menu"},this.header(()=>this.showSizeMenu()));t.append(p("div",{class:"menu-spacer"}));const l=p("div",{class:"choices decks"});for(const o of["cartoon","photo","sums"])for(const a of Ye)fe(a).includes(o)&&l.append(this.deckButton(i,a,o));t.append(l),this.show(t)}deckButton(i,t,l){const{name:o,sample:a}=Te[t],n=De(t,l,i,A),f={cartoon:" cartoons",photo:" photos",sums:""}[l],d=p("button",{class:`choice mode mode-${l}${n?"":" disabled"}`,"aria-label":`${o}${f}`,"aria-disabled":!n});let m;if(l==="sums")m=`<span class="mode-pic" style="background:${B[a].colour}">${z("3+4")}</span>`;else if(l==="cartoon")m=`<span class="mode-pic" style="background:${B[a].colour}">${D(a)}</span>`;else{const u=A[a]?.[0]??E[t].map(k=>A[k]?.[0]).find(Boolean);m=`<span class="mode-pic photo">${u?`<img src="${R(u)}" alt="">`:""}</span>`}return d.innerHTML=`${m}<span class="choice-label">${o}</span>`,x(d,()=>{n&&(this.sound.tap(),this.startGame(le(i,t,l,A)))}),d}showCredits(){const i=p("div",{class:"menu credits"},this.header(()=>this.showSizeMenu())),t=p("div",{class:"credits-body"});if(t.append(p("h2",{},"Pictures"),p("p",{},"The cartoon pictures were drawn for Planet Pairs.")),H.length){const l=p("ul");for(const o of H){const a=p("li");a.innerHTML=`<img src="${R(o.file)}" alt=""><span><strong>${Y(B[o.object].name)}</strong>: ${Y(o.title)}<br>${Y(o.artist)} · ${Y(o.license)}<br><small>${Y(o.source)}</small></span>`,l.append(a)}t.append(l)}i.append(t),this.show(i)}startGame(i){this.store.setCurrent(i),this.wantFullscreen=!0;const t=new Ke(i,this.store,this.sound,{home:()=>this.showSizeMenu(),replay:()=>this.startGame(le(i.size,i.theme,i.mode,A))});this.game?.destroy(),this.game=t,this.show(t.el),requestAnimationFrame(()=>t.layout())}}class Ke{constructor(i,t,l,o){M(this,"el");M(this,"board");M(this,"tray");M(this,"slots",[]);M(this,"cardEls",new Map);M(this,"_busy",!1);M(this,"alive",!0);this.game=i,this.store=t,this.sound=l,this.actions=o,this.el=p("div",{class:`game mode-${i.mode}`}),this.board=p("div",{class:"board"}),this.tray=p("div",{class:"tray"});for(let a=0;a<i.size/2;a++){const n=p("div",{class:"slot"});this.slots.push(n),this.tray.append(n)}for(const a of i.cards){const n=this.cardEl(a);this.cardEls.set(a.id,n),this.board.append(n)}i.matched.forEach((a,n)=>this.slots[n].append(this.stackEl(a))),this.el.append(this.homeButton(),p("div",{class:"play-area"},this.board,this.tray))}get busy(){return this._busy}set busy(i){this._busy=i,this.board.classList.toggle("busy",i)}destroy(){this.alive=!1}layout(){if(!this.alive)return;const i=innerWidth>=innerHeight;this.el.classList.toggle("landscape",i),this.el.classList.toggle("portrait",!i);const t=ae(this.board),l=Math.max(10,Math.min(t.width,t.height)*.03),o=V(this.game.size,t.width,t.height,l,W);this.board.style.setProperty("--cols",String(o.cols)),this.board.style.setProperty("--gap",`${l}px`),this.board.style.setProperty("--card-w",`${o.width}px`);const a=ae(this.tray),n=Math.max(6,l*.6),f=V(this.slots.length,a.width,a.height,n*1.6,W),d=Math.min(f.width/1.12,o.width*.8);this.tray.style.setProperty("--cols",String(f.cols)),this.tray.style.setProperty("--gap",`${n}px`),this.tray.style.setProperty("--slot-w",`${d}px`)}homeButton(){const i=p("button",{class:"hold-home","aria-label":"Hold to go home"});i.innerHTML=`${$.home}<svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21"/></svg>`;let t=0;const l=()=>{clearTimeout(t),i.classList.remove("holding")};return i.addEventListener("pointerdown",o=>{o.isPrimary&&(o.preventDefault(),i.setPointerCapture?.(o.pointerId),i.classList.add("holding"),t=window.setTimeout(()=>{l(),this.sound.tap(),this.actions.home()},1e3))}),i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("click",o=>{o.detail===0&&this.actions.home()}),i}faceEl(i,t=!1){const l=B[i.objectId],o=p("div",{class:"face front"});return this.game.mode==="sums"?(o.classList.add("sums"),o.style.background=l.colour,o.innerHTML=z(i.image),t&&i.image!==i.objectId&&o.append(p("span",{class:"label"},`= ${l.name}`)),o):(this.game.mode==="photo"?(o.classList.add("photo"),this.game.theme!=="space"&&o.classList.add("fill"),o.append(p("img",{src:R(i.image),alt:l.name,draggable:"false"}))):(o.style.background=l.colour,o.innerHTML=D(i.objectId)),o.append(p("span",{class:"label"},l.name)),o)}cardEl(i){const t=p("button",{class:`card ${i.state}`,"data-id":i.id,"data-object":i.objectId,"aria-label":"Card"}),l=p("div",{class:"face back"});return l.innerHTML=`<span class="back-star">${$.star}</span>`,t.append(p("div",{class:"card-inner"},l,this.faceEl(i))),x(t,()=>void this.tapCard(i.id)),t}stackEl(i){const t=p("div",{class:"stack","data-object":i});for(const l of Re(this.game,i))t.append(p("div",{class:"stack-card"},this.faceEl(l,!0)));return t}setState(i){const t=this.cardEls.get(i.id);t.classList.remove("down","up","matched"),t.classList.add(i.state);const l=this.game.mode==="sums"?i.image:B[i.objectId].name;t.setAttribute("aria-label",i.state==="down"?"Card":l)}async tapCard(i){if(this.busy||!this.alive)return;const t=qe(this.game,i);if(t==="ignored")return;const l=this.game.cards.find(a=>a.id===i);if(this.setState(l),this.sound.flip(),this.store.setCurrent(this.game),t==="first")return;this.busy=!0;const o=this.game.flipped.map(a=>this.game.cards.find(n=>n.id===a));if(t==="match"){if(await S(L.flip+L.lookAtMatch),!this.alive||(this.sound.match(),o.forEach(n=>this.cardEls.get(n.id).classList.add("celebrate")),await S(L.celebrate),!this.alive))return;const a=I(this.game);if(o.forEach(n=>this.setState(n)),this.sound.say(B[a].name),this.store.setCurrent(this.game),await this.flyToTray(o,a),!this.alive)return;pe(this.game)&&(this.store.recordWin(this.game),await this.celebrateWin())}else{if(await S(L.flip+L.lookAtMismatch),!this.alive)return;this.sound.mismatch(),I(this.game),o.forEach(a=>this.setState(a)),this.store.setCurrent(this.game),await S(L.flip)}this.busy=!1}async flyToTray(i,t){const l=this.slots[this.game.matched.length-1],o=this.stackEl(t);o.style.visibility="hidden",l.append(o);const a=[...o.children].map(f=>f.getBoundingClientRect()),n=i.map((f,d)=>{const m=this.cardEls.get(f.id),u=m.getBoundingClientRect(),k=a[d],C=this.faceEl(f);C.classList.add("flying"),Object.assign(C.style,{left:`${u.left}px`,top:`${u.top}px`,width:`${u.width}px`,height:`${u.height}px`}),C.style.setProperty("--card-w",`${u.width}px`),document.body.append(C),m.classList.remove("celebrate"),m.classList.add("gone");const w=k.left-u.left,b=k.top-u.top,Z=k.width/u.width;return C.animate([{transform:"translate(0,0) scale(1) rotate(0deg)"},{transform:`translate(${w*.45}px, ${b*.45-u.height*.35}px) scale(${(1+Z)/2+.15}) rotate(${d?8:-8}deg)`,offset:.45},{transform:`translate(${w}px, ${b}px) scale(${Z}) rotate(${d?4:-3}deg)`}],{duration:ve()?1:L.fly,delay:d*120,easing:"cubic-bezier(.45,.05,.35,1)",fill:"forwards"}).finished.finally(()=>C.remove())});await Promise.all(n),o.style.visibility="",o.classList.add("landed")}async celebrateWin(){if(await S(500),!this.alive)return;this.sound.win(),this.sound.say("Well done!");const i=p("div",{class:"win"}),t=p("div",{class:"stars"});for(let f=0;f<28;f++){const d=p("span",{class:"falling-star",style:`--x:${Math.random()*100}vw;--d:${2.5+Math.random()*2.5}s;--delay:${Math.random()*2}s;--hue:${Math.floor(Math.random()*360)}`});d.innerHTML=$.star,t.append(d)}const l=p("div",{class:"dancers"});this.game.matched.forEach((f,d)=>{const m=p("div",{class:"dancer",style:`--i:${d}`},this.stackEl(f));l.append(m)});const o=p("div",{class:"win-buttons"}),a=p("button",{class:"big-btn again","aria-label":"Play again"});a.innerHTML=$.replay;const n=p("button",{class:"big-btn home","aria-label":"Main menu"});n.innerHTML=$.home,x(a,()=>{this.sound.tap(),this.actions.replay()}),x(n,()=>{this.sound.tap(),this.actions.home()}),o.append(a,n),i.append(t,l,o),this.el.append(i),this.tray.classList.add("emptied"),await S(L.winButtons),this.alive&&o.classList.add("shown")}}function Xe(){const e=H.map(i=>new Promise(t=>{const l=new Image;l.onload=l.onerror=()=>t(),l.src=R(i.file)}));return Promise.race([Promise.all(e),S(6e3)])}function e1(){if(navigator.standalone||matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches)return;const i=document.documentElement;try{if(document.fullscreenElement)return;i.requestFullscreen?i.requestFullscreen().catch(()=>{}):i.webkitRequestFullscreen?.()}catch{}}function ae(e){const i=getComputedStyle(e),t=l=>parseFloat(l)||0;return{width:e.clientWidth-t(i.paddingLeft)-t(i.paddingRight),height:e.clientHeight-t(i.paddingTop)-t(i.paddingBottom)}}function Y(e){return e.replace(/[&<>"']/g,i=>`&#${i.charCodeAt(0)};`)}for(const e of["gesturestart","gesturechange","gestureend"])document.addEventListener(e,i=>i.preventDefault());document.addEventListener("touchmove",e=>{e.target.closest?.(".credits-body")||e.preventDefault()},{passive:!1});document.addEventListener("contextmenu",e=>e.preventDefault());new Ue(document.getElementById("app")).start();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});

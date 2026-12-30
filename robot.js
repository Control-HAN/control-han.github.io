// Two independent arms exchange a component through a shared transfer station.
// The motion is an illustrative kinematic sequence, not recorded experimental data.
(() => {
  const scene = document.getElementById("arm");
  const toggle = document.querySelector(".animation");
  const samples = (n,fn) => Array.from({length:n},(_,i) => fn(i)).join("");
  const gradient = (id,colors,y=false) =>
    '<linearGradient id="'+id+'" '+(y ? 'x2="0%" y2="100%"' : '')+'>' +
    colors.map(([p,c]) => '<stop offset="'+p+'%" stop-color="#'+c+'"/>').join("") + '</linearGradient>';
  const gradients = [
    gradient("panel", [[0,"84919f"],[5,"ccd2d9"],[19,"ffffff"],[42,"f9fafb"],[68,"e3e8ee"],[90,"adb7c2"],[100,"7f8a96"]],true),
    gradient("upper", [[0,"8c98a5"],[6,"c9d2db"],[24,"eff2f5"],[53,"fff"],[83,"e6eaee"],[96,"b4bdc6"],[100,"99a5b0"]],true),
    gradient("dark", [[0,"101a23"],[20,"344452"],[46,"45535e"],[64,"25313b"],[90,"101721"],[100,"25303a"]],true),
    gradient("black", [[0,"121923"],[20,"414b53"],[49,"293843"],[85,"101620"],[100,"36424d"]]),
    gradient("body", [[0,"8995a0"],[7,"c5cdd5"],[23,"f7fafc"],[42,"ffffff"],[64,"edf1f5"],[88,"bec8d1"],[98,"87939e"],[100,"a8b3bc"]]),
    gradient("metal", [[0,"576171"],[12,"a9b6c2"],[27,"f4f9fe"],[32,"b6bfc8"],[67,"88949e"],[82,"d1dbe4"],[100,"435362"]]),
    gradient("edge", [[0,"f6fbff"],[50,"b4c0ca"],[94,"717d89"],[100,"8f9aaa"]],true),
    gradient("component", [[0,"263f73"],[44,"0b1e43"],[100,"10295b"]]),
    gradient("bench", [[0,"f4f7fb"],[30,"dce2e9"],[89,"b2bfcd"],[100,"8193a5"]],true),
  ].join("");
  function joint(x,y,r) {
    const screws = samples(6,i => '<circle transform="rotate('+i*60+')" cy="-23" r="1.5" fill="#70808d" stroke="#f0f3f5" stroke-width=".6"/>');
    return '<g transform="translate('+x+' '+y+') scale('+r/38+')">' +
      '<circle cx="2" cy="3" r="39" fill="url(#dark)"/><circle r="38" fill="url(#edge)" stroke="#8c98a5"/>' +
      '<circle r="35" fill="url(#panel)"/><circle r="28.5" fill="url(#dark)"/><circle r="26" fill="url(#edge)"/>' +
      '<circle r="25" fill="url(#panel)"/>'+screws+'<circle r="19.5" fill="url(#black)"/><circle r="17" fill="#1f2a35" stroke="#697a89" stroke-width="1"/>' +
      '<circle r="14.5" fill="none" stroke="#b6c6d9" stroke-width="3.6"/><circle r="14.5" stroke="currentColor" stroke-width="3" fill="none" stroke-dasharray="67 26" transform="rotate(140)"/>' +
      '<circle r="9" fill="url(#dark)"/><path d="M-3-2L0-4L3-2V2L0 4L-3 2Z" fill="#14202a"/></g>';
  }
  const grid = samples(35,i => '<path d="M'+(525+(i-17)*28)+' 201L'+(525+(i-17)*93)+' 416"/>') +
    samples(10,i => '<path d="M0 '+(204+1.82*i*i+4*i)+'H1050"/>');
  const jaw = `
    <path d="M-14 79h15v10l-1 4v20h-7l-7-17z" fill="url(#dark)" stroke="#172332"/>
    <path d="M-10 83v12l5 13" stroke="#9aabba" stroke-width="1.5" fill="none"/>
    <path d="M-2 98v14" stroke="#607894" stroke-width="2.6"/>
    <circle cx="-6.5" cy="85" r="2" fill="#b6c4cf"/>`;
  function arm(side,mirror,color) {
    return `<g color="${color}" transform="${mirror ? 'translate(1050 0) scale(-1 1)' : 'translate(0 0)'}">
    <g transform="translate(166 345)">
      <path d="M-69-6v10a69 12 0 0 0 138 0V-6Z" fill="url(#black)"/>
      <ellipse cy="-6" rx="69" ry="12" fill="#77838d"/>
      <ellipse cy="-7" rx="67" ry="11" fill="url(#metal)"/>
      <path d="M-59-21l-5 13c0 15 128 15 128 0l-5-13Z" fill="url(#body)" stroke="#9dabb7" stroke-width=".6"/>
      <path d="M-59-21q4-21 23-37h72q19 16 23 37c-3 12-115 12-118 0" fill="url(#body)"/>
      <path d="M-59-21c5 12 113 12 118 0" stroke="#818e9c" fill="none"/>
      <path d="M-43-50v13c0 9 86 9 86 0v-13" fill="url(#black)"/>
      <path d="M-43-41c0 9 86 9 86 0" fill="none" stroke="currentColor" stroke-width="5"/>
      <path d="M-46-86a46 44 0 0 1 92 0v34c0 12-92 12-92 0Z" fill="url(#body)" stroke="#bac4cc"/>
    </g>
    <g id="${side}-upper-arm">
      <path d="M-3-35H165V35H-3Z" fill="url(#dark)"/>
      <path d="M8-37Q24-38 48-33L135-29Q151-28 166-31L168 30Q146 28 129 30L47 34Q17 41 8 38Z" fill="url(#upper)" stroke="#adb7c1"/>
      <path d="M50-32l8 6h69l4-3M48 33l9-5h72l4 2" stroke="#8696a4" opacity=".6" fill="none"/>
      <path d="M75 21h48M68 17h55" stroke="#9faebb" stroke-width="1.4" opacity=".8"/>
      <path d="M151-30v60M146-29v58" stroke="#2c3945" stroke-width="2"/>
      <text x="95" y="6" text-anchor="middle" font-family="Arial,sans-serif" letter-spacing="2" font-size="14" font-weight="bold" fill="currentColor" transform="${mirror ? 'translate(190 0) scale(-1 1)' : ''}">DSCL</text>
    </g>
    ${joint(166,258,42)}
    <g id="${side}-forearm">
      <path d="M3-31H65V31H3Z" fill="url(#dark)"/>
      <path d="M34-30h10v60H34Z" fill="url(#panel)"/>
      <path d="M52-30Q65-33 86-30L172-24Q185-23 198-25V25Q182 23 172 24L86 30Q65 33 52 30Z" fill="url(#panel)" stroke="#a6b3bf"/>
      <path d="M58-30v60m119-53v46" stroke="#91a0aa" stroke-width="1.2" opacity=".67"/>
      <path d="M78-25l79 5" stroke="#fff" stroke-width="2" opacity=".72"/>
      <path d="M181-24h16v48h-16Z" fill="url(#dark)"/>
      <path d="M188-24v48" stroke="currentColor" stroke-width="7"/>
    </g>
    <g id="${side}-elbow">${joint(0,0,37)}</g>
    <g id="${side}-hand">
      <path d="M0-23h35q39 4 39 39v14H24L2 22Z" fill="url(#panel)" stroke="#9eacba"/>
      <path d="M27 5h44v36H27Z" fill="url(#black)"/>
      <path d="M23 3q0-9 10-9h32q10 0 10 9v23c-7 6-46 6-52 0Z" fill="url(#body)" stroke="#a4b0b9"/>
      <path d="M26 34h46v11H26Z" fill="url(#metal)"/>
      <path d="M29 46h40v10H29Z" fill="url(#black)"/>
      <rect x="10" y="54" width="78" height="26" rx="5" fill="url(#dark)"/>
      <rect x="14" y="58" width="70" height="16" rx="2" fill="#303b47" stroke="#74838e" stroke-width=".7"/>
      <g fill="#a8b5bf"><circle cx="30" cy="66" r="2"/><circle cx="68" cy="66" r="2"/></g>
      <rect x="43" y="64" width="12" height="3" rx="1.5" fill="#a3d6ff"/>
      <g id="${side}-grip-a">${jaw}</g>
      <g id="${side}-grip-b">${jaw}</g>
      ${joint(0,0,28)}
    </g></g>`;
  }

  function station(x,color) {
    return `<g transform="translate(${x} 327)">
      <path d="M-31-6H31l8 8H-39z" fill="#c6d0de" stroke="#9baaba"/>
      <path d="M-39 2h78v3h-78Z" fill="#697b94"/>
      <path d="M-34 14h68" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
      <path d="M-30-5h6m48 0h6" stroke="white" stroke-width="1.2"/>
    </g>`;
  }
  scene.innerHTML = `
    <defs>
      ${gradients}
      <radialGradient id="floor" cx="50%" cy="67%" r="53%">
        <stop stop-color="white"/><stop offset="58%" stop-color="white" stop-opacity=".84"/><stop offset="100%" stop-color="white" stop-opacity="0"/>
      </radialGradient>
      <mask id="fade"><rect y="209" width="1050" height="196" fill="url(#floor)"/></mask>
      <radialGradient id="shade"><stop stop-color="#152334" stop-opacity=".33"/><stop offset="100%" stop-color="#263b51" stop-opacity="0"/></radialGradient>
      <filter id="blur" x="-60%" y="-70%" width="220%" height="240%"><feGaussianBlur stdDeviation="6"/></filter>
    </defs>
    <g mask="url(#fade)" fill="none" stroke="#9caabc" stroke-width="1" opacity=".53">${grid}</g>
    <g filter="url(#blur)" stroke="#263c51" stroke-width="38" stroke-linejoin="round" fill="none" opacity=".08">
      <path id="left-shadow"/><path id="right-shadow" transform="translate(1050 0) scale(-1 1)"/>
    </g>
    <ellipse cx="166" cy="351" rx="128" ry="27" fill="url(#shade)"/>
    <ellipse cx="884" cy="351" rx="128" ry="27" fill="url(#shade)"/>
    <ellipse cx="525" cy="356" rx="300" ry="20" fill="url(#shade)" opacity=".65"/>
    <path d="M274 336H776v14q0 4-5 4H279q-5 0-5-4Z" fill="url(#bench)" stroke="#90a0b4"/>
    <path d="M274 335l18-17h466l18 17v2H274Z" fill="#edf1f5" stroke="#bdc9d5"/>
    <path d="M279 349h492" stroke="#9badbd"/>
    <path d="M297 355h53m350 0h53" stroke="#263b51" stroke-width="4"/>
    ${station(352,"#000080")}${station(525,"#0b1e43")}${station(698,"#36678f")}
    <ellipse id="component-shadow" cy="328" rx="30" ry="5" fill="url(#shade)"/>
    <g id="piece">
      <rect x="-18" y="-11" width="36" height="28" rx="2.5" fill="url(#component)" stroke="#061730"/>
      <path d="M-18-10l5-6h26l5 6Z" fill="#708fb2" stroke="#2a4164"/>
      <path d="M-16-9h32M-13 14h26" stroke="#58769e"/>
      <circle r="8" cy="3" stroke="#d5e5f4" stroke-width="2" fill="#0b1e43"/>
      <circle r="4" cy="3" fill="#7292b6"/>
      <path d="M0-3V9M-6 3H6" stroke="#c4d9f3" stroke-width="1.5"/>
    </g>
    ${arm("left",false,"#000080")}
    ${arm("right",true,"#36678f")}`;
  const find = name => scene.querySelector("#"+name);
  const place = (name,x,y,a=0) => find(name).setAttribute("transform",
    "translate("+x+" "+y+") rotate("+a*180/Math.PI+")");
  // Joint angles for the two rigid links. The wrist stays upright while the grip opens.
  function pose(side, x, y, aperture) {
    const wx=x-49, wy=y-105, dx=wx-166, dy=wy-258, distance=Math.hypot(dx,dy);
    const q=Math.atan2(dy,dx)-Math.acos((distance*distance+185*185-222*222)/(2*distance*185));
    const ex=166+185*Math.cos(q), ey=258+185*Math.sin(q);
    place(side+"-upper-arm",166,258,q);
    place(side+"-forearm",ex,ey,Math.atan2(wy-ey,wx-ex));
    place(side+"-elbow",ex,ey);
    place(side+"-hand",wx,wy);
    place(side+"-grip-a",49-aperture,0);
    find(side+"-grip-b").setAttribute("transform","translate("+(49+aperture)+" 0) scale(-1 1)");
    find(side+"-shadow").setAttribute("d","M166 346L"+(ex+50)+" 300L"+(wx+37)+" 319");
  }
  // Quintic time scaling gives zero acceleration and velocity at each contact.
  const duration=7.2;
  function render(time) {
    const reverse=time>=duration, t=time%duration;
    const s=(start,end) => {
      const u=Math.max(0,Math.min(1,(t-start)/(end-start)));
      return u*u*u*(10+u*(-15+6*u));
    };
    // Both arms are described in their own local frame, positive x toward the center.
    const ax=352+173*s(1.23,2.17)-133*s(3.01,3.86);
    const ay=310-68*(1-s(0,.6))-84*(s(.85,1.49)-s(1.91,2.55))-76*s(2.82,3.47);
    const ag=26-8*(s(.6,.85)-s(2.55,2.82));
    // The receiver enters only as the first tool clears the middle station.
    const bx=392+133*s(3.52,4.07)-173*s(4.96,5.90);
    const by=310-76*(1-s(3.95,4.41))-84*(s(4.66,5.22)-s(5.64,6.2))-68*s(6.48,7.08);
    const bg=26-8*(s(4.41,4.66)-s(6.2,6.48));
    pose(reverse?"right":"left",ax,ay,ag);
    pose(reverse?"left":"right",bx,by,bg);
    // The component travels rigidly with the closed tool and rests on a pad otherwise.
    const [x,y]=t<.85 ? [352,310] : t<2.55 ? [ax,ay] : t<4.66 ? [525,310] :
                t<6.2 ? [1050-bx,by] : [698,310];
    const worldX=reverse ? 1050-x : x;
    place("piece",worldX,y);
    const shadow=find("component-shadow");
    shadow.setAttribute("cx",worldX);
    shadow.setAttribute("opacity",.32+.65*(y-226)/84);
    shadow.setAttribute("rx",30+(310-y)*.18);
  }
  let t=1.76, previous=0, frame=0, visible=true;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let paused=reduced.matches;
  function step(now) {
    if (previous) t=(t+Math.min(75,now-previous)/1000)%(2*duration);
    previous=now;
    render(t);
    frame=requestAnimationFrame(step);
  }
  function sync() {
    cancelAnimationFrame(frame);
    previous=0;
    if (visible && !paused && !document.hidden) frame=requestAnimationFrame(step);
    toggle.title=paused ? "Play animation" : "Pause animation";
    toggle.setAttribute("aria-label",toggle.title);
    toggle.querySelector("path").setAttribute("d",paused ? "M5 2l12 8-12 8z" : "M5 3h3v14H5zm7 0h3v14h-3z");
  }
  toggle.addEventListener("click",()=>{paused=!paused;sync();});
  reduced.addEventListener("change",()=>{paused=reduced.matches;sync();});
  document.addEventListener("visibilitychange",sync);
  new IntersectionObserver(([entry])=>{ visible=entry.isIntersecting;sync(); }).observe(scene);
  toggle.hidden=false;
  render(t);
  sync();
})();

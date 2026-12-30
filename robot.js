// An original planar arm. Two-link inverse kinematics keeps the tool on a figure eight.
(() => {
  const scene = document.getElementById("arm");
  const toggle = document.querySelector(".animation");
  const tau = 2 * Math.PI;
  const pt = t => [645 + 133 * Math.sin(t), 300 + 28 * Math.sin(2*t)];
  const samples = (n,fn) => Array.from({length:n},(_,i) => fn(i)).join("");
  const line = (t,n,step) => "M" + samples(n,i => pt(t+i*step).map(x=>x.toFixed(2)).join(" ")+" ");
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
  ].join("");
  function joint(x,y,r) {
    const screws = samples(6,i => '<circle transform="rotate('+i*60+')" cy="-23" r="1.5" fill="#70808d" stroke="#f0f3f5" stroke-width=".6"/>');
    return '<g transform="translate('+x+' '+y+') scale('+r/38+')">' +
      '<circle cx="2" cy="3" r="39" fill="url(#dark)"/><circle r="38" fill="url(#edge)" stroke="#8c98a5"/>' +
      '<circle r="35" fill="url(#panel)"/><circle r="28.5" fill="url(#dark)"/><circle r="26" fill="url(#edge)"/>' +
      '<circle r="25" fill="url(#panel)"/>'+screws+'<circle r="19.5" fill="url(#black)"/><circle r="17" fill="#1f2a35" stroke="#697a89" stroke-width="1"/>' +
      '<circle r="14.5" stroke="#e3a51b" stroke-width="1.7" fill="none" stroke-dasharray="67 26" transform="rotate(140)"/>' +
      '<circle r="9" fill="url(#dark)"/><path d="M-3-2L0-4L3-2V2L0 4L-3 2Z" fill="#14202a"/></g>';
  }
  const grid = samples(35,i => '<path d="M'+(525+(i-17)*28)+' 201L'+(525+(i-17)*93)+' 416"/>') +
    samples(10,i => '<path d="M0 '+(204+1.82*i*i+4*i)+'H1050"/>');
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
    <path id="cast" filter="url(#blur)" stroke="#263c51" stroke-width="38" stroke-linejoin="round" fill="none" opacity=".085"/>
    <ellipse cx="350" cy="351" rx="128" ry="27" fill="url(#shade)"/>
    <ellipse id="shadow" rx="43" ry="8" fill="url(#shade)" opacity=".56"/>
    <path d="${line(0,221,tau/220)}" fill="none" stroke="#c48700" stroke-width="2" opacity=".64" stroke-dasharray="5 5"/>
    <path id="trace" fill="none" stroke="#f1a711" stroke-linecap="round" stroke-width="3.8"/>
    <g id="tip"><ellipse rx="13" ry="6" fill="#f5b216" opacity=".27"/><ellipse rx="6" ry="3" fill="#e69e03"/></g>
    <g transform="translate(352 345)">
      <path d="M-69-6v10a69 12 0 0 0 138 0V-6Z" fill="url(#black)"/>
      <ellipse cy="-6" rx="69" ry="12" fill="#77838d"/>
      <ellipse cy="-7" rx="67" ry="11" fill="url(#metal)"/>
      <path d="M-59-21l-5 13c0 15 128 15 128 0l-5-13Z" fill="url(#body)" stroke="#9dabb7" stroke-width=".6"/>
      <path d="M-59-21q4-21 23-37h72q19 16 23 37c-3 12-115 12-118 0" fill="url(#body)"/>
      <path d="M-59-21c5 12 113 12 118 0" stroke="#818e9c" fill="none"/>
      <path d="M-43-50v13c0 9 86 9 86 0v-13" fill="url(#black)"/>
      <path d="M-43-41c0 9 86 9 86 0" fill="none" stroke="#f1b631" stroke-width="2.6"/>
      <path d="M-46-86a46 44 0 0 1 92 0v34c0 12-92 12-92 0Z" fill="url(#body)" stroke="#bac4cc"/>
    </g>
    <g id="upper-arm">
      <path d="M-3-35H165V35H-3Z" fill="url(#dark)"/>
      <path d="M8-37Q24-38 48-33L135-29Q151-28 166-31L168 30Q146 28 129 30L47 34Q17 41 8 38Z" fill="url(#upper)" stroke="#adb7c1"/>
      <path d="M50-32l8 6h69l4-3M48 33l9-5h72l4 2" stroke="#8696a4" opacity=".6" fill="none"/>
      <path d="M75 21h48M68 17h55" stroke="#9faebb" stroke-width="1.4" opacity=".8"/>
      <path d="M151-30v60M146-29v58" stroke="#2c3945" stroke-width="2"/>
      <text x="95" y="6" text-anchor="middle" font-family="Arial,sans-serif" letter-spacing="2" font-size="14" font-weight="bold" fill="#526273">DSCL</text>
    </g>
    ${joint(352,258,42)}
    <g id="forearm">
      <path d="M3-31H65V31H3Z" fill="url(#dark)"/>
      <path d="M34-30h10v60H34Z" fill="url(#panel)"/>
      <path d="M52-30Q65-33 86-30L172-24Q185-23 198-25V25Q182 23 172 24L86 30Q65 33 52 30Z" fill="url(#panel)" stroke="#a6b3bf"/>
      <path d="M58-30v60m119-53v46" stroke="#91a0aa" stroke-width="1.2" opacity=".67"/>
      <path d="M78-25l79 5" stroke="#fff" stroke-width="2" opacity=".72"/>
      <path d="M181-24h16v48h-16Z" fill="url(#dark)"/>
      <path d="M188-24v48" stroke="#efb726" stroke-width="2"/>
    </g>
    <g id="elbow">${joint(0,0,37)}</g>
    <g id="hand">
      <path d="M0-23h35q39 4 39 39v14H24L2 22Z" fill="url(#panel)" stroke="#9eacba"/>
      <path d="M27 5h44v36H27Z" fill="url(#black)"/>
      <path d="M23 3q0-9 10-9h32q10 0 10 9v23c-7 6-46 6-52 0Z" fill="url(#body)" stroke="#a4b0b9"/>
      <path d="M26 34h46v11H26Z" fill="url(#metal)"/>
      <path d="M29 46h40v10H29Z" fill="url(#black)"/>
      <rect x="20" y="54" width="58" height="26" rx="5" fill="url(#dark)"/>
      <rect x="24" y="58" width="50" height="16" rx="2" fill="#303b47" stroke="#74838e" stroke-width=".7"/>
      <g fill="#a8b5bf"><circle cx="30" cy="66" r="2"/><circle cx="68" cy="66" r="2"/></g>
      <rect x="43" y="64" width="12" height="3" rx="1.5" fill="#ffc247"/>
      <path d="M27 80h11v16l7 8v9h-6L27 98Zm44 0H60v16l-7 8v9h6l12-15Z" fill="url(#dark)" stroke="#16202c"/>
      <path d="M32 83v13l8 9m26-22v13l-8 9" fill="none" stroke="#8394a4" stroke-width="1.5"/>
      ${joint(0,0,28)}
    </g>`;
  const find = name => scene.querySelector("#"+name);
  const place = (name,x,y,a=0) => find(name).setAttribute("transform",
    "translate("+x+" "+y+") rotate("+a*180/Math.PI+")");
  function render(t) {
    const [x,y]=pt(t), wx=x-49, wy=y-116;
    const dx=wx-352, dy=wy-258, d=Math.hypot(dx,dy);
    const q=Math.atan2(dy,dx) - Math.acos((d*d + 185*185 - 222*222)/(2*d*185));
    const ex=352+185*Math.cos(q), ey=258+185*Math.sin(q);
    place("upper-arm",352,258,q);
    place("forearm",ex,ey,Math.atan2(wy-ey,wx-ex));
    place("elbow",ex,ey);
    place("hand",wx,wy);
    place("tip",x,y);
    place("shadow",x+7,y+15);
    find("cast").setAttribute("d","M352 346L"+(ex+98)+" 312L"+(wx+48)+" "+(y+18));
    find("trace").setAttribute("d",line(t-2.35,91,2.35/90));
  }
  let t=-.62, previous=0, frame=0, visible=true;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let paused=reduced.matches;
  function step(now) {
    if (previous) t+=Math.min(75,now-previous)*tau/13200;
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

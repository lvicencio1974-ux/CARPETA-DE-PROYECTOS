const { chromium } = require('playwright');
(async()=>{
  const b = await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1194/chrome-linux/chrome'});
  const out=(process.argv[2]||'./icons')+'/';  // uso: node generar-iconos.js carpeta/icons
  for (const [size, mask] of [[192,false],[512,false],[512,true],[180,false]]) {
    const p = await b.newPage({viewport:{width:size,height:size}});
    const r = mask?0:size*0.22, s=size/512;
    await p.setContent(`<html><body style="margin:0;background:transparent">
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
      <rect width="512" height="512" rx="${(mask||size===180)?0:112}" fill="#1f6f78"/>
      <g transform="translate(256 256) scale(${mask?0.78:1}) translate(-256 -256)">
        <text x="256" y="318" text-anchor="middle" font-family="DejaVu Serif, Georgia, serif" font-weight="700" font-size="250" fill="#ffffff">M</text>
        <rect x="146" y="352" width="220" height="14" rx="7" fill="#e3f0f1" opacity=".55"/>
        <rect x="146" y="352" width="150" height="14" rx="7" fill="#f2b56b"/>
      </g></svg></body></html>`);
    const name = size===180?'apple-touch-icon.png':mask?'icon-maskable-512.png':`icon-${size}.png`;
    await p.screenshot({path: out+name, omitBackground:true});
  }
  await b.close();
})();

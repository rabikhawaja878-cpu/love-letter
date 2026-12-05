#!/usr/bin/env node
// Creates lightweight cream-and-rose PNG placeholders when custom images are absent.
const fs=require('fs'),path=require('path'),zlib=require('zlib');
const root=path.join(__dirname,'..'),assets=path.join(root,'assets');
function crc32(b){let c=-1;for(const v of b){c^=v;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;}return(c^-1)>>>0;}
function chunk(t,d){const h=Buffer.from(t),n=Buffer.alloc(4),c=Buffer.alloc(4);n.writeUInt32BE(d.length);const b=Buffer.concat([h,d]);c.writeUInt32BE(crc32(b));return Buffer.concat([n,b,c]);}
function png(w,h){const raw=Buffer.alloc((w*4+1)*h);for(let y=0;y<h;y++){const row=y*(w*4+1);raw[row]=0;for(let x=0;x<w;x++){const i=row+1+x*4;raw[i]=255;raw[i+1]=249-Math.round(12*y/h);raw[i+2]=243-Math.round(18*y/h);raw[i+3]=255;const nx=(x/w-.5)*2,ny=(y/h-.5)*2;const heart=Math.abs(nx)**0.65+Math.abs(ny-.05)**0.65<.92;if(heart){raw[i]=194;raw[i+1]=58;raw[i+2]=78;}}}
 const ih=Buffer.alloc(13);ih.writeUInt32BE(w,0);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=6;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]);}
fs.mkdirSync(assets,{recursive:true});for(const [name,w,h] of [['icon.png',1024,1024],['splash.png',1284,2778]]){const p=path.join(assets,name);if(!fs.existsSync(p)){fs.writeFileSync(p,png(w,h));console.log('[icon] generated',name);}else console.log('[icon] keeping custom',name);}

const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/jspdf.es.min-bOsGSafO.js"])))=>i.map(i=>d[i]);
import{_ as U}from"./vendor-ai-providers-D19HFXE2.js";import Y from"./purify.es-CvZeefXj.js";import{a9 as J,o as Z,aa as K,D as w,E as R,ab as k,m as Q}from"./index-BP28fCRw.js";import{dataUriToBlob as G}from"./mediaUtils-BzETtRRO.js";import{J as O}from"./jszip.min-DuD9TL4B.js";import{F as X}from"./FileSaver.min-4wBBjS2N.js";async function C(e){if(e.type!=="image/webp")return e;const i=URL.createObjectURL(e);try{const a=new Image;if(await new Promise((d,n)=>{a.onload=()=>d(),a.onerror=()=>n(new Error("Failed to load image for PNG conversion")),a.src=i}),!a.naturalWidth||!a.naturalHeight)return e;const o=document.createElement("canvas");o.width=a.naturalWidth,o.height=a.naturalHeight;const t=o.getContext("2d");return t?(t.drawImage(a,0,0),await new Promise(d=>{o.toBlob(n=>d(n??e),"image/png")})):e}catch{return e}finally{URL.revokeObjectURL(i)}}function H(){return!1}const M=e=>e==="audio"?"audio":e==="video"?"video":e==="img"||e==="thumb"?"image":"file";function ee(e){return e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function W(e){return e.segments.map(i=>i.type==="text"||i.type==="transcription"?i.text:i.type==="audio"?`[Audio ${i.audioDuration||0}s]`:i.type==="image"?`[Image: ${i.text||"No description"}]`:i.type==="video"?`[Video${i.videoDuration?` ${i.videoDuration}s`:""}]`:i.type==="file"?`[File: ${i.fileName||"attachment"}]`:i.type==="url"?i.url||i.text||"":i.text||"").filter(Boolean).join(`

`)}function N(e){const i=e.title||"Untitled",a=t=>t.replace(/"/g,'\\"');let o=`---
title: "${a(i)}"
created: ${new Date(e.createdAt).toISOString()}
updated: ${new Date(e.updatedAt).toISOString()}
tags: [${e.tags.map(t=>`"${a(t)}"`).join(", ")}]
status: ${e.status}
---

# ${i}

`;return e.segments.forEach(t=>{const d=new Date(t.createdAt).toLocaleString("en-US",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"});if(t.type==="audio")o+=`> 🎤 *Audio recorded on ${d}*

`;else if(t.type==="image")o+=`> 🖼️ *Image: ${t.text||"No description"}*

`;else if(t.type==="video"){const n=t.videoDuration?` (${t.videoDuration}s)`:"";o+=`> 📹 *Video${n}*

`,t.text&&(o+=`${t.text}

`)}else if(t.type==="file"){const n=t.fileName||"File",m=t.fileSize?` (${ee(t.fileSize)})`:"";o+=`> 📎 *${n}${m}*

`,t.text&&(o+=`${t.text}

`)}else t.type==="url"?o+=`> 🔗 [${t.url}](${t.url})

`:o+=`${t.text}

`}),{content:o,filename:`${u(i)}.md`,mimeType:"text/markdown"}}function te(e){const i=e.title||"Untitled",a=W(e);return{content:`${i}

${a}`,filename:`${u(i)}.txt`,mimeType:"text/plain"}}function ie(e){const i=e.title||"Untitled",a=I(i),o=W(e),t=A(o),d=new Date(e.createdAt).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});return{content:`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>${a}</title>
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,300;0,400;0,700;1,400&display=swap');
                
                body {
                    font-family: 'Merriweather', serif;
                    line-height: 1.6;
                    color: #1a1a1a;
                    max-width: 800px;
                    margin: 4rem auto;
                    padding: 0 2rem;
                    background-color: #fff;
                }

                h1 {
                    font-size: 2.2rem;
                    margin-bottom: 0.5rem;
                    margin-top: 2rem;
                    font-weight: 700;
                    letter-spacing: -0.02em;
                    color: #000;
                }

                h2 {
                    font-size: 1.8rem;
                    margin-top: 2rem;
                    margin-bottom: 0.5rem;
                    font-weight: 700;
                    color: #333;
                }

                .main-title {
                    font-size: 3rem;
                    margin-top: 0;
                    margin-bottom: 0.5rem;
                    border-bottom: none;
                }

                .meta {
                    color: #666;
                    font-size: 0.9rem;
                    margin-bottom: 3rem;
                    font-style: italic;
                    border-bottom: 1px solid #eee;
                    padding-bottom: 1rem;
                }

                .content {
                    font-size: 1.1rem;
                    word-wrap: break-word;
                }

                ul { margin-bottom: 1rem; }
                a { color: #2563eb; text-decoration: none; }

                .footer {
                    margin-top: 4rem;
                    padding-top: 2rem;
                    border-top: 1px solid #eee;
                    text-align: center;
                    font-size: 0.8rem;
                    color: #999;
                }
            </style>
        </head>
        <body>
            <h1 class="main-title">${a}</h1>
            <div class="meta">Created on ${d}</div>
            <div class="content">
                ${t}
            </div>
            <div class="footer">
                Generated with Grafia
            </div>
        </body>
        </html>
    `,filename:`${u(i)}.html`,mimeType:"text/html"}}async function ne(e){const i=e.segments.filter(t=>t.image||t.audio||t.video||t.fileData||t.videoThumbnail);if(i.length===0)return null;const a=e.title||"Untitled",o=[];for(const t of i)t.audio&&o.push({ref:t.audio,segmentId:t.id,label:"audio"}),t.image&&o.push({ref:t.image,segmentId:t.id,label:"img"}),t.video&&o.push({ref:t.video,segmentId:t.id,label:"video"}),t.videoThumbnail&&o.push({ref:t.videoThumbnail,segmentId:t.id,label:"thumb"}),t.fileData&&o.push({ref:t.fileData,segmentId:t.id,label:"file"});if(o.length===0)return null;if(o.length===1){const{ref:t,label:d}=o[0];try{const n=await R.getOrDownload(t,M(d));if(!n)throw new Error(`Missing media URL for ${t}`);let m;if(n.startsWith("data:"))m=G(n);else{const s=await fetch(n);if(n.startsWith("blob:")&&URL.revokeObjectURL(n),!s.ok)throw new Error(`Failed to fetch media (${s.status}) for ${t}`);m=await s.blob()}(d==="img"||d==="thumb")&&(m=await C(m));let l=k(m.type);if(l==="bin"&&t.includes(".")){const s=t.split(".").pop();s&&s.length<5&&(l=s)}return{content:m,filename:`${u(a)}.${l}`,mimeType:m.type}}catch(n){return w.error("Failed to fetch media for export:",n),null}}else{const t=new O;for(const{ref:n,segmentId:m,label:l}of o)try{const s=await R.getOrDownload(n,M(l));if(!s){w.warn(`Missing media URL for ${n}, skipping`);continue}let r;if(s.startsWith("data:"))r=G(s);else{const g=await fetch(s);if(s.startsWith("blob:")&&URL.revokeObjectURL(s),!g.ok){w.warn(`Failed to fetch media (${g.status}) for ${n}, skipping`);continue}r=await g.blob()}(l==="img"||l==="thumb")&&(r=await C(r));let c=k(r.type);if(c==="bin"&&n.includes(".")){const g=n.split(".").pop();g&&g.length<5&&(c=g)}const h=`${m}_${l}.${c}`;t.file(h,r)}catch(s){w.warn(`Failed to zip media: ${n}`,{error:s})}return{content:await t.generateAsync({type:"blob"}),filename:`${u(a)}-media.zip`,mimeType:"application/zip"}}}async function oe(e){const i=new O,a=e.title||"Untitled",o=N(e);i.file(`${u(a)}.md`,o.content);const t=i.folder("media");if(t)for(const n of e.segments){const m=[];n.audio&&m.push({ref:n.audio,label:"audio"}),n.image&&m.push({ref:n.image,label:"img"}),n.video&&m.push({ref:n.video,label:"video"}),n.videoThumbnail&&m.push({ref:n.videoThumbnail,label:"thumb"}),n.fileData&&m.push({ref:n.fileData,label:"file"});for(const{ref:l,label:s}of m)try{const r=await R.getOrDownload(l,M(s));if(!r){w.warn(`Missing media URL for ${l}, skipping`);continue}const c=await fetch(r);if(r.startsWith("blob:")&&URL.revokeObjectURL(r),!c.ok){w.warn(`Failed to fetch media (${c.status}) for ${l}, skipping`);continue}let h=await c.blob();(s==="img"||s==="thumb")&&(h=await C(h));let g=k(h.type);if(g==="bin"&&l.includes(".")){const p=l.split(".").pop();p&&p.length<5&&(g=p)}const f=`${n.id}_${s}.${g}`;t.file(f,h)}catch(r){w.warn(`Failed to bundle media: ${l}`,{error:r})}}return{content:await i.generateAsync({type:"blob"}),filename:`${u(a)}-bundle.zip`,mimeType:"application/zip"}}async function q(e,i){switch(i){case"markdown":return N(e);case"html":return ie(e);case"media-only":return ne(e);case"bundle":return oe(e);default:return te(e)}}async function F(e){try{const t=window;if(t.showSaveFilePicker){const n=await(await t.showSaveFilePicker({suggestedName:e.filename,types:[{description:"Text File",accept:{[e.mimeType]:["."+e.filename.split(".").pop()]}}]})).createWritable();await n.write(e.content),await n.close();return}}catch(t){if(t instanceof Error&&t.name==="AbortError")return;w.warn("File System Access API failed, falling back to legacy download",{error:t})}const i=new Blob([e.content],{type:e.mimeType}),a=URL.createObjectURL(i),o=document.createElement("a");o.href=a,o.download=e.filename,document.body.appendChild(o),o.click(),document.body.removeChild(o),URL.revokeObjectURL(a)}async function ge(e,i){if(i==="pdf"){await re(e);return}const a=await q(e,i);a&&await F(a)}function he(e){return"markdown"}function u(e){return e.toLowerCase().replace(/[^a-z0-9áéíóúñü\s]/g,"").replace(/\s+/g,"-").slice(0,50)||"note"}function I(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function A(e){const i=I(e).replace(/^---[\s\S]*?---/,"").replace(/^# (.*$)/gim,"<h1>$1</h1>").replace(/^## (.*$)/gim,"<h2>$1</h2>").replace(/^### (.*$)/gim,"<h3>$1</h3>").replace(/^#### (.*$)/gim,"<h4>$1</h4>").replace(/(^|\s)#(\w+)/g,(a,o,t)=>o===":"||o==="="?a:`${o}<span style="color: #7c3aed; font-weight: 500;">#${t}</span>`).replace(/\[\[([^[\]\r\n\u2028\u2029]*)\]\]/g,'<span style="color: #059669; font-weight: 500;">[[$1]]</span>').replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\*(.*?)\*/g,"<em>$1</em>").replace(/~~(.*?)~~/g,"<del>$1</del>").replace(/\[([^[\]\r\n\u2028\u2029]*)\]\(([^)\r\n\u2028\u2029]*)\)/g,'<a href="$2">$1</a>').replace(/^\* (.*$)/gim,"<ul><li>$1</li></ul>").replace(/<\/ul>\n<ul>/g,`
`).split(`
`).map(a=>a.match(/^<(h1|h2|h3|h4|ul|li)/)?a:a+"<br/>").join(`
`);return Y.sanitize(i,{ALLOWED_TAGS:["h1","h2","h3","h4","strong","em","del","a","ul","li","br","span"],ALLOWED_ATTR:["href","style"]})}function ae(e){const i=e.title||"Untitled",a=I(i),o=W(e),t=A(o),d=new Date(e.createdAt).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});return`
        <!DOCTYPE html>
        <html>
        <head>
            <title>${a}</title>
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,300;0,400;0,700;1,400&display=swap');

                body {
                    font-family: 'Merriweather', serif;
                    line-height: 1.6;
                    color: #1a1a1a;
                    max-width: 800px;
                    margin: 4rem auto;
                    padding: 0 2rem;
                }

                h1 {
                    font-size: 2.2rem;
                    margin-bottom: 0.5rem;
                    margin-top: 2rem;
                    font-weight: 700;
                    letter-spacing: -0.02em;
                    color: #000;
                }

                h2 {
                    font-size: 1.8rem;
                    margin-top: 2rem;
                    margin-bottom: 0.5rem;
                    font-weight: 700;
                    color: #333;
                }

                h3 {
                    font-size: 1.4rem;
                    margin-top: 1.5rem;
                    margin-bottom: 0.5rem;
                    font-weight: 700;
                    color: #444;
                }

                h4 {
                    font-size: 1.2rem;
                    margin-top: 1.2rem;
                    margin-bottom: 0.5rem;
                    font-weight: 700;
                    color: #555;
                }

                .main-title {
                    font-size: 3rem;
                    margin-top: 0;
                    margin-bottom: 0.5rem;
                    border-bottom: none;
                }

                .meta {
                    color: #666;
                    font-size: 0.9rem;
                    margin-bottom: 3rem;
                    font-style: italic;
                    border-bottom: 1px solid #eee;
                    padding-bottom: 1rem;
                }

                .content {
                    font-size: 1.1rem;
                    word-wrap: break-word;
                }

                ul {
                    margin-bottom: 1rem;
                }

                a {
                    color: #2563eb;
                    text-decoration: none;
                }

                .footer {
                    margin-top: 4rem;
                    padding-top: 2rem;
                    border-top: 1px solid #eee;
                    text-align: center;
                    font-size: 0.8rem;
                    color: #999;
                }

                @media print {
                    body {
                        margin: 0;
                        padding: 2cm;
                        max-width: none;
                    }
                    .no-print {
                        display: none;
                    }
                }
            </style>
        </head>
        <body>
            <h1 class="main-title">${a}</h1>
            <div class="meta">Created on ${d}</div>

            <div class="content">
${t}
            </div>

            <div class="footer">
                Generated with Grafia
            </div>
        </body>
        </html>
    `}async function re(e){const[{default:i},{jsPDF:a}]=await Promise.all([U(()=>import("./html2canvas.esm-DXEQVQnt.js"),[]),U(()=>import("./jspdf.es.min-bOsGSafO.js"),__vite__mapDeps([0]))]),o=ae(e),d=new DOMParser().parseFromString(o,"text/html"),n=document.createElement("div");n.style.position="fixed",n.style.left="-9999px",n.style.top="0",n.style.width="800px",n.style.background="#ffffff";const m=d.querySelector("style")?.textContent||"",l=document.createElement("style");l.textContent=m.replace(/@import url\([^)]+\);\s*/g,"").replace(/font-family:\s*'Merriweather'[^;]*/g,"font-family: Georgia, 'Times New Roman', serif"),n.appendChild(l);const s=document.createElement("div");s.innerHTML=d.body.innerHTML,n.appendChild(s),document.body.appendChild(n);try{await new Promise(b=>setTimeout(b,100));const r=await i(n,{scale:2,useCORS:!0,logging:!1,backgroundColor:"#ffffff"}),c=new a("p","mm","a4"),h=c.internal.pageSize.getWidth(),g=c.internal.pageSize.getHeight(),f=10,p=h-f*2,T=r.height*p/r.width;if(T<=g-f*2)c.addImage(r.toDataURL("image/jpeg",.95),"JPEG",f,f,p,T);else{const b=r.width/p,E=(g-f*2)*b;let D=0,S=0;for(;D<r.height;){const x=Math.min(E,r.height-D),$=document.createElement("canvas");$.width=r.width,$.height=x;const v=$.getContext("2d");if(!v)break;v.drawImage(r,0,D,r.width,x,0,0,r.width,x),S>0&&c.addPage();const L=x*p/r.width;c.addImage($.toDataURL("image/jpeg",.95),"JPEG",f,f,p,L),D+=E,S++}}const z=c.output("blob"),y=u(e.title||"Untitled")+".pdf";H()||await F({content:z,filename:y,mimeType:"application/pdf"})}finally{document.body.removeChild(n)}}function ue(){const e=[{id:"pdf",name:"PDF / Print",icon:"🖨️",description:"Clean format for paper or PDF"},{id:"media-only",name:"Original Media",icon:"🎞️",description:"Download original media files"}];return e.push({id:"bundle",name:"Media Bundle (ZIP)",icon:"📦",description:"Note text + all media files"}),e.push({id:"markdown",name:"Markdown",icon:"📝",description:"Rich format with metadata"},{id:"html",name:"HTML",icon:"🌐",description:"Standalone web page with styling"},{id:"plain",name:"Plain Text",icon:"📄",description:"Simple, no formatting"}),e}function le(e){return e.replace(/\[\[([^[\]\r\n\u2028\u2029]*)\]\]/g,"$1").replace(/(^|\s)#(\w[\w-]*)/g,"$1").replace(/\n{3,}/g,`

`).trim()}async function j(e,i){const a=[],o=[];for(const t of e.sections)for(const d of t.itemIds){const n=i.find(l=>l.id===d);if(!n?.blockId)continue;const m=await Q(n.blockId);if(m){for(const l of m.segments)if(l.type==="text"||l.type==="transcription"){const s=le(l.text||"");s&&a.push(s)}else if(l.type==="url"){const s=l.url||l.text||"";s&&a.push(s)}else if(l.type==="image"&&l.image){const s=o.length;a.push(`{{IMG_${s}}}`);try{const r=await R.getOrDownload(l.image,"image");if(r){const c=await fetch(r);if(c.ok){let h=await c.blob();h=await C(h);const g=await new Promise(f=>{const p=new FileReader;p.onloadend=()=>f(p.result),p.readAsDataURL(h)});o.push({dataUrl:g,width:600})}r.startsWith("blob:")&&URL.revokeObjectURL(r)}}catch(r){w.warn("Failed to fetch image for sequence export:",{error:r})}}}}return{markdown:a.join(`

`),images:o}}async function we(e,i,a){const{markdown:o,images:t}=await j(e,i);if(!o.trim()&&t.length===0)return;const[{default:d},{jsPDF:n}]=await Promise.all([U(()=>import("./html2canvas.esm-DXEQVQnt.js"),[]),U(()=>import("./jspdf.es.min-bOsGSafO.js"),__vite__mapDeps([0]))]);let m=A(o);for(let f=0;f<t.length;f++){const p=t[f].dataUrl,T=p.startsWith("data:image/")?`<img src="${p}" style="max-width:100%; height:auto; margin:1rem 0; display:block;" />`:"";m=m.replace(`{{IMG_${f}}}`,T)}const l=`
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body {
                    font-family: Georgia, 'Times New Roman', serif;
                    line-height: 1.8;
                    color: #1a1a1a;
                    max-width: 800px;
                    margin: 2rem auto;
                    padding: 0 2rem;
                }
                h1 { font-size: 2.2rem; margin-top: 2rem; margin-bottom: 0.5rem; }
                h2 { font-size: 1.8rem; margin-top: 2rem; margin-bottom: 0.5rem; }
                h3 { font-size: 1.4rem; margin-top: 1.5rem; margin-bottom: 0.5rem; }
                h4 { font-size: 1.2rem; margin-top: 1.2rem; margin-bottom: 0.5rem; }
                a { color: #2563eb; text-decoration: none; }
                img { max-width: 100%; }
                .content { font-size: 1.1rem; word-wrap: break-word; padding-bottom: 3rem; }
            </style>
        </head>
        <body>
            <div class="content">${m}</div>
        </body>
        </html>
    `,r=new DOMParser().parseFromString(l,"text/html"),c=document.createElement("div");c.style.position="fixed",c.style.left="-9999px",c.style.top="0",c.style.width="800px",c.style.background="#ffffff";const h=document.createElement("style");h.textContent=r.querySelector("style")?.textContent||"",c.appendChild(h);const g=document.createElement("div");g.innerHTML=r.body.innerHTML,c.appendChild(g),document.body.appendChild(c);try{await new Promise(x=>setTimeout(x,200));const f=await d(c,{scale:2,useCORS:!0,logging:!1,backgroundColor:"#ffffff"}),p=new n("p","mm","a4"),T=p.internal.pageSize.getWidth(),z=p.internal.pageSize.getHeight(),y=10,b=T-y*2,E=f.height*b/f.width;if(E<=z-y*2)p.addImage(f.toDataURL("image/jpeg",.95),"JPEG",y,y,b,E);else{const x=f.width/b,$=(z-y*2)*x;let v=0,L=0;for(;v<f.height;){const _=Math.min($,f.height-v),P=document.createElement("canvas");P.width=f.width,P.height=_;const B=P.getContext("2d");if(!B)break;B.drawImage(f,0,v,f.width,_,0,0,f.width,_),L>0&&p.addPage();const V=_*b/f.width;p.addImage(P.toDataURL("image/jpeg",.95),"JPEG",y,y,b,V),v+=$,L++}}const D=p.output("blob"),S=u(a||"studio-export")+".pdf";H()||await F({content:D,filename:S,mimeType:"application/pdf"})}finally{document.body.removeChild(c)}}async function ye(e,i,a){const{markdown:o}=await j(e,i);o.trim()&&await F({content:o,filename:u(a||"studio-export")+".md",mimeType:"text/markdown"})}async function be(e,i,a){const{markdown:o,images:t}=await j(e,i);if(!o.trim()&&t.length===0)return;let d=A(o);for(let l=0;l<t.length;l++){const s=t[l].dataUrl,r=s.startsWith("data:image/")?`<img src="${s}" style="max-width:100%; height:auto; margin:1.5rem auto; display:block; border-radius:4px;" alt="" />`:"";d=d.replace(`{{IMG_${l}}}`,r)}const m=`<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${I(a||"Export")}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: Georgia, 'Times New Roman', serif;
            line-height: 1.8;
            color: #1a1a1a;
            background: #fafaf9;
            padding: 2rem 1rem;
        }
        .content {
            max-width: 720px;
            margin: 0 auto;
            font-size: 1.1rem;
            word-wrap: break-word;
            padding-bottom: 4rem;
        }
        h1 { font-size: 2.2rem; margin: 2rem 0 0.5rem; font-weight: 700; color: #000; }
        h2 { font-size: 1.8rem; margin: 2rem 0 0.5rem; font-weight: 700; color: #333; }
        h3 { font-size: 1.4rem; margin: 1.5rem 0 0.5rem; font-weight: 600; color: #333; }
        h4 { font-size: 1.2rem; margin: 1.2rem 0 0.5rem; font-weight: 600; color: #444; }
        a { color: #2563eb; text-decoration: none; }
        a:hover { text-decoration: underline; }
        img {
            max-width: 100%;
            height: auto;
            margin: 1.5rem auto;
            display: block;
            border-radius: 4px;
        }
        @media (max-width: 600px) {
            body { padding: 1rem 0.75rem; }
            .content { font-size: 1rem; }
            h1 { font-size: 1.6rem; }
            h2 { font-size: 1.4rem; }
        }
    </style>
</head>
<body>
    <article class="content">${d}</article>
</body>
</html>`;await F({content:m,filename:u(a||"studio-export")+".html",mimeType:"text/html"})}async function xe(e,i){try{const a=new O,o=await J(e);if(!o)return;async function t(n,m){const l=await Z(n);for(const r of l){const c=await q(r,i);c&&m.file(c.filename,c.content)}const s=await K(n);for(const r of s){const c=m.folder(r.name);c&&await t(r.id,c)}}await t(e,a);const d=await a.generateAsync({type:"blob"});H()||X.saveAs(d,`${u(o.name)}.zip`)}catch(a){throw w.error("Error exporting folder:",a),a}}export{xe as a,we as b,be as c,ye as d,ge as e,ue as g,he as s};

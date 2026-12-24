const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const css='assets/css/case-macbook.css';
function shell(content,kind=''){
 return '<div class="case-macbook'+(kind?' case-macbook--'+kind:'')+'"><div class="case-macbook__lid"><div class="case-macbook__screen">'+content+'</div><span class="case-macbook__camera" aria-hidden="true"></span></div><div class="case-macbook__base" aria-hidden="true"><span></span></div></div>';
}
function update(name,edit){const f=path.join(root,name);let h=fs.readFileSync(f,'utf8');h=edit(h);if(!h.includes(css))h=h.replace('</head>','<link rel="stylesheet" href="'+css+'?v=20261224-macbook"></head>');fs.writeFileSync(f,h);}
module.exports=function applyDesktopMockups(){
 const sources=new Set(['ordiny-comandas.png','ordiny-financeiro-relatorios.png','ordiny-catalogo-produtos.jpg','ordiny-insumos.png','ordiny-commission-desktop.png','ordiny-relatorios-dashboard.png']);
 update('ordiny.html',h=>{const seen=new Set();h=h.replace(/<figure class="reveal">(<img src="assets\/img\/([^"]+)"[^>]*>)(<figcaption>[\s\S]*?<\/figcaption><\/figure>)/g,(whole,img,src,caption)=>{if(!sources.has(src))return whole;seen.add(src);return '<figure class="reveal case-macbook-figure">'+shell(img)+caption;});const total=[...sources].filter(src=>h.includes('src="assets/img/'+src+'"')).length;if(total!==6||[...h.matchAll(/class="case-macbook-figure|class="reveal case-macbook-figure/g)].length!==6)throw Error('Expected 6 Ordiny desktop mockups');return h;});
 update('aquilimpa.html',h=>{if(h.includes('case-macbook--browser'))return h;const pat=/(<figure class="aqui-browser reveal">)(<div class="aqui-browser-bar">[\s\S]*?<\/div><div class="aqui-browser-stage" data-page-preview><iframe[\s\S]*?<\/iframe><\/div>)(<figcaption>)/;if(!pat.test(h))throw Error('Missing Aqui Limpa desktop preview');return h.replace(pat,(_m,start,content,caption)=>start+shell('<div class="case-macbook__browser">'+content+'</div>','browser')+caption);});
 update('projetos.html',h=>{if(h.includes('case-macbook--cover'))return h;const pat=/(<a class="project-cover collection-cover collection-cover-aqui image-link"[^>]*>)(<img[^>]*>)(<\/a>)/;if(!pat.test(h))throw Error('Missing Aqui Limpa project cover');return h.replace(pat,(_m,a,img,end)=>{const alt=img.match(/alt="([^"]*)"/)[1];return a+shell('<img src="assets/img/aquilimpa-macbook-hero.png" alt="'+alt+'" width="1512" height="945" loading="lazy">','cover')+end;});});
};

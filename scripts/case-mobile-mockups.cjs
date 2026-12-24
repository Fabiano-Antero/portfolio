const fs=require('node:fs'),path=require('node:path');
const {frame,screenshotFigure}=require('./case-device.cjs');
const root=path.resolve(__dirname,'..');
const css='assets/css/ordiny-case-phones.css';
function link(h){return h.includes(css)?h:h.replace('</head>','<link rel="stylesheet" href="'+css+'?v=20261224-iphone"></head>');}
module.exports=function applyMobileMockups(){
 const todo=[{file:'cash-advance.html',regex:/<figure class="cash-native reveal">[\s\S]*?<\/figure>/g,bg:'#F7F8E9',homeInk:'#16421F'},
 {file:'sandfit.html',regex:/<figure class="sandfit-screen reveal">[\s\S]*?<\/figure>/g,bg:'#121A15',homeInk:'#FEFEFE'}];
 for(const item of todo){
  const f=path.join(root,item.file);let h=fs.readFileSync(f,'utf8');
  h=h.replace(item.regex,figure=>{
   if(figure.includes('case-iphone__screen'))return figure;
   const iframe=figure.match(/<iframe\b[^>]*style="aspect-ratio:390\/844"[^>]*><\/iframe>/);
   if(!iframe)throw Error('Missing expected phone display in '+item.file);
   return figure.replace(iframe[0],frame(iframe[0],{native:true,bg:item.bg,homeInk:item.homeInk}));
  });
  fs.writeFileSync(f,link(h));
 }
 // Put the existing Cash status row inside the real device's safe horizontal insets.
 for(const name of ['cash-advance-review','cash-advance-tracking','cash-pix-review','cash-virtual-card','cash-savings-goal','cash-credit-review']){
  const f=path.join(root,'assets/art',name+'.html');let h=fs.readFileSync(f,'utf8');
  if(!h.includes('id="case-iphone-status-safe"'))h=h.replace('</head>','<style id="case-iphone-status-safe">#art>div>[data-name="Status bar"]{padding-inline:24px!important;justify-content:space-between!important}#art>div>[data-name="Status bar"]>p{width:auto!important;flex:1 1 auto!important;min-width:0!important}</style></head>');
  // Short reserved example addresses fit the existing financial review fields.
  h=h.replaceAll('victoria@example.com','vitoria@ex.test').replaceAll('marcos@example.com','marcos@ex.test');
  fs.writeFileSync(f,h);
 }
 // Existing Ordiny images already in molded devices are intentionally unchanged.
};

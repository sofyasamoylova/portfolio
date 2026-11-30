import{r as e}from"./framework-DjPHiq1u.js";import{t,useLanguage as n}from"./language-D0MaV8m2-content20261130.js";import{n as r,t as i}from"./project-cover-BCXMRpBW-content20261130.js";var a=e();function o({project:e}){e=r.find(p=>p.slug===e.slug)||e;let{language:o}=n(),s=r[(r.findIndex(t=>t.slug===e.slug)+1)%r.length],c=o===`ru`?{back:`Все проекты`,about:`О проекте`,challenge:`Задача`,solution:`Решение`,scope:`Состав проекта`,next:`Следующий проект`}:{back:`All projects`,about:`About the project`,challenge:`Challenge`,solution:`Solution`,scope:`Scope`,next:`Next project`};return e.featureVideo&&e.gallerySlides?(0,a.jsxs)(`main`,{className:`project-page project-page-editorial`,children:[(0,a.jsxs)(`div`,{className:`project-topline`,children:[(0,a.jsxs)(t,{href:`/`,children:[`← `,c.back]}),(0,a.jsxs)(`p`,{children:[e.client[o],` · `,e.category[o]]})]}),(0,a.jsxs)(`section`,{className:`project-editorial-layout`,children:[(0,a.jsxs)(`aside`,{className:`project-editorial-copy`,children:[(0,a.jsx)(`h1`,{children:e.title[o]}),(0,a.jsx)(`p`,{className:`project-editorial-lead`,children:e.summary[o]}),(0,a.jsxs)(`article`,{children:[(0,a.jsx)(`h2`,{children:c.challenge}),(0,a.jsx)(`p`,{children:e.challenge[o]})]}),(0,a.jsxs)(`article`,{children:[(0,a.jsx)(`h2`,{children:c.solution}),e.solution[o].split(`

`).map(e=>(0,a.jsx)(`p`,{children:e},e))]}),(0,a.jsxs)(`article`,{children:[(0,a.jsx)(`h2`,{children:c.scope}),(0,a.jsx)(`ul`,{children:e.services[o].map(e=>(0,a.jsx)(`li`,{children:e},e))})]})]}),(0,a.jsxs)(`div`,{className:`project-editorial-media`,children:[(0,a.jsx)(`video`,{autoPlay:!0,muted:!0,loop:!0,playsInline:!0,preload:`metadata`,poster:e.videoPoster,"aria-label":e.alt[o],children:(0,a.jsx)(`source`,{src:e.featureVideo,type:`video/mp4`})}),(0,a.jsx)(`div`,{className:`project-slide-board`,children:e.gallerySlides.map((t,n)=>(0,a.jsx)(`img`,{src:t,alt:`${e.alt[o]} · ${n+1}`,loading:n<2?`eager`:`lazy`},t))})]})]}),(0,a.jsxs)(t,{className:`next-project`,href:`/project/${s.slug}`,children:[(0,a.jsx)(`span`,{children:c.next}),(0,a.jsx)(`strong`,{children:s.title[o]}),(0,a.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]})]}):standard(e,o,s,c)}

function standard(e,o,s,c){
 const j=a.jsx,k=a.jsxs;
 const ru=o==="ru";
 const details=[[c.challenge,e.challenge[o]],[c.solution,e.solution[o]]].filter(x=>x[1]);
 const meta=[[ru?"Год":"Year",e.year?.[o]],[ru?"Роль":"Role",e.role?.[o]],[ru?"Команда":"Team",e.team?.[o]]].filter(x=>x[1]);
 const next=k(t,{className:"next-project",href:"/project/"+s.slug,children:[j("span",{children:c.next}),j("strong",{children:s.title[o]}),j("span",{"aria-hidden":true,children:"→"})]});
 const nodes=[
 k("div",{className:"project-topline",children:[k(t,{href:"/",children:["← ",c.back]}),k("p",{children:[e.client[o]," · ",e.category[o]]})]}),
 j("h1",{children:e.title[o]}),
 e.heroSlides?j("div",{className:"project-hero-slideshow",children:j(i,{images:e.heroSlides,alt:e.alt[o],background:e.slideBackground})}):j("img",{className:"project-hero",src:e.cover,alt:e.alt[o]}),
 k("section",{className:"project-copy","aria-labelledby":"about-project",children:[j("h2",{id:"about-project",children:c.about}),j("p",{children:e.summary[o]})]})
 ];
 if(meta.length)nodes.push(k("section",{className:"project-scope",children:[j("h2",{children:ru?"Информация о проекте":"Project information"}),j("ul",{children:meta.map(([label,value])=>j("li",{children:label+": "+value},label))})]}));
 if(details.length)nodes.push(j("section",{className:"case-details",children:details.map(([label,value])=>k("article",{...(details.length===1?{style:{gridColumn:"1 / -1"}}:{}),children:[j("h2",{children:label}),j("p",{children:value})]},label))}));
 if(e.result?.[o])nodes.push(k("section",{className:"project-scope",children:[j("h2",{children:ru?"Результат":"Outcome"}),j("p",{children:e.result[o]})]}));
 if(e.services[o].length)nodes.push(k("section",{className:"project-scope","aria-labelledby":"project-scope",children:[j("h2",{id:"project-scope",children:c.scope}),j("ul",{children:e.services[o].map(v=>j("li",{children:v},v))})]}));
 if(e.gallery?.length)nodes.push(j("section",{className:"project-slide-board","aria-label":ru?"Материалы проекта":"Project gallery",children:e.gallery.map(m=>j("img",{src:m.src,alt:m.alt[o],loading:"lazy"},m.src))}));
 nodes.push(next);return k("main",{className:"project-page",children:nodes});
}
export{o as ProjectView};

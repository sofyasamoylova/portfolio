import{r as e}from"./framework-DjPHiq1u.js";import{useLanguage as t}from"./language-D0MaV8m2-content20261130.js";import{profile}from"./portfolio-content-20261130.js";
var n=e();function r(){const{language:l}=t(),d=profile[l],j=n.jsx,k=n.jsxs,ru=l==="ru";
const section=(label,content)=>k("section",{className:"project-scope",children:[j("h2",{children:label}),content]});
const paragraphs=s=>j("div",{style:{fontSize:18,lineHeight:1.45},children:s.split("\n\n").map((p,i)=>j("p",{style:{margin:i?"16px 0 0":"0"},children:p},i))});
const list=items=>j("ul",{children:items.map(v=>j("li",{children:v},v))});
return k("main",{className:"about-page",children:[
j("p",{className:"eyebrow",children:ru?"Обо мне":"About"}),j("h1",{children:d.name+" — "+d.role+"."}),j("p",{className:"about-body",children:d.about}),
section(ru?"Специализация":"Specialisation",paragraphs(d.intro)),
section(ru?"Чем занимаюсь":"Services",list(d.services)),
section(ru?"Опыт":"Experience",j("ul",{style:{gridTemplateColumns:"1fr"},children:d.experience.map(v=>k("li",{children:[j("strong",{children:v.place}),j("p",{style:{margin:"4px 0"},children:v.role}),j("p",{style:{margin:"8px 0 0",lineHeight:1.45},children:v.text})]},v.place))})),
section(ru?"Как я работаю":"How I work",paragraphs(d.process)),
section(ru?"Образование":"Education",paragraphs(d.education)),
section(ru?"Сотрудничество":"Availability",paragraphs(d.availability)),
k("div",{className:"about-contact",children:[j("p",{children:ru?"Портфолио и контакты":"Portfolio and contacts"}),k("div",{children:[j("a",{href:"mailto:"+d.email,children:d.email}),j("a",{href:d.telegram,target:"_blank",rel:"noreferrer",children:"Telegram ↗"}),j("a",{href:d.behance,target:"_blank",rel:"noreferrer",children:"Behance ↗"})]})]})
]})}export{r as default};

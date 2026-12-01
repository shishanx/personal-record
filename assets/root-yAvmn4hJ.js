import{w as c,q as i,p as e,M as l,L as p,S as d,t as h,O as u,i as m}from"./chunk-EPOLDU6W-4nJJjxOd.js";const a="/personal-record/assets/icon-BikF9Jya.png",x=()=>[{rel:"preconnect",href:"https://fonts.googleapis.com"},{rel:"preconnect",href:"https://fonts.gstatic.com",crossOrigin:"anonymous"},{rel:"stylesheet",href:"https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"},{rel:"icon",href:a},{rel:"apple-touch-icon",href:a}];function j({children:t}){return e.jsxs("html",{lang:"en",children:[e.jsxs("head",{children:[e.jsx("meta",{charSet:"utf-8"}),e.jsx("meta",{name:"viewport",content:"width=device-width, initial-scale=1"}),e.jsx(l,{}),e.jsx(p,{}),e.jsx("script",{dangerouslySetInnerHTML:{__html:`
                (function(l) {
                    var params = new URLSearchParams(l.search);
                    var p = params.get('p');
                    if (p) {
                    var decodedPath = decodeURIComponent(p);
                    window.history.replaceState(null, null,
                        l.pathname.slice(0, l.pathname.lastIndexOf('/')) + decodedPath
                    );
                    }
                }(window.location))
                `}})]}),e.jsxs("body",{className:"overflow-hidden",children:[t,e.jsx(d,{}),e.jsx(h,{})]})]})}const w=c(function(){return e.jsx(u,{})}),g=i(function({error:s}){let o="Oops!",n="An unexpected error occurred.",r;return m(s)&&(o=s.status===404?"404":"Error",n=s.status===404?"The requested page could not be found.":s.statusText||n),e.jsxs("main",{className:"pt-16 p-4 container mx-auto",children:[e.jsx("h1",{children:o}),e.jsx("p",{children:n}),r]})});export{g as ErrorBoundary,j as Layout,w as default,x as links};

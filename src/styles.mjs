export const CSS = `
:root{
  --navy:#0B1F33;--navy-2:#122D48;--navy-3:#1A3D5F;
  --gold:#B89242;--gold-l:#D2B165;--gold-bg:#F8F2E4;
  --forest:#17453B;--forest-2:#225E50;--forest-bg:#EBF2EF;
  --bg:#F7F6F2;--surface:#FFFFFF;--line:#DCE1DD;--line-strong:#C2CCC6;
  --ink:#162531;--muted:#526470;--subtle:#748591;
  --danger:#A63A2B;--danger-bg:#FCECE9;--warn:#9A6B16;--warn-bg:#FCF4E3;
  --serif:'Newsreader',Georgia,'Times New Roman',serif;
  --sans:'Plus Jakarta Sans',system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;
  --mono:'JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,monospace;
  --radius:4px;--shadow:0 1px 2px rgba(11,31,51,.04),0 6px 20px rgba(11,31,51,.05);
}
*{box-sizing:border-box}
html{scroll-behavior:smooth;overflow-x:hidden}
body{margin:0;background:var(--bg);color:var(--ink);font:15.5px/1.68 var(--sans);-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{color:inherit;text-decoration:none}
a:hover{color:var(--forest)}
a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
img{max-width:100%;display:block}
.wrap{max-width:1280px;margin:0 auto;padding:0 28px}
.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}

/* Header */
.site-utility{background:#071523;color:#B8C9D6;font-size:12px;border-bottom:1px solid rgba(255,255,255,.08)}
.site-utility .wrap{display:flex;justify-content:space-between;align-items:center;padding-top:7px;padding-bottom:7px;gap:16px}
.site-utility a{color:#D4DFEA;margin-left:16px;white-space:nowrap}
.site-utility a:hover{color:var(--gold-l)}
.site-header{background:var(--navy);color:#fff;position:sticky;top:0;z-index:40;border-bottom:2px solid var(--gold)}
.nav-row{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:74px}
.brand{display:flex;align-items:center;gap:12px;flex-shrink:0;min-width:0}
.brand svg{flex-shrink:0}
.brand-text{min-width:0}
.brand-text b{display:block;font:700 19px/1.1 var(--serif);letter-spacing:.06em;color:#fff;white-space:nowrap}
.brand-text small{display:block;font-size:10.5px;letter-spacing:.07em;color:var(--gold-l);text-transform:uppercase;margin-top:2px;white-space:nowrap}
.nav-links{display:flex;align-items:center;gap:15px;font-size:13px;font-weight:500;flex-wrap:nowrap}
.nav-links a{color:#E4ECF2;padding:6px 0;border-bottom:2px solid transparent;transition:color .15s,border-color .15s;white-space:nowrap}
.nav-links a:hover,.nav-links a.active{color:#fff;border-bottom-color:var(--gold)}
.nav-search{display:flex;align-items:center;gap:6px;flex-shrink:0}
.nav-search input{width:136px;padding:7px 10px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.22);color:#fff;font-size:12.5px;border-radius:var(--radius)}
.nav-search input::placeholder{color:#B3C5D4}
.mobile-search{display:none;padding:12px 0 4px}
.nav-toggle{display:none;background:none;border:1px solid rgba(255,255,255,.35);color:#fff;padding:7px 12px;border-radius:var(--radius);font-size:13px;cursor:pointer;flex-shrink:0}

/* Buttons */
.btn,button{display:inline-flex;align-items:center;justify-content:center;gap:7px;font:600 13.5px/1 var(--sans);padding:11px 18px;border-radius:var(--radius);border:1px solid transparent;cursor:pointer;background:var(--gold);color:var(--navy);transition:background .15s,border-color .15s,transform .12s;text-decoration:none}
.btn:hover,button:hover{background:var(--gold-l);color:var(--navy)}
.btn.primary{background:var(--navy);color:#fff}
.btn.primary:hover{background:var(--navy-3);color:#fff}
.btn.forest{background:var(--forest);color:#fff}
.btn.forest:hover{background:var(--forest-2);color:#fff}
.btn.outline{background:transparent;border-color:rgba(255,255,255,.45);color:#fff}
.btn.outline:hover{background:rgba(255,255,255,.1);color:#fff}
.btn.ghost{background:#fff;border-color:var(--line-strong);color:var(--ink)}
.btn.ghost:hover{border-color:var(--navy);color:var(--navy);background:#F2F4F3}
.btn.danger{background:var(--danger-bg);border-color:#E2BDB6;color:var(--danger)}
.btn.danger:hover{background:#F6DBD5}
.btn.sm{padding:7px 12px;font-size:12.5px}
.actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center}

/* Hero */
.hero{background:linear-gradient(125deg,#081827 0%,#0E2841 55%,#143C37 100%);color:#fff;position:relative;overflow:hidden;border-bottom:1px solid #0B1F33}
.hero::after{content:"";position:absolute;right:-90px;top:-90px;width:460px;height:460px;border:1px solid rgba(201,166,84,.16);border-radius:50%;pointer-events:none}
.hero::before{content:"";position:absolute;right:-20px;top:-20px;width:320px;height:320px;border:1px solid rgba(201,166,84,.1);border-radius:50%;pointer-events:none}
.hero-inner{display:grid;grid-template-columns:1.35fr .65fr;gap:48px;align-items:end;padding:74px 0 68px;position:relative;z-index:1}
.eyebrow{display:inline-block;font:700 11.5px/1.2 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--gold)}
.hero .eyebrow{color:var(--gold-l)}
.hero h1{font:600 clamp(38px,5.2vw,62px)/1.08 var(--serif);margin:14px 0 12px;letter-spacing:-.02em;color:#fff}
.hero .tagline{font:italic 400 clamp(20px,2.4vw,26px)/1.3 var(--serif);color:#E8CD84;margin-bottom:16px}
.hero .lead{max-width:640px;font-size:16.5px;color:#D8E4ED;margin:0 0 28px}
.hero-panel{background:rgba(255,255,255,.06);border:1px solid rgba(201,166,84,.28);padding:24px;border-radius:var(--radius)}
.hero-panel h3{font:600 16px/1.3 var(--serif);margin:0 0 14px;color:#E8CD84}
.hero-stat{display:grid;grid-template-columns:1fr 1fr;gap:14px;border-top:1px solid rgba(255,255,255,.12);padding-top:14px}
.hero-stat div b{display:block;font:600 26px/1.1 var(--serif);color:#fff}
.hero-stat div span{font-size:12px;color:#B8CBD8}

/* Sections & Editorial Typography */
.section{padding:64px 0}
.section.alt{background:#FFFFFF;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.section.dark-band{background:var(--navy);color:#E7EEF3}
.section.dark-band h2,.section.dark-band h3{color:#fff}
.section.dark-band p{color:#C8D6E1}
.section-head{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:28px;padding-bottom:14px;border-bottom:1px solid var(--line)}
.section-head h2{font:600 clamp(26px,3.2vw,36px)/1.18 var(--serif);margin:6px 0 0;letter-spacing:-.015em;color:var(--navy)}
.section-link{font-size:13.5px;font-weight:600;color:var(--forest);white-space:nowrap}
.section-link:hover{text-decoration:underline}

.page-head{background:#fff;border-bottom:1px solid var(--line);padding:44px 0 34px}
.page-head h1{font:600 clamp(30px,4vw,46px)/1.15 var(--serif);margin:8px 0 10px;color:var(--navy);letter-spacing:-.018em;max-width:900px}
.page-head .lead{max-width:740px;font-size:17px;color:var(--muted);margin:0}
.breadcrumb{font-size:12.5px;color:var(--subtle);margin-bottom:12px}
.breadcrumb a{color:var(--forest)}
.page-body{padding:44px 0 72px;min-height:48vh}

/* Grids & Cards */
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
.grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}
.grid-4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:24px;display:flex;flex-direction:column;gap:10px;transition:border-color .16s,box-shadow .16s;min-width:0}
.card:hover{border-color:var(--gold);box-shadow:var(--shadow)}
.card h3{font:600 20px/1.28 var(--serif);margin:0;color:var(--navy)}
.card h3 a:hover{color:var(--forest)}
.card p{margin:0;color:var(--muted);font-size:14.5px;flex:1}
.card .cover{width:100%;height:175px;object-fit:cover;border-radius:2px;margin-bottom:4px;background:#E8ECE9}
.card-foot{display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid #EEF1EE;font-size:13px;color:var(--subtle)}
.card-link{font-weight:600;color:var(--forest);font-size:13.5px}
.card-field{border-top:3px solid var(--navy)}
.card-field .field-num{font:600 12px/1 var(--mono);color:var(--gold);letter-spacing:.08em}

.split{display:grid;grid-template-columns:1.35fr 1fr;gap:40px;align-items:start}
.callout{background:linear-gradient(140deg,var(--forest) 0%,#0E312C 100%);color:#fff;padding:34px;border-radius:var(--radius);border-left:4px solid var(--gold)}
.callout h2,.callout h3{font:600 26px/1.22 var(--serif);margin:6px 0 12px;color:#fff}
.callout p{color:#DCEBE6;margin:0 0 22px}

.empty{background:#fff;border:1px dashed var(--line-strong);border-radius:var(--radius);padding:28px;color:var(--muted);font-size:14.5px}
.empty strong{display:block;color:var(--navy);margin-bottom:4px;font-family:var(--serif);font-size:18px}

/* Pills & Badges */
.pill{display:inline-flex;align-items:center;padding:3px 9px;border-radius:2px;font:700 11px/1.2 var(--sans);letter-spacing:.05em;text-transform:uppercase;background:var(--forest-bg);color:var(--forest)}
.pill.gold{background:var(--gold-bg);color:#7E601D}
.pill.navy{background:#E8EEF3;color:var(--navy)}
.pill.warn{background:var(--warn-bg);color:var(--warn)}
.pill.danger{background:var(--danger-bg);color:var(--danger)}
.meta{font-size:13px;color:var(--subtle)}
.mono{font-family:var(--mono);font-size:12.5px}

/* Article */
.article-layout{display:grid;grid-template-columns:minmax(0,1fr) 310px;gap:44px;align-items:start}
.article-sheet{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:40px 44px}
.article-cover{width:100%;max-height:420px;object-fit:cover;border-radius:2px;margin:20px 0 26px}
.article-lead{font:400 19px/1.55 var(--serif);color:#263946;padding:18px 22px;background:#F4F6F5;border-left:3px solid var(--gold);margin:18px 0 28px}
.prose{font-size:16.5px;line-height:1.8;color:#1F313D;overflow-wrap:anywhere}
.prose h2{font:600 26px/1.26 var(--serif);margin:34px 0 12px;color:var(--navy);border-bottom:1px solid #ECEFEB;padding-bottom:6px}
.prose h3{font:600 21px/1.3 var(--serif);margin:26px 0 10px;color:var(--navy)}
.prose h4{font:600 17px/1.35 var(--sans);margin:20px 0 8px;color:var(--forest)}
.prose p{margin:0 0 16px}
.prose blockquote{margin:22px 0;padding:16px 22px;background:var(--gold-bg);border-left:3px solid var(--gold);font:italic 17px/1.6 var(--serif);color:#2B3842}
.prose ul,.prose ol{margin:0 0 18px;padding-left:24px}
.prose li{margin-bottom:6px}
.prose code{font-family:var(--mono);font-size:13.5px;background:#EEF1EE;padding:2px 5px;border-radius:2px}
.prose a{color:var(--forest);text-decoration:underline;text-underline-offset:2px}
.md-fig{margin:22px 0}
.md-fig figcaption{font-size:12.5px;color:var(--subtle);margin-top:6px;text-align:center}
.ref-box{margin-top:34px;padding-top:22px;border-top:2px solid var(--navy)}
.ref-list{padding-left:22px;font-size:14px;color:var(--muted)}
.ref-list li{margin-bottom:8px}
.aside-card{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:22px;margin-bottom:18px}
.aside-card h3{font:600 16px/1.25 var(--serif);margin:0 0 12px;color:var(--navy);padding-bottom:8px;border-bottom:1px solid var(--line)}
.cite-text{font-size:13px;background:#F7F6F2;border:1px solid var(--line);padding:12px;border-radius:2px;color:#273B47;margin:0 0 10px;line-height:1.5}
.disclaimer{background:var(--warn-bg);border-left:3px solid var(--gold);padding:13px 16px;font-size:13.5px;color:#5D4715;margin-top:24px}

/* Researcher Avatar */
.avatar{width:68px;height:68px;border-radius:50%;object-fit:cover;background:var(--navy);color:var(--gold-l);display:grid;place-items:center;font:600 22px var(--serif);flex-shrink:0;border:2px solid var(--gold)}
.avatar.lg{width:112px;height:112px;font-size:34px}
.researcher-top{display:flex;gap:14px;align-items:center}

/* Forms & Filters */
.filters{display:flex;flex-wrap:wrap;gap:12px;align-items:end;background:#fff;border:1px solid var(--line);padding:18px;border-radius:var(--radius);margin-bottom:26px}
.filters>div{flex:1;min-width:170px}
.form-card{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:28px;box-shadow:var(--shadow)}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px}
label{display:block;font-size:13px;font-weight:600;color:var(--navy);margin:14px 0 5px}
.filters label{margin-top:0}
input,select,textarea{width:100%;font:inherit;font-size:14.5px;padding:10px 12px;border:1px solid var(--line-strong);border-radius:var(--radius);background:#fff;color:var(--ink);min-width:0}
textarea{min-height:120px;resize:vertical}
input[type=checkbox],input[type=radio]{width:auto;margin:0}
.check-row{display:flex;align-items:start;gap:10px;margin:16px 0;font-size:13.5px;color:var(--muted)}
.check-row input{margin-top:4px}
.notice{padding:13px 16px;border-radius:var(--radius);background:var(--forest-bg);border-left:4px solid var(--forest);color:#143B32;margin:0 0 18px;font-size:14px}
.notice.error{background:var(--danger-bg);border-left-color:var(--danger);color:#6B1F15}
.notice.warn{background:var(--warn-bg);border-left-color:var(--gold);color:#61440E}
.help{font-size:12.5px;color:var(--subtle);margin-top:4px}

/* Tables */
.table-wrap{overflow-x:auto;background:#fff;border:1px solid var(--line);border-radius:var(--radius);margin:14px 0}
table{width:100%;border-collapse:collapse;font-size:14px}
th{background:#F1F3F1;color:var(--navy);font-weight:600;font-size:12.5px;text-transform:uppercase;letter-spacing:.04em;text-align:left;padding:11px 14px;border-bottom:1px solid var(--line)}
td{padding:12px 14px;border-bottom:1px solid #ECEFED;vertical-align:top}
tr:last-child td{border-bottom:0}
.pagination{display:flex;gap:10px;align-items:center;margin:28px 0 0;flex-wrap:wrap}

/* Map & Charts */
.sulteng-map{width:100%;height:auto;display:block;border-radius:var(--radius);border:1px solid var(--line)}
.map-node{cursor:pointer}
.map-node:focus{outline:none}
.map-label{fill:#E8EEF3;font-size:10.5px;font-family:var(--sans);font-weight:500;pointer-events:none;paint-order:stroke;stroke:#0B1F33;stroke-width:3px}
.map-label.active{fill:#E6C97D;font-weight:700}
.bar-chart{width:100%;height:auto;display:block}
.region-panel{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:20px}

/* Footer */
.site-footer{background:var(--navy);color:#C4D2DD;padding:52px 0 28px;border-top:3px solid var(--gold)}
.foot-grid{display:grid;grid-template-columns:1.5fr 1fr 1fr 1.2fr;gap:34px;padding-bottom:34px;border-bottom:1px solid rgba(255,255,255,.1)}
.site-footer h4{font:600 13px/1.2 var(--sans);text-transform:uppercase;letter-spacing:.1em;color:var(--gold-l);margin:0 0 14px}
.site-footer ul{list-style:none;margin:0;padding:0}
.site-footer li{margin-bottom:8px;font-size:13.5px}
.site-footer a:hover{color:#fff;text-decoration:underline}
.foot-bottom{display:flex;justify-content:space-between;align-items:center;padding-top:20px;font-size:12.5px;color:#93A8B8;gap:14px;flex-wrap:wrap}

/* Admin CMS Layout */
.cms-shell{display:grid;grid-template-columns:258px minmax(0,1fr);min-height:100vh;background:#F3F4F2}
.cms-side{background:var(--navy);color:#DCE5EC;display:flex;flex-direction:column;position:sticky;top:0;height:100vh;overflow-y:auto;border-right:1px solid #091726}
.cms-brand{padding:20px 18px;border-bottom:1px solid rgba(255,255,255,.09);display:flex;align-items:center;gap:11px}
.cms-brand b{display:block;font:700 15px/1.1 var(--serif);letter-spacing:.06em;color:#fff}
.cms-brand small{font-size:10.5px;color:var(--gold-l);text-transform:uppercase;letter-spacing:.08em}
.cms-nav{padding:14px 10px;flex:1}
.cms-group{font:700 10px/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:#7D96AB;padding:12px 10px 6px}
.cms-nav a{display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-radius:var(--radius);font-size:13.5px;color:#D4E0E9;margin-bottom:2px}
.cms-nav a:hover{background:rgba(255,255,255,.08);color:#fff}
.cms-nav a.active{background:var(--forest);color:#fff;border-left:3px solid var(--gold)}
.cms-user{padding:14px 16px;border-top:1px solid rgba(255,255,255,.1);background:#081827}
.cms-user b{display:block;font-size:13.5px;color:#fff}
.cms-user small{display:block;font-size:11.5px;color:var(--gold-l);margin-bottom:10px}
.cms-main{min-width:0;display:flex;flex-direction:column}
.cms-top{background:#fff;border-bottom:1px solid var(--line);padding:14px 28px;display:flex;align-items:center;justify-content:space-between;gap:16px}
.cms-top h1{font:600 22px/1.2 var(--serif);margin:0;color:var(--navy)}
.cms-body{padding:26px 28px 56px;max-width:1280px;width:100%}
.kpi{background:#fff;border:1px solid var(--line);border-top:3px solid var(--forest);border-radius:var(--radius);padding:18px 20px}
.kpi.gold{border-top-color:var(--gold)}
.kpi.navy{border-top-color:var(--navy)}
.kpi span{display:block;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:var(--subtle)}
.kpi b{display:block;font:600 30px/1.15 var(--serif);color:var(--navy);margin-top:6px}
.cms-toggle{display:none;background:var(--navy);color:#fff;border:0;padding:8px 12px;border-radius:var(--radius)}

/* Rich Editor Toolbar */
.editor-bar{display:flex;flex-wrap:wrap;gap:5px;padding:8px;background:#F1F3F1;border:1px solid var(--line-strong);border-bottom:0;border-radius:var(--radius) var(--radius) 0 0}
.editor-bar button{background:#fff;border:1px solid var(--line-strong);color:var(--navy);padding:5px 9px;font-size:12px;font-weight:600}
.editor-bar button:hover{background:var(--gold-bg);border-color:var(--gold)}
.editor-area{border-radius:0 0 var(--radius) var(--radius);font-family:var(--mono);font-size:13.5px;min-height:290px}
.editor-preview{background:#fff;border:1px solid var(--line-strong);border-radius:var(--radius);padding:18px 22px;min-height:290px;max-height:500px;overflow-y:auto}
.timeline{border-left:2px solid var(--line-strong);padding-left:16px;margin:14px 0}
.timeline-item{position:relative;margin-bottom:14px;font-size:13.5px}
.timeline-item::before{content:"";position:absolute;left:-22px;top:6px;width:10px;height:10px;border-radius:50%;background:var(--gold);border:2px solid #fff}

/* Auth Page */
.auth-wrap{min-height:76vh;display:grid;place-items:center;padding:40px 20px}
.auth-card{width:100%;max-width:430px;background:#fff;border:1px solid var(--line);border-top:4px solid var(--navy);border-radius:var(--radius);padding:34px;box-shadow:var(--shadow)}
.auth-card h1{font:600 28px/1.2 var(--serif);margin:12px 0 6px;color:var(--navy)}

.map-node.selected .node-dot{fill:#E6C97D!important}
.map-node.selected .node-halo{fill:#E6C97D!important;opacity:.34}
.map-node.selected .map-label{fill:#E6C97D!important;font-weight:700}
/* Responsive */
@media(max-width:1180px){
  .nav-search{display:none}
}
@media(max-width:1024px){
  .hero-inner,.split,.article-layout{grid-template-columns:1fr}
  .grid-4{grid-template-columns:repeat(2,minmax(0,1fr))}
  .foot-grid{grid-template-columns:1fr 1fr}
  .nav-links{gap:12px;font-size:12.5px}
  .cms-shell{grid-template-columns:1fr}
  .cms-side{display:none;position:fixed;left:0;top:0;width:258px;z-index:80}
  .cms-side.open{display:flex}
  .cms-toggle{display:inline-flex}
}
@media(max-width:900px){
  .nav-toggle{display:inline-flex}
  .nav-links{display:none;position:absolute;top:74px;left:0;right:0;background:var(--navy-2);flex-direction:column;align-items:stretch;padding:12px 18px 18px;border-bottom:2px solid var(--gold);gap:0}
  .nav-links.open{display:flex}
  .nav-links a{padding:11px 0;border-bottom:1px solid rgba(255,255,255,.1)}
  .mobile-search{display:flex;gap:8px;margin-top:10px}
  .mobile-search input{flex:1;padding:9px 11px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.24);color:#fff;font-size:13.5px}
  .mobile-search input::placeholder{color:#C3D2DE}
}
@media(max-width:760px){
  .wrap{padding:0 16px}
  .site-utility .wrap{flex-direction:column;align-items:start;gap:4px}
  .site-utility a{margin:0 12px 0 0}
  .nav-row{gap:10px;min-height:66px}
  .nav-links{top:66px}
  .brand{flex:1;flex-shrink:1;gap:9px}
  .brand svg{width:34px;height:34px}
  .brand-text b{font-size:15.5px;letter-spacing:.04em}
  .brand-text small{font-size:9px;letter-spacing:.04em;white-space:normal;line-height:1.2}
  .grid,.grid-2,.grid-4,.form-row,.foot-grid{grid-template-columns:1fr}
  .hero-inner{padding:44px 0 40px;gap:26px}
  .section{padding:42px 0}
  .section-head{flex-direction:column;align-items:start}
  .article-sheet,.form-card,.cms-body{padding:20px 16px}
  .cms-top{padding:14px 16px}
}
@media print{
  .site-utility,.site-header,.site-footer,.aside-card,.actions,.filters{display:none!important}
  .article-layout{grid-template-columns:1fr}
  .article-sheet{border:0;padding:0}
}
`;

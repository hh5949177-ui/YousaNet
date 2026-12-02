const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
app.use(express.json({limit:'2mb'}));
// Vercel serves files in /public through its CDN. Keep static serving for local use only.
if (!process.env.VERCEL) app.use(express.static(path.join(ROOT,'public')));
app.get('/api/status',(req,res)=>{
  let manifest=[]; try { manifest=JSON.parse(fs.readFileSync(path.join(ROOT,'manifest.json'),'utf8')); } catch {}
  res.json({ok:true,name:'WHYA FILM',providerFramework:'ValoraFilm Providers',providerCount:manifest.length,integrations:'Provider modules are present as reference only; external sources are not executed automatically.'});
});
app.get('/api/genres',(req,res)=>res.json(['Semua','Action','Adventure','Animation','Comedy','Crime','Documentary','Drama','Fantasy','Horror','Mystery','Romance','Sci-Fi','Thriller']));
app.get('/api/library',(req,res)=>res.json([
 {id:'bbb',title:'Big Buck Bunny',year:2008,genre:'Animation',rating:'7.5',duration:'10 min',description:'A cheerful animated short film about a gentle giant rabbit and a group of mischievous forest creatures.',poster:'https://peach.blender.org/wp-content/uploads/title_anouncement.jpg?x11217',backdrop:'https://peach.blender.org/wp-content/uploads/bbb-splash.png',video:'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',tag:'OPEN MOVIE',featured:true},
 {id:'sintel',title:'Sintel',year:2010,genre:'Fantasy',rating:'7.4',duration:'15 min',description:'An independent fantasy short film from the Blender open movie project.',poster:'https://durian.blender.org/wp-content/uploads/2010/06/poster_sintel.jpg',backdrop:'https://durian.blender.org/wp-content/uploads/2010/05/sintel-poster.jpg',video:'https://media.w3.org/2010/05/sintel/trailer.mp4',tag:'OPEN MOVIE'},
 {id:'tears',title:'Tears of Steel',year:2012,genre:'Sci-Fi',rating:'7.0',duration:'12 min',description:'A science-fiction short film produced by the Blender Foundation.',poster:'https://mango.blender.org/wp-content/uploads/2013/05/01_thom_celia_bridge.jpg',backdrop:'https://mango.blender.org/wp-content/uploads/2013/05/01_thom_celia_bridge.jpg',video:'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',tag:'OPEN MOVIE'},
 {id:'elephants',title:'Elephants Dream',year:2006,genre:'Animation',rating:'7.2',duration:'11 min',description:'A surreal animated short exploring a strange machine world.',poster:'https://orange.blender.org/wp-content/themes/orange/images/media/gallery/s1_proog.jpg',backdrop:'https://orange.blender.org/wp-content/themes/orange/images/media/gallery/s1_proog.jpg',video:'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',tag:'OPEN MOVIE'}
]));
app.get('*',(req,res)=>res.sendFile(path.join(ROOT,'public','index.html')));
// Vercel detects this root server.js entry and runs the exported Express app.
// For local development, use: node server.js (see local runner below).
if (require.main === module) {
  app.listen(PORT, '0.0.0.0', () => console.log(`WHYA FILM running at http://localhost:${PORT}`));
}

module.exports = app;

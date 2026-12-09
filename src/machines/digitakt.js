const xs=[-1.75,-1.262,-.768,-.282,.204,.691,1.186,1.672];
export const machine={id:'digitakt',name:'Elektron Digitakt',asset:'/machines/digitakt/Elektron_Digitakt.gltf',center:[-.364,1.70,0],tracks:['Kick','Snare','Tom','Clap','Cowbell','Closed hat','Open hat','Cymbal'],controls:[
{id:'trk',label:'TRK',x:-2.406,y:1.214,z:.61,w:.40,h:.25,description:'Sélectionne la piste à modifier avec une touche TRIG.'},
{id:'rec',label:'REC',x:-1.748,y:1.214,z:.61,w:.40,h:.25,description:'Active le mode de programmation en grille.'},
{id:'play',label:'PLAY',x:-1.259,y:1.214,z:.61,w:.40,h:.25,description:'Lance la lecture du pattern.'},
{id:'stop',label:'STOP',x:-.773,y:1.214,z:.61,w:.40,h:.25,description:'Arrête la lecture.'},
{id:'tempo',label:'TEMPO',x:-.7,y:1.582,z:.61,w:.25,h:.25,description:'Règle la vitesse du rythme.'},
{id:'level',label:'LEVEL',x:-2.461,y:2.346,z:.89,w:.32,h:.32,description:'Règle le volume de la piste active.'},
{id:'master',label:'MASTER',x:-2.461,y:2.936,z:.89,w:.32,h:.32,description:'Règle le volume général.'},
...['trigparams','src','fltr','amp','lfo'].map((id,i)=>({id,label:['TRIG','SRC','FLTR','AMP','LFO'][i],x:[-.031,.413,.856,1.302,1.743][i],y:1.833,z:.61,w:.25,h:.25,description:'Page de paramètres'})),
...Array.from({length:8},(_,i)=>({id:'encoder'+i,label:'ABCDEFGH'[i],x:[-.012,.575,1.162,1.744][i%4],y:i<4?2.946:2.346,z:.89,w:.32,h:.32,description:'Encodeur du paramètre affiché'})),
...Array.from({length:16},(_,i)=>({id:`step${i}`,label:String(i+1),x:xs[i%8],y:i<8?.528:.005,z:.61,w:.405,h:.405,description:`Pas ${i+1} du séquenceur. En mode TRK, sélectionne une piste audio parmi les huit premières.`}))]};
export const lessons=[
{title:'Entrer en mode grille',instruction:'Appuie sur REC pour commencer à programmer des notes.',targets:['rec'],done:s=>s.record},
{title:'Choisir le kick',instruction:'Clique sur TRK, puis sur la touche 1. Sur la vraie machine, maintiens TRK pendant la sélection.',targets:['trk','step0'],done:s=>s.track===0&&s.selected},
{title:'Programmer la pulsation',instruction:'Active les pas 1, 5, 9 et 13. Chaque pas déclenche le kick.',targets:['step0','step4','step8','step12'],done:s=>[0,4,8,12].every(i=>s.pattern[0][i])},
{title:'Ajouter un clap',instruction:'Sélectionne la piste 4 avec TRK, puis active les pas 5 et 13.',targets:['trk','step3','step4','step12'],done:s=>s.track===3&&s.pattern[3][4]&&s.pattern[3][12]},
{title:'Écouter le résultat',instruction:'Appuie sur PLAY pour écouter ton premier beat.',targets:['play'],done:s=>s.playing}];

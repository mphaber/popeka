/* Popeka! • Discovery illustrations. Each friend is drawn in local coordinates,
   with independent body motion, expression and secondary animation. */
(() => {
  'use strict'
  window.FRIENDS = [
    ['Moon Jelly', 'She wears a flower that only blooms underwater.'],
    ['Reef Pony', 'He can tie a bow in a strand of seaweed with his tail.'],
    ['Coral Octopus', 'She can start a standing ovation all by herself.'],
    ['Lantern Fly', 'His little light shows sleepy beetles the way home.'],
    ['Petalwing', 'Her wings smell like the first flower she visits each day.'],
    ['Clover Frog', 'He grows a fresh umbrella every spring.'],
    ['Sugar Bunny', 'She leaves a trail of sprinkles whenever she hops.'],
    ['Taffy Bat', 'He sleeps upside down in the candy wrappers.'],
    ['Cloud Lamb', 'She makes tiny rainbows when she sneezes.'],
    ['Jade Turtle', 'His shell hums when a crystal is nearby.'],
    ['Amethyst Drake', 'She breathes little purple gems when she hiccups.'],
    ['Amber Crab', 'He plays a duet with his own echo.'],
    ['Comet Fox', 'She sweeps stardust into piles with her tail.'],
    ['Orbit Owl', 'He can hear a shooting star before it appears.'],
    ['Star Whale', 'She sings the constellations to sleep.']
  ].map(([name, fact]) => ({ name, fact }))
  const { sin, cos, PI, abs, max } = Math
  const turn = 2*PI, ice='#e9feff', white='#fff', cream='#fffbd7', ink='#27154f', sun='#ffdf6d'
  const outlines=new Map()
  let c,t,blink
  function pigment(f,s,w=2,p){
    if(f){ c.fillStyle=f; p?c.fill(p):c.fill() }
    if(s){ c.strokeStyle=s;c.lineWidth=w; p?c.stroke(p):c.stroke() }
  }
  function path(d,f,s,w) {
    let p=outlines.get(d)
    if(!p){p=new Path2D(d);outlines.set(d,p)}
    pigment(f,s,w,p)
  }
  function ellipse(x,y,a,b,f,r=0,s,w){
    c.beginPath();c.ellipse(x,y,a,b,r,0,turn);pigment(f,s,w)
  }
  function dot(x,y,a,f,s,w){ellipse(x,y,a,a,f,0,s,w)}
  function stops(g,cs){cs.forEach((v,i)=>g.addColorStop(i/(cs.length-1),v));return g}
  function color(x,y,a,...colors){return stops(c.createRadialGradient(x,y,0,x,y,a),colors)}
  function fade(y1,y2,...colors){return stops(c.createLinearGradient(0,y1,0,y2),colors)}
  function grad(x,y,w,h,...colors){return stops(c.createLinearGradient(x,y,w,h),colors)}
  function sym(draw){for(let side of [1,-1]){c.save(); c.scale(side,1);draw(side); c.restore()}}
  function at(x,y,r,draw,sx=1,sy=sx){c.save(); c.translate(x,y); c.rotate(r); c.scale(sx,sy);draw(); c.restore()}
  function star(x,y,a,f=cream,angle=0){
    at(x,y,angle,()=>path('M0 -10 Q1 -1 9 0 Q1 1 0 10 Q-1 1 -9 0 Q-1 -1 0 -10Z',f),a*.1)
  }
  function gloss(x,y,r=0,n=1){
    at(x,y,r,()=>{ellipse(0,0,15,5,'#ffffffa8');dot(-21,2,3,'#ffffffbe')},n)
  }
  function blossom(x,y,r,petal=cream,center=sun,angle=0){
    at(x,y,angle,()=>{
      for(let j=0;j<6;j++){let a=j*PI/3;ellipse(6*sin(a),-6*cos(a),4.2,4.7,petal,a)}
      dot(0,0,4,center,'#ffae56',.65);dot(-1.2,-1.4,1.3,white)
    },r*.1)
  }
  function eye(x,y,size=1){
    at(x,y,0,()=>{
      if(blink<.18){path('M-8 1Q0 -7 8 1',null,ink,3);return}
      c.scale(1,blink)
      ellipse(0,0,8.6,10.5,fade(-10,10,'#160e3f','#2a1456','#6647a3'),0,'#251449',1.8)
      ellipse(-2.6,-4,3.5,3.8,white,.32);dot(3.2,3.2,1.8,'#b8ecff')
    },size)
  }
  function face(x,y,gap,scale=1,blush='#ff7994',smile=0){
    for(let i of [-1,1]){
      ellipse(x+i*(gap+11*scale),y+14*scale,12*scale,6*scale,blush,i*-.09)
      eye(x+i*gap,y,scale)
    }
    at(x,y+6*scale,0,()=>{
      if(smile===1){path('M-9 1 Q0 6 9 1 C8 15 -8 15 -9 1Z',ink,ink,2);ellipse(0,8,4,2.6,'#ff99b0')}
      else if(smile===2){path('M-12 3 Q-6 12 0 4 Q6 12 12 3',null,ink,2.9);ellipse(0,1,4,3,ink)}
      else path('M-8 2 C-5 10 5 10 8 2',null,ink,3.2)
    },scale)
  }
  function gem(x,y,w,h,r,colors){
    at(x,y,r,()=>{
      const [l,m,d]=colors
      path('M0 -10L8 -4L7 6L0 10L-7 6L-8 -4Z',d)
      path('M0 -10L8 -4L-8 -4Z',l)
      path('M-8 -4L0 10L-7 6Z',m)
      path('M-8 -4L8 -4L0 10Z',grad(-6,-4,7,5,l,m,d))
      path('M-8 -4L-2 -4L0 10Z','#ffffff72')
      path('M-8 -4L8 -4L0 10L-8 -4L0 -10L8 -4L7 6L0 10L-7 6L-8 -4',null,'#edffffaa',.6)
    },w/16,h/20)
  }
  function constellation(points){
    c.beginPath();for(let [x,y] of points)c.lineTo(x,y);pigment(null,'#fffbdb9e',1.25)
    for(let [x,y,r] of points)if(r)star(x,y,r*(.95+.12*sin(3*t+x)));else dot(x,y,2,ice)
  }
  function jelly(){
    let pulse=sin(3.25*t)
    for(let j=-3;j<=3;j++){
      let len=87-3.5*j*j+10*cos(2*t+2*j)
      c.beginPath()
      for(let i=0;i<=22;i++){
        let p=i/22
        c.lineTo(j*(19-4*p)+p*(11*sin(7*p-3*t+j*.65)+14*sin(t*2)),9+len*p)
      }
      pigment(null,fade(10,95,'#9a3eba','#ff98ce','#7dffe9'),j%2?12:8)
      pigment(null,'#ffffff62',2.5)
    }
    at(0,-12,.043*sin(t*1.5),()=>{
      path('M-91 10 C-101 -121 101 -121 91 10 Q90 42 0 40 Q-90 42 -91 10Z',
        color(-36,-67,128,'#fff0d1','#ff9ebc','#ba74ef','#61dcff'), '#ffe4ff',2.5)
      sym(()=>path('M28 -75Q72 -59 73 -2 Q81 -63 28 -75','#ffffff30'))
      for(let j=-3;j<=3;j++){
        let y=21-1.2*j*j+2*sin(t*3+j)
        ellipse(23*j,y,21,20,fade(y-21,y+21,'#e995ff00','#a17ff3','#94faff'))
      }
      gloss(-37,-63,-.56,1.05)
      dot(-65,-17,3,'#ffe4dd');dot(-70,-11,2,'#fff5db')
      face(0,-11,30,.93,'#ff88ae')
      blossom(52,-53,23,cream,sun,.3*sin(t*1.5))
    },1+pulse*.028,1-pulse*.042)
  }
  function pony(){
    at(12,0,-.05+.055*sin(2*t),()=>{
      at(-30,22,.25+.22*sin(6*t),()=>{
        path('M5 1Q-44 -58 -54 -18Q-54 -8 -45 -5Q-68 20 -40 22Q-30 46 5 4Z',fade(-33,25,'#95ffff','#44d5ef','#7666ef'),ice)
        path('M-46 -5Q-16 0 -4 8M-40 22L-10 9',null,'#dfffffaa',2)
      })
      for(let i=0;i<5;i++)ellipse(-46+2*i,-50+i*18,18,12,fade(-71,51,'#ff8470','#ff4267','#d63888'),-1+i*.6,'#ffd39c',1.7)
      at(-26,57,.09*sin(t*3),()=>{
        path('M0 -27 C-50 -7 -43 47 -5 48 C25 51 34 13 10 10 C-9 8 -14 32 -2 31 C-3 20 12 23 8 30 Q0 41 -13 27 Q-22 7 11 0Z',
          color(-22,-9,64,'#ffeb75','#ffac37','#ef5a31'),'#ffd881',2.7)
      })
      path('M-49 -16 C-59 22 -67 68 -20 67 C31 69 47 22 18 -11Z',color(-24,15,58,'#ffef80','#ffae27','#f3652f'),'#ffbf76',2)
      ellipse(7,27,26,34,fade(-7,61,cream,'#ffe07e','#ffbe4e'),.31)
      path('M-9 16Q9 24 33 16M-11 29Q7 39 30 32M-10 43Q7 53 23 46',null,'#e8803773',2)
      at(-18,18,sin(t*4)*.21,()=>path('M-2 -5 C-43 -31 -44 20 -4 7Q7 3 -2 -5Z',fade(-13,15,'#b1fff8','#26cbd9','#2898d1'),ice))
      at(0,-42,.06*sin(2.3*t),()=>{
        path('M-48 -28Q-65 -68 -37 -50 Q-41 -85 -20 -59 Q-7 -85 3 -46 Z',fade(-69,-25,'#ffbd67','#ff6d3a','#e52d6d'),'#ffe5b5')
        path('M-47 23 C-82 -20 -31 -71 18 -50 Q50 -39 52 -2 Q56 10 69 5 L70 27 Q54 23 37 32 C14 45 -30 47 -47 23Z',
          color(-12,-31,82,'#fff695','#ffd333','#ff8e23','#f5544b'),'#ffdfa5',2.3)
        ellipse(71,16,10,16,fade(0,32,'#fff19c','#ffc85d','#fa6842'),-.16,'#ffe1a0',2)
        ellipse(75,16,4.7,10,'#b44d41',-.16)
        gloss(-23,-35,-.45,1);eye(-2,0,1.12);ellipse(-19,16,11,6,'#ff7c73')
        path('M19 14Q22 23 32 20',null,'#8a3436',3)
        for(let [x,y,r] of [[-37,-2,4],[-32,-12,3],[-42,-10,2]])dot(x,y,r,'#fff9af')
      })
    })
  }
  function octopus(){
    sym(side=>{
      for(let j=0;j<4;j++){
        let x=15+j*15,y=18-j*7,wave=sin(3*t+.7*j+side)
        let x2=15+j*28,y2=90-4*j*j+8*wave
        c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x-4,55,x2+8*wave,y2+18,x2,y2-9)
        let col=fade(y,y2,'#9c1457','#ff5980','#ff998b')
        pigment(null,'#ffd0b5',26);pigment(null,col,23)
        if(j){
          for(let k=0;k<3;k++)dot(x2-6-6*k,y2-5-2*k*k,3,'#ffdbbf')
        }
      }
    })
    at(0,-26,.04*sin(2*t),()=>{
      ellipse(0,0,79,71,color(-31,-43,126,'#ffe3a5','#ff7562','#f43767','#9e2374'),0,'#ffd4ac',2.5)
      ellipse(0,27,73,40,fade(-5,72,'#ff869600','#ffa6ac64'))
      gloss(-39,-50,-.52,1.2)
      for(let i=0;i<4;i++)dot(28+10*i,-42+2.6*i*i,5-i*.7,'#ffd899ad')
      face(0,8,29,1.12,'#ff9fa7',1)
      at(48,-52,.2+.12*sin(1.5*t),()=>{
        path('M0 -21 L6 -8L21 -6L10 4L13 19L0 12L-13 19L-10 4L-21 -6L-6 -8Z',fade(-21,19,'#fff7a2','#ffbf37','#fa753d'),'#ffe3a1',2.4)
        dot(-3,-4,3,cream);dot(3,5,1.7,'#f88744')
      })
    },1+.017*sin(3*t),1-.021*sin(3*t))
  }
  function feelers(x,y,l,col){
    sym(side=>{
      at(x,y,.25+.13*sin(3*t+side),()=>{
        path('M0 2Q-4 -40 22 -44',null,col,5)
        dot(22,-44,8,color(19,-49,13,white,sun,'#ff7c3a'),cream,2)
      },l)
    })
  }
  function lantern(){
    let q=.5+.5*sin(3*t)
    dot(0,58,65,color(0,58,65,'#ffff94','#ffed4688','#ffdf1a00'))
    ellipse(0,36,35,58,fade(-25,94,'#3f2969','#213156','#26bcab','#eeef54'),0,ice)
    ellipse(0,64,31,33,color(0,55,47,white,cream,'#fff052','#eb992c'),0,cream,2.5)
    dot(0,65,31+23*q,color(0,65,31+23*q,'#fff7b7bb','#fff58600'))
    path('M-31 31 Q0 49 31 31 M-33 18 Q0 32 33 17',null,'#5ff6d3',5)
    sym(side=>{
      at(28,15,.38*sin(12*t)+.07*side,()=>{
        path('M1 -5 C33 -72 106 -45 71 -6 Q50 17 1 3Z',grad(19,-55,57,3,'#acffff','#b3d7ffa6','#7794f0b0'),ice,2)
        path('M0 0 C71 1 61 72 31 47 Q10 29 0 0Z',fade(1,44,'#a9ffff','#6e92e7ae'),ice)
        path('M14 -6L64 -27 M11 6L36 34',null,'#ffffff90',2);dot(56,-9,3.5,white)
      })
      ellipse(26,25,8,17,'#304873',-.4+.17*sin(5*t+side),'#83f9dd')
    })
    feelers(18,-64,.9,'#92ffd0')
    ellipse(0,-34,57,55,color(-15,-74,95,'#8cf9bf','#20c59b','#235081','#1b1753'),0,'#b5ffde',2.5)
    gloss(-22,-71,-.42,1);face(0,-30,21,1,'#ff91a1')
    star(0,-64,10,sun)
  }
  function butterfly(){
    sym(side=>{
      at(5,2,.07*sin(4*t),()=>{
        path('M0 0 C39 -121 149 -114 99 -16 Q93 -2 69 4 C136 36 63 123 26 62 Q14 46 0 0Z',
          color(26,1,105,'#fe972d','#ff7c7c','#ce338f','#5327a2'),'#ffd3ed',2.7)
        path('M12 -13 C41 -87 119 -102 86 -36 Q74 -15 12 -13Z',grad(15,-13,86,-70,'#ffbf47','#ffdc71','#ff81a8'),cream,1.5)
        path('M21 13 C79 -6 99 45 61 58 Q37 62 21 13Z',fade(10,58,'#fff992','#ffa65e','#ff5bad'),cream,1.5)
        path('M32 -20 C83 -39 67 -86 42 -48Z',fade(-60,-17,'#fd78d5','#db2a88'))
        for(let [x,y,r] of [[77,-74,4],[89,-69,3],[97,-58,3],[67,-5,4],[76,63,3],[57,69,4.5]])dot(x,y,r,cream)
        blossom(51,32,15,cream,'#ffae28',.6);star(76,-45,10)
      },.93+.06*sin(5*t),1)
    })
    ellipse(0,23,22,51,fade(-22,72,'#a651b4','#513280','#321961'),0,'#ffbce9')
    path('M-19 36Q0 45 19 36 M-15 53Q0 59 15 53',null,'#ffafbe',6)
    feelers(12,-40,.97,'#ffd0b1')
    ellipse(0,-15,43,43,color(-12,-47,81,'#ffe591','#ff95a8','#df5cb2','#823f9e'),0,'#ffe6d0',2)
    face(0,-13,16,.78,'#ffbdd1');gloss(-15,-44,-.36,.8)
    blossom(23,-49,13)
  }
  function frog(){
    sym(side=>{
      at(63,47,.1*sin(2.6*t+side),()=>{
        ellipse(4,11,27,42,fade(-29,54,'#c5ff59','#55d437','#07896c'),.43,'#c8ff9e')
        for(let i=0;i<3;i++)ellipse(11+13*i,36-3*i,11,8,'#64e352',-.2,'#c7ff88',1.7)
      })
    })
    ellipse(0,39,61,53,color(-5,70,77,'#dfff8c','#2dba3e','#008478'),0,'#adffa4')
    ellipse(0,48,45,39,fade(9,87,'#ffd781',cream,'#ffed84'))
    sym(side=>{
      ellipse(43,52,15,30,fade(22,81,'#449144','#8feb54'),.23+.08*sin(2*t+side))
      for(let i=0;i<3;i++)ellipse(25+11*i,81-abs(i-1)*2,7,9,'#9ef566',0,'#d4ff8c',1.4)
    })
    at(0,-9,sin(2*t)*.046,()=>{
      at(2,-36,.24*sin(t*1.74),()=>{
        path('M0 2Q-3 -20 2 -37',null,'#b9ef68',5)
        sym(()=>path('M1 -31Q-2 -62 37 -60Q34 -26 1 -31Z',fade(-60,-31,'#e8ff67','#4fc834'),'#c1ff82',2))
      })
      path('M-78 4Q-77 -11 -60 -19Q-64 -66 -29 -63Q-12 -63 -6 -46Q0 -49 6 -46Q12 -63 29 -63Q64 -66 60 -19Q77 -11 78 4C81 74 -81 74 -78 4Z',
        color(-25,-47,102,'#eaff82','#99ee34','#4fcf44','#108f55'),'#c9ff8e',3)
      ellipse(0,27,59,24,fade(0,53,'#d3ff7a','#fff5a7'))
      sym(()=>{ellipse(34,-30,20,22,cream);eye(34,-30,1.37);ellipse(53,6,13,7,'#ff9982');dot(7,-3,2.2,'#479742')})
      path('M-22 9Q0 17 22 9Q0 43 -22 9Z',ink,ink,3)
      ellipse(0,21,9,4,'#ff9ea0')
    })
  }
  function bunny(){
    sym(side=>{
      at(26,-41,.31+.08*sin(3*t+side),()=>{
        ellipse(0,-29,22,42,fade(-71,13,cream,'#ffe2e4','#ee85b2'),0,white,2)
        ellipse(0,-30,11.5,30,fade(-61,0,'#ff82ac','#ffc6af'))
        path('M-9 -52Q0 -44 11 -43 M-12 -34Q0 -23 11 -24',null,'#fff5deab',6)
      })
    })
    dot(54,64,21,fade(44,85,white,'#ffcddd','#f681a8'),white)
    ellipse(0,50,54,47,fade(5,99,'#eb94c0','#fff5e5','#ffb8d5'),0,white)
    sym(side=>{
      ellipse(43,46,14,25,fade(25,67,'#f7b1cc','#fff7dd'),.87+sin(3*t+side)*.23,white)
      ellipse(27,85,23,19,fade(68,106,cream,'#ffc5da'),side*.12,white)
      ellipse(27,89,13,10,'#ff9bb6')
    })
    at(0,-9,.08*sin(2*t),()=>{
      ellipse(0,0,76,58,color(-15,-38,104,white,cream,'#fff4ed','#ffc0d4'),0,white)
      path('M-42 -31 C-56 -57 -22 -57 -13 -72 Q-3 -84 6 -69 C42 -63 35 -41 55 -41 Q48 -23 20 -24 Q-11 -18 -17 -35 Q-32 -23 -42 -31Z',fade(-78,-21,'#ffcaad','#fc8db8','#d966b8'),'#fff7e6')
      for(let [x,y,r,f] of [[-24,-42,.6,sun],[-6,-60,-.3,ice],[11,-46,1,'#74fff6'],[30,-36,-1,'#ffdc6a'],[-7,-39,.5,cream]])ellipse(x,y,2.5,6,f,r)
      face(0,8,27,1.05,'#ffa2ba',2)
      star(-56,-12,7,'#ffc04b');star(-49,-21,4,'#ffc04b')
    })
  }
  function bat(){
    sym(side=>{
      at(40,14,-.18+.14*sin(4.1*t),()=>{
        path('M0 -12 Q28 -72 70 -56 Q45 -31 74 12 Q40 0 46 33 Q25 13 14 49Z',fade(-54,39,'#5edaff','#805efb','#702aa6'),'#d1c9ff',2.8)
        path('M4 4Q28 -28 62 -52 M13 10Q40 -18 65 8 M15 13Q29 4 45 31',null,'#c6e7ff84',2)
        star(34,-26,7);dot(47,-31,2.8,'#ffda8a')
        path('M-5 0L29 -21L37 0L30 22Z',grad(0,-15,33,23,'#ffd785','#ff6598','#ab3681'),cream)
        path('M24 -15L32 16',null,cream,4)
      })
      at(41,-34,.43+.077*cos(3*t+side),()=>{
        path('M-21 -2Q-29 -66 11 -58Q34 -24 13 12Z',fade(-57,4,'#cc8dfa','#7947d9'),'#f3a5fa',3)
        ellipse(-1,-28,11,19,'#fc96b0')
      })
      ellipse(17,68,12,17,'#8351b3',side*.5,'#f9c0ed')
    })
    ellipse(0,7,65,65,color(-25,-30,103,'#ffb6c3','#c765dc','#7034a0','#4e286c'),0,'#e5a9ff',3)
    ellipse(0,41,38,29,fade(12,71,'#ffbacb','#ff8dbd','#af63dd'))
    path('M-35 39Q-20 30 -8 41T18 42Q27 35 36 42M-25 57Q-10 46 2 56T25 54',null,cream,6)
    face(0,-6,24,1,'#ff90b9')
    path('M-9 5L-5 12L-4 8 M9 5L5 12L4 8',white,white,1)
    gloss(-24,-36,-.5,.75)
    star(24,-37,8)
  }
  function lamb(){
    sym(side=>{
      for(let j=0;j<2;j++)ellipse(22+j*35,62-j*8,12,23,fade(27,85,'#783987','#ff9b9c','#b34588'),-.15+.17*sin(4*t+j+side),cream)
    })
    function puff(x,y,r){
      dot(x,y,r,color(x-r*.33,y-r*.55,r*1.7,white,'#fff5dc','#ffcae6','#a486db'),'#fff9e2',1.6)
    }
    for(let j=0;j<11;j++){let a=j*turn/11;puff(69*sin(a),-10-50*cos(a),30+2*sin(t*2+j))}
    puff(0,2,69)
    sym(side=>{
      at(49,-9,-.1+.18*sin(2*t+side),()=>{
        ellipse(16,10,24,14,fade(-4,24,'#ffd2bd','#e684a7','#aa4888'),.33,cream)
        ellipse(21,13,11,6,'#c9518b',.35)
      })
    })
    ellipse(0,1,52,52,color(-14,-24,73,'#ffedbd','#ffc4af','#e079a0'),0,'#fff3dc',2)
    face(0,4,21,.9,'#ff8791',2)
    for(let j=-1;j<=1;j++)puff(27*j,-46+5*abs(j),24)
    blossom(37,-40,17,'#91ffe9','#ffd453',t*.25)
  }
  function turtle(){
    const jade=['#acffef','#1addb8','#126ca2']
    at(0,2,.055*sin(2*t),()=>{
      sym(side=>{
        at(45,20,.32*sin(2.4*t+side),()=>{
          path('M0 0Q54 -7 68 44Q19 51 0 0Z',fade(0,47,'#a6ff80','#11bda2','#1689a9'),'#c2ffce')
          ellipse(45,26,10,4,'#78fdc8',.4)
        })
        ellipse(47,64,15,24,fade(40,83,'#bcff83','#12bd99'),-.37+.2*cos(2*t+side),ice)
      })
      ellipse(0,1,80,72,color(-22,-41,117,'#83ffe8','#08bda4','#096388','#143e66'),0,'#acf9d1',3)
      for(let i=-2;i<=2;i++)gem(31*i,-47+i*i*9,28,30,i*.33,jade)
      gem(0,-54,38,47,0,jade);star(-7,-68,7)
      ellipse(0,39,68,42,fade(-2,80,'#00b49a','#68fa9c','#1c9795'),0,'#a7ffb1',4)
      ellipse(0,20,53,46,color(-13,-11,75,'#ecff93','#78f778','#23cd88'),0,'#d6ffc8',2.7)
      face(0,22,22,.98,'#ffa086')
      for(let i=-1;i<=1;i++)ellipse(10*i,-9+4*abs(i),4,6,'#2db9759f',i*.45)
    })
  }
  function dragon(){
    let violet=['#fff3ff','#c474ff','#5635c0']
    sym(side=>{
      at(47,20,.25*cos(t*4),()=>{
        path('M-5 6Q22 -42 62 -34Q41 -22 63 26Q32 10 26 40Q15 24 -2 35Z',
          fade(-37,32,'#edc6fc','#ce85eb','#5a37a7'),'#dfbfff',2.5)
        path('M0 0L47 -23L23 26M47 -23L52 12',null,'#fff1ff90')
      })
    })
    at(-12,49,.19*sin(t*3),()=>{
      path('M3 19Q-70 49 -77 -15Q-45 10 -9 -11Z',fade(-22,30,'#8c7cdd','#754bb1','#583592'),ice)
      gem(-76,-14,21,27,-.82,violet)
    })
    ellipse(0,44,51,51,fade(-5,98,'#402394','#8f6adc','#6834ac'),0,'#efbbff')
    ellipse(0,57,31,32,fade(25,94,'#ffb9df','#fffab4'))
    sym(side=>{
      ellipse(35,79,19,15,fade(63,94,'#ce92ff','#7938bd'),.3,'#dfaffe')
      ellipse(35,41,12,22,fade(17,65,'#7135b3','#cc8ef5'),.3+.17*sin(4*t+side),'#e0b1ff')
    })
    at(0,-23,.055*sin(1.85*t),()=>{
      sym(()=>{
        gem(46,-46,24,67,.42,['#fffda9','#ffb866','#ce42b9'])
        path('M44 -15Q59 -44 86 -43Q89 -9 60 5Z',fade(-41,-2,'#9c8aff','#e1acff','#da5ddf'),ice)
      })
      ellipse(0,0,68,58,color(-26,-37,98,'#ffedff','#ba95ff','#a459d2','#623394'),0,'#e3d7ff',2.5)
      ellipse(0,22,42,27,fade(-4,52,'#efa3ec','#ffc1db'))
      face(0,2,26,1.05,'#ff96cb')
      gem(0,-45,24,34,0,violet);star(-5,-51,7)
      for(let i of [-1,1])gem(19*i,-37,10,18,i*.35,violet)
      path('M-10 12L-6 18L-4 15M10 12L6 18L4 15',white,white,1)
    })
  }
  function crab(){
    let amber=['#fff495','#ffac29','#ee4d29']
    sym(side=>{
      for(let i=0;i<3;i++){
        at(42,19+i*7,i*.32+.08*sin(t*3+side+i),()=>{
          path('M0 0 Q39 -6 52 23 Q58 34 56 39 Q32 14 0 17Z',fade(-3,35,'#ffbb4f','#ff5440','#b43246'),'#ffde86')
        })
      }
      at(43,8,sin(t*3+side)*.16,()=>{
        path('M0 13 Q53 -1 41 -36L24 -35Q30 -5 0 -5Z',fade(-30,16,'#fed15a','#f23f32'),cream)
        at(33,-43,.4+.1*sin(4*t),()=>{
          path('M-5 12Q-47 -14 -9 -49L-1 -20L15 -55Q51 -24 24 -3Q8 10 -5 12Z',
            color(-8,-35,55,'#fff386','#ff972e','#ec4c2c','#c23042'),'#ffe595',2.5)
          gem(16,-20,17,25,.24,amber)
          dot(-13,-20,4,'#ffe790')
        })
      })
    })
    ellipse(0,16,69,50,color(-12,-28,98,'#fffda0','#ffac33','#f66627','#cf2637'),0,cream,2.5)
    sym(()=>{dot(25,-13,20,'#ffb134',cream,2);dot(25,-14,14,cream);eye(25,-13,1.02);ellipse(43,9,11,5,'#ff8b7d')})
    path('M-12 8 Q0 22 12 8',null,ink,3)
    for(let i=-2;i<=2;i++)gem(21*i,41-3*i*i,21,30-3*abs(i),-.1*i,amber)
    star(-5,36,8)
  }
  function fox(){
    at(-14,44,sin(1.9*t)*.095,()=>{
      path('M0 9 C80 26 52 -46 105 -70 Q98 -42 115 -13 C145 68 12 75 0 9Z',
        grad(24,66,108,-49,'#6a33b0','#f46292','#ff9a62','#ffe79b'),'#ffe3a5',2)
      path('M105 -70Q98 -42 115 -13Q87 2 70 -20Q79 -56 105 -70',cream)
      constellation([[52,32,6],[80,23],[92,5,7]])
    })
    ellipse(-13,45,42,49,fade(1,91,'#8754ae','#f56478','#ad568f'),0,'#ffad9c')
    ellipse(-13,54,25,28,fade(26,85,'#ffad8f','#fffec9'))
    for(let j of [-1,1])ellipse(-13+20*j,84,16,10,cream)
    at(-14,-18,.05*sin(1.7*t),()=>{
      sym(side=>{
        at(46,-32,.06*sin(2.6*t+side),()=>{
          path('M-21 -11Q-8 -42 25 -58 Q44 -31 23 20Z',fade(-56,15,'#583798','#fa637e','#ffc04a'),cream)
          path('M-6 -15 Q5 -35 22 -45Q29 -20 16 -6Z','#7d386a')
        })
      })
      path('M0 -60 Q50 -61 65 -5 L83 12 Q44 59 0 54 Q-44 59 -83 12 L-65 -5 Q-52 -61 0 -60Z',color(0,-52,114,'#ffe393','#ff9d47','#eb596e','#a947a2'),'#ffe6c3',2.5)
      sym(()=>path('M0 23 Q38 -14 81 12 Q46 55 0 53Z',fade(7,52,cream,'#ffdca6')))
      face(0,8,27,1.01,'#ff906f',2)
      constellation([[-34,-38],[-20,-26,5],[0,-35,10],[12,-18],[28,-31,6]])
    })
  }
  function owl(){
    ellipse(0,0,110,28,null,-.34,'#fdefa3',7)
    sym(()=>ellipse(22,78,17,12,fade(67,90,'#fff278','#ff9959'),0,cream))
    path('M-63 -30L-69 -91Q-42 -82 -32 -67Q0 -83 32 -67Q42 -82 69 -91L63 -30 Q99 85 0 80Q-99 85 -63 -30Z',color(-31,-54,159,'#a69dff','#6452d7','#4f2f9e','#111847'),ice,2.5)
    ellipse(0,28,44,46,fade(-13,75,'#9879d9','#c2c1ff','#8cfffc'))
    sym(side=>{
      at(55,0,.2*sin(2.6*t+side),()=>{
        path('M1 -9Q49 9 19 56Q-19 41 -5 0Z',fade(-8,52,'#5a38a8','#8368ff','#53cded'),'#aeb0ff')
        constellation([[9,18,5],[20,26],[10,36,4]])
      })
      ellipse(28,-19,31,34,fade(-51,17,'#f5fcff','#e2dcff','#a9befe'),0,'#effeff',2)
      eye(26,-16,1.65);ellipse(44,3,10,5,'#ff9ecd')
    })
    path('M-9 -1 Q0 -10 9 -1 L0 10Z',sun,cream)
    constellation([[-24,39,5],[-13,25],[0,34,6],[19,24],[23,46,5]])
    star(0,-57,13);dot(-13,-60,2,cream);dot(13,-60,2,cream)
    at(0,0,-.34,()=>{
      path('M-110 0 C-110 39 110 39 110 0',null,'#ffe077',7)
      path('M-110 1 C-110 36 110 36 110 1',null,cream,2)
      dot(103*cos(t*1.3),26*sin(t*1.3),8,color(100*cos(t*1.3),23*sin(t*1.3),13,cream,'#ffa653','#f1575a'),cream)
    })
  }
  function whale(){
    at(63,8,.16*sin(2.2*t),()=>{
      path('M-8 25Q15 -3 12 -35 C-13 -38 -20 -67 -18 -78 Q12 -76 25 -55Q35 -78 62 -76Q59 -43 35 -38Q41 26 -17 56Z',
        grad(20,-73,10,42,'#8dfff6','#5c87ff','#6264ec','#271562'),'#b4faff',2.4)
      star(13,-49,6);star(43,-60,4)
    })
    path('M-106 10 C-106 -62 -23 -82 34 -26Q70 8 89 -24C102 54 10 96 -60 68Q-104 48 -106 10Z',
      color(-40,-41,135,'#a5e5ff','#538df8','#5556ce','#372178'),'#b6eaff',3)
    path('M-102 26Q-16 69 85 5Q65 78 -27 75Q-88 73 -102 26Z',fade(11,77,'#fff4ff','#badeff','#90c9ff'))
    at(6,33,.24*sin(2.7*t),()=>{
      path('M-6 0Q9 -6 19 4Q34 16 60 10Q48 52 5 26Q-5 17 -6 0Z',fade(1,35,'#6876f6','#5846c4','#53e7f9'),'#c1f8ff',2)
      star(19,15,7)
    })
    face(-49,8,25,.92,'#ea91cd')
    constellation([[-36,-29,7],[-15,-17],[-1,-26,5],[12,-8],[29,5,8],[48,-2]])
    gloss(-68,-28,-.56,.72)
    at(-25,-50,0,()=>{
      for(let j=-1;j<=1;j++){
        let q=(t*.57+j*.22+8)%1,r=sin(q*PI)
        star(j*(9+15*q),-48*r,2+6*r,cream,q)
        dot(j*(14+21*q)+5,-32*r,2.6*r,ice)
      }
    })
  }
  const poses=[jelly,pony,octopus,lantern,butterfly,frog,bunny,bat,lamb,turtle,dragon,crab,fox,owl,whale]
  const sizes=[238,250,254,266,257,249,245,261,226,269,250,277,251,244,275]
  const adjust=[[-1,-3],[-10,1],[0,-2],[0,-3],[0,3],[0,4],[0,3],[0,4],[0,3],[0,-7],[0,-2],[0,-2],[-4,4],[0,1],[-15,13]]
  window.drawFriend=function(ctx,index,x,y,size,time=0){
    const draw=poses[index]
    if(!draw||!(size>0))return
    c=ctx;t=time
    const beat=(time+index*.81)%(3.42+(index%5)*.24)
    blink=time===0?1:Math.min(1,abs(beat-2.79)/.102)
    c.save()
    c.lineJoin=c.lineCap='round'
    const f=size/sizes[index]
    c.translate(x,y);c.scale(f,f)
    c.translate(adjust[index][0],adjust[index][1]+4.25*sin(t*(1.64+index*.04)+index))
    c.rotate(.027*sin(t*1.8+index))
    draw()
    c.restore()
    c=null
  }
})()

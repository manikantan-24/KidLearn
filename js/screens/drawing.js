/**
 * Akshara Drawing & Coloring Book
 * 130 subjects (vehicles + animals) to colour, plus a free paint canvas
 */

import { LS } from '../core/storage.js';
import { SFX } from '../core/audio.js';
import { awardStars, showToast } from '../core/rewards.js';

const PALETTE = [
  '#FF4444','#FF6B35','#FF8800','#FFD700','#BFFF00','#32CD32',
  '#00FA9A','#00BFFF','#1E90FF','#4169E1','#8B008B','#FF00FF',
  '#FF69B4','#FF1493','#8B4513','#DEB887','#C0C0C0','#696969',
  '#000000','#FFFFFF','#4ECDC4','#C77DFF','#FF6B9D','#6BCB77'
];

// ─── SVG helpers ───────────────────────────────────────────────────────────
const S = (content) => `<svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
const R = (r,x,y,w,h,rx=0) => `<rect data-region="${r}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="white" stroke="#333" stroke-width="2.5"/>`;
const C = (r,cx,cy,rad) => `<circle data-region="${r}" cx="${cx}" cy="${cy}" r="${rad}" fill="white" stroke="#333" stroke-width="2.5"/>`;
const E = (r,cx,cy,rx,ry) => `<ellipse data-region="${r}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="white" stroke="#333" stroke-width="2.5"/>`;
const P = (r,d) => `<path data-region="${r}" d="${d}" fill="white" stroke="#333" stroke-width="2.5"/>`;
const Pc = (r,pts) => `<polygon data-region="${r}" points="${pts}" fill="white" stroke="#333" stroke-width="2.5"/>`;

// ─── SUBJECTS ──────────────────────────────────────────────────────────────
const SUBJECTS = [

  // ══════════════ VEHICLES ══════════════

  { id:'car', name:'Car', category:'vehicles', emoji:'🚗', svg: S(
    R('body',15,90,170,55,10)+
    P('roof','M55 90 L75 50 L125 50 L145 90 Z')+
    P('windshield','M80 88 L95 54 L120 54 L135 88 Z')+
    R('headlight',158,98,22,14,5)+
    R('taillight',20,98,20,14,5)+
    C('wheel-f',148,152,24)+C('hub-f',148,152,10)+
    C('wheel-r',52,152,24)+C('hub-r',52,152,10)
  )},

  { id:'sportscar', name:'Sports Car', category:'vehicles', emoji:'🏎️', svg: S(
    P('body','M10 115 L30 85 L80 60 L130 60 L175 85 L190 115 Z')+
    P('roof','M75 85 L88 65 L125 65 L138 85 Z')+
    P('windshield','M90 83 L100 68 L120 68 L130 83 Z')+
    R('headlight',165,95,22,12,4)+
    R('taillight',13,95,20,12,4)+
    C('wheel-f',150,148,26)+C('hub-f',150,148,11)+
    C('wheel-r',50,148,26)+C('hub-r',50,148,11)
  )},

  { id:'suv', name:'SUV', category:'vehicles', emoji:'🚙', svg: S(
    R('body',10,85,180,65,8)+
    R('roof',25,45,150,42,6)+
    R('windshield',30,50,55,35,3)+
    R('rear-win',115,50,55,35,3)+
    R('side-win',88,50,25,35,3)+
    R('headlight',168,93,18,14,4)+
    R('taillight',14,93,18,14,4)+
    C('wheel-f',152,158,26)+C('hub-f',152,158,11)+
    C('wheel-r',48,158,26)+C('hub-r',48,158,11)
  )},

  { id:'pickup', name:'Pickup Truck', category:'vehicles', emoji:'🛻', svg: S(
    R('cab',95,75,95,75,8)+
    R('bed',10,95,88,55,4)+
    R('windshield',100,80,55,40,4)+
    R('headlight',172,88,18,14,4)+
    R('taillight',12,102,16,12,4)+
    C('wheel-f',158,155,25)+C('hub-f',158,155,10)+
    C('wheel-r',45,155,25)+C('hub-r',45,155,10)
  )},

  { id:'van', name:'Van', category:'vehicles', emoji:'🚐', svg: S(
    R('body',10,60,180,95,8)+
    R('windshield',148,68,35,45,4)+
    R('win1',20,68,38,40,3)+
    R('win2',62,68,38,40,3)+
    R('win3',104,68,38,40,3)+
    R('headlight',175,78,12,10,3)+
    R('taillight',13,80,12,10,3)+
    C('wheel-f',152,162,25)+C('hub-f',152,162,10)+
    C('wheel-r',48,162,25)+C('hub-r',48,162,10)
  )},

  { id:'schoolbus', name:'School Bus', category:'vehicles', emoji:'🚌', svg: S(
    R('body',8,65,184,90,10)+
    R('win1',22,72,28,35,3)+
    R('win2',58,72,28,35,3)+
    R('win3',94,72,28,35,3)+
    R('win4',130,72,28,35,3)+
    R('win5',166,72,15,35,3)+
    R('headlight',175,82,16,12,4)+
    R('taillight',9,82,14,12,4)+
    R('door',18,80,22,55,3)+
    C('wheel-f',155,162,24)+C('hub-f',155,162,10)+
    C('wheel-r',45,162,24)+C('hub-r',45,162,10)
  )},

  { id:'doubledecker', name:'Double Decker Bus', category:'vehicles', emoji:'🚌', svg: S(
    R('lower',8,105,184,65,8)+
    R('upper',8,45,184,62,8)+
    R('uwin1',18,52,32,40,3)+R('uwin2',56,52,32,40,3)+R('uwin3',94,52,32,40,3)+R('uwin4',132,52,32,40,3)+R('uwin5',170,52,14,40,3)+
    R('lwin1',70,112,32,38,3)+R('lwin2',108,112,32,38,3)+R('lwin3',146,112,32,38,3)+
    R('door',15,112,40,58,3)+
    C('wheel-f',158,178,20)+C('hub-f',158,178,9)+
    C('wheel-r',42,178,20)+C('hub-r',42,178,9)
  )},

  { id:'firetruck', name:'Fire Truck', category:'vehicles', emoji:'🚒', svg: S(
    R('body',8,80,175,70,8)+
    R('cab',150,65,42,85,8)+
    R('windshield',155,70,34,40,4)+
    R('ladder',15,55,130,12,3)+
    R('rung1',30,58,8,6)+R('rung2',55,58,8,6)+R('rung3',80,58,8,6)+R('rung4',105,58,8,6)+R('rung5',130,58,8,6)+
    R('light',60,75,25,12,5)+
    C('wheel-f',158,158,24)+C('hub-f',158,158,10)+
    C('wheel-r',65,158,24)+C('hub-r',65,158,10)+
    C('wheel-m',110,158,24)+C('hub-m',110,158,10)
  )},

  { id:'ambulance', name:'Ambulance', category:'vehicles', emoji:'🚑', svg: S(
    R('body',10,70,175,85,8)+
    R('windshield',155,78,22,45,4)+
    R('cross-h',65,100,50,16,3)+
    R('cross-v',83,83,16,50,3)+
    R('light',80,62,40,14,5)+
    R('headlight',170,85,12,10,3)+
    R('taillight',12,85,14,10,3)+
    C('wheel-f',152,162,24)+C('hub-f',152,162,10)+
    C('wheel-r',48,162,24)+C('hub-r',48,162,10)
  )},

  { id:'policecar', name:'Police Car', category:'vehicles', emoji:'🚓', svg: S(
    R('body',15,90,170,55,10)+
    P('roof','M55 90 L75 52 L125 52 L145 90 Z')+
    P('windshield','M80 88 L95 56 L120 56 L135 88 Z')+
    R('lightbar',70,44,60,14,5)+
    R('headlight',158,98,22,14,5)+
    R('taillight',20,98,20,14,5)+
    C('wheel-f',148,152,24)+C('hub-f',148,152,10)+
    C('wheel-r',52,152,24)+C('hub-r',52,152,10)
  )},

  { id:'taxi', name:'Taxi', category:'vehicles', emoji:'🚕', svg: S(
    R('body',15,90,170,55,10)+
    P('roof','M55 90 L75 52 L125 52 L145 90 Z')+
    P('windshield','M80 88 L95 56 L120 56 L135 88 Z')+
    R('sign',80,42,40,14,4)+
    R('headlight',158,98,22,14,5)+
    R('taillight',20,98,20,14,5)+
    C('wheel-f',148,152,24)+C('hub-f',148,152,10)+
    C('wheel-r',52,152,24)+C('hub-r',52,152,10)
  )},

  { id:'limo', name:'Limousine', category:'vehicles', emoji:'🚗', svg: S(
    R('body',5,88,190,58,10)+
    P('roof','M40 88 L55 52 L155 52 L170 88 Z')+
    R('win1',58,55,32,32,3)+R('win2',95,55,32,32,3)+R('win3',132,55,28,32,3)+
    R('headlight',172,95,18,14,5)+
    R('taillight',7,95,16,14,5)+
    C('wheel-f',158,152,22)+C('hub-f',158,152,9)+
    C('wheel-r',42,152,22)+C('hub-r',42,152,9)
  )},

  { id:'icecreamtruck', name:'Ice Cream Truck', category:'vehicles', emoji:'🍦', svg: S(
    R('body',10,70,175,85,8)+
    R('window',15,78,55,50,4)+
    R('sign',80,62,80,22,4)+
    P('cone','M128 42 L140 62 L152 42 Z')+
    C('scoop',140,38,18)+
    R('headlight',172,85,14,10,3)+
    R('taillight',12,85,12,10,3)+
    C('wheel-f',155,162,23)+C('hub-f',155,162,9)+
    C('wheel-r',45,162,23)+C('hub-r',45,162,9)
  )},

  { id:'monstertruck', name:'Monster Truck', category:'vehicles', emoji:'🚗', svg: S(
    R('body',30,62,140,65,8)+
    P('roof','M55 62 L70 30 L130 30 L145 62 Z')+
    P('windshield','M75 60 L87 35 L113 35 L125 60 Z')+
    C('wheel-f',148,158,36)+C('hub-f',148,158,14)+
    C('wheel-r',52,158,36)+C('hub-r',52,158,14)+
    R('headlight',158,70,18,12,4)+
    R('taillight',24,70,16,12,4)
  )},

  { id:'racecar', name:'Race Car', category:'vehicles', emoji:'🏎️', svg: S(
    P('body','M5 125 L20 95 L60 70 L140 70 L180 95 L195 125 Z')+
    P('cockpit','M85 95 L95 72 L115 72 L125 95 Z')+
    R('wing-front',150,118,40,8,2)+
    R('wing-rear',10,118,40,8,2)+
    C('wheel-f',155,148,26)+C('hub-f',155,148,11)+
    C('wheel-r',45,148,26)+C('hub-r',45,148,11)
  )},

  { id:'jeep', name:'Jeep', category:'vehicles', emoji:'🚙', svg: S(
    R('body',15,85,170,70,6)+
    R('roof',30,48,140,40,5)+
    R('windshield',35,52,60,35,3)+
    R('rear-win',105,52,60,35,3)+
    R('headlight',168,92,18,14,4)+
    R('taillight',14,92,16,14,4)+
    R('spare-wheel',5,92,20,40,10)+
    C('wheel-f',155,162,26)+C('hub-f',155,162,11)+
    C('wheel-r',45,162,26)+C('hub-r',45,162,11)
  )},

  { id:'tractor', name:'Tractor', category:'vehicles', emoji:'🚜', svg: S(
    R('body',55,70,105,80,8)+
    R('hood',130,85,55,45,6)+
    R('windshield',135,52,42,38,3)+
    R('exhaust',165,30,12,28,4)+
    C('wheel-f',158,158,28)+C('hub-f',158,158,12)+
    C('wheel-r',55,148,40)+C('hub-r',55,148,16)+
    R('seat',75,62,35,16,5)
  )},

  { id:'bulldozer', name:'Bulldozer', category:'vehicles', emoji:'🚧', svg: S(
    R('body',40,70,120,80,6)+
    R('cab',55,30,80,45,6)+
    R('windshield',62,35,65,35,3)+
    R('blade',5,80,38,60,4)+
    R('exhaust',148,18,12,22,4)+
    R('track-l',35,152,50,18,4)+
    R('track-r',115,152,50,18,4)+
    R('track-lw',38,146,44,12,8)+R('track-rw',118,146,44,12,8)
  )},

  { id:'excavator', name:'Excavator', category:'vehicles', emoji:'🚧', svg: S(
    R('body',40,85,115,75,6)+
    R('cab',50,42,85,48,6)+
    R('windshield',55,47,72,38,3)+
    P('arm','M150 75 L175 50 L185 60 L160 85 Z')+
    P('forearm','M175 50 L190 25 L195 38 L180 60 Z')+
    P('bucket','M185 15 L200 22 L192 45 L178 38 Z')+
    R('track-b',38,160,124,18,5)
  )},

  { id:'cementmixer', name:'Cement Mixer', category:'vehicles', emoji:'🚚', svg: S(
    R('cab',120,65,70,90,8)+
    R('windshield',125,70,55,45,4)+
    E('drum',75,100,52,62)+
    R('frame',10,110,65,18,4)+
    R('headlight',177,80,14,10,3)+
    C('wheel-f',158,162,22)+C('hub-f',158,162,9)+
    C('wheel-m',110,162,22)+C('hub-m',110,162,9)+
    C('wheel-r',45,162,22)+C('hub-r',45,162,9)
  )},

  { id:'motorcycle', name:'Motorcycle', category:'vehicles', emoji:'🏍️', svg: S(
    P('frame','M60 100 L100 70 L140 100 Z')+
    R('body',78,85,44,45,8)+
    R('tank',82,72,36,25,5)+
    R('seat',75,70,50,18,6)+
    R('handlebar',88,58,24,8,3)+
    C('wheel-f',148,148,32)+C('hub-f',148,148,13)+
    C('wheel-r',52,148,32)+C('hub-r',52,148,13)+
    R('exhaust',110,110,35,8,4)+
    R('headlight',162,82,18,12,4)
  )},

  { id:'bicycle', name:'Bicycle', category:'vehicles', emoji:'🚲', svg: S(
    C('wheel-f',148,130,42)+C('wheel-r',52,130,42)+
    P('frame','M52 130 L100 80 L148 130')+
    P('frame2','M100 80 L100 130 L52 130')+
    R('seat',82,66,36,12,4)+
    R('handlebar',128,68,24,10,4)+
    P('pedal','M88 128 L112 128 L112 138 L88 138 Z')+
    C('hub-f',148,130,8)+C('hub-r',52,130,8)
  )},

  { id:'scooter', name:'Scooter', category:'vehicles', emoji:'🛵', svg: S(
    R('body',65,85,80,50,10)+
    R('deck',50,128,100,14,5)+
    R('handlebar',105,55,25,30,4)+
    R('neck',118,62,10,38,3)+
    R('headlight',142,72,18,12,4)+
    C('wheel-f',140,158,24)+C('hub-f',140,158,9)+
    C('wheel-r',50,158,24)+C('hub-r',50,158,9)
  )},

  { id:'airplane', name:'Airplane', category:'vehicles', emoji:'✈️', svg: S(
    E('fuselage',100,100,80,22)+
    P('wing-top','M40 95 L50 85 L160 90 L160 100 Z')+
    P('wing-bot','M40 105 L50 115 L160 110 L160 100 Z')+
    P('tail-v','M18 80 L38 90 L38 110 L18 120 Z')+
    P('tail-h','M18 96 L38 92 L38 108 L18 104 Z')+
    C('engine-l',65,118,14)+C('engine-r',135,82,14)+
    R('window1',95,90,16,16,5)+R('window2',120,90,16,16,5)+R('window3',145,90,14,16,5)
  )},

  { id:'jetfighter', name:'Fighter Jet', category:'vehicles', emoji:'🛩️', svg: S(
    P('fuselage','M10 100 L30 88 L170 95 L190 100 L170 105 L30 112 Z')+
    P('wing','M60 100 L80 65 L150 90 L150 110 L80 135 Z')+
    P('tail-v','M18 85 L38 90 L38 110 L18 115 Z')+
    P('tail-h','M22 96 L38 92 L38 108 L22 104 Z')+
    R('cockpit',130,88,35,24,8)+
    R('exhaust',10,92,20,16,5)
  )},

  { id:'biplane', name:'Biplane', category:'vehicles', emoji:'✈️', svg: S(
    E('body',100,105,70,18)+
    P('wing-top','M35 78 L55 72 L155 78 L155 88 L55 82 L35 88 Z')+
    P('wing-bot','M45 108 L60 103 L150 108 L150 118 L60 113 L45 118 Z')+
    P('tail-h','M25 102 L45 98 L45 112 L25 108 Z')+
    P('tail-v','M22 88 L42 95 L42 115 L22 122 Z')+
    C('prop-hub',172,105,10)+
    P('prop','M165 75 L172 100 L179 75 Z')+P('prop-r','M165 135 L172 110 L179 135 Z')
  )},

  { id:'hotairballoon', name:'Hot Air Balloon', category:'vehicles', emoji:'🎈', svg: S(
    E('balloon',100,75,60,70)+
    P('stripe1','M42 55 Q100 35 158 55 L155 95 Q100 75 45 95 Z')+
    P('stripe2','M42 95 Q100 75 158 95 L155 115 Q100 95 45 115 Z')+
    R('basket',72,148,56,32,5)+
    P('rope-l','M72 148 L62 142')+P('rope-r','M128 148 L138 142')
  )},

  { id:'helicopter', name:'Helicopter', category:'vehicles', emoji:'🚁', svg: S(
    E('body',100,115,70,30)+
    P('tail','M165 115 L195 108 L195 122 Z')+
    R('rotor',28,65,144,10,5)+
    C('rotor-hub',100,65,8)+
    R('tail-rotor',188,90,8,30,3)+
    R('cockpit',68,100,64,30,10)+
    R('skid-l',45,145,50,8,3)+R('skid-r',105,145,50,8,3)+
    R('strut-l',58,138,8,15,2)+R('strut-r',134,138,8,15,2)
  )},

  { id:'rocket', name:'Rocket', category:'vehicles', emoji:'🚀', svg: S(
    R('body',75,45,50,105,8)+
    P('nose','M75 45 L100 10 L125 45 Z')+
    P('fin-l','M65 135 L45 165 L80 148 Z')+
    P('fin-r','M135 135 L155 165 L120 148 Z')+
    P('exhaust','M80 148 L100 165 L120 148 Z')+
    R('win1',83,62,34,24,10)+R('win2',83,95,34,24,10)+
    R('band',75,88,50,8)
  )},

  { id:'spaceshuttle', name:'Space Shuttle', category:'vehicles', emoji:'🚀', svg: S(
    P('orbiter','M85 170 L85 45 L100 15 L115 45 L115 170 Z')+
    P('wing-l','M55 100 L85 110 L85 170 L55 170 Z')+
    P('wing-r','M145 100 L115 110 L115 170 L145 170 Z')+
    P('tail-v','M95 60 L100 20 L105 60 Z')+
    R('window',88,48,24,24,10)+
    R('tank-l',42,60,28,110,8)+R('tank-r',130,60,28,110,8)
  )},

  { id:'sailboat', name:'Sailboat', category:'vehicles', emoji:'⛵', svg: S(
    P('hull','M20 145 Q100 170 180 145 L165 162 L35 162 Z')+
    R('mast',97,40,6,110,2)+
    P('main-sail','M100 42 L100 138 L30 138 Z')+
    P('jib','M100 55 L100 105 L158 105 Z')+
    R('boom',40,138,120,6,3)
  )},

  { id:'speedboat', name:'Speed Boat', category:'vehicles', emoji:'🚤', svg: S(
    P('hull','M10 130 L25 100 L175 100 L190 130 L175 148 L25 148 Z')+
    P('deck','M40 100 L55 78 L155 78 L170 100 Z')+
    R('windshield',55,65,90,18,4)+
    R('seat1',65,78,30,25,4)+R('seat2',105,78,30,25,4)+
    P('wake','M5 148 Q100 160 195 148 L195 160 Q100 172 5 160 Z')
  )},

  { id:'submarine', name:'Submarine', category:'vehicles', emoji:'🤿', svg: S(
    E('body',100,120,90,30)+
    R('conning-tower',82,62,36,62,6)+
    R('periscope',96,38,8,28,3)+
    P('fin-top','M100 65 L88 55 L112 55 Z')+
    P('rudder','M18 105 L10 98 L10 142 L18 135 Z')+
    P('prop','M18 115 L8 108 L8 132 L18 125 Z')+
    R('window1',60,108,24,24,10)+R('window2',116,108,24,24,10)
  )},

  { id:'cruiseship', name:'Cruise Ship', category:'vehicles', emoji:'🛳️', svg: S(
    P('hull','M10 148 L15 120 L185 120 L190 148 Z')+
    R('deck1',18,92,164,30,3)+R('deck2',28,68,144,26,3)+R('deck3',42,48,116,22,3)+
    R('chimney1',68,22,20,30,4)+R('chimney2',112,22,20,30,4)+
    R('win1',25,96,20,16,3)+R('win2',52,96,20,16,3)+R('win3',79,96,20,16,3)+R('win4',106,96,20,16,3)+R('win5',133,96,20,16,3)+R('win6',160,96,20,16,3)
  )},

  { id:'pirateShip', name:'Pirate Ship', category:'vehicles', emoji:'🏴‍☠️', svg: S(
    P('hull','M15 148 L20 110 L180 110 L185 148 Z')+
    R('mast-main',95,20,10,95,3)+R('mast-fore',58,35,8,80,3)+
    P('sail-main','M98 22 L98 108 L30 108 Z')+
    P('sail-fore','M62 38 L62 108 L18 108 Z')+
    R('crow-nest',87,18,26,18,3)+
    P('flag','M100 10 L100 22 L118 16 Z')+
    R('cannon-l',15,118,30,12,4)+R('cannon-r',155,118,30,12,4)
  )},

  { id:'steamtrain', name:'Steam Train', category:'vehicles', emoji:'🚂', svg: S(
    R('boiler',35,80,110,55,8)+
    R('cab',140,65,50,70,6)+
    R('windshield',148,70,35,38,3)+
    R('chimney',60,42,22,42,5)+
    R('dome',100,62,28,22,8)+
    R('cow-catcher',10,105,30,22,4)+
    C('wheel1',50,145,24)+C('hub1',50,145,9)+
    C('wheel2',100,145,24)+C('hub2',100,145,9)+
    C('wheel3',150,145,24)+C('hub3',150,145,9)+
    P('steam','M55 38 Q45 22 60 12 Q75 2 65 18')
  )},

  { id:'moderntrain', name:'High Speed Train', category:'vehicles', emoji:'🚄', svg: S(
    P('body','M10 90 L35 65 L175 65 L190 90 L190 148 L10 148 Z')+
    R('nose',162,70,25,40,8)+
    R('win1',28,72,30,30,4)+R('win2',65,72,30,30,4)+R('win3',102,72,30,30,4)+R('win4',138,72,22,30,4)+
    R('stripe',10,105,180,10)+
    C('wheel1',40,158,16)+C('wheel2',80,158,16)+C('wheel3',120,158,16)+C('wheel4',160,158,16)
  )},

  { id:'hovercraft', name:'Hovercraft', category:'vehicles', emoji:'🚤', svg: S(
    E('skirt',100,160,88,22)+
    R('deck',18,100,164,52,10)+
    R('bridge',50,62,100,42,8)+
    R('win1',55,67,30,28,4)+R('win2',90,67,30,28,4)+R('win3',125,67,28,28,4)+
    P('prop-l','M30 96 L20 78 L40 78 Z')+P('prop-r','M170 96 L160 78 L180 78 Z')+
    R('exhaust-l',22,68,16,18,5)+R('exhaust-r',162,68,16,18,5)
  )},

  { id:'dumptruck', name:'Dump Truck', category:'vehicles', emoji:'🚛', svg: S(
    R('cab',118,65,72,95,8)+
    R('windshield',124,70,58,45,4)+
    P('bed','M8 88 L8 155 L120 155 L120 75 Z')+
    R('headlight',174,82,14,10,3)+
    C('wheel-f',160,165,22)+C('hub-f',160,165,9)+
    C('wheel-m',110,165,22)+C('hub-m',110,165,9)+
    C('wheel-r',48,165,22)+C('hub-r',48,165,9)
  )},

  { id:'garbetruck', name:'Garbage Truck', category:'vehicles', emoji:'🚛', svg: S(
    R('body',8,70,175,85,8)+
    R('cab-area',8,70,58,85,8)+
    R('windshield',14,78,44,42,4)+
    R('hopper',62,40,120,35,5)+
    R('headlight',168,82,14,10,3)+
    R('taillight',10,82,12,10,3)+
    C('wheel-f',155,162,22)+C('hub-f',155,162,9)+
    C('wheel-r',45,162,22)+C('hub-r',45,162,9)
  )},

  { id:'campervan', name:'Camper Van', category:'vehicles', emoji:'🚐', svg: S(
    R('body',8,62,175,95,8)+
    R('windshield',155,70,22,50,4)+
    R('win1',20,70,38,38,4)+R('win2',65,70,38,38,4)+R('win3',110,70,38,38,4)+
    R('door',20,105,35,52,4)+
    R('awning',18,58,85,10,3)+
    R('headlight',170,80,12,10,3)+
    C('wheel-f',155,165,24)+C('hub-f',155,165,10)+
    C('wheel-r',45,165,24)+C('hub-r',45,165,10)
  )},

  { id:'foodtruck', name:'Food Truck', category:'vehicles', emoji:'🍔', svg: S(
    R('body',8,62,175,95,8)+
    R('window',25,68,80,55,4)+
    R('counter',25,118,80,12,3)+
    R('sign',112,52,65,22,4)+
    R('headlight',168,80,14,10,3)+
    R('taillight',10,80,12,10,3)+
    C('wheel-f',155,165,24)+C('hub-f',155,165,10)+
    C('wheel-r',45,165,24)+C('hub-r',45,165,10)
  )},

  { id:'tram', name:'Tram', category:'vehicles', emoji:'🚊', svg: S(
    R('body',10,55,180,105,8)+
    R('win1',18,62,30,45,4)+R('win2',55,62,30,45,4)+R('win3',92,62,30,45,4)+R('win4',129,62,30,45,4)+R('win5',165,62,20,45,4)+
    R('door1',18,105,30,45,4)+R('door2',92,105,30,45,4)+
    R('roof-bar',10,48,180,10,4)+
    R('pantograph',80,25,40,25,2)+
    C('wheel1',40,172,14)+C('wheel2',80,172,14)+C('wheel3',120,172,14)+C('wheel4',160,172,14)
  )},

  { id:'cablecar', name:'Cable Car', category:'vehicles', emoji:'🚡', svg: S(
    R('cabin',30,65,140,95,10)+
    R('win1',38,72,35,40,4)+R('win2',80,72,35,40,4)+R('win3',122,72,35,40,4)+
    R('roof',28,55,144,14,5)+
    R('cable-bracket',92,38,16,22,3)+
    P('cable-l','M5 10 L100 40')+P('cable-r','M195 10 L100 40')+
    R('door-l',38,110,30,45,4)+R('door-r',132,110,30,45,4)
  )},

  { id:'drone', name:'Drone', category:'vehicles', emoji:'🚁', svg: S(
    R('body',72,80,56,40,8)+
    R('leg-fl',48,60,12,30,4)+R('leg-fr',140,60,12,30,4)+
    R('leg-rl',48,110,12,30,4)+R('leg-rr',140,110,12,30,4)+
    E('prop-fl',54,56,22,8)+E('prop-fr',146,56,22,8)+
    E('prop-rl',54,144,22,8)+E('prop-rr',146,144,22,8)+
    C('hub-fl',54,56,6)+C('hub-fr',146,56,6)+
    C('hub-rl',54,144,6)+C('hub-rr',146,144,6)+
    R('camera',87,116,26,16,5)
  )},

  { id:'ufo', name:'UFO', category:'vehicles', emoji:'🛸', svg: S(
    E('dome',100,88,40,30)+
    E('saucer',100,118,85,20)+
    R('beam',78,138,44,45,3)+
    C('light1',62,122,8)+C('light2',100,125,8)+C('light3',138,122,8)+
    R('win1',82,80,16,16,10)+R('win2',102,76,16,16,10)
  )},

  { id:'tugboat', name:'Tugboat', category:'vehicles', emoji:'🚢', svg: S(
    P('hull','M15 140 L20 112 L180 112 L185 140 Z')+
    R('cabin',45,68,110,48,8)+
    R('win1',55,75,30,28,4)+R('win2',92,75,28,28,4)+R('win3',128,75,28,28,4)+
    R('chimney',90,35,20,38,5)+
    R('deck-rail',22,108,156,8,3)+
    P('wake','M5 148 Q100 165 195 148')
  )},

  { id:'tanker', name:'Oil Tanker', category:'vehicles', emoji:'🚢', svg: S(
    P('hull','M8 148 L12 118 L188 118 L192 148 Z')+
    R('deck',15,100,170,20,3)+
    E('tank1',55,90,30,14)+E('tank2',100,88,30,14)+E('tank3',145,90,30,14)+
    R('bridge',138,50,50,55,6)+
    R('win1',145,56,34,28,3)+
    R('chimney',150,28,12,26,4)
  )},

  { id:'kayak', name:'Kayak', category:'vehicles', emoji:'🛶', svg: S(
    P('hull','M10 105 Q100 130 190 105 L185 125 Q100 152 15 125 Z')+
    E('cockpit',100,108,28,16)+
    P('paddle-l','M8 85 L15 100 L30 100 L22 85 Z')+P('paddle-r','M178 85 L170 100 L185 100 L192 85 Z')+
    P('paddle-shaft','M10 92 L190 92')
  )},

  { id:'rowboat', name:'Row Boat', category:'vehicles', emoji:'⛵', svg: S(
    P('hull','M15 125 Q100 155 185 125 L175 150 Q100 175 25 150 Z')+
    R('seat-f',38,118,45,10,3)+R('seat-r',117,118,45,10,3)+
    P('oar-l','M55 118 L38 65 L48 62 L68 115 Z')+
    P('oar-r','M140 118 L155 65 L165 62 L148 115 Z')
  )},

  { id:'yacht', name:'Yacht', category:'vehicles', emoji:'⛵', svg: S(
    P('hull','M18 145 Q100 165 182 145 L172 160 L28 160 Z')+
    R('cabin',55,100,90,48,6)+
    R('win1',62,106,28,25,3)+R('win2',95,106,28,25,3)+R('win3',128,106,25,25,3)+
    R('mast',97,18,6,88,2)+
    P('main-sail','M100 20 L100 140 L32 140 Z')+
    P('jib','M100 32 L100 95 L155 95 Z')
  )},

  // ══════════════ ANIMALS ══════════════

  { id:'lion', name:'Lion', category:'animals', emoji:'🦁', svg: S(
    C('mane',100,95,52)+
    E('head',100,95,38,34)+
    E('body',100,152,42,32)+
    R('leg-fl',74,168,16,28,5)+R('leg-fr',110,168,16,28,5)+
    R('leg-rl',68,170,16,26,5)+R('leg-rr',116,170,16,26,5)+
    C('eye-l',88,86,7)+C('eye-r',112,86,7)+
    E('nose',100,100,8,6)+
    P('tail','M142 155 Q170 135 165 118 Q160 102 175 95')
  )},

  { id:'tiger', name:'Tiger', category:'animals', emoji:'🐯', svg: S(
    E('body',100,150,50,35)+
    E('head',100,92,40,35)+
    R('leg-fl',72,168,18,28,5)+R('leg-fr',110,168,18,28,5)+
    R('leg-rl',66,170,18,26,5)+R('leg-rr',116,170,18,26,5)+
    C('eye-l',88,84,7)+C('eye-r',112,84,7)+
    E('nose',100,98,7,5)+
    P('stripe1','M70 135 L80 145 L70 155')+P('stripe2','M130 135 L120 145 L130 155')+
    P('stripe3','M80 82 L90 92')+P('stripe4','M120 82 L110 92')+
    P('tail','M148 145 Q175 130 170 108')
  )},

  { id:'elephant', name:'Elephant', category:'animals', emoji:'🐘', svg: S(
    E('body',105,145,58,42)+
    E('head',68,98,40,38)+
    P('trunk','M52 110 Q25 130 30 155 Q35 170 48 165')+
    E('ear',35,98,20,30)+
    R('leg-fl',78,175,18,22,5)+R('leg-fr',112,175,18,22,5)+
    R('leg-rl',88,177,18,20,5)+R('leg-rr',124,177,18,20,5)+
    C('eye',72,90,7)+
    P('tusk','M50 115 Q28 118 20 132')+
    P('tail','M162 140 Q180 128 182 112')
  )},

  { id:'giraffe', name:'Giraffe', category:'animals', emoji:'🦒', svg: S(
    E('body',105,162,38,28)+
    R('neck',93,68,24,100,8)+
    E('head',100,52,22,20)+
    R('leg-fl',80,182,12,18,4)+R('leg-fr',108,182,12,18,4)+
    R('leg-rl',76,184,12,16,4)+R('leg-rr',116,184,12,16,4)+
    C('eye-l',93,46,5)+C('eye-r',107,46,5)+
    R('horn-l',91,28,6,16,3)+R('horn-r',103,28,6,16,3)+
    P('spots','M82 100 L90 108 L82 116 Z M108 90 L116 98 L108 106 Z M95 128 L103 136 L95 144 Z')+
    P('tail','M140 155 Q160 145 155 130')
  )},

  { id:'zebra', name:'Zebra', category:'animals', emoji:'🦓', svg: S(
    E('body',100,155,50,34)+
    E('head',68,100,32,28)+
    R('neck',82,90,18,55,5)+
    R('leg-fl',72,178,14,22,4)+R('leg-fr',108,178,14,22,4)+
    R('leg-rl',66,180,14,20,4)+R('leg-rr',116,180,14,20,4)+
    C('eye',62,92,6)+
    P('stripe1','M88 148 L92 162 M98 145 L102 162 M108 148 L112 162')+
    P('stripe2','M78 95 L82 108 M88 90 L92 105')+
    P('mane','M82 78 L88 55 L94 78')+
    P('tail','M148 148 Q170 135 168 115')
  )},

  { id:'rhino', name:'Rhino', category:'animals', emoji:'🦏', svg: S(
    E('body',108,155,60,38)+
    E('head',58,128,40,32)+
    P('horn','M22 112 L38 100 L42 125 Z')+
    R('leg-fl',75,178,20,22,5)+R('leg-fr',118,178,20,22,5)+
    R('leg-rl',70,180,20,20,5)+R('leg-rr',126,180,20,20,5)+
    C('eye',48,120,6)+
    E('ear',55,105,8,10)+
    P('tail','M165 148 Q182 138 180 120')
  )},

  { id:'hippo', name:'Hippo', category:'animals', emoji:'🦛', svg: S(
    E('body',100,155,62,42)+
    E('head',100,105,48,36)+
    R('leg-fl',65,182,22,18,5)+R('leg-fr',113,182,22,18,5)+
    R('leg-rl',60,184,22,16,5)+R('leg-rr',118,184,22,16,5)+
    C('eye-l',83,88,7)+C('eye-r',117,88,7)+
    E('nostril-l',90,112,8,6)+E('nostril-r',110,112,8,6)+
    E('ear-l',72,78,10,12)+E('ear-r',128,78,10,12)+
    P('mouth','M65 118 Q100 132 135 118')
  )},

  { id:'gorilla', name:'Gorilla', category:'animals', emoji:'🦍', svg: S(
    E('body',100,148,50,45)+
    E('head',100,88,38,36)+
    E('chest',100,142,35,28)+
    R('arm-l',42,115,22,50,8)+R('arm-r',136,115,22,50,8)+
    R('leg-fl',72,182,22,18,6)+R('leg-fr',106,182,22,18,6)+
    E('face',100,94,26,24)+
    C('eye-l',90,82,5)+C('eye-r',110,82,5)+
    E('nose',100,92,8,6)
  )},

  { id:'monkey', name:'Monkey', category:'animals', emoji:'🐒', svg: S(
    E('body',100,150,38,32)+
    E('head',100,95,32,30)+
    E('face',100,100,22,20)+
    R('arm-l',50,118,16,42,8)+R('arm-r',134,118,16,42,8)+
    R('leg-l',74,172,16,28,6)+R('leg-r',110,172,16,28,6)+
    C('eye-l',91,88,5)+C('eye-r',109,88,5)+
    E('nose',100,98,6,5)+
    P('tail','M138 155 Q170 148 175 125 Q178 105 162 100')+
    E('ear-l',70,95,10,12)+E('ear-r',130,95,10,12)
  )},

  { id:'bear', name:'Bear', category:'animals', emoji:'🐻', svg: S(
    E('body',100,152,50,42)+
    E('head',100,92,40,38)+
    C('ear-l',72,62,16)+C('ear-r',128,62,16)+
    E('snout',100,105,18,14)+
    C('eye-l',87,80,6)+C('eye-r',113,80,6)+
    E('nose',100,97,7,5)+
    R('arm-l',40,120,20,50,8)+R('arm-r',140,120,20,50,8)+
    R('leg-l',72,178,20,22,6)+R('leg-r',108,178,20,22,6)
  )},

  { id:'polarbear', name:'Polar Bear', category:'animals', emoji:'🐻‍❄️', svg: S(
    E('body',100,150,55,44)+
    E('head',100,90,42,40)+
    C('ear-l',70,58,16)+C('ear-r',130,58,16)+
    E('snout',100,105,22,16)+
    C('eye-l',86,78,6)+C('eye-r',114,78,6)+
    E('nose',100,95,8,6)+
    R('arm-l',35,118,24,52,8)+R('arm-r',141,118,24,52,8)+
    R('leg-l',70,178,22,22,6)+R('leg-r',108,178,22,22,6)
  )},

  { id:'panda', name:'Panda', category:'animals', emoji:'🐼', svg: S(
    E('body',100,152,50,42)+
    E('head',100,92,42,40)+
    C('ear-l',68,58,18)+C('ear-r',132,58,18)+
    E('snout',100,106,20,16)+
    E('eye-patch-l',85,80,14,12)+E('eye-patch-r',115,80,14,12)+
    C('eye-l',85,80,6)+C('eye-r',115,80,6)+
    E('nose',100,98,7,5)+
    R('arm-l',38,120,22,50,8)+R('arm-r',140,120,22,50,8)+
    R('leg-l',72,178,20,22,6)+R('leg-r',108,178,20,22,6)
  )},

  { id:'dog', name:'Dog', category:'animals', emoji:'🐶', svg: S(
    E('body',100,152,42,32)+
    E('head',100,95,38,34)+
    P('ear-l','M68 75 L58 48 L80 65 Z')+P('ear-r','M132 75 L142 48 L120 65 Z')+
    E('snout',100,108,18,14)+
    C('eye-l',87,83,6)+C('eye-r',113,83,6)+
    E('nose',100,100,8,6)+
    R('leg-fl',72,172,16,26,5)+R('leg-fr',112,172,16,26,5)+
    R('leg-rl',66,174,16,24,5)+R('leg-rr',118,174,16,24,5)+
    P('tail','M142 148 Q168 135 165 115')
  )},

  { id:'cat', name:'Cat', category:'animals', emoji:'🐱', svg: S(
    E('body',100,152,38,30)+
    E('head',100,92,36,34)+
    P('ear-l','M72 70 L62 45 L88 65 Z')+P('ear-r','M128 70 L138 45 L112 65 Z')+
    E('snout',100,106,15,12)+
    C('eye-l',87,82,7)+C('eye-r',113,82,7)+
    E('nose',100,100,6,5)+
    P('whisker-l','M72 106 L98 108')+P('whisker-r','M128 106 L102 108')+
    R('leg-fl',74,172,14,24,5)+R('leg-fr',112,172,14,24,5)+
    P('tail','M138 150 Q168 138 162 112')
  )},

  { id:'rabbit', name:'Rabbit', category:'animals', emoji:'🐰', svg: S(
    E('body',100,155,38,34)+
    E('head',100,100,30,28)+
    R('ear-l',82,38,16,55,8)+R('ear-r',102,38,16,55,8)+
    E('snout',100,110,14,11)+
    C('eye-l',88,90,6)+C('eye-r',112,90,6)+
    E('nose',100,104,6,4)+
    R('leg-fl',74,175,16,22,5)+R('leg-fr',110,175,16,22,5)+
    R('leg-rl',65,178,20,18,8)+R('leg-rr',115,178,20,18,8)+
    C('tail',138,158,14)
  )},

  { id:'horse', name:'Horse', category:'animals', emoji:'🐴', svg: S(
    E('body',102,150,55,35)+
    R('neck',88,78,26,68,6)+
    E('head',88,65,24,22)+
    C('eye',80,58,5)+
    P('mane','M88 62 L82 40 L98 58')+
    P('ear','M82 50 L78 35 L90 48 Z')+
    R('leg-fl',78,178,14,22,5)+R('leg-fr',112,178,14,22,5)+
    R('leg-rl',74,180,14,20,5)+R('leg-rr',118,180,14,20,5)+
    P('tail','M155 140 Q178 125 172 100')
  )},

  { id:'cow', name:'Cow', category:'animals', emoji:'🐄', svg: S(
    E('body',100,152,55,38)+
    E('head',65,108,32,28)+
    R('neck',82,105,18,45,5)+
    C('eye',55,100,6)+
    E('snout',65,118,16,12)+
    E('ear-l',40,100,10,14)+E('ear-r',90,90,10,12)+
    R('leg-fl',75,180,16,20,5)+R('leg-fr',112,180,16,20,5)+
    R('leg-rl',70,182,16,18,5)+R('leg-rr',118,182,16,18,5)+
    P('spots','M105 140 Q118 132 125 148 Q118 160 105 152 Z M80 155 Q88 148 96 158 Q88 168 80 160 Z')+
    P('tail','M155 148 Q175 135 172 115')
  )},

  { id:'pig', name:'Pig', category:'animals', emoji:'🐷', svg: S(
    E('body',100,152,52,40)+
    E('head',100,98,42,38)+
    C('ear-l',70,68,18)+C('ear-r',130,68,18)+
    E('snout',100,112,18,14)+
    C('eye-l',84,83,7)+C('eye-r',116,83,7)+
    C('nostril-l',94,112,4)+C('nostril-r',106,112,4)+
    R('leg-fl',70,180,20,20,6)+R('leg-fr',110,180,20,20,6)+
    R('leg-rl',65,182,20,18,6)+R('leg-rr',115,182,20,18,6)+
    P('tail','M148 148 Q168 140 165 122 Q162 108 172 100')
  )},

  { id:'sheep', name:'Sheep', category:'animals', emoji:'🐑', svg: S(
    E('body',100,148,52,42)+
    E('wool-1',72,125,28,24)+E('wool-2',100,120,28,24)+E('wool-3',128,125,28,24)+
    E('wool-4',78,148,26,22)+E('wool-5',122,148,26,22)+
    E('head',100,95,25,22)+
    C('eye-l',91,88,5)+C('eye-r',109,88,5)+
    E('snout',100,105,12,10)+
    R('leg-fl',76,172,14,28,5)+R('leg-fr',110,172,14,28,5)+
    R('leg-rl',70,174,14,26,5)+R('leg-rr',116,174,14,26,5)
  )},

  { id:'chicken', name:'Chicken', category:'animals', emoji:'🐔', svg: S(
    E('body',100,148,42,36)+
    E('head',100,92,28,25)+
    P('comb','M86 72 Q90 58 95 68 Q100 54 105 68 Q110 58 114 72')+
    E('beak',100,100,10,6)+
    C('eye-l',88,84,5)+C('eye-r',112,84,5)+
    P('wattle','M98 104 Q100 115 102 104')+
    P('wing-l','M60 138 L40 118 L65 112 Z')+P('wing-r','M140 138 L160 118 L135 112 Z')+
    R('leg-l',84,176,12,24,3)+R('leg-r',104,176,12,24,3)+
    P('foot-l','M78 196 L88 178 L98 196')+P('foot-r','M102 196 L112 178 L122 196')
  )},

  { id:'duck', name:'Duck', category:'animals', emoji:'🦆', svg: S(
    E('body',100,152,50,36)+
    E('head',68,95,28,25)+
    P('beak','M42 98 L28 103 L42 108 Z')+
    C('eye',62,88,6)+
    P('wing',100,148,55,35)+
    P('wing-detail','M68 135 Q100 122 132 135')+
    R('leg-l',82,178,16,22,4)+R('leg-r',102,178,16,22,4)+
    P('foot-l','M70 196 L86 180 L102 196')+P('foot-r','M98 196 L114 180 L130 196')
  )},

  { id:'penguin', name:'Penguin', category:'animals', emoji:'🐧', svg: S(
    E('body',100,148,40,50)+
    E('belly',100,152,26,38)+
    E('head',100,85,30,28)+
    E('face',100,90,20,18)+
    C('eye-l',91,79,6)+C('eye-r',109,79,6)+
    P('beak','M94 96 L100 108 L106 96 Z')+
    P('wing-l','M60 130 L42 105 L62 98 L70 128 Z')+P('wing-r','M140 130 L158 105 L138 98 L130 128 Z')+
    R('leg-l',82,188,14,14,4)+R('leg-r',104,188,14,14,4)+
    P('foot-l','M72 200 L88 190 L100 200')+P('foot-r','M100 200 L116 190 L128 200')
  )},

  { id:'owl', name:'Owl', category:'animals', emoji:'🦉', svg: S(
    E('body',100,140,45,52)+
    E('head',100,82,40,38)+
    C('eye-l',85,78,16)+C('eye-r',115,78,16)+
    C('eye-ball-l',85,78,9)+C('eye-ball-r',115,78,9)+
    P('beak','M94 96 L100 110 L106 96 Z')+
    P('ear-l','M74 60 L68 38 L88 58 Z')+P('ear-r','M126 60 L132 38 L112 58 Z')+
    P('wing-l','M55 125 L30 98 L58 88 L65 128 Z')+P('wing-r','M145 125 L170 98 L142 88 L135 128 Z')+
    R('leg-l',82,182,16,18,4)+R('leg-r',102,182,16,18,4)+
    P('belly-pattern','M85 120 L100 112 L115 120 L100 148 Z')
  )},

  { id:'parrot', name:'Parrot', category:'animals', emoji:'🦜', svg: S(
    E('body',100,148,35,45)+
    E('head',100,88,30,28)+
    P('beak','M84 100 L72 110 L86 115 Z')+
    C('eye',90,82,7)+
    P('wing-l','M65 140 L40 108 L68 95 L75 142 Z')+
    P('tail','M88 190 L100 162 L112 190 M95 192 L100 165 L105 192')+
    R('leg-l',86,175,12,22,4)+R('leg-r',102,175,12,22,4)+
    P('chest-color','M80 115 Q100 105 120 115 Q110 148 100 148 Q90 148 80 115 Z')
  )},

  { id:'flamingo', name:'Flamingo', category:'animals', emoji:'🦩', svg: S(
    E('body',100,112,35,28)+
    R('neck',96,48,18,68,8)+
    E('head',100,38,20,18)+
    P('beak','M108 44 L128 52 L122 58 Z')+
    C('eye',105,32,6)+
    P('wing-l','M65 108 L48 88 L72 80 L80 112 Z')+
    P('tail','M108 138 L122 158 L110 162 Z')+
    R('leg-l',88,135,10,58,3)+R('leg-r',102,135,10,58,3)+
    P('foot-l','M75 190 L90 178 L105 190')+P('foot-r','M95 190 L110 178 L125 190')
  )},

  { id:'peacock', name:'Peacock', category:'animals', emoji:'🦚', svg: S(
    E('body',100,138,32,28)+
    E('head',100,88,22,20)+
    P('neck','M92 96 L88 118 L112 118 L108 96 Z')+
    P('beak','M110 92 L124 95 L118 102 Z')+
    C('eye',106,82,6)+
    E('tail-spread',100,108,62,72)+
    C('spot1',70,78,8)+C('spot2',100,68,8)+C('spot3',130,78,8)+
    C('spot4',58,108,8)+C('spot5',142,108,8)+
    P('crest','M98 72 L100 55 L102 72')+
    R('leg-l',88,158,10,38,3)+R('leg-r',102,158,10,38,3)
  )},

  { id:'toucan', name:'Toucan', category:'animals', emoji:'🦜', svg: S(
    E('body',100,148,40,38)+
    E('head',100,90,32,30)+
    P('beak','M116 95 L165 105 L160 118 L116 115 Z')+
    C('eye',95,82,8)+
    P('wing-l','M62 140 L38 112 L65 102 L72 142 Z')+
    P('tail','M90 184 L100 158 L110 184')+
    R('leg-l',86,178,12,22,4)+R('leg-r',102,178,12,22,4)+
    E('chest',100,135,25,28)
  )},

  { id:'butterfly', name:'Butterfly', category:'animals', emoji:'🦋', svg: S(
    E('wing-tl',62,88,52,42)+E('wing-tr',138,88,52,42)+
    E('wing-bl',68,145,42,35)+E('wing-br',132,145,42,35)+
    E('body',100,118,8,45)+
    P('antenna-l','M96 78 Q82 58 78 45')+P('antenna-r','M104 78 Q118 58 122 45')+
    C('ant-l',78,42,5)+C('ant-r',122,42,5)+
    P('pattern-tl','M55 78 Q62 68 72 78 Q62 88 55 78 Z')+
    P('pattern-tr','M145 78 Q138 68 128 78 Q138 88 145 78 Z')
  )},

  { id:'bee', name:'Bee', category:'animals', emoji:'🐝', svg: S(
    E('body',100,128,32,44)+
    E('head',100,72,25,22)+
    C('eye-l',90,64,6)+C('eye-r',110,64,6)+
    P('stinger','M100 170 L94 185 L106 185 Z')+
    E('wing-l',60,88,38,18)+E('wing-r',140,88,38,18)+
    P('stripe1','M68 118 L132 118 L132 128 L68 128 Z')+
    P('stripe2','M72 138 L128 138 L128 148 L72 148 Z')+
    P('antenna-l','M95 52 Q84 35 80 22')+P('antenna-r','M105 52 Q116 35 120 22')+
    C('ant-l',78,18,5)+C('ant-r',122,18,5)
  )},

  { id:'ladybug', name:'Ladybug', category:'animals', emoji:'🐞', svg: S(
    E('body',100,120,60,58)+
    E('head',100,52,28,22)+
    C('eye-l',89,44,6)+C('eye-r',111,44,6)+
    P('divider','M100 62 L100 178')+
    C('spot1',74,108,12)+C('spot2',126,108,12)+
    C('spot3',72,138,10)+C('spot4',128,138,10)+
    C('spot5',80,165,9)+C('spot6',120,165,9)+
    R('leg-l1',30,95,42,8,4)+R('leg-l2',28,118,40,8,4)+R('leg-l3',32,140,38,8,4)+
    R('leg-r1',128,95,42,8,4)+R('leg-r2',132,118,40,8,4)+R('leg-r3',130,140,38,8,4)
  )},

  { id:'frog', name:'Frog', category:'animals', emoji:'🐸', svg: S(
    E('body',100,140,55,42)+
    E('head',100,90,48,36)+
    C('eye-l',72,68,16)+C('eye-r',128,68,16)+
    C('eyeball-l',72,66,8)+C('eyeball-r',128,66,8)+
    E('mouth',100,108,28,14)+
    P('leg-l','M45 148 L18 158 L15 178 L32 178 L40 162 L52 155 Z')+
    P('leg-r','M155 148 L182 158 L185 178 L168 178 L160 162 L148 155 Z')+
    R('arm-l',30,125,25,12,6)+R('arm-r',145,125,25,12,6)
  )},

  { id:'turtle', name:'Turtle', category:'animals', emoji:'🐢', svg: S(
    E('shell',100,120,65,52)+
    P('pattern','M80 95 L100 88 L120 95 L120 145 L100 152 L80 145 Z')+
    P('seg1','M80 95 L100 88 L100 120 L80 120 Z')+P('seg2','M100 88 L120 95 L120 120 L100 120 Z')+
    P('seg3','M80 120 L100 120 L100 152 L80 145 Z')+P('seg4','M100 120 L120 120 L120 145 L100 152 Z')+
    E('head',100,75,22,20)+
    C('eye-l',91,68,5)+C('eye-r',109,68,5)+
    R('leg-fl',45,142,20,20,8)+R('leg-fr',135,142,20,20,8)+
    R('leg-rl',48,168,18,18,8)+R('leg-rr',134,168,18,18,8)+
    P('tail','M158 135 Q175 125 172 110')
  )},

  { id:'crocodile', name:'Crocodile', category:'animals', emoji:'🐊', svg: S(
    E('body',100,135,75,28)+
    P('tail','M168 130 L195 115 L195 155 L168 140 Z')+
    P('head','M18 122 L45 108 L48 162 L18 148 Z')+
    P('upper-jaw','M18 118 L48 105 L52 122 L18 128 Z')+
    P('lower-jaw','M18 135 L48 125 L52 145 L18 148 Z')+
    P('teeth','M30 118 L34 125 M40 112 L44 120 M36 128 L40 135 M46 124 L50 132')+
    C('eye-l',42,100,7)+C('eye-r',52,100,7)+
    R('leg-fl',55,155,18,22,5)+R('leg-fr',78,155,18,22,5)+
    R('leg-rl',105,158,18,20,5)+R('leg-rr',128,158,18,20,5)
  )},

  { id:'trex', name:'T-Rex', category:'animals', emoji:'🦖', svg: S(
    E('body',112,148,48,40)+
    R('neck',95,88,28,65,8)+
    E('head',88,72,42,30)+
    P('upper-jaw','M48 72 L88 60 L100 72 L48 82 Z')+
    P('lower-jaw','M52 78 L88 68 L100 80 L52 90 Z')+
    C('eye',78,62,8)+
    P('tiny-arm-l','M80 118 L62 108 L68 98 Z')+
    R('leg-fl',105,178,22,22,5)+
    R('leg-rl',128,180,20,20,5)+
    P('tail','M158 152 L190 140 L188 162 Z')+
    P('spine','M100 82 L108 68 L116 55 L122 40')
  )},

  { id:'triceratops', name:'Triceratops', category:'animals', emoji:'🦕', svg: S(
    E('body',115,150,55,38)+
    E('head',52,125,45,35)+
    P('frill','M18 88 L52 98 L62 158 L8 158 Z')+
    P('horn-top','M48 88 L52 62 L56 88 Z')+
    P('horn-l','M22 100 L8 82 L28 88 Z')+P('horn-r','M78 100 L94 88 L84 108 Z')+
    C('eye',58,118,7)+
    R('leg-fl',90,172,18,28,5)+R('leg-fr',120,172,18,28,5)+
    R('leg-rl',82,174,18,26,5)+R('leg-rr',130,174,18,26,5)+
    P('tail','M168 148 L192 138 L192 162 Z')
  )},

  { id:'shark', name:'Shark', category:'animals', emoji:'🦈', svg: S(
    E('body',100,120,82,28)+
    P('tail','M12 108 L22 120 L12 132 Z')+
    P('fin-top','M95 88 L105 68 L115 92 Z')+
    P('fin-pec-l','M60 128 L38 148 L65 142 Z')+P('fin-pec-r','M60 112 L38 92 L65 98 Z')+
    P('fin-bot','M80 142 L90 158 L102 140 Z')+
    C('eye',152,110,8)+
    E('mouth',162,124,16,8)+
    P('teeth','M150 122 L155 130 M160 120 L165 128 M170 122 L174 130')
  )},

  { id:'dolphin', name:'Dolphin', category:'animals', emoji:'🐬', svg: S(
    E('body',100,118,80,22)+
    P('tail','M12 108 L22 118 L12 128 Z')+
    P('fin-top','M90 96 L100 72 L112 98 Z')+
    P('fin-pec-l','M68 125 L45 145 L72 138 Z')+
    E('head',165,110,22,18)+
    P('snout','M182 106 L198 112 L182 118 Z')+
    C('eye',158,104,7)+
    E('belly',100,122,60,14)
  )},

  { id:'whale', name:'Whale', category:'animals', emoji:'🐳', svg: S(
    E('body',100,120,88,40)+
    P('tail-l','M10 100 L22 120 L10 138 Z')+
    P('tail-r','M18 120 L8 108 L8 132 Z')+
    P('fin-top','M105 80 L115 58 L128 82 Z')+
    P('fin-pec-l','M68 138 L38 162 L72 152 Z')+
    P('fin-pec-r','M68 100 L38 78 L72 90 Z')+
    E('head',170,115,28,30)+
    C('eye',162,102,8)+
    P('mouth','M148 128 Q170 138 188 128')+
    P('spout','M170 88 Q172 68 168 52 Q174 68 178 55 Q176 72 182 62 Q178 78 175 88')
  )},

  { id:'fish', name:'Fish', category:'animals', emoji:'🐟', svg: S(
    E('body',105,108,68,34)+
    P('tail','M32 88 L12 108 L32 128 Z')+
    P('fin-top','M95 74 L108 55 L118 76 Z')+
    P('fin-bot','M90 140 L102 158 L115 140 Z')+
    P('fin-pec','M75 108 L55 92 L60 125 Z')+
    C('eye',148,98,10)+
    C('pupil',148,97,5)+
    P('gill','M88 88 Q82 108 88 128')+
    P('mouth','M170 108 L182 103 L182 113 Z')
  )},

  { id:'octopus', name:'Octopus', category:'animals', emoji:'🐙', svg: S(
    E('head',100,75,45,40)+
    C('eye-l',83,60,10)+C('eye-r',117,60,10)+
    C('pupil-l',84,60,5)+C('pupil-r',118,60,5)+
    P('tent1','M58 110 Q35 128 32 155 Q38 168 48 158 Q52 135 62 118')+
    P('tent2','M72 115 Q58 140 60 168 Q68 178 76 168 Q72 142 78 118')+
    P('tent3','M90 118 Q88 148 92 175 Q100 182 108 175 Q112 148 110 118')+
    P('tent4','M110 115 Q118 142 122 170 Q130 178 138 165 Q134 138 128 118')+
    P('tent5','M125 108 Q148 128 152 155 Q146 168 135 158 Q128 135 120 118')+
    P('tent6','M68 108 Q48 122 42 148 Q48 162 58 152 Q60 128 70 115')+
    P('tent7','M132 108 Q155 122 158 148 Q152 162 142 152 Q138 128 130 115')+
    P('tent8','M82 118 Q68 148 70 178 Q80 188 88 175 Q84 148 85 118')
  )},

  { id:'crab', name:'Crab', category:'animals', emoji:'🦀', svg: S(
    E('body',100,118,48,30)+
    P('claw-l','M35 95 L12 78 L8 100 L22 108 L40 102 Z')+P('claw-r','M165 95 L188 78 L192 100 L178 108 L160 102 Z')+
    P('leg-l1','M52 108 L28 115 L30 128 L55 118 Z')+P('leg-l2','M50 118 L25 132 L28 145 L55 130 Z')+P('leg-l3','M52 128 L30 148 L35 160 L58 142 Z')+
    P('leg-r1','M148 108 L172 115 L170 128 L145 118 Z')+P('leg-r2','M150 118 L175 132 L172 145 L145 130 Z')+P('leg-r3','M148 128 L170 148 L165 160 L142 142 Z')+
    C('eye-l',80,88,8)+C('eye-r',120,88,8)
  )},

  { id:'starfish', name:'Starfish', category:'animals', emoji:'⭐', svg: S(
    P('arm1','M100 25 L112 88 L100 100 L88 88 Z')+
    P('arm2','M170 68 L120 100 L112 115 L100 108 Z')+
    P('arm3','M148 168 L105 122 L100 108 L112 115 Z')+
    P('arm4','M52 168 L95 122 L100 108 L88 115 Z')+
    P('arm5','M30 68 L80 100 L88 115 L100 108 Z')+
    C('center',100,108,22)+
    C('eye-l',93,100,5)+C('eye-r',107,100,5)
  )},

  { id:'seahorse', name:'Seahorse', category:'animals', emoji:'🦄', svg: S(
    E('head',100,55,20,24)+
    P('snout','M112 52 L135 45 L132 58 Z')+
    C('eye',108,46,7)+
    P('body','M90 72 Q75 90 80 115 Q82 140 92 158 Q100 168 108 158 Q118 145 115 118 Q118 95 110 75 Z')+
    P('fin-top','M90 72 L75 62 L82 78 Z')+
    P('fin-back','M82 108 L62 102 L65 120 Z M82 130 L60 128 L65 145 Z')+
    P('tail','M95 162 Q90 178 100 188 Q108 178 105 162')
  )},

  { id:'seal', name:'Seal', category:'animals', emoji:'🦭', svg: S(
    E('body',100,138,62,44)+
    E('head',100,80,35,32)+
    E('snout',100,92,18,14)+
    C('eye-l',85,70,7)+C('eye-r',115,70,7)+
    E('nostril-l',93,90,5,4)+E('nostril-r',107,90,5,4)+
    P('flipper-l','M38 138 L12 155 L22 175 L48 155 Z')+P('flipper-r','M162 138 L188 155 L178 175 L152 155 Z')+
    P('tail-l','M70 178 L52 198 L68 195 Z')+P('tail-r','M130 178 L148 198 L132 195 Z')+
    P('whisker-l','M65 92 L92 95')+P('whisker-r','M135 92 L108 95')
  )},

  { id:'fox', name:'Fox', category:'animals', emoji:'🦊', svg: S(
    E('body',100,152,42,32)+
    E('head',100,92,35,32)+
    P('ear-l','M72 70 L60 40 L90 62 Z')+P('ear-r','M128 70 L140 40 L110 62 Z')+
    P('inner-ear-l','M73 68 L65 48 L86 64 Z')+P('inner-ear-r','M127 68 L135 48 L114 64 Z')+
    E('face',100,100,22,20)+
    E('snout',100,108,14,12)+
    C('eye-l',87,82,6)+C('eye-r',113,82,6)+
    E('nose',100,102,6,5)+
    R('leg-fl',72,172,15,26,5)+R('leg-fr',113,172,15,26,5)+
    P('tail','M140 148 Q178 135 185 108 Q188 88 178 75')
  )},

  { id:'deer', name:'Deer', category:'animals', emoji:'🦌', svg: S(
    E('body',105,152,48,36)+
    R('neck',95,88,18,60,6)+
    E('head',95,72,25,22)+
    C('eye',88,64,5)+
    P('antler-l','M82 60 L78 38 L68 25 M78 38 L70 30 M68 30 L60 18')+
    P('antler-r','M102 60 L108 38 L118 25 M108 38 L118 30 M118 30 L128 18')+
    E('snout',92,80,12,10)+
    E('nose',88,82,5,4)+
    R('leg-fl',78,178,14,22,4)+R('leg-fr',112,178,14,22,4)+
    R('leg-rl',72,180,14,20,4)+R('leg-rr',118,180,14,20,4)+
    P('tail','M152,148 Q168,135 165,115')
  )},

  { id:'camel', name:'Camel', category:'animals', emoji:'🐪', svg: S(
    E('body',100,155,55,35)+
    P('hump','M82 120 Q85 88 100 85 Q115 88 118 120 Z')+
    R('neck',82,95,18,62,5)+
    E('head',82,80,22,20)+
    C('eye',75,72,6)+
    E('snout',82,90,12,9)+
    R('leg-fl',72,178,16,22,5)+R('leg-fr',112,178,16,22,5)+
    R('leg-rl',66,180,16,20,5)+R('leg-rr',118,180,16,20,5)+
    P('tail','M154,148 Q174,135 170,110')
  )},

  { id:'kangaroo', name:'Kangaroo', category:'animals', emoji:'🦘', svg: S(
    E('body',102,145,40,48)+
    R('neck',96,88,18,52,5)+
    E('head',102,75,22,24)+
    P('ear-l','M90 60 L85 38 L98 56 Z')+P('ear-r','M112 60 L120 38 L108 56 Z')+
    C('eye',108,68,6)+
    E('snout',106,82,12,10)+
    R('arm-l',55,118,16,40,8)+R('arm-r',130,118,16,40,8)+
    P('pouch','M80 148 Q102 158 124 148 Q114 168 102 165 Q90 168 80 148 Z')+
    R('leg-l',80,185,16,15,5)+R('leg-r',104,185,16,15,5)+
    P('big-foot-l','M62 197 L82 182 L95 197')+P('big-foot-r','M105 197 L118 182 L138 197')+
    P('tail','M142 172 L165 188 L162 200 L138 185 Z')
  )},

  { id:'koala', name:'Koala', category:'animals', emoji:'🐨', svg: S(
    E('body',100,152,42,38)+
    E('head',100,90,42,40)+
    C('ear-l',65,58,22)+C('ear-r',135,58,22)+
    E('inner-ear-l',65,58,14,16)+E('inner-ear-r',135,58,14,16)+
    E('face',100,95,30,28)+
    C('eye-l',88,78,7)+C('eye-r',112,78,7)+
    E('nose',100,90,14,10)+
    P('arm-l','M58 138 L35 115 L42 100 L65 128 Z')+P('arm-r','M142 138 L165 115 L158 100 L135 128 Z')+
    R('leg-l',72,180,22,20,6)+R('leg-r',106,180,22,20,6)
  )},

];

// ─── STATE ─────────────────────────────────────────────────────────────────
let selectedColor = '#FF4444';
let selectedSubject = null;
let drawingMode = 'fill'; // 'fill' | 'pencil' | 'eraser'
let brushSize = 6;
let isDrawing = false;
let undoStack = [];
let canvasCtx = null;

// ─── MAIN RENDER ────────────────────────────────────────────────────────────
export function renderDrawing(router, params = {}) {
  const screen = document.getElementById('screen-drawing');
  if (!screen) return;

  selectedColor = '#FF4444';
  selectedSubject = null;
  drawingMode = 'fill';
  undoStack = [];

  window._drawing = {
    showGallery: (cat) => _showGallery(screen, router, cat),
    showColoringBook: (id) => showColoringBook(id, screen, router),
    showFreeCanvas: () => showFreeCanvas(screen),
    pickColor,
    setMode,
    setBrush,
    undoCanvas,
    clearCanvas,
    saveAsPng
  };

  _showGallery(screen, router, 'all');
}

// ─── GALLERY ────────────────────────────────────────────────────────────────
function _showGallery(screen, router, filterCategory = 'all') {
  const filtered = filterCategory === 'all' ? SUBJECTS : SUBJECTS.filter(s => s.category === filterCategory);

  screen.innerHTML = `
    <div class="screen-inner">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:var(--space-4);">
        <span style="font-size:2rem;">🎨</span>
        <div style="flex:1;">
          <div style="font-weight:900;font-size:var(--text-xl);">Colour &amp; Paint</div>
          <div style="font-size:var(--text-sm);color:var(--theme-text-muted);">Pick a picture and paint it!</div>
        </div>
        <button class="btn btn-ghost btn-sm" onclick="window._drawing.showFreeCanvas()">🖌️ Free Draw</button>
      </div>

      <div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap;">
        ${['all','vehicles','animals'].map(c => `
          <button onclick="window._drawing.showGallery('${c}')"
            class="btn btn-sm"
            style="text-transform:capitalize;${filterCategory===c?'background:var(--color-primary);color:white;border-color:var(--color-primary);':''}">
            ${c==='all'?'🌟 All':c==='vehicles'?'🚗 Vehicles':'🦁 Animals'}
          </button>
        `).join('')}
        <span style="margin-left:auto;font-size:0.8rem;color:var(--theme-text-muted);align-self:center;">${filtered.length} pictures</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:12px;">
        ${filtered.map(s => `
          <button onclick="window._drawing.showColoringBook('${s.id}')"
            style="background:var(--theme-surface);border:2px solid var(--theme-border);border-radius:12px;padding:10px;cursor:pointer;transition:transform 0.15s;text-align:center;"
            onmouseover="this.style.transform='scale(1.04)';this.style.borderColor='var(--color-primary)'"
            onmouseout="this.style.transform='';this.style.borderColor='var(--theme-border)'">
            <div style="width:100%;aspect-ratio:1;background:white;border-radius:8px;overflow:hidden;margin-bottom:6px;">
              ${s.svg}
            </div>
            <div style="font-size:0.78rem;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${s.emoji} ${s.name}</div>
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

// ─── COLOURING BOOK ─────────────────────────────────────────────────────────
function showColoringBook(id, screen, router) {
  const subject = SUBJECTS.find(s => s.id === id);
  if (!subject) return;
  selectedSubject = subject;

  screen.innerHTML = `
    <div class="screen-inner">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;flex-wrap:wrap;">
        <button class="btn btn-ghost btn-sm" onclick="window._drawing.showGallery()">← Gallery</button>
        <span style="font-weight:900;font-size:var(--text-lg);">${subject.emoji} ${subject.name}</span>
        <div style="margin-left:auto;display:flex;gap:8px;">
          <button class="btn btn-ghost btn-sm" onclick="window._drawing.saveAsPng()">💾 Save</button>
          <button class="btn btn-ghost btn-sm" onclick="window._drawing.clearCanvas()">🗑️ Clear</button>
          <button class="btn btn-ghost btn-sm" onclick="window._drawing.undoCanvas()">↩️ Undo</button>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;">
        <div style="flex:1;min-width:260px;max-width:420px;">
          <div id="svg-container" style="background:white;border:3px solid var(--theme-border);border-radius:16px;overflow:hidden;aspect-ratio:1;cursor:pointer;">
            <div id="svg-inner" style="width:100%;height:100%;">${subject.svg}</div>
          </div>
          <div style="text-align:center;margin-top:8px;font-size:0.8rem;color:var(--theme-text-muted);">Tap any region to fill with selected colour</div>
        </div>

        <div style="min-width:200px;">
          <div style="font-weight:800;margin-bottom:8px;">🎨 Colours</div>
          <div id="palette" style="display:grid;grid-template-columns:repeat(6,1fr);gap:5px;margin-bottom:14px;">
            ${PALETTE.map(hex => `
              <button onclick="window._drawing.pickColor('${hex}')" title="${hex}"
                style="width:100%;aspect-ratio:1;border-radius:6px;background:${hex};border:${hex===selectedColor?'3px solid #333':'2px solid #ccc'};cursor:pointer;transition:transform 0.15s;"
                onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform=''">
              </button>
            `).join('')}
          </div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px;">
            <label style="font-size:0.85rem;font-weight:700;">Custom:</label>
            <input type="color" id="custom-color" value="${selectedColor}"
              style="width:40px;height:32px;border:none;border-radius:6px;cursor:pointer;padding:0;"
              oninput="window._drawing.pickColor(this.value)">
          </div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px;">
            <div id="selected-swatch" style="width:36px;height:36px;border-radius:8px;background:${selectedColor};border:2px solid #333;"></div>
            <span style="font-size:0.85rem;font-weight:700;">Selected</span>
          </div>
        </div>
      </div>
    </div>
  `;

  const svgInner = document.getElementById('svg-inner');
  if (svgInner) {
    svgInner.addEventListener('click', (e) => {
      const el = e.target;
      if (el.dataset.region) {
        pushUndo(el);
        el.setAttribute('fill', selectedColor);
        SFX.pop && SFX.pop();
      }
    });
  }

  window._drawing.pickColor = pickColor;
  window._drawing.clearCanvas = () => clearSvg(subject);
  window._drawing.undoCanvas = undoSvgStep;
  window._drawing.saveAsPng = () => saveSvgAsPng(subject);
}

function pushUndo(element) {
  undoStack.push({ el: element, fill: element.getAttribute('fill') || 'white' });
  if (undoStack.length > 40) undoStack.shift();
}

function undoSvgStep() {
  if (undoStack.length === 0) return;
  const { el, fill } = undoStack.pop();
  el.setAttribute('fill', fill);
}

function clearSvg(subject) {
  undoStack = [];
  const svgInner = document.getElementById('svg-inner');
  if (svgInner) {
    svgInner.innerHTML = subject.svg;
    // re-attach click handler (delegated to svgInner, not individual svg child)
    svgInner.addEventListener('click', (e) => {
      const el = e.target;
      if (el.dataset.region) {
        pushUndo(el);
        el.setAttribute('fill', selectedColor);
        SFX.pop && SFX.pop();
      }
    });
  }
}

function saveSvgAsPng(subject) {
  const svgEl = document.querySelector('#svg-inner svg');
  if (!svgEl) return;

  const serializer = new XMLSerializer();
  const svgStr = serializer.serializeToString(svgEl);
  const canvas = document.createElement('canvas');
  canvas.width = 600; canvas.height = 600;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, 600, 600);

  const img = new Image();
  const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  img.onload = () => {
    ctx.drawImage(img, 0, 0, 600, 600);
    URL.revokeObjectURL(url);
    const link = document.createElement('a');
    link.download = `akshara-${subject.name.toLowerCase().replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    awardStars(1);
    showToast('🎨 Picture saved!');
  };
  img.src = url;
}

function pickColor(hex) {
  selectedColor = hex;
  const swatch = document.getElementById('selected-swatch');
  if (swatch) swatch.style.background = hex;
  const colorInput = document.getElementById('custom-color');
  if (colorInput) colorInput.value = hex;
  document.querySelectorAll('#palette button').forEach(btn => {
    btn.style.border = btn.title === hex ? '3px solid #333' : '2px solid #ccc';
  });
}

// ─── FREE CANVAS ─────────────────────────────────────────────────────────────
function showFreeCanvas(screen) {
  if (!screen) screen = document.getElementById('screen-drawing');
  if (!screen) return;

  screen.innerHTML = `
    <div class="screen-inner">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
      <button class="btn btn-ghost btn-sm" onclick="window._drawing.showGallery()">← Gallery</button>
      <span style="font-weight:900;font-size:var(--text-lg);">🖌️ Free Drawing</span>
      <div style="margin-left:auto;display:flex;gap:6px;flex-wrap:wrap;">
        <button id="mode-pencil" class="btn btn-primary btn-sm" onclick="window._drawing.setMode('pencil')">✏️ Draw</button>
        <button id="mode-eraser" class="btn btn-ghost btn-sm" onclick="window._drawing.setMode('eraser')">🧹 Erase</button>
        <select id="brush-size" onchange="window._drawing.setBrush(+this.value)" style="padding:4px 8px;border-radius:8px;border:2px solid var(--theme-border);font-family:inherit;font-size:0.85rem;">
          <option value="3">Thin</option>
          <option value="6" selected>Medium</option>
          <option value="12">Thick</option>
          <option value="22">Chunky</option>
        </select>
        <button class="btn btn-ghost btn-sm" onclick="window._drawing.undoCanvas()" title="Undo">↩️</button>
        <button class="btn btn-ghost btn-sm" onclick="window._drawing.clearCanvas()" title="Clear">🗑️</button>
        <button class="btn btn-ghost btn-sm" onclick="window._drawing.saveAsPng()" title="Save">💾 Save</button>
      </div>
    </div>

    <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;">
      <canvas id="free-canvas"
        style="background:white;border:3px solid var(--theme-border);border-radius:16px;cursor:crosshair;touch-action:none;max-width:100%;flex:1;min-width:260px;"
        width="600" height="500">
      </canvas>

      <div style="min-width:200px;">
        <div style="font-weight:800;margin-bottom:8px;">🎨 Colours</div>
        <div id="palette" style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:14px;">
          ${PALETTE.map(hex => `
            <button onclick="window._drawing.pickColor('${hex}')" title="${hex}"
              style="width:100%;aspect-ratio:1;border-radius:6px;background:${hex};border:${hex===selectedColor?'3px solid #333':'2px solid #ccc'};cursor:pointer;"
              onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform=''">
            </button>
          `).join('')}
        </div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
          <label style="font-size:0.85rem;font-weight:700;">Custom:</label>
          <input type="color" id="custom-color" value="${selectedColor}"
            style="width:40px;height:32px;border:none;border-radius:6px;cursor:pointer;padding:0;"
            oninput="window._drawing.pickColor(this.value)">
        </div>
        <div id="selected-swatch" style="width:48px;height:48px;border-radius:10px;background:${selectedColor};border:3px solid #333;margin-bottom:10px;"></div>
      </div>
    </div>
    </div>
  `;

  const canvas = document.getElementById('free-canvas');
  if (!canvas) return;
  canvasCtx = canvas.getContext('2d');
  drawingMode = 'pencil';

  const snapshotHistory = [];

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: (clientX - rect.left) * scaleX, y: (clientY - rect.top) * scaleY };
  };

  const startDraw = (e) => {
    e.preventDefault();
    isDrawing = true;
    snapshotHistory.push(canvasCtx.getImageData(0, 0, canvas.width, canvas.height));
    if (snapshotHistory.length > 20) snapshotHistory.shift();
    const { x, y } = getPos(e);
    canvasCtx.beginPath();
    canvasCtx.moveTo(x, y);
  };
  const draw = (e) => {
    e.preventDefault();
    if (!isDrawing) return;
    const { x, y } = getPos(e);
    canvasCtx.lineWidth = brushSize;
    canvasCtx.lineCap = 'round';
    canvasCtx.lineJoin = 'round';
    if (drawingMode === 'eraser') {
      canvasCtx.globalCompositeOperation = 'destination-out';
      canvasCtx.strokeStyle = 'rgba(0,0,0,1)';
      canvasCtx.lineWidth = brushSize * 3;
    } else {
      canvasCtx.globalCompositeOperation = 'source-over';
      canvasCtx.strokeStyle = selectedColor;
    }
    canvasCtx.lineTo(x, y);
    canvasCtx.stroke();
  };
  const stopDraw = () => { isDrawing = false; canvasCtx.globalCompositeOperation = 'source-over'; };

  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', stopDraw);
  canvas.addEventListener('mouseleave', stopDraw);
  canvas.addEventListener('touchstart', startDraw, { passive: false });
  canvas.addEventListener('touchmove', draw, { passive: false });
  canvas.addEventListener('touchend', stopDraw);

  window._drawing.undoCanvas = () => {
    if (snapshotHistory.length === 0) return;
    canvasCtx.putImageData(snapshotHistory.pop(), 0, 0);
  };
  window._drawing.clearCanvas = () => {
    snapshotHistory.push(canvasCtx.getImageData(0, 0, canvas.width, canvas.height));
    canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
  };
  window._drawing.saveAsPng = () => {
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = canvas.width; tempCanvas.height = canvas.height;
    const tCtx = tempCanvas.getContext('2d');
    tCtx.fillStyle = 'white';
    tCtx.fillRect(0, 0, canvas.width, canvas.height);
    tCtx.drawImage(canvas, 0, 0);
    const link = document.createElement('a');
    link.download = 'akshara-drawing.png';
    link.href = tempCanvas.toDataURL('image/png');
    link.click();
    awardStars(1);
    showToast('🎨 Drawing saved!');
  };
  window._drawing.pickColor = pickColor;
  window._drawing.setMode = setMode;
  window._drawing.setBrush = setBrush;
}

function setMode(mode) {
  drawingMode = mode;
  ['pencil','eraser'].forEach(m => {
    const btn = document.getElementById(`mode-${m}`);
    if (btn) {
      btn.className = m === mode ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm';
    }
  });
}

function setBrush(size) { brushSize = size; }
function clearCanvas() {}
function undoCanvas() {}
function saveAsPng() {}

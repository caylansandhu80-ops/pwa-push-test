// Every car in the game: stats, prices and 3D models.
// Names are made up; most are inspired by well-known real cars (noted in comments).

export const CLASSES = ['Starter', 'Street', 'Tuner', 'Muscle', 'Sport', 'Super', 'Hyper', 'Fun'];

// c(id, name, class, price, top mph, accel mph/s, steering, grip, body template, length, width, height, colour, extras)
const c = (id, name, cls, price, top, accel, steer, grip, tpl, len, w, h, col, ex = {}) =>
  ({ id, name, cls, price, top, accel, steer, grip, tpl, len, w, h, col, ex });

export const CARS = [
  // ---- Starter: cheap, slow, soft handling
  c('hatch', 'Pocket Hatch', 'Starter', 0, 100, 11, 1.05, 0.95, 'hatch', 3.8, 1.75, 1.42, '#3a7bff', { twoTone: '#f2f2f2' }), // Mini
  c('boxy', 'Box Panda', 'Starter', 200, 88, 9, 0.95, 0.85, 'hatch', 3.6, 1.6, 1.55, '#d9473b', { shape: { nose: 0.9, cab: [0.28, 0.36, 0.95, 0.98] } }), // Panda
  c('bubble', 'Bubbly 500', 'Starter', 250, 92, 9, 1.0, 0.9, 'hatch', 3.55, 1.65, 1.5, '#9fe0d0', { twoTone: '#f2f2f2', shape: { nose: 0.6 } }), // Fiat 500
  c('bug', 'Bug', 'Starter', 300, 90, 8, 0.85, 0.85, 'beetle', 4.1, 1.75, 1.5, '#e8c33a'), // Beetle
  c('runner', 'Runabout', 'Starter', 350, 100, 10.5, 1.0, 0.9, 'hatch', 3.95, 1.73, 1.45, '#ffd21a'), // Corsa
  c('citi', 'Citi Hatch', 'Starter', 450, 105, 11, 1.0, 0.95, 'hatch', 4.0, 1.72, 1.45, '#c6ccd4'), // Polo
  c('wagon', 'Swede Wagon', 'Starter', 550, 104, 9, 0.8, 0.9, 'estate', 4.8, 1.75, 1.45, '#2b4a7a'), // Volvo 240
  c('gti', 'Hot Hatch Mk1', 'Starter', 800, 115, 14, 1.15, 1.0, 'hatch', 3.85, 1.65, 1.4, '#e8233a', { shape: { nose: 0.8 } }), // Golf GTI Mk1

  // ---- Street: everyday cars and hot saloons
  c('family', 'Family Saloon', 'Street', 700, 112, 12, 0.9, 1.0, 'saloon', 4.85, 1.84, 1.45, '#8c9198'), // Camry
  c('roadster', 'Roadster MX', 'Street', 1300, 118, 13, 1.4, 1.15, 'roadster', 3.95, 1.7, 1.23, '#d8202a'), // Miata
  c('kanji', 'Kanji Type R', 'Street', 1700, 145, 18, 1.25, 1.15, 'hatch', 4.55, 1.88, 1.42, '#f2f2f2', { wing: 0.28 }), // Civic Type R
  c('rallyh', 'Rally Hatch RS', 'Street', 1900, 150, 20, 1.2, 1.2, 'hatch', 4.4, 1.82, 1.45, '#3a9bdc', { wing: 0.15 }), // Focus RS
  c('bav', 'Bavaria 330', 'Street', 2100, 150, 17, 1.1, 1.1, 'saloon', 4.7, 1.82, 1.42, '#1d2a44'), // BMW 3 Series
  c('sti', 'Rally Blue STi', 'Street', 2400, 155, 21, 1.15, 1.25, 'saloon', 4.6, 1.8, 1.47, '#1f45b8', { wing: 0.32, scoop: true }), // Impreza WRX STi
  c('evo', 'Evo Ten', 'Street', 2600, 157, 22, 1.2, 1.2, 'saloon', 4.5, 1.81, 1.45, '#e9e9ee', { wing: 0.34, scoop: true }), // Lancer Evo X
  c('volt', 'Volt S', 'Street', 2900, 145, 30, 1.0, 1.1, 'saloon', 4.7, 1.85, 1.44, '#c8202a', { shape: { cab: [0.3, 0.44, 0.66, 0.9] } }), // Tesla Model 3

  // ---- Tuner: Japanese legends, great handling
  c('tofu', 'Tofu 86', 'Tuner', 1500, 118, 12, 1.4, 0.8, 'coupe', 4.2, 1.63, 1.33, '#f2f2f2', { twoTone: '#16181d', shape: { nose: 0.75 } }), // AE86
  c('rotary', 'Rotary 7', 'Tuner', 3200, 158, 21, 1.3, 1.15, 'coupe', 4.3, 1.76, 1.23, '#e23b2a', { wing: 0.2, shape: { nose: 0.45 } }), // RX-7 FD
  c('sky', 'Sky R34', 'Tuner', 3800, 165, 23, 1.15, 1.25, 'coupe', 4.6, 1.79, 1.36, '#2b4fd8', { wing: 0.22 }), // Skyline R34
  c('supreme', 'Supreme Mk4', 'Tuner', 4300, 172, 23, 1.1, 1.15, 'coupe', 4.5, 1.81, 1.28, '#ff7a1a', { wing: 0.3, shape: { nose: 0.5 } }), // Supra Mk4

  // ---- Muscle: big power, heavy steering
  c('stallion', 'Stallion GT', 'Muscle', 3000, 150, 22, 0.85, 0.8, 'muscle', 4.8, 1.92, 1.38, '#2a63d6', { stripes: '#f2f2f2' }), // Mustang
  c('hornet', 'Hornet SS', 'Muscle', 3400, 155, 23, 0.9, 0.85, 'muscle', 4.8, 1.9, 1.35, '#ffc21a', { stripes: '#16181d' }), // Camaro
  c('fastback', "Fastback '68", 'Muscle', 3900, 145, 21, 0.8, 0.75, 'muscle', 4.75, 1.8, 1.32, '#3a5f3a', { shape: { cab: [0.4, 0.5, 0.64, 0.9] } }), // '68 Mustang fastback
  c('brute', 'Brute R/T', 'Muscle', 4600, 165, 25, 0.8, 0.8, 'muscle', 5.0, 1.95, 1.45, '#7a1fd6', { scoop: true, stripes: '#16181d' }), // Challenger
  c('hellion', 'Hellion', 'Muscle', 6000, 178, 29, 0.85, 0.85, 'muscle', 5.0, 1.95, 1.43, '#16181d', { scoop: true, stripes: '#e8233a' }), // Hellcat

  // ---- Sport
  c('feather', 'Featherlight', 'Sport', 5500, 150, 22, 1.55, 1.4, 'roadster', 3.8, 1.72, 1.12, '#18c46a', { shape: { nose: 0.45 } }), // Lotus Elise
  c('alpina', 'Alpine A1', 'Sport', 6500, 155, 23, 1.45, 1.3, 'coupe', 4.2, 1.8, 1.25, '#2a6be8', { shape: { nose: 0.45, cab: [0.32, 0.46, 0.62, 0.92] } }), // Alpine A110
  c('mfour', 'M Four', 'Sport', 7500, 165, 25, 1.15, 1.2, 'coupe', 4.7, 1.87, 1.38, '#b6f01a'), // BMW M4
  c('catf', 'Cat F', 'Sport', 8000, 170, 26, 1.15, 1.15, 'coupe', 4.47, 1.92, 1.3, '#2b5a3e', { shape: { nose: 0.5, cab: [0.36, 0.5, 0.64, 0.92] } }), // Jaguar F-Type
  c('stutt', 'Stuttgart 9', 'Sport', 9500, 180, 28, 1.25, 1.3, 'nine', 4.5, 1.85, 1.3, '#d8d8d8', { wing: 0.12 }), // Porsche 911
  c('sting', 'Sting C8', 'Sport', 10500, 185, 29, 1.15, 1.2, 'wedge', 4.6, 1.93, 1.24, '#d8202a'), // Corvette C8
  c('godz', 'Godzilla GT', 'Sport', 11500, 190, 31, 1.15, 1.3, 'coupe', 4.7, 1.9, 1.37, '#9aa0a6', { wing: 0.25 }), // GT-R
  c('ring8', 'Ring 8', 'Sport', 13000, 195, 30, 1.2, 1.3, 'wedge', 4.43, 1.94, 1.24, '#f2f2f2', { shape: { nose: 0.4 } }), // Audi R8

  // ---- Super
  c('wedge74', 'Wedge 74', 'Super', 16000, 190, 28, 1.1, 1.15, 'wedge', 4.15, 1.99, 1.07, '#f4f4f4', { wing: 0.3, shape: { nose: 0.2 } }), // Countach
  c('forty', 'Forty', 'Super', 18000, 200, 31, 1.2, 1.25, 'wedge', 4.36, 1.97, 1.12, '#e8101a', { wing: 0.1, shape: { nose: 0.25 } }), // F40
  c('bullv10', 'Bull V10', 'Super', 22000, 202, 33, 1.3, 1.3, 'wedge', 4.52, 1.93, 1.17, '#7bd61a'), // Huracan
  c('prancer', 'Prancer 8', 'Super', 24000, 205, 34, 1.3, 1.3, 'wedge', 4.57, 1.95, 1.21, '#e8101a', { shape: { nose: 0.38 } }), // 488
  c('lemans', 'Le Mans GT', 'Super', 25000, 210, 33, 1.2, 1.25, 'wedge', 4.78, 2.0, 1.11, '#1f3fa8', { stripes: '#f2f2f2' }), // Ford GT
  c('papaya720', 'Papaya 720', 'Super', 27000, 212, 36, 1.3, 1.35, 'wedge', 4.54, 1.93, 1.2, '#ff7a1a', { shape: { cab: [0.24, 0.42, 0.58, 0.86] } }), // McLaren 720S
  c('ragebull', 'Raging Bull V12', 'Super', 32000, 217, 36, 1.2, 1.3, 'wedge', 4.8, 2.03, 1.14, '#ffb81a', { wing: 0.2, shape: { nose: 0.22 } }), // Aventador

  // ---- Hyper: the best of the best
  c('p1', 'Papaya P1', 'Hyper', 42000, 217, 40, 1.35, 1.4, 'wedge', 4.59, 1.95, 1.19, '#ffd21a', { wing: 0.3 }), // McLaren P1
  c('laprancer', 'La Prancer', 'Hyper', 46000, 218, 41, 1.35, 1.4, 'wedge', 4.7, 1.99, 1.12, '#e8101a', { shape: { nose: 0.25 } }), // LaFerrari
  c('voltx', 'Volt Hyper', 'Hyper', 50000, 230, 48, 1.3, 1.35, 'wedge', 4.75, 1.99, 1.21, '#2a6be8'), // Rimac Nevera
  c('jk', 'Swede JK', 'Hyper', 56000, 250, 44, 1.35, 1.4, 'wedge', 4.6, 2.03, 1.21, '#f2f2f2', { wing: 0.45 }), // Koenigsegg Jesko
  c('molsheim', 'Molsheim 16', 'Hyper', 65000, 261, 46, 1.2, 1.35, 'wedge', 4.54, 2.04, 1.21, '#1f2a6a', { twoTone: '#16181d', shape: { nose: 0.45 } }), // Bugatti Chiron
  c('formula', 'Formula One-Off', 'Hyper', 80000, 230, 50, 1.65, 1.6, 'f1', 5.6, 2.0, 0.95, '#e8101a'), // F1 car

  // ---- Fun: silly, slow, big... and brilliant
  c('whitevan', 'White Van Man', 'Fun', 600, 95, 9, 0.75, 0.8, 'van', 5.5, 2.0, 2.4, '#f2f2f2'), // Transit
  c('cabbie', 'Cabbie', 'Fun', 800, 85, 9, 0.9, 0.9, 'cab', 4.6, 1.85, 1.75, '#16181d', { taxi: true }), // London taxi
  c('tuktuk', 'Tuk-Tuk', 'Fun', 900, 55, 6, 1.1, 0.7, 'tuktuk', 2.7, 1.35, 1.8, '#2ad46a'),
  c('hippie', 'Hippie Van', 'Fun', 1100, 70, 6, 0.7, 0.75, 'van', 4.5, 1.75, 2.0, '#f08a2a', { twoTone: '#f2f2f2', rack: true, shape: { nose: 0.95, cab: [0.02, 0.06, 1, 1] } }), // VW camper
  c('tractor', 'Farmhand', 'Fun', 1200, 45, 5, 0.7, 0.8, 'tractor', 3.8, 2.0, 2.7, '#2f9a3a'),
  c('softserve', 'Soft Serve', 'Fun', 1500, 70, 6, 0.7, 0.75, 'van', 5.2, 2.0, 2.6, '#f7f2ea', { cone: true, stripes: '#ff8ac8' }), // ice cream van
  c('kart', 'Go-Kart', 'Fun', 2000, 75, 18, 1.65, 1.5, 'kart', 1.9, 1.3, 0.7, '#ffd21a'),
  c('bigred', 'Big Red', 'Fun', 3500, 70, 5, 0.55, 0.7, 'bus2', 11, 2.55, 4.4, '#d8202a'), // double-decker bus
  c('limo', 'Stretch', 'Fun', 4000, 120, 12, 0.6, 0.8, 'limo', 7.5, 1.9, 1.45, '#16181d'),
  c('police', 'Interceptor', 'Fun', 5000, 150, 22, 1.0, 1.1, 'saloon', 4.95, 1.88, 1.48, '#f2f2f2', { police: true, stripes: '#1f45b8' }),
  c('fire', 'Fire Engine', 'Fun', 6000, 80, 8, 0.6, 0.75, 'fire', 9.5, 2.5, 3.2, '#d8202a'),
  c('monster', 'Crusher', 'Fun', 7000, 100, 18, 0.8, 0.7, 'pickup', 5.0, 2.4, 3.2, '#3a7bff', { big: true, stripes: '#ffd21a' }), // monster truck
  c('rig', 'Big Rig', 'Fun', 9000, 95, 10, 0.55, 0.75, 'rig', 6.5, 2.5, 3.6, '#f2f2f2'), // lorry cab
];

// 0-60 time in seconds using the game's acceleration curve (Infinity if it can't reach 60)
export function zeroToSixty(car) {
  if (car.top < 60) return Infinity;
  let v = 0, t = 0;
  while (v < 60 && t < 60) { v += car.accel * (1 - (v / (car.top + 20)) * 0.5) * 0.01; t += 0.01; }
  return t;
}
export const handlingScore = (car) => Math.round(Math.min(10, (car.steer * car.grip) / 2.64 * 10) * 10) / 10;

// Vehicles that only appear as traffic
export const TRAFFIC_SPECS = [
  c('t_lorry', 'Lorry', 'Traffic', 0, 60, 5, 0.5, 0.7, 'lorry', 14, 2.5, 3.9, '#d8d8d8'),
  c('t_bus', 'City Bus', 'Traffic', 0, 50, 5, 0.5, 0.7, 'citybus', 11.5, 2.55, 3.2, '#c8202a'),
];
export const carById = (id) => CARS.find((x) => x.id === id) || TRAFFIC_SPECS.find((x) => x.id === id) || CARS[0];
export { buildVehicle, disposeVehicle, PAINTS, factoryPaint, swatchCss } from './models.js';

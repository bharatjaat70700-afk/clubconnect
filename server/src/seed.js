import 'dotenv/config';
import mongoose from 'mongoose';
import { Club, Event } from './models.js';

const clubs = [
  { name:'Design Society', slug:'design-society', category:'Creative', icon:'✳', color:'#e9e3ff', description:'A little more thoughtful, a lot more human. Come make things with us.' },
  { name:'The Sound Room', slug:'the-sound-room', category:'Culture', icon:'♫', color:'#ffe4d1', description:'Good songs, good people and a place to be loud or just listen.' },
  { name:'Developers Guild', slug:'developers-guild', category:'Technology', icon:'⌘', color:'#d9f1e8', description:'For the curious, the builders and the “what if we tried this?” people.' },
  { name:'Climb Club', slug:'climb-club', category:'Sports', icon:'↗', color:'#f8ecc3', description:'Find your foothold. New climbers and old hands welcome.' },
  { name:'Earth Collective', slug:'earth-collective', category:'Community', icon:'❋', color:'#e1f0cc', description:'Small choices, shared lunches and a more liveable campus.' },
  { name:'Fine Arts Circle', slug:'fine-arts-circle', category:'Creative', icon:'◈', color:'#f6dce7', description:'Make something by hand. Leave with ink on your fingers.' }
];
const samples = [
  ['Designing for the Real World','Design Society','2026-12-03T16:30:00','Innovation Lab · Block C',60,'Workshop','A hands-on workshop exploring how thoughtful design can make everyday experiences better.'],
  ['Open Mic: After Hours','The Sound Room','2026-12-05T18:00:00','The Amphitheatre',80,'Culture','An evening for new voices, old favourites and everything in between.'],
  ['Build Night #08','Developers Guild','2026-12-06T17:00:00','Computer Science · 204',45,'Technology','Bring a half-finished project and leave with something you can show off.'],
  ['Sunday on the Wall','Climb Club','2026-12-07T09:00:00','North Campus Climbing Wall',24,'Sports','First time climbing? Perfect. All levels welcome.'],
  ['The Green Table','Earth Collective','2026-12-09T12:30:00','Student Commons',50,'Community','A shared lunch and honest conversation on making campus more sustainable.'],
  ['Printmaking for Beginners','Fine Arts Circle','2026-12-11T15:00:00','Arts Studio · Room 12',18,'Workshop','Learn the basics of linocut printmaking and take home your first original print.']
];

try {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/clubconnect');
  for (const club of clubs) await Club.updateOne({slug:club.slug},{$setOnInsert:club},{upsert:true});
  const storedClubs = await Club.find({slug:{$in:clubs.map(c=>c.slug)}});
  for (const [title,clubName,date,venue,seatLimit,category,description] of samples) {
    const club = storedClubs.find(c=>c.name===clubName);
    await Event.updateOne({title,club:club._id},{$setOnInsert:{title,club:club._id,date:new Date(date),venue,seatLimit,category,description}},{upsert:true});
  }
  console.log('Seeded 6 clubs and 6 events (safe to run again).');
} finally {
  await mongoose.disconnect();
}

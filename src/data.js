export const CHURCH = {
  name: 'Cornerstone Grace Chapel',
  whatsapp: '2349042727249',
  address: 'Plot 14, Peace Avenue, Port Harcourt',
  city: 'Port Harcourt, Rivers State',
};

export const SERVICES = [
  { day: 'Sunday', name: 'Worship Service', time: '8:00 AM', note: 'Quiet, prayerful and focused on the Word.' },
  { day: 'Sunday', name: 'Celebration Service', time: '10:30 AM', note: 'Full praise, children\'s church and live stream.' },
  { day: 'Wednesday', name: 'Bible Study', time: '5:30 PM', note: 'Go deep into Scripture, one book at a time.' },
  { day: 'Friday', name: 'Morning Prayer', time: '6:00 AM', note: 'Start the day on your knees with the church.' },
];

export const SERMONS = [
  { id: 1, img: '/church/sermons/sermon-1.jpg', title: 'Anchored in Every Storm', speaker: 'Pastor Daniel Eze', date: '2026-12-21', series: 'Anchored', scripture: 'Hebrews 6:19', length: '42 min' },
  { id: 2, img: '/church/sermons/sermon-2.jpg', title: 'The Hope That Holds', speaker: 'Pastor Daniel Eze', date: '2026-12-14', series: 'Anchored', scripture: 'Romans 15:13', length: '38 min' },
  { id: 3, img: '/church/sermons/sermon-3.jpg', title: 'Peace That Makes No Sense', speaker: 'Pastor Grace Ibe', date: '2026-12-07', series: 'Anchored', scripture: 'Philippians 4:7', length: '35 min' },
  { id: 4, img: '/church/sermons/sermon-4.jpg', title: 'Do Not Fear', speaker: 'Pastor Daniel Eze', date: '2026-11-30', series: 'Faith Over Fear', scripture: 'Isaiah 41:10', length: '40 min' },
  { id: 5, img: '/church/sermons/sermon-5.jpg', title: 'Walking on Water', speaker: 'Pastor Samuel Ade', date: '2026-11-23', series: 'Faith Over Fear', scripture: 'Matthew 14:29', length: '44 min' },
  { id: 6, img: '/church/sermons/sermon-6.jpg', title: 'When God Says Wait', speaker: 'Pastor Grace Ibe', date: '2026-11-16', series: 'Faith Over Fear', scripture: 'Psalm 27:14', length: '37 min' },
  { id: 7, img: '/church/sermons/sermon-7.jpg', title: 'Teach Us to Pray', speaker: 'Pastor Daniel Eze', date: '2026-11-09', series: 'The Praying Church', scripture: 'Luke 11:1', length: '46 min' },
  { id: 8, img: '/church/sermons/sermon-8.jpg', title: 'Prayer That Moves Mountains', speaker: 'Pastor Samuel Ade', date: '2026-11-02', series: 'The Praying Church', scripture: 'Mark 11:23', length: '41 min' },
];

export const MINISTRIES = [
  { icon: 'smile', name: 'Children', when: 'Sundays, 10:30 AM', text: 'A safe, joyful place where children learn that Jesus loves them.' },
  { icon: 'flame', name: 'Youth', when: 'Saturdays, 4:00 PM', text: 'Teens and young adults growing in faith, friendship and purpose.' },
  { icon: 'users', name: 'Women', when: 'First Saturday, 10:00 AM', text: 'Prayer, mentorship and support for women of every season of life.' },
  { icon: 'book', name: 'Men', when: 'Second Saturday, 7:00 AM', text: 'Men building strong homes and walking in integrity together.' },
  { icon: 'music', name: 'Choir and Worship', when: 'Thursdays, 5:00 PM', text: 'Singers and musicians leading the church into God\'s presence.' },
  { icon: 'globe', name: 'Outreach', when: 'Monthly', text: 'Serving our community with food, medical help and the gospel.' },
];

export const GIVE_TYPES = ['Tithe', 'Offering', 'Seed', 'Building Project'];
export const AMOUNTS = [5000, 10000, 20000, 50000, 100000];

export const FAQ = [
  { q: 'What should I wear?', a: 'Come as you are. You will see suits, native wear and jeans. Wear what makes you comfortable.' },
  { q: 'What about my children?', a: 'Children are welcome. Our children\'s church runs during the 10:30 AM service with trained and checked volunteers.' },
  { q: 'How long is a service?', a: 'About 90 minutes. We start on time, so try to arrive 10 minutes early.' },
  { q: 'Is there parking?', a: 'Yes. Our team will guide you to a space and help you find your way in.' },
];

export function buildEvents() {
  const at = (days, h, m = 0, hours = 2) => {
    const s = new Date();
    s.setDate(s.getDate() + days);
    s.setHours(h, m, 0, 0);
    return { start: s, end: new Date(s.getTime() + hours * 3600 * 1000) };
  };
  const nye = new Date();
  nye.setMonth(11, 31);
  nye.setHours(21, 0, 0, 0);
  if (nye < new Date()) nye.setFullYear(nye.getFullYear() + 1);
  const list = [
    { id: 'worship-night', title: 'Night of Worship', tag: 'Worship', place: 'Main Auditorium', desc: 'An evening of worship, thanksgiving and prayer for the year.', ...at(2, 18, 30, 3) },
    { id: 'youth-camp', title: 'Youth Conference', tag: 'Youth', place: 'Main Auditorium', desc: 'Two days of teaching, music and fellowship for teens and young adults.', ...at(11, 16, 0, 4) },
    { id: 'marriage', title: 'Marriage and Family Seminar', tag: 'Family', place: 'Fellowship Hall', desc: 'Practical teaching for couples and those preparing for marriage.', ...at(18, 10, 0, 3) },
    { id: 'outreach', title: 'Community Outreach Day', tag: 'Outreach', place: 'Meet at the church gate', desc: 'Free food, medical checks and prayer for our neighbours.', ...at(25, 9, 0, 5) },
    { id: 'watchnight', title: 'Watchnight Service', tag: 'Service', place: 'Main Auditorium', desc: 'Cross into the new year in the presence of God.', start: nye, end: new Date(nye.getTime() + 3.5 * 3600 * 1000) },
  ];
  return list.sort((a, b) => a.start - b.start);
}
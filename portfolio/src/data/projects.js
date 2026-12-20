const gh = 'https://github.com/ArhamNotSheikh';

export const projects = [
  {
    id: 'yoursounds',
    name: 'YourSounds',
    featured: true,
    summary:
      'An interactive web app that turns your voice into playable music. Hum or speak into the mic, and pitch detection maps it to notes played by real instrument samples.',
    stack: ['React', 'Vite', 'ml5.js (CREPE)', 'Tone.js', 'Soundfont', 'Supabase Auth'],
    repo: `${gh}/YourSounds`,
    demo: '',
  },
  {
    id: 'cartflow',
    name: 'CartFlow',
    featured: true,
    summary:
      'A MERN e-commerce app whose shopping cart lives in MongoDB rather than localStorage, so it survives refreshes. Express API with Mongoose models behind a React storefront.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Mongoose'],
    repo: `${gh}/E-commerce-react-`,
    demo: 'https://arhams-e-commerce-react.vercel.app',
  },
  {
    id: 'weather',
    name: 'Weather Dashboard',
    summary:
      'Search any city for live conditions and an interactive temperature forecast chart, with humidity, wind and sunrise/sunset in a dark, responsive layout.',
    stack: ['React', 'Vite', 'Recharts', 'OpenWeatherMap API'],
    repo: `${gh}/Climate-app`,
    demo: 'https://climate-app-lake.vercel.app/',
  },
  {
    id: 'mumbai-crime',
    name: 'Mumbai Crime Analytics',
    summary:
      'Crime statistics from NCRB and Mumbai Police PDFs, extracted, cleaned and modelled into an interactive Power BI dashboard showing seasonal and category trends.',
    stack: ['Power BI', 'Tabula', 'Excel / CSV'],
    repo: `${gh}/Mumbai-Crime-Analytics`,
    demo: '',
  },
];

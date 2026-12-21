const locations = Array.isArray(window.DEMO_BD_LOCATIONS) ? window.DEMO_BD_LOCATIONS : [];
const locations = Array.isArray(window.BD_LOCATIONS) && window.BD_LOCATIONS.length
  ? window.BD_LOCATIONS
  : (Array.isArray(window.DEMO_BD_LOCATIONS) ? window.DEMO_BD_LOCATIONS : []);

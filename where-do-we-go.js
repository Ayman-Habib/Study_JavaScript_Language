import { places } from './where-do-we-go.data.js';

function parseLatitude(coord) {
  const match = coord.match(/(\d+)°(\d+)'([\d.]+)"([NS])/);
  if (!match) return 0;
  const [, deg, min, sec, dir] = match;
  let lat = parseInt(deg) + parseInt(min) / 60 + parseFloat(sec) / 3600;
  if (dir === 'S') lat = -lat;
  return lat;
}

function parseLongitude(coord) {
  const match = coord.match(/(\d+)°(\d+)'([\d.]+)"([EW])/);
  if (!match) return 0;
  const [, deg, min, sec, dir] = match;
  let lng = parseInt(deg) + parseInt(min) / 60 + parseFloat(sec) / 3600;
  if (dir === 'W') lng = -lng;
  return lng;
}

function imagePath(name) {
  const nameMap = {
    'Skafta River, Iceland': 'skafta-river',
    'Lisse, The Netherlands': 'lisse',
    'Black Rock Desert, Nevada, USA': 'black-rock-desert',
    'Newark, New Jersey, USA': 'newark',
    'Qinhuangdao, China': 'qinhuangdao',
    'Georgetown, California, USA': 'georgetown',
    'Moab, Utah, USA': 'moab',
    'Cordoba, Spain': 'cordoba',
    'Almeria, Spain': 'almeria',
    'Mount Fuji, Japan': 'mount-fuji',
    'Atlanta, Georgia, USA': 'atlanta',
    'Tucson, Arizona, USA': 'tucson',
    'Marrakesh, Morocco': 'marrakesh',
    'Killeen, Texas, USA': 'killeen',
    'Shadegan Lagoon, Iran': 'shadegan-lagoon',
    'Nishinoshima Island, Japan': 'nishinoshima-island',
    'Yuanyang County, China': 'yuanyang-county',
    'Arlit, Niger': 'arlit',
    'Rio de Janeiro, Brasil': 'rio-de-janeiro',
    'Namib Desert, Namibia': 'namib-desert',
    'Los Caracoles Pass, Chile': 'los-caracoles-pass'
  };
  
  const fileName = nameMap[name] || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `./where-do-we-go_images/${fileName}.jpg`;
}

function buildMapsUrl(coord) {
  const encodedQuery = encodeURIComponent(coord);
  return `https://www.google.com/maps?q=${encodedQuery}#${coord}`;
}

function explore() {
  const sortedPlaces = places.slice().sort((a, b) => 
    parseLatitude(b.coordinates) - parseLatitude(a.coordinates)
  );

  document.body.innerHTML = '';

  sortedPlaces.forEach(place => {
    const section = document.createElement('section');
    section.style.height = '100vh';
    section.style.width = '100%';
    section.style.background = `url(${imagePath(place.name)}) center/cover fixed`;
    section.style.backgroundSize = 'cover';
    section.style.backgroundPosition = 'center';
    section.style.backgroundAttachment = 'fixed';
    document.body.appendChild(section);
  });

  const locationIndicator = document.createElement('a');
  locationIndicator.className = 'location';
  locationIndicator.target = '_blank';
  locationIndicator.style.position = 'fixed';
  locationIndicator.style.top = '50%';
  locationIndicator.style.left = '50%';
  locationIndicator.style.transform = 'translate(-50%, -50%)';
  locationIndicator.style.zIndex = '1000';
  locationIndicator.style.textAlign = 'center';
  locationIndicator.style.whiteSpace = 'pre-line';
  locationIndicator.style.textDecoration = 'none';
  locationIndicator.style.fontWeight = 'bold';
  locationIndicator.style.fontSize = '20px';
  document.body.appendChild(locationIndicator);

  const compass = document.createElement('div');
  compass.className = 'direction';
  compass.style.position = 'fixed';
  compass.style.top = '20px';
  compass.style.right = '20px';
  compass.style.fontSize = '50px';
  compass.style.fontWeight = 'bold';
  compass.style.zIndex = '1001';
  compass.style.color = 'white';
  compass.style.textShadow = '2px 2px 4px rgba(0,0,0,0.8)';
  document.body.appendChild(compass);

  let currentPlaceIndex = 0;
  let lastScrollY = window.scrollY;
  
  function updateLocationIndicator() {
    const currentPlace = sortedPlaces[currentPlaceIndex];
    locationIndicator.textContent = `${currentPlace.name}\n${currentPlace.coordinates}`;
    locationIndicator.style.color = currentPlace.color;
    locationIndicator.href = buildMapsUrl(currentPlace.coordinates);
  }

  updateLocationIndicator();

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const sections = document.querySelectorAll('section');
    
    if (scrollY > lastScrollY) {
      compass.textContent = 'S'; 
    } else if (scrollY < lastScrollY) {
      compass.textContent = 'N'; 
    }
    lastScrollY = scrollY;

    const middleOfScreen = window.innerHeight / 2;
    
    sections.forEach((section, index) => {
      const rect = section.getBoundingClientRect();
      
      if (rect.top <= middleOfScreen && rect.bottom >= middleOfScreen) {
        if (currentPlaceIndex !== index) {
          currentPlaceIndex = index;
          updateLocationIndicator();
        }
      }
    });
  });
}

export { explore };
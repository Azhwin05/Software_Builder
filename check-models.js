const fs = require('fs');
const key = 'AIzaSyALkpq4bmRbyIC5DMAoHOZCWNY4oLYqoqU';

fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`)
  .then(res => res.json())
  .then(data => {
      if (data.models) {
        const names = data.models.map(m => m.name).join('\n');
        fs.writeFileSync('models.txt', names);
        console.log('Written to models.txt');
      } else {
        console.log('No models found');
      }
  })
  .catch(err => console.error(err));

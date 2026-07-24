const fs = require('fs');
const path = require('path');

// Updated path to point directly to your globals.css inside the styles folder
const cssFilePath = path.join(__dirname, 'src', 'styles', 'globals.css');

const lightPurpleThemeCSS = `

/* Custom Light Purple Theme Configuration */
[data-theme="light"], .light-theme {
  --bg-main: #EFE9F7;        /* Soft light purple background */
  --bg-card: #F7F4FC;        /* Lighter card/container shade */
  --text-primary: #2D2640;   /* Deep purple-gray for high contrast text */
  --text-secondary: #6B5E83; /* Muted purple for subtext */
  --accent-purple: #9A7BCE;  /* Vibrant accent purple */
  --border-color: #D8CCE8;   /* Soft border color */
}
`;

try {
  if (fs.existsSync(cssFilePath)) {
    const existingContent = fs.readFileSync(cssFilePath, 'utf8');
    // Prevent duplicate injection if setup has already run
    if (!existingContent.includes('--bg-main: #EFE9F7')) {
      fs.appendFileSync(cssFilePath, lightPurpleThemeCSS, 'utf8');
      console.log('Successfully injected custom light purple theme into globals.css');
    } else {
      console.log('Light purple theme is already present in globals.css');
    }
  } else {
    console.warn('CSS file path not found, skipping theme injection.');
  }
} catch (error) {
  console.error('Error updating styles via setup.cjs:', error);
}
const fs = require('fs');
const path = require('path');

function checkSyntax(dir) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !fullPath.includes('node_modules')) {
      checkSyntax(fullPath);
    } else if (file.endsWith('.js') && !fullPath.includes('node_modules')) {
      try {
        new Function(fs.readFileSync(fullPath, 'utf8'));
      } catch (e) {
        console.log(`ERROR in ${fullPath}:`);
        console.log(e.message);
        console.log('');
      }
    }
  }
}

checkSyntax('./src');
checkSyntax('./scripts');

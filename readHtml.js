const fs = require('fs'); //file system

function readHtmlFile() {
  fs.readFile('./page.html', 'utf8', (err, data) => {
    if (err) {
      console.log('Error reading file'); // the file is not found, or there is an error reading it
      return;
    }

    console.log('HTML content:');
    console.log(data);
  });
}

module.exports = readHtmlFile;
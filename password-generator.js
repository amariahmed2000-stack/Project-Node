const generator = require('generate-password');

function createPassword() {
  const password = generator.generate({
    length: 10,
    numbers: true,
    symbols: true,
    uppercase: true, //AZERTYUIOPQSDFGHJKLMWXCVBN
    lowercase: true //azertyuiopqsdfghjklmwxcvbn
  });

  console.log('Generated password:', password);
}

module.exports = createPassword;
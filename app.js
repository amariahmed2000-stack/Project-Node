const eventEmitter = require('./events');
const readHtmlFile = require('./readHtml');
const createPassword = require('./password-generator');
const sendEmail = require('./email-sender');

// start event
eventEmitter.emit('start');

// step 1
readHtmlFile(); //appele de la fonction pour lire le fichier HTML
eventEmitter.emit('step_completed', 'HTML file read'); //signal que l'étape de lecture du fichier HTML est terminée

// step 2
createPassword(); //appel de la fonction pour générer un mot de passe
eventEmitter.emit('step_completed', 'Password generated'); //signal que l'étape de génération du mot de passe est terminée

// step 3
sendEmail(); //appel de la fonction pour envoyer un email
eventEmitter.emit('step_completed', 'Email sent'); //signal que l'étape d'envoi de l'email est terminée

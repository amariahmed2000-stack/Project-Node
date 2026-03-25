const nodemailer = require('nodemailer');
//app node -> package nodemailer -> transporter -> mailOptions -> sendMail

async function sendEmail() { //on utilise async pour pouvoir utiliser await à l'intérieur de la fonction, ce qui nous permet d'attendre que l'email soit envoyé avant de continuer
  const transporter = nodemailer.createTransport({
    service: 'gmail', //ex: gmail, yahoo, outlook
    auth: {
      user: 'amariahmed2000@gmail.com',
      pass: 'vsyd desh hobb mgih' //app password generated from google account settings, not the actual email password
    }
  });

  const mailOptions = {
    from: 'amariahmed2000@gmail.com', // the sender's email address
    to: 'amariahmed2000@gmail.com', // the recipient's email address (can be the same as sender for testing)
    subject: 'Node Workshop Test', // the subject of the email
    text: 'This email was sent from Node.js workshop' // the content of the email
  };

  try {
    await transporter.sendMail(mailOptions); //cette action prend de temps, donc on utilise await pour attendre que l'email soit envoyé avant de continuer  
    console.log('Email sent successfully');
  } catch (error) {
    console.log('Error sending email:', error); 
  }
}

module.exports = sendEmail;
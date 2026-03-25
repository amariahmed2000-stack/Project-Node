const EventEmitter = require('events');

const eventEmitter = new EventEmitter();

eventEmitter.on('start', () => {
  console.log('Workshop started');
});

eventEmitter.on('step_completed', (step) => {
  console.log('Step finished:', step);
});

module.exports = eventEmitter;
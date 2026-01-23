import EventEmitter from 'events';

class RealtimeEmitter extends EventEmitter {}
export const realtimeEmitter = new RealtimeEmitter();

export const emitRealtime = (event, payload) => {
  realtimeEmitter.emit('broadcast', { event, payload });
};

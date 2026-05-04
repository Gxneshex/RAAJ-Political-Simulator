import { Howl } from 'howler';

const sounds = {
  cheer: new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3'] }), // Crowd cheer
  siren: new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2839/2839-preview.mp3'] }), // Police siren
  cash: new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2017/2017-preview.mp3'] }),  // Cash register
  gavel: new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2015/2015-preview.mp3'] }), // Gavel
  boom: new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2005/2005-preview.mp3'] }),  // Explosion
  heartbeat: new Howl({ 
    src: ['https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3'],
    loop: true,
    volume: 0.5
  })
};

export const playSound = (id) => {
  if (sounds[id]) {
    sounds[id].play();
  }
};

export const stopSound = (id) => {
  if (sounds[id]) {
    sounds[id].stop();
  }
};

export const setHeartbeat = (active) => {
  if (active) {
    if (!sounds.heartbeat.playing()) sounds.heartbeat.play();
  } else {
    sounds.heartbeat.stop();
  }
};

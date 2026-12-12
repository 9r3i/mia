let jam={
  push:function(text=''){
    return 'this is not what you think it is --> '+text;
  },
};
(async function(){
  document.body.innerHTML=html();
  
})();
function html(){
  return (`
    <div>${condition()?jam.push`testing aja ini mah`:notok()}</div>
  `);
}
function condition(){
  return true;
}
function notok(){
  return 'this is not what i want';
}
function ok(text=''){
  return 'this is ok --> '+text;
}
console.log(jam.push`testing aja ini mah`);


/* element creator -- standalone */
function div(name='div',attr={},children=[]){
  name=typeof name==='string'?name.toLowerCase():'div';
  attr=typeof attr==='object'&&attr!==null?attr:{};
  children=Array.isArray(children)?children:[];
  let main=document.createElement(name),
  notext=['option','a'];
  /* set attributes */
  for(let k in attr){
    main.setAttribute(k,attr[k]);
  }
  /* add children */
  for(let child of children){
    main.append(child);
  }
  /* add object property and method */
  main.attr=attr;
  main.html=function(html=''){
    this.innerHTML=html;
    return this;
  };
  main.text=notext.indexOf(name)>=0?''
    :function(text=''){
    this.innerText=text;
    return this;
  };
  main.content=function(content=''){
    this.textContent=content;
    return this;
  };
  main.appendTo=function(el){
    if(typeof el==='object'&&el!==null
    &&typeof el.append==='function'){
      el.append(this);
    }return this;
  };
  main.clickOn=function(cb){
    if(typeof cb==='function'){
      this.onclick=cb;
    }return this;
  };
  main.on=function(ev,cb){
    cb=typeof cb==='function'?cb:function(){};
    this.addEventListener(ev,cb,false);
    return this;
  };
  /* return the element object */
  return main;
}


class BirdSynth {
  constructor() {
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
  }

  chirp(baseFreq = 2500, duration = 0.18) {
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;

    // 1. Main voice oscillator (high-pitched sine wave)
    const carrier = this.ctx.createOscillator();
    carrier.type = 'sine';

    // 2. Modulator oscillator (creates the rapid bird "warble" / trill)
    const modulator = this.ctx.createOscillator();
    const modGain = this.ctx.createGain();
    modulator.type = 'sine';
    modulator.frequency.setValueAtTime(35, now); // Speed of the trill (Hz)
    modGain.gain.setValueAtTime(300, now);     // Depth of the pitch wobble

    // Connect modulator to carrier's frequency
    modulator.connect(modGain);
    modGain.connect(carrier.frequency);

    // 3. Pitch contour (chirps up, then drops sharply at the end)
    carrier.frequency.setValueAtTime(baseFreq, now);
    carrier.frequency.exponentialRampToValueAtTime(baseFreq * 1.4, now + duration * 0.4);
    carrier.frequency.exponentialRampToValueAtTime(baseFreq * 0.8, now + duration);

    // 4. Volume envelope (quick fade-in and fade-out)
    const masterGain = this.ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.linearRampToValueAtTime(0.25, now + 0.02);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    // Route audio to speakers
    carrier.connect(masterGain);
    masterGain.connect(this.ctx.destination);

    // Play and clean up
    carrier.start(now);
    modulator.start(now);
    carrier.stop(now + duration);
    modulator.stop(now + duration);
  }

  // Triggers a randomized multi-note bird song
  sing() {
    const notes = 2 + Math.floor(Math.random() * 3); // 2 to 4 chirps
    let delay = 0;

    for (let i = 0; i < notes; i++) {
      const randomPitch = 2200 + Math.random() * 1200;
      const randomLength = 0.1 + Math.random() * 0.12;

      setTimeout(() => this.chirp(randomPitch, randomLength), delay * 1000);
      delay += randomLength + 0.06 + Math.random() * 0.08;
    }
  }
}

// Usage: Trigger on user click
const bird = new BirdSynth();
//document.addEventListener('click', () => bird.sing());

class RealisticBirdSynth {
  constructor() {
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.noiseBuffer = this._createNoiseBuffer();
    this.reverb = this._createOutdoorReverb();
  }

  // Pre-generate white noise for realistic breath/air turbulence
  _createNoiseBuffer() {
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  // Generate an impulse response to simulate outdoor trees/open air echo
  _createOutdoorReverb() {
    const convolver = this.ctx.createConvolver();
    const length = this.ctx.sampleRate * 1.2; // 1.2s natural decay
    const impulse = this.ctx.createBuffer(2, length, this.ctx.sampleRate);

    for (let channel = 0; channel < 2; channel++) {
      const data = impulse.getChannelData(channel);
      for (let i = 0; i < length; i++) {
        // Exponential decay with subtle early reflections
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3.5);
      }
    }
    convolver.buffer = impulse;

    const wetGain = this.ctx.createGain();
    wetGain.gain.value = 0.25; // Subtle outdoor ambiance
    convolver.connect(wetGain);
    wetGain.connect(this.ctx.destination);

    return convolver;
  }

  // Play a single sculpted syllable
  playSyllable({
    startTime,
    duration = 0.14,
    startFreq = 3200,
    peakFreq = 4600,
    endFreq = 2800,
    trillRate = 0,
    trillDepth = 0,
    volume = 0.2
  }) {
    const now = startTime;

    // 1. Primary Syrinx Voice (Fundamental frequency)
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sine';

    // 2. Overtone Voice (Adds natural vocal richness so it doesn't sound like a pure beep)
    const osc2 = this.ctx.createOscillator();
    const osc2Gain = this.ctx.createGain();
    osc2.type = 'triangle';
    osc2Gain.gain.value = 0.12; // Subtle 2nd harmonic

    // Pitch contour for both voices
    [osc1, osc2].forEach((osc, index) => {
      const multiplier = index === 1 ? 2 : 1; // 2nd harmonic is 1 octave higher
      osc.frequency.setValueAtTime(startFreq * multiplier, now);
      osc.frequency.exponentialRampToValueAtTime(peakFreq * multiplier, now + duration * 0.35);
      osc.frequency.exponentialRampToValueAtTime(endFreq * multiplier, now + duration);
    });

    // 3. Rapid Trill / Warble Modulator
    if (trillRate > 0) {
      const trillOsc = this.ctx.createOscillator();
      const trillGain = this.ctx.createGain();
      trillOsc.frequency.value = trillRate;
      trillGain.gain.value = trillDepth;

      trillOsc.connect(trillGain);
      trillGain.connect(osc1.frequency);
      trillGain.connect(osc2.frequency);

      trillOsc.start(now);
      trillOsc.stop(now + duration);
    }

    // 4. Breathy Air Puff (Filtered noise synced to the bird's pitch)
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.Q.value = 6; // Narrow focus around the whistle frequency
    noiseFilter.frequency.setValueAtTime(startFreq, now);
    noiseFilter.frequency.exponentialRampToValueAtTime(peakFreq, now + duration * 0.35);
    noiseFilter.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.value = 0.18; // Subtle breathiness

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);

    // Master Envelope (Sharp attack, organic decay)
    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    env.gain.setValueAtTime(volume * 0.85, now + duration * 0.7);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    // Routing
    osc1.connect(env);
    osc2.connect(osc2Gain);
    osc2Gain.connect(env);
    noiseGain.connect(env);

    // Send to both dry speakers and outdoor reverb
    env.connect(this.ctx.destination);
    env.connect(this.reverb);

    // Start & Stop
    osc1.start(now);
    osc2.start(now);
    noise.start(now, Math.random() * 1.5); // Random offset in noise buffer

    osc1.stop(now + duration);
    osc2.stop(now + duration);
    noise.stop(now + duration);
  }

  // Performs a structured, realistic multi-phrase bird call
  singPhrase() {
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    let t = this.ctx.currentTime + 0.05;

    // Intro: Two crisp calling notes ("Whit! Whit!")
    for (let i = 0; i < 2; i++) {
      const pitchShift = (Math.random() - 0.5) * 300;
      this.playSyllable({
        startTime: t,
        duration: 0.09,
        startFreq: 3100 + pitchShift,
        peakFreq: 4800 + pitchShift,
        endFreq: 4200 + pitchShift,
        volume: 0.22
      });
      t += 0.14;
    }

    // Pause for breath
    t += 0.12;

    // Middle: Rapid descending warble ("chew-chew-chew")
    const warbleCount = 3 + Math.floor(Math.random() * 2);
    for (let i = 0; i < warbleCount; i++) {
      const drop = i * 250; // Each syllable steps slightly lower
      this.playSyllable({
        startTime: t,
        duration: 0.12,
        startFreq: 4400 - drop,
        peakFreq: 4900 - drop,
        endFreq: 3000 - drop,
        trillRate: 45,
        trillDepth: 280,
        volume: 0.25
      });
      t += 0.13;
    }

    // Outro: Long trailing trill
    this.playSyllable({
      startTime: t + 0.05,
      duration: 0.35,
      startFreq: 3400,
      peakFreq: 4100,
      endFreq: 2600,
      trillRate: 32,
      trillDepth: 450,
      volume: 0.2
    });
  }
}

// Usage: Click anywhere on the page to trigger a song
const songbird = new RealisticBirdSynth();
document.addEventListener('click', () => songbird.singPhrase());


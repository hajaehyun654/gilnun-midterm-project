// Original PCM effects matching the prototype's chime and dual sawtooth buzzer.
const fs = require('node:fs');
const path = require('node:path');
const folder = path.resolve(__dirname, '../assets/sfx');
fs.mkdirSync(folder, { recursive: true });
const sampleRate = 44100;
function writeWav(name, duration, waveform) {
  const samples = Math.ceil(sampleRate * duration);
  const buffer = Buffer.alloc(44 + samples * 2);
  buffer.write('RIFF'); buffer.writeUInt32LE(buffer.length - 8, 4); buffer.write('WAVEfmt ', 8);
  buffer.writeUInt32LE(16, 16); buffer.writeUInt16LE(1, 20); buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24); buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32); buffer.writeUInt16LE(16, 34); buffer.write('data', 36); buffer.writeUInt32LE(samples * 2, 40);
  for (let i = 0; i < samples; i++) buffer.writeInt16LE(Math.round(Math.max(-1, Math.min(1, waveform(i / sampleRate))) * 32767), 44 + i * 2);
  fs.writeFileSync(path.join(folder, name), buffer);
}
writeWav('success.wav', 0.58, t => [1046.5, 1568].reduce((sum, freq, i) => {
  const elapsed = t - i * 0.03;
  return elapsed < 0 || elapsed > 0.55 ? sum : sum + 0.18 * Math.exp(-14 * elapsed) * Math.min(1, elapsed / 0.004) * Math.sin(2 * Math.PI * freq * elapsed);
}, 0));
writeWav('buzzer.wav', 0.28, t => [145, 153].reduce((sum, freq) => sum + 0.16 * Math.exp(-18 * t) * Math.min(1, t / 0.004) * (2 * ((t * freq) % 1) - 1), 0));

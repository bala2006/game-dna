import Phaser from 'phaser';
import { BootScene, MenuScene, LevelSelectScene, EndScene } from './scenes/MenuScenes';
import { GameScene } from './scenes/GameScene';
import { W, H } from './scenes/ui';

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: W,
  height: H,
  backgroundColor: '#0b0614',
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  render: { antialias: true, roundPixels: false, powerPreference: 'high-performance' },
  input: { gamepad: true, activePointers: 3 },
  audio: { noAudio: true },
  fps: { target: 60 },
  scene: [BootScene, MenuScene, LevelSelectScene, GameScene, EndScene],
});

if (new URLSearchParams(location.search).has('dev')) {
  (window as unknown as { __gs: unknown }).__gs = { game };
}

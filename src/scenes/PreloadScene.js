export class PreloadScene extends Phaser.Scene {
    constructor(){
        super('PreloadScene');
    }  

    preload(){
        this.load.setPath('public/assets');
        this.load.image('background-home', 'generic-png/env/bg-home.jpg');
        this.load.image('background-game', 'generic-png/env/bg-game.jpg');
        this.load.image('background-score', 'generic-png/env/bg_score.png');
        this.load.image('background-time', 'generic-png/env/bg_time.png');
        this.load.image('main-title', 'generic-png/env/main-title.png');
        this.load.image('game-over', 'generic-png/env/game_over.png');
        this.load.image('sheep', 'generic-png/characters/white_sheep.png');
        this.load.image('arepa_1', 'generic-png/characters/arepa_1.png');
        this.load.image('arepa_2', 'generic-png/characters/arepa_2.png');
        this.load.image('arepa_3', 'generic-png/characters/arepa_3.png');
        this.load.image('arepa_4', 'generic-png/characters/arepa_4.png');
        this.load.image('play-btn', 'buttons/play_button.png');

        // Sounds
        this.load.audio('sound-back', 'music/hackbeat.mp3');
        this.load.audio('sound-hit', 'music/sheep-hit.wav');
    }    
 
    create(){
        this.scene.start('MenuScene');   
    }
}
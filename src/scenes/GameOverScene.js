let width, height, score;

export class GameOverScene extends Phaser.Scene {
    constructor(){
        super('GameOverScene');
    }  

    preload(){}    

    create(){ 
        score = this.sys.settings.data.score;
        height = this.game.config.height;
        this.add.image(0, 0, 'background-game').setScale(0.8).setOrigin(0, 0);
        const screenCenterX = this.cameras.main.worldView.x + this.cameras.main.width / 2;
        this.add.image(screenCenterX, (height/2), 'game-over').setScale(.8);
        this.add.text((screenCenterX), (height/2) + 118, "Ganaste \n" + score, { font: '90px font1', fill: '#0B2455', align: 'center' }).setOrigin(.5);

        setTimeout(() => {
            location.reload();
        }, 5000);
    }
} 
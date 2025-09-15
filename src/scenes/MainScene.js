let mContext, width, height, sheeps = [], amount = 2, destroySound, scoreText, scoreTimer, scoreCounter = 0, time = 30, arepas = ['arepa_1', 'arepa_2', 'arepa_3', 'arepa_4']; 

export class MainScene extends Phaser.Scene {
    constructor(){
        super('MainScene');
    }  

    preload(){}    

    create(){ 
        mContext = this;
        mContext.createSheeps(amount);
        mContext.setTimer();

        // Colliders
        this.physics.add.collider(sheeps, sheeps);
    }

    update(){}

    init() {
        width = this.game.config.width;
        height = this.game.config.height;
        const screenCenterX = this.cameras.main.worldView.x + this.cameras.main.width / 2;
        this.add.image(screenCenterX, (height/2), 'background-game').setScale(0.8).setOrigin(.5);   
        destroySound = this.sound.add('sound-hit');
        let miniSheep = this.add.image(20, 20, 'background-score').setScale(1).setOrigin(0, 0);
        scoreText = this.add.text(miniSheep.x + 160, 58, scoreCounter, { font: '50px font1', fill: '#0B2455' });

        let bgTime = this.add.image(width - 254, 20, 'background-time').setScale(1).setOrigin(0, 0);
        scoreTimer = this.add.text(width - 100, 58, ":"+time, { font: '50px font1', fill: '#0B2455' });
    }

    getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min)) + min;
    }

    createSheeps(amount){
        for(let i = 0; i < amount; i++){
            let sheep = mContext.physics.add.image(this.getRandomInt(0, width), this.getRandomInt(0, height), arepas[this.getRandomInt(0, arepas.length)]).setScale(1);
            sheep.setInteractive();
            sheep.setCollideWorldBounds(true);
            sheep.setBounce(1);
            sheep.setCircle(70);
            sheeps.push(sheep);
        }

        if (amount > 2){
            this.cameras.main.shake(150, 0.02);
        }

        sheeps.forEach(sheep => {
            sheep.on('pointerdown', function(){
                mContext.deleteSheep(sheep);
            });
            
            sheep.setVelocity(this.getRandomInt(-300, 300), this.getRandomInt(-300, 300));
        });

        // World step
        this.physics.world.on('worldstep', () => {
            sheeps.forEach(sheep => {
                sheep.setAngularVelocity(
                    Phaser.Math.RadToDeg(sheep.body.velocity.x / sheep.body.halfWidth)
                );
            });
        });
    }

    deleteSheep(sheep){
        destroySound.play();
        sheeps.splice(sheeps.indexOf(sheep), 1);
        sheep.destroy();
        scoreText.setText(scoreCounter+=1);

        if(sheeps.length == 0){
            mContext.createSheeps(amount += 2);
        }
    }   

    setTimer(){
        let timeInterval = setInterval(() => {
            time--;
            if (time < 10){scoreTimer.setText(":0"+time);}else {scoreTimer.setText(":"+time);}
            if(time == 0){
                clearInterval(timeInterval);
                mContext.gameOver();
            }
        }, 1000);
    }

    gameOver(){
        mContext.scene.start('GameOverScene', {score: scoreCounter});
    }
} 
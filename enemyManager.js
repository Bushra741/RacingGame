import { Enemy } from "./enemy.js";

export class EnemyManager{
    constructor(targetEl, player){
        this.targetEl = targetEl;
        this.player = player;
        this.enemies = [];
        this.spawnTimer = 0.5;
        this.spawnCounter = 0;
        this.bottomBound = window.innerHeight - 50;
    }

    spawnEnemy(){
        let e = new Enemy(this.targetEl);
        this.enemies.push(e);
    }
    update(deltaTime){
        this.spawnCounter += deltaTime;
        if(this.spawnCounter > this.spawnTimer){
            this.spawnEnemy();
            this.spawnCounter = 0;
        }
        for(let x = this.enemies.length - 1; x >= 0; x-- ){
            this.enemies[x].update(deltaTime);
            if(
                Math.abs(this.enemies[x].x - this.player.x) < 50 &&
                Math.abs(this.enemies[x].y - this.player.y) < 50
            ){
                this.player.die();
            }
            if(this.enemies[x].y > this.bottomBound) {
                this.enemies[x].kill();
                this.enemies.splice(x, 1);
            }
        }
    }
    draw(){
        for(let x = this.enemies.length - 1; x >= 0; x-- ){
            this.enemies[x].draw();
        }
    }
}
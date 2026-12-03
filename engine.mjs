export const PLAY_SECONDS = 45;
export const REST_SECONDS = 15;

export class Game {
  constructor(){ this.phase='intro'; this.score=0; this.remaining=PLAY_SECONDS; this.suspended=false; this.pass=0; this.elapsed=0; this.caught=false; this.cooldown=0; this.streak=0; }
  start(){ this.phase='playing'; this.score=0; this.remaining=PLAY_SECONDS; this.suspended=false; this.pass=0; this.elapsed=0; this.caught=false; this.cooldown=0; this.streak=0; }
  get duration(){ return Math.max(2.5, 3.8-this.pass*.09); }
  get waiterX(){ return 1130-(this.elapsed/this.duration)*1400; }
  get inReach(){ return this.waiterX>=560 && this.waiterX<=790; }
  get canCatch(){ return this.phase==='playing' && !this.suspended && this.inReach && !this.caught && this.cooldown===0; }
  update(dt){
    if(this.suspended || !['playing','rest'].includes(this.phase) || !Number.isFinite(dt) || dt<=0) return;
    this.remaining=Math.max(0,this.remaining-dt);
    this.cooldown=Math.max(0,this.cooldown-dt);
    if(this.phase==='playing'){
      this.elapsed+=dt;
      while(this.elapsed>=this.duration){const duration=this.duration; this.elapsed-=duration; if(!this.caught)this.streak=0; this.pass++; this.caught=false;}
      if(this.remaining===0){this.phase='rest';this.remaining=REST_SECONDS;}
    }else if(this.remaining===0){this.phase='finished';}
  }
  grab(){
    if(this.phase!=='playing'||this.suspended||this.cooldown>0)return 'ignored';
    this.cooldown=.38;
    if(this.inReach&&!this.caught){this.caught=true;this.score++;this.streak++;return 'caught';}
    if(this.caught)return 'already';
    this.streak=0;return 'miss';
  }
}

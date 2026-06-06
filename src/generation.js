export class Character {
  constructor(name, type, health, level, attack, defence) {
    this.name = name;
    this.type = type;
    this.health = health;
    this.level = level;
    this.attack = attack;
    this.defence = defence;
  }
}

export class Team {
  constructor() {
    this.members = [];
  }
  
  add(character) {
    this.members.push(character);
  }
  
  *[Symbol.iterator]() {
    for (let i = 0; i < this.members.length; i++) {
      yield this.members[i];
    }
  }
}
import { Team, Character } from '../generation.js';

describe('Team с генератором', () => {
  let team;
  let archer;
  let mage;

  beforeEach(() => {
    team = new Team();
    archer = new Character('Лучник', 'Bowman', 50, 1, 40, 10);
    mage = new Character('Маг', 'Magician', 45, 1, 60, 8);
  });

  test('должен добавлять персонажей в команду', () => {
    team.add(archer);
    expect(team.members.length).toBe(1);
    expect(team.members[0]).toBe(archer);
  });

  test('должен перебирать персонажей через for...of', () => {
    team.add(archer);
    team.add(mage);
    
    const result = [];
    for (const character of team) {
      result.push(character.name);
    }
    
    expect(result).toEqual(['Лучник', 'Маг']);
  });
});
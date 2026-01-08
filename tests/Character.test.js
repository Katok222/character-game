// tests/Character.test.js

import Character, { Bowman, Swordsman, Magician, Daemon, Undead, Zombie } from '../src/Character';

describe('Character class', () => {
  test('Create Bowman', () => {
    const bowman = new Bowman('Robin');
    expect(bowman.name).toBe('Robin');
    expect(bowman.type).toBe('Bowman');
    expect(bowman.health).toBe(100);
    expect(bowman.level).toBe(1);
    expect(bowman.attack).toBe(25);
    expect(bowman.defence).toBe(25);
  });

  test('Level up', () => {
    const swordsman = new Swordsman('Arthur');
    swordsman.levelUp();
    expect(swordsman.level).toBe(2);
    expect(swordsman.attack).toBeCloseTo(40 * 1.2);
    expect(swordsman.defence).toBeCloseTo(10 * 1.2);
    expect(swordsman.health).toBe(100);
  });

  test('Damage calculation', () => {
    const magician = new Magician('Gandalf'); // defence 40
    magician.damage(50);
    // health = 100 - 50 * (1 - 40/100) = 100 - 50 * 0.6 = 70
    expect(magician.health).toBeCloseTo(70);
  });

  test('Cannot level up dead character', () => {
    const zombie = new Zombie('Zed');
    zombie.health = 0;
    expect(() => zombie.levelUp()).toThrow('Cannot level up a dead character');
  });

  test('Invalid name or type throws error', () => {
    expect(() => new Bowman('A')).toThrow('Invalid name');
    expect(() => new Character('Bob', 'InvalidType')).toThrow(/Invalid type/);
  });
});

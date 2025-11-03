class Hero {
    constructor(name, health, power) {
        this.name = name;
        this.health = health;
        this.power = power;
    }

    displayStats() {
        // Single-line, predictable formatting
        console.log(`Name: ${this.name}\nHealth: ${this.health}\nPower: ${this.power}`);
    }

    static generateID() {
        return Math.floor(Math.random() * 10000);
    }
}

const hero1 = new Hero("Archer", 100, 15);
hero1.displayStats();

const heroID = Hero.generateID();
console.log(`Generated Hero ID: ${heroID}`);

class Warrior extends Hero {
    constructor(name, health, power, weapon) {
        super(name, health, power);
        this.weapon = weapon;
    }

    displayStats() {
        super.displayStats();
        console.log(`Weapon: ${this.weapon}`);
    }

    attack() {
        console.log(`${this.name} attacks with ${this.weapon}!`);
    }
}

const warrior1 = new Warrior("Bjorn", 150, 25, "Axe");
warrior1.displayStats();
warrior1.attack();

const warriorID = Warrior.generateID();
console.log(`Generated Warrior ID: ${warriorID}`);

class Mage extends Hero {
    constructor(name, health, power, element) {
        super(name, health, power);
        this.element = element;
    }

    displayStats() {
        super.displayStats();
        console.log(`Element: ${this.element}`);
    }

    castSpell() {
        console.log(`${this.name} casts a ${this.element} spell!`);
    }
}

class Academy {
    constructor() {
        this.heroes = [];
    }

    addHero(hero) {
        this.heroes.push(hero);
    }

    showAllHeroes() {
        this.heroes.forEach(hero => hero.displayStats());
    }
}

const hero = new Warrior("Thorin", 200, 30, "Hammer");
const hero2 = new Mage("Gandalf", 120, 50, "Fire");

const academy = new Academy();
academy.addHero(hero);
academy.addHero(hero2);

academy.showAllHeroes();

const id = Hero.generateID();
console.log(`Generated Hero ID: ${id}`);
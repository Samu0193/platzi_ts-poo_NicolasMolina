export abstract class Animal {

  constructor(protected name: string) {}

  move() {
    console.log('Moving along!');
  }

  greeting() {
    return `Hello, I'm ${this.name}`;
  }

  protected doSemething() {
    console.log('do');
  }

}

export class Dog extends Animal {

  constructor(
    name: string,
    public owner: string
  ) {
    super(name);
  }

  woof(times: number) {
    for (let index = 0; index < times; index++) {
      console.log(`woof! ${this.name}`);
    }

    this.doSemething();
  }

  move() {
    console.log('moving as a dog');
    super.move();
  }

}

// const fifi = new Animal('fifi');
// fifi.move();
// console.log(fifi.greeting());

const cheis = new Dog('cheis', 'nico');
// cheis.name = 'otro nombre';
cheis.woof(1);
// cheis.doSemething();
cheis.move();
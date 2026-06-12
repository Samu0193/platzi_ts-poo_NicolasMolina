import { Dog } from './09-protected'

// function getValue(value: unknown) {
//   return value;
// }

// function getValue(value: string | number) {
//   return value;
// }

function getValue<myType>(value: myType) {
  return value;
}

getValue<number>(12).toFixed();
getValue<string>('12').toLocaleLowerCase();
getValue<number []>([11, 1, 2]).forEach;

const fifi = new Dog('fifi', 'nico');
getValue<Dog>(fifi).greeting;
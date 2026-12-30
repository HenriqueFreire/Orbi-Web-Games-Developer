// Prática 1: map com e sem thisArg

const maca = { value: 2 };
const laranja = { value: 3 };

function mapComThis(arr, thisArg) {
  return arr.map(function (item) {
    return item * this.value;
  }, thisArg);
}

function mapSemThis(arr) {
  return arr.map((item) => item * 2);
}

const nums = [1, 2];
console.log('this -> maçã:', mapComThis(nums, maca));
console.log('this -> laranja:', mapComThis(nums, laranja));

const nums2 = [2, 4, 6, 8, 10];
console.log('mapSemThis:', mapSemThis(nums2));
console.log('original intacto:', nums2);

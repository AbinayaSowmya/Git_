// let arr=[1,2,3,4,5];
// console.log(arr[0]);
// console.log(arr[4]);


// let fruits=[];
// fruits.push("Apple","Orange","Banana");
// console.log(fruits);

// let num=[1,2,3,4,5];
// num.pop();
// console.log(num);

// function getLength(arr){
//     return arr.length;
// }
// let array=[1,6,7,8,9,2];
// console.log(getLength(array));

// let arr1=[1,2,3];
// let arr2=[4,5,6];
// console.log(arr1.concat(arr2));

function contains(arr,index){
    return arr.includes(index);
}

let arr=[10,20,30,40,50];
console.log(contains(arr,20));
console.log(contains(arr,60));

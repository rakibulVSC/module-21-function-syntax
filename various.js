/**
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 *for a given a string tell me wheter it has even number of character or not
 */
function evenSizedString(str){
    const size=str.length;
    if(size%2 ===0){
        console.log('even size')
    }
    else{
        console.log('odd size')
    }
    console.log(str,size);

}
// evenSizedString('Dhaka');
// evenSizedString('faka')


function doubleOrTriple(number,doDoubled){
if(doDoubled === true){
    const result=number*2;
    return result;
}
else{
    const result=number*3;
    return result;
}

}
// console.log(doubleOrTriple(5,true))
// console.log(doubleOrTriple(5,false))


// function sumOfNumbers(numbers){
//     let sum=0;
//    for(const number of numbers) {
//     console.log(number)
//     sum=sum+number;
    
//    }
//    return sum;

// }
// const nums=[54,62,12,6]
// const sum=sumOfNumbers(nums);
// console.log('sum of number is:',sum)

// function sumOfNums(numbs){
//     let sum=0;
//     for (const num of numbs){
//         sum=sum+num;
//        console.log(num) 
//     }
//     return sum;
//     console.log(numbs)
// }
// const nom=[12,58,96,74,32]
// const sum=sumOfNums(nom);
// console.log(sum)

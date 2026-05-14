let word=prompt("Enter a word")
let vowels=("aeiou")
let count=0

for (let i=0;i<word.length;i++){
    
    if(vowels.includes(word[i])){
        count++
    }
}
console.log(count)
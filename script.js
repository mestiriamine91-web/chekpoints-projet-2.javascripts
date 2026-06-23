function rv(st){
    return st.split("").reverse().join("")
}

rv('heelo')


function findMaxMin(tab) {
let min =tab[0]
let max =tab[0]
for(i=0;i<tab.length;i++){
    if(tab[i]<min){
        min=tab[i]
    }
    if(tab[i]>max){
        max=tab[i]
    }

        
}
return [min,max]
} 


function contcecractere(st){
    return st.length
}

contcecractere('amine')
contcecractere('string')

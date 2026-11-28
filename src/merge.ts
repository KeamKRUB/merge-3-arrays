function merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[] {
    let i = 0; let j = collection_2.length-1; let k = 0
    const result: number[] = []
    while(i < collection_1.length || j >= 0 || k < collection_3.length) {
        let num1 = collection_1[i] ?? Infinity
        let num2 = collection_2[j] ?? Infinity
        let num3 = collection_3[k] ?? Infinity
        let min = Math.min(num1,num2,num3)
        
        if(min == num1) {
            i++
        } else if(min == num2) {
            j--
        } else {
            k++
        }

        result.push(min)
    }
    return result
}

console.log(merge([0,1],[4,2],[1,3]))
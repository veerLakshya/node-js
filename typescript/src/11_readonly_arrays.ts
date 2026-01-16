// way 1
const ys: readonly number[] = [1,2, 3]

// way 2
const yss: ReadonlyArray<number> = [12,3]

function sum(nums: readonly number[]): number {
    let sum = 0;
    for (const n of nums) sum += n;

    return sum
}

console.log(sum(yss));
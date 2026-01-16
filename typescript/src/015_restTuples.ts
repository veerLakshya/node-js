

function sumAllNumbers(...xs: number[]) : number {
    return xs.reduce((s,n)=> s + n , 0);
}
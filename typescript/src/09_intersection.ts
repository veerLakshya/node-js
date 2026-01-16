type req1 = {id: string};
type req2 = {createdOn: Date};

type Entity = req1 & req2 // this must have both id and createdOn

const e: Entity = {id : "e1", createdOn : new Date()}
console.log(e.createdOn);


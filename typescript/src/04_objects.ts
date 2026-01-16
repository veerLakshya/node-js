// email?: string -> email may not be present but if present it will be of type string
//                -> this is not same as email: string | undefined

type User = {
    id: string; // these are required
    name: string;
    email?: string; // optional
    readonly createdAt: Date; // cannot be reassigned
}

const user1 : User = {id: "1", name :"lakshya", createdAt : new Date()}

// index signature -> : “This object can have any number of string keys, and every value must be a number.”
type Count = {[k: string] : number}

// record type -> : Record<K, V> is a mapped type. “This object must have exactly these keys, and each value must be a number.”
type Count1 = Record<"likes"|"views" | "shares", number>



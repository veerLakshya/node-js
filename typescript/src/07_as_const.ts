const ROLES = ["admin", "user", "operator"] as const // as const makes this read only


// derive a unioin from the array
type Role = (typeof ROLES)[number] // any value of this ROLES readonly tuple

function setRole(r : Role){
    console.log(r)
}

setRole('admin')
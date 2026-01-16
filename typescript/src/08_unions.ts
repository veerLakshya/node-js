// value -> this or that

function printID(id: string | number) {
  console.log(id);

  if (typeof id === "string") {
  } else {
  }
}

type Admin = {
  role: "Admin";
  permisions: string[];
};

type Customer = {
  role: "Customer";
  loyalityPoints: number;
};

function describeUser(u: Admin | Customer) {
  if (u.role === "Admin") {
    console.log(u.permisions);
  } else {
    console.log(u.loyalityPoints);
  }
}

function describeUserWithInOperator(u: Admin | Customer) {
  if ("permisions" in u) {
  } else if ("loyalityPoints" in u) {
  }
}

// array of union of numbers and strings
const arrOfUnion: (string | number)[] = ["a", 2];

const unionOfArrays: string[] | number[] =
  Math.random() > 0.1 ? ["x", "y"] : [1, 2];

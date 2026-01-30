
console.log("========== SECTION 1: var vs let vs const ==========");
console.log("\n--- Task 1.1: Scope Exploration ---");

console.log("Before block:", shadowBox);

var shadowBox = "outer-var";

{
  var shadowBox = "inner-var";
  console.log("Inside var block:", shadowBox);
}

{
  let shadowBox = "inner-let";
  console.log("Inside let block:", shadowBox);
}

console.log("After block:", shadowBox);
console.log("\n--- Task 1.2: Re-declaration & Re-assignment ---");

try {
  var score = 10;
  var score = 25;
  console.log("var redeclare success:", score);
} catch {
  console.log("var redeclare failed");
}

try {
  let level = 1;
  let level = 2;
  console.log("let redeclare success");
} catch {
  console.log("let redeclare error caught");
}

try {
  const bag = { items: 3 };
  bag.items = 7;
  console.log("const object modified:", bag);
} catch {
  console.log("const modification failed");
}
console.log("\n--- Task 1.3: Loop Behavior Test ---");

for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var loop:", i), 300);
}

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let loop:", j), 600);
}

for (const k of [0, 1, 2]) {
  setTimeout(() => console.log("const loop:", k), 900);
}

setTimeout(() => {
  console.log("All delayed logs finished");
}, 1200);

console.log("\n========== SECTION 2: Template Literals ==========");

const createMessage = (name, course, percent) => `
Hello ${name},
Course: ${course}
Progress: ${percent}%
Keep learning!
`;

console.log(createMessage("Faisal", "JavaScript ES6", 76));

const resultMessage = marks =>
  marks >= 50
    ? `Status: PASS
Grade: ${marks >= 80 ? "A" : "B"}`
    : `Status: FAIL
Grade: F`;

console.log(resultMessage(85));
console.log(resultMessage(42));



console.log("\n========== SECTION 3: Arrow Functions ==========");

const checker = {
  title: "JS Object",
  normalFunc() {
    console.log("Normal function this.title:", this.title);
  },
  arrowFunc: () => {
    console.log("Arrow function this.title:", this.title);
  }
};

checker.normalFunc();
checker.arrowFunc();


const values = [2, 4, 6];

const implicitReturn = values.map(n => n * 2);
const explicitReturn = values.map(n => {
  return n * 2;
});

console.log("Implicit return:", implicitReturn);
console.log("Explicit return:", explicitReturn);


setTimeout(function () {
  console.log("Normal callback executed");
}, 100);

setTimeout(() => {
  console.log("Arrow callback executed");
}, 200);


console.log("\n========== SECTION 4: Iterators & for..of ==========");


const counter = {
  start: 1,
  end: 3,
  [Symbol.iterator]() {
    let current = this.start;
    return {
      next: () => ({
        value: current,
        done: current++ > this.end
      })
    };
  }
};

for (const num of counter) {
  console.log("Custom iterable value:", num);
}


const techs = ["JS", "HTML", "CSS"];

for (let i = 0; i < techs.length; i++) {
  console.log("for:", techs[i]);
}

for (let index in techs) {
  console.log("for..in:", index);
}

for (let item of techs) {
  console.log("for..of:", item);
}


const taskQueue = ["Login", "Upload File", "Logout"];

for (const task of taskQueue) {
  console.log(`Processing task: ${task}`);
}



console.log("\n========== MINI JAVASCRIPT ANALYZER ==========");

const declarations = [
  { type: "var", name: "alpha" },
  { type: "let", name: "beta" },
  { type: "const", name: "gamma" }
];

const analyzeDeclarations = list => {
  for (const item of list) {
    console.log(`
Checking declaration:
Type: ${item.type}
Name: ${item.name}
    `);

    try {
      if (item.type === "var") {
        eval(`var ${item.name} = 1; var ${item.name} = 2;`);
        console.log("Result: var redeclare allowed");
      }

      if (item.type === "let") {
        eval(`let ${item.name} = 1;`);
        eval(`let ${item.name} = 2;`);
      }

      if (item.type === "const") {
        eval(`const ${item.name} = {x:1}; ${item.name}.x = 5;`);
        console.log("Result: const object mutated");
      }
    } catch {
      console.log("Result: error observed");
    }
  }
};

analyzeDeclarations(declarations);


console.log("\n========== REFLECTION LOGS ==========");
console.log("1) var block scope follow nahi karta.");
console.log("2) Arrow functions ka apna this nahi hota.");
console.log("3) const object ke andar value change ho sakti hai.");

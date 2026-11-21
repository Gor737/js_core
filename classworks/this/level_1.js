// =====================================================================
//  `this` binding — Level 1 (Basics)
//  "What will it print?" — 10 exercises
//
//  HOW TO RUN:
//  Open in the BROWSER as a regular script (NOT a module):
//      <script src="this-level-1.js"></script>
//  or paste the whole file into the browser DevTools Console.
//
//  ⚠️ Do NOT run with Node.js or as <script type="module">:
//  there `window` does not exist / everything is strict mode,
//  and the answers will be different.
//
//  Each exercise is inside its own { } block so variable names
//  don't clash. First guess the output, then run and check.
// =====================================================================

// Global variable used in Exercise 2.
// `var` at the top level of a regular script becomes window.nick
var nick = "Global";


// ---------------------------------------------------------------------
// Exercise 1
// ---------------------------------------------------------------------
console.log("----- Exercise 1 -----");

  const user = {
    nick: "Ani",
    sayHi() {
      console.log(this.nick);
    },
  };
  user.sayHi(); //Ani


// ---------------------------------------------------------------------
// Exercise 2
// ---------------------------------------------------------------------
console.log("----- Exercise 2 -----");
{
  const user = {
    nick: "Ani",
    sayHi() {
      console.log(this.nick);
    },
  };
  const fn = user.sayHi;
  fn();
}


// ---------------------------------------------------------------------
// Exercise 3
// ---------------------------------------------------------------------
console.log("----- Exercise 3 -----");

  const show = function () {
    console.log(this === window);
  };
  show();



// ---------------------------------------------------------------------
// Exercise 4
// ("use strict" is written INSIDE the function, so strict mode
//  applies only to this function, not to the whole file)
// ---------------------------------------------------------------------
console.log("----- Exercise 4 -----");
{
  const show = function () {
    "use strict";
    console.log(this);
  };
  show();
}


// ---------------------------------------------------------------------
// Exercise 5
// ---------------------------------------------------------------------
console.log("----- Exercise 5 -----");
{
  const obj = {
    a: 10,
    getA() {
      return this.a;
    },
  };
  console.log(obj.getA()); //10
  const getA = obj.getA;  
  console.log(getA()); //undefined
}


// ---------------------------------------------------------------------
// Exercise 6
// ---------------------------------------------------------------------
console.log("----- Exercise 6 -----");
{
  const greet = function (greeting, punct) {
    console.log(greeting + ", " + this.nick + punct);
  };
  const p = { nick: "Gor" };
  greet.call(p, "Hello", "!");
  greet.apply(p, ["Hi", "?"]);
}


// ---------------------------------------------------------------------
// Exercise 7
// ---------------------------------------------------------------------
console.log("----- Exercise 7 -----");
{
  const show = function () {
    console.log(this.nick);
  };
  const a = { nick: "A" };
  const b = {nick: "B"};
  const res = show.bind(a);
  const res1 = show.bind(b);
  // const x = res.bind(b);
  // console.log(typeof res);
  // x()
  res();
  res1()
}


// ---------------------------------------------------------------------
// Exercise 8
// ---------------------------------------------------------------------
console.log("----- Exercise 8 -----");
{
  const show = function () {
    console.log(this.v);
  };
  const a = { v: "a", show };
  const b = { v: "b", show };
  a.show();
  b.show();
}


// ---------------------------------------------------------------------
// Exercise 9
// ---------------------------------------------------------------------
console.log("----- Exercise 9 -----");
{
  const a = {
    v: "a",
    show() {
      console.log(this.v);
    },
  };
  const b = { v: "b" };
  a.show.call(b);
}


// ---------------------------------------------------------------------
// Exercise 10
// ---------------------------------------------------------------------
console.log("----- Exercise 10 -----");
{
  const calc = {
    total: 0,
    add(n) {
      this.total += n;
      return this;
    },
    sub(n) {
      this.total -= n;
      return this;
    },
  };
  console.log(calc.add(5).sub(2).add(10).total);
}
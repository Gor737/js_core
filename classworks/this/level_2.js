// =====================================================================
//  `this` binding — Level 2 (lost `this`, arrow functions, callbacks)
//  "What will it print?" — Exercises 11–23
//
//  HOW TO RUN:
//  Open in the BROWSER as a regular script (NOT a module):
//      <script src="this-level-2.js"></script>
//  or paste the whole file into the browser DevTools Console.
//
//  ⚠️ Run it in a NEW, clean browser tab.
//  If Level 1 was already run in the same tab, window.nick = "Global"
//  is still there and some answers will change.
//
//  ⚠️ Do NOT run with Node.js or as <script type="module">:
//  there `window` does not exist / everything is strict mode.
//
//  Each exercise is inside its own { } block so variable names
//  don't clash. First guess the output, then run and check.
// =====================================================================

// Global variable used in Exercise 18.
// `var` at the top level of a regular script becomes window.v
var v = "global";


// ---------------------------------------------------------------------
// Exercise 11
// ---------------------------------------------------------------------
console.log("----- Exercise 11 -----");
{
  const obj = {
    nick: "outer",
    inner: {
      nick: "inner",
      show() {
        console.log(this.nick);
      },
    },
  };
  obj.inner.show();
  const s = obj.inner.show;
  s();
}


// ---------------------------------------------------------------------
// Exercise 12
// ---------------------------------------------------------------------
console.log("----- Exercise 12 -----");
{
  const user = {
    nick: "Ani",
    arrow: () => console.log(this.nick),
    regular() {
      console.log(this.nick);
    },
  };
  user.arrow();
  user.regular();
}


// ---------------------------------------------------------------------
// Exercise 13
// ---------------------------------------------------------------------
console.log("----- Exercise 13 -----");
{
  const user = {
    nick: "Ani",
    show() {
      const inner = () => console.log(this.nick);
      inner();
    },
  };
  user.show();
}


// ---------------------------------------------------------------------
// Exercise 14
// ---------------------------------------------------------------------
console.log("----- Exercise 14 -----");
{
  const user = {
    nick: "Ani",
    show() {
      const inner = function () {
        console.log(this.nick);
      };
      inner();
    },
  };
  user.show();
}


// ---------------------------------------------------------------------
// Exercise 15
// (setTimeout runs LATER, so these 3 lines will appear at the very
//  END of the console, after all other exercises. That's why each
//  line starts with "Ex 15 →")
// ---------------------------------------------------------------------
console.log("----- Exercise 15 ----- (look at the end of the console)");
{
  const user = {
    nick: "Ani",
    show() {
      console.log("Ex 15 →", this.nick);
    },
  };
  setTimeout(user.show, 0);
  setTimeout(() => user.show(), 0);
  setTimeout(user.show.bind(user), 0);
}


// ---------------------------------------------------------------------
// Exercise 16
// ---------------------------------------------------------------------
console.log("----- Exercise 16 -----");
{
  const obj = {
    prefix: ">>",
    print(arr) {
      arr.forEach(function (x) {
        console.log(this.prefix + x);
      });
    },
  };
  obj.print([1, 2]);
}


// ---------------------------------------------------------------------
// Exercise 17 (same as 16, but with the second argument of forEach)
// ---------------------------------------------------------------------
console.log("----- Exercise 17 -----");
{
  const obj = {
    prefix: ">>",
    print(arr) {
      arr.forEach(function (x) {
        console.log(this.prefix + x);
      }, this);
    },
  };
  obj.print([1, 2]);
}


// ---------------------------------------------------------------------
// Exercise 18
// ---------------------------------------------------------------------
console.log("----- Exercise 18 -----");
{
  const obj = {
    v: "obj",
    run(cb) {
      cb();
    },
    show() {
      console.log(this.v);
    },
  };
  obj.run(obj.show);
}


// ---------------------------------------------------------------------
// Exercise 19
// ---------------------------------------------------------------------
console.log("----- Exercise 19 -----");
{
  const show = function () {
    console.log(this.v);
  };
  const f = show.bind({ v: 1 });
  f();
  f.call({ v: 2 });
  f.bind({ v: 3 })();
}


// ---------------------------------------------------------------------
// Exercise 20
// ---------------------------------------------------------------------
console.log("----- Exercise 20 -----");
{
  const arrow = () => console.log(this === window);
  arrow();
  arrow.call({});
  arrow.bind({ x: 1 })();
}


// ---------------------------------------------------------------------
// Exercise 21
// ---------------------------------------------------------------------
console.log("----- Exercise 21 -----");
{
  const { show } = {
    x: 1,
    show() {
      return this.x;
    },
  };
  console.log(show());
}


// ---------------------------------------------------------------------
// Exercise 22
// ---------------------------------------------------------------------
console.log("----- Exercise 22 -----");
{
  const obj = {
    count: 0,
    getInc() {
      return function () {
        this.count++;
        return this.count;
      };
    },
  };
  const inc = obj.getInc();
  console.log(inc());
}


// ---------------------------------------------------------------------
// Exercise 23 (same as 22, but with an arrow function)
// ---------------------------------------------------------------------
console.log("----- Exercise 23 -----");
{
  const obj = {
    count: 0,
    getInc() {
      return () => {
        this.count++;
        return this.count;
      };
    },
  };
  const inc = obj.getInc();
  console.log(inc());
  console.log(inc());
  console.log(obj.count);
}
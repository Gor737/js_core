// =====================================================================
//  `this` binding — Level 3 (new, classes, precedence, tricky cases)
//  "What will it print?" — Exercises 24–35
//
//  HOW TO RUN:
//  Open in the BROWSER as a regular script (NOT a module):
//      <script src="this-level-3.js"></script>
//  or paste the whole file into the browser DevTools Console.
//
//  ⚠️ Run it in a NEW, clean browser tab
//  (Level 1 / Level 2 leave global variables on `window`).
//
//  ⚠️ Do NOT run with Node.js or as <script type="module">:
//  there `window` does not exist / everything is strict mode.
//
//  Each exercise is inside its own { } block so variable names
//  don't clash. First guess the output, then run and check.
// =====================================================================


// ---------------------------------------------------------------------
// Exercise 24
// ---------------------------------------------------------------------
console.log("----- Exercise 24 -----");
{
  const Person = function (n) {
    this.n = n;
  };
  const p = new Person("Gor");
  console.log(p.n);
  const q = Person("Ani");
  console.log(q, window.n);
}


// ---------------------------------------------------------------------
// Exercise 25
// ---------------------------------------------------------------------
console.log("----- Exercise 25 -----");
{
  const F = function () {
    this.x = 1;
    return { x: 2 };
  };
  console.log(new F().x);

  const G = function () {
    this.x = 1;
    return 5;
  };
  console.log(new G().x);
}


// ---------------------------------------------------------------------
// Exercise 26
// ---------------------------------------------------------------------
console.log("----- Exercise 26 -----");
{
  const F = function (v) {
    this.v = v;
  };
  const B = F.bind({ v: "bound" });
  const o = new B("new");
  console.log(o.v);
}


// ---------------------------------------------------------------------
// Exercise 27
// ---------------------------------------------------------------------
console.log("----- Exercise 27 -----");
{
  class User {
    constructor() {
      this.nick = "Ani";
    }
    show() {
      console.log(this.nick);
    }
  }
  const u = new User();
  u.show();
  const s = u.show;
  try {
    s();
  } catch (e) {
    console.log(e.constructor.name);
  }
}


// ---------------------------------------------------------------------
// Exercise 28
// ---------------------------------------------------------------------
console.log("----- Exercise 28 -----");
{
  class Counter {
    count = 0;
    inc = () => {
      this.count++;
    };
    dec() {
      this.count--;
    }
  }
  const c = new Counter();
  const { inc, dec } = c;
  inc();
  console.log(c.count);
  try {
    dec();
  } catch (e) {
    console.log("error");
  }
  console.log(c.count);
}


// ---------------------------------------------------------------------
// Exercise 29
// (setTimeout runs LATER, so these 2 lines will appear at the very
//  END of the console. That's why each line starts with "Ex 29 →")
// ---------------------------------------------------------------------
console.log("----- Exercise 29 ----- (look at the end of the console)");
{
  const Timer = function () {
    this.sec = 0;
    setTimeout(function () {
      this.sec++;
      console.log("Ex 29 →", this.sec);
    }, 0);
    setTimeout(() => {
      this.sec++;
      console.log("Ex 29 →", this.sec);
    }, 0);
  };
  new Timer();
}


// ---------------------------------------------------------------------
// Exercise 30
// ---------------------------------------------------------------------
console.log("----- Exercise 30 -----");
{
  const obj = {
    v: 1,
    get() {
      return this.v;
    },
  };
  console.log(obj.get());
  console.log((obj.get)());
  console.log((obj.get = obj.get)());
  console.log((0, obj.get)());
}


// ---------------------------------------------------------------------
// Exercise 31
// ---------------------------------------------------------------------
console.log("----- Exercise 31 -----");
{
  const obj = {
    a: 1,
    b: this.a,
  };
  console.log(obj.b);
}


// ---------------------------------------------------------------------
// Exercise 32
// ---------------------------------------------------------------------
console.log("----- Exercise 32 -----");
{
  const obj = {
    v: "obj",
    outer() {
      return function () {
        return () => this.v;
      };
    },
  };
  const fn = obj.outer();
  const arrow = fn.call({ v: "called" });
  console.log(arrow());
  console.log(arrow.call({ v: "again" }));
}


// ---------------------------------------------------------------------
// Exercise 33
// ---------------------------------------------------------------------
console.log("----- Exercise 33 -----");
{
  const user = {
    first: "Gor",
    last: "Afyan",
    get full() {
      return this.first + " " + this.last;
    },
  };
  const admin = Object.create(user);
  admin.first = "Ani";
  console.log(admin.full);
  console.log(user.full);
}


// ---------------------------------------------------------------------
// Exercise 34
// ---------------------------------------------------------------------
console.log("----- Exercise 34 -----");
{
  const Animal = function (kind) {
    this.kind = kind;
  };
  Animal.prototype.speak = function () {
    return this.kind + " speaks";
  };
  const d = new Animal("Rex");
  const speak = d.speak;
  console.log(d.speak());
  console.log(speak.call({ kind: "Tom" }));
  console.log(speak());
}


// ---------------------------------------------------------------------
// Exercise 35 (DOM)
// A "Click me (Ex 35)" button is added to the page.
// Click it — the output appears in the console AFTER the click.
// ---------------------------------------------------------------------
console.log("----- Exercise 35 ----- (click the button on the page)");
{
  const btn = document.createElement("button");
  btn.textContent = "Click me (Ex 35)";
  document.body.appendChild(btn);

  const obj = {
    label: "obj",
    handle() {
      console.log("Ex 35 →", this === btn, this.label);
    },
  };
  btn.addEventListener("click", obj.handle);
  btn.addEventListener("click", () => obj.handle());
  btn.addEventListener("click", function () {
    console.log("Ex 35 →", this === btn);
  });
}
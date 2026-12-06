/*
 * ԽՆԴԻՐԸ
 * Object-ն ունի շատ պարամետրեր, որոնց մեծ մասը ոչ պարտադիր է։
 * Constructor-ով ստեղծելը դառնում է անհասկանալի և վտանգավոր.
 *
 *   const pizza = new Pizza("large", true, false);
 *   // ո՞րն է spicy-ն, ո՞րն է cheese-ը — առանց class-ին նայելու հնարավոր չէ ասել
 *
 *   const wrong = new Pizza("large", false, true);
 *   // spicy-ն և cheese-ը տեղերով փոխված են, բայց TypeScript-ը սխալ ՉԻ տալիս,
 *   // որովհետև երկուսն էլ boolean են
 *
 *   // իսկ եթե ուզում եմ պարզապես "medium" պիցցա, միևնույն է պետք է գրել բոլոր արգումենտները
 *   const simple = new Pizza("medium", false, false);
 *
 * Որքան շատ պարամետրեր, այնքան վատ. new Pizza("large", true, false, true, false, ["olives"])
 */

type Size = "large" | "medium" | "small";

class Pizza {
    readonly size: Size;
    readonly spicy: boolean;
    readonly cheese: boolean

    constructor(size: Size, spicy: boolean, cheese: boolean){
      this.size = size;
      this.spicy = spicy;
      this.cheese = cheese;
    }

    getIngredients(){
      const parts: String[] = [];
      parts.push(this.size);

      if(this.spicy) parts.push('spicy');
      if(this.cheese) parts.push('cheese');

      console.log(`In pizza are: ${parts}`);
    }
}
class PizzaBuilder {
  #size: Size = "medium";
  #spicy: boolean = false;
  #cheese: boolean = false;

  setSize(size: Size): this{
    this.#size = size;
    return this;
  }

  addSpicy(): this{
    this.#spicy = true;
    return this;
  }

  addCheese(): this{
    this.#cheese = true;
    return this
  }

  build(): Pizza{
    return new Pizza(this.#size, this.#spicy, this.#cheese);
  }
}

const pizza = new PizzaBuilder().setSize('large').addSpicy().build();
const smallPizza = new PizzaBuilder().setSize('small').addCheese().addSpicy().build();
pizza.getIngredients();

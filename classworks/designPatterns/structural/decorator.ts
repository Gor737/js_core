/*
 * ԽՆԴԻՐԸ
 * Սուրճին կարելի է ավելացնել կաթ, շաքար, օշարակ՝ ցանկացած համադրությամբ և քանակով։
 * Եթե ամեն համադրության համար գրենք առանձին class (ժառանգումով).
 *
 *   class Espresso { ... }
 *   class EspressoWithMilk extends Espresso { ... }
 *   class EspressoWithSugar extends Espresso { ... }
 *   class EspressoWithMilkAndSugar extends Espresso { ... }
 *   class EspressoWithMilkAndSyrup extends Espresso { ... }
 *   class EspressoWithSugarAndSyrup extends Espresso { ... }
 *   class EspressoWithMilkAndSugarAndSyrup extends Espresso { ... }
 *   class EspressoWithDoubleMilk extends Espresso { ... }
 *   // ...
 *
 * - 3 հավելում = 8 համադրություն, 4 հավելում = 16, 5 հավելում = 32 (class explosion)
 * - կրկնակի կաթի համար ևս մեկ class
 * - դարչին ավելացնելու համար պետք է կրկնապատկել class-ների քանակը
 * - հավելումները որոշվում են կոդ գրելիս, ոչ թե հաճախորդի պատվերի պահին
 */

interface Coffee {
  cost(): number;
  description(): string;
}

class Esspresso implements Coffee {
  cost(): number {
    return 800;
  }
  description() {
    return `Espresso`;
  }
}

class CoffeeDecorator implements Coffee {
  protected coffee: Coffee;

  constructor(coffee: Coffee) {
    this.coffee = coffee;
  }

  cost(): number {
    return this.coffee.cost();
  }
  description(): string {
    return this.coffee.description();
  }
}

class CoffeeWithMilk extends CoffeeDecorator {
    cost(): number {
        return this.coffee.cost() + 200;
    }
    description(): string {
        return this.coffee.description() + 'milk';
    }
}

class CoffeeWithSugar extends CoffeeDecorator {
    cost():number {
        return this.coffee.cost() + 50;
    }
    description(): string {
        return this.coffee.description() + 'sugar';
    }
}

class CoffeeWithSyrop extends CoffeeDecorator {
    private flavour: string

    constructor(coffee: Coffee, flavour: string) {
        super(coffee);
        this.flavour = flavour;
    }

    cost(): number {
        return 0;
    }
    description(): string {
        return ''
    }
}

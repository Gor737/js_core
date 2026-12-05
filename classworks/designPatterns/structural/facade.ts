/*
 * ԽՆԴԻՐԸ
 * Մեկ պարզ գործողության համար ("պատվեր տալ") client-ը պետք է աշխատի 4 տարբեր
 * համակարգի հետ և կանչի դրանք ճիշտ հերթականությամբ.
 *
 *   const inventory = new Inventory();
 *   const payment = new Payment();
 *   const delivery = new Delivery();
 *   const mailer = new Mailer();
 *
 *   if (inventory.isAvailable("mouse")) {
 *     if (payment.charge("Ani", 8000)) {
 *       inventory.reserve("mouse");
 *       const tracking = delivery.schedule("Ani", "mouse");
 *       mailer.send("Ani", `Your mouse is on the way (${tracking})`);
 *     }
 *   }
 *
 * - client-ը պետք է իմանա բոլոր 4 class-ների մասին
 * - պետք է իմանա ճիշտ հերթականությունը (օրինակ՝ ամրագրել մինչև վճարումը = բագ)
 * - եթե պատվեր տրվում է կայքից, բջջային հավելվածից և admin panel-ից, այս կոդը կրկնվում է 3 անգամ
 * - նոր քայլ ավելացնելու համար (օրինակ՝ բոնուսային միավորներ) պետք է փոխել բոլոր տեղերը
 */

class Inventory {
  #stock: Record<string, number> = { laptop: 1, mouse: 10 };

  isAvailable(product: string): boolean {
    return (this.#stock[product] ?? 0) > 0;
  }

  reserve(product: string): void {
    this.#stock[product]--;
    console.log(`  Inventory: ${product} reserved`);
  }
}

class Payment {
  charge(user: string, amount: number): boolean {
    console.log(`  Payment: ${user} paid ${amount} AMD`);
    return true;
  }
}

class Delivery {
  #nextNumber = 1001;

  schedule(user: string, product: string): string {
    console.log(`  Delivery: ${product} will be sent to ${user}`);
    return `TRACK-${this.#nextNumber++}`;
  }
}

class Mailer {
  send(user: string, text: string): void {
    console.log(`  Email to ${user}: ${text}`);
  }
}


class OrderFacade {
    #inventory = new Inventory();
    #payment = new Payment()
    #delivery = new Delivery()
    #mailer = new Mailer()

    constructor(){

    }

    getOrder(product: string, user: string, amount: number){
        if(this.#inventory.isAvailable(product)) return `Sorry this product sold out`;
        if(this.#payment.charge(user, amount)) return `Sorry, invalid amount`;

        this.#inventory.reserve(product);
        const tracking = this.#delivery.schedule(user, product);
        this.#mailer.send(user, `Your ${product} is on the way: ${tracking}`);
        return `Order placed: ${tracking}`
    }
}

const shop = new OrderFacade();

console.log(shop.getOrder("Ani", "laptop", 450000));
console.log(shop.getOrder("Aram", "laptop", 450000));
console.log(shop.getOrder("Lilit", "mouse", 8000));
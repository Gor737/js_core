/*
 * ԽՆԴԻՐԸ
 * Հարցումը կարող է մշակել մի քանի "մարդկանցից" մեկը, և պետք է գտնել ճիշտ մեկին։
 * Օրինակ՝ գնումը հաստատում է գանձապահը (մինչև 10 000), մենեջերը (մինչև 100 000)
 * կամ տնօրենը (մինչև 1 000 000)։
 * Առանց pattern-ի ամեն ինչ գրվում է մեկ մեծ ֆունկցիայում.
 *
 *   function approve(amount: number): string {
 *     if (amount <= 10000) {
 *       return `Cashier approved ${amount} AMD`;
 *     } else if (amount <= 100000) {
 *       return `Manager approved ${amount} AMD`;
 *     } else if (amount <= 1000000) {
 *       return `Director approved ${amount} AMD`;
 *     } else {
 *       return `Nobody can approve ${amount} AMD`;
 *     }
 *   }
 *
 * - մեկ ֆունկցիան գիտի բոլորի մասին
 * - փոխտնօրեն ավելացնելու կամ հերթականությունը փոխելու համար պետք է փոխել այս ֆունկցիան
 * - իրական կյանքում ամեն if-ի ներսում կլինի 20-30 տող, և ֆունկցիան կդառնա հսկայական
 */

class Approver {
  name: string;
  limit: number;
  next: Approver | null = null;

  constructor(name: string, limit: number) {
    this.name = name;
    this.limit = limit;
  }

  setNext(next: Approver): Approver {
    this.next = next;
    return next;
  }

  approve(amount: number): string {
    if (amount <= this.limit) {
      return `${this.name} approved ${amount} AMD`;
    }
    if (this.next !== null) {
      return this.next.approve(amount);
    }
    return `Nobody can approve ${amount} AMD`;
  }
}

const cashier = new Approver("Cashier", 10000);
const manager = new Approver("Manager", 100000);
const director = new Approver("Director", 1000000);

cashier.setNext(manager).setNext(director);   // cashier → manager → director

console.log(cashier.approve(5000));      // Cashier approved 5000 AMD
console.log(cashier.approve(50000));     // Manager approved 50000 AMD
console.log(cashier.approve(500000));    // Director approved 500000 AMD
console.log(cashier.approve(5000000));   // Nobody can approve 5000000 AMD
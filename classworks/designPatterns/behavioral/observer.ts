/*
 * ԽՆԴԻՐԸ
 * Երբ մեկ object-ում ինչ-որ բան է կատարվում (ալիքը նոր տեսանյութ է վերբեռնում),
 * ՇԱՏ այլ object-ներ պետք է իմանան այդ մասին։
 * Առանց pattern-ի կա երկու վատ տարբերակ։
 *
 * 1. Ալիքը գիտի բոլորի մասին և կանչում է նրանց անունով.
 *
 *   upload(video: string) {
 *     ani.showNotification(video);
 *     aram.sendEmail(video);
 *     statistics.increaseCount();
 *     // ամեն նոր բաժանորդի համար պետք է փոխել Channel class-ը
 *   }
 *
 * 2. Բաժանորդները անընդհատ հարցնում են՝ "նոր բան կա՞".
 *
 *   setInterval(() => {
 *     if (channel.hasNewVideo()) { ... }
 *   }, 1000);
 *   // 1000 բաժանորդ = 1000 անիմաստ հարց ամեն վայրկյան
 */

interface ISubscriber {
  update(video: string): string;
}

class Subscriber implements ISubscriber {
  update(video: string): string {
    console.log(`${video} is upload in channel ...`)
    return `${video} is upload in channel`;
  }
}

class ObserverChannel {
  private subscribers: Subscriber[] = [];
  private name: string;

  constructor(name: string) {
    this.name = name;
  }

  subscribe(subscriber: Subscriber) {
    this.subscribers.push(subscriber);
  }

  unsubscribe(subscriber: Subscriber) {
    this.subscribers = this.subscribers.filter((s) => s !== subscriber);
  }

  upload(video: string) {
    console.log(`${video} is upload from channel: ${this.name}`);
    this.subscribers.forEach(s => s.update(video));
  }
}

// ===== Tests =====
const channel = new ObserverChannel("JS Academy");
const ani = new Subscriber();
const aram = new Subscriber();

channel.subscribe(ani);
channel.subscribe(aram);
channel.upload("Design Patterns");

channel.unsubscribe(ani);
channel.upload("SOLID");

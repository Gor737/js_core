/*
 * ԽՆԴԻՐԸ
 * Պետք է ստեղծել միևնույն "ընտանիքի" տարբեր object-ներ (email, sms, ...),
 * և ընտրությունը կատարվում է ծրագրի աշխատանքի ժամանակ։
 * Առանց pattern-ի ամեն տեղ, որտեղ ծանուցում ենք ուղարկում, կրկնվում է նույն կոդը.
 *
 *   function notifyUser(channel: string, to: string) {
 *     if (channel === "email") {
 *       const notifier = new EmailNotifier();
 *       console.log(notifier.send(to, "Lesson starts at 19:00"));
 *     } else if (channel === "sms") {
 *       const notifier = new SmsNotifier();
 *       console.log(notifier.send(to, "Lesson starts at 19:00"));
 *     }
 *   }
 *
 * - client-ի կոդը գիտի բոլոր կոնկրետ class-ների մասին (EmailNotifier, SmsNotifier)
 * - եթե ծանուցում ուղարկվում է 10 տեղից, այս if/else-ը կրկնվում է 10 անգամ
 * - Telegram ավելացնելու համար պետք է փոխել բոլոր 10 տեղերը
 * - channel-ը string է, ուստի "fax"-ը կանցնի, և սխալը կերևա միայն աշխատանքի ժամանակ
 */

type Channel = 'email' | 'sms' | 'telegram';

interface Notifier {
  send(to: string, text: string): string;
}

class TelegramNotifier implements Notifier {
    send(to: string, text: string): string {
        return `Telgram notification to ${to}: ${text}`;
    }
}

class EmailNotifier implements Notifier{
    send(to: string, text: string): string {
        return `Email notification to ${to}: ${text}`
    }
}

class SmsNotifier implements Notifier {
    send(to: string, text: string): string {
        return `Sms notification to ${to}: ${text}`
    }
}

class NotifierFactory {
    static create(channel: Channel): Notifier {
        switch(channel){
            case 'email':
                return new EmailNotifier();
            case 'sms':
                return new SmsNotifier();
            case 'telegram':
                return new TelegramNotifier();
        }
    }
}

const notifyUser = (channel: Channel, to: string): void => {
    const notifier = NotifierFactory.create(channel);
    console.log(notifier.send(to, 'Lesson start at 19:00'));
}

notifyUser('email', 'gorafyan723@gmail.com');


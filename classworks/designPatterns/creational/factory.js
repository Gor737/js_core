"use strict";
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
class TelegramNotifier {
    send(to, text) {
        return `Telgram notification to ${to}: ${text}`;
    }
}
class EmailNotifier {
    send(to, text) {
        return `Email notification to ${to}: ${text}`;
    }
}
class SmsNotifier {
    send(to, text) {
        return `Sms notification to ${to}: ${text}`;
    }
}
class NotifierFactory {
    static create(channel) {
        switch (channel) {
            case 'email':
                return new EmailNotifier();
            case 'sms':
                return new SmsNotifier();
            case 'telegram':
                return new TelegramNotifier();
        }
    }
}
const notifyUser = (channel, to) => {
    const notifier = NotifierFactory.create(channel);
    console.log(notifier.send(to, 'Lesson start at 19:00'));
};
notifyUser('email', 'gorafyan723@gmail.com');

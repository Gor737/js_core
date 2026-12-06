/*
 * ԽՆԴԻՐԸ
 * Ծրագրում որոշ object-ներ պետք է լինեն միայն ՄԵԿ հատ՝ logger, կարգավորումներ,
 * տվյալների բազայի միացում։ Եթե ամեն ֆայլ ստեղծի իր սեփական logger-ը,
 * log-երը կցրվեն տարբեր object-ներում, և ոչ ոք չի տեսնի ամբողջ պատկերը։
 *
 * Առանց pattern-ի.
 *
 *   // auth.ts
 *   const loggerA = new Logger();
 *   loggerA.log("User logged in");
 *
 *   // orders.ts
 *   const loggerB = new Logger();
 *   loggerB.log("Order created");
 *
 *   loggerA === loggerB;   // false — երկու տարբեր logger, log-երը բաժանված են
 *
 * Ոչինչ չի խանգարում ցանկացած մեկին գրել `new Logger()` ևս մեկ անգամ։
 */


class Logger {
    static #instance: Logger | null = null;
    name: string;

    private constructor(name: string){
        this.name = name;
    }

    static getInstance(name: string): Logger{
        if(this.#instance === null){
            this.#instance = new Logger(name);
        }

        return this.#instance;
    }
}

const instance1 = Logger.getInstance("Nushik");
const instance2 = Logger.getInstance("Nunufar");

console.log(instance1);
console.log(instance2);

console.log(instance1 === instance2);

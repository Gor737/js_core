/*
 * ԽՆԴԻՐԸ
 * Եղանակի ծառայությունը ամեն անգամ հարցում է անում սերվերին՝ դանդաղ է և հաճախ վճարովի։
 *
 *   const weather = new RealWeather();
 *   weather.getTemperature("Yerevan");   // հարցում սերվերին
 *   weather.getTemperature("Yerevan");   // նորից հարցում, թեև պատասխանը նույնն է
 *   weather.getTemperature("Yerevan");   // նորից...
 *
 * Ուզում ենք ավելացնել cache, բայց.
 * - RealWeather-ի ներսում չենք կարող՝ class-ը կարող է լինել գրադարանից կամ այլ թիմի կոդ,
 *   և նույնիսկ եթե կարողանայինք, class-ը կզբաղվեր և՛ եղանակով, և՛ cache-ով
 * - ամեն տեղ, որտեղ կանչում ենք getTemperature-ը, cache գրելը կնշանակի նույն կոդը 10 տեղում
 *
 * Ինչպե՞ս ավելացնել cache առանց փոխելու ո՛չ RealWeather-ը, ո՛չ այն օգտագործող կոդը։
 */

interface Weather {
  getTemperature(city: string): number;
}

class RealWeather implements Weather {
  getTemperature(city: string): number {
    console.log("From origin object ...");
    const data: Record<string, number> = {
      Charentsavan: -7,
      Gyumri: -3,
      Yerevan: 4,
    };

    return data[city] ?? 0;
  }
}

class ProxyWeather implements Weather {
    #origin: RealWeather;
    #cache = new Map<string, number>();

    constructor(origin: RealWeather) {
        this.#origin = origin;
    }

    getTemperature(city: string): number {
        console.log(`From Proxy object ...`);
        if(!this.#cache.has(city)){
          const temperature = this.#origin.getTemperature(city);
          this.#cache.set(city, temperature);
        }

        return this.#cache.get(city)!;
    }
}

// ===== Tests =====
const realWeather = new RealWeather();
const weather = new ProxyWeather(realWeather);

console.log(weather.getTemperature("Yerevan"));
console.log(weather.getTemperature("Yerevan"));
console.log(weather.getTemperature("Gyumri"));
console.log(weather.getTemperature("Yerevan"));

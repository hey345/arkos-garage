// Ex-showroom prices in ₹ lakh, checked 31 Dec 2026. See SOURCES for the page and data month.
// price null = not verified, deliberately not guessed.
// fuels / transmission / seats / cc are INDICATIVE (general reference, not checked against current brochures).

export type Source = { label: string; url: string; asOf: string };
const S = (label: string, url: string, asOf: string): Source => ({ label, url, asOf });
export const SOURCES: Record<string, Source> = {
  cwMaruti: S('CarWale – Maruti Suzuki', 'https://www.carwale.com/maruti-suzuki-cars/', 'Dec 2026'),
  cdTata: S('CarDekho – Tata', 'https://www.cardekho.com/cars/Tata', 'Dec 2026'),
  zwMahindra: S('ZigWheels – Mahindra', 'https://www.zigwheels.com/newcars/Mahindra/scorpio-2022', '31 Dec 2026'),
  acHyundai: S('Autocar India – Hyundai', 'https://www.autocarindia.com/car-news/hyundai-to-hike-prices-by-up-to-rs-8000-in-december-441404', 'Nov 2026'),
  acKia: S('Autocar India – Kia', 'https://www.autocarindia.com/car-news/kia-cars-to-become-more-expensive-from-january-2027-441507', 'Dec 2026'),
  acSkoda: S('Autocar India – Skoda', 'https://www.autocarindia.com/car-news/skoda-to-hike-prices-by-up-to-rs-30000-from-january-2027-441610', 'Dec 2026'),
  acRenault: S('Autocar India – Renault', 'https://www.autocarindia.com/car-news/renault-to-hike-prices-by-up-to-35-percent-from-january-2027-441531', 'Dec 2026'),
  cdToyota: S('CarDekho – Toyota', 'https://www.cardekho.com/toyota-cars', 'Oct–Dec 2026'),
  cdHonda: S('CarDekho – Honda', 'https://www.cardekho.com/cars/Honda', 'Dec 2026'),
  cdMG: S('CarDekho – MG', 'https://www.cardekho.com/cars/MG', 'Dec 2026'),
  cwMG: S('CarWale – MG', 'https://www.carwale.com/mg-cars/', 'Dec 2026'),
  cwVW: S('CarWale – Volkswagen', 'https://www.carwale.com/volkswagen-cars/', 'Dec 2026'),
  cdBYD: S('CarDekho – BYD', 'https://www.cardekho.com/cars/BYD', 'Dec 2026'),
  cdMerc: S('CarDekho – Mercedes-Benz', 'https://www.cardekho.com/cars/Mercedes-Benz', 'Oct 2026'),
  cdBMW: S('CarDekho – BMW', 'https://www.cardekho.com/bmw-cars', 'Oct 2026'),
  cdPorsche: S('CarDekho – Porsche', 'https://www.cardekho.com/porsche-cars', 'Dec 2026'),
  cdNissan: S('CarDekho – Nissan Magnite', 'https://www.cardekho.com/nissan/magnite/variants.htm', 'Nov 2026'),
  c24: S('Cars24 – Magnite vs Basalt', 'https://www.cars24.com/new-cars/compare-cars/nissan-magnite-vs-citroen-basalt', '2026, undated'),
  cwGurkha: S('CarWale – SUV list', 'https://www.carwale.com/new/best-suvs/5/', '2026'),
  cwQ5: S('CarWale – Audi Q5', 'https://www.carwale.com/audi-cars/q5/', 'Dec 2026'),
  acNew: S('Autocar India – New cars', 'https://www.autocarindia.com/new-cars', 'Nov 2026'),
  specd: S('TheSpecd – Luxury cars', 'https://thespecd.com/luxury-cars/', 'Dec 2026'),
  moto: S('Motozite – 2026 luxury launches', 'https://motozite.com/blog/new-luxury-cars-launched-india-2026/', 'Nov 2026'),
  bt: S('Business Today – most expensive cars', 'https://www.businesstoday.in/auto/photo/rs12-87-crore-for-a-phantom-indias-most-expensive-cars-on-sale-ranked-by-ex-showroom-price-573178-2026-12-14', '14 Dec 2026'),
  cars24top: S('Cars24 – most expensive cars', 'https://www.cars24.com/article/most-expensive-cars-in-india/', 'Dec 2026'),
  mcj: S('MyCarJunction – most expensive cars', 'https://mycarjunction.com/news/most-expensive-cars-in-india', 'Nov 2026'),
  cdSuper: S('CarDekho – super luxury cars', 'https://www.cardekho.com/best-super-luxury-cars', 'Dec 2026'),
  cwPop: S('CarWale – popular cars', 'https://www.carwale.com/new/best-cars/17/', 'Dec 2026'),
};

export type Tier = 'Indian' | 'Mainstream' | 'Luxury' | 'Ultra-luxury';
export type Brand = { name: string; tier: Tier; site: string; hike?: string; note?: string };
const B = (name: string, tier: Tier, site: string, hike?: string, note?: string): Brand => ({ name, tier, site, hike, note });
export const BRANDS: Brand[] = [
  B('Maruti Suzuki','Indian','https://www.marutisuzuki.com','Price rise announced from January 2027.'),
  B('Tata','Indian','https://cars.tatamotors.com'),
  B('Mahindra','Indian','https://auto.mahindra.com','Up to 3.5% rise from 1 January 2027.'),
  B('Force','Indian','https://www.forcemotors.com'),
  B('Hyundai','Mainstream','https://www.hyundai.com/in/en','Up to ₹30,000 rise from January 2027.'),
  B('Kia','Mainstream','https://www.kia.com/in','Up to 2% rise from 1 January 2027.'),
  B('Toyota','Mainstream','https://www.toyotabharat.com'),
  B('Honda','Mainstream','https://www.hondacarindia.com'),
  B('Volkswagen','Mainstream','https://www.volkswagen.co.in'),
  B('Skoda','Mainstream','https://www.skoda-auto.co.in','Up to ₹30,000 rise from 1 January 2027.'),
  B('Renault','Mainstream','https://www.renault.co.in','Up to 3.5% rise from January 2027.'),
  B('Nissan','Mainstream','https://www.nissan.in','1–3% rise reported as likely from January 2027.'),
  B('MG','Mainstream','https://www.mgmotor.co.in','Price rise announced from January 2027.'),
  B('Citroën','Mainstream','https://www.citroen.in','Up to 3% rise from 1 January 2027.'),
  B('Jeep','Mainstream','https://www.jeep-india.com','Up to 2% rise from 1 January 2027.'),
  B('BYD','Mainstream','https://www.bydautoindia.com','Sealion 7 Dynamic up to 5% dearer from 1 January 2027.'),
  B('Mercedes-Benz','Luxury','https://www.mercedes-benz.co.in',undefined,'Mercedes cut prices of nine imported (AMG/Maybach) models on 18 December 2026. October list prices for those may now be too high.'),
  B('BMW','Luxury','https://www.bmw.in','Up to 3% rise from January 2027.'),
  B('Audi','Luxury','https://www.audi.in','Up to 2% rise from 1 January 2027.'),
  B('Volvo','Luxury','https://www.volvocars.com/in'),
  B('Lexus','Luxury','https://www.lexusindia.co.in'),
  B('Land Rover','Luxury','https://www.landrover.in'),
  B('Porsche','Luxury','https://www.porsche.com/india'),
  B('Mini','Luxury','https://www.mini.in'),
  B('Jaguar','Luxury','https://www.jaguar.in',undefined,'No Jaguar model is listed as on sale. The Type 01 is reported as expected in 2027.'),
  B('Lamborghini','Ultra-luxury','https://www.lamborghini.com'),
  B('Ferrari','Ultra-luxury','https://www.ferrari.com'),
  B('Aston Martin','Ultra-luxury','https://www.astonmartin.com'),
  B('Maserati','Ultra-luxury','https://www.maserati.com/in'),
  B('Rolls-Royce','Ultra-luxury','https://www.rolls-roycemotorcars.com'),
  B('Bentley','Ultra-luxury','https://www.bentleymotors.com'),
  B('McLaren','Ultra-luxury','https://cars.mclaren.com'),
];

export type Body = 'Hatchback'|'Sedan'|'Compact SUV'|'SUV'|'MUV/MPV'|'Coupé'|'Convertible'|'Pickup';
export type Fuel = 'Petrol'|'Diesel'|'CNG'|'Electric'|'Hybrid';
export type Car = {
  id: string; brand: string; name: string; body: Body; min: number|null; max: number|null;
  fuels: Fuel[]; trans: ('Manual'|'Automatic')[]; seats: number[]; cc: number|null; src: string;
  power?: string; mileage?: string; range?: string; battery?: string; safety?: string; boot?: string;
  wiki: string; launched?: string; note?: string;
};

const BODY = { H:'Hatchback', S:'Sedan', C:'Compact SUV', U:'SUV', M:'MUV/MPV', P:'Coupé', V:'Convertible', K:'Pickup' } as const;
const FUEL = { p:'Petrol', d:'Diesel', c:'CNG', e:'Electric', h:'Hybrid' } as const;
const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

// brand | model | body | min | max | fuels | transmission(m/a) | seats | cc | source
const RAW = `
Maruti Suzuki|S-Presso|H|3.50|5.32|pc|ma|5|998|cwMaruti
Maruti Suzuki|Alto K10|H|3.70|5.45|pc|ma|5|998|cwMaruti
Maruti Suzuki|Celerio|H|4.70|6.75|pc|ma|5|998|cwMaruti
Maruti Suzuki|Wagon R|H|4.99|7.00|pc|ma|5|1197|cwMaruti
Maruti Suzuki|Eeco|M|5.31|6.48|pc|m|5,7|1197|cwMaruti
Maruti Suzuki|Swift|H|5.84|8.96|pc|ma|5|1197|cwMaruti
Maruti Suzuki|Baleno|H|6.10|9.99|pc|ma|5|1197|cwMaruti
Maruti Suzuki|Dzire|S|6.34|9.64|pc|ma|5|1197|cwMaruti
Maruti Suzuki|Fronx|C|6.95|12.08|pc|ma|5|1197|cwMaruti
Maruti Suzuki|Brezza|C|7.55|13.76|pc|ma|5|1462|cwMaruti
Maruti Suzuki|Ertiga|M|8.95|13.19|pc|ma|7|1462|cwMaruti
Maruti Suzuki|Victoris|U|10.60|20.22|pch|ma|5|1462|cwMaruti
Maruti Suzuki|Grand Vitara|U|10.77|19.77|pch|ma|5|1462|cwMaruti
Maruti Suzuki|XL6|M|11.62|14.68|pc|ma|6|1462|cwMaruti
Maruti Suzuki|Jimny|U|12.69|14.77|p|ma|4|1462|cwMaruti
Maruti Suzuki|e Vitara|U|16.19|20.21|e|a|5||cwMaruti
Maruti Suzuki|Invicto|M|25.27|28.96|h|a|7,8|1987|cwMaruti
Tata|Tiago|H|4.80|8.67|pc|ma|5|1199|cdTata
Tata|Aeris|S|5.30|9.83|pc|ma|5|1199|cdTata
Tata|Punch|C|5.80|10.84|pc|ma|5|1199|cdTata
Tata|Altroz|H|6.00|10.93|pdc|ma|5|1497|cdTata
Tata|Tiago EV|H|6.99|10.19|e|a|5||cdTata
Tata|Nexon|C|7.45|14.57|pdc|ma|5|1497|cdTata
Tata|Punch EV|C|9.89|13.09|e|a|5||cdTata
Tata|Curvv|U|10.00|19.10|pd|ma|5|1497|cdTata
Tata|Sierra|U|11.59|21.69|pd|ma|5|1498|cdTata
Tata|Nexon EV|C|12.49|17.99|e|a|5||cdTata
Tata|Harrier|U|13.00|26.13|pd|ma|5|1956|cdTata
Tata|Safari|U|13.40|26.99|pd|ma|6,7|1956|cdTata
Tata|Curvv EV|U|17.29|19.79|e|a|5||cdTata
Tata|Sierra EV|U|18.89|26.58|e|a|5||cdTata
Tata|Harrier EV|U|21.89|30.00|e|a|5||cdTata
Mahindra|XUV 3XO|C|7.79|15.04|pdc|ma|5|1497|zwMahindra
Mahindra|Bolero|U|8.57|9.99|d|m|7|1493|zwMahindra
Mahindra|Bolero Neo|U|9.06|10.85|d|m|7|1493|zwMahindra
Mahindra|Thar|U|10.32|18.99|pd|ma|4|2184|zwMahindra
Mahindra|Bolero Neo Plus|U|11.46|12.56|d|m|9|2184|zwMahindra
Mahindra|Thar Roxx|U|12.52|23.53|pd|ma|5|2184|zwMahindra
Mahindra|Scorpio Classic|U|13.43|17.48|d|m|7,9|2184|zwMahindra
Mahindra|Scorpio N|U|13.69|25.49|pd|ma|6,7|2198|zwMahindra
Mahindra|XUV 3XO EV|C|13.89|14.96|e|a|5||zwMahindra
Mahindra|XUV 7XO|U|13.99|25.79|pd|ma|6,7|2184|zwMahindra
Mahindra|XUV400 EV|C|15.49|17.69|e|a|5||zwMahindra
Mahindra|BE 6|U|19.45|26.95|e|a|5||zwMahindra
Mahindra|XEV 9S|U|20.65|30.15|e|a|7||zwMahindra
Mahindra|XEV 9e|U|22.75|30.45|e|a|5||zwMahindra
Force|Gurkha|U|16.68|18.01|d|m|4,7|2596|cwGurkha
Hyundai|Grand i10 Nios|H|5.59|8.09|pc|ma|5|1197|acHyundai
Hyundai|Exter|C|5.81|9.65|pc|ma|5|1197|acHyundai
Hyundai|Aura|S|6.00|8.67|pc|ma|5|1197|acHyundai
Hyundai|i20|H|6.00|11.64|p|ma|5|1197|acHyundai
Hyundai|Venue|C|8.00|15.65|pd|ma|5|1493|acHyundai
Hyundai|Bayon|C|10.00|18.00|pc|ma|5|1197|acHyundai
Hyundai|Creta|U|10.91|19.92|pd|ma|5|1497|acHyundai
Hyundai|Verna|S|10.99|18.31|p|ma|5|1497|acHyundai
Hyundai|Alcazar|U|14.51|21.25|pd|ma|6,7|1493|acHyundai
Hyundai|Creta Electric|U|18.03|24.07|e|a|5||acHyundai
Hyundai|Ioniq 5|U|55.71|55.71|e|a|5||acHyundai
Kia|Sonet|C|7.45|14.46|pd|ma|5|1493|acKia
Kia|Syros|C|8.42|15.82|pd|ma|5|1493|acKia
Kia|Carens|M|11.12|12.98|pd|ma|7|1497|acKia
Kia|Seltos|U|11.25|21.82|pd|ma|5|1497|acKia
Kia|Carens Clavis|M|11.39|21.79|pd|ma|6,7|1497|acKia
Kia|Syros EV|C|13.50|20.00|e|a|5||acKia
Kia|Carens Clavis EV|M|18.04|25.00|e|a|7||acKia
Kia|Sorento|U|27.99|40.39|h|a|6,7|1598|acKia
Kia|Carnival|M|59.65|59.65|d|a|7|2151|acKia
Kia|EV6|U|65.98|65.98|e|a|5||acKia
Kia|EV9|U|130.00|130.00|e|a|6||acKia
Toyota|Glanza|H|6.99|10.98|pc|ma|5|1197|cdToyota
Toyota|Taisor|C|7.43|12.94|pc|ma|5|1197|cdToyota
Toyota|Rumion|M|9.79|14.21|pc|ma|7|1462|cdToyota
Toyota|Urban Cruiser Hyryder|U|12.82|20.31|pch|ma|5|1490|cdToyota
Toyota|Innova Hycross|M|19.59|31.99|ph|a|7,8|1987|cdToyota
Toyota|Innova Crysta|M|19.95|27.10|d|m|7,8|2393|cdToyota
Toyota|Urban Cruiser Ebella|U|23.60|23.60|e|a|5||cdToyota
Toyota|Hilux|K|31.99|36.69|d|ma|5|2755|cdToyota
Toyota|Fortuner|U|35.11|50.97|pd|ma|7|2755|cdToyota
Toyota|Fortuner Legender|U|43.35|48.77|d|a|7|2755|cdToyota
Toyota|Camry|S|48.69|48.69|h|a|5|2487|cdToyota
Toyota|Vellfire|M|120|130|h|a|4,7|2487|cdToyota
Toyota|Land Cruiser 300|U|218|225|d|a|5,7|3346|cdToyota
Honda|Amaze|S|7.65|10.00|p|ma|5|1199|cdHonda
Honda|Elevate|U|11.80|18.40|p|ma|5|1498|cdHonda
Honda|City|S|12.00|21.36|ph|ma|5|1498|cdHonda
Honda|Alpha|U|18.99|20.99|e|a|5||cdHonda
Honda|ZR-V|U|50|50|h|a|5|1993|cdHonda
Volkswagen|Virtus|S|10.71|19.20|p|ma|5|1498|cwVW
Volkswagen|Taigun|U|11.00|19.47|p|ma|5|1498|cwVW
Volkswagen|Tayron|U|41.99|47.74|p|a|7|1984|cwVW
Volkswagen|Golf GTI|H|50.91|50.91|p|a|5|1984|cwVW
Skoda|Kylaq|C|7.59|13.09|p|ma|5|999|acSkoda
Skoda|Slavia|S|10.00|18.84|p|ma|5|1498|acSkoda
Skoda|Kushaq|U|10.69|19.19|p|ma|5|1498|acSkoda
Skoda|Kodiaq|U|36.99|46.99|p|a|7|1984|acSkoda
Skoda|Octavia RS|S|56.69|56.69|p|a|5|1984|acSkoda
Skoda|Kodiaq RS|U|66.99|66.99|p|a|7|1984|acSkoda
Renault|Kwid|H|4.53|5.61|p|ma|5|999|acRenault
Renault|Triber|M|5.81|9.00|p|ma|7|999|acRenault
Renault|Kiger|C|5.81|10.40|p|ma|5|999|acRenault
Renault|Duster|U|10.49|19.49|p|ma|5|1332|acRenault
Nissan|Magnite|C|5.69|10.99|pc|ma|5|999|cdNissan
Nissan|Gravite|M|||p|ma|7|999|cdNissan
Nissan|Tekton|U|||p|ma|5|1332|cdNissan
Nissan|X-Trail|U|||p|a|7|1498|cdNissan
MG|Comet EV|H|7.90|7.90|e|a|4||cdMG
MG|Astor|C|9.79|15.30|p|ma|5|1498|cdMG
MG|Hector|U|12.14|20.00|pd|ma|5|1451|cdMG
MG|Windsor EV|U|14.85|19.15|e|a|5||cdMG
MG|ZS EV|U|17.99|17.99|e|a|5||cdMG
MG|Hector Plus|U|||pd|ma|6,7|1451|cwMG
MG|Hector Tomahawk EV|U|20.25|20.25|e|a|5||cwMG
MG|Majestor|U|43.49|45.99|d|a|6,7|1996|cdMG
MG|M9|M|79.95|79.95|e|a|7||cdMG
MG|Cyberster|V|82.50|87.49|e|a|2||cdMG
Citroën|C3|H|||pc|ma|5|1199|c24
Citroën|Aircross|U|||p|ma|5,7|1199|c24
Citroën|Basalt|C|7.99|14.10|p|ma|5|1199|c24
Jeep|Compass|U|||d|ma|5|1956|c24
Jeep|Meridian|U|||d|ma|5,7|1956|c24
Jeep|Wrangler|U|||p|a|5|1995|c24
Jeep|Grand Cherokee|U|||p|a|5|1995|c24
BYD|Atto 3|U|24.99|34.49|e|a|5||cdBYD
BYD|eMAX 7|M|27.90|29.90|e|a|6,7||cdBYD
BYD|Seal|S|41.50|53.65|e|a|5||cdBYD
BYD|Sealion 7|U|41.90|55.90|e|a|5||cdBYD
Mercedes-Benz|GLA|C|51.80|55.00|pd|a|5|1950|cdMerc
Mercedes-Benz|CLA Electric|S|56.50|64.00|e|a|5||cdMerc
Mercedes-Benz|C-Class|S|59.90|65.60|pd|a|5|1993|cdMerc
Mercedes-Benz|GLC|U|77|77|pd|a|5|1999|cdMerc
Mercedes-Benz|E-Class|S|82|96.50|pd|a|5|1999|cdMerc
Mercedes-Benz|AMG A 45 S|H|87|94.80|p|a|5|1991|cdMerc
Mercedes-Benz|AMG C43|S|94.05|94.05|p|a|5|1991|cdMerc
Mercedes-Benz|AMG GLC 43|U|99.85|99.85|p|a|5|1991|cdMerc
Mercedes-Benz|GLE|U|100|117|pd|a|5|2999|cdMerc
Mercedes-Benz|CLE Cabriolet|V|115|115|p|a|4|1999|cdMerc
Mercedes-Benz|EQS Sedan|S|130|148|e|a|5||cdMerc
Mercedes-Benz|AMG CLE 53|P|132|132|p|a|4|2999|cdMerc
Mercedes-Benz|EQS SUV|U|133|148|e|a|7||cdMerc
Mercedes-Benz|GLS|U|138|143|pd|a|7|2999|cdMerc
Mercedes-Benz|V-Class|M|140|140|d|a|6,7|1950|cdMerc
Mercedes-Benz|AMG E 53|S|145|148|h|a|5|2999|cdMerc
Mercedes-Benz|AMG GLE 53|U|152|188|p|a|5|2999|cdMerc
Mercedes-Benz|AMG C 63|S|191|191|h|a|5|1991|cdMerc
Mercedes-Benz|S-Class|S|220|238|pd|a|5|2999|cdMerc
Mercedes-Benz|AMG SL|V|234|234|p|a|4|3982|cdMerc
Mercedes-Benz|Maybach EQS SUV|U|240|265|e|a|5||cdMerc
Mercedes-Benz|AMG EQS|S|245|245|e|a|5||cdMerc
Mercedes-Benz|G-Class|U|255|430|pd|a|5|3982|cdMerc
Mercedes-Benz|Maybach GLS|U|275|410|p|a|4,5|3982|cdMerc
Mercedes-Benz|AMG GT Coupe|P|300|355|p|a|4|3982|cdMerc
Mercedes-Benz|G-Class Electric|U|310|310|e|a|5||cdMerc
Mercedes-Benz|AMG GT 4-Door|S|327|327|p|a|4|3982|cdMerc
Mercedes-Benz|AMG S 63|S|327|380|h|a|5|3982|cdMerc
Mercedes-Benz|Maybach S-Class|S|335|335|p|a|4,5|3982|cdMerc
Mercedes-Benz|Maybach SL 680|V|430|430|p|a|2|3982|cdMerc
BMW|2 Series Gran Coupé|S|45.80|48.90|p|a|5|1499|cdBMW
BMW|X1 LWB|C|49.90|49.90|pd|a|5|1995|cdBMW
BMW|iX1|C|52.40|52.40|e|a|5||cdBMW
BMW|X1|C|52.90|52.90|pd|a|5|1995|cdBMW
BMW|3 Series Long Wheelbase|S|60.60|64.20|pd|a|5|1998|cdBMW
BMW|X3|U|69.90|78.20|pd|a|5|1998|cdBMW
BMW|i4|S|72.50|77.50|e|a|5||cdBMW
BMW|5 Series|S|77|77|p|a|5|1998|cdBMW
BMW|3 Series|S|77.80|77.80|p|a|5|1998|cdBMW
BMW|i5 LWB|S|79.60|79.60|e|a|5||cdBMW
BMW|Z4|V|90.50|95.20|p|a|2|2998|cdBMW
BMW|X5|U|96.90|113|pd|a|5|2998|cdBMW
BMW|M2|P|106|166|p|ma|4|2993|cdBMW
BMW|M440i|P|111|111|p|a|4|2998|cdBMW
BMW|i5|S|120|120|e|a|5||cdBMW
BMW|X7|U|126|139|pd|a|7|2998|cdBMW
BMW|iX|U|140|140|e|a|5||cdBMW
BMW|M4 Competition|P|163|163|p|a|4|2993|cdBMW
BMW|X6|U|178|178|p|a|5|2998|cdBMW
BMW|M4 CS|P|179|179|p|a|4|2993|cdBMW
BMW|7 Series|S|195|195|pd|a|5|2998|cdBMW
BMW|i7|S|195|265|e|a|5||cdBMW
BMW|M5|S|212|212|h|a|5|4395|cdBMW
BMW|M8 Coupé Competition|P|238|238|p|a|4|4395|cdBMW
BMW|XM|U|255|255|h|a|5|4395|cdBMW
Audi|A4|S|||p|a|5|1984|cwQ5
Audi|Q3|C|51.99|55.99|p|a|5|1984|acNew
Audi|A6|S|||p|a|5|1984|cwQ5
Audi|Q5|U|65.55|70.73|p|a|5|1984|cwQ5
Audi|Q7|U|||p|a|7|2995|cwQ5
Volvo|EC40|U|59|59|e|a|5||specd
Volvo|XC60|U|70.90|70.90|p|a|5|1969|specd
Volvo|XC90|U|98.80|98.80|p|a|7|1969|specd
Volvo|EX90|U|||e|a|7||specd
Lexus|ES|S|66.10|91.20|he|a|5|2487|moto
Lexus|NX|U|||h|a|5|2487|moto
Lexus|RX|U|||h|a|5|2487|moto
Lexus|LX|U|||pd|a|5,7|3346|moto
Land Rover|Range Rover Evoque|U|64.86|64.86|pd|a|5|1997|cwGurkha
Land Rover|Discovery Sport|U|65.90|65.90|pd|a|5,7|1997|specd
Land Rover|Defender|U|99|301|pd|a|5,7|1997|specd
Land Rover|Range Rover Sport|U|143|235|pd|a|5|2997|cwGurkha
Land Rover|Range Rover|U|||pd|a|5,7|2997|specd
Porsche|Macan|U|89.65|89.65|p|a|5|1984|cdPorsche
Porsche|Cayenne|U|139|194|p|a|5|2894|cdPorsche
Porsche|Taycan|S|170|270|e|a|4||cdPorsche
Porsche|Panamera|S|171|233|p|a|4|2894|cdPorsche
Porsche|Cayenne Electric|U|176|226|e|a|5||acNew
Porsche|911|P|200|380|p|ma|4|2981|cdPorsche
Mini|Countryman|C|47.50|66.15|pe|a|5|1499|moto
Mini|Cooper S|H|||p|a|4|1998|moto
Mini|Cooper Convertible|V|58.50|58.50|p|a|4|1998|acNew
Lamborghini|Urus SE|U|457|457|h|a|5|3996|mcj
Lamborghini|Temerario|P|587|587|h|a|2|3995|cars24top
Lamborghini|Revuelto|P|889|889|h|a|2|6498|bt
Ferrari|296 GTB|P|540|540|h|a|2|2992|mcj
Ferrari|Purosangue|U|759|759|p|a|4|6496|bt
Ferrari|849 Testarossa|P|1037|1037|h|a|2|3990|bt
Aston Martin|DBX|U|415|415|p|a|5|3982|cwPop
Aston Martin|DB12|P|||p|a|4|3982|cwPop
Aston Martin|Vanquish|P|837|837|p|a|2|5204|mcj
Maserati|Grecale|U|129|129|p|a|5|1995|cwPop
Maserati|GranTurismo|P|225|225|p|a|4|2992|cdSuper
Maserati|MCPura|P|412|512|p|a|2|2992|acNew
Rolls-Royce|Ghost|S|||p|a|5|6749|bt
Rolls-Royce|Cullinan|U|||p|a|5|6749|bt
Rolls-Royce|Spectre|P|750|750|e|a|4||mcj
Rolls-Royce|Phantom|S|1287|1507|p|a|5|6749|bt
Bentley|Bentayga|U|500|500|p|a|5|3996|cdSuper
Bentley|Continental GT|P|523|523|h|a|4|3996|mcj
Bentley|Flying Spur|S|525|525|h|a|5|3996|cdSuper
McLaren|750S|P|591|591|p|a|2|3994|mcj
`;

// Extra facts that appeared in the sources above. Nothing here is filled from memory.
const EXTRA: Record<string, Partial<Car>> = {
  'maruti-suzuki-dzire': { mileage:'24–36 kmpl / km per kg (range across fuels)', power:'69–80 bhp', safety:'Bharat NCAP 5★ (test year not verified)' },
  'maruti-suzuki-swift': { mileage:'24–26 kmpl', power:'69–82 bhp' },
  'maruti-suzuki-baleno': { mileage:'23–34 kmpl / km per kg', power:'69–82 bhp' },
  'maruti-suzuki-brezza': { mileage:'19–21 kmpl', power:'87–109 bhp' },
  'maruti-suzuki-fronx': { mileage:'20–22 kmpl', power:'76–99 bhp' },
  'maruti-suzuki-victoris': { mileage:'19–28 kmpl', power:'87–102 bhp', safety:'Bharat NCAP 5★ (September 2025)' },
  'maruti-suzuki-grand-vitara': { mileage:'19–27 kmpl', power:'87–114 bhp' },
  'maruti-suzuki-alto-k10': { mileage:'24–33 (kmpl / km per kg)', power:'56–68 bhp' },
  'maruti-suzuki-wagon-r': { mileage:'23–34 kmpl / km per kg', power:'56–90 bhp' },
  'maruti-suzuki-ertiga': { mileage:'20–26 kmpl / km per kg', power:'87–102 bhp' },
  'maruti-suzuki-celerio': { mileage:'24–35 kmpl / km per kg', power:'56–66 bhp' },
  'maruti-suzuki-s-presso': { mileage:'24–32 (kmpl / km per kg)', power:'56–68 bhp' },
  'maruti-suzuki-jimny': { mileage:'16 kmpl', power:'103 bhp' },
  'maruti-suzuki-xl6': { mileage:'20–26 kmpl / km per kg', power:'87–102 bhp' },
  'maruti-suzuki-eeco': { mileage:'19–26 kmpl / km per kg', power:'71–81 bhp' },
  'maruti-suzuki-invicto': { mileage:'23 kmpl', power:'186 bhp' },
  'maruti-suzuki-e-vitara': { range:'440–543 km (claimed)', power:'142–172 bhp' },
  'tata-sierra': { power:'158 bhp', safety:'Bharat NCAP 5★ (April 2026)' },
  'tata-punch': { power:'118 bhp', safety:'Bharat NCAP 5★ (test year not verified)' },
  'tata-nexon': { power:'118 bhp', safety:'Bharat NCAP 5★ (test year not verified)' },
  'tata-safari': { power:'168 bhp', safety:'Bharat NCAP 5★ (December 2023)' },
  'tata-harrier': { power:'168 bhp', safety:'Bharat NCAP 5★ (test year not verified)' },
  'tata-curvv': { power:'123 bhp', safety:'Bharat NCAP 5★ (test year not verified)' },
  'tata-altroz': { power:'89 bhp', safety:'Bharat NCAP 5★ (test year not verified)' },
  'tata-tiago': { power:'85 bhp' }, 'tata-aeris': { power:'85 bhp' },
  'tata-punch-ev': { power:'127 bhp', battery:'up to 40 kWh', safety:'Bharat NCAP 5★ (July 2026)' },
  'tata-nexon-ev': { power:'142 bhp', battery:'up to 45 kWh' },
  'tata-tiago-ev': { battery:'up to 24 kWh' },
  'tata-sierra-ev': { power:'235 bhp', battery:'up to 75 kWh' },
  'tata-harrier-ev': { power:'313 bhp', battery:'up to 75 kWh', safety:'Bharat NCAP 5★ (test year not verified)' },
  'tata-curvv-ev': { power:'165 bhp', battery:'up to 55 kWh', safety:'Bharat NCAP 5★ (test year not verified)' },
  'mahindra-xuv-3xo': { mileage:'18–24.7 (kmpl / km per kg)' },
  'mahindra-scorpio-classic': { mileage:'14.44 kmpl' },
  'mahindra-thar-roxx': { mileage:'12.4–15.2 kmpl' },
  'mahindra-bolero': { mileage:'16 kmpl' }, 'mahindra-bolero-neo': { mileage:'16.2–17.3 kmpl' },
  'mahindra-bolero-neo-plus': { mileage:'14 kmpl' },
  'mahindra-be-6': { range:'573–708 km (claimed)', power:'228–282 bhp' },
  'mahindra-xuv400-ev': { range:'375–456 km (claimed)', power:'148 bhp' },
  'mahindra-xev-9s': { range:'521–679 km (claimed)', power:'228–282 bhp' },
  'mahindra-xuv-3xo-ev': { range:'456 km (claimed)', power:'148 bhp' },
  'mahindra-xev-9e': { range:'626–676 km (claimed)', power:'241–282 bhp' },
  'hyundai-venue': { safety:'Bharat NCAP 5★ (March 2026)' },
  'kia-seltos': { safety:'Bharat NCAP 5★ (March 2026)' },
  'kia-syros': { safety:'Bharat NCAP 5★ (test year not verified)' },
  'kia-carens-clavis-ev': { range:'404–490 km (claimed, March 2026 data)' },
  'renault-duster': { safety:'Bharat NCAP 5★ (April 2026)' },
  'nissan-magnite': { safety:'Global NCAP 5★ (July 2025)', boot:'336 litres' },
  'mg-hector': { power:'141 bhp', mileage:'12.3–13.8 kmpl' },
  'mg-astor': { power:'108 bhp', mileage:'14.8–15.4 kmpl' },
  'mg-windsor-ev': { power:'134 bhp', battery:'up to 52.9 kWh', range:'332–449 km (claimed)' },
  'mg-comet-ev': { range:'230 km (claimed)' }, 'mg-zs-ev': { range:'461 km (claimed)' },
  'mg-majestor': { power:'212 bhp' },
  'mg-cyberster': { power:'503 bhp', battery:'77 kWh', range:'580 km (claimed)' },
  'mg-m9': { range:'548 km (claimed)' },
  'byd-atto-3': { power:'201 bhp', battery:'up to 60.48 kWh', range:'up to 521 km (claimed)' },
  'byd-seal': { power:'up to 523 bhp', battery:'up to 82.56 kWh', range:'up to 650 km (claimed)' },
  'byd-sealion-7': { battery:'82.56 kWh', range:'up to 567 km (claimed)' },
  'byd-emax-7': { power:'201 bhp', battery:'up to 71.8 kWh' },
  'volkswagen-virtus': { power:'up to 148 bhp' },
  'volkswagen-taigun': { mileage:'18.85–19.98 kmpl (ARAI)' },
};
const WIKI: Record<string,string> = {
  'maruti-suzuki-s-presso':'Suzuki S-Presso','maruti-suzuki-alto-k10':'Suzuki Alto','maruti-suzuki-celerio':'Suzuki Celerio','maruti-suzuki-wagon-r':'Suzuki Wagon R','maruti-suzuki-eeco':'Maruti Suzuki Eeco','maruti-suzuki-swift':'Suzuki Swift','maruti-suzuki-baleno':'Suzuki Baleno (2015)','maruti-suzuki-dzire':'Suzuki Dzire','maruti-suzuki-fronx':'Suzuki Fronx','maruti-suzuki-brezza':'Suzuki Brezza','maruti-suzuki-ertiga':'Suzuki Ertiga','maruti-suzuki-victoris':'Suzuki Victoris','maruti-suzuki-grand-vitara':'Suzuki Grand Vitara','maruti-suzuki-xl6':'Suzuki XL6','maruti-suzuki-jimny':'Suzuki Jimny','maruti-suzuki-e-vitara':'Suzuki e Vitara','tata-tiago-ev':'Tata Tiago','tata-punch-ev':'Tata Punch','tata-nexon-ev':'Tata Nexon','tata-sierra-ev':'Tata Sierra','tata-harrier-ev':'Tata Harrier','tata-curvv-ev':'Tata Curvv','mahindra-thar-roxx':'Mahindra Thar','mahindra-scorpio-classic':'Mahindra Scorpio','mahindra-xuv-3xo':'Mahindra XUV 3XO','mahindra-xuv-7xo':'Mahindra XUV700','mahindra-be-6':'Mahindra BE 6','mahindra-xev-9e':'Mahindra XEV 9e','force-gurkha':'Force Gurkha','hyundai-grand-i10-nios':'Hyundai i10','hyundai-creta-electric':'Hyundai Creta','citroen-c3':'Citroën C3','citroen-aircross':'Citroën C3 Aircross','citroen-basalt':'Citroën Basalt','mg-zs-ev':'MG ZS','mg-astor':'MG ZS','mg-cyberster':'MG Cyberster','byd-seal':'BYD Seal','byd-emax-7':'BYD M6','mercedes-benz-g-class':'Mercedes-Benz G-Class','land-rover-defender':'Land Rover Defender','porsche-911':'Porsche 911','mini-countryman':'Mini Countryman','mini-cooper-s':'Mini Hatch','mini-cooper-convertible':'Mini Convertible','volvo-ec40':'Volvo C40','toyota-fortuner-legender':'Toyota Fortuner','toyota-innova-hycross':'Toyota Innova','toyota-innova-crysta':'Toyota Innova','lamborghini-urus-se':'Lamborghini Urus',
};
const LAUNCHED: Record<string,string> = {
  'honda-alpha':'2 Dec 2026','hyundai-bayon':'late 2026','mg-hector-tomahawk-ev':'late 2026','bmw-7-series':'Sep 2026','audi-q3':'2026','tata-sierra-ev':'2026','tata-sierra':'2025–26','volkswagen-tayron':'2026','porsche-cayenne-electric':'2026',
};
export const BEST_SELLERS = ['maruti-suzuki-dzire','maruti-suzuki-swift','maruti-suzuki-wagon-r','maruti-suzuki-ertiga','tata-nexon','mahindra-scorpio-n'];

export const CARS: Car[] = RAW.trim().split('\n').map(line => {
  const [brand,name,b,min,max,f,t,seats,cc,src] = line.split('|');
  const id = `${slug(brand)}-${slug(name)}`;
  const wb = brand === 'Maruti Suzuki' ? 'Suzuki' : brand === 'Mercedes-Benz' ? 'Mercedes-Benz' : brand;
  return {
    id, brand, name, body: BODY[b as keyof typeof BODY],
    min: min ? +min : null, max: max ? +max : null,
    fuels: [...f].map(x => FUEL[x as keyof typeof FUEL]),
    trans: [...t].map(x => x === 'm' ? 'Manual' : 'Automatic'),
    seats: seats.split(',').map(Number), cc: cc ? +cc : null, src,
    wiki: WIKI[id] ?? `${wb} ${name}`, launched: LAUNCHED[id], ...EXTRA[id],
  };
});

export const ARCHIVE = [
  { brand:'Hyundai', name:'Tucson', when:'Reported discontinued 11 November 2025', url:'https://www.autocarindia.com/cars/hyundai/about:blank' },
];

// src/data/items.ts
import { Money, moneyFromDollars, type MoneyStr } from '../core/bigMoney';
import { PHOTO_ASSETS } from './media';
import type { CollectionCategory } from '../types/game';

export interface LuxuryVehicleSpec {
  catalogId: string;
  name: string;
  subtitleRu: string;
  subtitleEn: string;
  price: MoneyStr;
  imageUrl: string;
  fallbackImageUrl?: string;
}

export interface IslandSpec {
  catalogId: string;
  nameRu: string;
  nameEn: string;
  regionRu: string;
  regionEn: string;
  price: MoneyStr;
  maxYachtSlots: number;
  imageUrl: string;
  fallbackImageUrl?: string;
}

export interface CollectionItemSpec {
  catalogId: string;
  category: CollectionCategory;
  nameRu: string;
  nameEn: string;
  eraOrSeries: string;
  priceUsd: MoneyStr;
  etrPrice?: number;
  imageUrl: string;
  fallbackImageUrl?: string;
}

export const LUXURY_RESALE_RATIO = 0.75;

export const LUXURY_CARS: LuxuryVehicleSpec[] = [
  { catalogId: 'car_01', name: 'Toyota Camry 3.5', subtitleRu: 'Бизнес-седан', subtitleEn: 'Business Sedan', price: moneyFromDollars(42_000n), imageUrl: PHOTO_ASSETS.car_camry.src, fallbackImageUrl: PHOTO_ASSETS.car_camry.fallback },
  { catalogId: 'car_02', name: 'BMW M4 Competition', subtitleRu: 'Спорткупе', subtitleEn: 'Sport Coupe', price: moneyFromDollars(98_000n), imageUrl: PHOTO_ASSETS.car_bmw_m4.src, fallbackImageUrl: PHOTO_ASSETS.car_bmw_m4.fallback },
  { catalogId: 'car_03', name: 'Toyota Supra MK4 (A80)', subtitleRu: 'Легенда JDM', subtitleEn: 'JDM Legend', price: moneyFromDollars(145_000n), imageUrl: PHOTO_ASSETS.car_supra.src, fallbackImageUrl: PHOTO_ASSETS.car_supra.fallback },
  { catalogId: 'car_04', name: 'Nissan Skyline GT-R R34', subtitleRu: 'Коллекционный JDM', subtitleEn: 'Collector JDM', price: moneyFromDollars(235_000n), imageUrl: PHOTO_ASSETS.car_skyline_r34.src, fallbackImageUrl: PHOTO_ASSETS.car_skyline_r34.fallback },
  { catalogId: 'car_05', name: 'Mercedes-AMG G 63', subtitleRu: 'Внедорожник V8', subtitleEn: 'Luxury V8 SUV', price: moneyFromDollars(260_000n), imageUrl: PHOTO_ASSETS.car_g63.src, fallbackImageUrl: PHOTO_ASSETS.car_g63.fallback },
  { catalogId: 'car_06', name: 'Porsche 911 Turbo S', subtitleRu: 'Суперкар', subtitleEn: 'Supercar', price: moneyFromDollars(310_000n), imageUrl: PHOTO_ASSETS.car_porsche_911.src, fallbackImageUrl: PHOTO_ASSETS.car_porsche_911.fallback },
  { catalogId: 'car_07', name: 'Lamborghini Huracán STO', subtitleRu: 'Трековый V10', subtitleEn: 'Track V10', price: moneyFromDollars(440_000n), imageUrl: PHOTO_ASSETS.car_huracan.src, fallbackImageUrl: PHOTO_ASSETS.car_huracan.fallback },
  { catalogId: 'car_08', name: 'Ferrari SF90 Stradale', subtitleRu: 'Гибридный суперкар', subtitleEn: 'Hybrid Supercar', price: moneyFromDollars(680_000n), imageUrl: PHOTO_ASSETS.car_ferrari_sf90.src, fallbackImageUrl: PHOTO_ASSETS.car_ferrari_sf90.fallback },
  { catalogId: 'car_09', name: 'Rolls-Royce Phantom VIII', subtitleRu: 'Представительский', subtitleEn: 'Ultra Luxury', price: moneyFromDollars(920_000n), imageUrl: PHOTO_ASSETS.car_phantom.src, fallbackImageUrl: PHOTO_ASSETS.car_phantom.fallback },
  { catalogId: 'car_10', name: 'McLaren P1 GTR', subtitleRu: 'Лимитированная серия', subtitleEn: 'Limited Track', price: moneyFromDollars(2_900_000n), imageUrl: PHOTO_ASSETS.car_mclaren_p1.src, fallbackImageUrl: PHOTO_ASSETS.car_mclaren_p1.fallback },
  { catalogId: 'car_11', name: 'Bugatti Chiron Pur Sport', subtitleRu: 'Гиперкар W16', subtitleEn: 'W16 Hypercar', price: moneyFromDollars(4_400_000n), imageUrl: PHOTO_ASSETS.car_bugatti_chiron.src, fallbackImageUrl: PHOTO_ASSETS.car_bugatti_chiron.fallback },
  { catalogId: 'car_12', name: 'Koenigsegg Jesko Absolut', subtitleRu: 'Рекордсмен скорости', subtitleEn: 'Speed Record', price: moneyFromDollars(6_800_000n), imageUrl: PHOTO_ASSETS.car_jesko.src, fallbackImageUrl: PHOTO_ASSETS.car_jesko.fallback },
  { catalogId: 'car_13', name: 'Pagani Zonda R', subtitleRu: 'Штучный экземпляр', subtitleEn: 'Bespoke Hypercar', price: moneyFromDollars(18_500_000n), imageUrl: PHOTO_ASSETS.car_pagani.src, fallbackImageUrl: PHOTO_ASSETS.car_pagani.fallback },
  { catalogId: 'car_14', name: 'Rolls-Royce Boat Tail', subtitleRu: 'Уникальный заказ (1 из 3)', subtitleEn: 'Coachbuilt 1-of-3', price: moneyFromDollars(29_000_000n), imageUrl: PHOTO_ASSETS.car_boat_tail.src, fallbackImageUrl: PHOTO_ASSETS.car_boat_tail.fallback },
];

export const LUXURY_AIRCRAFTS: LuxuryVehicleSpec[] = [
  { catalogId: 'air_01', name: 'Robinson R66 Turbine', subtitleRu: 'Лёгкий вертолёт', subtitleEn: 'Light Helicopter', price: moneyFromDollars(1_250_000n), imageUrl: PHOTO_ASSETS.air_r66.src, fallbackImageUrl: PHOTO_ASSETS.air_r66.fallback },
  { catalogId: 'air_02', name: 'Airbus H145 VIP', subtitleRu: 'Бизнес-вертолёт', subtitleEn: 'VIP Helicopter', price: moneyFromDollars(11_500_000n), imageUrl: PHOTO_ASSETS.air_h145.src, fallbackImageUrl: PHOTO_ASSETS.air_h145.fallback },
  { catalogId: 'air_03', name: 'Cessna Citation M2', subtitleRu: 'Лёгкий бизнес-джет', subtitleEn: 'Light Business Jet', price: moneyFromDollars(6_400_000n), imageUrl: PHOTO_ASSETS.air_cessna.src, fallbackImageUrl: PHOTO_ASSETS.air_cessna.fallback },
  { catalogId: 'air_04', name: 'Bombardier Challenger 350', subtitleRu: 'Среднемагистральный джет', subtitleEn: 'Super Midsize Jet', price: moneyFromDollars(28_000_000n), imageUrl: PHOTO_ASSETS.air_challenger.src, fallbackImageUrl: PHOTO_ASSETS.air_challenger.fallback },
  { catalogId: 'air_05', name: 'Gulfstream G700', subtitleRu: 'Флагманский бизнес-джет', subtitleEn: 'Flagship Private Jet', price: moneyFromDollars(82_000_000n), imageUrl: PHOTO_ASSETS.air_g700.src, fallbackImageUrl: PHOTO_ASSETS.air_g700.fallback },
  { catalogId: 'air_06', name: 'Bombardier Global 8000', subtitleRu: 'Сверхдальний джет', subtitleEn: 'Ultra Long Range', price: moneyFromDollars(96_000_000n), imageUrl: PHOTO_ASSETS.air_global8000.src, fallbackImageUrl: PHOTO_ASSETS.air_global8000.fallback },
  { catalogId: 'air_07', name: 'Boeing BBJ 787 Dreamliner', subtitleRu: 'Личный авиалайнер', subtitleEn: 'Private Airliner', price: moneyFromDollars(340_000_000n), imageUrl: PHOTO_ASSETS.air_boeing787.src, fallbackImageUrl: PHOTO_ASSETS.air_boeing787.fallback },
  { catalogId: 'air_08', name: 'Airbus A380 Flying Palace', subtitleRu: 'Двухпалубный дворец', subtitleEn: 'Double-Deck Palace', price: moneyFromDollars(680_000_000n), imageUrl: PHOTO_ASSETS.air_a380.src, fallbackImageUrl: PHOTO_ASSETS.air_a380.fallback },
];

export const LUXURY_YACHTS: LuxuryVehicleSpec[] = [
  { catalogId: 'ych_01', name: 'Riva Aquarama Classic', subtitleRu: 'Легендарный катер 9 м', subtitleEn: '9m Wooden Runabout', price: moneyFromDollars(850_000n), imageUrl: PHOTO_ASSETS.yacht_riva.src, fallbackImageUrl: PHOTO_ASSETS.yacht_riva.fallback },
  { catalogId: 'ych_02', name: 'Sunseeker 88 Yacht', subtitleRu: 'Спортивная яхта 26 м', subtitleEn: '26m Sport Yacht', price: moneyFromDollars(4_800_000n), imageUrl: PHOTO_ASSETS.yacht_sunseeker.src, fallbackImageUrl: PHOTO_ASSETS.yacht_sunseeker.fallback },
  { catalogId: 'ych_03', name: 'Azimut Grande 36M', subtitleRu: 'Моторная яхта 36 м', subtitleEn: '36m Motor Yacht', price: moneyFromDollars(19_500_000n), imageUrl: PHOTO_ASSETS.yacht_azimut.src, fallbackImageUrl: PHOTO_ASSETS.yacht_azimut.fallback },
  { catalogId: 'ych_04', name: 'Benetti B.Now 50M Oasis', subtitleRu: 'Суперъяхта 50 м', subtitleEn: '50m Superyacht', price: moneyFromDollars(58_000_000n), imageUrl: PHOTO_ASSETS.yacht_benetti.src, fallbackImageUrl: PHOTO_ASSETS.yacht_benetti.fallback },
  { catalogId: 'ych_05', name: 'Lürssen Nord 142M', subtitleRu: 'Экспедиционная мегаяхта', subtitleEn: '142m Megayacht', price: moneyFromDollars(360_000_000n), imageUrl: PHOTO_ASSETS.yacht_nord.src, fallbackImageUrl: PHOTO_ASSETS.yacht_nord.fallback },
  { catalogId: 'ych_06', name: 'Eclipse (162M)', subtitleRu: '2 вертолётные площадки', subtitleEn: 'Dual Helipad Gigayacht', price: moneyFromDollars(950_000_000n), imageUrl: PHOTO_ASSETS.yacht_eclipse.src, fallbackImageUrl: PHOTO_ASSETS.yacht_eclipse.fallback },
  { catalogId: 'ych_07', name: 'History Supreme Gold', subtitleRu: 'Корпус из платины и золота', subtitleEn: 'Platinum & Gold Hull', price: moneyFromDollars(4_800_000_000n), imageUrl: PHOTO_ASSETS.yacht_gold.src, fallbackImageUrl: PHOTO_ASSETS.yacht_gold.fallback },
];

export const LUXURY_ISLANDS: IslandSpec[] = [
  { catalogId: 'isl_01', nameRu: 'Атолл Коралловый', nameEn: 'Coral Atoll', regionRu: 'Белиз', regionEn: 'Belize', price: moneyFromDollars(14_000_000n), maxYachtSlots: 1, imageUrl: PHOTO_ASSETS.island_atoll.src, fallbackImageUrl: PHOTO_ASSETS.island_atoll.fallback },
  { catalogId: 'isl_02', nameRu: 'Остров Эксума', nameEn: 'Exuma Private Cay', regionRu: 'Багамы', regionEn: 'Bahamas', price: moneyFromDollars(52_000_000n), maxYachtSlots: 2, imageUrl: PHOTO_ASSETS.island_bahamas.src, fallbackImageUrl: PHOTO_ASSETS.island_bahamas.fallback },
  { catalogId: 'isl_03', nameRu: 'Остров Ла-Диг', nameEn: 'La Digue Cove', regionRu: 'Сейшелы', regionEn: 'Seychelles', price: moneyFromDollars(185_000_000n), maxYachtSlots: 3, imageUrl: PHOTO_ASSETS.island_seychelles.src, fallbackImageUrl: PHOTO_ASSETS.island_seychelles.fallback },
  { catalogId: 'isl_04', nameRu: 'Лагуна Бора-Бора', nameEn: 'Bora Bora Lagoon', regionRu: 'Французская Полинезия', regionEn: 'French Polynesia', price: moneyFromDollars(740_000_000n), maxYachtSlots: 4, imageUrl: PHOTO_ASSETS.island_borabora.src, fallbackImageUrl: PHOTO_ASSETS.island_borabora.fallback },
  { catalogId: 'isl_05', nameRu: 'Мальдивский Резорт', nameEn: 'Maldives Sovereign Isle', regionRu: 'Индийский океан', regionEn: 'Indian Ocean', price: moneyFromDollars(2_900_000_000n), maxYachtSlots: 6, imageUrl: PHOTO_ASSETS.island_maldives.src, fallbackImageUrl: PHOTO_ASSETS.island_maldives.fallback },
];

export const COLLECTION_CATEGORIES: Array<{
  id: CollectionCategory;
  nameRu: string;
  nameEn: string;
  isCrypto?: boolean;
}> = [
  { id: 'coins', nameRu: 'Монеты', nameEn: 'Coins' },
  { id: 'paintings', nameRu: 'Картины', nameEn: 'Paintings' },
  { id: 'jewels', nameRu: 'Драгоценности', nameEn: 'Jewels' },
  { id: 'stamps', nameRu: 'Марки', nameEn: 'Stamps' },
  { id: 'unique', nameRu: 'Уникальные', nameEn: 'Unique Items' },
  { id: 'nft', nameRu: 'NFT (за ETH)', nameEn: 'NFT (ETH)', isCrypto: true },
];

export const COLLECTION_CATALOG: CollectionItemSpec[] = [
  // Монеты
  { catalogId: 'col_c1', category: 'coins', nameRu: 'Античный статер Лидии', nameEn: 'Lydian Electrum Stater', eraOrSeries: '600 г. до н.э.', priceUsd: moneyFromDollars(120_000n), imageUrl: PHOTO_ASSETS.col_aureus.src, fallbackImageUrl: PHOTO_ASSETS.col_aureus.fallback },
  { catalogId: 'col_c2', category: 'coins', nameRu: 'Римский золотой ауреус', nameEn: 'Roman Gold Aureus', eraOrSeries: '193 г. н.э.', priceUsd: moneyFromDollars(480_000n), imageUrl: PHOTO_ASSETS.col_aureus.src, fallbackImageUrl: PHOTO_ASSETS.col_aureus.fallback },
  { catalogId: 'col_c3', category: 'coins', nameRu: 'Дублон Брашера 1787', nameEn: 'Brasher Doubloon 1787', eraOrSeries: '1787', priceUsd: moneyFromDollars(1_950_000n), imageUrl: PHOTO_ASSETS.col_eagle_1933.src, fallbackImageUrl: PHOTO_ASSETS.col_eagle_1933.fallback },
  { catalogId: 'col_c4', category: 'coins', nameRu: 'Серебряный доллар 1794', nameEn: 'Flowing Hair Dollar 1794', eraOrSeries: '1794', priceUsd: moneyFromDollars(12_500_000n), imageUrl: PHOTO_ASSETS.col_aureus.src, fallbackImageUrl: PHOTO_ASSETS.col_aureus.fallback },
  { catalogId: 'col_c5', category: 'coins', nameRu: 'Двойной Орёл 1933', nameEn: '1933 Double Eagle', eraOrSeries: '1933', priceUsd: moneyFromDollars(24_000_000n), imageUrl: PHOTO_ASSETS.col_eagle_1933.src, fallbackImageUrl: PHOTO_ASSETS.col_eagle_1933.fallback },
  { catalogId: 'col_c6', category: 'coins', nameRu: 'Золотой суверен Эдуарда VIII', nameEn: 'Edward VIII Sovereign', eraOrSeries: '1937', priceUsd: moneyFromDollars(85_000_000n), imageUrl: PHOTO_ASSETS.col_eagle_1933.src, fallbackImageUrl: PHOTO_ASSETS.col_eagle_1933.fallback },

  // Картины
  { catalogId: 'col_p1', category: 'paintings', nameRu: 'Впечатление. Восход солнца', nameEn: 'Impression, Sunrise', eraOrSeries: 'Клод Моне', priceUsd: moneyFromDollars(3_400_000n), imageUrl: PHOTO_ASSETS.col_starry_night.src, fallbackImageUrl: PHOTO_ASSETS.col_starry_night.fallback },
  { catalogId: 'col_p2', category: 'paintings', nameRu: 'Подсолнухи (Ван Гог)', nameEn: 'Sunflowers (Van Gogh)', eraOrSeries: '1888', priceUsd: moneyFromDollars(14_000_000n), imageUrl: PHOTO_ASSETS.col_starry_night.src, fallbackImageUrl: PHOTO_ASSETS.col_starry_night.fallback },
  { catalogId: 'col_p3', category: 'paintings', nameRu: 'Крик (Эдвард Мунк)', nameEn: 'The Scream (Edvard Munch)', eraOrSeries: '1893', priceUsd: moneyFromDollars(68_000_000n), imageUrl: PHOTO_ASSETS.col_scream.src, fallbackImageUrl: PHOTO_ASSETS.col_scream.fallback },
  { catalogId: 'col_p4', category: 'paintings', nameRu: 'Звёздная ночь (Ван Гог)', nameEn: 'The Starry Night', eraOrSeries: '1889', priceUsd: moneyFromDollars(190_000_000n), imageUrl: PHOTO_ASSETS.col_starry_night.src, fallbackImageUrl: PHOTO_ASSETS.col_starry_night.fallback },
  { catalogId: 'col_p5', category: 'paintings', nameRu: 'Спаситель мира (Да Винчи)', nameEn: 'Salvator Mundi (Da Vinci)', eraOrSeries: 'ок. 1500', priceUsd: moneyFromDollars(460_000_000n), imageUrl: PHOTO_ASSETS.col_salvator.src, fallbackImageUrl: PHOTO_ASSETS.col_salvator.fallback },
  { catalogId: 'col_p6', category: 'paintings', nameRu: 'Мона Лиза (Джоконда)', nameEn: 'Mona Lisa (Louvre)', eraOrSeries: 'Леонардо да Винчи', priceUsd: moneyFromDollars(1_250_000_000n), imageUrl: PHOTO_ASSETS.col_mona_lisa.src, fallbackImageUrl: PHOTO_ASSETS.col_mona_lisa.fallback },

  // Драгоценности
  { catalogId: 'col_j1', category: 'jewels', nameRu: 'Колумбийский изумруд', nameEn: 'Colombian Emerald', eraOrSeries: '24 карата AAA+', priceUsd: moneyFromDollars(2_200_000n), imageUrl: PHOTO_ASSETS.col_emerald.src, fallbackImageUrl: PHOTO_ASSETS.col_emerald.fallback },
  { catalogId: 'col_j2', category: 'jewels', nameRu: 'Кашмирский сапфир', nameEn: 'Kashmir Sapphire', eraOrSeries: '1889', priceUsd: moneyFromDollars(11_800_000n), imageUrl: PHOTO_ASSETS.col_hope_diamond.src, fallbackImageUrl: PHOTO_ASSETS.col_hope_diamond.fallback },
  { catalogId: 'col_j3', category: 'jewels', nameRu: 'Рубин Sunrise (Бирма)', nameEn: 'Sunrise Ruby', eraOrSeries: '25.59 карат', priceUsd: moneyFromDollars(38_000_000n), imageUrl: PHOTO_ASSETS.col_pink_star.src, fallbackImageUrl: PHOTO_ASSETS.col_pink_star.fallback },
  { catalogId: 'col_j4', category: 'jewels', nameRu: 'Бриллиант «Розовая звезда»', nameEn: 'The Pink Star Diamond', eraOrSeries: '59.6 карат', priceUsd: moneyFromDollars(95_000_000n), imageUrl: PHOTO_ASSETS.col_pink_star.src, fallbackImageUrl: PHOTO_ASSETS.col_pink_star.fallback },
  { catalogId: 'col_j5', category: 'jewels', nameRu: 'Алмаз Хоупа (Hope Diamond)', nameEn: 'The Hope Diamond', eraOrSeries: '45.52 карата', priceUsd: moneyFromDollars(280_000_000n), imageUrl: PHOTO_ASSETS.col_hope_diamond.src, fallbackImageUrl: PHOTO_ASSETS.col_hope_diamond.fallback },
  { catalogId: 'col_j6', category: 'jewels', nameRu: 'Алмаз Куллинан I', nameEn: 'Cullinan I Diamond', eraOrSeries: '530.2 карат', priceUsd: moneyFromDollars(820_000_000n), imageUrl: PHOTO_ASSETS.col_hope_diamond.src, fallbackImageUrl: PHOTO_ASSETS.col_hope_diamond.fallback },

  // Марки
  { catalogId: 'col_s1', category: 'stamps', nameRu: 'Чёрный пенни (1840)', nameEn: 'Penny Black (1840)', eraOrSeries: 'Великобритания', priceUsd: moneyFromDollars(350_000n), imageUrl: PHOTO_ASSETS.col_penny_black.src, fallbackImageUrl: PHOTO_ASSETS.col_penny_black.fallback },
  { catalogId: 'col_s2', category: 'stamps', nameRu: 'Перевёрнутая Дженни', nameEn: 'Inverted Jenny (1918)', eraOrSeries: 'Авиапочта США', priceUsd: moneyFromDollars(2_400_000n), imageUrl: PHOTO_ASSETS.col_inverted_jenny.src, fallbackImageUrl: PHOTO_ASSETS.col_inverted_jenny.fallback },
  { catalogId: 'col_s3', category: 'stamps', nameRu: 'Голубой Маврикий (1847)', nameEn: 'Blue Mauritius (1847)', eraOrSeries: 'Post Office 2d', priceUsd: moneyFromDollars(6_500_000n), imageUrl: PHOTO_ASSETS.col_blue_mauritius.src, fallbackImageUrl: PHOTO_ASSETS.col_blue_mauritius.fallback },
  { catalogId: 'col_s4', category: 'stamps', nameRu: 'Жёлтый трискиллинг', nameEn: 'Treskilling Yellow', eraOrSeries: 'Швеция 1855', priceUsd: moneyFromDollars(14_200_000n), imageUrl: PHOTO_ASSETS.col_penny_black.src, fallbackImageUrl: PHOTO_ASSETS.col_penny_black.fallback },
  { catalogId: 'col_s5', category: 'stamps', nameRu: 'Британская Гвиана 1¢', nameEn: 'British Guiana 1c Magenta', eraOrSeries: '1856 (1 в мире)', priceUsd: moneyFromDollars(32_000_000n), imageUrl: PHOTO_ASSETS.col_blue_mauritius.src, fallbackImageUrl: PHOTO_ASSETS.col_blue_mauritius.fallback },

  // Уникальные артефакты
  { catalogId: 'col_u1', category: 'unique', nameRu: 'Скрипка Страдивари 1715', nameEn: 'Stradivarius Violin 1715', eraOrSeries: 'Кремона', priceUsd: moneyFromDollars(18_000_000n), imageUrl: PHOTO_ASSETS.col_stradivarius.src, fallbackImageUrl: PHOTO_ASSETS.col_stradivarius.fallback },
  { catalogId: 'col_u2', category: 'unique', nameRu: 'Скелет T-Rex «Стэн»', nameEn: 'T-Rex Skeleton "Stan"', eraOrSeries: 'Меловой период', priceUsd: moneyFromDollars(42_000_000n), imageUrl: PHOTO_ASSETS.col_trex.src, fallbackImageUrl: PHOTO_ASSETS.col_trex.fallback },
  { catalogId: 'col_u3', category: 'unique', nameRu: 'Лестерский кодекс Да Винчи', nameEn: 'Codex Leicester', eraOrSeries: 'Рукопись 1508', priceUsd: moneyFromDollars(95_000_000n), imageUrl: PHOTO_ASSETS.col_salvator.src, fallbackImageUrl: PHOTO_ASSETS.col_salvator.fallback },
  { catalogId: 'col_u4', category: 'unique', nameRu: 'Лунный модуль Apollo', nameEn: 'Apollo Lunar Module', eraOrSeries: 'NASA 1969', priceUsd: moneyFromDollars(260_000_000n), imageUrl: PHOTO_ASSETS.col_apollo.src, fallbackImageUrl: PHOTO_ASSETS.col_apollo.fallback },
  { catalogId: 'col_u5', category: 'unique', nameRu: 'Железный метеорит', nameEn: 'Deep Space Iron Meteorite', eraOrSeries: 'Космос', priceUsd: moneyFromDollars(1_400_000_000n), imageUrl: PHOTO_ASSETS.col_meteorite.src, fallbackImageUrl: PHOTO_ASSETS.col_meteorite.fallback },
  { catalogId: 'col_u6', category: 'unique', nameRu: 'Королевский архив мира', nameEn: 'Sovereign World Vault Key', eraOrSeries: 'Артефакт #001', priceUsd: moneyFromDollars(12_000_000_000n), imageUrl: PHOTO_ASSETS.col_hope_diamond.src, fallbackImageUrl: PHOTO_ASSETS.col_hope_diamond.fallback },

  // NFT (за Ethereum ETH)
  { catalogId: 'col_n1', category: 'nft', nameRu: 'CryptoPunk #5822', nameEn: 'CryptoPunk #5822', eraOrSeries: 'Alien Gen-1', priceUsd: Money.zero, etrPrice: 120, imageUrl: PHOTO_ASSETS.col_nft_cyber.src, fallbackImageUrl: PHOTO_ASSETS.col_nft_cyber.fallback },
  { catalogId: 'col_n2', category: 'nft', nameRu: 'Bored Ape #8817', nameEn: 'Bored Ape #8817', eraOrSeries: 'Solid Gold Fur', priceUsd: Money.zero, etrPrice: 650, imageUrl: PHOTO_ASSETS.col_nft_cyber.src, fallbackImageUrl: PHOTO_ASSETS.col_nft_cyber.fallback },
  { catalogId: 'col_n3', category: 'nft', nameRu: 'Beeple: Everydays', nameEn: 'Beeple: First 5000 Days', eraOrSeries: '1/1 Masterpiece', priceUsd: Money.zero, etrPrice: 2_800, imageUrl: PHOTO_ASSETS.col_nft_cyber.src, fallbackImageUrl: PHOTO_ASSETS.col_nft_cyber.fallback },
  { catalogId: 'col_n4', category: 'nft', nameRu: 'Pak: The Merge', nameEn: 'Pak: The Merge', eraOrSeries: 'Record Sale', priceUsd: Money.zero, etrPrice: 14_000, imageUrl: PHOTO_ASSETS.col_nft_cyber.src, fallbackImageUrl: PHOTO_ASSETS.col_nft_cyber.fallback },
  { catalogId: 'col_n5', category: 'nft', nameRu: 'Autoglyph #001', nameEn: 'Autoglyph #001', eraOrSeries: 'On-Chain Genesis', priceUsd: Money.zero, etrPrice: 85_000, imageUrl: PHOTO_ASSETS.col_nft_cyber.src, fallbackImageUrl: PHOTO_ASSETS.col_nft_cyber.fallback },
  { catalogId: 'col_n6', category: 'nft', nameRu: 'Ethereum Genesis Block', nameEn: 'Ethereum Genesis Block', eraOrSeries: 'Sovereign 1/1', priceUsd: Money.zero, etrPrice: 450_000, imageUrl: PHOTO_ASSETS.col_nft_cyber.src, fallbackImageUrl: PHOTO_ASSETS.col_nft_cyber.fallback },
];

export function getGarageExpandCost(currentCapacity: number): MoneyStr {
  return Money.mulRatio(moneyFromDollars(55_000n), Math.pow(1.42, Math.max(0, currentCapacity - 2)));
}

export function getHangarExpandCost(currentCapacity: number): MoneyStr {
  return Money.mulRatio(moneyFromDollars(2_400_000n), Math.pow(1.55, Math.max(0, currentCapacity - 1)));
}

export const RESIDENCE_PURCHASE_COST = moneyFromDollars(500_000_000n);

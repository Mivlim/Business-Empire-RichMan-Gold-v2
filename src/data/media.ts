// src/data/media.ts
import type { BusinessType } from '../types/game';

export interface MediaAsset {
  src: string;
  fallback?: string;
}

export function getBrandLogo(domain: string): MediaAsset {
  return {
    src: `https://logoapi.sh/${domain}`,
    fallback: `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
  };
}

export function getCryptoIcon(code: string, domain: string): MediaAsset {
  return {
    src: `https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/color/${code.toLowerCase()}.svg`,
    fallback: `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
  };
}

export const PHOTO_ASSETS = {
  car_camry: {
    src: 'https://www.kbb.com/wp-content/uploads/2025/02/2025-toyota-camry-exterior.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-Pg7K5q7fX3lbPB4RhkaEbgzl9_B9NnChsRKLrqX5Zgy6EPwwa22Npv8f&s=10',
  },
  car_bmw_m4: {
    src: 'https://www.topgear.com/sites/default/files/2024/10/1-BMW-M4-review-2024-UK.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxRIyffzURr9e3LOGBXyU18i9HDfv0XMHK95_PgiE3hoJxfyqs47xlAh07&s=10',
  },
  car_supra: {
    src: 'https://cdn.rmsothebys.com/f/f/4/e/7/c/ff4e7c3e13117ba06cc5d75739c9a3f7f403a3ea.webp',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKMrnBpvMnjHQ7j7f3KyNsdJMC7huT_lNU7YpWHOKhsGU30_Nl_iV9DaUJ&s=10',
  },
  car_skyline_r34: {
    src: 'https://images.squarespace-cdn.com/content/v1/5e7918a4b1051f6e49dcfdb1/1708122804921-M6AY0UJ28KKBJFZ7R5OY/signal+R34.jpeg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtEeW-x8iNLjmUXqnxE9nnGEJEq0jWAtv5hOyMwEg5TT58dqRWOo8x8bn7&s=10',
  },
  car_g63: {
    src: 'https://www.mbusa.com/content/dam/mb-nafta/us/myco/my27/g-class/byo-options/2027-AMG-G63-SUV-GAL-01-MR.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwTVhkMaRsSLeGFeI9B1p0iUXxaS3w0kHhmJYCQ-n_e7knYBCgGtxTn2M&s=10',
  },
  car_porsche_911: {
    src: 'https://images.pistonheads.com/nimg/50270/mceu_566975458171757065657504.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvmZ4_VySfqrXCtkEoqwqwv3vGcSVO22pybyF9q1Q6g00A1pdU2AT6vJY&s=10',
  },
  car_huracan: {
    src: 'https://www.lamborghini.com/sites/it-en/files/DAM/lamborghini/0_facelift_2025/model_details/huracan/sto/img_txt/Exterior.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNfIvZfmxtO-FCog4TTk3xWiPZOtaEtcSZVDWxZHqLnWx5OlrSJTwaeyk&s=10',
  },
  car_ferrari_sf90: {
    src: 'https://di-uploads-pod31.dealerinspire.com/ferrarioffortlauderdale/uploads/2019/06/2019-june-8-ferrari-sf90-stradale.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0axmLwHUEy1HC2GxavFhTTBfGOX2J2faCt4oAxaOfqQ9c3WVuRxu9xMnr&s=10',
  },
  car_phantom: {
    src: 'https://images.pistonheads.com/nimg/50221/mceu_500803331101755884381569.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2F5OoMM39lj8rphDmgCVMEItKinKQjgp36tNNCqSAVyuqOqDqL5zHA1K5&s=10',
  },
  car_mclaren_p1: {
    src: 'https://www.spindriftmedia.com/assets/images/pages/hero-portfolio-mclaren-automotive_1792082800.webp',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6jUVlxOLlA0GqsuYBqulb5hEGoYQ4c8HMYlg1K7NpDU97CN-OqoBP-pg&s=10',
  },
  car_bugatti_chiron: {
    src: 'https://bugatti.imgix.net/677aa758531541bbada77cf6/chiron-pur-sport-og.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAnDac87GlGzULvUi6oYejnpEatWg4IYr8ZVpbqwKb0D7A6Tcf6NJ-uE0S&s=10',
  },
  car_jesko: {
    src: 'https://news.dupontregistry.com/cdn/shop/articles/Koenigsegg_Jesko_125.jpg?v=1794576351',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSisiXPzDdHq1wSdjsf9jstBKq8-bpV0xmKg7bkZzrV84RyAiomSEyEyjy1&s=10',
  },
  car_pagani: {
    src: 'https://www.classicdriver.com/sites/default/files/article_images/2e0de6d37906ef9c8486a87711193559.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYhf4rsc_pmwSfbh1AKofgLLwf9rayuO-JnKkgZCCS41kvMYRII6qjqtE&s=10',
  },
  car_boat_tail: {
    src: 'https://imageio.forbes.com/specials-images/imageserve/60b0de2c6a47c7bd2c99c623/0x0.jpg?format=jpg&crop=850,478,x35,y34,safe&height=900&width=1600&fit=bounds',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXr0krrNX0senqhGWUHif8e4kO7dxSa8qGCPyELEnAeaToY6D7f_UVkSA&s=10',
  },
  car_lada_granta: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Lada_Granta_%282018_facelift%29_in_Tomsk_01_%28cropped%29.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQgQxYXlg5eH8OPg8HFfGuyqPUmLvRxpY_zcnpPABMVcso-d-NFhf0D8LS&s=10',
  },
  car_solaris: {
    src: 'https://mb.cision.com/Public/MigratedWpy/94247/9039084/ba715d502fb09127_800x800ar.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk2aS2JHFiiZT5bQh3aSyAK2GbKbR_61HU4Ra19yXqZK3bbTR2RZZxyec&s=10',
  },
  car_octavia: {
    src: 'https://www.topgear.com/sites/default/files/2024/10/DSC02251.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqbitICcMWOJ7iHGwv4CLMod-a5HXfqWQN0YVqK2dwsg0wnSNXTaGRf77d&s=10',
  },
  car_bmw_5: {
    src: 'https://bmw.scene7.com/is/image/BMW/exterior_mob_july?qlt=80&wid=1024&fmt=webp',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOHRTbqCU5CWKgQ-giO-vpwLUS5yziKgeAVlVR2t8Va7pEKA614Pqf1MLM&s=10',
  },
  car_mb_e: {
    src: 'https://www.mbusa.com/content/dam/mb-nafta/us/myco/my27/e-class/e-sedan/byo-options/2027-E-SEDAN-MP-019.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL0mfJUUCaacASvY8tEdBBpQ5MxLtpR8Vud2KVlwg5mnu-RLsELKtDM3k&s=10',
  },
  car_mb_s: {
    src: 'https://media.mbusa.com/storage/media/thumbnails/IR2v6mRMJy3P90EIoQK17cWFWElTeRAylwOUXtcK_thumb.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGZpbkRvacavgLQtajysKr46OxHPo2__4bQVP97dKC8xJ2k1r0u-SqELIv&s=10',
  },
  car_maybach: {
    src: 'https://imageio.forbes.com/specials-images/imageserve/6ade63180b113ed72d87b3e6/Mercedes-Maybach-S-680-is-the-highest-evolution-of-the-Mercedes-S-class-/0x0.jpg?format=jpg&crop=2689%2C1408%2Cx288%2Cy172%2Csafe&width=480',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQxv93F20v-D_0Zq_vF82CEST9t95HGO-5udpntLER-8u9W2o2hIRsRTo&s=10',
  },
  car_ghost: {
    src: 'https://www.rolls-roycemotorcars.com/content/dam/rrmc/marketUK/rollsroycemotorcars_com/bb-ghost-sii/page-properties/TILE-BBGSII-INDETAIL-TWIN-16_9.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0gfcKtui6QVe18wgwOgvps3Y7sWHf5Ur6Hfuistizjq_7Wxj38TShs5g&s=10',
  },
  van_transit: {
    src: 'https://media.ed.edmunds-media.com/ford/transit-cargo-van/2026/oem/2026_ford_transit-cargo-van_cargo-van_150-low-roof_fq_oem_1_1600.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYrtw4F3o-BPoZ4P8e-q9uAeidLxYuWbP5t73EZHkmZLM0mW0-hMBI-yE&s=10',
  },
  van_sprinter: {
    src: 'https://assets.mbvans.com/e_trim/Mercedes-Benz-Vans/Sprinter/cargo-van/BYO/2019/MY19_M1CA46_SI_SR_9147_DS',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSBpssFIjnXtfXfWerSx1B_wDl8sQxUW56IMkWP_6EKv1W6tqAGqBYqqM&s=10',
  },
  truck_volvo: {
    src: 'https://assets.volvo.com/is/image/VolvoInformationTechnologyAB/1860x1050-08A3977-FH-4x2-semi-trailer-long-haul-on-road?wid=1440&fit=constrain',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfh8SLb4P8Xjr4Gc892cldt61lbIJjjXcG5MbnYlVM9vJ6-D5cer6Fsps&s=10',
  },
  truck_scania: {
    src: 'https://img.magnific.com/free-photo/modern-truck-winding-forest-highway-motion-freight-move_169016-70033.jpg?semt=ais_hybrid&w=740&q=80',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ62rUn07d3NBUOjnem5SIebkAE1c_llZpIEwaEh77W6TatY1lWYsyzelY&s=10',
  },
  truck_tesla_semi: {
    src: 'https://www.dhl.com/content/dam/dhl/global/delivered/images/social-share-1200x630/s175-dl-tesla-semi-2.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNLuI3qUfYl3SZ_yWUyMqHDmySsey5kEYS88EeJtU_oK7eX3IKVbsZ3uo&s=10',
  },
  air_r66: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Robinson_R66_G-CIZG.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTruO-4xt3F-pME1u5_Cj49Ms_BGc_rkmNS9KfXekl6cwdgxL2P6OfsOtl&s=10',
  },
  air_h145: {
    src: 'https://assets.verticalmag.com/images/news/article_files/842306861653924.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKeLdlYTjPiw2DdzSkA-kQgWrKU7WsFDBQcnIJYmXEw7AMYXDHXA7WsVA&s=10',
  },
  air_cessna: {
    src: 'https://cessna.txtav.com/-/media/cessna/images/lp/citation-jets/c-suite.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUA1RwfejjtGyeu0g8oT7LWGwhyaRcFlZbDmYdt_SOvv2LYflmKxLJt35R&s=10',
  },
  air_challenger: {
    src: 'https://bombardier.com/sites/default/files/styles/retina_2700x860/public/2024-10/Inflight-Bombardier-Challenger-3500---water-2700-1200.jpg.webp?itok=tqY1Plbl',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUzKQO7RQYTLYwJ9nmrKHu0uV7hAkTRNAFGUuQ0rVezXBN5f9FVwROrpA&s=10',
  },
  air_g700: {
    src: 'https://www.wingaviation.com/assets/images/fleet/g700-exterior-3.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgb9qhnyaGSNUXDuBMrT3OSmu13akNyt5hXi0GdqBrD5g4rmdGkZl9VRo&s=10',
  },
  air_global8000: {
    src: 'https://bombardier.com/sites/default/files/reBrandGL8000-1440x1080_0.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGAa5_MJ3inSuU7qjbTcHG7lpUebsAvIRjPqh2WhJJHRTX8yrFqXP37mty&s=10',
  },
  air_boeing787: {
    src: 'https://www.boeing.com/content/dam/boeing/v2/products/787/Roadblock_Mobile_787_ByDesign.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRizIaZ1UviMnWZebO4JFddaLbEFx8RyH7ABJudOjxx2FCLFWQS16vSHXs&s=10',
  },
  air_a380: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/0/09/A6-EDY_A380_Emirates_31_jan_2013_jfk_%288442269364%29_%28cropped%29.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1O5xWz-5atr6WJpEIWoabOZPpXqaC1YlkOR2FqJADzjlbBugIgRrmr1-p&s=10',
  },
  yacht_riva: {
    src: 'https://james-henderson.com/wp-content/uploads/2020/11/Riva-Aquarama-2.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIs9EpgS9YuhweLIzOWEG0ZhV2WdL22XlNcY3tNrlYhgIv5Sf87baTI4lv&s=10',
  },
  yacht_sunseeker: {
    src: 'https://image.yachtcharterfleet.com/w1277/h618/qh/ca/m2/kf5cdfbd1/vessel/resource/361231/charter-sunseeker-88-yacht.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtE6GEvRqVjqE5v5ZSNuzwqMcxUhP6Q6g3AiyKmsfzStc9cviJNb1Zk8di&s=10',
  },
  yacht_azimut: {
    src: 'https://images.boatsgroup.com/resize/1/89/51/2023-azimut-grande-36m-power-9498951-20240808074842015-1_XLARGE.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3HKfRfKi_f6Nghl9l6T2RFtHdOeek5F3u_Wzcnxq_J6t3YadHbh-EF58&s=10',
  },
  yacht_benetti: {
    src: 'https://image.yachtbuyer.com/w1920/h620/qh/ca/m1/ow-1/ked41750f/model/photo/2896224/benetti-b-now-50m-oasis-yacht-example-1.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh7nyi-paeBbUO6eTx8AmiNlJIJIbuhBNhlFXDOHxDsvvIeXyUyPczOCvm&s=10',
  },
  yacht_nord: {
    src: 'https://cdn.lurssen.com/images/new-build/the-yachts/nord/header.jpg?w=1200&fm=jpg&q=80',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU2FtxHF40jID6c6vwUG-PlmjsZQ_RTxfNIzWPWKsSxGP-R9xLRcN9QiDj&s=10',
  },
  yacht_eclipse: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/MY_Eclipse_Superyacht_berthed_at_the_Detached_Mole%2C_Gibraltar.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRLq2yrCiUyrHcq8OoKuXZ-TP9cCraVTCGxza6q-nLUJgBKQ0KiIpH5VN9&s=10',
  },
  yacht_gold: {
    src: 'https://cdn.boatinternational.com/bi_prd/bi/library_images/NLYKlGcbQT6yCUZGpk9p_Khalilah-for-sale.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiRcpEzT5A9TF94ZXKC9naC0o6USgty5H7zk7PJXF8VyZyxg5hz1x1lw4&s=10',
  },
  island_atoll: {
    src: 'https://img.magnific.com/free-photo/arborek-island-atoll_181624-43111.jpg?semt=ais_hybrid&w=740&q=80',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp_-3ft9pdI-Hpx-bS25Xebl6-merSGhbhqQr3xeZ9rGBGRV3rQJONJBNC&s=10',
  },
  island_bahamas: {
    src: 'https://media.istockphoto.com/id/2219186963/photo/panoramic-aerial-view-of-the-exumas-cays-the-bahamas.jpg?s=612x612&w=0&k=20&c=hk0f0eo54093nx5cZ9VVmlcAz5Q5mjUVziS8ku3bgU8=',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScE1QOEkV9kQa6SRk-bndRcrVYQ4UoL8UCTrinnHsg5wRF4Bu7VYslY9w&s=10',
  },
  island_seychelles: {
    src: 'https://media.istockphoto.com/id/1225275259/photo/seychelles-la-digue-island-aerial-view-of-ocean-waves-and-huge-granite-rocks-on-the-tropical.jpg?s=170667a&w=0&k=20&c=rOBH6EQ78AxMdmv18PjQqrvlHgnCEdhghDE2Ly4YRrA=',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk5yeQoGTlpWOHM8_2wzt5zh072Sj3uwbWamP2cQo2J3E_fJ6rLMyd0dE&s=10',
  },
  island_borabora: {
    src: 'https://static.vecteezy.com/system/resources/previews/079/929/745/large_2x/breathtaking-aerial-view-of-bora-bora-s-lagoon-and-luxurious-overwater-bungalows-a-picturesque-tropical-paradise-in-french-polynesia-free-photo.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxBrzcxzrKXJ2mvBUukKdwyptGWtJHBMEPnflBqS7aqTO5pbuyNju1ITxz&s=10',
  },
  island_maldives: {
    src: 'https://media.istockphoto.com/id/2166713432/photo/maldives-water-villa-bungalow-overwater-with-pool-and-step-ladder-to-reach-turquoise-lagoon.jpg?s=612x612&w=0&k=20&c=D7oxeBwHEKkhatOnisySOD9phxDVwT2rRw6PVkujloc=',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_ECOTxU-ZacTXcobUQi3M-vxhnhYxs5a6B8xkpDb-Uq3TpxCVEWwdyDY&s=10',
  },
  biz_shop: {
    src: 'https://sdg-migration-id.s3.amazonaws.com/Interior_Design-The_Assembled_Market-Lukstudio-Changsha-China-Supermarket-6-fruit__vegetable_area.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQAab4eVXl8M23bjH80WW8x_nnPJ67ewh7vnZYLKeDHwhPbgyfmKGbLMA&s=10',
  },
  biz_factory: {
    src: 'https://media.istockphoto.com/id/2204525225/photo/illuminated-oil-refinery-and-chemical-plant.jpg?s=612x612&w=0&k=20&c=wVZ9Vt0-N4W7bhY53AqQRHy8whdbie-RRxuEjiy2neg=',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvOJFerOosIA_vo52ZypL700tqpUj0ZtdqZSElIRwd3dTiD-oKzgQAxJs&s=10',
  },
  biz_taxi: {
    src: 'https://media.istockphoto.com/id/171147725/photo/close-up-of-vintage-new-york-cab.jpg?s=612x612&w=0&k=20&c=0U2mHnxORfB_J3i_Nc5shtq8Wqrgq41tPTHtEKk5TTI=',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuvOhWTS2uOLTtA22peTuwtQiOhGPzp8WjS2Npy8uGxgUvmNibbACBl1I&s=10',
  },
  biz_construction: {
    src: 'https://media.istockphoto.com/id/157558590/photo/sunset-at-the-construction-site.jpg?s=612x612&w=0&k=20&c=jZXukD8XD8WF35FYHqUKAuOQoiB-2thlL9q5k7D8UxE=',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoVV2ZgSGC37TOcxZjZjfQts6xV6X2SCIGOPolIDmgzTHLjh5_W6U9fsA&s=10',
  },
  biz_dealership: {
    src: 'https://maverickframe.com/migration-assets/uploads/2026/10/car-showroom-interior-customer-lounge-full-1024x601.webp',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSCBscMTr_FsKKQP8d6sGMDVSSYEg2i4-FwaLJtWIkUnpAA2dawXSWoktz&s=10',
  },
  biz_it: {
    src: 'https://media.officesnapshots.com/wp-content/uploads/2021/08/tech-company-office-design.jpeg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6fswM9oV8A2DeZWCUaDqSbDHoERLx0cqEu5I7RElQSdSYjmXtHX1waYA&s=10',
  },
  biz_football: {
    src: 'https://media.istockphoto.com/id/2206836726/photo/wide-angle-of-modern-football-stadium-with-glass-roof-bright-stadium-lights-illuminating.jpg?s=612x612&w=0&k=20&c=vH-IZBZ8-F6OWwXpVPoczPtGZn_lx1ED9x15tUXrHyY=',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQynMju_NgHCujp-B3TtAnhmwa0ADh67Q_nFv-9IrQhnhDMwvdWeQZEroCr&s=10',
  },
  biz_bank: {
    src: 'https://www.architecturalrecord.com/ext/resources/news/2025/September/Casa-BFF/250214_CASA-BFF-SERA--COLELLA-NICOLA-HR-copy.jpg?height=635&t=1758637570&width=1200',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9TehVd9zWw84dR6zEjADD4rJBY-i9sHtETLliZdeWRQuro-gQkEyOyKw&s=10',
  },
  biz_oil_gas: {
    src: 'https://cdn.hswstatic.com/gif/gettyimages-ec2879-002.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpohJsZicNyigbM0V9SbczUrGAWjJOUpR8cSl62McZW50hBHtEN3h6gZTs&s=10',
  },
  biz_clothing: {
    src: 'https://img.magnific.com/premium-photo/luxury-fashion-boutique-interior-with-clothing-racks-glass-partitions_1340398-36721.jpg?semt=ais_hybrid&w=740&q=80',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6EOipOD21ayTY6naYvqlg9D04eIJrzJ3Xj3vGnQwqS8Ka9WZnp27OJ8g&s=10',
  },
  biz_space: {
    src: 'https://www.sundt.com/wp-content/uploads/2019/08/Featured-Image_Launch-Pad-39A.webp',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq8DDNJ5ZdVQAaLBPRylKvaO_myUnAla93bTZhHEvXXHI5x4_UF1LpObMU&s=10',
  },
  biz_holding: {
    src: 'https://media.istockphoto.com/id/2225405260/photo/london-cityscape-with-the-gherkin-building.jpg?s=612x612&w=0&k=20&c=0-JJ_-oCxKoq1fcRlE0bh4O_HhxvTRqYw2NvhCmQ-24=',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa_CF88KTRpoS7EYRqPrtGNOqIdxSM9cX0uXQ5VUVegQzCjDc50cbtbQvS&s=10',
  },
  biz_hotel: {
    src: 'https://media.istockphoto.com/id/146765403/photo/a-luxurious-florida-beach-hotel-during-sunrise.jpg?s=612x612&w=0&k=20&c=pxw9Q78KbvqV6_pS_C-v_m6S_WQjKWLBSdqgRtqMUUg=',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg4ehh0wQmGLUadA6I8yKJ1VjOzcfDYhPozyEWvULx0g2QyCf2JPZFNpxX&s=10',
  },
  re_apartment: {
    src: 'https://www.lendlease.com/contentassets/302840d3bc9846579cb9f785ed8abb9a/luxury-interior-design.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDjaxZ_B-xcnNiUwaXbDLTmRCntuLsSdTZFmhvi-gwOKAWPemHFrdPs2M&s=10',
  },
  re_loft: {
    src: 'https://cdn.apartmenttherapy.info/image/upload/v1615839158/at/house%20tours/2021-03/House%20Calls/Derek_Cooper_8.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9PoqJ8cPZhjoWuhfAtXguay0eRsLmD7rGjDOi8n-5XHQbIZTbOrNe2Z0&s=10',
  },
  re_chalet: {
    src: 'https://media.istockphoto.com/id/182702386/photo/ski-in-out.jpg?s=612x612&w=0&k=20&c=x8GxxSwhPYUlMWuzYcQItKobm3wP2Kjo7MFuI2TcNQM=',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYPUwnHvW940fR00Um4kAlU0mmmdfWnyhOfB4n85yvpQZxEPallYVPbGRt&s=10',
  },
  re_penthouse: {
    src: 'https://media.vrbo.com/lodging/106000000/105130000/105128900/105128801/8b1e594c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmQuevyCLsFdrWIFt3ZZIm7xNGIUwgwVCqP-e4FI5u2w200uRxXSvlB3Q&s=10',
  },
  re_villa: {
    src: 'https://media.istockphoto.com/id/2223376026/photo/luxury-tropical-pool-villa-at-dusk.jpg?s=612x612&w=0&k=20&c=KmXb1-GWZvz-Fa6TvMKIbNsxfEs09t6Nm5NEzrMBy3E=',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOFQBa3eBdSAVbj-_9RQ9ep8HFOtuHYIaxv-0FAEl1fHXqh-wXVkdsx44&s=10',
  },
  re_beverly: {
    src: 'https://photos.zillowstatic.com/fp/fb117effa3e4e1dfd72838ad2291aa6e-p_e.webp',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8YovAzUrAAofRDowBvc9H9EwmT6wACJKN1SjZ_xqbMGs61vwHmXI1qsf3&s=10',
  },
  re_como: {
    src: 'https://txc5xc6e.cdn.imgeng.in/custom/01505/foto/20230619161117-31.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDw6sNKAcTw1xFD_zjw43KPDOyaaVo62PMtNb9nOzr-gis2Js_-12qfOw&s=10',
  },
  re_ginza: {
    src: 'https://images.pexels.com/photos/31178674/pexels-photo-31178674.jpeg?cs=srgb&dl=pexels-wacho-31178674.jpg&fm=jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVyLrNYahKZ-2v82l296tVLZtNJRKk6LeIZOG0ZzA9c0l0FJ4pU-I7WH0&s=10',
  },
  re_singapore: {
    src: 'https://media.istockphoto.com/id/1939500219/photo/singapore-cityscape-at-night-twilight-drone-flight-panorama.jpg?s=612x612&w=0&k=20&c=WzBoQ0MoFPfwXVjICcjSGJHUOWlCvARaDIbhBK7hBig=',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi1r5AF9bcV8oLURQsbF_I-mIsLqzyeLDs6PhCGrv2xyeFYsDcl9P1H14&s=10',
  },
  re_chateau: {
    src: 'https://cdn.britannica.com/99/115099-050-6ABE8327/Chateau-de-Chambord-Centre-France.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjk7Vglu-a02_XrV88y_W0_tR_JeA5oaJqRK93LMTmVIq7CL2Pru0eacM&s=10',
  },
  re_central_park: {
    src: 'https://media.istockphoto.com/id/2257667466/photo/aerial-view-of-manhattan-skyline-above-central-park-autumn-trees-at-sunrise.jpg?s=612x612&w=0&k=20&c=7Ouayy4POt4yGzNYam2HSu788_1pS910gt-M7VUlc-8=',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH2MqrqRXpSxAqoWJQ5tqvEC-1-cSmXyPeoGEBnpI7TnS2eUgG6mTb-OfG&s=10',
  },
  re_burj: {
    src: 'https://rics.scene7.com/is/image/rics/Modus_nov21_burjkhalifa_header_v2?$article-big-img-desktop$&qlt=85,1&op_sharpen=1',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn1wbEK9b1hfq0ZW5NcDxl-hLwnEaW9KU1Nme_8Wjtjb-XyoGFWihwFGY&s=10',
  },
  col_aureus: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/Aureus_of_Septimius_Severus%2C_AD_193.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMCQILsVbpogG8ahNnuCx2-6Cz3DNdHzCe9tAMxhKeUhsO-zzG9iNA04Q&s=10',
  },
  col_eagle_1933: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/7/71/Specimen1Obv.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeFfUNyoSThCB6r6tTOZFhX51L9pnDGAPcQkOrUfnhamaUJvtPCsMRRq2n&s=10',
  },
  col_mona_lisa: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/960px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvq74U-s2qbrITVzoBTddWGI5ZBcoK_WKe_TSWNTqm9zuFFW8U69pBO9c&s=10',
  },
  col_starry_night: {
    src: 'https://images.photowall.com/products/45115/van-gogh-wincent-starry-night.jpg?w=698&h=698&q=85',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN2_AHwYYE-ccJrf59WPmxIE0L0l_3bN6DXfzloIFilgn4XyWn3rZi5xnt&s=10',
  },
  col_scream: {
    src: 'https://media.posterstore.com/site_images/69949418d1930f76181e4fa7_875070897_PS53935-1.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOGbXCggl48R7vWPVq2_X6ik4voPBLVInWOiWeQI5ttqdE2y2-Llqf5VRB&s=10',
  },
  col_salvator: {
    src: 'https://cdn.britannica.com/47/198847-050-49EA5BDE/Salvator-Mundi-oil-walnut-panel-Leonardo-da.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd31tmYl-4Ji06Ox8gQ86AbvRjjZRoorX6BMcXra6j4Z0pC8iGCbXUdYM&s=10',
  },
  col_emerald: {
    src: 'https://waltonsjewelry.com/cdn/shop/files/062285259ad399a4c7c318fc43272aeb.jpg?crop=center&height=2000&v=1794943465&width=2000',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROx4y-Vj14GjF9BNxMmj4KzJ2OQ9qhNL4mjklpT977ykFae4VGXdWICYf7&s=10',
  },
  col_pink_star: {
    src: 'https://comparethediamond.com/image/cache/catalog/blog-images/pinkstar2-640x480.webp',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV5iynX0z7oMkJAudJlYWmQ7W3J2q-gq5qv2ON1FS6SSN2RJ-RB3Bs74A&s=10',
  },
  col_hope_diamond: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Hope_Diamond.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYIFjNQnTA1QtDQijU10gHdOgDS_uCP0kx06GP3IQChtMRfRvgldJMagNM&s=10',
  },
  col_penny_black: {
    src: 'https://sothebys-md.brightspotcdn.com/dims4/default/c40d560/2147483647/strip/true/crop/1669x2000+0+0/resize/1024x1227!/quality/90/?url=http%3A%2F%2Fsothebys-brightspot.s3.amazonaws.com%2Fmedia-desk%2Fe7%2F54%2F04201a5e4dd28a8d0db5386fd564%2Fl21307-9my6f-cs-penny-black-zoom.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnnhAaH234smzmQ-Cd80iOEHaHRrbx0YOaS5j5H3EIZE7WybWjy23wqc3H&s=10',
  },
  col_inverted_jenny: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/US_Airmail_inverted_Jenny_24c_1918_issue.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnDV2futqUtlRF8IPpDqbToj8JI4wNGsXApXME1dh2MT7l5re2gLvvgCk&s=10',
  },
  col_blue_mauritius: {
    src: 'https://admin.museumofphilately.com/storage//images/2021/03/2dblue.png',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHQB0Z3LaOKgHk8buLg4RWXz2ClnHUhNrpRcif1dIMT4-_hBXbxJHuAh8&s=10',
  },
  col_stradivarius: {
    src: 'https://collectionapi.metmuseum.org/api/collection/v1/iiif/503008/1020780/main-image',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVVQdF8Tk4R1qLkb-mt-tmQiCsHKhqc1W-3Kpimll6CDxZsLjBQ5kHRQI&s=10',
  },
  col_trex: {
    src: 'https://www.amnh.org/var/ezflow_site/storage/images/media/amnh/images/exhibitions/permanent-exhibitions/fossil-halls/hall-of-saurischian-dinosaurs2/tyrannosaurus-rex-2025-2460-1384/6205520-1-eng-US/tyrannosaurus-rex-2025-2460-1384_wideexact_2460.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXIUD_7sDidmTK7gP2p_swxcVteCQc6FcPtEfCOLHCXd6WQTd6x1lN_DK7&s=10',
  },
  col_apollo: {
    src: 'https://cdn.firespring.com/images/6ac56547-98a2-45f1-ad07-d49e82199055.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScH4U-KC6YWynEXHlLAq9l7ZzDi3gbZ5jbvnUy7krYda0Pquj3TBdsWu0&s=10',
  },
  col_meteorite: {
    src: 'https://images.squarespace-cdn.com/content/v1/61b244bd3419a10c6b5ea8d7/6e2ee992-8f33-4bc4-a553-f266a5711f02/UCLA%27s+Meteorite+Gallery+Rocks%21.jpg',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOhljBwExkHSQ59kjtOfhpU3WzrMkxZ_re9cwVClGsxG11Ps1Tj0tgL-4&s=10',
  },
  col_nft_cyber: {
    src: 'https://media.easy-peasy.ai/2480ecef-8181-4614-912a-5d15008ad646/00012a72-84e9-4d98-9dc5-db3904eea535_medium.webp',
    fallback: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzXDwAVktSqq4d2fgP0P6__PT7C95bv_X9gpMaiJ7evB9ZQBq5HP3_3kcj&s=10',
  },
} as const;

export const BUSINESS_MEDIA: Record<BusinessType, MediaAsset> = {
  shop: PHOTO_ASSETS.biz_shop,
  factory: PHOTO_ASSETS.biz_factory,
  taxi: PHOTO_ASSETS.biz_taxi,
  shipping: PHOTO_ASSETS.truck_volvo,
  construction: PHOTO_ASSETS.biz_construction,
  dealership: PHOTO_ASSETS.biz_dealership,
  it: PHOTO_ASSETS.biz_it,
  football: PHOTO_ASSETS.biz_football,
  bank: PHOTO_ASSETS.biz_bank,
  oil_gas: PHOTO_ASSETS.biz_oil_gas,
  clothing_brand: PHOTO_ASSETS.biz_clothing,
  space_agency: PHOTO_ASSETS.biz_space,
  holding: PHOTO_ASSETS.biz_holding,
  airline: PHOTO_ASSETS.air_a380,
  hotel: PHOTO_ASSETS.biz_hotel,
};

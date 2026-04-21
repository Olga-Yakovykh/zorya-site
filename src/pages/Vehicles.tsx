import { useState, useRef, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLang } from '@/contexts/LanguageContext';
import ScrollReveal from '@/components/ScrollReveal';
import { motion } from 'framer-motion';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────
type VehicleEntry = {
  id: number;
  model: string;
  unit?: string;
  date?: string;
  location?: string;
  specs?: string[];
  desc_ua?: string;
  desc_en?: string;
  images: string[];
  sub_vehicles?: { name: string; detail: string }[];
};

const vehicleData: VehicleEntry[] = [
// 
//   {
//     id: 2,
//     model: 'Opel Zafira',
//     unit: 'ЗСУ // Саперний підрозділ',
//     date: '20.06.2024',
//     location: 'Донецький напрямок',
//     specs: ['7 Seats', 'Sapper Support', 'Frontline Logistics'],
//     desc_ua: 'Передано саперу перед виїздом на Донбас. Власна автівка забезпечує критично важливу мобільність для виконання бойових завдань та розмінування.',
//     desc_en: 'Delivered to a sapper before deployment to Donbas. Personal vehicle provides critical mobility for combat missions.',
//     images: ['OpelZafira.webp'],
//   },
// 


//   {
//     id: 6,
//     model: 'МЕГА-МІСІЯ: 5 АВТО',
//     unit: 'Калиновського, 79 ОДШБр, НГУ, ГУР',
//     date: '12.10.2025',
//     location: 'Британія — Оріхів',
//     desc_ua: 'Масштабна місія з партнерами з Великобританії. Передано 5 машин для різних підрозділів. Паралельно доставлено медицину та гуманітарну допомогу.',
//     desc_en: 'Large-scale mission with UK partners. 5 vehicles delivered to various units.',
//     images: ['COMBATBATCH5VEHICLES3.webp', 'COMBATBATCH5VEHICLES4.webp', 'britain/1.webp', 'britain/1_1.webp', 'britain/2.webp', 'britain/3.webp', 'britain/5.webp', 'britain/6.webp', 'britain/7.webp', 'britain/8.webp', 'britain/9.webp'],
//     sub_vehicles: [
//       { name: 'Volkswagen Transporter T4', detail: 'Caravelle/Multivan version' },
//       { name: 'Honda CR-V', detail: 'Classic 4x4 crossover' },
//       { name: 'Dacia Logan MCV', detail: 'Practical long wheelbase' },
//       { name: 'Mitsubishi Pajero Sport', detail: 'Off-road SUV for frontline' },
//       { name: 'Logistics Cargo', detail: 'Medical supplies & Humanitarian aid' },
//     ],
//   },

// {
//     id: 9, 
//     model: 'Mitsubishi Pajero',
//     unit: '23-тя ОМБр',
//     date: '10.10.2024',
//     location: 'Донецький напрямок // Часів Яр',
//     specs: ['Compact 4x4', 'Emergency EVAC', 'Survivor: FPV Attack'],
//     desc_ua: 'Екстрена поставка для 23 ОМБр після виходу з ладу попередньої техніки під час евакуації. Працювала 24/7 в районі Костянтинівки. У травні 2025 витримала атаку FPV-дрона: вибух стався поруч, посікши кузов осколками, але машина залишилася на ходу.',
//     desc_en: 'Emergency delivery for the 23rd Mechanized Brigade. Operated 24/7 near Chasiv Yar. In May 2025, it survived an FPV drone strike; the explosion occurred nearby, peppering the body with shrapnel, but the vehicle remained operational.',
//     images: ['MitsubishiL200.webp', 'MitsubishiL200_2.webp'],
//   },
//   {
//     id: 10, 
//     model: 'Toyota Hilux (RHD)',
//     unit: 'Підрозділ уточнюється // TBD',
//     date: '01.2026', 
//     location: 'Велика Британія — Україна',
//     specs: ['Right-Hand Drive', '4x4 Diesel', 'Winter Deployment', 'High Reliability'],
//     desc_ua: 'Надійний японський пікап, пригнаний з Великої Британії. Автомобіль підготовлено до зимових умов експлуатації. Наразі очікує на фінальний розподіл до одного з фронтових підрозділів.',
//     desc_en: 'A reliable Japanese pickup truck imported from the UK. The vehicle is prepared for winter operations. Currently awaiting final deployment to one of the frontline units.',
//     images: ['ToyotaHilux/1.webp', 'ToyotaHilux/2.webp', 'ToyotaHilux/3.webp', 'ToyotaHilux/4.webp', 'ToyotaHilux/5.webp', 'ToyotaHilux/6.webp', 'ToyotaHilux/7.webp' ], // Замени на свои реальные пути
//   },
//   {
//     id: 11, 
//     model: 'Jeep Grand Cherokee',
//     unit: 'Логістичний хаб фонду',
//     date: '12.2024 – 08.2025',
//     location: 'Запоріжжя — Покровськ — Херсон',
//     specs: ['4x4 Logistics', 'Heavy Cargo', 'Fuel System Restored'],
//     desc_ua: 'Власна "робоча конячка" фонду. Після складного ремонту паливної системи у грудні 2024-го, авто пройшло тисячі кілометрів: від доставки візків дітям у Запоріжжі до перевезення великогабаритних шин для зв’язківців 59-ї бригади на Покровському напрямку.',
//     desc_en: 'The funds own "workhorse". After a complex fuel system repair in Dec 2024, this vehicle covered thousands of kilometers: from delivering wheelchairs in Zaporizhzhia to transporting oversized tires for the 59th Brigade in Pokrovsk.',
//     images: ['JeepCherokee/1.webp', 'JeepCherokee/2.webp', 'JeepCherokee/3.webp', 'JeepCherokee/4.webp' ], // фото, где он с грузом или у стелы
//   },
//   {
//     id: 12, 
//     model: 'Toyota Hilux "Fall’25"',
//     unit: 'ГУР МО // Підрозділ "Химера"',
//     date: '07.09.2025',
//     location: 'Харківський напрямок',
//     specs: ['Custom Camo Fall’25', 'Off-road Heavy Duty', 'Intelligence Ops'],
//     desc_ua: 'Спеціальна передача до Дня розвідки. Пікапи отримали професійне сезонне маскування "Fall’25", розроблене спеціально для осіннього ландшафту. Машини передані спецпідрозділу "Химера" для виконання завдань у зоні бойових дій.',
//     desc_en: 'Special delivery for Intelligence Day. The pickups received professional seasonal camouflage "Fall’25", designed specifically for the autumn landscape. The vehicles were handed over to the "Chimera" special unit.',
//     images: ['TayoutaHimera/1.webp', 'TayoutaHimera/2.webp'],  
//   },
//   {
//     id: 13, 
//     model: 'Toyota Hilux Invincible',
//     unit: '79-та ОДШБр "Таврійська"',
//     date: '03.2026', 
//     location: 'Південний напрямок', 
//     specs: ['Pickup 4x4', 'Top Trim: Invincible', 'UAV Launch Platform', 'RHD'],
//     desc_ua: 'Легендарна Toyota Hilux у топовій комплектації Invincible. Передана десантникам 79-ї бригади. На фото — момент підготовки до вильоту FPV-дрона прямо з капота автівки. Справжній "непереможний" помічник на передовій.',
//     desc_en: 'Legendary Toyota Hilux in the top Invincible trim. Delivered to the 79th Brigade paratroopers. The photo shows an FPV drone preparing for takeoff directly from the hood. A truly "invincible" asset on the front line.',
//     images: ['TayotaStriker/1.webp', 'TayotaStriker/2.webp']  },
//     {
//     id: 14,
//     model: 'ПІКАПИ ДЛЯ 79-та ОДШБр ТА 39-й БАТ БАС',
//     unit: '79-та ОДШБр // 39-й БАТ БАС',
//     date: '03.2026',
//     location: 'Південний та Східний напрямки',
//     specs: ['Multi-Vehicle Delivery', 'Tactical Support', 'UAV Logistics'],
//     desc_ua: 'Масштабне підкріплення мобільності: партія пікапів Toyota Hilux Invincible та Nissan Navara для миколаївських десантників 79-ї бригади, а також маневрені Suzuki для екіпажів 39-го окремого батальйону безпілотних авіаційних систем.',
//     desc_en: 'Large-scale mobility reinforcement: a batch of Toyota Hilux Invincible and Nissan Navara pickups for the 79th Air Assault Brigade, along with maneuverable Suzuki vehicles for the 39th UAV Battalion crews.',
//     images: ['NissanSuzuki/1.webp', 'NissanSuzuki/2.webp', 'NissanSuzuki/3.webp', 'NissanSuzuki/4.webp', 'NissanSuzuki/5.webp', 'NissanSuzuki/6.webp'], 
//     sub_vehicles: [
//       { name: 'Toyota Hilux Invincible', detail: '79-та ОДШБр (Платформа для БПЛА)' },
//       { name: 'Nissan Navara D40', detail: '79-та ОДШБр (Штурмова логістика)' },
//       { name: 'Suzuki Grand Vitara', detail: '39-й БАТ БАС (Мобільна група)' }
//     ],
//   },
//   {
//     id: 14,
//     model: 'Toyota Hilux Gen8',
//     unit: '36-та ОБрМП // Морська піхота',
//     date: '27.03.2026',
//     location: 'Південний напрямок',
//     specs: ['Pickup 4x4', 'Modern Generation', 'High Mobility', 'RHD'],
//     desc_ua: 'Потужний пікап сучасної генерації для миколаївських морпіхів. Автомобіль забезпечить швидке переміщення особового складу та вантажів у прифронтовій зоні. Передано для підсилення бойових спроможностей 36-ї бригади.',
//     desc_en: 'A modern generation powerful pickup for the Mykolaiv Marines. The vehicle will ensure rapid movement of personnel and cargo in the frontline area. Delivered to strengthen the combat capabilities of the 36th Brigade.',
//     images: ['ToyotaHiluxGen8/1.webp', 'ToyotaHiluxGen8/2.webp', 'ToyotaHiluxGen8/3.webp'], // 
//   },

//   {
//     id: 16, 
//     model: 'Mercedes-Benz ML-Class (W164)',
//     unit: 'ГУР МО // Спецпідрозділ',
//     date: '27.03.2026', 
//     location: 'Північний напрямок',
//     specs: ['V6 Diesel', '4MATIC AWD', 'Off-road Package'],
//     desc_ua: 'Надійний німецький позашляховик для бійців ГУР. Автомобіль пройшов повне технічне обслуговування, отримав посилену підвіску та матове маскувальне фарбування. Висока мобільність та прохідність ML-серії дозволяють виконувати специфічні завдання у складних умовах рельєфу.',
//     desc_en: 'A reliable German SUV for GUR special forces. The vehicle underwent full maintenance, received a reinforced suspension, and matte camouflage painting. The high mobility and off-road capability of the ML-series allow for specific missions in difficult terrain.',
//     images: ['Mercedes.webp'], 
//   },

  {
    id: 1,
    model: 'KIA SORENTO',
    unit: '167-ма ОБТрО ЗСУ',
    specs: ['2004 рік', 'VIN: KNEJC521565564625', 'Реєстрація: Німеччина'],
    desc_ua: 'Транспортний засіб KIA SORENTO, 2004 року випуску. Переданий військовослужбовцям 167-ої ОБТрО ЗСУ.',
    images: [ 'KiaSorento2.webp', 'KiaSorento3.webp', 'KiaSorento4.webp', 'KiaSorento5.webp', 'KiaSorento6.webp']
  },
  {
    id: 2,
    model: 'Mitsubishi L200',
    unit: '28-ма ОМБР',
    specs: ['2004 рік', 'VIN: MMBCNK7404D046903', 'Реєстрація: Великобританія'],
    desc_ua: 'Транспортний засіб Mitsubishi L200, 2004 року випуску. Переданий військовослужбовцям 28-ої ОМБР.',
    images: ['mitsubishi_28.webp','mitsubishi_28_2.webp' ]
  },
  {
    id: 3,
    model: 'Nissan Navara',
    unit: '37-ма ОБМП',
    specs: ['2008 рік', 'VIN: VSKCVND40U0285433', 'Реєстрація: Великобританія'],
    desc_ua: 'Транспортний засіб Nissan Navara, 2008 року випуску. Переданий військовослужбовцям 37-ої ОБМП.',
    images: ['8.webp', 'nissan37.webp']
  },
  {
    id: 4,
    model: 'Mitsubishi L200',
    unit: 'НГУ «СПАРТАН»',
    specs: ['2006 рік', 'VIN: MMBCNK7406D007281', 'Реєстрація: Великобританія'],
    desc_ua: 'Транспортний засіб Mitsubishi L200, 2006 року випуску. Переданий військовослужбовцям НГУ «СПАРТАН».',
    images: ['79_spartan1.webp', '79_spartan2.webp']
  },
  {
    id: 6,
    model: 'MITSUBISHI PAJERO 3.2 DI-D',
    unit: 'ДПСУ',
    specs: ['2001 рік', 'VIN: JMBLYV78W1J005227', 'Реєстрація: Румунія'],
    desc_ua: 'Транспортний засіб MITSUBISHI PAJERO 3.2 DI-D, 2001 року випуску. Переданий військовослужбовцям ДПСУ.',
    images: ['ro.webp']
  },
  {
    id: 7,
    model: 'MITSUBISHI PAJERO',
    unit: '36-та ОБМП',
    specs: ['2003 рік', 'VIN: JMBLYV78W3J000409', 'Реєстрація: Польща'],
    desc_ua: 'Транспортний засіб MITSUBISHI PAJERO, 2003 року випуску. Переданий військовослужбовцям 36-ої ОБМП.',
    images: ['bandur/1.webp', 'bandur/2.webp', ]
  },
  {
    id: 8,
    model: 'Mazda B2500',
    unit: '35-та ОБМП',
    specs: ['2002 рік', 'VIN: JMZUN8F420W187294', 'Реєстрація: Німеччина'],
    desc_ua: 'Транспортний засіб Mazda B2500, 2002 року випуску. Переданий військовослужбовцям 35-ої ОБМП.',
    images: ['mazda/1.webp', 'mazda/2.webp', 'mazda/3.webp', 'mazda/4.webp', 'mazda/5.webp', 'mazda/6.webp',  'mazda/8.webp']
  },
  {
    id: 9,
    model: 'MITSUBISHI SHOGUN SPORT EQUIPPE TD',
    unit: 'Полк імені Кастуся Калиновського',
    specs: ['2007 рік', 'VIN: JMA0NK9406J002674', 'Реєстрація: Великобританія'],
    desc_ua: 'Транспортний засіб MITSUBISHI SHOGUN SPORT EQUIPPE TD, 2007 року випуску. Переданий полку імені Кастуся Калиновського.',
    images: ['kalin1.webp', 'kalin2.webp'],
    // images: ['britain/1.webp']
  },
  {
    id: 10,
    model: 'VOLKSWAGEN-VW',
    unit: 'НГУ «СПАРТАН»',
    specs: ['1997 рік', 'VIN: WV1ZZZ70ZVX110070', 'Реєстрація: Німеччина'],
    desc_ua: 'Транспортний засіб VOLKSWAGEN-VW, 1997 року випуску. Переданий військовослужбовцям НГУ «СПАРТАН».',
    images: ['VOLKSWAGEN1.webp', 'VOLKSWAGEN2.webp']
  },
  {
    id: 11,
    model: 'Ford Ranger',
    unit: 'НГУ «СПАРТАН»',
    specs: ['2007 рік', 'VIN: WF0SXXBDFS8G85795', 'Реєстрація: Німеччина'],
    desc_ua: 'Транспортний засіб Ford Ranger, 2007 року випуску. Переданий військовослужбовцям НГУ «СПАРТАН».',
      // images: ['FordTransit/1.webp', 'FordTransit/2.webp', 'FordTransit/3.webp']
      images: ['FordTransit/8.webp','FordTransit/4.webp', 'FordTransit/5.webp', 'FordTransit/6.webp', 'FordTransit/7.webp']
  },
  {
    id: 12,
    model: 'HONDA CR-V VTEC SPORT AUTO',
    unit: 'НГУ «СПАРТАН»',
    specs: ['2006 рік', 'VIN: SHSRD88606U410270', 'Реєстрація: Великобританія'],
    desc_ua: 'Транспортний засіб HONDA СR-V VTEC SPORT AUTO, 2006 року випуску. Переданий НГУ «СПАРТАН».',
    images: ['honda.webp', 'honda2.webp','britain/2.webp' ]
  },
  {
    id: 13,
    model: 'Mitsubishi Pajero',
    unit: '35-та ОБМП',
    specs: ['2005 рік', 'VIN: JMBLNV78W5J001206', 'Реєстрація: Німеччина'],
    desc_ua: 'Транспортний засіб Mitsubishi Pajero, 2005 року випуску. Переданий військовослужбовцям 35-ої ОБМП.',
      images: ['35_pajero.webp', '35_pajero3.webp']
  },
  {
    id: 14,
    model: 'SSANGYONG KYRON',
    unit: 'НГУ «АЗОВ»',
    specs: ['2006 рік', 'VIN: KPTS0A1KS6P047660', 'Реєстрація: Німеччина'],
    desc_ua: 'Транспортний засіб SSANGYONG KYRON, 2006 року випуску. Переданий військовослужбовцям НГУ «АЗОВ».',
    images: ['SsangYong/1.webp', 'SsangYong/2.webp', 'SsangYong/3.webp', 'SsangYong/4.webp', 'SsangYong/5.webp']
  },
  {
    id: 15,
    model: 'VOLKSWAGEN-VW (T4)',
    unit: '12-та бригада Армійської Авіації',
    specs: ['2000 рік', 'VIN: WV1ZZZ70Z1H044548', 'Реєстрація: Німеччина'],
    desc_ua: 'Транспортний засіб VOLKSWAGEN-VW, 2000 року випуску. Переданий військовослужбовцям 12-ої бригади Армійської Авіації.',
    images: ['VolkswagenTransporter3.webp','VolkswagenTransporter1.webp', 'VolkswagenTransporter2.webp']
  },
  {
    id: 16,
    model: 'Mitsubishi L200',
    unit: '23-тя ОМБр',
    specs: ['2005 рік', 'VIN: MMBCNK7405D009365', 'Реєстрація: Великобританія'],
    desc_ua: 'Транспортний засіб Mitsubishi L200, 2005 року випуску. Переданий військовослужбовцям 23-ої ОМБр.',
    images: ['23.webp','MitsubishiL200.webp', 'MitsubishiL200_2.webp']
  },
  {
    id: 17,
    model: 'Toyota Hilux',
    unit: '47-ма ОМБр',
    specs: ['2006 рік', 'VIN: AHTFR29G807006554', 'Реєстрація: Великобританія'],
    desc_ua: 'Транспортний засіб Toyota Hilux, 2006 року випуску. Переданий військовослужбовцям 47-ої ОМБр.',
    images: ['ToyotaHilux/3.webp', 'ToyotaHilux/2.webp', 'ToyotaHilux/1.webp', 'ToyotaHilux/4.webp', 'ToyotaHilux/5.webp']
  },
  {
    id: 18,
    model: 'Daimlerchrysler (USA)',
    unit: '36-та ОБрМП',
    specs: ['2002 рік', 'VIN: 1J8GWE8242Y120087', 'Реєстрація: Німеччина'],
    desc_ua: 'Транспортний засіб Daimlerchrysler (USA), 2002 року випуску. Переданий військовослужбовцям 36-ої ОБрМП.',
    images: ['JeepCherokee/1.webp', 'JeepCherokee/2.webp', 'JeepCherokee/3.webp', 'JeepCherokee/4.webp', 'JeepCherokee/5.webp', 'JeepCherokee/6.webp' ], 
  },

  {
    id: 20,
    model: 'Mitsubishi L200',
    unit: '35-та ОБрМП',
    specs: ['2011 рік', 'VIN: MMCJYKB40CD000756', 'Реєстрація: Великобританія'],
    desc_ua: 'Транспортний засіб Mitsubishi L200, 2011 року випуску. Переданий військовослужбовцям 35-ої ОБрМП.',
    images: ['35mitsubishi/1.webp', '35mitsubishi/2.webp', '35mitsubishi/3.webp', '35mitsubishi/4.webp']
  },
{
  id: 21,
  model: 'Hyundai i30 CW',
  unit: 'РДК (ГУР МОУ)',
  specs: ['2010 рік', 'VIN: TMADB51CABJ151676', 'Реєстрація: Німеччина'],
  desc_ua: 'Транспортний засіб Hyundai i30 CW, 2010 року випуску. Переданий військовослужбовцям спецпідрозділу "Тимур" (ГУР МОУ).',
  images: ['I_hynday_2.webp', 'I_hynday_1.webp']
},
  {
    id: 22,
    model: 'Toyota Hilux',
    unit: '23-тя ОМБр',
    specs: ['2010 рік', 'VIN: AHTFR22G106032316', 'Реєстрація: Велика Британія'],
    desc_ua: 'Транспортний засіб Toyota Hilux, 2010 року випуску. Переданий військовослужбовцям 23-ій ОМБр.',
    images: ['23_hilux.webp','23_hilux1.webp', '23_hilux2.webp', '23_hilux3.webp']
  },
  {
    id: 23,
    model: 'Toyota Hilux',
    unit: '79-та ОДШБр',
    specs: ['2008 рік', 'VIN: MR0FZ29G001712239', 'Реєстрація: Велика Британія'],
    desc_ua: 'Транспортний засіб Toyota Hilux, 2008 року випуску. Переданий військовослужбовцям 79-ій ОДШБр.',
    images: ['TayotaStriker/1.webp', 'TayotaStriker/2.webp','TayotaStriker/7.webp',  'TayotaStriker/5.webp' , 'TayotaStriker/6.webp']
  },
  {
    id: 24,
    model: 'Volkswagen-VW',
    unit: '57-ма ОМПБр',
    specs: ['2004 рік', 'VIN: WVGZZZ1TZ5W147368', 'Реєстрація: Німеччина'],
    desc_ua: 'Транспортний засіб Volkswagen-VW, 2004 року випуску. Переданий військовослужбовцям 57-ій ОМПБр.',
    images: []
  },
  {
    id: 25,
    model: 'Toyota Hilux',
    unit: '3-тя БрОП НГУ «Спартан»',
    specs: ['2010 рік', 'VIN: AHTFZ29G909052205', 'Реєстрація: Велика Британія'],
    desc_ua: 'Транспортний засіб Toyota Hilux, 2010 року випуску. Переданий 3-ій БрОП ім. полковника Петра Болбочана «Спартан».',
    images: ['Spartan/1.webp', 'Spartan/7.webp','Spartan/5.webp', 'Spartan/6.webp', 'Spartan/4.webp', 'Spartan/3.webp', 'Spartan/2.webp'], 
  },
  {
  id: 36,
  model: 'Ford Transit',
  unit: '3-тя БрОП НГУ «Спартан»',
  specs: ['2009 рік', 'VIN: WF0SXXBDFS8G85795', 'Реєстрація: Німеччина'],
  desc_ua: 'Транспортний засіб Ford Transit, 2009 року випуску. Переданий військовослужбовцям 3-ї БрОП ім. полковника Петра Болбочана «Спартан».',
  images: ['ford_transit/1.webp', 'ford_transit/2.webp', 'ford_transit/3.webp', 'ford_transit/4.webp' ], 
},
  {
    id: 26,
    model: 'Toyota Hilux',
    unit: 'Спецпідрозділ «Тимур» ГУР МОУ',
    specs: ['2010 рік', 'VIN: TMADB51CABJ151676', 'Реєстрація: Німеччина'],
    desc_ua: 'Транспортний засіб Toyota Hilux, 2010 року випуску. Переданий військовослужбовцям спецпідрозділу «Тимур» ГУР МОУ.',
    images: ['timur1.webp', 'timur2.webp', 'timur3.webp']
  },
  {
    id: 27,
    model: 'Toyota Hilux',
    unit: '36-та ОБрМП',
    specs: ['2018 рік', 'VIN: AHTKB3CD702611170', 'Реєстрація: Велика Британія'],
    desc_ua: 'Транспортний засіб Toyota Hilux, 2018 року випуску. Переданий військовослужбовцям 36-ої ОБрМП.',
    images: ['ToyotaHiluxGen8/1.webp', 'ToyotaHiluxGen8/2.webp']
  },
  {
    id: 28,
    model: 'Nissan Navara DCI',
    unit: '39-та ОББпС (19 АК)',
    specs: ['2012 рік', 'VIN: VSKCVND40U0466429', 'Реєстрація: Велика Британія'],
    desc_ua: 'Транспортний засіб Nissan Navara DCI, 2012 року випуску. Переданий 39-ій ОББпС у складі 19 армійського корпусу.',
    images: ['Nissan_Navara.webp', 'Nissan_Navara2.webp']
  },
  {
    id: 29,
    model: 'ISUZU D-MAX',
    unit: '79-та ОДШБр',
    specs: ['2007 рік', 'VIN: MPATF577H4H534489', 'Реєстрація: Велика Британія'],
    desc_ua: 'Транспортний засіб ISUZU D-MAX, 2007 року випуску. Переданий військовослужбовцям 79-ої ОДШБр.',
    images: ['isuzu1.webp', 'isuzu2.webp', 'ISUZU3.webp']
  },
  {
    id: 30,
    model: 'ISUZU RODEO DENVER MAX D/C',
    unit: 'ЗСУ',
    specs: ['2007 рік', 'VIN: MPATFS86H7H562797', 'Реєстрація: Велика Британія'],
    desc_ua: 'Транспортний засіб ISUZU RODEO DENVER MAX D/C, 2007 року випуску.',
    images: []
  },
  {
    id: 31,
    model: 'MITSUBISHI L200 ANIMAL LWB 4WD',
    unit: 'передається військовослужбовцям 28-ї окремої механізованої бригади',
    specs: ['2006 рік', 'VIN: MMBJNK7406D044762', 'Реєстрація: Велика Британія'],
    desc_ua: 'Транспортний засіб MITSUBISHI L200 ANIMAL LWB 4WD, 2006 року випуску.',
    images: ['28.webp']
  },
{
  id: 19,
  model: 'TOYOTA HILUX',
  unit: ' 32-ої ОАБр',
  specs: ['~2009 рік', 'Реєстрація: Велика Британія'],
  desc_ua: 'Транспортний засіб Toyota Hilux, орієнтовно 2009 року випуску.',
  images: ['32_art/1.webp', '32_art/2.webp', '32_art/3.webp']
},
  {
    id: 33,
    model: 'NISSAN X-TRAIL',
    unit: 'ЗСУ',
    specs: ['2001 рік', 'VIN: JN1TANT30U0014122', 'Реєстрація: Німеччина'],
    desc_ua: 'Транспортний засіб NISSAN X-TRAIL, 2001 року випуску.',
    images: ['NISSANTRAIL.webp']
  },
  // {
  //   id: 34,
  //   model: 'MITSUBISHI PAJERO',
  //   unit: 'Танкова рота 3-ї БрОП НГУ «Спартан»',
  //   specs: ['2004 рік', 'VIN: (Уточнюється)', 'Реєстрація: Польща'],
  //   desc_ua: 'Транспортний засіб MITSUBISHI PAJERO, 2004 року випуску. Переданий танковій роті 3-ої бригади оперативного призначення НГУ «Спартан».',
  //   images: []
  // },
  {
  id: 35,
  model: 'Mitsubishi Pajero',
  unit: '137-ма ОБ МП',
  specs: ['2005 рік', 'VIN: JMBLNV78W5J001206', 'Реєстрація: Німеччина'],
  desc_ua: 'Транспортний засіб Mitsubishi Pajero, 2005 року випуску. Переданий військовослужбовцям 137-ої окремої бригади морської піхоти.',
    images: ['MitsubishiPajero1.webp', 'MitsubishiPajero3.webp', 'MitsubishiPajero2.webp']
},
{
  id: 38,
  model: 'BMW',
  unit: '26-та окрема артилерійська бригада Київська область',
  specs: ['Держ. номер: 26 ЩФУ', 'Київська область'],
  desc_ua: 'Транспортний засіб BMW переданий військовослужбовцям 47-ї окремої механізованої бригади (Київська область).',
  images: ['bmw.webp']
}, {
  id: 39,
  model: 'Niva',
  unit: '79-ї бригади',
  specs: [
    'Повний привід 4×4',
    'Київська область'
  ],
  desc_ua: 'Позашляховик ВАЗ-2121 Niva переданий військовослужбовцям для виконання бойових завдань. Використовується для пересування в умовах бездоріжжя та оперативних виїздів.',
  images: ['niva79.webp']
}, {
  id: 5,
  model: 'Nissan X-Trail',
  unit: 'БрАГ 28-ої ОМБР',
  specs: ['2003 рік', 'VIN: JN1TENT30U0053002', 'Реєстрація: Німеччина'],
  desc_ua: 'Транспортний засіб Nissan X-Trail, 2003 року випуску. Переданий військовослужбовцям бригадної артилерійської групи 28-ої ОМБР.',
  images: ['28_nissan.webp']
}
];

const filters = ['ВСІ', 'TOYOTA', 'MITSUBISHI', 'NISSAN', 'VOLKSWAGEN', 'MAZDA', 'KIA', 'ISUZU', 'FORD', 'HONDA', 'SSANGYONG', 'DAIMLERCHRYSLER', 'HYUNDAI', 'BMW', 'NIVA'];

// ─────────────────────────────────────────────
// LAZY IMAGE
// ─────────────────────────────────────────────
interface LazyImgProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

const LazyImg = ({ src, alt, className = '', eager = false }: LazyImgProps) => {
  const [loaded, setLoaded] = useState(false);
  const [visible, setVisible] = useState(eager);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (eager) return;
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { rootMargin: '400px' }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [eager]);

  return (
    <div ref={ref} className="w-full h-full relative">
      {!loaded && <div className="absolute inset-0 bg-surface animate-pulse" />}
      {visible && (
        <img
          src={src}
          alt={alt}
          width={800}
          height={600}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={eager ? 'high' : 'low'}
          onLoad={() => setLoaded(true)}
          className={`${className} transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
};

// ─────────────────────────────────────────────
// SWIPE HINT — bold animated arrows + label
// ─────────────────────────────────────────────
const SwipeHint = ({ visible }: { visible: boolean }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: visible ? 1 : 0 }}
    transition={{ duration: 0.35 }}
    className="absolute inset-0 z-30 flex items-center justify-between px-3 pointer-events-none"
    aria-hidden
  >
    {/* left arrow bounce */}
    <motion.div
      animate={visible ? { x: [0, -5, 0] } : {}}
      transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }}
      className="flex items-center justify-center w-10 h-10 bg-black/65 border border-primary/50 text-primary"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </motion.div>

    {/* center label */}
    <div className="bg-black/65 border border-white/15 px-3 py-2 flex flex-col items-center gap-0.5">
      <span className="font-mono-tactical text-[9px] tracking-[0.3em] text-white/90 uppercase">
        гортайте фото
      </span>
      {/* finger icon */}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-primary">
        <path d="M9 11V6a2 2 0 0 1 4 0v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M13 10a2 2 0 0 1 4 0v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M17 12a2 2 0 0 1 4 0v3c0 3-2 5-5 5H9a5 5 0 0 1-5-5v-1a2 2 0 0 1 4 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    </div>

    {/* right arrow bounce */}
    <motion.div
      animate={visible ? { x: [0, 5, 0] } : {}}
      transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut', delay: 0.1 }}
      className="flex items-center justify-center w-10 h-10 bg-black/65 border border-primary/50 text-primary"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </motion.div>
  </motion.div>
);

// ─────────────────────────────────────────────
// CAROUSEL - Улучшенная версия
// ─────────────────────────────────────────────

type CarouselProps = {
  images: string[];
  alt: string;
  isLot?: boolean;
  lotCount?: number;
  /** Pass true only for the first carousel on the page to eagerly load its first slide */
  priority?: boolean;
};

const Carousel = ({ images, alt, isLot = false, lotCount, priority = false }: CarouselProps) => {
  const [idx, setIdx] = useState(0);
  const [hintVisible, setHintVisible] = useState(true);
  const [unlockedSlides, setUnlockedSlides] = useState<Set<number>>(new Set(images.map((_: string, i: number) => i)));
  const total = images.length;

  useEffect(() => {
    if (total <= 1) return;
    const t = setTimeout(() => setHintVisible(false), 3000);
    return () => clearTimeout(t);
  }, [total]);

  const goTo = useCallback((n: number) => {
    let next = n;
    if (n < 0) next = total - 1;
    if (n >= total) next = 0;
    
    setIdx(next);
    setHintVisible(false);
    setUnlockedSlides(prev => new Set([...prev, next, (next + 1) % total]));
  }, [total]);

  // Обработка жестов и мыши (оставляем вашу логику, она рабочая)
  const touchStartX = useRef(0);
  const onTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) goTo(idx + (dx < 0 ? 1 : -1));
  };

  if (!images || images.length === 0) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-surface/50 opacity-20 min-h-[300px]">
        <span className="font-bebas text-5xl tracking-tighter text-white">NO_VISUAL_DATA</span>
      </div>
    );
  }

  return (
    <div
      className="group relative w-full h-full overflow-hidden select-none cursor-grab active:cursor-grabbing min-h-[300px] bg-black [touch-action:pan-y]"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* 1. Градиентные виньетки для читаемости элементов интерфейса */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-black/30 via-transparent to-transparent" />

      {/* Track */}
      <motion.div
        className="flex h-full"
        animate={{ x: `${-idx * 100}%` }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      >
        {images.map((src, i) => (
          <div key={src} className="flex-shrink-0 w-full h-full">
            {unlockedSlides.has(i) ? (
              <LazyImg
                src={`/${src}`}
                alt={`${alt} — ${i + 1}`}
                className="w-full h-full object-cover saturate-[0.58] brightness-[0.92]"
                eager={priority && i === 0}
              />
            ) : (
              <div className="w-full h-full bg-surface animate-pulse" />
            )}
          </div>
        ))}
      </motion.div>

      {/* 2. Подсказка (SwipeHint) - Показываем только если больше 1 фото */}
      {total > 1 && <SwipeHint visible={hintVisible} />}

      {/* 3. Счетчик (Top Left) */}
      {total > 1 && (
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
          <div className="bg-black/80 backdrop-blur-md px-2 py-1 border border-white/10 font-mono-tactical text-[10px] text-primary">
            {idx + 1} <span className="text-white/40 mx-0.5">/</span> {total}
          </div>
        </div>
      )}

      {/* 4. Навигационные стрелки (Desktop: Появляются при наведении) */}
      {total > 1 && (
        <div className="hidden md:block">
          <button
            onClick={(e) => { e.stopPropagation(); goTo(idx - 1); }}
            aria-label="Previous photo"
            className="absolute left-0 top-0 bottom-0 w-16 z-20 flex items-center justify-center text-white/30 hover:text-primary hover:bg-black/20 transition-all opacity-0 group-hover:opacity-100"
          >
            <span className="text-4xl font-light" aria-hidden="true">‹</span>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); goTo(idx + 1); }}
            aria-label="Next photo"
            className="absolute right-0 top-0 bottom-0 w-16 z-20 flex items-center justify-center text-white/30 hover:text-primary hover:bg-black/20 transition-all opacity-0 group-hover:opacity-100"
          >
            <span className="text-4xl font-light" aria-hidden="true">›</span>
          </button>
        </div>
      )}

      {/* 5. Индикаторы (Dots) - Делаем их "активными" полосками */}
      {total > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex rounded-full bg-black/20 backdrop-blur-sm">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="flex items-center justify-center px-1.5 py-[20px] first:pl-3 last:pr-3"
              aria-label={`Go to slide ${i + 1}`}
            >
              <span className={`h-1 rounded-full transition-all duration-300 block ${
                i === idx ? 'w-6 bg-primary' : 'w-1.5 bg-white/40 hover:bg-white/60'
              }`} />
            </button>
          ))}
        </div>
      )}
      
      {/* Метка типа (Top Right) */}
      <div className="absolute top-4 right-4 z-20">
        {isLot ? (
          <div className="bg-primary px-2 py-1 font-mono-tactical text-[9px] text-black font-bold tracking-widest uppercase shadow-lg">
             {lotCount} UNITS
          </div>
        ) : (
          <div className="bg-white/10 backdrop-blur-md border border-white/20 px-2 py-1 font-mono-tactical text-[9px] text-white/90 tracking-widest uppercase">
            PHOTO_LOG
          </div>
        )}
      </div>
    </div>
  );
};
// ─────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────
const Vehicles = () => {
  const { t } = useLang();
  const [activeFilter, setActiveFilter] = useState('ВСІ');
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered =
    activeFilter === 'ВСІ'
      ? vehicleData
      : vehicleData.filter((v) => v.model.toUpperCase().includes(activeFilter));

  return (
    <div className="pt-14 bg-background">
      <Helmet>
        <title>{t('Передані авто — Зоря Перемоги', 'Delivered Vehicles — Zorya Peremohy')}</title>
        <meta name="description" content={t('36+ автомобілів 4×4 переданих підрозділам ЗСУ фондом Зоря Перемоги. Toyota Hilux, Mitsubishi, Nissan, Ford та інші.', '36+ 4x4 vehicles delivered to UAF units by Zorya Peremohy Foundation. Toyota Hilux, Mitsubishi, Nissan, Ford and more.')} />
        <meta property="og:title" content={t('Передані авто — Зоря Перемоги', 'Delivered Vehicles — Zorya Peremohy')} />
        <meta property="og:url" content="https://www.zorya.od.ua/vehicles" />
      </Helmet>

      {/* Header */}
      <section className="bg-card py-16 border-b border-border grid-overlay">
        <div className="container mx-auto px-4 relative">
          <ScrollReveal>
            <h1 className="font-bebas text-[clamp(48px,10vw,80px)] leading-[1] mb-4">
              <span className="text-foreground block">{t('ПЕРЕДАНІ', 'DELIVERED')}</span>
              <span className="text-primary block">{t('АВТО', 'VEHICLES')}</span>
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* Sticky filter */}
      <div className="sticky top-14 z-30 bg-background/95 backdrop-blur-md border-b border-border shadow-xl">
        {/* MOBILE: select-style filter */}
        <div className="md:hidden px-4 py-3">
          <p className="font-mono-tactical text-[9px] text-muted-foreground tracking-widest uppercase mb-1.5">
            {t('// ФІЛЬТР ЗА МАРКОЮ', '// FILTER BY BRAND')}
          </p>
          <button
            onClick={() => setFilterOpen(v => !v)}
            aria-expanded={filterOpen}
            aria-label={t('Фільтр за маркою', 'Filter by brand')}
            className={`w-full flex items-center justify-between px-3 py-3 border transition-colors ${
              filterOpen
                ? 'bg-white/8 border-primary/60'
                : 'bg-white/5 border-border hover:border-border/80'
            }`}
          >
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={12} className="text-muted-foreground shrink-0" />
              <span className="font-mono-tactical text-[12px] font-bold tracking-widest uppercase text-foreground">
                {activeFilter === 'ВСІ' ? t('ВСІ МАРКИ', 'ALL BRANDS') : activeFilter}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {activeFilter !== 'ВСІ' && (
                <span className="font-mono-tactical text-[9px] text-black bg-primary px-1.5 py-0.5 leading-none font-bold">
                  {filtered.length}
                </span>
              )}
              <ChevronDown
                size={16}
                className={`text-foreground transition-transform duration-300 ${filterOpen ? 'rotate-180' : ''}`}
              />
            </div>
          </button>

          <motion.div
            initial={false}
            animate={filterOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pt-2 grid grid-cols-3 gap-1.5">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => {
                    setActiveFilter(f);
                    setFilterOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`font-mono-tactical text-[10px] tracking-widest px-2 py-3 border transition-all active:scale-95 ${
                    activeFilter === f
                      ? 'bg-primary text-black border-primary font-bold'
                      : 'bg-white/5 text-muted-foreground border-white/10 hover:border-white/30'
                  }`}
                >
                  {f === 'ВСІ' ? t('ВСІ', 'ALL') : f}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* DESKTOP: horizontal scroll */}
        <div className="hidden md:block">
          <div className="container mx-auto px-4 relative flex items-center py-4">
            <div className="flex gap-2 overflow-x-auto no-scrollbar scroll-smooth">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={(e) => {
                    setActiveFilter(f);
                    e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`font-mono-tactical text-[10px] tracking-widest px-5 py-2.5 border transition-all duration-300 whitespace-nowrap active:scale-95 ${
                    activeFilter === f
                      ? 'bg-primary text-black border-primary font-bold shadow-[0_0_15px_rgba(var(--primary-rgb),0.3)]'
                      : 'bg-white/5 text-muted-foreground border-white/10 hover:border-white/30'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Результати пошуку (кількість) */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="h-[1px] flex-grow bg-white/5"></div>
          <span className="font-mono-tactical text-[9px] text-white/60 uppercase tracking-[0.3em]">
            Знайдено: {filtered.length} одиниць
          </span>
          <div className="h-[1px] flex-grow bg-white/5"></div>
        </div>
      </div>

      {/* Cards */}
      <section className="py-8 pb-20">
        <div className="container mx-auto px-4 space-y-8 md:space-y-12">
          {filtered.map((v, i) => {
            const isLot = !!v.sub_vehicles;
            return (
              <ScrollReveal key={v.id} delay={i * 0.05}>
                <div className="tactical-card border border-border bg-card/30 overflow-hidden">

                  {/*
                    MOBILE:  flex-col → заголовок вверху, фото, потом весь контент
                    DESKTOP: grid 2 cols → фото слева, контент справа
                  */}
                  <div className="flex flex-col md:grid md:grid-cols-2 md:min-h-[550px]">

                    {/* ── MOBILE HEADER (скрыт на десктопе) ── */}
                    <div className="md:hidden px-5 pt-5 pb-3 border-b border-border/40">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-primary animate-pulse flex-shrink-0" />
                        <span className="font-mono-tactical text-[9px] text-primary tracking-[0.2em] uppercase">
                          Log_Entry // Unit {v.id.toString().padStart(3, '0')}
                        </span>
                      </div>
                      <h2 className="font-bebas text-[clamp(28px,8vw,42px)] text-foreground leading-none mb-2">
                        {v.model}
                      </h2>
                      <span className="font-mono-tactical text-[9px] text-primary/70 tracking-widest uppercase border border-primary/20 px-2 py-1 inline-block">
                        {v.unit}
                      </span>
                    </div>

                    {/* ── IMAGE ── */}
                    <div className="relative border-b md:border-b-0 md:border-r border-border bg-surface h-[300px] md:h-auto overflow-hidden">
                      {v.images.length === 0 ? (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-[hsl(80_10%_4%)]">
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-primary/60 animate-pulse inline-block" />
                            <span className="font-mono-tactical text-[10px] text-primary/60 tracking-widest uppercase">СТАТУС: ОБРОБКА</span>
                          </div>
                          <div className="border border-primary/20 px-6 py-3 text-center">
                            <p className="font-mono-tactical text-[9px] text-muted-foreground/50 tracking-wider">ФОТО БУДЕ ДОДАНО НАЙБЛИЖЧИМ ЧАСОМ</p>
                          </div>
                        </div>
                      ) : (
                        <Carousel
                          images={v.images}
                          alt={v.model}
                          isLot={isLot}
                          lotCount={v.sub_vehicles?.length}
                          priority={i === 0}
                        />
                      )}
                    </div>

                    {/* ── CONTENT ── */}
                    <div className="flex flex-col justify-between p-5 md:p-10 gap-5">
                      <div>

                        {/* desktop-only header (hidden on mobile since shown above image) */}
                        <div className="hidden md:block mb-4">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-2 h-2 bg-primary animate-pulse flex-shrink-0" />
                            <span className="font-mono-tactical text-[9px] text-primary tracking-[0.2em] uppercase">
                              Log_Entry // Unit {v.id.toString().padStart(3, '0')}
                            </span>
                          </div>
                          <h2 className="font-bebas text-[clamp(28px,4vw,52px)] text-foreground leading-none mb-3">
                            {v.model}
                          </h2>
                          <div className="mb-4">
                            <span className="font-mono-tactical text-[9px] text-primary/70 tracking-widest uppercase border border-primary/20 px-2 py-1 inline-block">
                              {v.unit}
                            </span>
                          </div>
                        </div>

                        {/* ── DESCRIPTION — always rendered, never hidden ── */}
                        <p className="text-muted-foreground text-sm font-body font-light leading-relaxed border-l-2 border-border pl-4 italic mb-5">
                          {t(v.desc_ua, v.desc_en)}
                        </p>

                        {/* specs / manifest */}
                        {v.sub_vehicles ? (
                          <div>
                            <span className="font-mono-tactical text-[8px] text-muted-foreground uppercase tracking-[0.3em] block mb-3 border-b border-border pb-1">
                              Manifest_Assets:
                            </span>
                            <div className="grid grid-cols-2 md:grid-cols-1 gap-2 md:gap-3">
                              {v.sub_vehicles.map((sub, si) => (
                                <div key={si} className="flex flex-col border-l border-primary/30 pl-3">
                                  <span className="font-bebas text-lg text-foreground/90 tracking-wide leading-tight">
                                    {sub.name}
                                  </span>
                                  <span className="font-mono-tactical text-[8px] text-primary/70 uppercase leading-none mt-0.5">
                                    {sub.detail}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 gap-1.5">
                            {v.specs?.map((spec, si) => (
                              <div
                                key={si}
                                className="border border-white/5 p-2 font-mono-tactical text-[9px] text-muted-foreground bg-white/[0.01] flex items-center gap-2"
                              >
                                <span className="w-1 h-1 bg-primary/40 flex-shrink-0" />
                                {spec}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* footer */}
                      <div className="pt-4 border-t border-border/50 grid grid-cols-2 gap-4">
                        <div>
                          <span className="block font-mono-tactical text-[8px] text-muted-foreground uppercase mb-1">
                            Deployment Date:
                          </span>
                          <span className="font-bebas text-xl md:text-2xl text-foreground tracking-wider">
                            {v.date}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <span className="block font-mono-tactical text-[8px] text-muted-foreground uppercase mb-1">
                            Operational Area:
                          </span>
                          <span className="font-bebas text-xl md:text-2xl text-primary tracking-wider block leading-tight">
                            {v.location}
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Vehicles;

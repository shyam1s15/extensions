import { TestCase, Vehicle } from '../types/extension';

export const DEFAULT_TEST_CASES: TestCase[] = [
  {
    id: 'screenshot-nexon',
    label: 'Screenshot: Tata Nexon 2023 card',
    cardText: 'Tata Nexon\nRs 8,75,000\n2023 - 39,000 km\nHarbhai Wala, Bengaluru\nYesterday',
    urlSlug: '',
    expectedVehicleId: 'TATA_NEXON',
    category: 'screenshot',
    note: 'Exact card from your screenshot: fuel is omitted and 2023 overlaps facelift/pre-facelift.'
  },
  {
    id: 'xuv-300-space',
    label: 'Mahindra XUV 300 (space split)',
    cardText: 'Mahindra XUV 300 W8 Optional Diesel\nRs 6,85,000\n2020 - 54,000 km\nIndiranagar, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'MAHINDRA_XUV300',
    category: 'split_token',
    note: 'Old matcher expects "XUV300" with no space, so "XUV 300" fails completely.'
  },
  {
    id: 'nexon-ev-trap',
    label: 'Tata Nexon EV (misclassified as ICE)',
    cardText: 'Tata Nexon EV XZ+ Lux 2022\nRs 9,40,000\n2022 - 31,000 km\nWhitefield, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'TATA_NEXON_EV',
    category: 'ev_trap',
    note: 'Old matcher lacks TATA_NEXON_EV in user-data.js, so it falls into ICE TATA_NEXON.'
  },
  {
    id: 'maruthi-breeza-typo',
    label: 'Maruthi Vitara Breeza (typos)',
    cardText: 'Maruthi Vitara Breeza ZXI+ AT\nRs 6,50,000\n2019 - 48,000 km\nHSR Layout, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'MARUTI_BREZZA',
    category: 'typo',
    note: 'Common Indian listing typos: "Maruthi" and "Breeza" miss exact alias matching.'
  },
  {
    id: 'slug-only-fuel',
    label: 'URL slug rescues hidden fuel & trim',
    cardText: 'Tata Nexon\nRs 6,95,000\n2023 - 26,000 km\nKoramangala, Bengaluru',
    urlSlug: 'https://www.olx.in/item/tata-nexon-creative-plus-12-revotron-petrol-2023-iid-1792045112',
    expectedVehicleId: 'TATA_NEXON',
    category: 'url_slug',
    note: 'Card omits fuel and generation; URL slug reveals Creative+ (Gen 2) + Revotron Petrol.'
  },
  {
    id: 'grand-i10-nios-typo',
    label: 'Grnd i 10 Nioz Sportz (hyphen/typo)',
    cardText: 'Hyundai Grnd i-10 Nioz Sportz CNG\nRs 5,65,000\n2021 - 37,000 km\nJP Nagar, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'HYUNDAI_GRAND_I10_NIOS',
    category: 'typo',
    note: 'Split "i-10" plus typos "Grnd" and "Nioz" break strict token matching.'
  },
  {
    id: 'ecosport-split',
    label: 'Ford Eco Sport Titanium (split)',
    cardText: 'Ford Eco Sport 1.5 TDCi Titanium\nRs 5,20,000\n2018 - 64,000 km\nHebbal, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'FORD_ECOSPORT',
    category: 'split_token',
    note: '"Eco Sport" has a space while alias is "EcoSport"; TDCi also hides diesel fuel.'
  },
  {
    id: 'baleno-alpha-typo',
    label: 'Maruti Balno Alpha CVT',
    cardText: 'Maruti Balno Alpha 1.2 CVT\nRs 5,85,000\n2019 - 41,000 km\nJayanagar, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'MARUTI_BALENO',
    category: 'typo',
    note: 'Missing vowel in "Balno" defeats exact match; CVT picks petrol automatic.'
  },
  {
    id: 'altroz-icng-code',
    label: 'Tata Altrozz XZ i-CNG',
    cardText: 'Tata Altrozz XZ i-CNG 2023\nRs 6,90,000\n2023 - 19,000 km\nMarathahalli, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'TATA_ALTROZ',
    category: 'engine_clue',
    note: 'Typo "Altrozz" + "i-CNG" hyphenation breaks both model and fuel detection.'
  },
  {
    id: 'tiago-dot-ev',
    label: 'Tata Tiago.ev LR XZ+',
    cardText: 'Tata Tiago.ev LR XZ+ Tech Lux\nRs 6,80,000\n2023 - 22,000 km\nElectronic City, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'TATA_TIAGO_EV',
    category: 'ev_trap',
    note: 'If Tiago matches before Tiago EV, battery warnings and EV range get dropped.'
  },
  {
    id: 'nexon-trim-clue',
    label: 'Tata Nexon Fearless 2023 (trim clue)',
    cardText: 'Tata Nexon Fearless Plus DCA\nRs 9,10,000\n2023 - 18,000 km\nMalleshwaram, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'TATA_NEXON',
    category: 'trim_clue',
    note: '"Fearless" and "DCA" prove 2023 Gen 2 Facelift petrol without saying "facelift" or "petrol".'
  },
  {
    id: 'nexon-pre-trim',
    label: 'Tata Nexon XZ+ Revotorq 2023 (pre-facelift)',
    cardText: 'Tata Nexon XZ+ (O) Revotorq\nRs 7,85,000\n2023 - 44,000 km\nYelahanka, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'TATA_NEXON',
    category: 'engine_clue',
    note: '"XZ+" means Gen 1 facelift (not Gen 2) and "Revotorq" means diesel.'
  },
  {
    id: 'i20-space-crdi',
    label: 'Hyundai i 20 Asta CRDi (split + engine)',
    cardText: 'Hyundai i 20 Asta (O) CRDi\nRs 5,45,000\n2018 - 62,000 km\nRajajinagar, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'HYUNDAI_I20',
    category: 'engine_clue',
    note: '"i 20" breaks token matching and "CRDi" signals diesel.'
  },
  {
    id: 'amaze-ivtec-year',
    label: 'Honda Amaz VX i-VTEC (noisy year text)',
    cardText: 'Honda Amaz VX CVT i-VTEC - Upgrading to 2026 model\nRs 5,95,000\n2020 - 38,000 km\nBTM Layout, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'HONDA_AMAZE',
    category: 'typo',
    note: 'Old detectYear() grabs "2026" from seller text instead of listing year "2020".'
  },
  {
    id: 'magnite-typo',
    label: 'Nissan Magnit XV Turbo CVT',
    cardText: 'Nissan Magnit XV Turbo CVT\nRs 6,40,000\n2021 - 33,000 km\nSarjapur Road, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'NISSAN_MAGNITE',
    category: 'typo',
    note: 'Dropped trailing "e" in "Magnit" breaks exact matching.'
  },
  {
    id: 'kiger-rxz-typo',
    label: 'Renault Kigr RXZ AMT',
    cardText: 'Renault Kigr RXZ Dual Tone AMT\nRs 5,90,000\n2022 - 28,000 km\nBellandur, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'RENAULT_KIGER',
    category: 'typo',
    note: 'Dropped "e" in "Kigr" breaks exact alias matching.'
  },
  {
    id: 'swift-vxi-typo',
    label: 'Maruthi Swft VXi AMT',
    cardText: 'Maruthi Swft VXi AMT 2021\nRs 5,40,000\n2021 - 36,000 km\nBanashankari, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'MARUTI_SWIFT',
    category: 'typo',
    note: 'Double typo "Maruthi Swft" misses both make and model exactly.'
  },
  {
    id: 'duster-dci',
    label: 'Renault Dustr 110PS dCi',
    cardText: 'Renault Dustr RXZ 110 PS dCi\nRs 4,85,000\n2017 - 79,000 km\nRT Nagar, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'RENAULT_DUSTER',
    category: 'engine_clue',
    note: 'Typo "Dustr" + "dCi" engine code indicating diesel.'
  },
  {
    id: 'jazz-idtec',
    label: 'Honda Jazz VX i-DTEC',
    cardText: 'Honda Jazz VX 1.5 i-DTEC 2018\nRs 4,95,000\n2018 - 68,000 km\nKalyan Nagar, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'HONDA_JAZZ',
    category: 'engine_clue',
    note: 'Matches Jazz and infers diesel from i-DTEC even without the word "diesel".'
  },
  {
    id: 'xuv-3xo',
    label: 'Mahindra XUV 3XO AX5',
    cardText: 'Mahindra XUV 3XO AX5 Turbo MT\nRs 8,95,000\n2024 - 11,000 km\nBannerghatta Road, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'MAHINDRA_XUV300',
    category: 'split_token',
    note: 'XUV 3XO is the refreshed XUV300; old alias was literally "Mahindra XUV 3XO predecessor".'
  },
  {
    id: 'missing-punch',
    label: 'Tata Punch Accomplished (missing model)',
    cardText: 'Tata Punch Accomplished Rhythm Pack\nRs 6,25,000\n2022 - 24,000 km\nVijayanagar, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'TATA_PUNCH',
    category: 'missing_model',
    note: 'Exists in kb.js but missing from user-data.js. Import the missing-model pack in Aliases & Data.'
  },
  {
    id: 'missing-venue',
    label: 'Hyundai Venue SX Turbo (missing model)',
    cardText: 'Hyundai Venue SX(O) 1.0 Turbo DCT\nRs 6,90,000\n2020 - 46,000 km\nBasavanagudi, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'HYUNDAI_VENUE',
    category: 'missing_model',
    note: 'Popular under-7L compact SUV missing from both user-data.js and kb.js.'
  },
  {
    id: 'missing-sonet',
    label: 'Kia Sonet HTK+ (missing model)',
    cardText: 'Kia Sonet HTK Plus 1.2 Petrol\nRs 6,80,000\n2021 - 35,000 km\nYeshwanthpur, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'KIA_SONET',
    category: 'missing_model',
    note: 'Popular under-7L compact SUV missing from user-data.js.'
  },
  {
    id: 'curvv-ref',
    label: 'Tata Curvv Creative S (reference only)',
    cardText: 'Tata Curvv Creative Plus S 2024\nRs 13,50,000\n2024 - 9,000 km\nSadashivanagar, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'TATA_CURVV',
    category: 'trim_clue',
    note: 'Reference-only model; over budget, should keep REFERENCE_ONLY flag.'
  },
  {
    id: 'catalog-fronx',
    label: 'Maruti Fronx Delta+ AMT (₹10–15L)',
    cardText: 'Maruti Fronx Delta Plus 1.2 AMT\nRs 8,40,000\n2023 - 19,000 km\nHSR Layout, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'MARUTI_FRONX',
    category: 'missing_model',
    note: 'Part of the ₹10–15 lakh new-car expansion catalog.'
  },
  {
    id: 'catalog-city-ehev',
    label: 'Honda City e:HEV Hybrid (₹15–20L)',
    cardText: 'Honda City ZX e:HEV Hybrid\nRs 15,80,000\n2023 - 22,000 km\nIndiranagar, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'HONDA_CITY',
    category: 'engine_clue',
    note: 'Infers strong hybrid from "e:HEV" badge in the ₹15–20L catalog.'
  },
  {
    id: 'catalog-xuv700-split',
    label: 'Mahindra XUV 700 AX5 Diesel (₹15–20L)',
    cardText: 'Mahindra XUV 700 AX5 mHawk AT\nRs 17,40,000\n2022 - 38,000 km\nWhitefield, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'MAHINDRA_XUV700',
    category: 'split_token',
    note: 'Space-split "XUV 700" + mHawk diesel engine clue.'
  },
  {
    id: 'catalog-virtus-gt',
    label: 'Volkswagon Virtus GT DSG (₹15–20L)',
    cardText: 'Volkswagon Virtus GT 1.5 TSI DSG\nRs 15,20,000\n2023 - 17,000 km\nKoramangala, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'VW_VIRTUS',
    category: 'typo',
    note: 'Make typo "Volkswagon" + TSI/DSG petrol automatic inference.'
  },
  {
    id: 'catalog-grand-vitara',
    label: 'Maruti Grand Vitara Alpha+ (₹15–20L)',
    cardText: 'Maruti Grand Vitara Alpha Plus Strong Hybrid\nRs 16,90,000\n2023 - 14,000 km\nJayanagar, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'MARUTI_GRAND_VITARA',
    category: 'missing_model',
    note: 'Distinguishes Strong Hybrid (21+ km/l real) from mild hybrid.'
  },
  {
    id: 'catalog-windsor-ev',
    label: 'MG Windsor EV Essence (₹15–20L)',
    cardText: 'MG Windsor EV Essence 38kWh\nRs 13,20,000\n2025 - 7,000 km\nSarjapur Road, Bengaluru',
    urlSlug: '',
    expectedVehicleId: 'MG_WINDSOR_EV',
    category: 'ev_trap',
    note: 'Flags BaaS battery-ownership verification in watch items.'
  }
];

export const RECOMMENDED_ALIAS_PATCHES: Record<string, string[]> = {
  TATA_NEXON: ['Nexon', 'Tata Nexon', 'Nexon XZ', 'Nexon Creative', 'Nexon Fearless'],
  MARUTI_BALENO: ['Baleno', 'Maruti Baleno', 'Maruti Suzuki Baleno', 'Nexa Baleno'],
  HYUNDAI_I20: ['i20', 'i 20', 'Elite i20', 'Hyundai i20', 'i20 Active', 'i20 Sportz', 'i20 Asta'],
  TATA_ALTROZ: ['Altroz', 'Tata Altroz', 'Altroz iCNG'],
  MARUTI_BREZZA: ['Vitara Brezza', 'Brezza', 'Maruti Brezza', 'Breeza', 'Vitara Breeza'],
  HONDA_AMAZE: ['Amaze', 'Honda Amaze', 'Amaze iVTEC'],
  TATA_TIAGO: ['Tiago', 'Tata Tiago', 'Tiago NRG', 'Tiago iCNG'],
  TATA_TIAGO_EV: ['Tiago EV', 'Tiago.ev', 'Tata Tiago EV', 'Tata Tiago electric'],
  MARUTI_SWIFT: ['Swift', 'Maruti Swift', 'Maruti Suzuki Swift'],
  HYUNDAI_GRAND_I10_NIOS: ['Grand i10 Nios', 'i10 Nios', 'Grand i 10 Nios', 'Nios'],
  NISSAN_MAGNITE: ['Magnite', 'Nissan Magnite'],
  RENAULT_KIGER: ['Kiger', 'Renault Kiger'],
  MAHINDRA_XUV300: ['XUV300', 'XUV 300', 'XUV-300', 'Mahindra XUV300', 'XUV 3XO', 'XUV3XO'],
  FORD_ECOSPORT: ['EcoSport', 'Eco Sport', 'Ford EcoSport', 'Ford Eco Sport'],
  HONDA_JAZZ: ['Jazz', 'Honda Jazz'],
  RENAULT_DUSTER: ['Duster', 'Renault Duster'],
  TATA_CURVV: ['Curvv', 'Tata Curvv']
};

export const MISSING_MODEL_PACK: Vehicle[] = [
  {
    id: 'TATA_NEXON_EV',
    make: 'Tata',
    model: 'Nexon EV',
    aliases: ['Nexon EV', 'Tata Nexon EV', 'Nexon.ev', 'Nexon electric', 'Nexon EV Max', 'Nexon EV Prime'],
    priorityMaster: 'MEDIUM',
    budgetFit: 'POSSIBLE_FOR_EARLY_YEARS',
    notes: ['Added to stop Nexon EV listings from mis-matching ICE TATA_NEXON.'],
    isCustom: true,
    generations: [
      {
        id: 'NEXON_EV_GEN1',
        label: 'Gen 1 / Prime / Max (2020-2023)',
        yearStart: 2020,
        yearEnd: 2023,
        powertrains: [
          {
            fuel: 'ELECTRIC',
            engine: 'Permanent magnet synchronous motor (30.2 kWh)',
            cc: null,
            code: 'PMSM_30_2',
            gearbox: ['AT'],
            claimed: { value: 312, unit: 'KM_PER_CHARGE', basis: 'ARAI Gen 1' },
            real: { value: 185, unit: 'KM_PER_CHARGE', basis: 'indicative city/mixed range' },
            battery: { chemistry: 'LFP', capacityKwh: [30.2], claimedRangeKm: [312], sohRequired: true },
            histPrices: [],
            confidence: 'MEDIUM'
          },
          {
            fuel: 'ELECTRIC',
            engine: 'Permanent magnet synchronous motor (40.5 kWh Max)',
            cc: null,
            code: 'PMSM_40_5',
            gearbox: ['AT'],
            claimed: { value: 437, unit: 'KM_PER_CHARGE', basis: 'ARAI Max' },
            real: { value: 285, unit: 'KM_PER_CHARGE', basis: 'indicative mixed range' },
            battery: { chemistry: 'LFP', capacityKwh: [40.5], claimedRangeKm: [437], sohRequired: true },
            histPrices: [],
            confidence: 'MEDIUM'
          }
        ],
        clues: ['XM/XZ+/XZ+ Lux badges; EV blue accents; Prime (30.2 kWh) vs Max (40.5 kWh).'],
        watch: ['Mandatory OEM battery SOH readout; check HV coolant leaks and DC fast-charge history.'],
        checklist: [
          'Verify battery warranty transferability and 8-year / 1.6 lakh km terms.',
          'Check SOH via dealer scanner — do not rely only on dashboard range.',
          'Inspect underbody battery guard plate for dents or scraping.'
        ]
      },
      {
        id: 'NEXON_EV_FACELIFT',
        label: 'Facelift MR / LR / 45 (2023+)',
        yearStart: 2023,
        yearEnd: null,
        powertrains: [
          {
            fuel: 'ELECTRIC',
            engine: 'MR / LR / 45 kWh PMSM',
            cc: null,
            code: 'PMSM_FL',
            gearbox: ['AT'],
            claimed: { value: 465, unit: 'KM_PER_CHARGE', basis: 'ARAI LR (2023-24)' },
            real: { value: 310, unit: 'KM_PER_CHARGE', basis: 'indicative mixed range' },
            battery: { chemistry: 'LFP', capacityKwh: [30, 40.5, 45], claimedRangeKm: [325, 465, 489], sohRequired: true },
            histPrices: [],
            confidence: 'MEDIUM'
          }
        ],
        clues: ['Creative/Fearless/Empowered trims; MR (30 kWh), LR (40.5 kWh), 45 (45 kWh).'],
        watch: ['Check software updates, regen brake behaviour, infotainment glitches, and battery SOH.'],
        checklist: [
          'Confirm exact battery pack (30 / 40.5 / 45 kWh) on RC and invoice.',
          'Verify home charger, portable charger, and installation paperwork.'
        ]
      }
    ]
  },
  {
    id: 'TATA_PUNCH',
    make: 'Tata',
    model: 'Punch',
    aliases: ['Punch', 'Tata Punch', 'Punch iCNG'],
    excludeTerms: ['punch ev', 'punch.ev'],
    priorityMaster: 'HIGH',
    budgetFit: 'GOOD',
    notes: ['Matches Tata Punch from kb.js; strong sub-₹7L contender.'],
    isCustom: true,
    generations: [
      {
        id: 'PUNCH_GEN1',
        label: 'First generation (2021+)',
        yearStart: 2021,
        yearEnd: null,
        powertrains: [
          {
            fuel: 'PETROL',
            engine: '1.2L Revotron',
            cc: 1199,
            code: 'REVOTRON_1.2',
            gearbox: ['MT', 'AMT'],
            claimed: { value: 20.1, unit: 'KM_PER_L', basis: 'ARAI' },
            real: { value: 14.5, unit: 'KM_PER_L', basis: 'indicative mixed use' },
            battery: null,
            histPrices: [],
            confidence: 'MEDIUM'
          },
          {
            fuel: 'CNG',
            engine: '1.2L Revotron iCNG',
            cc: 1199,
            code: 'ICNG_1.2',
            gearbox: ['MT'],
            claimed: { value: 26.9, unit: 'KM_PER_KG', basis: 'ARAI' },
            real: { value: 20.5, unit: 'KM_PER_KG', basis: 'indicative mixed use' },
            battery: null,
            histPrices: [],
            confidence: 'MEDIUM'
          }
        ],
        clues: ['Pure, Adventure, Accomplished, Creative trims.'],
        watch: ['Inspect AMT jerkiness in traffic, 3-cylinder vibration, and infotainment stability.'],
        checklist: ['Check service invoices, tyre wear, RC, insurance, and chassis integrity.']
      }
    ]
  },
  {
    id: 'HYUNDAI_VENUE',
    make: 'Hyundai',
    model: 'Venue',
    aliases: ['Venue', 'Hyundai Venue'],
    priorityMaster: 'HIGH',
    budgetFit: 'GOOD_FOR_OLDER_YEARS',
    notes: ['Popular Bengaluru sub-4m SUV frequently listed under ₹7 lakh (2019-2021).'],
    isCustom: true,
    generations: [
      {
        id: 'VENUE_GEN1',
        label: 'First generation (2019+)',
        yearStart: 2019,
        yearEnd: null,
        powertrains: [
          {
            fuel: 'PETROL',
            engine: '1.2L Kappa / 1.0L Turbo GDi',
            cc: 1197,
            code: 'KAPPA_1.2',
            gearbox: ['MT', 'IMT', 'DCT'],
            claimed: { value: 17.5, unit: 'KM_PER_L', basis: 'ARAI' },
            real: { value: 12.5, unit: 'KM_PER_L', basis: 'indicative mixed use' },
            battery: null,
            histPrices: [],
            confidence: 'MEDIUM'
          },
          {
            fuel: 'DIESEL',
            engine: '1.5L CRDi',
            cc: 1493,
            code: 'CRDI_1.5',
            gearbox: ['MT'],
            claimed: { value: 23.4, unit: 'KM_PER_L', basis: 'ARAI' },
            real: { value: 17.5, unit: 'KM_PER_L', basis: 'indicative mixed use' },
            battery: null,
            histPrices: [],
            confidence: 'MEDIUM'
          }
        ],
        clues: ['E, S, S+, SX, SX(O) trims.'],
        watch: ['DCT overheating warnings on turbo petrol; DPF regen issues on BS6 diesel.'],
        checklist: ['Verify full Hyundai service history and DCT clutch actuator logs.']
      }
    ]
  },
  {
    id: 'KIA_SONET',
    make: 'Kia',
    model: 'Sonet',
    aliases: ['Sonet', 'Kia Sonet'],
    priorityMaster: 'MEDIUM',
    budgetFit: 'POSSIBLE_FOR_EARLY_YEARS',
    notes: ['Early 2020-2021 petrol variants occasionally dip into ₹6.5–7 lakh range.'],
    isCustom: true,
    generations: [
      {
        id: 'SONET_GEN1',
        label: 'First generation (2020+)',
        yearStart: 2020,
        yearEnd: null,
        powertrains: [
          {
            fuel: 'PETROL',
            engine: '1.2L Smartstream / 1.0L Turbo',
            cc: 1197,
            code: 'SMARTSTREAM_1.2',
            gearbox: ['MT', 'IMT', 'DCT'],
            claimed: { value: 18.4, unit: 'KM_PER_L', basis: 'ARAI' },
            real: { value: 13.0, unit: 'KM_PER_L', basis: 'indicative mixed use' },
            battery: null,
            histPrices: [],
            confidence: 'MEDIUM'
          },
          {
            fuel: 'DIESEL',
            engine: '1.5L CRDi',
            cc: 1493,
            code: 'CRDI_1.5',
            gearbox: ['MT', 'AT'],
            claimed: { value: 24.1, unit: 'KM_PER_L', basis: 'ARAI' },
            real: { value: 18.0, unit: 'KM_PER_L', basis: 'indicative mixed use' },
            battery: null,
            histPrices: [],
            confidence: 'MEDIUM'
          }
        ],
        clues: ['HTE, HTK, HTK+, HTX, GTX+ trims.'],
        watch: ['DCT wear, rear AC/suspension stiffness, and DPF codes on BS6 diesel.'],
        checklist: ['Check Kia service records, insurance claims, and OBD scan.']
      }
    ]
  }
];

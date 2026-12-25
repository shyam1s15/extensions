import { Vehicle } from '../types/extension';

export interface CatalogEntry {
  bracket: '10_15l' | '15_20l';
  newOnRoadLabel: string;
  bodyType: string;
  vehicle: Vehicle;
}

const STD_CHECKLIST = [
  'Verify RC, VIN/chassis number, manufacture month/year, insurance validity, hypothecation closure and ownership count.',
  'Check authorised service invoices, odometer consistency, tyre DOT dates and battery age.',
  'Inspect chassis rails, pillars, apron, boot floor and underbody for structural repairs or flood signs.',
  'Cold-start engine, scan all ECUs with OBD reader, road-test at city and highway speeds.'
];

const EV_CHECKLIST = [
  'Read battery SOH using OEM-capable diagnostic tool (do not judge only from dashboard range).',
  'Verify battery warranty start date, km/year limits and transferability in writing.',
  'Inspect underbody battery guard plate for dents, scraping or moisture signs.',
  'Confirm home AC charger, portable charger and installation invoice are included.'
];

export const INDIA_CATALOG_10_20L: CatalogEntry[] = [
  // =========================================================================
  // ₹10–15 LAKH NEW ON-ROAD (High-volume OLX India models)
  // =========================================================================
  {
    bracket: '10_15l',
    newOnRoadLabel: 'Rs 6.5–11.5 lakh',
    bodyType: 'Micro SUV',
    vehicle: {
      id: 'TATA_PUNCH',
      make: 'Tata',
      model: 'Punch',
      aliases: ['Punch', 'Tata Punch', 'Punch iCNG', 'Punch Camo', 'Punch Kaziranga'],
      excludeTerms: ['punch ev', 'punch.ev', 'punch electric'],
      priorityMaster: 'HIGH',
      budgetFit: 'GOOD',
      notes: ['High-demand compact SUV; petrol and twin-cylinder CNG both appear frequently on OLX.'],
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
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 900000, model_year: 2023 }],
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
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1020000, model_year: 2024 }],
              confidence: 'MEDIUM'
            }
          ],
          clues: ['Pure, Adventure, Accomplished, Creative trims.'],
          watch: ['AMT low-speed jerkiness, 3-cylinder idle vibration and infotainment freezes.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '10_15l',
    newOnRoadLabel: 'Rs 10.5–15.5 lakh',
    bodyType: 'Electric SUV',
    vehicle: {
      id: 'TATA_PUNCH_EV',
      make: 'Tata',
      model: 'Punch EV',
      aliases: ['Punch EV', 'Punch.ev', 'Tata Punch EV', 'Tata Punch electric'],
      priorityMaster: 'MEDIUM',
      budgetFit: 'POSSIBLE_WITH_BATTERY_DUE_DILIGENCE',
      notes: ['Separate from ICE Punch; dedicated acti.ev platform (25 kWh MR / 35 kWh LR).'],
      isCustom: true,
      generations: [
        {
          id: 'PUNCH_EV_GEN1',
          label: 'First generation (2024+)',
          yearStart: 2024,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'ELECTRIC',
              engine: 'PMSM (25 kWh MR / 35 kWh LR)',
              cc: null,
              code: 'PMSM_EV',
              gearbox: ['AT'],
              claimed: { value: 421, unit: 'KM_PER_CHARGE', basis: 'MIDC LR' },
              real: { value: 265, unit: 'KM_PER_CHARGE', basis: 'indicative mixed range' },
              battery: { chemistry: 'LFP', capacityKwh: [25, 35], claimedRangeKm: [315, 421], sohRequired: true },
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1300000, model_year: 2024 }],
              confidence: 'MEDIUM'
            }
          ],
          clues: ['Smart, Adventure, Empowered, Empowered+ trims; front charge port.'],
          watch: ['Software bugs on early 2024 builds, charge-port latch, and mandatory SOH report.'],
          checklist: EV_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '10_15l',
    newOnRoadLabel: 'Rs 9.5–15.5 lakh',
    bodyType: 'Compact SUV',
    vehicle: {
      id: 'HYUNDAI_VENUE',
      make: 'Hyundai',
      model: 'Venue',
      aliases: ['Venue', 'Hyundai Venue', 'Venue N Line', 'Venue Turbo'],
      priorityMaster: 'HIGH',
      budgetFit: 'GOOD_FOR_OLDER_YEARS',
      notes: ['One of the most listed compact SUVs in Bengaluru across ₹5.5–12L used.'],
      isCustom: true,
      generations: [
        {
          id: 'VENUE_GEN1',
          label: 'Gen 1 & 2022 Facelift (2019+)',
          yearStart: 2019,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.2L Kappa / 1.0L Turbo GDi',
              cc: 1197,
              code: 'KAPPA_1.2',
              gearbox: ['MT', 'IMT', 'DCT'],
              claimed: { value: 18.0, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 12.5, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1200000, model_year: 2022 }],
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
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1380000, model_year: 2022 }],
              confidence: 'MEDIUM'
            }
          ],
          clues: ['E, S, S+, SX, SX(O), N6/N8 trims; 2022 facelift adds connected rear lightbar.'],
          watch: ['7-speed DCT overheating warnings in stop-go traffic; BS6 diesel DPF clog warnings.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '10_15l',
    newOnRoadLabel: 'Rs 9.5–16.5 lakh',
    bodyType: 'Compact SUV',
    vehicle: {
      id: 'KIA_SONET',
      make: 'Kia',
      model: 'Sonet',
      aliases: ['Sonet', 'Kia Sonet', 'Sonet HTK', 'Sonet HTX', 'Sonet GTX'],
      priorityMaster: 'MEDIUM',
      budgetFit: 'POSSIBLE_FOR_EARLY_YEARS',
      notes: ['Strong diesel AT and turbo DCT resale; verify exact engine on RC.'],
      isCustom: true,
      generations: [
        {
          id: 'SONET_GEN1',
          label: 'Gen 1 & 2024 Facelift (2020+)',
          yearStart: 2020,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.2L Smartstream / 1.0L Turbo GDi',
              cc: 1197,
              code: 'SMARTSTREAM_1.2',
              gearbox: ['MT', 'IMT', 'DCT'],
              claimed: { value: 18.4, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 12.8, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1250000, model_year: 2023 }],
              confidence: 'MEDIUM'
            },
            {
              fuel: 'DIESEL',
              engine: '1.5L CRDi',
              cc: 1493,
              code: 'CRDI_1.5',
              gearbox: ['MT', 'IMT', 'AT'],
              claimed: { value: 24.1, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 17.8, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1480000, model_year: 2023 }],
              confidence: 'MEDIUM'
            }
          ],
          clues: ['HTE, HTK, HTK+, HTX, GTX+, X-Line trims.'],
          watch: ['DCT wear in traffic, stiff rear suspension and DPF codes on short-trip diesel cars.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '10_15l',
    newOnRoadLabel: 'Rs 9–15 lakh',
    bodyType: 'Crossover SUV',
    vehicle: {
      id: 'MARUTI_FRONX',
      make: 'Maruti Suzuki',
      model: 'Fronx',
      aliases: ['Fronx', 'Maruti Fronx', 'Maruti Suzuki Fronx', 'Nexa Fronx'],
      priorityMaster: 'HIGH',
      budgetFit: 'POSSIBLE_FOR_EARLY_YEARS',
      notes: ['Baleno-based crossover; strong city mileage and low maintenance costs.'],
      isCustom: true,
      generations: [
        {
          id: 'FRONX_GEN1',
          label: 'First generation (2023+)',
          yearStart: 2023,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.2L DualJet / 1.0L Boosterjet Turbo',
              cc: 1197,
              code: 'DUALJET_1.2',
              gearbox: ['MT', 'AMT', 'AT'],
              claimed: { value: 21.8, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 15.8, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1150000, model_year: 2023 }],
              confidence: 'MEDIUM'
            },
            {
              fuel: 'CNG',
              engine: '1.2L S-CNG',
              cc: 1197,
              code: 'SCNG_1.2',
              gearbox: ['MT'],
              claimed: { value: 28.5, unit: 'KM_PER_KG', basis: 'ARAI' },
              real: { value: 22.0, unit: 'KM_PER_KG', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1080000, model_year: 2023 }],
              confidence: 'MEDIUM'
            }
          ],
          clues: ['Sigma, Delta, Delta+, Zeta, Alpha trims; Zeta/Alpha get 1.0L Boosterjet turbo.'],
          watch: ['Verify whether 1.2L NA or 1.0L Boosterjet turbo; check AMT shift smoothness.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '10_15l',
    newOnRoadLabel: 'Rs 7.8–12 lakh',
    bodyType: 'Compact Sedan',
    vehicle: {
      id: 'MARUTI_DZIRE',
      make: 'Maruti Suzuki',
      model: 'Dzire',
      aliases: ['Dzire', 'Swift Dzire', 'Maruti Dzire', 'Maruti Swift Dzire', 'Dzire Tour'],
      priorityMaster: 'HIGH',
      budgetFit: 'GOOD',
      notes: ['Check carefully for commercial/taxi Tour-S registration or high odometer rollbacks.'],
      isCustom: true,
      generations: [
        {
          id: 'DZIRE_GEN3',
          label: 'Gen 3 & Gen 4 (2017+)',
          yearStart: 2017,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.2L K12 / Z12E',
              cc: 1197,
              code: 'K12_1.2',
              gearbox: ['MT', 'AMT'],
              claimed: { value: 23.2, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 16.5, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 960000, model_year: 2022 }],
              confidence: 'HIGH'
            },
            {
              fuel: 'CNG',
              engine: '1.2L S-CNG',
              cc: 1197,
              code: 'SCNG_1.2',
              gearbox: ['MT'],
              claimed: { value: 31.1, unit: 'KM_PER_KG', basis: 'ARAI' },
              real: { value: 23.5, unit: 'KM_PER_KG', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1050000, model_year: 2022 }],
              confidence: 'HIGH'
            }
          ],
          clues: ['LXi, VXi, ZXi, ZXi+ trims; white-board private vs yellow-board Tour-S.'],
          watch: ['Prior taxi/fleet usage, odometer tampering, AMT clutch shudder and AC compressor wear.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '10_15l',
    newOnRoadLabel: 'Rs 6.5–9 lakh',
    bodyType: 'Tallboy Hatchback',
    vehicle: {
      id: 'MARUTI_WAGONR',
      make: 'Maruti Suzuki',
      model: 'WagonR',
      aliases: ['WagonR', 'Wagon R', 'Maruti WagonR', 'Maruti Wagon R', 'Wagon-R'],
      priorityMaster: 'MEDIUM',
      budgetFit: 'GOOD',
      notes: ['Very common under ₹5.5L; watch for ex-cab CNG vehicles.'],
      isCustom: true,
      generations: [
        {
          id: 'WAGONR_GEN3',
          label: 'Gen 3 Heartect (2019+)',
          yearStart: 2019,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.0L K10C / 1.2L K12N',
              cc: 1197,
              code: 'K12N_1.2',
              gearbox: ['MT', 'AMT'],
              claimed: { value: 24.4, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 16.8, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 780000, model_year: 2022 }],
              confidence: 'HIGH'
            },
            {
              fuel: 'CNG',
              engine: '1.0L S-CNG',
              cc: 998,
              code: 'SCNG_1.0',
              gearbox: ['MT'],
              claimed: { value: 34.0, unit: 'KM_PER_KG', basis: 'ARAI' },
              real: { value: 24.5, unit: 'KM_PER_KG', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 840000, model_year: 2022 }],
              confidence: 'HIGH'
            }
          ],
          clues: ['LXi, VXi, ZXi, ZXi+ trims.'],
          watch: ['Commercial registration history, rear suspension sag, steering rack play.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '10_15l',
    newOnRoadLabel: 'Rs 7.2–12 lakh',
    bodyType: 'Micro SUV',
    vehicle: {
      id: 'HYUNDAI_EXTER',
      make: 'Hyundai',
      model: 'Exter',
      aliases: ['Exter', 'Hyundai Exter', 'Exter Hy-CNG'],
      priorityMaster: 'HIGH',
      budgetFit: 'POSSIBLE_FOR_EARLY_YEARS',
      notes: ['Direct Punch rival; smooth 4-cylinder 1.2L engine and strong city ergonomics.'],
      isCustom: true,
      generations: [
        {
          id: 'EXTER_GEN1',
          label: 'First generation (2023+)',
          yearStart: 2023,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.2L Kappa',
              cc: 1197,
              code: 'KAPPA_1.2',
              gearbox: ['MT', 'AMT'],
              claimed: { value: 19.4, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 14.2, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 980000, model_year: 2023 }],
              confidence: 'MEDIUM'
            },
            {
              fuel: 'CNG',
              engine: '1.2L Hy-CNG',
              cc: 1197,
              code: 'HYCNG_1.2',
              gearbox: ['MT'],
              claimed: { value: 27.1, unit: 'KM_PER_KG', basis: 'ARAI' },
              real: { value: 20.5, unit: 'KM_PER_KG', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1090000, model_year: 2024 }],
              confidence: 'MEDIUM'
            }
          ],
          clues: ['EX, S, SX, SX(O), SX(O) Connect trims.'],
          watch: ['Soft rear suspension on full load; check highway stability and AMT creep calibration.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '10_15l',
    newOnRoadLabel: 'Rs 10.5–15.5 lakh',
    bodyType: 'MPV (7-seater)',
    vehicle: {
      id: 'MARUTI_ERTIGA',
      make: 'Maruti Suzuki',
      model: 'Ertiga',
      aliases: ['Ertiga', 'Maruti Ertiga', 'Maruti Suzuki Ertiga', 'Ertiga Tour M'],
      priorityMaster: 'MEDIUM',
      budgetFit: 'POSSIBLE_FOR_EARLY_YEARS',
      notes: ['Check white-board vs converted taxi history carefully before shortlisting.'],
      isCustom: true,
      generations: [
        {
          id: 'ERTIGA_GEN2',
          label: 'Second generation (2018+)',
          yearStart: 2018,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.5L K15B / K15C Smart Hybrid',
              cc: 1462,
              code: 'K15C_1.5',
              gearbox: ['MT', 'AT'],
              claimed: { value: 20.5, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 14.5, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1320000, model_year: 2023 }],
              confidence: 'MEDIUM'
            },
            {
              fuel: 'CNG',
              engine: '1.5L S-CNG',
              cc: 1462,
              code: 'SCNG_1.5',
              gearbox: ['MT'],
              claimed: { value: 26.1, unit: 'KM_PER_KG', basis: 'ARAI' },
              real: { value: 19.5, unit: 'KM_PER_KG', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1390000, model_year: 2023 }],
              confidence: 'MEDIUM'
            }
          ],
          clues: ['LXi, VXi, ZXi, ZXi+ trims.'],
          watch: ['Heavy commercial usage, clutch replacement history, AC cooling in 3rd row, mild-hybrid battery.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '10_15l',
    newOnRoadLabel: 'Rs 11–14.5 lakh',
    bodyType: 'Mid-size Sedan',
    vehicle: {
      id: 'MARUTI_CIAZ',
      make: 'Maruti Suzuki',
      model: 'Ciaz',
      aliases: ['Ciaz', 'Maruti Ciaz', 'Nexa Ciaz'],
      priorityMaster: 'HIGH',
      budgetFit: 'GOOD',
      notes: ['Strong value-for-money used sedan; spacious rear seat and reliable 1.5L petrol.'],
      isCustom: true,
      generations: [
        {
          id: 'CIAZ_FACELIFT',
          label: 'Facelift Smart Hybrid (2018+)',
          yearStart: 2018,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.5L K15B Smart Hybrid',
              cc: 1462,
              code: 'K15B_1.5',
              gearbox: ['MT', 'AT'],
              claimed: { value: 20.6, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 14.2, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1280000, model_year: 2021 }],
              confidence: 'HIGH'
            },
            {
              fuel: 'DIESEL',
              engine: '1.3L DDiS / 1.5L DDiS',
              cc: 1498,
              code: 'DDIS_1.5',
              gearbox: ['MT'],
              claimed: { value: 26.8, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 19.5, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1320000, model_year: 2019 }],
              confidence: 'MEDIUM'
            }
          ],
          clues: ['Sigma, Delta, Zeta, Alpha trims.'],
          watch: ['Smart-hybrid lithium battery replacement cost, steering returnability and soft front suspension.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '10_15l',
    newOnRoadLabel: 'Rs 11.5–14.5 lakh',
    bodyType: 'Ladder-frame SUV',
    vehicle: {
      id: 'MAHINDRA_BOLERO_NEO',
      make: 'Mahindra',
      model: 'Bolero Neo',
      aliases: ['Bolero Neo', 'Mahindra Bolero Neo', 'TUV300'],
      priorityMaster: 'LOW',
      budgetFit: 'POSSIBLE_FOR_EARLY_YEARS',
      notes: ['Rugged RWD diesel SUV; stiff ride compared to monocoque crossovers.'],
      isCustom: true,
      generations: [
        {
          id: 'BOLERO_NEO_GEN1',
          label: 'Bolero Neo (2021+)',
          yearStart: 2021,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'DIESEL',
              engine: '1.5L mHawk100',
              cc: 1493,
              code: 'MHAWK_1.5',
              gearbox: ['MT'],
              claimed: { value: 17.3, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 13.5, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1320000, model_year: 2022 }],
              confidence: 'MEDIUM'
            }
          ],
          clues: ['N4, N8, N10, N10(O) trims.'],
          watch: ['Underbody rust/off-road abuse, diesel EGR/DPF regen warnings and suspension bushes.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },

  // =========================================================================
  // ₹15–20 LAKH NEW ON-ROAD (Mid-size SUVs, Sedans, EVs & 7-seaters)
  // =========================================================================
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 15–23 lakh',
    bodyType: 'Electric SUV',
    vehicle: {
      id: 'TATA_NEXON_EV',
      make: 'Tata',
      model: 'Nexon EV',
      aliases: ['Nexon EV', 'Tata Nexon EV', 'Nexon.ev', 'Nexon electric', 'Nexon EV Max', 'Nexon EV Prime'],
      priorityMaster: 'MEDIUM',
      budgetFit: 'POSSIBLE_FOR_EARLY_YEARS',
      notes: ['CRITICAL FIX: separates EV listings from ICE TATA_NEXON so battery checks trigger properly.'],
      isCustom: true,
      generations: [
        {
          id: 'NEXON_EV_GEN1',
          label: 'Prime / Max (2020–2023)',
          yearStart: 2020,
          yearEnd: 2023,
          powertrains: [
            {
              fuel: 'ELECTRIC',
              engine: 'PMSM 30.2 kWh (Prime)',
              cc: null,
              code: 'PMSM_30_2',
              gearbox: ['AT'],
              claimed: { value: 312, unit: 'KM_PER_CHARGE', basis: 'ARAI Gen 1' },
              real: { value: 185, unit: 'KM_PER_CHARGE', basis: 'indicative city/mixed range' },
              battery: { chemistry: 'LFP', capacityKwh: [30.2], claimedRangeKm: [312], sohRequired: true },
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1700000, model_year: 2022 }],
              confidence: 'HIGH'
            },
            {
              fuel: 'ELECTRIC',
              engine: 'PMSM 40.5 kWh (Max)',
              cc: null,
              code: 'PMSM_40_5',
              gearbox: ['AT'],
              claimed: { value: 437, unit: 'KM_PER_CHARGE', basis: 'ARAI Max' },
              real: { value: 285, unit: 'KM_PER_CHARGE', basis: 'indicative mixed range' },
              battery: { chemistry: 'LFP', capacityKwh: [40.5], claimedRangeKm: [437], sohRequired: true },
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 2050000, model_year: 2022 }],
              confidence: 'HIGH'
            }
          ],
          clues: ['XM, XZ+, XZ+ Lux; EV blue highlights; Max has electronic parking brake.'],
          watch: ['Mandatory OEM battery SOH readout; inspect HV coolant leaks and DC fast-charge ratio.'],
          checklist: EV_CHECKLIST
        },
        {
          id: 'NEXON_EV_FACELIFT',
          label: 'Facelift MR / LR / 45 (2023+)',
          yearStart: 2023,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'ELECTRIC',
              engine: 'PMSM 30 / 40.5 / 45 kWh',
              cc: null,
              code: 'PMSM_FL',
              gearbox: ['AT'],
              claimed: { value: 465, unit: 'KM_PER_CHARGE', basis: 'ARAI LR' },
              real: { value: 315, unit: 'KM_PER_CHARGE', basis: 'indicative mixed range' },
              battery: { chemistry: 'LFP', capacityKwh: [30, 40.5, 45], claimedRangeKm: [325, 465, 489], sohRequired: true },
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1950000, model_year: 2024 }],
              confidence: 'HIGH'
            }
          ],
          clues: ['Creative, Fearless, Empowered trims; connected LED lightbar.'],
          watch: ['Verify exact battery pack (30 / 40.5 / 45 kWh), infotainment software updates and SOH.'],
          checklist: EV_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 13–23 lakh',
    bodyType: 'Mid-size SUV',
    vehicle: {
      id: 'HYUNDAI_CRETA',
      make: 'Hyundai',
      model: 'Creta',
      aliases: ['Creta', 'Hyundai Creta', 'Creta SX', 'Creta N Line'],
      priorityMaster: 'REFERENCE_ONLY',
      budgetFit: 'POSSIBLE_FOR_OLDER_YEARS',
      notes: ['2016–2019 Creta fits ₹7–9L; newer Gen 2/facelift trades well above ₹11L.'],
      isCustom: true,
      generations: [
        {
          id: 'CRETA_GEN2',
          label: 'Gen 2 & Facelift (2020+)',
          yearStart: 2020,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.5L MPi / 1.5L Turbo GDi',
              cc: 1497,
              code: 'MPI_1.5',
              gearbox: ['MT', 'CVT', 'DCT'],
              claimed: { value: 17.4, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 11.8, unit: 'KM_PER_L', basis: 'indicative city/mixed' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1750000, model_year: 2023 }],
              confidence: 'HIGH'
            },
            {
              fuel: 'DIESEL',
              engine: '1.5L CRDi',
              cc: 1493,
              code: 'CRDI_1.5',
              gearbox: ['MT', 'AT'],
              claimed: { value: 21.8, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 16.2, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1950000, model_year: 2023 }],
              confidence: 'HIGH'
            }
          ],
          clues: ['E, EX, S, S(O), SX, SX(O) trims.'],
          watch: ['DCT wear, DPF regen warnings on BS6 diesel, panoramic sunroof drain leaks and brakes.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 13–23 lakh',
    bodyType: 'Mid-size SUV',
    vehicle: {
      id: 'KIA_SELTOS',
      make: 'Kia',
      model: 'Seltos',
      aliases: ['Seltos', 'Kia Seltos', 'Seltos HTX', 'Seltos GTX'],
      priorityMaster: 'REFERENCE_ONLY',
      budgetFit: 'POSSIBLE_FOR_OLDER_YEARS',
      notes: ['Strong resale; compare pre-facelift safety rating vs 2023+ facelift.'],
      isCustom: true,
      generations: [
        {
          id: 'SELTOS_GEN1',
          label: 'Gen 1 & Facelift (2019+)',
          yearStart: 2019,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.5L Smartstream / 1.5L Turbo',
              cc: 1497,
              code: 'SMARTSTREAM_1.5',
              gearbox: ['MT', 'CVT', 'IMT', 'DCT'],
              claimed: { value: 17.7, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 11.5, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1800000, model_year: 2023 }],
              confidence: 'HIGH'
            },
            {
              fuel: 'DIESEL',
              engine: '1.5L CRDi',
              cc: 1493,
              code: 'CRDI_1.5',
              gearbox: ['MT', 'IMT', 'AT'],
              claimed: { value: 20.7, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 16.0, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1980000, model_year: 2023 }],
              confidence: 'HIGH'
            }
          ],
          clues: ['HTE, HTK, HTX, GTX+, X-Line trims.'],
          watch: ['DCT heat warnings, brake pad wear, DPF clogging and sunroof drainage.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 14–22 lakh',
    bodyType: 'Mid-size Sedan',
    vehicle: {
      id: 'HONDA_CITY',
      make: 'Honda',
      model: 'City',
      aliases: ['Honda City', 'City iVTEC', 'City eHEV', 'City Hybrid', 'City ZX'],
      priorityMaster: 'MEDIUM',
      budgetFit: 'GOOD_FOR_OLDER_YEARS',
      notes: ['Gen 4 (2014–2020) fits sub-₹7L nicely; Gen 5 & e:HEV Hybrid sit higher.'],
      isCustom: true,
      generations: [
        {
          id: 'CITY_GEN5',
          label: 'Gen 5 & e:HEV (2020+)',
          yearStart: 2020,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.5L i-VTEC',
              cc: 1498,
              code: 'IVTEC_1.5',
              gearbox: ['MT', 'CVT'],
              claimed: { value: 18.4, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 13.5, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1650000, model_year: 2023 }],
              confidence: 'HIGH'
            },
            {
              fuel: 'DIESEL',
              engine: '1.5L i-DTEC',
              cc: 1498,
              code: 'IDTEC_1.5',
              gearbox: ['MT'],
              claimed: { value: 24.1, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 18.5, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1720000, model_year: 2022 }],
              confidence: 'MEDIUM'
            },
            {
              fuel: 'HYBRID',
              engine: '1.5L e:HEV Strong Hybrid',
              cc: 1498,
              code: 'EHEV_1.5',
              gearbox: ['CVT'],
              claimed: { value: 27.1, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 21.5, unit: 'KM_PER_L', basis: 'indicative city/mixed' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 2250000, model_year: 2023 }],
              confidence: 'HIGH'
            }
          ],
          clues: ['SV, V, VX, ZX trims; e:HEV badges for strong hybrid.'],
          watch: ['Underbody scraping on tall speed breakers, CVT fluid change interval and ADAS calibration.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 13–22 lakh',
    bodyType: 'Mid-size SUV',
    vehicle: {
      id: 'MARUTI_GRAND_VITARA',
      make: 'Maruti Suzuki',
      model: 'Grand Vitara',
      aliases: ['Grand Vitara', 'Maruti Grand Vitara', 'Nexa Grand Vitara'],
      priorityMaster: 'REFERENCE_ONLY',
      budgetFit: 'NOT_REALISTIC_WITH_CURRENT_BUDGET',
      notes: ['Strong hybrid delivers 20+ km/l real city economy; mild hybrid is gentler on budget.'],
      isCustom: true,
      generations: [
        {
          id: 'GRAND_VITARA_GEN2',
          label: 'Grand Vitara (2022+)',
          yearStart: 2022,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.5L K15C Mild Hybrid',
              cc: 1462,
              code: 'K15C_MH',
              gearbox: ['MT', 'AT'],
              claimed: { value: 21.1, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 14.8, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1620000, model_year: 2023 }],
              confidence: 'HIGH'
            },
            {
              fuel: 'HYBRID',
              engine: '1.5L Intelligent Electric Strong Hybrid',
              cc: 1490,
              code: 'STRONG_HYBRID_1.5',
              gearbox: ['CVT'],
              claimed: { value: 27.9, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 21.0, unit: 'KM_PER_L', basis: 'indicative city/mixed' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 2150000, model_year: 2023 }],
              confidence: 'HIGH'
            },
            {
              fuel: 'CNG',
              engine: '1.5L S-CNG',
              cc: 1462,
              code: 'SCNG_1.5',
              gearbox: ['MT'],
              claimed: { value: 26.6, unit: 'KM_PER_KG', basis: 'ARAI' },
              real: { value: 20.0, unit: 'KM_PER_KG', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1580000, model_year: 2023 }],
              confidence: 'MEDIUM'
            }
          ],
          clues: ['Sigma, Delta, Zeta, Alpha (mild hybrid) vs Zeta+/Alpha+ (strong hybrid).'],
          watch: ['Verify mild vs strong hybrid (huge price/mileage gap); inspect panoramic sunshade heat.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 13–23 lakh',
    bodyType: 'Mid-size SUV',
    vehicle: {
      id: 'TOYOTA_HYRYDER',
      make: 'Toyota',
      model: 'Urban Cruiser Hyryder',
      aliases: ['Hyryder', 'Toyota Hyryder', 'Urban Cruiser Hyryder'],
      priorityMaster: 'REFERENCE_ONLY',
      budgetFit: 'NOT_REALISTIC_WITH_CURRENT_BUDGET',
      notes: ['Mechanically shared with Grand Vitara; Toyota warranty/resale typically higher.'],
      isCustom: true,
      generations: [
        {
          id: 'HYRYDER_GEN1',
          label: 'Hyryder (2022+)',
          yearStart: 2022,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.5L NeoDrive Mild Hybrid',
              cc: 1462,
              code: 'NEODRIVE_1.5',
              gearbox: ['MT', 'AT'],
              claimed: { value: 21.1, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 14.5, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1650000, model_year: 2023 }],
              confidence: 'HIGH'
            },
            {
              fuel: 'HYBRID',
              engine: '1.5L Strong Hybrid',
              cc: 1490,
              code: 'HYBRID_1.5',
              gearbox: ['CVT'],
              claimed: { value: 27.9, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 21.2, unit: 'KM_PER_L', basis: 'indicative city/mixed' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 2180000, model_year: 2023 }],
              confidence: 'HIGH'
            }
          ],
          clues: ['E, S, G, V trims.'],
          watch: ['Confirm hybrid battery warranty transfer and distinguish NeoDrive vs Strong Hybrid.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 13–22 lakh',
    bodyType: 'Mid-size SUV',
    vehicle: {
      id: 'SKODA_KUSHAQ',
      make: 'Skoda',
      model: 'Kushaq',
      aliases: ['Kushaq', 'Skoda Kushaq', 'Kushaq Monte Carlo'],
      priorityMaster: 'REFERENCE_ONLY',
      budgetFit: 'POSSIBLE_FOR_EARLY_YEARS',
      notes: ['Strong safety and driving dynamics; check AC compressor recall & DSG history.'],
      isCustom: true,
      generations: [
        {
          id: 'KUSHAQ_GEN1',
          label: 'Kushaq (2021+)',
          yearStart: 2021,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.0L TSI / 1.5L TSI EVO',
              cc: 999,
              code: 'TSI_1.0',
              gearbox: ['MT', 'AT', 'DCT'],
              claimed: { value: 19.7, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 12.2, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1750000, model_year: 2023 }],
              confidence: 'HIGH'
            }
          ],
          clues: ['Active/Classic, Ambition/Signature, Style/Prestige, Monte Carlo trims.'],
          watch: ['1.0L AC cooling complaints on 2021–22 cars, EPC sensor failures and DQ200 DSG wear.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 14–22 lakh',
    bodyType: 'Mid-size SUV',
    vehicle: {
      id: 'VW_TAIGUN',
      make: 'Volkswagen',
      model: 'Taigun',
      aliases: ['Taigun', 'VW Taigun', 'Volkswagen Taigun', 'Taigun GT'],
      priorityMaster: 'REFERENCE_ONLY',
      budgetFit: 'POSSIBLE_FOR_EARLY_YEARS',
      notes: ['Sister car to Skoda Kushaq; GT variants get the 1.5L TSI + DSG.'],
      isCustom: true,
      generations: [
        {
          id: 'TAIGUN_GEN1',
          label: 'Taigun (2021+)',
          yearStart: 2021,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.0L TSI / 1.5L TSI GT',
              cc: 999,
              code: 'TSI_1.0',
              gearbox: ['MT', 'AT', 'DCT'],
              claimed: { value: 19.8, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 12.2, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1800000, model_year: 2023 }],
              confidence: 'HIGH'
            }
          ],
          clues: ['Comfortline, Highline, Topline, GT, GT Plus trims.'],
          watch: ['AC cooling updates, power window switches, fuel pump recalls and DQ200 DSG health.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 13–21 lakh',
    bodyType: 'Mid-size Sedan',
    vehicle: {
      id: 'SKODA_SLAVIA',
      make: 'Skoda',
      model: 'Slavia',
      aliases: ['Slavia', 'Skoda Slavia', 'Slavia Monte Carlo'],
      priorityMaster: 'REFERENCE_ONLY',
      budgetFit: 'NOT_REALISTIC_WITH_CURRENT_BUDGET',
      notes: ['5-star safety and generous ground clearance for Indian roads.'],
      isCustom: true,
      generations: [
        {
          id: 'SLAVIA_GEN1',
          label: 'Slavia (2022+)',
          yearStart: 2022,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.0L TSI / 1.5L TSI EVO',
              cc: 999,
              code: 'TSI_1.0',
              gearbox: ['MT', 'AT', 'DCT'],
              claimed: { value: 20.3, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 12.6, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1720000, model_year: 2023 }],
              confidence: 'HIGH'
            }
          ],
          clues: ['Active/Classic, Ambition/Signature, Style/Prestige trims.'],
          watch: ['Verify AC software update, DQ200 DSG service logs and service-pack validity.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 13.5–22 lakh',
    bodyType: 'Mid-size Sedan',
    vehicle: {
      id: 'VW_VIRTUS',
      make: 'Volkswagen',
      model: 'Virtus',
      aliases: ['Virtus', 'VW Virtus', 'Volkswagen Virtus', 'Virtus GT'],
      priorityMaster: 'REFERENCE_ONLY',
      budgetFit: 'NOT_REALISTIC_WITH_CURRENT_BUDGET',
      notes: ['Enthusiast sedan; check whether 1.0L AT (torque converter) or 1.5L GT (DSG).'],
      isCustom: true,
      generations: [
        {
          id: 'VIRTUS_GEN1',
          label: 'Virtus (2022+)',
          yearStart: 2022,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.0L TSI / 1.5L TSI GT',
              cc: 999,
              code: 'TSI_1.0',
              gearbox: ['MT', 'AT', 'DCT'],
              claimed: { value: 20.6, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 12.5, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1820000, model_year: 2023 }],
              confidence: 'HIGH'
            }
          ],
          clues: ['Comfortline, Highline, Topline, GT, GT Plus trims.'],
          watch: ['Brake disc squeal, AC performance in peak summer, and DSG mechatronic warranty.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 13–21 lakh',
    bodyType: 'Mid-size Sedan',
    vehicle: {
      id: 'HYUNDAI_VERNA',
      make: 'Hyundai',
      model: 'Verna',
      aliases: ['Verna', 'Hyundai Verna', 'Fluidic Verna', 'Verna SX', 'Verna Turbo'],
      priorityMaster: 'MEDIUM',
      budgetFit: 'GOOD_FOR_OLDER_YEARS',
      notes: ['Older 2017–2020 Verna fits under ₹7.5L; 2023+ Turbo is 160 PS.'],
      isCustom: true,
      generations: [
        {
          id: 'VERNA_GEN6',
          label: 'Gen 5 & Gen 6 (2017+)',
          yearStart: 2017,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.5L MPi / 1.5L Turbo GDi',
              cc: 1497,
              code: 'MPI_1.5',
              gearbox: ['MT', 'CVT', 'DCT'],
              claimed: { value: 20.0, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 12.8, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1700000, model_year: 2023 }],
              confidence: 'HIGH'
            },
            {
              fuel: 'DIESEL',
              engine: '1.5L / 1.6L CRDi (2017–2022)',
              cc: 1493,
              code: 'CRDI_1.5',
              gearbox: ['MT', 'AT'],
              claimed: { value: 25.0, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 18.2, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1620000, model_year: 2020 }],
              confidence: 'MEDIUM'
            }
          ],
          clues: ['EX, S, SX, SX(O) trims.'],
          watch: ['Underbody scrape damage, steering column noise and DCT overheating on Turbo builds.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 14–20.5 lakh',
    bodyType: 'Mid-size SUV',
    vehicle: {
      id: 'HONDA_ELEVATE',
      make: 'Honda',
      model: 'Elevate',
      aliases: ['Elevate', 'Honda Elevate'],
      priorityMaster: 'REFERENCE_ONLY',
      budgetFit: 'NOT_REALISTIC_WITH_CURRENT_BUDGET',
      notes: ['Reliable naturally aspirated 1.5L i-VTEC; zero turbo/DPF complexity.'],
      isCustom: true,
      generations: [
        {
          id: 'ELEVATE_GEN1',
          label: 'Elevate (2023+)',
          yearStart: 2023,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.5L i-VTEC',
              cc: 1498,
              code: 'IVTEC_1.5',
              gearbox: ['MT', 'CVT'],
              claimed: { value: 16.9, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 12.2, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1750000, model_year: 2024 }],
              confidence: 'HIGH'
            }
          ],
          clues: ['SV, V, VX, ZX trims.'],
          watch: ['Cabin road noise at highway speed; confirm Honda service history and ADAS calibration.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 13–21 lakh',
    bodyType: 'MPV (6/7-seater)',
    vehicle: {
      id: 'KIA_CARENS',
      make: 'Kia',
      model: 'Carens',
      aliases: ['Carens', 'Kia Carens'],
      priorityMaster: 'REFERENCE_ONLY',
      budgetFit: 'NOT_REALISTIC_WITH_CURRENT_BUDGET',
      notes: ['Practical family 3-row MPV; verify petrol turbo DCT vs diesel AT.'],
      isCustom: true,
      generations: [
        {
          id: 'CARENS_GEN1',
          label: 'Carens (2022+)',
          yearStart: 2022,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.5L NA / 1.5L Turbo',
              cc: 1497,
              code: 'TURBO_1.5',
              gearbox: ['MT', 'IMT', 'DCT'],
              claimed: { value: 16.5, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 11.4, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1680000, model_year: 2023 }],
              confidence: 'MEDIUM'
            },
            {
              fuel: 'DIESEL',
              engine: '1.5L CRDi',
              cc: 1493,
              code: 'CRDI_1.5',
              gearbox: ['MT', 'IMT', 'AT'],
              claimed: { value: 21.3, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 16.0, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1920000, model_year: 2023 }],
              confidence: 'HIGH'
            }
          ],
          clues: ['Premium, Prestige, Luxury, Luxury Plus trims.'],
          watch: ['DPF regen warnings on city diesel cars; DCT judder on loaded climbs.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 13.5–17.5 lakh',
    bodyType: 'MPV (6-seater)',
    vehicle: {
      id: 'MARUTI_XL6',
      make: 'Maruti Suzuki',
      model: 'XL6',
      aliases: ['XL6', 'XL 6', 'Maruti XL6', 'Nexa XL6'],
      priorityMaster: 'REFERENCE_ONLY',
      budgetFit: 'NOT_REALISTIC_WITH_CURRENT_BUDGET',
      notes: ['Captain-seat private-family alternative to Ertiga; rarely used as taxis.'],
      isCustom: true,
      generations: [
        {
          id: 'XL6_GEN1',
          label: 'XL6 (2019+)',
          yearStart: 2019,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.5L K15B / K15C Smart Hybrid',
              cc: 1462,
              code: 'K15C_1.5',
              gearbox: ['MT', 'AT'],
              claimed: { value: 20.9, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 14.2, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1580000, model_year: 2023 }],
              confidence: 'HIGH'
            },
            {
              fuel: 'CNG',
              engine: '1.5L S-CNG',
              cc: 1462,
              code: 'SCNG_1.5',
              gearbox: ['MT'],
              claimed: { value: 26.3, unit: 'KM_PER_KG', basis: 'ARAI' },
              real: { value: 19.5, unit: 'KM_PER_KG', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1520000, model_year: 2023 }],
              confidence: 'MEDIUM'
            }
          ],
          clues: ['Zeta, Alpha, Alpha+ trims.'],
          watch: ['Smart-hybrid battery age and 6-speed AT shift smoothness on 2022+ models.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 14.5–21 lakh',
    bodyType: 'Electric CUV',
    vehicle: {
      id: 'MG_WINDSOR_EV',
      make: 'MG',
      model: 'Windsor EV',
      aliases: ['Windsor EV', 'MG Windsor', 'MG Windsor EV', 'Windsor'],
      priorityMaster: 'REFERENCE_ONLY',
      budgetFit: 'NOT_REALISTIC_WITH_CURRENT_BUDGET',
      notes: ['Verify whether listing has Battery-as-a-Service (BaaS) rental obligation or owned battery!'],
      isCustom: true,
      generations: [
        {
          id: 'WINDSOR_GEN1',
          label: 'Windsor EV (2024+)',
          yearStart: 2024,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'ELECTRIC',
              engine: 'PMSM (38 kWh / 52.9 kWh Pro)',
              cc: null,
              code: 'PMSM_38',
              gearbox: ['AT'],
              claimed: { value: 332, unit: 'KM_PER_CHARGE', basis: 'ARAI 38 kWh' },
              real: { value: 260, unit: 'KM_PER_CHARGE', basis: 'indicative mixed range' },
              battery: { chemistry: 'LFP', capacityKwh: [38, 52.9], claimedRangeKm: [332, 449], sohRequired: true },
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1650000, model_year: 2024 }],
              confidence: 'MEDIUM'
            }
          ],
          clues: ['Excite, Exclusive, Essence trims.'],
          watch: ['CRITICAL: Confirm battery ownership vs active BaaS per-km loan before paying!'],
          checklist: EV_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 12–21 lakh',
    bodyType: 'Mid-size SUV',
    vehicle: {
      id: 'MG_ASTOR',
      make: 'MG',
      model: 'Astor',
      aliases: ['Astor', 'MG Astor'],
      priorityMaster: 'REFERENCE_ONLY',
      budgetFit: 'NOT_REALISTIC_WITH_CURRENT_BUDGET',
      notes: ['Rich cabin and steep first-owner depreciation; check real city fuel economy.'],
      isCustom: true,
      generations: [
        {
          id: 'ASTOR_GEN1',
          label: 'Astor (2021+)',
          yearStart: 2021,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '1.5L NA / 1.3L Turbo',
              cc: 1498,
              code: 'VTI_1.5',
              gearbox: ['MT', 'CVT', 'AT'],
              claimed: { value: 15.4, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 9.8, unit: 'KM_PER_L', basis: 'indicative city/mixed' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1750000, model_year: 2023 }],
              confidence: 'MEDIUM'
            }
          ],
          clues: ['Sprint, Shine, Select, Sharp Pro, Savvy Pro trims.'],
          watch: ['Low city fuel economy (8–10 km/l), infotainment lag and ADAS sensor calibration.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 14–22 lakh',
    bodyType: 'Lifestyle 4x4 SUV',
    vehicle: {
      id: 'MAHINDRA_THAR',
      make: 'Mahindra',
      model: 'Thar',
      aliases: ['Thar', 'Mahindra Thar', 'Thar ROXX', 'Thar 4x4', 'Thar RWD'],
      priorityMaster: 'REFERENCE_ONLY',
      budgetFit: 'NOT_REALISTIC_WITH_CURRENT_BUDGET',
      notes: ['Check for heavy off-road abuse, aftermarket lift kits and soft-top leak marks.'],
      isCustom: true,
      generations: [
        {
          id: 'THAR_GEN2',
          label: 'Second generation (2020+)',
          yearStart: 2020,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '2.0L mStallion Turbo',
              cc: 1997,
              code: 'MSTALLION_2.0',
              gearbox: ['MT', 'AT'],
              claimed: { value: 15.2, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 8.5, unit: 'KM_PER_L', basis: 'indicative city/mixed' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1850000, model_year: 2023 }],
              confidence: 'HIGH'
            },
            {
              fuel: 'DIESEL',
              engine: '1.5L / 2.2L mHawk',
              cc: 2184,
              code: 'MHAWK_2.2',
              gearbox: ['MT', 'AT'],
              claimed: { value: 15.2, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 12.2, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1920000, model_year: 2023 }],
              confidence: 'HIGH'
            }
          ],
          clues: ['AX(O), LX trims; RWD vs 4x4 badge.'],
          watch: ['Hard-top water seepage, DPF codes, off-road underbody impact and non-stock electricals.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 16.5–25 lakh',
    bodyType: 'Full-size SUV',
    vehicle: {
      id: 'MAHINDRA_XUV700',
      make: 'Mahindra',
      model: 'XUV700',
      aliases: ['XUV700', 'XUV 700', 'XUV-700', 'Mahindra XUV700'],
      priorityMaster: 'REFERENCE_ONLY',
      budgetFit: 'NOT_REALISTIC_WITH_CURRENT_BUDGET',
      notes: ['Lower MX / AX3 / AX5 trims sit around ₹17–21L new; high electronics complexity.'],
      isCustom: true,
      generations: [
        {
          id: 'XUV700_GEN1',
          label: 'XUV700 (2021+)',
          yearStart: 2021,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '2.0L mStallion Turbo',
              cc: 1997,
              code: 'MSTALLION_2.0',
              gearbox: ['MT', 'AT'],
              claimed: { value: 15.0, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 8.8, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1920000, model_year: 2023 }],
              confidence: 'HIGH'
            },
            {
              fuel: 'DIESEL',
              engine: '2.2L mHawk',
              cc: 2184,
              code: 'MHAWK_2.2',
              gearbox: ['MT', 'AT'],
              claimed: { value: 17.2, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 13.0, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 2050000, model_year: 2023 }],
              confidence: 'HIGH'
            }
          ],
          clues: ['MX, AX3, AX5, AX7, AX7L trims.'],
          watch: ['Dual-screen infotainment crashes, suspension thuds, flush door handle faults and recalls.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  },
  {
    bracket: '15_20l',
    newOnRoadLabel: 'Rs 16.5–25 lakh',
    bodyType: 'Ladder-frame SUV',
    vehicle: {
      id: 'MAHINDRA_SCORPIO_N',
      make: 'Mahindra',
      model: 'Scorpio-N',
      aliases: ['Scorpio N', 'Scorpio-N', 'ScorpioN', 'Mahindra Scorpio N'],
      priorityMaster: 'REFERENCE_ONLY',
      budgetFit: 'NOT_REALISTIC_WITH_CURRENT_BUDGET',
      notes: ['Lower Z2 / Z4 / Z6 variants land in the ₹16.5–20L new bracket.'],
      isCustom: true,
      generations: [
        {
          id: 'SCORPIO_N_GEN1',
          label: 'Scorpio-N (2022+)',
          yearStart: 2022,
          yearEnd: null,
          powertrains: [
            {
              fuel: 'PETROL',
              engine: '2.0L mStallion Turbo',
              cc: 1997,
              code: 'MSTALLION_2.0',
              gearbox: ['MT', 'AT'],
              claimed: { value: 14.0, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 8.5, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1850000, model_year: 2023 }],
              confidence: 'HIGH'
            },
            {
              fuel: 'DIESEL',
              engine: '2.2L mHawk',
              cc: 2184,
              code: 'MHAWK_2.2',
              gearbox: ['MT', 'AT'],
              claimed: { value: 16.2, unit: 'KM_PER_L', basis: 'ARAI' },
              real: { value: 12.5, unit: 'KM_PER_L', basis: 'indicative mixed use' },
              battery: null,
              histPrices: [{ price_type: 'ON_ROAD_APPROX', amount_inr: 1980000, model_year: 2023 }],
              confidence: 'HIGH'
            }
          ],
          clues: ['Z2, Z4, Z6, Z8, Z8L trims.'],
          watch: ['Verify recall completion (bell housing/wire harness), DPF codes and brake wear.'],
          checklist: STD_CHECKLIST
        }
      ]
    }
  }
];

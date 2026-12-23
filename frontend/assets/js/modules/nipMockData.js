/**
 * CHO MARAWI PORTAL - NIP MOCK DATA MODULE
 * Extracted from MARAWI NIP DATA - UPGRADED.xlsx to represent MySQL API payloads.
 */

export const MOCK_NIP_DASHBOARD = {
  "source_file": "MySQL Database (Synced)",
  "active_year": "2026",
  "active_quarter": "Q1",
  "meta": {
    "updatedAt": "2026-12-07T06:19:16.558Z",
    "version": 1,
    "recordCount": 95,
    "ficAccomplished": 3674
  },
  "stats": {
    "barangayVal": 201516,
    "barangaySub": "MARAWI POP SEMI - 2026 (C4)",
    "totalPop": 5002,
    "popSub": "Annual Eligible Target (MARAWI POP SEMI - 2026 I4)",
    "ficAccomplished": 3674,
    "ficSub": "Fully Immunized Children (All Vaccines)",
    "coveragePct": "73.5",
    "covSub": "National Benchmark Target: 95.0%"
  },
  "antigens": [
    {
      "name": "1. CPAB - Total",
      "target": 6344,
      "male": 1682,
      "female": 1863,
      "total": 3545
    },
    {
      "name": "2. BCG - Total",
      "target": 6344,
      "male": 1567,
      "female": 1646,
      "total": 3213
    },
    {
      "name": "3. HepB, within 24 hours - Total",
      "target": 6344,
      "male": 1319,
      "female": 1406,
      "total": 2725
    },
    {
      "name": "4. DPT- HiB- HepB 1 - Total",
      "target": 6344,
      "male": 2066,
      "female": 2136,
      "total": 4202
    },
    {
      "name": "5. DPT- HiB- HepB 2 - Total",
      "target": 6344,
      "male": 2067,
      "female": 2167,
      "total": 4234
    },
    {
      "name": "6. DPT- HiB- HepB 3 - Total",
      "target": 6344,
      "male": 2137,
      "female": 2163,
      "total": 4300
    },
    {
      "name": "7. OPV 1 - Total",
      "target": 6344,
      "male": 1794,
      "female": 1839,
      "total": 3633
    },
    {
      "name": "8. OPV 2 - Total",
      "target": 6344,
      "male": 1683,
      "female": 1725,
      "total": 3408
    },
    {
      "name": "9. OPV 3- Total",
      "target": 6344,
      "male": 1625,
      "female": 1725,
      "total": 3350
    },
    {
      "name": "10. IPV - Total",
      "target": 6344,
      "male": 1695,
      "female": 1691,
      "total": 3386
    },
    {
      "name": "11. IPV 2 - Total",
      "target": 6344,
      "male": 1615,
      "female": 1652,
      "total": 3267
    },
    {
      "name": "12. PCV 1 - Total",
      "target": 6344,
      "male": 870,
      "female": 878,
      "total": 1748
    },
    {
      "name": "13. PCV 2 - Total",
      "target": 6344,
      "male": 797,
      "female": 805,
      "total": 1602
    },
    {
      "name": "14. PCV 3 - Total",
      "target": 6344,
      "male": 822,
      "female": 831,
      "total": 1653
    },
    {
      "name": "15. MCV 1 - Total",
      "target": 6344,
      "male": 2033,
      "female": 2010,
      "total": 4043
    },
    {
      "name": "16. MCV 2 - Total",
      "target": 6344,
      "male": 2048,
      "female": 2095,
      "total": 4143
    },
    {
      "name": "17. FIC - Total",
      "target": 6344,
      "male": 1821,
      "female": 1853,
      "total": 3674
    },
    {
      "name": "18. CIC - Total",
      "target": 6344,
      "male": 117,
      "female": 153,
      "total": 270
    }
  ],
  "catchments": [
    {
      "name": "CHO A",
      "barangays": 11,
      "fic_total": 451,
      "share_pct": "12.3"
    },
    {
      "name": "CHO B",
      "barangays": 11,
      "fic_total": 567,
      "share_pct": "15.4"
    },
    {
      "name": "CHO C",
      "barangays": 21,
      "fic_total": 929,
      "share_pct": "25.3"
    },
    {
      "name": "BANGON",
      "barangays": 0,
      "fic_total": 0,
      "share_pct": "0.0"
    },
    {
      "name": "BASAK MALUTLUT",
      "barangays": 4,
      "fic_total": 324,
      "share_pct": "8.8"
    },
    {
      "name": "DIMALNA",
      "barangays": 5,
      "fic_total": 445,
      "share_pct": "12.1"
    },
    {
      "name": "SUGOD",
      "barangays": 4,
      "fic_total": 245,
      "share_pct": "6.7"
    },
    {
      "name": "OLO AMBOLONG",
      "barangays": 13,
      "fic_total": 464,
      "share_pct": "12.6"
    },
    {
      "name": "WAWALAYAN",
      "barangays": 5,
      "fic_total": 236,
      "share_pct": "6.4"
    }
  ]
};

export const MOCK_NIP_POPULATION = {
  "source_file": "MySQL Database (MARAWI POP 2024)",
  "sheet_name": "MARAWI POP SEMI - 2026",
  "year": "2026",
  "meta": {
    "updatedAt": "2026-12-17T11:10:00.000Z",
    "totalRows": 74
  },
  "citySummary": {
    "totalPop": 150722,
    "householdPop": 3831,
    "households": 31689
  },
  "rows": [
    {
      "row_index": 1,
      "excel_row": 5,
      "nip_row": 5,
      "psgc10": "1903617001",
      "barangay": "Ambolong",
      "total_pop": 625,
      "household_pop": 672,
      "households": 204,
      "nip_pop": 1297,
      "nip_target": 15
    },
    {
      "row_index": 2,
      "excel_row": 6,
      "nip_row": 6,
      "psgc10": "1903617003",
      "barangay": "Bacolod Chico Proper",
      "total_pop": 443,
      "household_pop": 494,
      "households": 164,
      "nip_pop": 937,
      "nip_target": 10
    },
    {
      "row_index": 3,
      "excel_row": 7,
      "nip_row": 7,
      "psgc10": "1903617006",
      "barangay": "Banga",
      "total_pop": 608,
      "household_pop": 591,
      "households": 191,
      "nip_pop": 1199,
      "nip_target": 21
    },
    {
      "row_index": 4,
      "excel_row": 8,
      "nip_row": 8,
      "psgc10": "1903617007",
      "barangay": "Bangco",
      "total_pop": 1159,
      "household_pop": 1059,
      "households": 303,
      "nip_pop": 2218,
      "nip_target": 133
    },
    {
      "row_index": 5,
      "excel_row": 10,
      "nip_row": 10,
      "psgc10": "1903617009",
      "barangay": "Bangon",
      "total_pop": 1088,
      "household_pop": 1172,
      "households": 347,
      "nip_pop": 2260,
      "nip_target": 65
    },
    {
      "row_index": 6,
      "excel_row": 11,
      "nip_row": 11,
      "psgc10": "1903617010",
      "barangay": "Beyaba-Damag",
      "total_pop": 1305,
      "household_pop": 1226,
      "households": 345,
      "nip_pop": 2531,
      "nip_target": 39
    },
    {
      "row_index": 7,
      "excel_row": 12,
      "nip_row": 12,
      "psgc10": "1903617012",
      "barangay": "Bito Buadi Itowa",
      "total_pop": 486,
      "household_pop": 463,
      "households": 136,
      "nip_pop": 949,
      "nip_target": 29
    },
    {
      "row_index": 8,
      "excel_row": 13,
      "nip_row": 13,
      "psgc10": "1903617013",
      "barangay": "Bito Buadi Parba",
      "total_pop": 780,
      "household_pop": 776,
      "households": 211,
      "nip_pop": 1556,
      "nip_target": 35
    },
    {
      "row_index": 9,
      "excel_row": 14,
      "nip_row": 14,
      "psgc10": "1903617014",
      "barangay": "Bubonga Pagalamatan",
      "total_pop": 243,
      "household_pop": 260,
      "households": 138,
      "nip_pop": 503,
      "nip_target": 7
    },
    {
      "row_index": 10,
      "excel_row": 16,
      "nip_row": 16,
      "psgc10": "1903617016",
      "barangay": "Boganga",
      "total_pop": 375,
      "household_pop": 395,
      "households": 225,
      "nip_pop": 770,
      "nip_target": 21
    },
    {
      "row_index": 11,
      "excel_row": 17,
      "nip_row": 17,
      "psgc10": "1903617017",
      "barangay": "Boto Ambolong",
      "total_pop": 603,
      "household_pop": 548,
      "households": 276,
      "nip_pop": 1151,
      "nip_target": 37
    },
    {
      "row_index": 12,
      "excel_row": 18,
      "nip_row": 18,
      "psgc10": "1903617019",
      "barangay": "Bubonga Cadayonan",
      "total_pop": 611,
      "household_pop": 654,
      "households": 167,
      "nip_pop": 1265,
      "nip_target": 4
    },
    {
      "row_index": 13,
      "excel_row": 19,
      "nip_row": 19,
      "psgc10": "1903617021",
      "barangay": "Bubong Lumbac",
      "total_pop": 283,
      "household_pop": 306,
      "households": 87,
      "nip_pop": 589,
      "q_target": 2,
      "nip_target": 9
    },
    {
      "row_index": 14,
      "excel_row": 20,
      "nip_row": 20,
      "psgc10": "1903617022",
      "barangay": "Bubonga Marawi",
      "total_pop": 977,
      "household_pop": 991,
      "households": 337,
      "nip_pop": 1968,
      "nip_target": 58
    },
    {
      "row_index": 15,
      "excel_row": 21,
      "nip_row": 21,
      "psgc10": "1903617023",
      "barangay": "Bubonga Punod",
      "total_pop": 348,
      "household_pop": 345,
      "households": 119,
      "nip_pop": 693,
      "nip_target": 23
    },
    {
      "row_index": 16,
      "excel_row": 22,
      "nip_row": 22,
      "psgc10": "1903617024",
      "barangay": "Cabasaran",
      "total_pop": 1646,
      "household_pop": 1623,
      "households": 489,
      "nip_pop": 3269,
      "nip_target": 44
    },
    {
      "row_index": 17,
      "excel_row": 23,
      "nip_row": 23,
      "psgc10": "1903617025",
      "barangay": "Cabingan",
      "total_pop": 2190,
      "household_pop": 2258,
      "households": 656,
      "nip_pop": 4448,
      "nip_target": 171
    },
    {
      "row_index": 18,
      "excel_row": 24,
      "nip_row": 24,
      "psgc10": "1903617026",
      "barangay": "Cadayonan",
      "total_pop": 1629,
      "household_pop": 1576,
      "households": 500,
      "nip_pop": 3205,
      "nip_target": 125
    },
    {
      "row_index": 19,
      "excel_row": 25,
      "nip_row": 25,
      "psgc10": "1903617027",
      "barangay": "Cadayonan I",
      "total_pop": 599,
      "household_pop": 739,
      "households": 231,
      "nip_pop": 1338,
      "nip_target": 6
    },
    {
      "row_index": 20,
      "excel_row": 26,
      "nip_row": 26,
      "psgc10": "1903617029",
      "barangay": "Calocan East",
      "total_pop": 1114,
      "household_pop": 1199,
      "households": 288,
      "nip_pop": 2313,
      "nip_target": 41
    },
    {
      "row_index": 21,
      "excel_row": 27,
      "nip_row": 27,
      "psgc10": "1903617030",
      "barangay": "Calocan West",
      "total_pop": 481,
      "household_pop": 461,
      "households": 196,
      "nip_pop": 942,
      "nip_target": 45
    },
    {
      "row_index": 22,
      "excel_row": 28,
      "nip_row": 28,
      "psgc10": "1903617032",
      "barangay": "Kormatan Matampay",
      "total_pop": 609,
      "household_pop": 659,
      "households": 239,
      "nip_pop": 1268,
      "nip_target": 30
    },
    {
      "row_index": 23,
      "excel_row": 32,
      "nip_row": 32,
      "psgc10": "1903617037",
      "barangay": "Dayawan",
      "total_pop": 413,
      "household_pop": 383,
      "households": 138,
      "nip_pop": 796,
      "nip_target": 19
    },
    {
      "row_index": 24,
      "excel_row": 33,
      "nip_row": 33,
      "psgc10": "1903617039",
      "barangay": "Dimaluna",
      "total_pop": 2930,
      "household_pop": 3018,
      "households": 1046,
      "nip_pop": 5948,
      "nip_target": 178
    },
    {
      "row_index": 25,
      "excel_row": 34,
      "nip_row": 34,
      "psgc10": "1903617041",
      "barangay": "Dulay",
      "total_pop": 502,
      "household_pop": 508,
      "households": 0,
      "nip_pop": 1010,
      "nip_target": 29
    },
    {
      "row_index": 26,
      "excel_row": 35,
      "nip_row": 35,
      "psgc10": "1903617042",
      "barangay": "Dulay West",
      "total_pop": 403,
      "household_pop": 406,
      "households": 143,
      "nip_pop": 809,
      "nip_target": 34
    },
    {
      "row_index": 27,
      "excel_row": 36,
      "nip_row": 36,
      "psgc10": "1903617043",
      "barangay": "East Basak",
      "total_pop": 1135,
      "household_pop": 1153,
      "households": 282,
      "nip_pop": 2288,
      "nip_target": 46
    },
    {
      "row_index": 28,
      "excel_row": 37,
      "nip_row": 37,
      "psgc10": "1903617044",
      "barangay": "Emie Punud",
      "total_pop": 1544,
      "household_pop": 1460,
      "households": 345,
      "nip_pop": 3004,
      "nip_target": 77
    },
    {
      "row_index": 29,
      "excel_row": 38,
      "nip_row": 38,
      "psgc10": "1903617045",
      "barangay": "Fort",
      "total_pop": 848,
      "household_pop": 873,
      "households": 265,
      "nip_pop": 1721,
      "nip_target": 38
    },
    {
      "row_index": 30,
      "excel_row": 34,
      "nip_row": 39,
      "psgc10": "1903617037",
      "barangay": "Gadongan",
      "total_pop": 810,
      "household_pop": 757,
      "households": 263,
      "nip_pop": 1567,
      "nip_target": 49
    },
    {
      "row_index": 31,
      "excel_row": 40,
      "nip_row": 40,
      "psgc10": "1903617048",
      "barangay": "Buadi Sacayo",
      "total_pop": 1310,
      "household_pop": 1455,
      "households": 444,
      "nip_pop": 2765,
      "nip_target": 79
    },
    {
      "row_index": 32,
      "excel_row": 41,
      "nip_row": 41,
      "psgc10": "1903617049",
      "barangay": "Guimba",
      "total_pop": 1105,
      "household_pop": 1115,
      "households": 390,
      "nip_pop": 2220,
      "nip_target": 80
    },
    {
      "row_index": 33,
      "excel_row": 43,
      "nip_row": 43,
      "psgc10": "1903617052",
      "barangay": "Kilala",
      "total_pop": 246,
      "household_pop": 232,
      "households": 195,
      "nip_pop": 478,
      "nip_target": 7
    },
    {
      "row_index": 34,
      "excel_row": 45,
      "nip_row": 45,
      "psgc10": "1903617058",
      "barangay": "Lilod Saduc",
      "total_pop": 1678,
      "household_pop": 1733,
      "households": 581,
      "nip_pop": 3411,
      "nip_target": 104
    },
    {
      "row_index": 35,
      "excel_row": 46,
      "nip_row": 46,
      "psgc10": "1903617060",
      "barangay": "Lomidong",
      "total_pop": 2309,
      "household_pop": 2122,
      "households": 751,
      "nip_pop": 4431,
      "nip_target": 51
    },
    {
      "row_index": 36,
      "excel_row": 49,
      "nip_row": 49,
      "psgc10": "1903617064",
      "barangay": "Lumbaca Toros",
      "total_pop": 276,
      "household_pop": 283,
      "households": 95,
      "nip_pop": 559,
      "nip_target": 10
    },
    {
      "row_index": 37,
      "excel_row": 50,
      "nip_row": 50,
      "psgc10": "1903617065",
      "barangay": "Malimono",
      "total_pop": 1243,
      "household_pop": 1172,
      "households": 416,
      "nip_pop": 2415,
      "nip_target": 32
    },
    {
      "row_index": 38,
      "excel_row": 51,
      "nip_row": 51,
      "psgc10": "1903617066",
      "barangay": "Basak Malutlut",
      "total_pop": 2357,
      "household_pop": 2389,
      "households": 501,
      "nip_pop": 4746,
      "nip_target": 108
    },
    {
      "row_index": 39,
      "excel_row": 52,
      "nip_row": 52,
      "psgc10": "1903617068",
      "barangay": "Gadongan Mapantao",
      "total_pop": 603,
      "household_pop": 611,
      "households": 0,
      "nip_pop": 1214,
      "nip_target": 31
    },
    {
      "row_index": 40,
      "excel_row": 53,
      "nip_row": 53,
      "psgc10": "1903617069",
      "barangay": "Amito Marantao",
      "total_pop": 1154,
      "household_pop": 1097,
      "households": 227,
      "nip_pop": 2251,
      "nip_target": 91
    },
    {
      "row_index": 41,
      "excel_row": 56,
      "nip_row": 56,
      "psgc10": "1903617072",
      "barangay": "Matampay",
      "total_pop": 1966,
      "household_pop": 2026,
      "households": 640,
      "nip_pop": 3992,
      "nip_target": 108
    },
    {
      "row_index": 42,
      "excel_row": 57,
      "nip_row": 57,
      "psgc10": "1903617074",
      "barangay": "Pantaon",
      "total_pop": 255,
      "household_pop": 260,
      "households": 102,
      "nip_pop": 515,
      "nip_target": 23
    },
    {
      "row_index": 43,
      "excel_row": 58,
      "nip_row": 58,
      "psgc10": "1903617075",
      "barangay": "Mipaga Proper",
      "total_pop": 976,
      "household_pop": 1008,
      "households": 331,
      "nip_pop": 1984,
      "nip_target": 33
    },
    {
      "row_index": 44,
      "excel_row": 61,
      "nip_row": 61,
      "psgc10": "1903617079",
      "barangay": "Moriatao Loksadato",
      "total_pop": 1104,
      "household_pop": 1117,
      "households": 340,
      "nip_pop": 2221,
      "nip_target": 41
    },
    {
      "row_index": 45,
      "excel_row": 63,
      "nip_row": 63,
      "psgc10": "1903617083",
      "barangay": "Navarro",
      "total_pop": 1965,
      "household_pop": 2160,
      "households": 577,
      "nip_pop": 4125,
      "nip_target": 75
    },
    {
      "row_index": 46,
      "excel_row": 64,
      "nip_row": 64,
      "psgc10": "1903617085",
      "barangay": "Olawa Ambolong",
      "total_pop": 343,
      "household_pop": 333,
      "households": 123,
      "nip_pop": 676,
      "nip_target": 22
    },
    {
      "row_index": 47,
      "excel_row": 65,
      "nip_row": 65,
      "psgc10": "1903617086",
      "barangay": "Pagalamatan Gambai",
      "total_pop": 564,
      "household_pop": 592,
      "households": 188,
      "nip_pop": 1156,
      "nip_target": 33
    },
    {
      "row_index": 48,
      "excel_row": 66,
      "nip_row": 66,
      "psgc10": "1903617089",
      "barangay": "Pagayawan",
      "total_pop": 546,
      "household_pop": 511,
      "households": 171,
      "nip_pop": 1057,
      "nip_target": 39
    },
    {
      "row_index": 49,
      "excel_row": 67,
      "nip_row": 67,
      "psgc10": "1903617090",
      "barangay": "Panggao Saduc",
      "total_pop": 1786,
      "household_pop": 1777,
      "households": 647,
      "nip_pop": 3563,
      "nip_target": 95
    },
    {
      "row_index": 50,
      "excel_row": 68,
      "nip_row": 68,
      "psgc10": "1903617097",
      "barangay": "Papandayan",
      "total_pop": 1474,
      "household_pop": 1732,
      "households": 369,
      "nip_pop": 3206,
      "nip_target": 35
    },
    {
      "row_index": 51,
      "excel_row": 69,
      "nip_row": 69,
      "psgc10": "1903617098",
      "barangay": "Paridi",
      "total_pop": 363,
      "household_pop": 404,
      "households": 126,
      "nip_pop": 767,
      "nip_target": 30
    },
    {
      "row_index": 52,
      "excel_row": 70,
      "nip_row": 70,
      "psgc10": "1903617099",
      "barangay": "Patani",
      "total_pop": 542,
      "household_pop": 554,
      "households": 267,
      "nip_pop": 1096,
      "nip_target": 30
    },
    {
      "row_index": 53,
      "excel_row": 71,
      "nip_row": 71,
      "psgc10": "1903617101",
      "barangay": "Pindolonan",
      "total_pop": 483,
      "household_pop": 517,
      "households": 161,
      "nip_pop": 1000,
      "nip_target": 28
    },
    {
      "row_index": 54,
      "excel_row": 72,
      "nip_row": 72,
      "psgc10": "1903617103",
      "barangay": "Poona Marantao",
      "total_pop": 772,
      "household_pop": 798,
      "households": 206,
      "nip_pop": 1570,
      "nip_target": 55
    },
    {
      "row_index": 55,
      "excel_row": 73,
      "nip_row": 73,
      "psgc10": "1903617105",
      "barangay": "Pugaan",
      "total_pop": 543,
      "household_pop": 618,
      "households": 241,
      "nip_pop": 1161,
      "nip_target": 16
    },
    {
      "row_index": 56,
      "excel_row": 74,
      "nip_row": 74,
      "psgc10": "1903617107",
      "barangay": "Rapasun MSU",
      "total_pop": 2494,
      "household_pop": 2608,
      "households": 570,
      "nip_pop": 5102,
      "nip_target": 120
    },
    {
      "row_index": 57,
      "excel_row": 77,
      "nip_row": 77,
      "psgc10": "1903617111",
      "barangay": "Raya Saduc",
      "total_pop": 1277,
      "household_pop": 1241,
      "households": 477,
      "nip_pop": 2518,
      "nip_target": 56
    },
    {
      "row_index": 58,
      "excel_row": 78,
      "nip_row": 78,
      "psgc10": "1903617112",
      "barangay": "Rorogagus Proper",
      "total_pop": 2628,
      "household_pop": 2516,
      "households": 679,
      "nip_pop": 5144,
      "nip_target": 174
    },
    {
      "row_index": 59,
      "excel_row": 79,
      "nip_row": 79,
      "psgc10": "1903617113",
      "barangay": "Rorogagus East",
      "total_pop": 724,
      "household_pop": 740,
      "households": 277,
      "nip_pop": 1464,
      "nip_target": 37
    },
    {
      "row_index": 60,
      "excel_row": 82,
      "nip_row": 82,
      "psgc10": "1903617118",
      "barangay": "Saduc Proper",
      "total_pop": 907,
      "household_pop": 920,
      "households": 340,
      "nip_pop": 1827,
      "nip_target": 44
    },
    {
      "row_index": 61,
      "excel_row": 83,
      "nip_row": 83,
      "psgc10": "1903617119",
      "barangay": "Sagonsongan",
      "total_pop": 196,
      "household_pop": 194,
      "households": 120,
      "nip_pop": 390,
      "nip_target": 15
    },
    {
      "row_index": 62,
      "excel_row": 85,
      "nip_row": 85,
      "psgc10": "1903617123",
      "barangay": "Somiorang",
      "total_pop": 277,
      "household_pop": 346,
      "households": 95,
      "nip_pop": 623,
      "nip_target": 24
    },
    {
      "row_index": 63,
      "excel_row": 87,
      "nip_row": 87,
      "psgc10": "1903617125",
      "barangay": "Sugod Proper",
      "total_pop": 1409,
      "household_pop": 1331,
      "households": 474,
      "nip_pop": 2740,
      "nip_target": 67
    },
    {
      "row_index": 64,
      "excel_row": 88,
      "nip_row": 88,
      "psgc10": "1903617126",
      "barangay": "Tampilong",
      "total_pop": 1074,
      "household_pop": 1113,
      "households": 277,
      "nip_pop": 2187,
      "nip_target": 59
    },
    {
      "row_index": 65,
      "excel_row": 89,
      "nip_row": 89,
      "psgc10": "1903617127",
      "barangay": "Timbangalan",
      "total_pop": 824,
      "household_pop": 796,
      "households": 234,
      "nip_pop": 1620,
      "nip_target": 34
    },
    {
      "row_index": 66,
      "excel_row": 90,
      "nip_row": 90,
      "psgc10": "1903617129",
      "barangay": "Tuca Ambolong",
      "total_pop": 876,
      "household_pop": 873,
      "households": 251,
      "nip_pop": 1749,
      "nip_target": 47
    },
    {
      "row_index": 67,
      "excel_row": 91,
      "nip_row": 91,
      "psgc10": "1903617131",
      "barangay": "Tolali",
      "total_pop": 1204,
      "household_pop": 1074,
      "households": 429,
      "nip_pop": 2278,
      "nip_target": 58
    },
    {
      "row_index": 68,
      "excel_row": 92,
      "nip_row": 92,
      "psgc10": "1903617133",
      "barangay": "Toros",
      "total_pop": 757,
      "household_pop": 772,
      "households": 200,
      "nip_pop": 1529,
      "nip_target": 50
    },
    {
      "row_index": 69,
      "excel_row": 93,
      "nip_row": 93,
      "psgc10": "1903617134",
      "barangay": "Tuca",
      "total_pop": 684,
      "household_pop": 687,
      "households": 172,
      "nip_pop": 1371,
      "nip_target": 48
    },
    {
      "row_index": 70,
      "excel_row": 95,
      "nip_row": 95,
      "psgc10": "1903617137",
      "barangay": "Tongantongan",
      "total_pop": 290,
      "household_pop": 349,
      "households": 73,
      "nip_pop": 639,
      "nip_target": 0
    },
    {
      "row_index": 71,
      "excel_row": 96,
      "nip_row": 96,
      "psgc10": "1903617138",
      "barangay": "Wawalayan Calocan",
      "total_pop": 1209,
      "household_pop": 1316,
      "households": 385,
      "nip_pop": 2525,
      "nip_target": 60
    },
    {
      "row_index": 72,
      "excel_row": 98,
      "nip_row": 98,
      "psgc10": "1903617141",
      "barangay": "Marawi Poblacion",
      "total_pop": 2639,
      "household_pop": 2786,
      "households": 636,
      "nip_pop": 5425,
      "nip_target": 156
    },
    {
      "row_index": 73,
      "excel_row": 100,
      "nip_row": 100,
      "psgc10": "1903617143",
      "barangay": "Papandayan Caniogan",
      "total_pop": 1235,
      "household_pop": 1287,
      "households": 370,
      "nip_pop": 2522,
      "nip_target": 33
    },
    {
      "row_index": 74,
      "excel_row": 101,
      "nip_row": 101,
      "psgc10": "1903617149",
      "barangay": "Sagonsongan shelter",
      "total_pop": 1312,
      "household_pop": 1366,
      "households": 0,
      "nip_pop": 2678,
      "nip_target": 55
    }
  ]
};

export const MARAWI_BARANGAYS = Array.from(
  new Set([
    ...MOCK_NIP_POPULATION.rows.map((r) => r.barangay),
    'Angoyao',
    'Boganga II',
    'Buadi Sacayo (East Basak)',
    'Datu Dalidigan',
    'Lilod Madaya (Poblacion)',
    'Lumbaca Madaya (Poblacion)',
    'Saguiaran (Sagunsongan)',
    'Sultan Corobong',
    'Sultan Panoroganan',
    'Tongantongan'
  ])
).sort((a, b) => a.localeCompare(b));


export const MOCK_NIP_UNDER1_POPULATION = {
  "source_file": "MySQL Database (MARAWI POP 2024)",
  "sheet_name": "MARAWI UNDER 1 POP - 2026",
  "year": "2026",
  "meta": {
    "updatedAt": "2026-12-17T11:10:00.000Z",
    "totalRows": 74
  },
  "citySummary": {
    "male": 2023,
    "female": 1753,
    "total": 3831
  },
  "rows": [
    {
      "row_index": 1,
      "psgc10": "1903617001",
      "barangay": "Ambolong",
      "male": 6,
      "female": 9,
      "total": 15,
      "annual_target": 15
    },
    {
      "row_index": 2,
      "psgc10": "1903617003",
      "barangay": "Bacolod Chico Proper",
      "male": 4,
      "female": 6,
      "total": 10,
      "annual_target": 10
    },
    {
      "row_index": 3,
      "psgc10": "1903617006",
      "barangay": "Banga",
      "male": 11,
      "female": 10,
      "total": 21,
      "annual_target": 21
    },
    {
      "row_index": 4,
      "psgc10": "1903617007",
      "barangay": "Bangco",
      "male": 77,
      "female": 56,
      "total": 133,
      "annual_target": 133
    },
    {
      "row_index": 5,
      "psgc10": "1903617009",
      "barangay": "Bangon",
      "male": 39,
      "female": 26,
      "total": 65,
      "annual_target": 65
    },
    {
      "row_index": 6,
      "psgc10": "1903617010",
      "barangay": "Beyaba-Damag",
      "male": 20,
      "female": 19,
      "total": 39,
      "annual_target": 39
    },
    {
      "row_index": 7,
      "psgc10": "1903617012",
      "barangay": "Bito Buadi Itowa",
      "male": 21,
      "female": 8,
      "total": 29,
      "annual_target": 29
    },
    {
      "row_index": 8,
      "psgc10": "1903617013",
      "barangay": "Bito Buadi Parba",
      "male": 19,
      "female": 16,
      "total": 35,
      "annual_target": 35
    },
    {
      "row_index": 9,
      "psgc10": "1903617014",
      "barangay": "Bubonga Pagalamatan",
      "male": 3,
      "female": 4,
      "total": 7,
      "annual_target": 7
    },
    {
      "row_index": 10,
      "psgc10": "1903617016",
      "barangay": "Boganga",
      "male": 12,
      "female": 9,
      "total": 21,
      "annual_target": 21
    },
    {
      "row_index": 11,
      "psgc10": "1903617017",
      "barangay": "Boto Ambolong",
      "male": 24,
      "female": 13,
      "total": 37,
      "annual_target": 37
    },
    {
      "row_index": 12,
      "psgc10": "1903617019",
      "barangay": "Bubonga Cadayonan",
      "male": 2,
      "female": 2,
      "total": 4,
      "annual_target": 4
    },
    {
      "row_index": 13,
      "psgc10": "1903617021",
      "barangay": "Bubong Lumbac",
      "male": 5,
      "female": 4,
      "total": 9,
      "q_target": 2,
      "annual_target": 9
    },
    {
      "row_index": 14,
      "psgc10": "1903617022",
      "barangay": "Bubonga Marawi",
      "male": 25,
      "female": 33,
      "total": 58,
      "annual_target": 58
    },
    {
      "row_index": 15,
      "psgc10": "1903617023",
      "barangay": "Bubonga Punod",
      "male": 10,
      "female": 13,
      "total": 23,
      "annual_target": 23
    },
    {
      "row_index": 16,
      "psgc10": "1903617024",
      "barangay": "Cabasaran",
      "male": 20,
      "female": 24,
      "total": 44,
      "annual_target": 44
    },
    {
      "row_index": 17,
      "psgc10": "1903617025",
      "barangay": "Cabingan",
      "male": 94,
      "female": 77,
      "total": 171,
      "annual_target": 171
    },
    {
      "row_index": 18,
      "psgc10": "1903617026",
      "barangay": "Cadayonan",
      "male": 61,
      "female": 64,
      "total": 125,
      "annual_target": 125
    },
    {
      "row_index": 19,
      "psgc10": "1903617027",
      "barangay": "Cadayonan I",
      "male": 3,
      "female": 3,
      "total": 6,
      "annual_target": 6
    },
    {
      "row_index": 20,
      "psgc10": "1903617029",
      "barangay": "Calocan East",
      "male": 17,
      "female": 24,
      "total": 41,
      "annual_target": 41
    },
    {
      "row_index": 21,
      "psgc10": "1903617030",
      "barangay": "Calocan West",
      "male": 22,
      "female": 23,
      "total": 45,
      "annual_target": 45
    },
    {
      "row_index": 22,
      "psgc10": "1903617032",
      "barangay": "Kormatan Matampay",
      "male": 11,
      "female": 19,
      "total": 30,
      "annual_target": 30
    },
    {
      "row_index": 23,
      "psgc10": "1903617037",
      "barangay": "Dayawan",
      "male": 12,
      "female": 7,
      "total": 19,
      "annual_target": 49
    },
    {
      "row_index": 24,
      "psgc10": "1903617039",
      "barangay": "Dimaluna",
      "male": 82,
      "female": 96,
      "total": 178,
      "annual_target": 178
    },
    {
      "row_index": 25,
      "psgc10": "1903617041",
      "barangay": "Dulay",
      "male": 15,
      "female": 14,
      "total": 29,
      "annual_target": 29
    },
    {
      "row_index": 26,
      "psgc10": "1903617042",
      "barangay": "Dulay West",
      "male": 19,
      "female": 15,
      "total": 34,
      "annual_target": 34
    },
    {
      "row_index": 27,
      "psgc10": "1903617043",
      "barangay": "East Basak",
      "male": 26,
      "female": 20,
      "total": 46,
      "annual_target": 46
    },
    {
      "row_index": 28,
      "psgc10": "1903617044",
      "barangay": "Emie Punud",
      "male": 46,
      "female": 31,
      "total": 77,
      "annual_target": 77
    },
    {
      "row_index": 29,
      "psgc10": "1903617045",
      "barangay": "Fort",
      "male": 21,
      "female": 17,
      "total": 38,
      "annual_target": 38
    },
    {
      "row_index": 30,
      "psgc10": "1903617037",
      "barangay": "Gadongan",
      "male": 31,
      "female": 18,
      "total": 49,
      "annual_target": 49
    },
    {
      "row_index": 31,
      "psgc10": "1903617048",
      "barangay": "Buadi Sacayo",
      "male": 46,
      "female": 33,
      "total": 79,
      "annual_target": 79
    },
    {
      "row_index": 32,
      "psgc10": "1903617049",
      "barangay": "Guimba",
      "male": 37,
      "female": 43,
      "total": 80,
      "annual_target": 80
    },
    {
      "row_index": 33,
      "psgc10": "1903617052",
      "barangay": "Kilala",
      "male": 4,
      "female": 3,
      "total": 7,
      "annual_target": 7
    },
    {
      "row_index": 34,
      "psgc10": "1903617058",
      "barangay": "Lilod Saduc",
      "male": 61,
      "female": 43,
      "total": 104,
      "annual_target": 104
    },
    {
      "row_index": 35,
      "psgc10": "1903617060",
      "barangay": "Lomidong",
      "male": 27,
      "female": 24,
      "total": 51,
      "annual_target": 51
    },
    {
      "row_index": 36,
      "psgc10": "1903617064",
      "barangay": "Lumbaca Toros",
      "male": 5,
      "female": 5,
      "total": 10,
      "annual_target": 10
    },
    {
      "row_index": 37,
      "psgc10": "1903617065",
      "barangay": "Malimono",
      "male": 19,
      "female": 13,
      "total": 32,
      "annual_target": 32
    },
    {
      "row_index": 38,
      "psgc10": "1903617066",
      "barangay": "Basak Malutlut",
      "male": 76,
      "female": 32,
      "total": 108,
      "annual_target": 108
    },
    {
      "row_index": 39,
      "psgc10": "1903617068",
      "barangay": "Gadongan Mapantao",
      "male": 14,
      "female": 17,
      "total": 31,
      "annual_target": 31
    },
    {
      "row_index": 40,
      "psgc10": "1903617069",
      "barangay": "Amito Marantao",
      "male": 58,
      "female": 33,
      "total": 91,
      "annual_target": 91
    },
    {
      "row_index": 41,
      "psgc10": "1903617072",
      "barangay": "Matampay",
      "male": 61,
      "female": 47,
      "total": 108,
      "annual_target": 108
    },
    {
      "row_index": 42,
      "psgc10": "1903617074",
      "barangay": "Pantaon",
      "male": 17,
      "female": 6,
      "total": 23,
      "annual_target": 23
    },
    {
      "row_index": 43,
      "psgc10": "1903617075",
      "barangay": "Mipaga Proper",
      "male": 12,
      "female": 21,
      "total": 33,
      "annual_target": 33
    },
    {
      "row_index": 44,
      "psgc10": "1903617079",
      "barangay": "Moriatao Loksadato",
      "male": 26,
      "female": 15,
      "total": 41,
      "annual_target": 41
    },
    {
      "row_index": 45,
      "psgc10": "1903617083",
      "barangay": "Navarro",
      "male": 33,
      "female": 42,
      "total": 75,
      "annual_target": 75
    },
    {
      "row_index": 46,
      "psgc10": "1903617085",
      "barangay": "Olawa Ambolong",
      "male": 8,
      "female": 14,
      "total": 22,
      "annual_target": 22
    },
    {
      "row_index": 47,
      "psgc10": "1903617086",
      "barangay": "Pagalamatan Gambai",
      "male": 17,
      "female": 16,
      "total": 33,
      "annual_target": 33
    },
    {
      "row_index": 48,
      "psgc10": "1903617089",
      "barangay": "Pagayawan",
      "male": 21,
      "female": 18,
      "total": 39,
      "annual_target": 39
    },
    {
      "row_index": 49,
      "psgc10": "1903617090",
      "barangay": "Panggao Saduc",
      "male": 46,
      "female": 49,
      "total": 95,
      "annual_target": 95
    },
    {
      "row_index": 50,
      "psgc10": "1903617097",
      "barangay": "Papandayan",
      "male": 16,
      "female": 19,
      "total": 35,
      "annual_target": 35
    },
    {
      "row_index": 51,
      "psgc10": "1903617098",
      "barangay": "Paridi",
      "male": 17,
      "female": 13,
      "total": 30,
      "annual_target": 30
    },
    {
      "row_index": 52,
      "psgc10": "1903617099",
      "barangay": "Patani",
      "male": 14,
      "female": 16,
      "total": 30,
      "annual_target": 30
    },
    {
      "row_index": 53,
      "psgc10": "1903617101",
      "barangay": "Pindolonan",
      "male": 12,
      "female": 16,
      "total": 28,
      "annual_target": 28
    },
    {
      "row_index": 54,
      "psgc10": "1903617103",
      "barangay": "Poona Marantao",
      "male": 28,
      "female": 27,
      "total": 55,
      "annual_target": 55
    },
    {
      "row_index": 55,
      "psgc10": "1903617105",
      "barangay": "Pugaan",
      "male": 11,
      "female": 5,
      "total": 16,
      "annual_target": 16
    },
    {
      "row_index": 56,
      "psgc10": "1903617107",
      "barangay": "Rapasun MSU",
      "male": 73,
      "female": 47,
      "total": 120,
      "annual_target": 120
    },
    {
      "row_index": 57,
      "psgc10": "1903617111",
      "barangay": "Raya Saduc",
      "male": 31,
      "female": 25,
      "total": 56,
      "annual_target": 56
    },
    {
      "row_index": 58,
      "psgc10": "1903617112",
      "barangay": "Rorogagus Proper",
      "male": 101,
      "female": 73,
      "total": 174,
      "annual_target": 174
    },
    {
      "row_index": 59,
      "psgc10": "1903617113",
      "barangay": "Rorogagus East",
      "male": 15,
      "female": 22,
      "total": 37,
      "annual_target": 37
    },
    {
      "row_index": 60,
      "psgc10": "1903617118",
      "barangay": "Saduc Proper",
      "male": 22,
      "female": 22,
      "total": 44,
      "annual_target": 44
    },
    {
      "row_index": 61,
      "psgc10": "1903617119",
      "barangay": "Sagonsongan",
      "male": 9,
      "female": 6,
      "total": 15,
      "annual_target": 15
    },
    {
      "row_index": 62,
      "psgc10": "1903617123",
      "barangay": "Somiorang",
      "male": 9,
      "female": 15,
      "total": 24,
      "annual_target": 24
    },
    {
      "row_index": 63,
      "psgc10": "1903617125",
      "barangay": "Sugod Proper",
      "male": 32,
      "female": 35,
      "total": 67,
      "annual_target": 67
    },
    {
      "row_index": 64,
      "psgc10": "1903617126",
      "barangay": "Tampilong",
      "male": 29,
      "female": 30,
      "total": 59,
      "annual_target": 59
    },
    {
      "row_index": 65,
      "psgc10": "1903617127",
      "barangay": "Timbangalan",
      "male": 15,
      "female": 19,
      "total": 34,
      "annual_target": 34
    },
    {
      "row_index": 66,
      "psgc10": "1903617129",
      "barangay": "Tuca Ambolong",
      "male": 27,
      "female": 20,
      "total": 47,
      "annual_target": 47
    },
    {
      "row_index": 67,
      "psgc10": "1903617131",
      "barangay": "Tolali",
      "male": 29,
      "female": 29,
      "total": 58,
      "annual_target": 58
    },
    {
      "row_index": 68,
      "psgc10": "1903617133",
      "barangay": "Toros",
      "male": 25,
      "female": 25,
      "total": 50,
      "annual_target": 50
    },
    {
      "row_index": 69,
      "psgc10": "1903617134",
      "barangay": "Tuca",
      "male": 32,
      "female": 16,
      "total": 48,
      "annual_target": 48
    },
    {
      "row_index": 70,
      "psgc10": "1903617137",
      "barangay": "Tongantongan",
      "male": 0,
      "female": 0,
      "total": 0,
      "annual_target": 0
    },
    {
      "row_index": 71,
      "psgc10": "1903617138",
      "barangay": "Wawalayan Calocan",
      "male": 32,
      "female": 28,
      "total": 60,
      "annual_target": 60
    },
    {
      "row_index": 72,
      "psgc10": "1903617141",
      "barangay": "Marawi Poblacion",
      "male": 84,
      "female": 72,
      "total": 156,
      "annual_target": 156
    },
    {
      "row_index": 73,
      "psgc10": "1903617143",
      "barangay": "Papandayan Caniogan",
      "male": 14,
      "female": 19,
      "total": 33,
      "annual_target": 33
    },
    {
      "row_index": 74,
      "psgc10": "1903617149",
      "barangay": "Sagonsongan shelter",
      "male": 26,
      "female": 29,
      "total": 55,
      "annual_target": 55
    }
  ]
};


export const MOCK_NIP_REGIONAL_POPULATION = {
  "source_file": "MySQL Database (REGIONAL POP 2024)",
  "sheet_name": "REGIONAL MARAWI POP - 2026",
  "year": "2026",
  "meta": {
    "updatedAt": "2026-12-19T15:30:00.000Z",
    "totalRows": 102
  },
  "citySummary": {
    "totalPop": 204194,
    "householdPop": 0,
    "households": 204194
  },
  "rows": [
    {
      "row_index": 1,
      "psgc10": "1903617001",
      "barangay": "Ambolong",
      "total_pop": 625,
      "household_pop": 672,
      "households": 0,
      "nip_pop": 1297,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 2,
      "psgc10": "1903617003",
      "barangay": "Bacolod Chico Proper",
      "total_pop": 443,
      "household_pop": 494,
      "households": 0,
      "nip_pop": 937,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 3,
      "psgc10": "1903617006",
      "barangay": "Banga",
      "total_pop": 608,
      "household_pop": 591,
      "households": 0,
      "nip_pop": 1199,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 4,
      "psgc10": "1903617007",
      "barangay": "Bangco",
      "total_pop": 1159,
      "household_pop": 1059,
      "households": 0,
      "nip_pop": 2218,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 5,
      "psgc10": "1903617008",
      "barangay": "Banggolo Poblacion",
      "total_pop": 1425,
      "household_pop": 1495,
      "households": 0,
      "nip_pop": 2920,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 6,
      "psgc10": "1903617009",
      "barangay": "Bangon",
      "total_pop": 1088,
      "household_pop": 1172,
      "households": 0,
      "nip_pop": 2260,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 7,
      "psgc10": "1903617010",
      "barangay": "Beyaba-Damag",
      "total_pop": 1305,
      "household_pop": 1226,
      "households": 0,
      "nip_pop": 2531,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 8,
      "psgc10": "1903617012",
      "barangay": "Bito Buadi Itowa",
      "total_pop": 486,
      "household_pop": 463,
      "households": 0,
      "nip_pop": 949,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 9,
      "psgc10": "1903617013",
      "barangay": "Bito Buadi Parba",
      "total_pop": 780,
      "household_pop": 776,
      "households": 0,
      "nip_pop": 1556,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 10,
      "psgc10": "1903617014",
      "barangay": "Bubonga Pagalamatan",
      "total_pop": 243,
      "household_pop": 260,
      "households": 0,
      "nip_pop": 503,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 11,
      "psgc10": "1903617015",
      "barangay": "Bubonga Lilod Madaya",
      "total_pop": 1431,
      "household_pop": 1517,
      "households": 0,
      "nip_pop": 2948,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 12,
      "psgc10": "1903617016",
      "barangay": "Boganga",
      "total_pop": 375,
      "household_pop": 395,
      "households": 0,
      "nip_pop": 770,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 13,
      "psgc10": "1903617017",
      "barangay": "Boto Ambolong",
      "total_pop": 603,
      "household_pop": 548,
      "households": 0,
      "nip_pop": 1151,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 14,
      "psgc10": "1903617019",
      "barangay": "Bubonga Cadayonan",
      "total_pop": 611,
      "household_pop": 654,
      "households": 0,
      "nip_pop": 1265,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 15,
      "psgc10": "1903617021",
      "barangay": "Bubong Lumbac",
      "total_pop": 283,
      "household_pop": 306,
      "households": 0,
      "nip_pop": 589,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 16,
      "psgc10": "1903617022",
      "barangay": "Bubonga Marawi",
      "total_pop": 977,
      "household_pop": 991,
      "households": 0,
      "nip_pop": 1968,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 17,
      "psgc10": "1903617023",
      "barangay": "Bubonga Punod",
      "total_pop": 348,
      "household_pop": 345,
      "households": 0,
      "nip_pop": 693,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 18,
      "psgc10": "1903617024",
      "barangay": "Cabasaran",
      "total_pop": 1646,
      "household_pop": 1623,
      "households": 0,
      "nip_pop": 3269,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 19,
      "psgc10": "1903617025",
      "barangay": "Cabingan",
      "total_pop": 2190,
      "household_pop": 2258,
      "households": 0,
      "nip_pop": 4448,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 20,
      "psgc10": "1903617026",
      "barangay": "Cadayonan",
      "total_pop": 1629,
      "household_pop": 1576,
      "households": 0,
      "nip_pop": 3205,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 21,
      "psgc10": "1903617027",
      "barangay": "Cadayonan I",
      "total_pop": 599,
      "household_pop": 739,
      "households": 0,
      "nip_pop": 1338,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 22,
      "psgc10": "1903617029",
      "barangay": "Calocan East",
      "total_pop": 1114,
      "household_pop": 1199,
      "households": 0,
      "nip_pop": 2313,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 23,
      "psgc10": "1903617030",
      "barangay": "Calocan West",
      "total_pop": 481,
      "household_pop": 461,
      "households": 0,
      "nip_pop": 942,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 24,
      "psgc10": "1903617032",
      "barangay": "Kormatan Matampay",
      "total_pop": 609,
      "household_pop": 659,
      "households": 0,
      "nip_pop": 1268,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 25,
      "psgc10": "1903617033",
      "barangay": "Daguduban",
      "total_pop": 2500,
      "household_pop": 2515,
      "households": 0,
      "nip_pop": 5015,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 26,
      "psgc10": "1903617035",
      "barangay": "Dansalan",
      "total_pop": 1155,
      "household_pop": 1105,
      "households": 0,
      "nip_pop": 2260,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 27,
      "psgc10": "1903617036",
      "barangay": "Datu Sa Dansalan",
      "total_pop": 1486,
      "household_pop": 1395,
      "households": 0,
      "nip_pop": 2881,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 28,
      "psgc10": "1903617037",
      "barangay": "Dayawan",
      "total_pop": 413,
      "household_pop": 383,
      "households": 0,
      "nip_pop": 796,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 29,
      "psgc10": "1903617039",
      "barangay": "Dimaluna",
      "total_pop": 2930,
      "household_pop": 3018,
      "households": 0,
      "nip_pop": 5948,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 30,
      "psgc10": "1903617041",
      "barangay": "Dulay",
      "total_pop": 502,
      "household_pop": 508,
      "households": 0,
      "nip_pop": 1010,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 31,
      "psgc10": "1903617042",
      "barangay": "Dulay West",
      "total_pop": 403,
      "household_pop": 406,
      "households": 0,
      "nip_pop": 809,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 32,
      "psgc10": "1903617043",
      "barangay": "East Basak",
      "total_pop": 1135,
      "household_pop": 1153,
      "households": 0,
      "nip_pop": 2288,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 33,
      "psgc10": "1903617044",
      "barangay": "Emie Punud",
      "total_pop": 1544,
      "household_pop": 1460,
      "households": 0,
      "nip_pop": 3004,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 34,
      "psgc10": "1903617045",
      "barangay": "Fort",
      "total_pop": 848,
      "household_pop": 873,
      "households": 0,
      "nip_pop": 1721,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 35,
      "psgc10": "1903617037",
      "barangay": "Gadongan",
      "total_pop": 810,
      "household_pop": 757,
      "households": 0,
      "nip_pop": 1567,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 36,
      "psgc10": "1903617048",
      "barangay": "Buadi Sacayo",
      "total_pop": 1310,
      "household_pop": 1455,
      "households": 0,
      "nip_pop": 2765,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 37,
      "psgc10": "1903617049",
      "barangay": "Guimba",
      "total_pop": 1105,
      "household_pop": 1115,
      "households": 0,
      "nip_pop": 2220,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 38,
      "psgc10": "1903617051",
      "barangay": "Kapantaran",
      "total_pop": 1036,
      "household_pop": 994,
      "households": 0,
      "nip_pop": 2030,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 39,
      "psgc10": "1903617052",
      "barangay": "Kilala",
      "total_pop": 246,
      "household_pop": 232,
      "households": 0,
      "nip_pop": 478,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 40,
      "psgc10": "1903617057",
      "barangay": "Lilod Madaya",
      "total_pop": 1202,
      "household_pop": 1184,
      "households": 0,
      "nip_pop": 2386,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 41,
      "psgc10": "1903617058",
      "barangay": "Lilod Saduc",
      "total_pop": 1678,
      "household_pop": 1733,
      "households": 0,
      "nip_pop": 3411,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 42,
      "psgc10": "1903617060",
      "barangay": "Lomidong",
      "total_pop": 2309,
      "household_pop": 2122,
      "households": 0,
      "nip_pop": 4431,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 43,
      "psgc10": "1903617062",
      "barangay": "Lumbaca Madaya",
      "total_pop": 940,
      "household_pop": 1009,
      "households": 0,
      "nip_pop": 1949,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 44,
      "psgc10": "1903617063",
      "barangay": "Lumbac Marinaut",
      "total_pop": 534,
      "household_pop": 523,
      "households": 0,
      "nip_pop": 1057,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 45,
      "psgc10": "1903617064",
      "barangay": "Lumbaca Toros",
      "total_pop": 276,
      "household_pop": 283,
      "households": 0,
      "nip_pop": 559,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 46,
      "psgc10": "1903617065",
      "barangay": "Malimono",
      "total_pop": 1243,
      "household_pop": 1172,
      "households": 0,
      "nip_pop": 2415,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 47,
      "psgc10": "1903617066",
      "barangay": "Basak Malutlut",
      "total_pop": 2357,
      "household_pop": 2389,
      "households": 0,
      "nip_pop": 4746,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 48,
      "psgc10": "1903617068",
      "barangay": "Gadongan Mapantao",
      "total_pop": 603,
      "household_pop": 611,
      "households": 0,
      "nip_pop": 1214,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 49,
      "psgc10": "1903617069",
      "barangay": "Amito Marantao",
      "total_pop": 1154,
      "household_pop": 1097,
      "households": 0,
      "nip_pop": 2251,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 50,
      "psgc10": "1903617070",
      "barangay": "Marinaut East",
      "total_pop": 516,
      "household_pop": 501,
      "households": 0,
      "nip_pop": 1017,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 51,
      "psgc10": "1903617071",
      "barangay": "Marinaut West",
      "total_pop": 860,
      "household_pop": 797,
      "households": 0,
      "nip_pop": 1657,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 52,
      "psgc10": "1903617072",
      "barangay": "Matampay",
      "total_pop": 1966,
      "household_pop": 2026,
      "households": 0,
      "nip_pop": 3992,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 53,
      "psgc10": "1903617074",
      "barangay": "Pantaon",
      "total_pop": 255,
      "household_pop": 260,
      "households": 0,
      "nip_pop": 515,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 54,
      "psgc10": "1903617075",
      "barangay": "Mipaga Proper",
      "total_pop": 976,
      "household_pop": 1008,
      "households": 0,
      "nip_pop": 1984,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 55,
      "psgc10": "1903617076",
      "barangay": "Moncado Colony",
      "total_pop": 1484,
      "household_pop": 1606,
      "households": 0,
      "nip_pop": 3090,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 56,
      "psgc10": "1903617077",
      "barangay": "Moncado Kadingilan",
      "total_pop": 2174,
      "household_pop": 2393,
      "households": 0,
      "nip_pop": 4567,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 57,
      "psgc10": "1903617079",
      "barangay": "Moriatao Loksadato",
      "total_pop": 1104,
      "household_pop": 1117,
      "households": 0,
      "nip_pop": 2221,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 58,
      "psgc10": "1903617080",
      "barangay": "Datu Naga",
      "total_pop": 733,
      "household_pop": 775,
      "households": 0,
      "nip_pop": 1508,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 59,
      "psgc10": "1903617083",
      "barangay": "Navarro",
      "total_pop": 1965,
      "household_pop": 2160,
      "households": 0,
      "nip_pop": 4125,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 60,
      "psgc10": "1903617085",
      "barangay": "Olawa Ambolong",
      "total_pop": 343,
      "household_pop": 333,
      "households": 0,
      "nip_pop": 676,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 61,
      "psgc10": "1903617086",
      "barangay": "Pagalamatan Gambai",
      "total_pop": 564,
      "household_pop": 592,
      "households": 0,
      "nip_pop": 1156,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 62,
      "psgc10": "1903617089",
      "barangay": "Pagayawan",
      "total_pop": 546,
      "household_pop": 511,
      "households": 0,
      "nip_pop": 1057,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 63,
      "psgc10": "1903617090",
      "barangay": "Panggao Saduc",
      "total_pop": 1786,
      "household_pop": 1777,
      "households": 0,
      "nip_pop": 3563,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 64,
      "psgc10": "1903617097",
      "barangay": "Papandayan",
      "total_pop": 1474,
      "household_pop": 1732,
      "households": 0,
      "nip_pop": 3206,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 65,
      "psgc10": "1903617098",
      "barangay": "Paridi",
      "total_pop": 363,
      "household_pop": 404,
      "households": 0,
      "nip_pop": 767,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 66,
      "psgc10": "1903617099",
      "barangay": "Patani",
      "total_pop": 542,
      "household_pop": 554,
      "households": 0,
      "nip_pop": 1096,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 67,
      "psgc10": "1903617101",
      "barangay": "Pindolonan",
      "total_pop": 483,
      "household_pop": 517,
      "households": 0,
      "nip_pop": 1000,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 68,
      "psgc10": "1903617103",
      "barangay": "Poona Marantao",
      "total_pop": 772,
      "household_pop": 798,
      "households": 0,
      "nip_pop": 1570,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 69,
      "psgc10": "1903617105",
      "barangay": "Pugaan",
      "total_pop": 543,
      "household_pop": 618,
      "households": 0,
      "nip_pop": 1161,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 70,
      "psgc10": "1903617107",
      "barangay": "Rapasun MSU",
      "total_pop": 2494,
      "household_pop": 2608,
      "households": 0,
      "nip_pop": 5102,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 71,
      "psgc10": "1903617109",
      "barangay": "Raya Madaya I",
      "total_pop": 1171,
      "household_pop": 1070,
      "households": 0,
      "nip_pop": 2241,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 72,
      "psgc10": "1903617110",
      "barangay": "Raya Madaya II",
      "total_pop": 549,
      "household_pop": 606,
      "households": 0,
      "nip_pop": 1155,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 73,
      "psgc10": "1903617111",
      "barangay": "Raya Saduc",
      "total_pop": 1277,
      "household_pop": 1241,
      "households": 0,
      "nip_pop": 2518,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 74,
      "psgc10": "1903617112",
      "barangay": "Rorogagus Proper",
      "total_pop": 2628,
      "household_pop": 2516,
      "households": 0,
      "nip_pop": 5144,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 75,
      "psgc10": "1903617113",
      "barangay": "Rorogagus East",
      "total_pop": 724,
      "household_pop": 740,
      "households": 0,
      "nip_pop": 1464,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 76,
      "psgc10": "1903617116",
      "barangay": "Sabala Manao",
      "total_pop": 1042,
      "household_pop": 1038,
      "households": 0,
      "nip_pop": 2080,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 77,
      "psgc10": "1903617117",
      "barangay": "Sabala Manao Proper",
      "total_pop": 374,
      "household_pop": 354,
      "households": 0,
      "nip_pop": 728,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 78,
      "psgc10": "1903617118",
      "barangay": "Saduc Proper",
      "total_pop": 907,
      "household_pop": 920,
      "households": 0,
      "nip_pop": 1827,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 79,
      "psgc10": "1903617119",
      "barangay": "Sagonsongan",
      "total_pop": 196,
      "household_pop": 194,
      "households": 0,
      "nip_pop": 390,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 80,
      "psgc10": "1903617120",
      "barangay": "Sangcay Dansalan",
      "total_pop": 708,
      "household_pop": 649,
      "households": 0,
      "nip_pop": 1357,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 81,
      "psgc10": "1903617123",
      "barangay": "Somiorang",
      "total_pop": 277,
      "household_pop": 346,
      "households": 0,
      "nip_pop": 623,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 82,
      "psgc10": "1903617124",
      "barangay": "South Madaya Proper",
      "total_pop": 423,
      "household_pop": 435,
      "households": 0,
      "nip_pop": 858,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 83,
      "psgc10": "1903617125",
      "barangay": "Sugod Proper",
      "total_pop": 1409,
      "household_pop": 1331,
      "households": 0,
      "nip_pop": 2740,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 84,
      "psgc10": "1903617126",
      "barangay": "Tampilong",
      "total_pop": 1074,
      "household_pop": 1113,
      "households": 0,
      "nip_pop": 2187,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 85,
      "psgc10": "1903617127",
      "barangay": "Timbangalan",
      "total_pop": 824,
      "household_pop": 796,
      "households": 0,
      "nip_pop": 1620,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 86,
      "psgc10": "1903617129",
      "barangay": "Tuca Ambolong",
      "total_pop": 876,
      "household_pop": 873,
      "households": 0,
      "nip_pop": 1749,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 87,
      "psgc10": "1903617131",
      "barangay": "Tolali",
      "total_pop": 1204,
      "household_pop": 1074,
      "households": 0,
      "nip_pop": 2278,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 88,
      "psgc10": "1903617133",
      "barangay": "Toros",
      "total_pop": 757,
      "household_pop": 772,
      "households": 0,
      "nip_pop": 1529,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 89,
      "psgc10": "1903617134",
      "barangay": "Tuca",
      "total_pop": 684,
      "household_pop": 687,
      "households": 0,
      "nip_pop": 1371,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 90,
      "psgc10": "1903617136",
      "barangay": "Tuca Marinaut",
      "total_pop": 544,
      "household_pop": 598,
      "households": 0,
      "nip_pop": 1142,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 91,
      "psgc10": "1903617137",
      "barangay": "Tongantongan-Tuca Timbangalan",
      "total_pop": 290,
      "household_pop": 349,
      "households": 0,
      "nip_pop": 639,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 92,
      "psgc10": "1903617138",
      "barangay": "Wawalayan Calocan",
      "total_pop": 1209,
      "household_pop": 1316,
      "households": 0,
      "nip_pop": 2525,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 93,
      "psgc10": "1903617139",
      "barangay": "Wawalayan Marinaut",
      "total_pop": 1148,
      "household_pop": 801,
      "households": 0,
      "nip_pop": 1949,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 94,
      "psgc10": "1903617141",
      "barangay": "Marawi Poblacion",
      "total_pop": 2639,
      "household_pop": 2786,
      "households": 0,
      "nip_pop": 5425,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 95,
      "psgc10": "1903617142",
      "barangay": "Norhaya Village",
      "total_pop": 1446,
      "household_pop": 1406,
      "households": 0,
      "nip_pop": 2852,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 96,
      "psgc10": "1903617143",
      "barangay": "Papandayan Caniogan",
      "total_pop": 1235,
      "household_pop": 1287,
      "households": 0,
      "nip_pop": 2522,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 97,
      "psgc10": "1903617144",
      "barangay": "Boganga II",
      "total_pop": 427,
      "household_pop": 451,
      "households": 0,
      "nip_pop": 878,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 98,
      "psgc10": "1903617145",
      "barangay": "Datu Dalidigan",
      "total_pop": 273,
      "household_pop": 281,
      "households": 0,
      "nip_pop": 554,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 99,
      "psgc10": "1903617146",
      "barangay": "Angoyao",
      "total_pop": 388,
      "household_pop": 391,
      "households": 0,
      "nip_pop": 779,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 100,
      "psgc10": "1903617147",
      "barangay": "Sultan Corobong",
      "total_pop": 452,
      "household_pop": 453,
      "households": 0,
      "nip_pop": 905,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 101,
      "psgc10": "1903617148",
      "barangay": "Sultan Panoroganan",
      "total_pop": 368,
      "household_pop": 341,
      "households": 0,
      "nip_pop": 709,
      "nip_target": 0,
      "q_target": 0
    },
    {
      "row_index": 102,
      "psgc10": "1903617149",
      "barangay": "Sagonsongan shelter",
      "total_pop": 1312,
      "household_pop": 1366,
      "households": 0,
      "nip_pop": 2678,
      "nip_target": 0,
      "q_target": 0
    }
  ]
};

export const MOCK_NIP_REGIONAL_UNDER1_POPULATION = {
  "source_file": "MySQL Database (REGIONAL POP 2024)",
  "sheet_name": "REGIONAL MARAWI UNDER 1 - 2026",
  "year": "2026",
  "meta": {
    "updatedAt": "2026-12-19T15:30:00.000Z",
    "totalRows": 102
  },
  "citySummary": {
    "male": 2672,
    "female": 2330,
    "total": 5057
  },
  "rows": [
    {
      "row_index": 1,
      "psgc10": "1903617001",
      "barangay": "Ambolong",
      "male": 6,
      "female": 9,
      "total": 15,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 2,
      "psgc10": "1903617003",
      "barangay": "Bacolod Chico Proper",
      "male": 4,
      "female": 6,
      "total": 10,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 3,
      "psgc10": "1903617006",
      "barangay": "Banga",
      "male": 11,
      "female": 10,
      "total": 21,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 4,
      "psgc10": "1903617007",
      "barangay": "Bangco",
      "male": 77,
      "female": 56,
      "total": 133,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 5,
      "psgc10": "1903617008",
      "barangay": "Banggolo Poblacion",
      "male": 24,
      "female": 26,
      "total": 50,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 6,
      "psgc10": "1903617009",
      "barangay": "Bangon",
      "male": 39,
      "female": 26,
      "total": 65,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 7,
      "psgc10": "1903617010",
      "barangay": "Beyaba-Damag",
      "male": 20,
      "female": 19,
      "total": 39,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 8,
      "psgc10": "1903617012",
      "barangay": "Bito Buadi Itowa",
      "male": 21,
      "female": 8,
      "total": 29,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 9,
      "psgc10": "1903617013",
      "barangay": "Bito Buadi Parba",
      "male": 19,
      "female": 16,
      "total": 35,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 10,
      "psgc10": "1903617014",
      "barangay": "Bubonga Pagalamatan",
      "male": 3,
      "female": 4,
      "total": 7,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 11,
      "psgc10": "1903617015",
      "barangay": "Bubonga Lilod Madaya",
      "male": 49,
      "female": 50,
      "total": 99,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 12,
      "psgc10": "1903617016",
      "barangay": "Boganga",
      "male": 12,
      "female": 9,
      "total": 21,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 13,
      "psgc10": "1903617017",
      "barangay": "Boto Ambolong",
      "male": 24,
      "female": 13,
      "total": 37,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 14,
      "psgc10": "1903617019",
      "barangay": "Bubonga Cadayonan",
      "male": 2,
      "female": 2,
      "total": 4,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 15,
      "psgc10": "1903617021",
      "barangay": "Bubong Lumbac",
      "male": 5,
      "female": 4,
      "total": 9,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 16,
      "psgc10": "1903617022",
      "barangay": "Bubonga Marawi",
      "male": 25,
      "female": 33,
      "total": 58,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 17,
      "psgc10": "1903617023",
      "barangay": "Bubonga Punod",
      "male": 10,
      "female": 13,
      "total": 23,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 18,
      "psgc10": "1903617024",
      "barangay": "Cabasaran",
      "male": 20,
      "female": 24,
      "total": 44,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 19,
      "psgc10": "1903617025",
      "barangay": "Cabingan",
      "male": 94,
      "female": 77,
      "total": 171,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 20,
      "psgc10": "1903617026",
      "barangay": "Cadayonan",
      "male": 61,
      "female": 64,
      "total": 125,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 21,
      "psgc10": "1903617027",
      "barangay": "Cadayonan I",
      "male": 3,
      "female": 3,
      "total": 6,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 22,
      "psgc10": "1903617029",
      "barangay": "Calocan East",
      "male": 17,
      "female": 24,
      "total": 41,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 23,
      "psgc10": "1903617030",
      "barangay": "Calocan West",
      "male": 22,
      "female": 23,
      "total": 45,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 24,
      "psgc10": "1903617032",
      "barangay": "Kormatan Matampay",
      "male": 11,
      "female": 19,
      "total": 30,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 25,
      "psgc10": "1903617033",
      "barangay": "Daguduban",
      "male": 23,
      "female": 39,
      "total": 62,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 26,
      "psgc10": "1903617035",
      "barangay": "Dansalan",
      "male": 19,
      "female": 10,
      "total": 29,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 27,
      "psgc10": "1903617036",
      "barangay": "Datu Sa Dansalan",
      "male": 35,
      "female": 23,
      "total": 58,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 28,
      "psgc10": "1903617037",
      "barangay": "Dayawan",
      "male": 12,
      "female": 7,
      "total": 19,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 29,
      "psgc10": "1903617039",
      "barangay": "Dimaluna",
      "male": 82,
      "female": 96,
      "total": 178,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 30,
      "psgc10": "1903617041",
      "barangay": "Dulay",
      "male": 15,
      "female": 14,
      "total": 29,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 31,
      "psgc10": "1903617042",
      "barangay": "Dulay West",
      "male": 19,
      "female": 15,
      "total": 34,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 32,
      "psgc10": "1903617043",
      "barangay": "East Basak",
      "male": 26,
      "female": 20,
      "total": 46,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 33,
      "psgc10": "1903617044",
      "barangay": "Emie Punud",
      "male": 46,
      "female": 31,
      "total": 77,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 34,
      "psgc10": "1903617045",
      "barangay": "Fort",
      "male": 21,
      "female": 17,
      "total": 38,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 35,
      "psgc10": "1903617037",
      "barangay": "Gadongan",
      "male": 31,
      "female": 18,
      "total": 49,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 36,
      "psgc10": "1903617048",
      "barangay": "Buadi Sacayo",
      "male": 46,
      "female": 33,
      "total": 79,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 37,
      "psgc10": "1903617049",
      "barangay": "Guimba",
      "male": 37,
      "female": 43,
      "total": 80,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 38,
      "psgc10": "1903617051",
      "barangay": "Kapantaran",
      "male": 30,
      "female": 25,
      "total": 55,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 39,
      "psgc10": "1903617052",
      "barangay": "Kilala",
      "male": 4,
      "female": 3,
      "total": 7,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 40,
      "psgc10": "1903617057",
      "barangay": "Lilod Madaya",
      "male": 54,
      "female": 36,
      "total": 90,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 41,
      "psgc10": "1903617058",
      "barangay": "Lilod Saduc",
      "male": 61,
      "female": 43,
      "total": 104,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 42,
      "psgc10": "1903617060",
      "barangay": "Lomidong",
      "male": 27,
      "female": 24,
      "total": 51,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 43,
      "psgc10": "1903617062",
      "barangay": "Lumbaca Madaya",
      "male": 16,
      "female": 11,
      "total": 27,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 44,
      "psgc10": "1903617063",
      "barangay": "Lumbac Marinaut",
      "male": 11,
      "female": 10,
      "total": 21,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 45,
      "psgc10": "1903617064",
      "barangay": "Lumbaca Toros",
      "male": 5,
      "female": 5,
      "total": 10,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 46,
      "psgc10": "1903617065",
      "barangay": "Malimono",
      "male": 19,
      "female": 13,
      "total": 32,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 47,
      "psgc10": "1903617066",
      "barangay": "Basak Malutlut",
      "male": 76,
      "female": 32,
      "total": 108,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 48,
      "psgc10": "1903617068",
      "barangay": "Gadongan Mapantao",
      "male": 14,
      "female": 17,
      "total": 31,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 49,
      "psgc10": "1903617069",
      "barangay": "Amito Marantao",
      "male": 58,
      "female": 33,
      "total": 91,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 50,
      "psgc10": "1903617070",
      "barangay": "Marinaut East",
      "male": 10,
      "female": 15,
      "total": 25,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 51,
      "psgc10": "1903617071",
      "barangay": "Marinaut West",
      "male": 20,
      "female": 20,
      "total": 40,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 52,
      "psgc10": "1903617072",
      "barangay": "Matampay",
      "male": 61,
      "female": 47,
      "total": 108,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 53,
      "psgc10": "1903617074",
      "barangay": "Pantaon",
      "male": 17,
      "female": 6,
      "total": 23,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 54,
      "psgc10": "1903617075",
      "barangay": "Mipaga Proper",
      "male": 12,
      "female": 21,
      "total": 33,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 55,
      "psgc10": "1903617076",
      "barangay": "Moncado Colony",
      "male": 51,
      "female": 43,
      "total": 94,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 56,
      "psgc10": "1903617077",
      "barangay": "Moncado Kadingilan",
      "male": 18,
      "female": 15,
      "total": 33,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 57,
      "psgc10": "1903617079",
      "barangay": "Moriatao Loksadato",
      "male": 26,
      "female": 15,
      "total": 41,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 58,
      "psgc10": "1903617080",
      "barangay": "Datu Naga",
      "male": 35,
      "female": 25,
      "total": 60,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 59,
      "psgc10": "1903617083",
      "barangay": "Navarro",
      "male": 33,
      "female": 42,
      "total": 75,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 60,
      "psgc10": "1903617085",
      "barangay": "Olawa Ambolong",
      "male": 8,
      "female": 14,
      "total": 22,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 61,
      "psgc10": "1903617086",
      "barangay": "Pagalamatan Gambai",
      "male": 17,
      "female": 16,
      "total": 33,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 62,
      "psgc10": "1903617089",
      "barangay": "Pagayawan",
      "male": 21,
      "female": 18,
      "total": 39,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 63,
      "psgc10": "1903617090",
      "barangay": "Panggao Saduc",
      "male": 46,
      "female": 49,
      "total": 95,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 64,
      "psgc10": "1903617097",
      "barangay": "Papandayan",
      "male": 16,
      "female": 19,
      "total": 35,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 65,
      "psgc10": "1903617098",
      "barangay": "Paridi",
      "male": 17,
      "female": 13,
      "total": 30,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 66,
      "psgc10": "1903617099",
      "barangay": "Patani",
      "male": 14,
      "female": 16,
      "total": 30,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 67,
      "psgc10": "1903617101",
      "barangay": "Pindolonan",
      "male": 12,
      "female": 16,
      "total": 28,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 68,
      "psgc10": "1903617103",
      "barangay": "Poona Marantao",
      "male": 28,
      "female": 27,
      "total": 55,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 69,
      "psgc10": "1903617105",
      "barangay": "Pugaan",
      "male": 11,
      "female": 5,
      "total": 16,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 70,
      "psgc10": "1903617107",
      "barangay": "Rapasun MSU",
      "male": 73,
      "female": 47,
      "total": 120,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 71,
      "psgc10": "1903617109",
      "barangay": "Raya Madaya I",
      "male": 33,
      "female": 41,
      "total": 74,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 72,
      "psgc10": "1903617110",
      "barangay": "Raya Madaya II",
      "male": 6,
      "female": 13,
      "total": 19,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 73,
      "psgc10": "1903617111",
      "barangay": "Raya Saduc",
      "male": 31,
      "female": 25,
      "total": 56,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 74,
      "psgc10": "1903617112",
      "barangay": "Rorogagus Proper",
      "male": 101,
      "female": 73,
      "total": 174,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 75,
      "psgc10": "1903617113",
      "barangay": "Rorogagus East",
      "male": 15,
      "female": 22,
      "total": 37,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 76,
      "psgc10": "1903617116",
      "barangay": "Sabala Manao",
      "male": 39,
      "female": 26,
      "total": 65,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 77,
      "psgc10": "1903617117",
      "barangay": "Sabala Manao Proper",
      "male": 8,
      "female": 11,
      "total": 19,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 78,
      "psgc10": "1903617118",
      "barangay": "Saduc Proper",
      "male": 22,
      "female": 22,
      "total": 44,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 79,
      "psgc10": "1903617119",
      "barangay": "Sagonsongan",
      "male": 9,
      "female": 6,
      "total": 15,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 80,
      "psgc10": "1903617120",
      "barangay": "Sangcay Dansalan",
      "male": 18,
      "female": 18,
      "total": 36,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 81,
      "psgc10": "1903617123",
      "barangay": "Somiorang",
      "male": 9,
      "female": 15,
      "total": 24,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 82,
      "psgc10": "1903617124",
      "barangay": "South Madaya Proper",
      "male": 6,
      "female": 1,
      "total": 7,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 83,
      "psgc10": "1903617125",
      "barangay": "Sugod Proper",
      "male": 32,
      "female": 35,
      "total": 67,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 84,
      "psgc10": "1903617126",
      "barangay": "Tampilong",
      "male": 29,
      "female": 30,
      "total": 59,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 85,
      "psgc10": "1903617127",
      "barangay": "Timbangalan",
      "male": 15,
      "female": 19,
      "total": 34,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 86,
      "psgc10": "1903617129",
      "barangay": "Tuca Ambolong",
      "male": 27,
      "female": 20,
      "total": 47,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 87,
      "psgc10": "1903617131",
      "barangay": "Tolali",
      "male": 29,
      "female": 29,
      "total": 58,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 88,
      "psgc10": "1903617133",
      "barangay": "Toros",
      "male": 25,
      "female": 25,
      "total": 50,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 89,
      "psgc10": "1903617134",
      "barangay": "Tuca",
      "male": 32,
      "female": 16,
      "total": 48,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 90,
      "psgc10": "1903617136",
      "barangay": "Tuca Marinaut",
      "male": 22,
      "female": 18,
      "total": 40,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 91,
      "psgc10": "1903617137",
      "barangay": "Tongantongan-Tuca Timbangalan",
      "male": 8,
      "female": 8,
      "total": 16,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 92,
      "psgc10": "1903617138",
      "barangay": "Wawalayan Calocan",
      "male": 32,
      "female": 28,
      "total": 60,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 93,
      "psgc10": "1903617139",
      "barangay": "Wawalayan Marinaut",
      "male": 27,
      "female": 15,
      "total": 42,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 94,
      "psgc10": "1903617141",
      "barangay": "Marawi Poblacion",
      "male": 84,
      "female": 72,
      "total": 156,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 95,
      "psgc10": "1903617142",
      "barangay": "Norhaya Village",
      "male": 40,
      "female": 41,
      "total": 81,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 96,
      "psgc10": "1903617143",
      "barangay": "Papandayan Caniogan",
      "male": 14,
      "female": 19,
      "total": 33,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 97,
      "psgc10": "1903617144",
      "barangay": "Boganga II",
      "male": 14,
      "female": 9,
      "total": 23,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 98,
      "psgc10": "1903617145",
      "barangay": "Datu Dalidigan",
      "male": 13,
      "female": 8,
      "total": 21,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 99,
      "psgc10": "1903617146",
      "barangay": "Angoyao",
      "male": 10,
      "female": 11,
      "total": 21,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 100,
      "psgc10": "1903617147",
      "barangay": "Sultan Corobong",
      "male": 13,
      "female": 13,
      "total": 26,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 101,
      "psgc10": "1903617148",
      "barangay": "Sultan Panoroganan",
      "male": 5,
      "female": 4,
      "total": 9,
      "annual_target": 0,
      "q_target": 0
    },
    {
      "row_index": 102,
      "psgc10": "1903617149",
      "barangay": "Sagonsongan shelter",
      "male": 26,
      "female": 29,
      "total": 55,
      "annual_target": 0,
      "q_target": 0
    }
  ]
};

// Mixed-age Newborn / Child TCL Mock Records (0-5 mos, 6-11 mos, 12-59 mos) for 2025 vs 2026 Vaccine Coverage
export const MOCK_NIP_NEWBORNS_RECORDS = [
  // --- 2025 Infants aged 0-5 months ---
  { id: 101, child: 'Abdulrahman M. Macaraya', sex: 'Male', barangay: 'Tuca', age_months: 1, reg_date: '2025-02-10', imm1: { hepa: { status: 'INJECTED', iso: '2025-02-10' }, bcg: { status: 'INJECTED', iso: '2025-02-10' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2025-03-24' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 102, child: 'Norhata S. Pangandaman', sex: 'Female', barangay: 'Basak Malutlut', age_months: 2, reg_date: '2025-03-14', imm1: { hepa: { status: 'INJECTED', iso: '2025-03-14' }, bcg: { status: 'INJECTED', iso: '2025-03-14' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2025-04-25' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 103, child: 'Al-Amin D. Ampuan', sex: 'Male', barangay: 'Banggolo', age_months: 3, reg_date: '2025-04-08', imm1: { hepa: { status: 'NOT YET', iso: '' }, bcg: { status: 'INJECTED', iso: '2025-04-08' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2025-05-20' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 104, child: 'Sittie Aisha L. Dipatuan', sex: 'Female', barangay: 'Dulay', age_months: 4, reg_date: '2025-05-19', imm1: { hepa: { status: 'INJECTED', iso: '2025-05-19' }, bcg: { status: 'INJECTED', iso: '2025-05-19' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2025-06-30' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 105, child: 'Mohammad Y. Dimaporo', sex: 'Male', barangay: 'Kilala', age_months: 5, reg_date: '2025-06-22', imm1: { hepa: { status: 'NOT YET', iso: '' }, bcg: { status: 'NOT YET', iso: '' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2025-08-03' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 106, child: 'Johaina P. Disomimba', sex: 'Female', barangay: 'Saduc Proper', age_months: 2, reg_date: '2025-07-11', imm1: { hepa: { status: 'INJECTED', iso: '2025-07-11' }, bcg: { status: 'INJECTED', iso: '2025-07-11' } }, imm2: { dpt: [{ status: 'NOT YET', iso: '' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  // --- 2026 Infants aged 0-5 months ---
  { id: 201, child: 'Ahmad R. Baraocor', sex: 'Male', barangay: 'Tuca', age_months: 1, reg_date: '2026-01-15', imm1: { hepa: { status: 'INJECTED', iso: '2026-01-15' }, bcg: { status: 'INJECTED', iso: '2026-01-15' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2026-02-26' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 202, child: 'Fatimah N. Mangotara', sex: 'Female', barangay: 'Basak Malutlut', age_months: 2, reg_date: '2026-02-18', imm1: { hepa: { status: 'INJECTED', iso: '2026-02-18' }, bcg: { status: 'INJECTED', iso: '2026-02-18' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2026-04-01' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 203, child: 'Hamza K. Abdulcarim', sex: 'Male', barangay: 'Marawi Central', age_months: 3, reg_date: '2026-03-12', imm1: { hepa: { status: 'INJECTED', iso: '2026-03-12' }, bcg: { status: 'INJECTED', iso: '2026-03-12' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2026-04-23' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 204, child: 'Asiah T. Mindalano', sex: 'Female', barangay: 'Dulay', age_months: 4, reg_date: '2026-04-05', imm1: { hepa: { status: 'INJECTED', iso: '2026-04-05' }, bcg: { status: 'INJECTED', iso: '2026-04-05' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2026-05-17' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 205, child: 'Yusuf B. Pacasum', sex: 'Male', barangay: 'Marinaut', age_months: 5, reg_date: '2026-05-09', imm1: { hepa: { status: 'NOT YET', iso: '' }, bcg: { status: 'INJECTED', iso: '2026-05-09' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2026-06-20' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 206, child: 'Hafsa M. Marohombsar', sex: 'Female', barangay: 'Banggolo', age_months: 2, reg_date: '2026-06-14', imm1: { hepa: { status: 'INJECTED', iso: '2026-06-14' }, bcg: { status: 'NOT YET', iso: '' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2026-07-26' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  // --- 2025 & 2026 Infants aged 6-11 months (MMR1) ---
  { id: 107, child: 'Ibrahim A. Sultan', sex: 'Male', barangay: 'Matampay', age_months: 8, reg_date: '2025-05-12', imm1: { hepa: { status: 'INJECTED', iso: '2025-01-12' }, bcg: { status: 'INJECTED', iso: '2025-01-12' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2025-02-23' }], mcv1: [{ status: 'INJECTED', iso: '2025-09-14' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 108, child: 'Rohana G. Alonto', sex: 'Female', barangay: 'Lilod Madaya', age_months: 9, reg_date: '2025-06-18', imm1: { hepa: { status: 'INJECTED', iso: '2025-02-18' }, bcg: { status: 'INJECTED', iso: '2025-02-18' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2025-03-30' }], mcv1: [{ status: 'INJECTED', iso: '2025-10-20' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 109, child: 'Faisal O. Lanto', sex: 'Male', barangay: 'Poblacion', age_months: 10, reg_date: '2025-07-21', imm1: { hepa: { status: 'INJECTED', iso: '2025-03-21' }, bcg: { status: 'INJECTED', iso: '2025-03-21' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2025-05-02' }], mcv1: [{ status: 'INJECTED', iso: '2025-11-22' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 110, child: 'Amina J. Lucman', sex: 'Female', barangay: 'Gadongan', age_months: 11, reg_date: '2025-08-05', imm1: { hepa: { status: 'INJECTED', iso: '2025-04-05' }, bcg: { status: 'INJECTED', iso: '2025-04-05' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2025-05-17' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 207, child: 'Khalid S. Macabangkit', sex: 'Male', barangay: 'Matampay', age_months: 7, reg_date: '2026-04-11', imm1: { hepa: { status: 'INJECTED', iso: '2026-01-11' }, bcg: { status: 'INJECTED', iso: '2026-01-11' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2026-02-22' }], mcv1: [{ status: 'INJECTED', iso: '2026-08-15' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 208, child: 'Nadia C. Pundato', sex: 'Female', barangay: 'Lilod Madaya', age_months: 9, reg_date: '2026-05-16', imm1: { hepa: { status: 'INJECTED', iso: '2026-02-16' }, bcg: { status: 'INJECTED', iso: '2026-02-16' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2026-03-28' }], mcv1: [{ status: 'INJECTED', iso: '2026-09-18' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 209, child: 'Tariq D. Adiong', sex: 'Male', barangay: 'Poblacion', age_months: 10, reg_date: '2026-06-22', imm1: { hepa: { status: 'INJECTED', iso: '2026-03-22' }, bcg: { status: 'INJECTED', iso: '2026-03-22' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2026-05-03' }], mcv1: [{ status: 'INJECTED', iso: '2026-10-25' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 210, child: 'Yasmin R. Tamano', sex: 'Female', barangay: 'Tuca', age_months: 11, reg_date: '2026-07-10', imm1: { hepa: { status: 'INJECTED', iso: '2026-04-10' }, bcg: { status: 'INJECTED', iso: '2026-04-10' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2026-05-22' }], mcv1: [{ status: 'INJECTED', iso: '2026-11-12' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  // --- 2025 & 2026 Infants/Children aged 12-59 months (MMR2) ---
  { id: 111, child: 'Omar H. Dianalan', sex: 'Male', barangay: 'Poblacion', age_months: 14, reg_date: '2025-03-10', imm1: { hepa: { status: 'INJECTED', iso: '2024-01-10' }, bcg: { status: 'INJECTED', iso: '2024-01-10' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2024-02-21' }], mcv1: [{ status: 'INJECTED', iso: '2024-10-10' }], mcv2: [{ status: 'INJECTED', iso: '2025-03-10' }] } },
  { id: 112, child: 'Saira B. Balindong', sex: 'Female', barangay: 'Dulay', age_months: 18, reg_date: '2025-04-14', imm1: { hepa: { status: 'INJECTED', iso: '2024-02-14' }, bcg: { status: 'INJECTED', iso: '2024-02-14' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2024-03-28' }], mcv1: [{ status: 'INJECTED', iso: '2024-11-14' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 113, child: 'Zaid M. Pangcoga', sex: 'Male', barangay: 'Basak Malutlut', age_months: 24, reg_date: '2025-06-20', imm1: { hepa: { status: 'INJECTED', iso: '2024-04-20' }, bcg: { status: 'INJECTED', iso: '2024-04-20' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2024-06-01' }], mcv1: [{ status: 'INJECTED', iso: '2025-01-20' }], mcv2: [{ status: 'INJECTED', iso: '2025-06-20' }] } },
  { id: 114, child: 'Zainab L. Macadato', sex: 'Female', barangay: 'Gadongan', age_months: 30, reg_date: '2025-09-02', imm1: { hepa: { status: 'INJECTED', iso: '2024-05-02' }, bcg: { status: 'INJECTED', iso: '2024-05-02' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2024-06-14' }], mcv1: [{ status: 'INJECTED', iso: '2025-02-02' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
  { id: 211, child: 'Hassan T. Papandayan', sex: 'Male', barangay: 'Poblacion', age_months: 15, reg_date: '2026-02-15', imm1: { hepa: { status: 'INJECTED', iso: '2025-01-15' }, bcg: { status: 'INJECTED', iso: '2025-01-15' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2025-02-26' }], mcv1: [{ status: 'INJECTED', iso: '2025-10-15' }], mcv2: [{ status: 'INJECTED', iso: '2026-02-15' }] } },
  { id: 212, child: 'Hanifah A. Disocor', sex: 'Female', barangay: 'Tuca', age_months: 20, reg_date: '2026-04-18', imm1: { hepa: { status: 'INJECTED', iso: '2025-02-18' }, bcg: { status: 'INJECTED', iso: '2025-02-18' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2025-04-01' }], mcv1: [{ status: 'INJECTED', iso: '2025-11-18' }], mcv2: [{ status: 'INJECTED', iso: '2026-04-18' }] } },
  { id: 213, child: 'Bilal N. Maruhom', sex: 'Male', barangay: 'Saduc Proper', age_months: 28, reg_date: '2026-07-22', imm1: { hepa: { status: 'INJECTED', iso: '2025-03-22' }, bcg: { status: 'INJECTED', iso: '2025-03-22' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2025-05-03' }], mcv1: [{ status: 'INJECTED', iso: '2025-12-22' }], mcv2: [{ status: 'INJECTED', iso: '2026-07-22' }] } },
  { id: 214, child: 'Jamila F. Racman', sex: 'Female', barangay: 'Calocan East', age_months: 36, reg_date: '2026-09-10', imm1: { hepa: { status: 'INJECTED', iso: '2025-04-10' }, bcg: { status: 'INJECTED', iso: '2025-04-10' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2025-05-22' }], mcv1: [{ status: 'INJECTED', iso: '2026-01-10' }], mcv2: [{ status: 'NOT YET', iso: '' }] } }
];


export const REGIONS_CONFIG = {
  jungle: {
    name: "Selva tropical",
    x: -650,
    y: -180,
    width: 600,
    height: 420
  },

  mountains: {
    name: "Montañas y cascadas",
    x: 450,
    y: -350,
    width: 480,
    height: 350
  },

  residential: {
    name: "Zona residencial",
    x: 250,
    y: 350,
    width: 650,
    height: 320
  },

  community: {
    name: "Centro comunitario",
    x: 0,
    y: 30,
    width: 300,
    height: 250
  },

  beaches: {
    name: "Playas y costa",
    description: "Distribuidas alrededor del perímetro"
  }
} as const;

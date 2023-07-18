export interface IUnianestCategory {
  id: number;
  value: string;
  items?: string[];
  icon?: string;
  subCategories?: IUnianestCategory[];
}

export interface IUnianestItems {
  id: string;
  datatable: string[][];
  footnotes: string[];
  metadata?: {
    unit?: string;
    column?: string;
    method?: string;
    start?: number;
  };
}

export const UNIANEST_CATEGORIES: IUnianestCategory[] = [
  {
    id: 1,
    value: 'Jejum',
    icon: 'jejum.png',
    items: ['Jejum'],
  },
  {
    id: 2,
    icon: 'medicine.png',
    value: 'Pré-medicação',
    items: ['Pré-medicação'],
  },
  {
    id: 3,
    value: 'Sinais Vitais',
    icon: 'heart.png',
  },
  {
    id: 4,
    value: 'Via Aérea',
    icon: 'lungs.png',
    items: ['Tubo Orotraqueal', 'Máscara Laríngea'],
  },
  {
    id: 5,
    value: 'Reposição Volêmica',
    icon: 'repo.png',
  },
  {
    id: 6,
    value: 'Drogas',
    icon: 'drugs.png',
    subCategories: [
      {
        id: 8,
        value: 'Hipnóticos',
        items: ['Hipnóticos'],
      },
      { id: 9, value: 'Opióides', items: [] },
      {
        id: 10,
        value: 'Bloqueadores Neuromusculares',
        items: ['BNM', 'Reversão'],
      },
      {
        id: 11,
        value: 'Anestésicos Inalatórios',
        items: ['Anestésico Inalatório (CAM)'],
      },
      { id: 12, value: 'Anestésicos Locais', items: ['Anestésicos Locais'] },
      { id: 13, value: 'Antibióticos', items: ['Antibióticos'] },
      { id: 14, value: 'Analgésicos', items: ['Analgésicos'] },
      { id: 15, value: 'Antieméticos', items: ['Antieméticos'] },
      { id: 16, value: 'Drogas Vasoativas', items: [] },
      { id: 17, value: 'Outros', items: ['Outros'] },
    ],
  },
  {
    id: 7,
    icon: 'lung-heart.png',
    value: 'Reanimação Cardiopulmonar (RCP)',
  },
];

export const UNIANEST_ITEMS: IUnianestItems[] = [
  {
    id: 'Jejum',
    datatable: [
      ['Razão', 'Tempo'],
      ['Líquidos claros <sup>1</sup>', '2H'],
      ['Leite materno', '4H'],
      ['Fórmula infantil <sup>2</sup>', '6H'],
      ['Refeição leve <sup>3</sup>', '6H'],
      ['Refeição completa', '8H'],
    ],
    footnotes: [
      '<sup>1</sup> água, chá, gelatina, café, suco sem resíduo',
      '<sup>2</sup> sem espessantes',
      '<sup>3</sup> líquidos claros + torradas / biscoito água e sal',
    ],
  },
  {
    id: 'Tubo Orotraqueal',
    datatable: [
      ['Idade', 'Tamanho TOT', 'Inserção (cm)*', 'Lâmina'],
      ['RN', '3,0/3,5', '9-10', '0'],
      ['1-12 meses', '3,5/4,0', '10,5-12', '1'],
      ['1 ano', '4,0', '12,5-13,5', '1/2'],
      ['2 anos', '4,5', '13,5', '2'],
      ['4 anos', '5,0', '14', '2'],
      ['6 anos', '5,5', '15', '2/3'],
      ['10 anos', '6,5', '17', '3/4'],
      ['12 anos', '6,5/7,0', '18', '4'],
    ],
    footnotes: ['* Posição do TOT no lábio superior'],
  },
  {
    id: 'Máscara Laríngea',
    datatable: [
      ['Peso (kg)', 'Tamanho', 'Volume Cuff'],
      ['<5', '1', '4ml'],
      ['>=5 e <10', '1,5', '7ml'],
      ['>=10 e <20', '2', '10 ml'],
      ['>=20 e <30', '2,5', '14 ml'],
      ['>=30 e <50', '3', '20 ml'],
      ['>=50 e <70', '4', '30 ml'],
      ['>=70', '5', '40 ml'],
    ],
    footnotes: [
      '- As medidas aqui indicadas são aproximadas, considerando crianças eutróficas. ',
      '- A recomendação é que se tenha o TOT do tamanho indicado para o paciente, com e sem cuff, além de um tamanho acima e um abaixo.',
    ],
  },
  {
    id: 'Antibióticos',
    datatable: [
      ['Antibiótico', 'Dose inicial', 'Dose adicional'],
      ['Cefazolina', '50mg/kg', '25mg/kg<br/>a cada 4h'],
      ['Amoxicilina <br/>+ Clavulanato', '25mg/kg', '25mg/kg<br/>a cada 3h'],
      ['Gentamicina', '2,5mg/kg', '-'],
      ['Clindamicina', '20mg/kg', '-'],
      ['Metronidazol', '10mg/kg', '-'],
      ['Vancomicina', '15mg/kg', '-'],
    ],
    footnotes: [
      '<span class="danger">AVISO</span>',
      '<b>Cefazolina:</b> Não exceder a dose de 2g (2000mg) na dose inicial e não exceder 1g (1000mg) na dose adicional.',
      '<b>Amoxicilina + Clavulanato:</b> Não exceder a dose de 1g (1000mg) na dose inicial ou na dose adicional.',
      '<b>Clindamicina</b> Não exceder a dose de 900mg.',
      '<b>Metronidazol</b> Não exceder a dose de 500mg.',
    ],
    metadata: {
      unit: 'kg',
      method: 'custom',
      column: 'Dose',
    },
  },
  {
    id: 'Antieméticos',
    datatable: [
      ['Antiemético', 'Dose'],
      ['Dexametasona', '0,15mg/kg'],
      ['Ondasetrona', '0,15mg/kg'],
      ['Droperidol', '0,05mg/kg'],
    ],
    footnotes: [
      '- A dose máxima de Droperidol é 1,25mg. Não sei como colocar isso na fórmula.',
      '- mg/kg quantidade de mg por quilo corporal da criança',
    ],
    metadata: {
      unit: 'kg',
      method: 'replace',
      column: 'Dose',
    },
  },
  {
    id: 'BNM',
    datatable: [
      ['BNM', 'Dose'],
      ['Atracúrio', '0,5mg/kg'],
      ['Cisatracúrio', '0,1mg/kg'],
      ['Rocurônio', '0,6mg/kg a 1,2mg/kg'],
      ['Vecurônio', '0,1mg/kg'],
      ['Succinil-Colina', '1mg/kg a 2mg/kg'],
    ],
    footnotes: [],
    metadata: {
      unit: 'kg',
      method: 'replace',
      column: 'Dose',
    },
  },
  {
    id: 'Reversão',
    datatable: [
      ['Reversão', 'Dose'],
      ['Atropina <br/>+ Neostigmina', '0,02mg/kg + 0.04mg/kg'],
      ['Sugamadex', '2mg/kg a 16mg/kg'],
    ],
    footnotes: [],
    metadata: {
      unit: 'kg',
      method: 'replace',
      column: 'Dose',
    },
  },
  {
    id: 'Hipnóticos',
    datatable: [
      ['Hipnótico', 'Dose'],
      ['Propofol', '2mg/kg a 3mg/kg'],
      ['Ketamina', '1mg/kg a 2mg/kg'],
      ['Etomidato', '0,2mg/kg a 0,3mg/kg'],
      ['Midazilolam', '0,1mg/kg a 0,4mg/kg'],
    ],
    footnotes: [],
    metadata: {
      unit: 'kg',
      method: 'replace',
      column: 'Dose',
    },
  },
  {
    id: 'Anestésico Inalatório (CAM)',
    datatable: [
      ['Idade', 'Sevoflurano', 'Isoflurano', 'Desflurano'],
      ['< 1 mês', '3,3', '1,6', '9,2'],
      ['1 a 6 meses', '3,2', '1,9', '9,4'],
      ['6 a 12 meses', '2,5', '1,8', '9,9'],
      ['1 a 3 anos', '2,5', '1,6', '8,7'],
      ['3 a 5 anos', '2,5', '1,6', '8,6'],
      ['5 a 12 anos', '2,5', '1,6', '8'],
    ],
    footnotes: [],
  },
  {
    id: 'Anestésicos Locais',
    datatable: [
      [
        '<small>Anestésico Local</small>',
        '<small>Concentração</small>',
        '<small>Dose Máxima<br> S/ Vasocons...</small>',
        '<small>Dose Máxima<br/>C/ Vasocons...</small>',
      ],
      [
        'Lidocaína',
        '0,25%<br/>a 2%',
        '<span class="primary">5mg/kg</span>',
        '<span class="warning">10mg/kg</span>',
      ],
      [
        'Bupivacaína',
        '0,125%<br/>a 0,5%',
        '<span class="primary">2mg/kg</span>',
        '<span class="warning">3mg/kg</span>',
      ],
      [
        'Levobupivacaína',
        '0,125%<br/>a 0,5%',
        '<span class="primary">3mg/kg</span>',
        '<span class="warning">4mg/kg</span>',
      ],
      [
        'Ropivacaína',
        '0,1%<br/>a 1%',
        '<span class="primary">3mg/kg</span>',
        '<span class="warning">-</span>',
      ],
    ],
    footnotes: [
      '<div class="primary-square">Sem Vasoconstrictor</div>',
      '<div class="warning-square">Com Vasoconstrictor</div>',
    ],
    metadata: {
      unit: 'kg',
      method: 'custom',
      column: 'Dose',
    },
  },
  {
    id: 'Outros',
    datatable: [
      ['Droga', 'Dose'],
      ['Flumazenil <sup>1</sup>', '0,01mg/kg'],
      ['Naloxona <sup>2</sup>', '0,005mg/kg'],
      ['Furosemida', '0,25mg/kg a 1mg/kg'],
      ['Manitol', '200mg/kg a 1000mg/kg'],
      ['Ranitidina', '1,5mg/kg'],
      ['Difenidramina', '1,25mg/kg'],
      ['Hidrocortisona', '0,66mg/kg a 4mg/kg'],
      ['Sulfato Magnésio <sup>3</sup>', '25mg/kg'],
    ],
    footnotes: [
      '<sup>1</sup> Pode ser repetido de 1/1min até a dose máxima de 0,05 mg/kg ou 1mg',
      '<sup>2</sup>  Pode ser repetido a cada 2-3min até obter a reversão desejada',
      '<sup>3</sup> Máximo 2g',
    ],
    metadata: {
      unit: 'kg',
      method: 'replace',
      column: 'Dose',
    },
  },
  {
    id: 'Pré-medicação',
    datatable: [
      ['Droga', 'VO', 'IN', 'IM'],
      ['Midazolam <sup>1</sup>', '0,5mg/kg', '0,3mg/kg', '-'],
      ['Clonidina <sup>2</sup>', '4mcg/kg', '2mcg/kg', '-'],
      [
        '<small>Dexmedetomidina</small> <sup>2</sup>',
        '2mcg/kg',
        '2mcg/kg',
        '-',
      ],
      ['Ketamina', '5mg/kg a 8mg/kg', '2mg/kg a 4mg/kg', '5mg/kg'],
    ],
    footnotes: [
      '<sup>1</sup> Dose máxima de 20mg',
      '<sup>2</sup>  Dose máxima de 200mcg',
      '<b>VO:</b> Via oral',
      '<b>IN:</b> Intranasal',
      '<b>IM:</b> Intramuscular',
    ],
    metadata: {
      unit: 'kg',
      method: 'replace',
      column: 'Dose',
    },
  },
  {
    id: 'Analgésicos',
    datatable: [
      ['Droga', 'Dose'],
      ['Paracetamol (P<10kg)', '7,5mg/kg'],
      ['Paracetamol (P>=,10kg)', '15mg/kg'],
      ['Dipirona', '30mg/kg a 50mg/kg'],
      ['Cetorolaco', '0,5mg/kg'],
      ['Tramadol', '1mg/kg a 2mg/kg'],
      ['Morfina', '0,1mg/kg'],
    ],
    footnotes: [],
    metadata: {
      unit: 'kg',
      method: 'custom',
      column: 'Dose',
      start: 2,
    },
  },
];

/*
 * DOSAGE FUNCTIONS INIT
 */
export const getDosage = (
  age: number,
  weight: number,
  item: IUnianestItems,
  values: string[]
) => {
  const metadata = item?.metadata;

  if (metadata?.method === 'custom')
    return dosageSwitch(age, weight, item, values);
  return baseWeightMultiply(weight, values);
};

const baseWeightMultiply = (weight: number, values: string[]) => {
  const v = values[1];
  const delimiter = getDelimiter(v);
  const items = v.split(` ${delimiter} `);

  return items
    .map((v) => {
      const n = v.match(/\d+/g);
      const parsed = Number(n?.join('.')) * weight;
      return Number.isInteger(parsed)
        ? parsed + ' mg'
        : parsed.toFixed(2).replace('.', ',') + ' mg';
    })
    .join(` ${delimiter} `);
};

const getDelimiter = (str: string) => {
  if (str.includes('+')) return '+';
  return 'a';
};

const dosageSwitch = (
  age: number,
  weight: number,
  item: IUnianestItems,
  values: string[]
): string => {
  const key = item.id;
  if (key === 'Antibióticos') {
    return antibioticos(weight, values);
  }
  if (key === 'Analgésicos') {
    return analgesicos(weight, values);
  }
  return anestesicosLocais(weight, values);
};

const weightReplace = (str: string) =>
  str
    .match(/([0-9]|[\,])+?/g)
    ?.join('')
    .replace(',', '.');

const weightCalc = (weight: number, str: string): number => {
  const replaced = weightReplace(str);
  if (!replaced) return 0;

  return Number(replaced) * weight;
};

const formatDose = (dose: number, measure: string) => {
  if (dose === 0) return '-';
  return Number.isInteger(dose)
    ? dose + ' ' + measure
    : dose.toFixed(2).replace('.', ',') + ' ' + measure;
};

const anestesicosLocais = (weight: number, params: string[]): string => {
  const doses = params.slice(1);
  const concentration = 'Concentração: ' + doses[0].replace('<br/>', ' ');
  const doseWithout =
    'Sem Vasoconstrictor: ' + formatDose(weightCalc(weight, doses[1]), 'mg');
  const doseWith =
    'Com Vasoconstrictor: ' + formatDose(weightCalc(weight, doses[2]), 'mg');
  return concentration + '<br/>' + doseWithout + '<br/>' + doseWith;
};

const antibioticos = (weight: number, params: string[]): string => {
  const maxDoses = [
    { key: 'Cefazolina', start: 2000, end: 1000 },
    { key: 'Amoxicilina', start: 1000, end: 1000 },
    { key: 'Clindamicina', start: 900, end: 0 },
    { key: 'Metronidazol', start: 500, end: 0 },
  ];

  const max = maxDoses.find((e) => params[0].includes(e.key));
  const doses = params.slice(1);
  const startDose = weightCalc(weight, doses[0]);
  const startDoseStr =
    'Dose inicial: ' +
    formatDose(!max || max.start > startDose ? startDose : max.start, 'mg');
  if (doses[1].length < 3) {
    return startDoseStr;
  }

  const [dose, each] = doses[1].split('<br/>');
  const added = weightCalc(weight, dose);
  const addedDose =
    'Dose adicional: ' +
    formatDose(
      !max || (max.end !== 0 && max.end > added) ? added : max.end,
      'mg'
    ) +
    ' <br/>' +
    each;
  return startDoseStr + '<br/>' + addedDose;
};

const analgesicos = (weight: number, params: string[]): string => {
  if (params[0].includes('Paracetamol')) {
    return formatDose(weight >= 10 ? 15 * weight : 7.5 * weight, 'mg');
  }
  return baseWeightMultiply(weight, params);
};

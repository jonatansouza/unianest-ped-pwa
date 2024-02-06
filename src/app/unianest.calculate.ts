import { IUnianestItems } from './unianest.constants';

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

/*
 * DOSAGE inverse FUNCTIONS INIT
 */
export const getInverse = (
  params: any[],
  item: IUnianestItems | undefined,
  weight: number,
  age: number
) => {
  if (item?.id === 'Cristalóides') {
    return cristaloides(weight);
  }
  if (item?.id === 'Sinais Vitais') {
    return sinaisVitais(age, params);
  }
  return params[1] || '-';
};

export const inverseMatrixAndFilter = (
  value: number,
  unit: 'age' | 'weight',
  datatable: string[][]
): string[][] => {
  const drugs = datatable[0].slice(1);
  const filter =
    unit === 'age'
      ? filterInverseMatrixAge(value)
      : filterInverseMatrixWeight(value);

  let lines = datatable.find(filter);

  if (!lines) lines = datatable[datatable.length - 1];

  return drugs.map((e, idx) => [e, lines![idx + 1]]);
};

const filterInverseMatrixAge = (value: number) => (e: string[]) => {
  const values = e[0].match(/\d+/g)?.map((n) => {
    if (e[0].includes('an')) return Number(n) * 12;
    return Number(n);
  })!;
  if (!values || !values.length) return false;
  if (values?.length === 1 && value <= Number(values[0])) {
    return true;
  }
  if (value > values[0] && value <= values[1]) {
    return true;
  }
  return false;
};

const filterInverseMatrixWeight = (value: number) => (e: string[]) => {
  const values = e[0].match(/\d+/g)?.map((e) => Number(e))!;
  if (!values || !values.length) return false;
  if (values?.length === 1 && value <= Number(values[0])) {
    return true;
  }
  if (value >= values[0] && value < values[1]) {
    return true;
  }
  return false;
};

const baseAge = (values: string[]) => {
  return values[1];
};

const extractDoseLabel = (value: string) => {
  if(value.includes('mcg'))
    return 'mcg'
  return 'mg'
}

const baseWeightMultiply = (weight: number, values: string[], unit?: string) => {
  const v = values[1];
  const delimiter = getDelimiter(v);
  const items = v.split(` ${delimiter} `);

  return items
    .map((v) => {
      unit ??= extractDoseLabel(v)
      const n = v.match(/\d+/g);
      const parsed = Number(n?.join('.')) * weight;
      return Number.isInteger(parsed)
        ? parsed + ' ' + unit
        : parsed.toFixed(2).replace('.', ',') + ' ' + unit;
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
  if (item.metadata?.unit === 'age') return baseAge(values);
  if (key === 'Antibióticos') {
    return antibioticos(weight, values);
  }
  if (key === 'Analgésicos') {
    return analgesicos(weight, values);
  }
  if (key === 'Anestésicos Locais') {
    return anestesicosLocais(weight, values);
  }
  if (key === 'Pré-medicação') {
    return preMedication(weight, values);
  }
  if (key === 'Desfibrilação' || key === 'Cardioversão') {
    return choques(weight, values);
  }
  if (key === 'Hemoderivados') {
    return hemoderivados(weight, values);
  }
  if (key === 'Drogas Vasoativas') {
    return drogasVasoativas(weight, values);
  }

  return '';
};

const weightReplace = (str: string) => {
  if (!str || str === '-') return 0;
  return str
    .match(/([0-9]|[\,])+?/g)
    ?.join('')
    .replace(',', '.');
};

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

const preMedication = (weight: number, params: string[]) => {
  const doses = params.slice(1);
  const d0unit = doses[0].includes('mcg') ? 'mcg' : 'mg';
  const d1unit = doses[1].includes('mcg') ? 'mcg' : 'mg';
  const d2unit = doses[2].includes('mcg') ? 'mcg' : 'mg';
  const doseOral = baseWeightMultiply(weight, ['', doses[0]]).replace(
    'mg',
    d0unit
  );
  const doseIntraNose = baseWeightMultiply(weight, ['', doses[1]]).replace(
    'mg',
    d1unit
  );
  const doseIntraMuscle = formatDose(weightCalc(weight, doses[2]), d2unit);
  return (
    'Oral: ' +
    doseOral +
    '<br/>' +
    'Intranasal: ' +
    doseIntraNose +
    '<br/>' +
    'Intramuscular: ' +
    doseIntraMuscle
  );
};

const choques = (weight: number, params: string[]) => {
  if (params[1].includes('>'))
    return '> ' + baseWeightMultiply(weight, params, 'J');
  return baseWeightMultiply(weight, params, 'J');
};

const hemoderivados = (weight: number, params: string[]) => {
  const [_, d, e] = params;
  const values = (d.match(/[-+]?\d*[,\.]?\d+|\d+/g) || [])
                  .map(e => e.replace(',', '.'))
                  .map(e => Number(e) * weight)
                  .map(num => 
                    Number.isInteger(num) ? num :
                    (Math.round(num * 100) / 100).toFixed(2)                    
                  ).map(num => `${num}`.replace('.', ','));
  const unit = d.includes('ml') ? 'ml' : 'U'
  const dose = `<p><b>Dose</b>: ${values[0]} a ${values[1]}${unit}</p>`; 
  const efeito = `<p><b>Efeito</b>: ${e}</p>`;
  return dose + efeito; 
};

const cristaloides = (weight: number) => {
  const dosage = 'ml';
  let value = 0;
  
  if(weight <= 10) {
    value = 4 * Number(weight)
  }

  if( weight > 10 && weight <= 20) {
    value = 40 + (2 * (Number(weight) - 10))
  } 

  if( weight > 20) {
    value = 60 + (1 * (Number(weight) - 20))
  }
  
  return value+ ' ' + dosage
};

const drogasVasoativas = (weight: number, params: string[]) =>{
  return baseWeightMultiply(weight, params, 'mcg') + ' por minuto';
}

const sinaisVitais = (age: number, params: string[]) => {
  const except = 70 + ((age/12) * 2)
  return params[1].replace('<70 + (idade x 2)', '<' + except);
}
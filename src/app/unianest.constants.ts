export const UNIANEST_CATEGORIES = [
  {
    id: 1,
    value: 'Jejum',
    items: [
      'Jejum'
    ]
  },
  {
    id: 2,
    value: 'Pré-medicação',
  },
  {
    id: 3,
    value: 'Sinais Vitais',
  },
  {
    id: 4,
    value: 'Via Aérea',
    items: [
      'Tubo Orotraqueal',
      'Máscara Laríngea'
    ]
  },
  {
    id: 5,
    value: 'Reposição Volêmica',
  },
  {
    id: 6,
    value: 'Drogas',
  },
  {
    id: 7,
    value: 'Reanimação Cardiopulmonar (RCP)',
  }
]

export const UNIANEST_ITEMS = [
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
    ]
  },
  {
    id: 'Tubo Orotraqueal',
    datatable: [
      ['Idade', 'Tamanho TOT', 'Inserção (cm)*', 'Lâmina'],
      ['RN',	'3,0/3,5',	'9-10',	'0'],
      ['1-12 meses', '3,5/4,0',	'10,5-12',	'1'],
      ['1 ano', '4,0', '12,5-13,5', '1/2'],
      ['2 anos',	'4,5', '13,5', '2'],
      ['4 anos', '5,0', '14', '2'],
      ['6 anos' , '5,5', '15', '2/3'],
      ['10 anos',	'6,5', '17', '3/4'],
      ['12 anos', '6,5/7,0', '18', '4']
    ],
    footnotes: [
      '* Posição do TOT no lábio superior',
    ]
  },
  {
    id: 'Máscara Laríngea',
    datatable: [
      ['Peso (kg)', 'Tamanho', 'Volume Cuff'],
      ['<5', '1', '4ml'],
      ['>=5 e <10', '1,5', '7ml'],
      ['>=10 e <20', '2',	'10 ml'],
      ['>=20 e <30', '2,5',	'14 ml'],
      ['>=30 e <50', '3',	'20 ml'],
      ['>=50 e <70', '4',	'30 ml'],
      ['>=70', '5',	'40 ml'],
    ],
    footnotes: [
      '- As medidas aqui indicadas são aproximadas, considerando crianças eutróficas. ',
      '- A recomendação é que se tenha o TOT do tamanho indicado para o paciente, com e sem cuff, além de um tamanho acima e um abaixo.'
    ]
  }

]

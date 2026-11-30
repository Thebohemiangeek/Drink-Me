export const TEA_TYPES = {
  puer: 'Pu-erh',
  green: 'Green',
  black: 'Black',
} as const;

export type TeaType = keyof typeof TEA_TYPES;

export const TEA_TYPE_IDS = Object.keys(TEA_TYPES) as [TeaType, ...TeaType[]];

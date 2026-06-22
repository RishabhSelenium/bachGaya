export const shadow = {
  card: {
    shadowColor: '#000',
    shadowOpacity: 0.28,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  sticker: {
    shadowColor: '#000',
    shadowOpacity: 0.42,
    shadowRadius: 0,
    shadowOffset: { width: 0, height: 6 },
    elevation: 10,
  },
  button: {
    shadowColor: '#000',
    shadowOpacity: 0.32,
    shadowRadius: 0,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },
} as const;

export const comicShadow = {
  shadowColor: '#1E1B2E',
  shadowOffset: { width: 4, height: 5 },
  shadowOpacity: 1,
  shadowRadius: 0,
  elevation: 5,
} as const;

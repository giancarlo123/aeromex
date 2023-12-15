export interface UseboardingpassInt {
  id: string;
  text: string;
}

export interface BoardingPassInt {
  pectabBoardingPassList: Array<PectabBoardinPassInt>,
  _collection: Array<BoardinPassInt>
}

export interface BoardingPassResponseInt {
  pectab: string;
  value: Array<string>;
}

interface PectabBoardinPassInt {
  value: string,
  version: string
}
interface BoardinPassInt {
  pectabFormat: string
}

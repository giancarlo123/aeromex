export interface UseboardingpassInt {
  id: string;
  text: string;
}

export interface BoardingPassInt {
  pectabBoardingPassList: Array<PectabBoardinPassInt>,
  _collection: Array<BoardinPassInt>
  dailyForecasts: DailyForecastsInt;
}

export interface BoardingPassResponseInt {
  pectab: string;
  value: Array<string>;
  weatherInfo?: WeatherDataInt
}

interface PectabBoardinPassInt {
  value: string,
  version: string
}
interface BoardinPassInt {
  pectabFormat: string
}
export interface DailyForecastsInt {
  Date: string;
  Day: TimeResultInt;
  Night:  TimeResultInt;
  Temperature: {
    Maximum: TemperatureResultInt;
      Minimum: TemperatureResultInt;
  }
}

export interface InfoWeatherInt {

  weather: string,
  text: string

}

export interface WeatherDataInt {
  unit: string,
  minTemp: number,
  maxTemp: number,
  dayIcon: number,
  nightIcon: number
}
interface TimeResultInt {
  Icon: number;
  IconPhrase: string;
}
interface TemperatureResultInt {
  Value: number;
  Unit: string;
  UnitType: number;
}


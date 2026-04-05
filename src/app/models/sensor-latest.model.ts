export interface SensorLatest {
  sensorId: string;
  sensorName: string;
  dateTime: string;
  dateTimeMs: string;
  power: number;
  sensor: string;
  hallic: number;
  hallicName: string;
  isOpen: boolean;
}

export interface Sensor {
  id: string;
  name: string;
}

export interface Hallic {
  id: number;
  name: string;
}

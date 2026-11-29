// GTA:SA weather IDs, as listed in docs/scripting/resources/weatherid.md.
export type WeatherKind = "sun" | "cloud" | "rain" | "fog" | "sand" | "night";

const WEATHERS: [name: string, kind: WeatherKind][] = [
  ["Extra sunny, Los Santos", "sun"],
  ["Sunny, Los Santos", "sun"],
  ["Extra sunny smog, Los Santos", "sun"],
  ["Sunny smog, Los Santos", "sun"],
  ["Cloudy, Los Santos", "cloud"],
  ["Sunny, San Fierro", "sun"],
  ["Extra sunny, San Fierro", "sun"],
  ["Cloudy, San Fierro", "cloud"],
  ["Rainy, San Fierro", "rain"],
  ["Foggy, San Fierro", "fog"],
  ["Sunny, Las Venturas", "sun"],
  ["Extra sunny, Las Venturas", "sun"],
  ["Cloudy, Las Venturas", "cloud"],
  ["Extra sunny, countryside", "sun"],
  ["Sunny, countryside", "sun"],
  ["Cloudy, countryside", "cloud"],
  ["Rainy, countryside", "rain"],
  ["Extra sunny, desert", "sun"],
  ["Sunny, desert", "sun"],
  ["Sandstorm, desert", "sand"],
  ["Underwater", "fog"],
  ["Extra colours 1", "night"],
  ["Extra colours 2", "night"],
];

export const weatherInfo = (value: string): { id: number; name: string; kind: WeatherKind } | undefined => {
  if (!/^\d+$/.test(value.trim())) return undefined;
  const id = Number(value);
  const weather = WEATHERS[id];
  return weather ? { id, name: weather[0], kind: weather[1] } : undefined;
};

export interface CoreServerData {
  ip: string;
  hn: string;
  pc: number;
  pm: number;
  gm: string;
  la: string;
  pa: boolean;
  vn: string;
  omp: boolean;
  pr: boolean;
}

export interface ServerAllData {
  ip: string;
  dm?: string;
  core: CoreServerData;
  ru: { [x: string]: string };
  description?: string;
  banner?: string;
  // What an open.mp server publishes about itself, as the launcher shows it.
  extra?: {
    discord?: string;
    bannerLight?: string;
    bannerDark?: string;
    logo?: string;
  };
  active: boolean;
  pending: boolean;
  lastUpdated: string;
  lastActive?: string;
}

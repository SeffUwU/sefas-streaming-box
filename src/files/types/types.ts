export type BaseFile = {
  base: string;
  path: string;
};

export type ExtendedFile = {
  base: string;
  path: string;
  children?: BaseFile;
};

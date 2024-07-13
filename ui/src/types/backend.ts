export type BaseFile = {
    base: string;
    path: string;
    children?: ExtendedFile[];
  };
  
  export type ExtendedFile = {
    base: string;
    path: string;
    children?: BaseFile[];
  };
  
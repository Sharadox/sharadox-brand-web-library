/** One filled outline of a drawing, moved by `x` and `y`. */
export interface DrawingPath {
  /** The outline's path data. */
  d: string;
  /** How far right it is moved. */
  x: number;
  /** How far down it is moved. */
  y: number;
  /** Whether it is filled by the even-odd rule (its inner shapes cut holes), else by the nonzero one. */
  evenOdd: boolean;
}

/** A one-color drawing on a `width` by `height` grid (its view box starts at 0 0): its outlines, in order. */
export interface Drawing {
  width: number;
  height: number;
  paths: DrawingPath[];
}

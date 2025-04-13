export class Kaleidoscope {
  private symmetry: number;
  private angle: number;

  constructor(symmetry = 8) {
    this.symmetry = symmetry;
    this.angle = 360 / symmetry;
  }

  public getSymmetry(): number {
    return this.symmetry;
  }

  public setSymmetry(value: number): void {
    this.symmetry = value;
    this.angle = 360 / value;
  }

  public getAngle(): number {
    return this.angle;
  }
}
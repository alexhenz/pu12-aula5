export interface CategoryProps {
  id: number | string;
  title: string;
}

export class Category implements CategoryProps {
  constructor(
    public id: number | string,
    public title: string
  ) {}

  get name(): string {
    return this.title;
  }
}
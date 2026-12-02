export interface Entity {
  id: string;
}

export class Repository<T extends Entity> {
  private items: T[] = [];
  //add
  add(item: T): void {
    this.items.push(item);
  }
  //find
  findById(id: string): T | undefined {
    return this.items.find((item) => item.id === id);
  }
  //list
  list(): T[] {
    return [...this.items];
  }
  //update
  update(id: string, updatedItem: T): boolean {
    return this.items.some((item, index) => {
      if (item.id === id) {
        this.items[index] = updatedItem;
        return true;
      }
      return false;
    });
  }
  //remove
  remove(id: string): boolean {
    const index = this.items.findIndex((item) => item.id === id);
    if (index !== -1) {
      this.items.splice(index, 1);
      return true;
    }
    return false;
  }
}

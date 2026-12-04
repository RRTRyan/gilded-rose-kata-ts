import { ItemUpdaterFactory } from './updaters/ItemUpdaterFactory';

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  items: Array<Item>;
  private updaterFactory: ItemUpdaterFactory;

  constructor(items = [] as Array<Item>, updaterFactory: ItemUpdaterFactory | null = null) {
    this.items = items;
    this.updaterFactory = updaterFactory ?? new ItemUpdaterFactory();
  }

  updateQuality() {
    for (const item of this.items) {
      this.updaterFactory.create(item).update(item);
    }

    return this.items;
  }
}

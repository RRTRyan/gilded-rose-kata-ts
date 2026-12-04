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
  private static readonly MAX_ITEM_QUALITY = 50;
  private static readonly MIN_ITEM_QUALITY = 0;
  private static readonly AGED_BRIE = 'Aged Brie';
  private static readonly SULFURAS = 'Sulfuras, Hand of Ragnaros';
  private static readonly BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';
  private static readonly DOUBLE_PASS_THRESHOLD = 11;
  private static readonly TRIPLE_PASS_THRESHOLD = 6;

  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      this.updateItem(item);
    }

    return this.items;
  }

  private updateItem(item: Item): void {
    if (this.isSulfuras(item)) {
      return;
    }

    this.updateQualityBeforeSellIn(item);
    this.decreaseSellIn(item);

    if (this.hasExpired(item)) {
      this.updateExpiredQuality(item);
    }
  }

  private updateQualityBeforeSellIn(item: Item): void {
    if (this.isAgedBrie(item)) {
      this.increaseQuality(item);

      return;
    }

    if (this.isBackstagePass(item)) {
      this.increaseBackstagePassQuality(item);

      return;
    }

    this.decreaseQuality(item);
  }

  private increaseBackstagePassQuality(item: Item): void {
    this.increaseQuality(item);

    if (item.sellIn < GildedRose.DOUBLE_PASS_THRESHOLD) {
      this.increaseQuality(item);
    }

    if (item.sellIn < GildedRose.TRIPLE_PASS_THRESHOLD) {
      this.increaseQuality(item);
    }
  }

  private updateExpiredQuality(item: Item): void {
    switch (true) {
      case this.isAgedBrie(item):
        this.increaseQuality(item);
        break;

      case this.isBackstagePass(item):
        item.quality = GildedRose.MIN_ITEM_QUALITY;
        break;

      default:
        this.decreaseQuality(item);
    }
  }

  private increaseQuality(item: Item, amount = 1): void {
    item.quality = Math.min(GildedRose.MAX_ITEM_QUALITY, item.quality + amount);
  }

  private decreaseQuality(item: Item, amount = 1): void {
    item.quality = Math.max(GildedRose.MIN_ITEM_QUALITY, item.quality - amount);
  }

  private decreaseSellIn(item: Item): void {
    item.sellIn--;
  }

  private hasExpired(item: Item): boolean {
    return item.sellIn < 0;
  }

  private isAgedBrie(item: Item): boolean {
    return item.name === GildedRose.AGED_BRIE;
  }

  private isBackstagePass(item: Item): boolean {
    return item.name === GildedRose.BACKSTAGE_PASS;
  }

  private isSulfuras(item: Item): boolean {
    return item.name === GildedRose.SULFURAS;
  }
}

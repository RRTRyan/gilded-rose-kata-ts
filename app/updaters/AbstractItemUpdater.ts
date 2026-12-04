import type { Item } from '../gilded-rose';
import { ItemUpdater } from './ItemUpdater';

export abstract class AbstractItemUpdater implements ItemUpdater {
  protected static readonly MAX_QUALITY = 50;
  protected static readonly MIN_QUALITY = 0;

  abstract update(item: Item): void;

  protected increaseQuality(item: Item, amount = 1): void {
    item.quality = Math.min(AbstractItemUpdater.MAX_QUALITY, item.quality + amount);
  }

  protected decreaseQuality(item: Item, amount = 1): void {
    item.quality = Math.max(AbstractItemUpdater.MIN_QUALITY, item.quality - amount);
  }

  protected decreaseSellIn(item: Item): void {
    item.sellIn--;
  }

  protected hasExpired(item: Item): boolean {
    return item.sellIn < 0;
  }
}

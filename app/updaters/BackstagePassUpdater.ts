import type { Item } from '../gilded-rose';
import { AbstractItemUpdater } from './AbstractItemUpdater';

export class BackstagePassUpdater extends AbstractItemUpdater {
  private static readonly DOUBLE_PASS_THRESHOLD = 11;
  private static readonly TRIPLE_PASS_THRESHOLD = 6;

  update(item: Item): void {
    this.increaseQuality(item);

    if (item.sellIn < BackstagePassUpdater.DOUBLE_PASS_THRESHOLD) {
      this.increaseQuality(item);
    }

    if (item.sellIn < BackstagePassUpdater.TRIPLE_PASS_THRESHOLD) {
      this.increaseQuality(item);
    }

    this.decreaseSellIn(item);

    if (this.hasExpired(item)) {
      item.quality = AbstractItemUpdater.MIN_QUALITY;
    }
  }
}

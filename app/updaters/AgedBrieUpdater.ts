import type { Item } from '../gilded-rose';
import { AbstractItemUpdater } from './AbstractItemUpdater';

export class AgedBrieUpdater extends AbstractItemUpdater {
  update(item: Item): void {
    this.increaseQuality(item);
    this.decreaseSellIn(item);

    if (this.hasExpired(item)) {
      this.increaseQuality(item);
    }
  }
}

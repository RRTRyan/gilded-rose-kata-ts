import type { Item } from '../gilded-rose';
import { AbstractItemUpdater } from './AbstractItemUpdater';

export class ConjuredUpdater extends AbstractItemUpdater {
  update(item: Item): void {
    this.decreaseQuality(item, 2);
    this.decreaseSellIn(item);

    if (this.hasExpired(item)) {
      this.decreaseQuality(item, 2);
    }
  }
}

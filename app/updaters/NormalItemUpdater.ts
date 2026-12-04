import type { Item } from '../gilded-rose';
import { AbstractItemUpdater } from './AbstractItemUpdater';

export class NormalItemUpdater extends AbstractItemUpdater {
  update(item: Item): void {
    this.decreaseQuality(item);
    this.decreaseSellIn(item);

    if (this.hasExpired(item)) {
      this.decreaseQuality(item);
    }
  }
}

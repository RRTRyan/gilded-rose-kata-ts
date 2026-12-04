import type { Item } from '../gilded-rose';
import { AgedBrieUpdater } from './AgedBrieUpdater';
import { BackstagePassUpdater } from './BackstagePassUpdater';
import { ItemUpdater } from './ItemUpdater';
import { NormalItemUpdater } from './NormalItemUpdater';
import { SulfurasUpdater } from './SulfurasUpdater';

export class ItemUpdaterFactory {
  private static readonly AGED_BRIE = 'Aged Brie';
  private static readonly SULFURAS = 'Sulfuras, Hand of Ragnaros';
  private static readonly BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';

  create(item: Item): ItemUpdater {
    switch (item.name) {
      case ItemUpdaterFactory.AGED_BRIE:
        return new AgedBrieUpdater();

      case ItemUpdaterFactory.SULFURAS:
        return new SulfurasUpdater();

      case ItemUpdaterFactory.BACKSTAGE_PASS:
        return new BackstagePassUpdater();

      default:
        return new NormalItemUpdater();
    }
  }
}

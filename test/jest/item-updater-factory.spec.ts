import { Item } from '@/gilded-rose';
import { AgedBrieUpdater } from '@/updaters/AgedBrieUpdater';
import { BackstagePassUpdater } from '@/updaters/BackstagePassUpdater';
import { ConjuredUpdater } from '@/updaters/ConjuredUpdater';
import { ItemUpdater } from '@/updaters/ItemUpdater';
import { ItemUpdaterFactory } from '@/updaters/ItemUpdaterFactory';
import { NormalItemUpdater } from '@/updaters/NormalItemUpdater';
import { SulfurasUpdater } from '@/updaters/SulfurasUpdater';

describe('ItemUpdaterFactory', () => {
  const factory = new ItemUpdaterFactory();

  const cases: Array<[string, string, new () => ItemUpdater]> = [
    ['aged brie', 'Aged Brie', AgedBrieUpdater],
    ['sulfuras', 'Sulfuras, Hand of Ragnaros', SulfurasUpdater],
    ['backstage pass', 'Backstage passes to a TAFKAL80ETC concert', BackstagePassUpdater],
    ['normal item', '+5 Dexterity Vest', NormalItemUpdater],
    ['conjured', 'Conjured Mana Cake', ConjuredUpdater],
    ['unknown item falls back to normal', 'Some Unknown Item', NormalItemUpdater],
  ];

  for (const [label, name, ExpectedUpdater] of cases) {
    it(`creates updater for ${label}`, () => {
      const updater = factory.create(new Item(name, 10, 20));

      expect(updater).toBeInstanceOf(ExpectedUpdater);
    });
  }
});

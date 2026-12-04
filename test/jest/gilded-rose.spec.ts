import { Item, GildedRose } from '@/gilded-rose';

const update = (name: string, sellIn: number, quality: number, days = 1): Item => {
  const item = new Item(name, sellIn, quality);
  const gildedRose = new GildedRose([item]);

  for (let day = 0; day < days; day++) {
    gildedRose.updateQuality();
  }

  return item;
};

const expectItem = (
  name: string,
  sellIn: number,
  quality: number,
  days: number,
  expectedSellIn: number,
  expectedQuality: number
) => {
  const item = update(name, sellIn, quality, days);

  expect({ sellIn: item.sellIn, quality: item.quality }).toEqual({
    sellIn: expectedSellIn,
    quality: expectedQuality,
  });
};

describe('Gilded Rose characterization', () => {
  describe('normal items', () => {
    it('loses 1 quality and 1 sellIn per day', () => {
      expectItem('+5 Dexterity Vest', 10, 20, 1, 9, 19);
    });

    it('never drops quality below 0', () => {
      expectItem('+5 Dexterity Vest', 10, 0, 1, 9, 0);
    });

    it('degrades twice when sellIn is below 0', () => {
      expectItem('+5 Dexterity Vest', 0, 20, 1, -1, 18);
    });

    it('stops quality at 0 after expiry', () => {
      expectItem('+5 Dexterity Vest', 0, 1, 1, -1, 0);
    });
  });

  describe('Aged Brie', () => {
    it('gains 1 quality per day', () => {
      expectItem('Aged Brie', 2, 0, 1, 1, 1);
    });

    it('caps quality at 50', () => {
      expectItem('Aged Brie', 2, 50, 1, 1, 50);
    });

    it('gains 2 quality after expiry', () => {
      expectItem('Aged Brie', 0, 0, 1, -1, 2);
    });

    it('does not exceed 50 after expiry', () => {
      expectItem('Aged Brie', 0, 50, 1, -1, 50);
    });
  });

  describe('Sulfuras, Hand of Ragnaros', () => {
    it('never changes sellIn or quality', () => {
      expectItem('Sulfuras, Hand of Ragnaros', 0, 80, 1, 0, 80);
    });

    it('never changes after expiry', () => {
      expectItem('Sulfuras, Hand of Ragnaros', -1, 80, 1, -1, 80);
    });

    it('never changes from quality 0', () => {
      expectItem('Sulfuras, Hand of Ragnaros', 10, 0, 1, 10, 0);
    });
  });

  describe('Backstage passes to a TAFKAL80ETC concert', () => {
    it('gains 1 quality when sellIn is 11', () => {
      expectItem('Backstage passes to a TAFKAL80ETC concert', 11, 20, 1, 10, 21);
    });

    it('gains 2 quality when sellIn is below 11', () => {
      expectItem('Backstage passes to a TAFKAL80ETC concert', 10, 20, 1, 9, 22);
    });

    it('gains 2 quality when sellIn is 6', () => {
      expectItem('Backstage passes to a TAFKAL80ETC concert', 6, 20, 1, 5, 22);
    });

    it('gains 3 quality when sellIn is below 6', () => {
      expectItem('Backstage passes to a TAFKAL80ETC concert', 5, 20, 1, 4, 23);
    });

    it('caps quality at 50', () => {
      expectItem('Backstage passes to a TAFKAL80ETC concert', 5, 49, 1, 4, 50);
    });

    it('drops quality to 0 after the concert', () => {
      expectItem('Backstage passes to a TAFKAL80ETC concert', 0, 20, 1, -1, 0);
    });
  });

  describe('Conjured Mana Cake', () => {
    it('degrades twice as fast as a normal item', () => {
      expectItem('Conjured Mana Cake', 3, 6, 1, 2, 4);
    });

    it('degrades four times as fast after expiry', () => {
      expectItem('Conjured Mana Cake', 0, 6, 1, -1, 2);
    });

    it('degrades four times as fast when already expired', () => {
      expectItem('Conjured Mana Cake', -1, 6, 1, -2, 2);
    });

    it('never drops quality below 0', () => {
      expectItem('Conjured Mana Cake', 3, 0, 1, 2, 0);
    });
  });
});

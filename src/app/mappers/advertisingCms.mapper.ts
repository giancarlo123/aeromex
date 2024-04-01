import { AdvertisingCmsInt } from "@app/interfaces/advertising.interface";

export class AdvertisingMapper {
  constructor() {
  }

  idlesDTOtoData(data:AdvertisingCmsInt): AdvertisingCmsInt {
    let advertising = {};
    if (data) {
      advertising = this.parseJsonCMS(data);

      if (!advertising) {
        return {};
      }
    }
    return advertising;
  }

  parseJsonCMS(Json) {
    let result = {};
    let itemExists = {}
    for (let item of Json) {
      if(item.itemsSlider) {
      for (let subItem of item.itemsSlider) {
        if (!result[subItem.language]) {
          result[subItem.language] = [];
        }
        itemExists = result[subItem.language].find(item => item.nid === subItem.nid);
        if (!itemExists) {
          result[subItem.language].push(subItem)
        }
      }
    }
    }
    return result
  }

}

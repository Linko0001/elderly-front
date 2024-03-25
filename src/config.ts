import { Rule } from "antd/lib/form";
import { MerchantRole } from "service/merchant/type";
import {
  ServiceOperationType,
  ServiceCategory,
  ServiceStatusType,
} from "service/merchantService/type";
import { NotificationType } from "service/notifications/types";
import { ProductCategoryType } from "service/product/type";
import {
  PROPERTY_TYPE_ENUM,
  RESPONSIBILITY_TYPE_ENUM,
} from "service/registration-form/types";
import { GenderType } from "service/workers/type";
import { Week } from "types";
export const deleteConfirm = "delete me";
export const deleteConfirmReg = /^delete me$/g;
export const FieldRequireMessage = "Заавал бөглөх шаардлагтай";

export const FORM_ITEM_RULE: (value?: any) => Rule[] = (value?: any) => [
  { message: FieldRequireMessage, required: true, ...value },
];

export const BankList = Object.freeze([
  {
    image: "/banks/khan.png",
    label: "Хаан банк",
    value: "khan_bank",
  },
  {
    image: "/banks/khas.png",
    label: "Хас банк",
    value: "khas_bank",
  },
  {
    image: "/banks/govBank.png",
    label: "Төрийн банк",
    value: "state_bank",
  },
  {
    image: "/banks/trade.png",
    label: "Худалдаа хөгжлийн банк",
    value: "trade_development_bank",
  },
  {
    image: "/banks/golomt.png",
    label: "Голомт банк",
    value: "golomt_bank",
  },
  {
    image: "/banks/bank1.png",
    label: "Үндэсний ХОБанк",
    value: "national_bank",
  },
  {
    image: "/banks/bank3.png",
    label: "Капитрон банк",
    value: "capitron_bank",
  },
  {
    image: "/banks/bank2.png",
    label: "Чингис хаан банк",
    value: "chingis_bank",
  },
  {
    image: "/banks/wallet.png",
    label: "Монгол банк",
    value: "mongol_bank",
  },
  {
    image: "/banks/bank4.png",
    label: "Тээвэр хөгжлийн банк",
    value: "trans_bank",
  },
  {
    image: "/banks/wallet.png",
    label: "Ариг банк",
    value: "arig_bank",
  },
  {
    image: "/banks/wallet.png",
    label: "М банк",
    value: "m_bank",
  },
  {
    image: "/banks/wallet.png",
    label: "Төрийн сан",
    value: "state_fund",
  },
  {
    image: "/banks/wallet.png",
    label: "МҮЦК төв",
    value: "msc_center",
  },
  {
    image: "/banks/wallet.png",
    label: "Ард кредит",
    value: "ard_credit",
  },
  {
    image: "/banks/wallet.png",
    label: "Hi Pay",
    value: "hi_pay",
  },
  {
    image: "/banks/wallet.png",
    label: "Мобифинанс",
    value: "mobifinance",
  },
  // {
  //   image: Wallet,
  //   label: "ҮЦаас төвлөрсөн хадгаламж төв",
  //   value: "mobifinance",
  // },
  // {
  //   image: Wallet,
  //   label: "Мобифинанс",
  //   value: "mobifinance",
  // },
]);

export const BUCKET_NAMES = {
  photos: "photos",
  banners: "banners",
  logo: "logo",
  productBanner: "productbanner",
  productPhotos: "productphotos",
  notifications: "notifications",
  avatars: "avatars",
  menus: "menus",
};

export const DrawerLayout = {
  labelCol: { span: 8 },
  wrapperCol: { span: 16 },
};

// Service

export const SERVICE_OPERATION_TYPES = Object.freeze([
  {
    value: ServiceOperationType.food,
    label: "Food & Dining",
  },
  {
    value: ServiceOperationType.night,
    label: "Night Life",
  },
  {
    value: ServiceOperationType.event,
    label: "Event & Ticket",
  },
  {
    value: ServiceOperationType.thing,
    label: "Things To Do",
  },
]);
export const SERVICE_CATEGORY_TYPES = Object.freeze([
  {
    value: ServiceCategory.cocktail,
    label: "Cocktail Bar",
  },
  {
    value: ServiceCategory.museum,
    label: "Museum",
  },
  {
    value: ServiceCategory.gallery,
    label: "Gallery",
  },
  {
    value: ServiceCategory.health,
    label: "Health food restaurant",
  },
  {
    value: ServiceCategory.cafe,
    label: "Cafe",
  },
  {
    value: ServiceCategory.dessert,
    label: "Dessert Shop",
  },
  {
    value: ServiceCategory.sushi,
    label: "Sushi Restaurant",
  },
  {
    value: ServiceCategory.ramen,
    label: "Ramen Restaurant",
  },
  {
    value: ServiceCategory.steak,
    label: "Steak Houset",
  },
  {
    value: ServiceCategory.wine,
    label: "Wine Bar",
  },
  {
    value: ServiceCategory.asian,
    label: "Asian Restaurant",
  },
  {
    value: ServiceCategory.jazz,
    label: "Jazz Club",
  },
  {
    value: ServiceCategory.chinese,
    label: "Chinese",
  },
  {
    value: ServiceCategory.coffee,
    label: "Coffee shop",
  },
  {
    value: ServiceCategory.european,
    label: "European Restaurant",
  },
  {
    value: ServiceCategory.fastfood,
    label: "Fast Food",
  },
  {
    value: ServiceCategory.korean,
    label: "Korean Restaurant",
  },
  {
    value: ServiceCategory.karaoke,
    label: "Karaoke",
  },
  {
    value: ServiceCategory.lounge,
    label: "Lounge",
  },
  {
    value: ServiceCategory.night,
    label: "Night Club",
  },
  {
    value: ServiceCategory.pizza,
    label: "Pizza",
  },
  {
    value: ServiceCategory.pub,
    label: "Pub",
  },
  {
    value: ServiceCategory.restaurant,
    label: "Restaurant",
  },
  {
    value: ServiceCategory.russian,
    label: "Russian",
  },
  {
    value: ServiceCategory.hot_pot,
    label: "Hot Pot",
  },
  {
    value: ServiceCategory.backery,
    label: "Backery",
  },
  {
    value: ServiceCategory.buffet,
    label: "Buffet Restaurant",
  },
  {
    value: ServiceCategory.restaurant_lounge,
    label: "Restaurant & Lounge",
  },
  {
    value: ServiceCategory.sushi_hot_pot,
    label: "Sushi & Hot Pot Restaurant",
  },
  {
    value: ServiceCategory.restaurant_pub,
    label: "Restaurant & Pub",
  },
  {
    value: ServiceCategory.service,
    label: "Service",
  },
  {
    value: ServiceCategory.bar,
    label: "Bar",
  },
  {
    value: ServiceCategory.vegan,
    label: "Vegan Restaurant",
  },
  {
    value: ServiceCategory.italian,
    label: "Italian Restaurant",
  },
]);
export const SERVICE_STATUS_ARRAY = Object.freeze([
  {
    value: ServiceStatusType.initial,
    label: "Request",
  },
  {
    value: ServiceStatusType.manual,
    label: "Manually Added",
  },
  {
    value: ServiceStatusType.sponsored,
    label: "Sponsored",
  },
  {
    value: ServiceStatusType.verified,
    label: "Verified",
  },
]);

export const workersGenderArray = Object.freeze([
  {
    label: "Эр",
    value: GenderType.male,
  },
  {
    label: "эм",
    value: GenderType.female,
  },
]);
// Product

export const PRODUCT_CATEGORY_ARRAY = Object.freeze([
  {
    label: "Club",
    value: ProductCategoryType.club,
  },
  {
    label: "Event",
    value: ProductCategoryType.event,
  },
  {
    label: "Activity",
    value: ProductCategoryType.activity,
  },
  {
    label: "Massage",
    value: ProductCategoryType.massage,
  },
  {
    label: "Cultural",
    value: ProductCategoryType.cultural,
  },
  {
    label: "Food",
    value: ProductCategoryType.food,
  },

  {
    label: "Beauty",
    value: ProductCategoryType.beauty,
  },
  {
    label: "Sport",
    value: ProductCategoryType.sport,
  },
  {
    label: "Relax",
    value: ProductCategoryType.relax,
  },
  {
    label: "Drink",
    value: ProductCategoryType.drink,
  },
]);

// Others
export const PRICE_RANGE_ARRAY = Object.freeze([
  {
    value: 1,
    label: "$",
  },
  {
    value: 2,
    label: "$$",
  },
  {
    value: 3,
    label: "$$$",
  },
]);

export const WEEK_DAY_ARRAY = Object.freeze([
  {
    value: Week.Monday,
    label: "Mon",
  },
  {
    value: Week.Tuesday,
    label: "Tue",
  },
  {
    value: Week.Wednesday,
    label: "Wed",
  },
  {
    value: Week.Thursday,
    label: "Thu",
  },
  {
    value: Week.Friday,
    label: "Fri",
  },
  {
    value: Week.Saturday,
    label: "Sat",
  },
  {
    value: Week.Sunday,
    label: "Sun",
  },
]);
export const COMMISSION_ARRAY = Object.freeze(
  new Array(101)
    .fill(1)
    .map((_, index) => ({ label: index + " %", value: index }))
);

export const AccreditationStatus = {
  Temprary: 1,
  SentRequest: 2,
  Approved: 3,
  Rejected: 4,
  // 1: {
  //   value: 1,
  //   label: 'Хадгалсан',
  //   color: '#F2F4F7',
  // },
  // 2: {
  //   value: 2,
  //   label: 'Хүсэлт илгээсэн',
  //   color: '#FFFAEB',
  // },
  // 3: {
  //   value: 3,
  //   label: 'Баталсан',
  //   color: '#ECFDF3',
  // },
  // 4: {
  //   value: 4,
  //   label: 'Татгалзсан',
  //   color: '#FEF3F2',
  // },
};

export const BANK_ARRAY = Object.freeze([
  {
    value: "tdb",
    label: "Trade and Development bank",
  },
  {
    value: "khaan",
    label: "Khan bank",
  },
  {
    value: "golomt",
    label: "Golomt bank",
  },
  {
    value: "khas",
    label: "Xac bank",
  },
  {
    value: "state",
    label: "State bank",
  },
  {
    value: "capitron",
    label: "Capitron bank",
  },
]);

export const CURRENCY_ARRAY = Object.freeze([
  {
    label: "MNT",
    value: "mnt",
    symbol: "₮",
  },
  {
    label: "USD",
    value: "usd",
    symbol: "$",
  },
]);

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const MERCHANT_ROLES = Object.freeze([
  {
    value: MerchantRole.owner,
    label: "Owner",
  },
  {
    label: "Manager",
    value: MerchantRole.manager,
  },
]);

export const NOTIFICATION_TYPES = Object.freeze([
  {
    value: NotificationType.customer,
    label: "Customer",
  },
  {
    value: NotificationType.merchant,
    label: "Merchant",
  },
]);

export const LANGUAGES = Object.freeze([
  {
    label: "Mongolia",
    value: "mn",
  },
  {
    label: "English",
    value: "en",
  },
  {
    label: "Korea",
    value: "kr",
  },
  {
    label: "China",
    value: "cn",
  },
  {
    label: "Russia",
    value: "ru",
  },
]);

// requested
export const ElderlyWaitStatus = {
  0: "No",
  4: "Waiting",
  3: "Хүлээгдэж байгаа",
};

// transictions
export const TransictionsStatus = {
  11: "Шилжсэн",
  13: "Албадан гаргасан",
  12: "Өөрийн хүсэлтээр гарсан",
  14: "Нас барсан",
};

//registration-form
export const RegisterFormStatus = {
  1: "Хадгалсан",
  0: "Хадгалсан",
  2: "Илгээсэн",
  3: "Батлагдсан",
  4: "Татгалзсан",
};

export enum RegisterFormStatusEnum {
  saved0 = 0,
  saved = 1,
  sent = 2,
  approved = 3,
  rejected = 4,
}

export const TransictionsStatusArray = Object.freeze([
  {
    label: "Асрамжийн газар хооронд шилжих",
    value: 11,
  },
  {
    label: "Албадан гаргасан",
    value: 13,
  },
  {
    label: "Өөрийн хүсэлтээр гарсан",
    value: 12,
  },
  {
    label: "Нас барсан",
    value: 14,
  },
]);
// registration-form
export const RESPONSIBILITY_TYPE = Object.freeze([
  {
    label: "Хувьцаат компани",
    value: RESPONSIBILITY_TYPE_ENUM.joint_stock_company,
  },
  {
    label: "Хязгаарлагдмал хариуцлагатай компани",
    value: RESPONSIBILITY_TYPE_ENUM.limited_liability_Company,
  },
  {
    label: "Бүх гишүүд нь хариуцлагатай нөхөрлөл",
    value: RESPONSIBILITY_TYPE_ENUM.all_members_responsible_partnership,
  },
  {
    label: "Зарим гишүүд нь хариуцлагатай нөхөрлөл",
    value: RESPONSIBILITY_TYPE_ENUM.some_members_responsible_partnership,
  },
  {
    label: "Хоршоо",
    value: RESPONSIBILITY_TYPE_ENUM.cooperative,
  },
  {
    label: "Төрийн өмчит үйлдвэрийн газар",
    value: RESPONSIBILITY_TYPE_ENUM.state_owned_industrial_estate,
  },
  {
    label: "Орон нутгийн өмчит үйлдвэрийн газар",
    value: RESPONSIBILITY_TYPE_ENUM.localle_owned_industrial_estate,
  },
  {
    label: "Төсөвт байгууллага",
    value: RESPONSIBILITY_TYPE_ENUM.budgetary_organization,
  },
  {
    label: "Төрийн бус байгууллага",
    value: RESPONSIBILITY_TYPE_ENUM.non_governmental_organization,
  },
  {
    label: "Сан",
    value: RESPONSIBILITY_TYPE_ENUM.San,
  },
  {
    label: "Бусад",
    value: RESPONSIBILITY_TYPE_ENUM.others,
  },
]);

export const PROPERTY_TYPE = Object.freeze([
  {
    label: "Төрийн өмчийн",
    value: PROPERTY_TYPE_ENUM.state_owned,
  },
  {
    label: "Төрийн өмчийн оролцоотой",
    value: PROPERTY_TYPE_ENUM.state_equity_participation,
  },
  {
    label: "Төрийн хамтарсан",
    value: PROPERTY_TYPE_ENUM.state_joind,
  },
  {
    label: "Орон нутгийн өмчийн",
    value: PROPERTY_TYPE_ENUM.local_owned,
  },
  {
    label: "Орон нутгийн өмчийн оролцоотой",
    value: PROPERTY_TYPE_ENUM.local_equity_participation,
  },
  {
    label: "Орон нутгийн хамтарсан",
    value: PROPERTY_TYPE_ENUM.local_joind,
  },
  {
    label: "Хувийн Монгол Улсын",
    value: PROPERTY_TYPE_ENUM.personal_mongolia,
  },
  {
    label: "Хувийн гадаадтай хамтарсан",
    value: PROPERTY_TYPE_ENUM.personal_joint_country,
  },
  {
    label: "Хувийн гадаад улсын",
    value: PROPERTY_TYPE_ENUM.personal_foreign_country,
  },
]);

export const DevelopmentPlanOption = Object.freeze([
  {
    label: "Хуваарийн дагуу",
    value: 1,
  },
  {
    label: "Тухай бүр",
    value: 2,
  },
  {
    label: "Тогтмол",
    value: 3,
  },
  {
    label: "Сард нэг удаа",
    value: 4,
  },
  {
    label: "Хагас жилийн хугацаанд",
    value: 5,
  },
]);

export const HOT_WATERSUPPLY_TYPE = Object.freeze([
  {
    label: "Төвлөрсөн",
    value: 1,
  },
  {
    label: "Бие даасан",
    value: 2,
  },
  {
    label: "Халуун усгүй",
    value: 3,
  },
]);

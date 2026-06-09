export type Profile = {
  id: string;
  name: string;
  city: string;
  district: string;
  address: string;
  age: string;
  height: string;
  weight: string;
  bust: string;
  prices: string[];
  tags: string[];
  verified: boolean;
  photo: string;
  about: string;
  phone: string;
  telegram: string;
  location?: {
    lat: number;
    lng: number;
  };
};

export const PROFILE_STORAGE_KEY = "tshoo_profiles";
export const AUTH_STORAGE_KEY = "tshoo_demo_auth";

export const initialProfiles: Profile[] = [
  {
    id: "1",
    name: "Вика",
    city: "Москва",
    district: "Даниловский",
    address: "Павелецкая, Тульская, ЗИЛ",
    age: "24 года",
    height: "167",
    weight: "52",
    bust: "2",
    prices: ["30K ₽", "60K ₽", "170K ₽"],
    tags: ["Индивидуалка", "МБР", "Эскорт", "Целуюсь", "Апартаменты", "Выезд"],
    verified: true,
    photo: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    about: "Анкета с быстрым просмотром контактов, параметрами и точкой на карте.",
    phone: "+7 900 000-01-07",
    telegram: "@tshoo_1",
    location: { lat: 55.7042, lng: 37.6221 }
  },
  {
    id: "2",
    name: "waifu katiie",
    city: "Москва",
    district: "Савеловский",
    address: "Дмитровская, Динамо, ЦСКА",
    age: "23 года",
    height: "170",
    weight: "51",
    bust: "1",
    prices: ["25K ₽", "45K ₽", "100K ₽"],
    tags: ["Индивидуалка", "МБР", "Целуюсь", "Брюнетки", "Высокие"],
    verified: true,
    photo: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=900&q=80",
    about: "Профиль с основными параметрами, тарифами и OpenStreetMap-локацией.",
    phone: "+7 900 000-02-14",
    telegram: "@tshoo_2",
    location: { lat: 55.7942, lng: 37.5889 }
  },
  {
    id: "3",
    name: "Мэри Попкинс",
    city: "Москва",
    district: "Хорошевский",
    address: "ЦСКА, Полежаевская, Аэропорт",
    age: "18 лет",
    height: "173",
    weight: "54",
    bust: "2",
    prices: ["15K ₽", "30K ₽", "90K ₽"],
    tags: ["Индивидуалка", "Госпожа", "МБР", "Эскорт", "Апартаменты"],
    verified: true,
    photo: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=80",
    about: "Карточка открывается на отдельной странице с полной информацией и контактами.",
    phone: "+7 900 000-03-21",
    telegram: "@tshoo_3",
    location: { lat: 55.7811, lng: 37.5369 }
  },
  {
    id: "4",
    name: "Лаура",
    city: "Москва",
    district: "Рязанский",
    address: "Рязанский проспект, Окская, Нижегородская",
    age: "25 лет",
    height: "165",
    weight: "50",
    bust: "3",
    prices: ["15K ₽", "20K ₽", "50K ₽"],
    tags: ["Индив", "Без секса", "Целуюсь", "Апартаменты", "Брюнетки"],
    verified: true,
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80",
    about: "Подробная страница содержит фото, параметры, цены и карту района.",
    phone: "+7 900 000-04-28",
    telegram: "@tshoo_4",
    location: { lat: 55.7171, lng: 37.7931 }
  },
  {
    id: "5",
    name: "Дания",
    city: "Москва",
    district: "Ломоносовский",
    address: "Профсоюзная, Новые Черемушки, Университет",
    age: "31 год",
    height: "178",
    weight: "58",
    bust: "3",
    prices: ["10K ₽", "20K ₽", "50K ₽"],
    tags: ["Салон", "Анал", "МБР", "Эскорт", "Апартаменты"],
    verified: true,
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
    about: "Анкета с сохраненными данными, контактами и отдельным URL.",
    phone: "+7 900 000-05-35",
    telegram: "@tshoo_5",
    location: { lat: 55.6847, lng: 37.5386 }
  },
  {
    id: "6",
    name: "Стейша",
    city: "Москва",
    district: "Арбат",
    address: "Арбатская, Смоленская, Охотный ряд",
    age: "26 лет",
    height: "174",
    weight: "65",
    bust: "3",
    prices: ["20K ₽", "40K ₽", "120K ₽"],
    tags: ["Менеджер", "МБР", "Эскорт", "Целуюсь", "Выезд"],
    verified: true,
    photo: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    about: "Страница профиля показывает параметры, описание, предпочтения и точку на карте.",
    phone: "+7 900 000-06-42",
    telegram: "@tshoo_6",
    location: { lat: 55.752, lng: 37.593 }
  },
  {
    id: "7",
    name: "Натали",
    city: "Москва",
    district: "Пресненский",
    address: "Улица 1905 года, Краснопресненская",
    age: "27 лет",
    height: "172",
    weight: "53",
    bust: "2",
    prices: ["25K ₽", "45K ₽", "130K ₽"],
    tags: ["МБР", "Эскорт", "Апартаменты", "Выезд"],
    verified: true,
    photo: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=80",
    about: "Профиль оформлен в темной палитре и содержит все ключевые данные.",
    phone: "+7 900 000-07-49",
    telegram: "@tshoo_7",
    location: { lat: 55.7638, lng: 37.5627 }
  },
  {
    id: "8",
    name: "Goddess",
    city: "Москва",
    district: "Тверской",
    address: "Трубная, Цветной бульвар, Чеховская",
    age: "30 лет",
    height: "167",
    weight: "57",
    bust: "3",
    prices: ["11K ₽", "22K ₽", "60K ₽"],
    tags: ["Health+", "GFE", "Проверена", "Блондинки"],
    verified: true,
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
    about: "Карточка остается кликабельной и ведет на страницу анкеты.",
    phone: "+7 900 000-08-56",
    telegram: "@tshoo_8",
    location: { lat: 55.7687, lng: 37.6206 }
  },
  {
    id: "9",
    name: "ОЛЕСЯ МАЛИБУ",
    city: "Москва",
    district: "Сокольники",
    address: "Сокольники, Красносельская, Электрозаводская",
    age: "23 года",
    height: "164",
    weight: "49",
    bust: "2",
    prices: ["14K ₽", "28K ₽", "70K ₽"],
    tags: ["Массаж", "Апартаменты", "Новая", "Выезд"],
    verified: true,
    photo: "https://images.unsplash.com/photo-1526510747491-58f928ec870f?auto=format&fit=crop&w=900&q=80",
    about: "Профиль содержит базовые параметры и контактные данные.",
    phone: "+7 900 000-09-63",
    telegram: "@tshoo_9",
    location: { lat: 55.7908, lng: 37.6796 }
  },
  {
    id: "10",
    name: "Даяна",
    city: "Москва",
    district: "Арбат",
    address: "Арбатская, Смоленская, Охотный ряд",
    age: "26 лет",
    height: "174",
    weight: "65",
    bust: "3",
    prices: ["20K ₽", "40K ₽", "120K ₽"],
    tags: ["Менеджер", "МБР", "Эскорт", "Целуюсь", "Выезд", "Круглосуточно"],
    verified: true,
    photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&q=80",
    about: "Развернутая анкета с параметрами, описанием и точкой на карте.",
    phone: "+7 900 000-10-70",
    telegram: "@tshoo_10",
    location: { lat: 55.7518, lng: 37.5942 }
  }
];

export function getInitialProfile(id: string) {
  return initialProfiles.find((profile) => profile.id === id);
}

"use client";

import Link from "next/link";
import { FormEvent, HTMLAttributes, ReactNode, useEffect, useMemo, useState } from "react";
import { CheckCircle2, Heart, Home as HomeIcon, LogOut, MapPin, Plus, Search, Send, SlidersHorizontal, UserRound } from "lucide-react";
import { AUTH_STORAGE_KEY, initialProfiles, PROFILE_STORAGE_KEY, Profile } from "./profile-data";
import { fallbackLocations } from "./osm-map";

const catalogFilters = ["Проститутки", "PREMIUM", "Health+", "Элитные", "Индивидуалка", "БДСМ", "Массажистки", "Салоны"];

function readStoredProfiles() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Profile[]) : [];
  } catch {
    return [];
  }
}

function writeStoredProfiles(profiles: Profile[]) {
  window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profiles));
}

function readAuthState() {
  if (typeof window === "undefined") {
    return false;
  }

  return window.localStorage.getItem(AUTH_STORAGE_KEY) === "1";
}

export default function Home() {
  const [storedProfiles, setStoredProfiles] = useState<Profile[]>([]);
  const [modal, setModal] = useState<"login" | "add" | null>(null);
  const [toast, setToast] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setStoredProfiles(readStoredProfiles());
    setIsLoggedIn(readAuthState());
  }, []);

  const profiles = useMemo(() => [...storedProfiles, ...initialProfiles], [storedProfiles]);
  const onlineCount = 2131 + Math.max(0, profiles.length - initialProfiles.length) * 17;

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  }

  function openAddProfile() {
    if (!isLoggedIn) {
      notify("Сначала войдите через Telegram");
      setModal("login");
      return;
    }

    setModal("add");
  }

  function handleTelegramLogin() {
    window.localStorage.setItem(AUTH_STORAGE_KEY, "1");
    setIsLoggedIn(true);
    setModal(null);
    notify("Вход через Telegram активирован");
  }

  function handleLogout() {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    setIsLoggedIn(false);
    notify("Вы вышли из профиля");
  }

  function handleAddProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isLoggedIn) {
      setModal("login");
      notify("Добавление анкеты доступно только после входа через Telegram");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const fallbackLocation = fallbackLocations[(storedProfiles.length + initialProfiles.length) % fallbackLocations.length];
    const lat = Number(formData.get("lat")) || fallbackLocation.lat;
    const lng = Number(formData.get("lng")) || fallbackLocation.lng;
    const newProfile: Profile = {
      id: String(Date.now()),
      name: String(formData.get("name") || "Новая анкета").trim(),
      city: String(formData.get("city") || "Москва").trim(),
      district: String(formData.get("district") || "Центр").trim(),
      address: String(formData.get("address") || "Адрес не указан").trim(),
      age: `${String(formData.get("age") || "25").trim()} лет`,
      height: String(formData.get("height") || "168").trim(),
      weight: String(formData.get("weight") || "52").trim(),
      bust: String(formData.get("bust") || "2").trim(),
      prices: [
        `${String(formData.get("price1") || "10").trim()}K ₽`,
        `${String(formData.get("price2") || "20").trim()}K ₽`,
        `${String(formData.get("price3") || "50").trim()}K ₽`
      ],
      tags: String(formData.get("tags") || "Новая, Проверена")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
        .slice(0, 6),
      verified: true,
      photo:
        String(formData.get("photo") || "").trim() ||
        "https://images.unsplash.com/photo-1496440737103-cd596325d314?auto=format&fit=crop&w=900&q=80",
      about: String(formData.get("about") || "Анкета добавлена через форму TShoo.").trim(),
      phone: String(formData.get("phone") || "+7 900 000-00-00").trim(),
      telegram: String(formData.get("telegram") || "@tshoo_new").trim(),
      location: { lat, lng }
    };

    const nextProfiles = [newProfile, ...storedProfiles];
    writeStoredProfiles(nextProfiles);
    setStoredProfiles(nextProfiles);
    setModal(null);
    notify("Анкета добавлена");
  }

  return (
    <main className="min-h-screen bg-[#100b1f] pb-24 text-white md:pb-0">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#100b1f]/95 backdrop-blur">
        <div className="mx-auto max-w-[1240px] px-3 py-3 md:px-6">
          <div className="flex items-center gap-2">
            <Link href="/" className="min-w-0 flex-1 text-4xl font-black leading-none text-white md:text-5xl">
              TShoo
            </Link>

            <Link
              href="/map"
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-[#ff6aa2] px-3 text-xs font-black text-[#ff6aa2] transition hover:bg-[#ff6aa2]/10 sm:text-sm"
            >
              <MapPin size={17} />
              <span>Интим-карта</span>
            </Link>

            {isLoggedIn ? (
              <button
                className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/10 text-white ring-1 ring-white/10 transition hover:bg-white/15 sm:w-auto sm:px-4"
                onClick={handleLogout}
                aria-label="Выйти"
              >
                <LogOut size={18} />
                <span className="hidden sm:ml-2 sm:inline">Выйти</span>
              </button>
            ) : (
              <button
                className="h-10 shrink-0 rounded-lg bg-white/10 px-3 text-sm font-black text-white ring-1 ring-white/10 transition hover:bg-white/15 sm:px-4"
                onClick={() => setModal("login")}
              >
                Войти
              </button>
            )}
          </div>

          <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] gap-2">
            <label className="flex h-11 min-w-0 items-center gap-2 rounded-lg bg-white/10 px-3 text-white/55 ring-1 ring-white/10">
              <Search size={18} className="shrink-0" />
              <input
                className="min-w-0 flex-1 bg-transparent text-sm font-bold text-white outline-none placeholder:text-white/50"
                placeholder="Поиск по имени, району"
              />
            </label>

            <button
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-lg bg-[#ff6aa2] px-3 text-sm font-black text-white transition hover:bg-[#ff4f91] sm:px-4"
              onClick={openAddProfile}
            >
              <Plus size={18} />
              <span className="hidden min-[390px]:inline">Добавить</span>
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-[1240px] px-3 pt-3 md:px-6">
        <div className="-mx-3 flex gap-2 overflow-x-auto px-3 pb-3 [scrollbar-width:none] md:mx-0 md:px-0">
          <button className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-[#ff6aa2] px-4 text-sm font-black text-white">
            <SlidersHorizontal size={17} />
            Фильтр
          </button>
          {catalogFilters.map((filter) => (
            <button
              key={filter}
              className="h-10 shrink-0 rounded-lg border border-white/35 px-4 text-sm font-black text-white transition hover:bg-white/10"
            >
              {filter}
            </button>
          ))}
        </div>

        <ProfileRoulette profiles={profiles} />
      </section>

      <section id="catalog" className="mx-auto max-w-[1240px] px-3 pb-10 pt-5 md:px-6">
        <div className="mb-3 flex items-center justify-between gap-4">
          <h1 className="text-xl font-black leading-tight text-white sm:text-2xl md:text-3xl">
            Анкеты на TShoo{" "}
            <span className="inline-flex items-center gap-2 align-middle text-xs font-black text-white sm:text-sm md:text-base">
              <span className="h-2 w-2 rounded-full bg-[#35df94]" />
              {onlineCount} онлайн
            </span>
          </h1>
          <a href="#catalog" className="shrink-0 text-sm font-bold text-[#5e97ff] transition hover:text-[#8ab5ff]">
            Все
          </a>
        </div>

        <section className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {profiles.map((profile, index) => (
            <ProfileCard key={profile.id} profile={profile} index={index} />
          ))}
        </section>
      </section>

      <MobileNav />

      {modal === "login" && (
        <Modal onClose={() => setModal(null)}>
          <LoginForm onTelegramLogin={handleTelegramLogin} />
        </Modal>
      )}

      {modal === "add" && isLoggedIn && (
        <Modal onClose={() => setModal(null)}>
          <AddProfileForm onSubmit={handleAddProfile} />
        </Modal>
      )}

      {toast && (
        <div className="fixed bottom-24 left-1/2 z-50 w-[calc(100%-24px)] max-w-sm -translate-x-1/2 rounded-lg bg-white px-4 py-3 text-center font-black text-[#100b1f] shadow-lift animate-pop md:bottom-6">
          {toast}
        </div>
      )}
    </main>
  );
}

function ProfileRoulette({ profiles }: { profiles: Profile[] }) {
  const rouletteProfiles = profiles.slice(0, 8);
  const loop = [...rouletteProfiles, ...rouletteProfiles];

  return (
    <div className="relative overflow-hidden py-2 md:py-3">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#100b1f] to-transparent md:w-16" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#100b1f] to-transparent md:w-16" />
      <div className="flex w-max gap-3 animate-marquee md:gap-4">
        {loop.map((profile, index) => (
          <Link
            key={`${profile.id}-roulette-${index}`}
            href={`/profiles/${profile.id}`}
            className="relative h-[78px] w-[152px] shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#1a1230] transition hover:border-[#ff6aa2]/70 sm:h-[86px] sm:w-[180px] md:h-[100px] md:w-[220px]"
          >
            <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover opacity-75" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#100b1f]/85 via-[#100b1f]/35 to-transparent" />
            <div className="absolute inset-x-2 bottom-2 md:inset-x-3 md:bottom-3">
              <p className="truncate text-base font-black leading-tight text-white md:text-lg">{profile.name}</p>
              <p className="truncate text-[11px] font-bold text-[#ff91ba] md:text-xs">{profile.district}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function ProfileCard({ profile, index }: { profile: Profile; index: number }) {
  const visibleTags = profile.tags.slice(0, 6);

  return (
    <article className="group min-w-0 bg-[#100b1f] animate-enter" style={{ animationDelay: `${Math.min(index * 35, 280)}ms` }}>
      <Link
        href={`/profiles/${profile.id}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff91ba]"
        aria-label={`Открыть анкету ${profile.name}`}
      >
        <div className="relative aspect-[0.68] overflow-hidden rounded-md bg-[#1a1230]">
          <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          <span className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-black/45 text-white backdrop-blur">
            <Heart size={19} />
          </span>
          <span className="absolute bottom-0 left-0 h-0.5 w-11 bg-[#ff6aa2]" />
        </div>
      </Link>

      <div className="pt-1.5">
        <div className="flex min-w-0 items-center gap-1.5">
          <Link href={`/profiles/${profile.id}`} className="min-w-0 text-base font-black leading-tight text-white hover:text-white/90 md:text-lg">
            <span className="block truncate">{profile.name}</span>
          </Link>
          {profile.verified && <CheckCircle2 className="h-4 w-4 shrink-0 fill-[#2ec8ff] text-[#100b1f]" />}
        </div>
        <p className="mt-1 truncate text-sm font-semibold leading-tight text-[#5e97ff]">
          {profile.city}, {profile.district}
        </p>
        <p className="mt-1 truncate text-xs font-semibold leading-tight text-white/45">{profile.address}</p>
        <p className="mt-1.5 truncate text-sm font-black leading-tight text-white">
          {profile.age} · {profile.height} см · {profile.bust} грудь
        </p>

        <div className="mt-2 grid grid-cols-2 gap-x-2 gap-y-1">
          {profile.prices.slice(0, 3).map((price, priceIndex) => (
            <span key={`${profile.id}-${price}`} className="inline-flex items-center gap-1 text-sm font-black leading-tight text-[#ff6aa2]">
              <span className="text-[15px]">{priceIndex === 2 ? "◷" : priceIndex === 1 ? "②" : "①"}</span>
              {price}
            </span>
          ))}
        </div>

        <div className="mt-2 flex min-h-[44px] flex-wrap content-start gap-1">
          {visibleTags.map((tag, tagIndex) => (
            <span
              key={`${profile.id}-${tag}`}
              className={`rounded px-1.5 py-0.5 text-[11px] font-bold leading-4 ${
                tagIndex === 0 ? "bg-[#365a68] text-white" : "bg-[#1d3351] text-[#71b7ff]"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        <Link
          href={`/profiles/${profile.id}`}
          className="mt-2 block h-10 rounded-md bg-[#4a8bf5] px-2 text-center text-sm font-black leading-10 text-white transition hover:bg-[#6aa0ff]"
        >
          Показать контакты
        </Link>
      </div>
    </article>
  );
}

function MobileNav() {
  const items = [
    { href: "/", label: "Главная", icon: HomeIcon, active: true },
    { href: "#favorites", label: "Избранное", icon: Heart },
    { href: "/map", label: "Интим-карта", icon: MapPin },
    { href: "#profile", label: "Профиль", icon: UserRound }
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#100b1f]/98 px-2 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 shadow-[0_-16px_35px_rgba(0,0,0,0.35)] backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              className={`grid min-h-[52px] place-items-center gap-0.5 rounded-lg text-[10px] font-black leading-none ${
                item.active ? "text-[#ff6aa2]" : "text-white"
              }`}
            >
              <Icon size={22} strokeWidth={2.3} />
              <span>{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}

function Modal({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm animate-pop" onClick={onClose}>
      <section
        className="relative max-h-[calc(100vh-32px)] w-full max-w-2xl overflow-auto rounded-lg border border-white/10 bg-[#1a1230] p-5 text-white shadow-lift animate-enter"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/10 text-2xl font-bold text-white transition hover:bg-white/15"
          onClick={onClose}
          aria-label="Закрыть"
        >
          ×
        </button>
        {children}
      </section>
    </div>
  );
}

function LoginForm({ onTelegramLogin }: { onTelegramLogin: () => void }) {
  return (
    <section className="grid gap-4">
      <div className="mr-10">
        <h2 className="text-2xl font-black">Вход</h2>
        <p className="mt-1 text-sm font-semibold text-white/60">Пока используется демо-вход через Telegram.</p>
      </div>
      <button
        className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#2ca5e0] px-4 font-black text-white transition hover:bg-[#2296ce]"
        onClick={onTelegramLogin}
      >
        <Send size={18} />
        Войти через Telegram
      </button>
    </section>
  );
}

function AddProfileForm({ onSubmit }: { onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return (
    <form className="grid gap-4" onSubmit={onSubmit}>
      <h2 className="mr-10 text-2xl font-black">Добавить анкету</h2>

      <div className="grid gap-3 md:grid-cols-2">
        <TextField name="name" label="Имя" placeholder="София" required />
        <TextField name="city" label="Город" placeholder="Москва" defaultValue="Москва" />
        <TextField name="district" label="Район" placeholder="Арбат" required />
        <TextField name="address" label="Адрес" placeholder="Арбатская, Смоленская" />
        <TextField name="age" label="Возраст" placeholder="25" inputMode="numeric" required />
        <TextField name="height" label="Рост" placeholder="168" inputMode="numeric" />
        <TextField name="weight" label="Вес" placeholder="52" inputMode="numeric" />
        <TextField name="bust" label="Грудь" placeholder="2" inputMode="numeric" />
        <TextField name="price1" label="Цена 1 час, K ₽" placeholder="10" inputMode="numeric" />
        <TextField name="price2" label="Цена 2 часа, K ₽" placeholder="20" inputMode="numeric" />
        <TextField name="price3" label="Цена ночь, K ₽" placeholder="50" inputMode="numeric" />
        <TextField name="lat" label="Широта OpenStreetMap" placeholder="55.7518" inputMode="decimal" />
        <TextField name="lng" label="Долгота OpenStreetMap" placeholder="37.5942" inputMode="decimal" />
        <TextField name="phone" label="Телефон" placeholder="+7 900 000-00-00" />
        <TextField name="telegram" label="Telegram" placeholder="@username" />
        <TextField name="photo" label="Фото URL" placeholder="https://..." />
      </div>

      <label className="grid gap-1 text-sm font-black text-white/80">
        Теги через запятую
        <input name="tags" className="h-11 rounded-lg border border-white/10 bg-white px-3 font-bold text-[#100b1f] outline-none focus:border-[#ff6aa2]" placeholder="Проверена, Апартаменты, Выезд" />
      </label>

      <label className="grid gap-1 text-sm font-black text-white/80">
        Описание
        <textarea
          name="about"
          className="min-h-24 rounded-lg border border-white/10 bg-white px-3 py-2 font-bold text-[#100b1f] outline-none focus:border-[#ff6aa2]"
          placeholder="Короткое описание анкеты"
        />
      </label>

      <button className="h-12 rounded-lg bg-[#ff6aa2] font-black text-white transition hover:bg-[#ff4f91]" type="submit">
        Добавить анкету
      </button>
    </form>
  );
}

function TextField({
  name,
  label,
  placeholder,
  defaultValue,
  inputMode,
  required
}: {
  name: string;
  label: string;
  placeholder?: string;
  defaultValue?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  required?: boolean;
}) {
  return (
    <label className="grid gap-1 text-sm font-black text-white/80">
      {label}
      <input
        name={name}
        className="h-11 rounded-lg border border-white/10 bg-white px-3 font-bold text-[#100b1f] outline-none focus:border-[#ff6aa2]"
        placeholder={placeholder}
        defaultValue={defaultValue}
        inputMode={inputMode}
        required={required}
      />
    </label>
  );
}

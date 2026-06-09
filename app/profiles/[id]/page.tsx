"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, Filter, Heart, Home, MapPin, Phone, Send, UserRound } from "lucide-react";
import { getInitialProfile, PROFILE_STORAGE_KEY, Profile } from "../../profile-data";
import { OpenStreetProfileMap } from "../../osm-map";

function readStoredProfile(id: string) {
  if (typeof window === "undefined") {
    return undefined;
  }

  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    const profiles = raw ? (JSON.parse(raw) as Profile[]) : [];
    return profiles.find((profile) => profile.id === id);
  } catch {
    return undefined;
  }
}

export default function ProfilePage({ params }: { params: { id: string } }) {
  const [storedProfile, setStoredProfile] = useState<Profile | undefined>();
  const [contactsOpen, setContactsOpen] = useState(false);

  useEffect(() => {
    setStoredProfile(readStoredProfile(params.id));
  }, [params.id]);

  const profile = useMemo(() => storedProfile || getInitialProfile(params.id), [params.id, storedProfile]);

  if (!profile) {
    return (
      <main className="min-h-screen bg-[#100b1f] px-4 py-8 text-white">
        <section className="mx-auto max-w-3xl rounded-lg border border-white/10 bg-[#1a1230] p-6">
          <Link href="/" className="inline-flex items-center gap-2 font-black text-[#ff91ba] transition hover:text-white">
            <ArrowLeft size={18} />
            Назад
          </Link>
          <h1 className="mt-6 text-3xl font-black">Анкета не найдена</h1>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#100b1f] pb-24 text-white md:pb-0">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#100b1f]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1240px] items-center gap-3 px-4 py-3 md:px-6">
          <Link href="/" className="text-4xl font-black leading-none text-white md:text-5xl">
            TShoo
          </Link>
          <div className="flex-1" />
          <Link href="/" className="inline-flex h-10 items-center gap-2 rounded-lg bg-white/10 px-4 text-sm font-black text-white transition hover:bg-white/15">
            <ArrowLeft size={17} />
            Назад
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-[1240px] gap-5 px-4 py-5 lg:grid-cols-[minmax(0,1fr)_390px] md:px-6 md:py-8">
        <div className="min-w-0">
          <div className="mb-4 text-sm font-bold text-white/45">
            Главная <span className="mx-2">•</span> {profile.city} <span className="mx-2">•</span> {profile.district}
          </div>

          <h1 className="flex min-w-0 items-center gap-2 text-3xl font-black leading-tight text-white md:text-4xl">
            <span className="truncate">
              {profile.name}, {profile.age}, услуги в городе {profile.city}
            </span>
            {profile.verified && <CheckCircle2 className="h-6 w-6 shrink-0 fill-[#2ec8ff] text-[#100b1f]" />}
          </h1>
          <p className="mt-2 text-lg font-bold text-[#5e97ff]">
            {profile.city}, {profile.district}
          </p>

          <section className="mt-5 overflow-hidden rounded-lg border border-white/10 bg-[#1a1230]">
            <div className="relative aspect-[1.48] min-h-[360px]">
              <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#100b1f]/40 via-transparent to-[#100b1f]/45" />
              <div className="absolute right-4 top-4 flex gap-2">
                <button className="grid h-11 w-11 place-items-center rounded-full bg-black/45 text-white backdrop-blur" aria-label="В избранное">
                  <Heart size={21} />
                </button>
                <a href="#profile-map" className="grid h-11 w-11 place-items-center rounded-full bg-black/45 text-white backdrop-blur" aria-label="Открыть карту">
                  <MapPin size={21} />
                </a>
              </div>
            </div>
          </section>

          <InfoPanel title="Параметры">
            <div className="grid gap-x-6 md:grid-cols-2">
              <InfoRow label="Номер анкеты" value={profile.id.padStart(5, "0")} />
              <InfoRow label="Возраст" value={profile.age.replace(" лет", "").replace(" года", "").replace(" год", "")} />
              <InfoRow label="Грудь" value={profile.bust} />
              <InfoRow label="Вес" value={profile.weight} />
              <InfoRow label="Рост" value={profile.height} />
              <InfoRow label="Телосложение" value="Стройная" />
              <InfoRow label="Канал связи" value="Telegram, Whatsapp" />
              <InfoRow label="Район" value={profile.district} />
              <InfoRow label="Город" value={profile.city} />
              <InfoRow label="Метро" value={profile.address} />
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {profile.tags.map((tag) => (
                <span key={tag} className="rounded bg-[#1d3351] px-2 py-1 text-xs font-bold text-[#71b7ff]">
                  {tag}
                </span>
              ))}
            </div>
          </InfoPanel>

          <InfoPanel title="Описание">
            <p className="text-base font-semibold leading-7 text-white/86">{profile.about}</p>
          </InfoPanel>

          <InfoPanel title="Предпочтения">
            <div className="grid gap-3 sm:grid-cols-2">
              {profile.tags.slice(0, 8).map((tag) => (
                <span key={`${profile.id}-pref-${tag}`} className="font-black text-white">
                  <span className="mr-2 text-[#ff91ba]">✓</span>
                  {tag}
                </span>
              ))}
            </div>
          </InfoPanel>

          <InfoPanel title="На карте" id="profile-map">
            <OpenStreetProfileMap profiles={[profile]} focusedProfileId={profile.id} className="h-[380px]" zoom={13} showLabels={false} />
          </InfoPanel>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-lg border border-white/20 bg-[#120e1d] p-4">
            <button
              className="h-12 w-full rounded-lg bg-[#4a8bf5] font-black text-white transition hover:bg-[#6aa0ff]"
              onClick={() => setContactsOpen((value) => !value)}
            >
              {contactsOpen ? "Скрыть контакты" : "Показать контакты"}
            </button>

            {contactsOpen && (
              <div className="mt-4 grid gap-3 rounded-lg bg-white/5 p-3 animate-enter">
                <ContactLine icon={<Phone size={18} />} label="Телефон" value={profile.phone} />
                <ContactLine icon={<Send size={18} />} label="Telegram" value={profile.telegram} />
              </div>
            )}

            <div className="mt-5">
              <h2 className="text-2xl font-black">Тарифы</h2>
              <div className="mt-3 grid gap-3">
                {profile.prices.map((price, index) => (
                  <div key={price} className="rounded-lg border border-white/10 bg-[#1a1230] p-4">
                    <p className="text-sm font-black uppercase text-[#ff91ba]">{index === 0 ? "1 час" : index === 1 ? "2 часа" : "Ночь"}</p>
                    <p className="mt-1 text-2xl font-black text-white">{price}</p>
                  </div>
                ))}
              </div>
            </div>

            <button className="mt-5 h-10 w-full rounded-lg bg-white/10 text-sm font-black text-[#ff91ba] transition hover:bg-white/15">
              Сообщить о нарушении
            </button>
          </div>
        </aside>
      </section>

      <MobileNav />
    </main>
  );
}

function InfoPanel({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="mt-5 rounded-lg border border-white/20 bg-[#120e1d] p-4 md:p-5">
      <h2 className="mb-3 text-2xl font-black text-white">{title}</h2>
      {children}
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[minmax(120px,1fr)_minmax(0,1.2fr)] gap-3 border-b border-white/10 py-2">
      <span className="text-white/50">{label}</span>
      <span className="min-w-0 font-black text-white">{value}</span>
    </div>
  );
}

function ContactLine({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-white p-3 text-[#100b1f]">
      <span className="inline-flex items-center gap-2 text-sm font-black text-[#3d5f9e]">
        {icon}
        {label}
      </span>
      <span className="font-black">{value}</span>
    </div>
  );
}

function MobileNav() {
  const items = [
    { href: "/", label: "Главная", icon: Home },
    { href: "/#catalog", label: "Каталог", icon: Filter },
    { href: "/#favorites", label: "Избранное", icon: Heart },
    { href: "/#intim-map", label: "Интим-карта", icon: MapPin },
    { href: "#profile", label: "Профиль", icon: UserRound, active: true }
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#100b1f]/98 px-2 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 shadow-[0_-16px_35px_rgba(0,0,0,0.35)] backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5">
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

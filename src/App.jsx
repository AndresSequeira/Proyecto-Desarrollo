import { useMemo, useState } from 'react';
import {
  CalendarDays,
  Car,
  Check,
  ChevronRight,
  Clock3,
  CreditCard,
  Droplets,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  SprayCan,
  Star,
  TimerReset,
  WalletCards,
} from 'lucide-react';

const services = [
  {
    id: 'express',
    name: 'Lavado Express',
    price: '₡5.000',
    duration: '35 min',
    Icon: Droplets,
    accent: 'from-aqua/26 to-electric/12',
    summary: 'Exterior, aspirado rapido, llantas y secado con microfibra.',
    includes: ['Espuma activa', 'Aspirado ligero', 'Brillo de llantas'],
  },
  {
    id: 'exhaustivo',
    name: 'Lavado Exhaustivo',
    price: '₡9.500',
    duration: '60 min',
    Icon: Sparkles,
    accent: 'from-electric/28 to-mint/12',
    summary: 'Limpieza completa para dejar el vehiculo listo por dentro y fuera.',
    includes: ['Interior completo', 'Marcos y vidrios', 'Proteccion basica'],
  },
  {
    id: 'tapiceria',
    name: 'Tapiceria Profunda',
    price: '₡18.000',
    duration: '2 h',
    Icon: SprayCan,
    accent: 'from-mint/24 to-aqua/12',
    summary: 'Extraccion y limpieza de asientos, alfombras y superficies internas.',
    includes: ['Desmanchado', 'Neutralizador', 'Secado asistido'],
  },
  {
    id: 'pulido',
    name: 'Pulido y Encerado',
    price: '₡25.000',
    duration: '3 h',
    Icon: ShieldCheck,
    accent: 'from-amber/26 to-electric/12',
    summary: 'Correccion ligera de brillo y capa protectora para la carroceria.',
    includes: ['Pulido exterior', 'Cera protectora', 'Acabado espejo'],
  },
];

const slots = ['8:00 a. m.', '9:30 a. m.', '11:00 a. m.', '1:00 p. m.', '2:30 p. m.', '4:00 p. m.'];
const vehicles = ['Sedan', 'SUV', 'Pickup', 'Microbus'];
const paymentOptions = ['SINPE Movil', 'Tarjeta', 'Efectivo'];

function App() {
  const [selectedService, setSelectedService] = useState(services[1].id);
  const [selectedSlot, setSelectedSlot] = useState(slots[1]);
  const [submitted, setSubmitted] = useState(null);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    vehicle: vehicles[0],
    payment: paymentOptions[0],
    notes: '',
  });

  const currentService = useMemo(
    () => services.find((service) => service.id === selectedService) ?? services[0],
    [selectedService],
  );

  const minDate = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const updateForm = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const chooseService = (id, shouldScroll = false) => {
    setSelectedService(id);
    if (shouldScroll) {
      document.getElementById('agenda')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const submitBooking = (event) => {
    event.preventDefault();
    setSubmitted({
      ...form,
      service: currentService.name,
      price: currentService.price,
      duration: currentService.duration,
      slot: selectedSlot,
    });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <Hero />
      <ServiceSection selectedService={selectedService} onChoose={chooseService} />
      <PromiseSection />
      <BookingSection
        form={form}
        minDate={minDate}
        onChange={updateForm}
        onSubmit={submitBooking}
        selectedSlot={selectedSlot}
        setSelectedSlot={setSelectedSlot}
        selectedService={currentService}
        submitted={submitted}
      />
      <Footer />
      <a
        href="#agenda"
        className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-center gap-2 rounded-md border border-white/12 bg-white px-4 py-3 text-sm font-bold text-night shadow-soft transition hover:bg-aqua md:hidden"
      >
        <CalendarDays size={18} />
        Agendar lavado
      </a>
    </main>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative min-h-[88svh] overflow-hidden">
      <img
        className="absolute inset-0 h-full w-full object-cover object-[55%_74%]"
        src="/assets/lavacar-hero.png"
        alt="Vehiculo recien lavado con iluminacion azul en un lavacar"
      />
      <div className="hero-mask absolute inset-0" />
      <div className="noise pointer-events-none absolute inset-0 opacity-80" />

      <header className="section-shell relative z-10 flex items-center justify-between py-5">
        <a href="#inicio" className="flex items-center gap-3 text-white" aria-label="Lavacar Leon de Juda">
          <span className="grid h-10 w-10 place-items-center rounded-md border border-white/14 bg-white/8">
            <Car size={20} />
          </span>
          <span className="leading-none">
            <span className="block text-sm font-black uppercase">Leon de Juda</span>
            <span className="block text-[0.68rem] font-semibold text-steel">Lavacar premium</span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-steel md:flex">
          <a className="transition hover:text-white" href="#servicios">
            Servicios
          </a>
          <a className="transition hover:text-white" href="#beneficios">
            Beneficios
          </a>
          <a className="transition hover:text-white" href="#agenda">
            Agenda
          </a>
        </nav>

        <a
          href="#agenda"
          className="hidden items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-bold text-night transition hover:bg-aqua sm:flex"
        >
          <CalendarDays size={16} />
          Reservar
        </a>
      </header>

      <div className="section-shell relative z-10 flex min-h-[calc(88svh-5rem)] items-start pb-10 pt-12 sm:pt-16 lg:items-center lg:pt-4">
        <div className="max-w-[42rem]">
          <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-aqua/25 bg-aqua/10 px-3 py-2 text-xs font-bold uppercase text-aqua">
            <MapPin size={15} />
            Esparza · reservas digitales
          </div>
          <h1 className="text-balance text-5xl font-black leading-[0.96] text-white sm:text-6xl lg:text-7xl">
            Lavacar Leon de Juda
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
            Agenda tu lavado sin filas, revisa servicios disponibles y confirma el horario que mejor se adapta a tu dia.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#agenda"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-electric px-5 py-3 text-sm font-black text-white shadow-glow transition hover:bg-aqua hover:text-night"
            >
              <CalendarDays size={18} />
              Agendar cita
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/16 bg-white/8 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:border-aqua/70"
            >
              Ver servicios
              <ChevronRight size={18} />
            </a>
          </div>
          <div className="mt-8 grid max-w-lg grid-cols-3 gap-2 text-sm text-steel">
            <Metric value="B2C" label="directo al cliente" />
            <Metric value="24/7" label="solicitud digital" />
            <Metric value="3 pasos" label="servicio, hora y listo" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({ value, label }) {
  return (
    <div className="min-h-20 rounded-lg border border-white/10 bg-white/[0.06] p-3 backdrop-blur">
      <strong className="block text-lg text-white">{value}</strong>
      <span className="mt-1 block text-xs leading-4">{label}</span>
    </div>
  );
}

function ServiceSection({ selectedService, onChoose }) {
  return (
    <section id="servicios" className="relative border-t border-white/8 bg-night py-14 sm:py-20">
      <div className="absolute inset-0 mini-grid opacity-40" />
      <div className="section-shell relative">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-sm font-bold uppercase text-aqua">Servicios disponibles</p>
            <h2 className="max-w-2xl text-3xl font-black leading-tight sm:text-5xl">
              Lavado, detalle y brillo con reserva anticipada.
            </h2>
          </div>
          <a
            href="#agenda"
            className="inline-flex w-fit items-center gap-2 rounded-md border border-white/14 px-4 py-3 text-sm font-bold text-white transition hover:border-aqua/70"
          >
            <TimerReset size={17} />
            Ver horarios
          </a>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.Icon;
            const active = selectedService === service.id;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onChoose(service.id, true)}
                className={`group flex min-h-[19rem] flex-col justify-between rounded-lg border p-4 text-left transition ${
                  active
                    ? 'border-aqua/70 bg-white/[0.09] shadow-glow'
                    : 'border-white/10 bg-carbon/82 hover:border-white/24 hover:bg-white/[0.07]'
                }`}
              >
                <span>
                  <span
                    className={`mb-4 grid h-12 w-12 place-items-center rounded-md bg-gradient-to-br ${service.accent} text-white`}
                  >
                    <Icon size={23} />
                  </span>
                  <span className="block text-xl font-black text-white">{service.name}</span>
                  <span className="mt-3 block text-sm leading-6 text-steel">{service.summary}</span>
                </span>
                <span>
                  <span className="mt-5 flex flex-wrap gap-2">
                    {service.includes.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1 rounded-md border border-white/10 px-2 py-1 text-[0.72rem] font-semibold text-slate-300"
                      >
                        <Check size={12} />
                        {item}
                      </span>
                    ))}
                  </span>
                  <span className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-lg font-black text-white">{service.price}</span>
                    <span className="inline-flex items-center gap-1 text-sm text-steel">
                      <Clock3 size={15} />
                      {service.duration}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PromiseSection() {
  const benefits = [
    {
      icon: Clock3,
      title: 'Menos espera',
      text: 'El cliente llega con hora definida y el equipo prepara el servicio antes de recibir el vehiculo.',
    },
    {
      icon: WalletCards,
      title: 'Pago flexible',
      text: 'La experiencia contempla SINPE Movil, tarjeta o efectivo para ajustarse al cliente local.',
    },
    {
      icon: MessageCircle,
      title: 'Contacto directo',
      text: 'La reserva deja datos claros para confirmar cambios, consultas o recordatorios.',
    },
  ];

  return (
    <section id="beneficios" className="bg-[#071019] py-14 sm:py-20">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
        <div>
          <p className="mb-3 text-sm font-bold uppercase text-mint">Experiencia B2C</p>
          <h2 className="text-3xl font-black leading-tight sm:text-5xl">Del “paso a ver si hay campo” a una cita clara.</h2>
          <p className="mt-5 text-base leading-7 text-steel">
            La propuesta digital transforma el primer contacto del lavacar: el cliente ve precios, escoge servicio y
            controla su tiempo desde el telefono.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <article key={benefit.title} className="min-h-[14rem] rounded-lg border border-white/10 bg-white/[0.055] p-4">
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-md bg-white text-night">
                  <Icon size={21} />
                </span>
                <h3 className="text-lg font-black">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-6 text-steel">{benefit.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function BookingSection({
  form,
  minDate,
  onChange,
  onSubmit,
  selectedSlot,
  setSelectedSlot,
  selectedService,
  submitted,
}) {
  const Icon = selectedService.Icon;

  return (
    <section id="agenda" className="relative bg-night py-14 pb-28 sm:py-20">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#071019] to-transparent" />
      <div className="section-shell relative grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="mb-3 text-sm font-bold uppercase text-amber">Agenda tu cita</p>
          <h2 className="text-3xl font-black leading-tight sm:text-5xl">Confirma el lavado en pocos toques.</h2>
          <p className="mt-5 text-base leading-7 text-steel">
            Prototipo frontend para simular el flujo de reserva sin backend: servicio, fecha, hora, vehiculo y pago.
          </p>

          <div className="mt-8 rounded-lg border border-aqua/30 bg-gradient-to-br from-white/[0.1] to-white/[0.035] p-5 shadow-soft">
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-md bg-electric/18 text-aqua">
                <Icon size={26} />
              </span>
              <div>
                <p className="text-sm font-semibold text-steel">Servicio seleccionado</p>
                <h3 className="text-2xl font-black">{selectedService.name}</h3>
              </div>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <Info label="Precio" value={selectedService.price} />
              <Info label="Duracion" value={selectedService.duration} />
              <Info label="Horario" value={selectedSlot} />
              <Info label="Pago" value={form.payment} />
            </dl>
          </div>
        </div>

        <form onSubmit={onSubmit} className="rounded-lg border border-white/10 bg-carbon/90 p-4 shadow-soft sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-200">Nombre</span>
              <input
                className="field"
                type="text"
                value={form.name}
                onChange={(event) => onChange('name', event.target.value)}
                placeholder="Tu nombre"
                required
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-200">Telefono</span>
              <input
                className="field"
                type="tel"
                value={form.phone}
                onChange={(event) => onChange('phone', event.target.value)}
                placeholder="8888-8888"
                required
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-200">Fecha</span>
              <input
                className="field"
                type="date"
                min={minDate}
                value={form.date}
                onChange={(event) => onChange('date', event.target.value)}
                required
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-200">Vehiculo</span>
              <select className="field" value={form.vehicle} onChange={(event) => onChange('vehicle', event.target.value)}>
                {vehicles.map((vehicle) => (
                  <option key={vehicle}>{vehicle}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-5">
            <span className="mb-3 block text-sm font-bold text-slate-200">Hora disponible</span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {slots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`min-h-12 rounded-md border px-3 text-sm font-bold transition ${
                    selectedSlot === slot
                      ? 'border-aqua bg-aqua text-night'
                      : 'border-white/10 bg-white/[0.04] text-slate-200 hover:border-white/24'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <span className="mb-3 block text-sm font-bold text-slate-200">Metodo de pago</span>
            <div className="grid gap-2 sm:grid-cols-3">
              {paymentOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => onChange('payment', option)}
                  className={`flex min-h-12 items-center justify-center gap-2 rounded-md border px-3 text-sm font-bold transition ${
                    form.payment === option
                      ? 'border-amber bg-amber text-night'
                      : 'border-white/10 bg-white/[0.04] text-slate-200 hover:border-white/24'
                  }`}
                >
                  <CreditCard size={16} />
                  {option}
                </button>
              ))}
            </div>
          </div>

          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-bold text-slate-200">Notas</span>
            <textarea
              className="field min-h-28 resize-none"
              value={form.notes}
              onChange={(event) => onChange('notes', event.target.value)}
              placeholder="Ej. manchas en asientos, lavado de motor, mascota, etc."
            />
          </label>

          <button
            type="submit"
            className="mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-md bg-white px-5 text-sm font-black text-night transition hover:bg-aqua"
          >
            <CalendarDays size={19} />
            Confirmar cita
          </button>

          {submitted && (
            <div className="mt-5 rounded-lg border border-mint/34 bg-mint/10 p-4">
              <div className="flex items-start gap-3">
                <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-md bg-mint text-night">
                  <Check size={17} />
                </span>
                <div>
                  <p className="font-black text-white">Cita lista para confirmar</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {submitted.name}, tu {submitted.service} queda preagendado para el {submitted.date} a las{' '}
                    {submitted.slot}. Total estimado: {submitted.price}.
                  </p>
                </div>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-lg border border-white/10 bg-night/54 p-3">
      <dt className="text-xs font-semibold uppercase text-steel">{label}</dt>
      <dd className="mt-1 text-base font-black text-white">{value}</dd>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#030509] py-8">
      <div className="section-shell flex flex-col gap-4 text-sm text-steel sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-black uppercase text-white">Lavacar Leon de Juda</p>
          <p className="mt-1">Esparza · Servicios esteticos y mantenimiento vehicular</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2">
            <MessageCircle size={16} />
            WhatsApp Business
          </span>
          <span className="inline-flex items-center gap-2">
            <Star size={16} />
            Fidelizacion digital
          </span>
        </div>
      </div>
    </footer>
  );
}

export default App;

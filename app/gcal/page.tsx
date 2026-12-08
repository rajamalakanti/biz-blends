import React from 'react'

const GCal = () => {
  return (
    <div className="min-h-[calc(100vh-8rem)]">
      <section className="flex flex-col items-center justify-center py-12 md:py-16 px-4 sm:px-6 lg:px-8">

        <div className="w-full max-w-5xl mb-8 flex flex-col gap-5 animate-fade-rise">
          <div>
            <p className="text-espresso/60 font-display text-base font-light tracking-wide mb-1">
              Effect
            </p>
            <h2 className="text-3xl md:text-4xl font-medium font-display text-espresso tracking-wide">
              Schedule Session
            </h2>
            <p className="text-sm font-light text-cocoa/65 mt-1">
              Select your preferred date and time with Tim Medina.
            </p>
          </div>

          <div
            role="note"
            className="w-full rounded-2xl bg-espresso px-5 py-4 md:px-6 md:py-5 shadow-[0_16px_36px_-20px_rgba(36,22,18,0.7)] border border-clay-soft/30"
          >
            <p className="text-clay-soft text-[11px] md:text-xs tracking-[0.16em] uppercase font-medium mb-1.5">
              Time Zone Notice
            </p>
            <p className="text-cream text-sm md:text-base font-light leading-relaxed">
              All appointment times are listed in Central Time (Chicago, IL). Please verify your time zone before booking.
            </p>
          </div>
        </div>

        <div className="w-full max-w-5xl h-[800px] bg-cream border-2 border-espresso/20 rounded-3xl overflow-hidden shadow-[0_24px_50px_-24px_rgba(36,22,18,0.35)] p-2 md:p-4 animate-draw-in relative">
          <div className="absolute top-0 inset-x-0 h-1.5 bg-espresso z-10" aria-hidden />
          <iframe
            src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ0kGoH4C_qhaUb7QbcDpVjQm_XqndscWcPvM--WuT5mzkuVtMPJjWNIIvVSd6JSwOxxmDSemJwE?gv=true"
            width="100%"
            height="100%"
            className="w-full h-full rounded-2xl"
            style={{
              minHeight: '100%',
              border: 'none',
            }}
            title="Book an appointment with Effect Hair Studio"
          ></iframe>
        </div>
      </section>
    </div>
  )
}

export default GCal

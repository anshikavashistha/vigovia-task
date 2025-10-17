import { useState } from 'react'
import './index.css'
import { exportSectionToPdf } from './utils/exportToPdf'

function App() {
  const [formData, setFormData] = useState<any>({
    title: 'Trip Title',
    travelers: 2,
    startDate: '',
    endDate: '',
    days: [
      { morning: '', afternoon: '', evening: '', transport: '' },
    ],
    hotel: { name: '', city: '', checkIn: '', checkOut: '', nights: 0 },
    payments: [{ amount: '', dueDate: '' }],
    inclusions: '',
    exclusions: '',
  })
  const [errors, setErrors] = useState<string[]>([])

  const validate = () => {
    const e: string[] = []
    if (!formData.title?.trim()) e.push('Trip title is required.')
    if (!formData.startDate) e.push('Start date is required.')
    if (!formData.endDate) e.push('End date is required.')
    if (formData.startDate && formData.endDate && new Date(formData.endDate) < new Date(formData.startDate)) {
      e.push('End date cannot be before start date.')
    }
    if (!formData.days?.length) e.push('At least one day is required.')
    if (!formData.hotel?.city?.trim()) e.push('Destination city is required.')
    setErrors(e)
    return e.length === 0
  }

  const fillSample = () => {
    setFormData({
      title: '5-Day Bali Getaway',
      travelers: 2,
      startDate: '2025-11-01',
      endDate: '2025-11-05',
      days: [
        { morning: 'Arrival, hotel check-in', afternoon: 'Beach walk at Kuta', evening: 'Sunset at Tanah Lot', transport: 'Airport pickup' },
        { morning: 'Ubud rice terraces', afternoon: 'Tegallalang swing', evening: 'Ubud market', transport: 'Private car' },
        { morning: 'Snorkeling at Nusa Penida', afternoon: 'Crystal Bay', evening: 'Ferry back', transport: 'Fast ferry + van' },
        { morning: 'Relaxation & spa', afternoon: 'Seminyak cafes', evening: 'Dinner at Potato Head', transport: 'Ride-hailing' },
        { morning: 'Free time', afternoon: 'Souvenir shopping', evening: 'Departure', transport: 'Airport drop' },
      ],
      hotel: { name: 'Ocean Breeze Resort', city: 'Bali', checkIn: '2025-11-01', checkOut: '2025-11-05', nights: 4 },
      payments: [
        { amount: '₹20,000', dueDate: '2025-10-15' },
        { amount: '₹30,000', dueDate: '2025-10-28' },
      ],
      inclusions: '- Breakfast daily\n- Airport transfers\n- Ubud day tour\n- Nusa Penida snorkeling',
      exclusions: '- Flights\n- Personal expenses\n- Travel insurance',
    })
    setErrors([])
  }

  const addDay = () => {
    setFormData((p: any) => ({
      ...p,
      days: [...p.days, { morning: '', afternoon: '', evening: '', transport: '' }],
    }))
  }

  const removeDay = (idx: number) => {
    setFormData((p: any) => ({
      ...p,
      days: p.days.filter((_: any, i: number) => i !== idx),
    }))
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="mx-auto max-w-6xl p-6 space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Itinerary Builder</h1>
          <button
            className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
            onClick={() => { if (validate()) exportSectionToPdf('export-section', 'itinerary.pdf') }}
          >
            Get Itinerary
          </button>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Form */}
          <div className="rounded border bg-white p-4 space-y-4">
            {errors.length > 0 && (
              <div className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
                <div className="font-medium">Please fix the following:</div>
                <ul className="list-disc pl-5">
                  {errors.map((er, i) => (<li key={i}>{er}</li>))}
                </ul>
              </div>
            )}
            <div className="flex gap-2">
              <button className="rounded border px-3 py-1" onClick={fillSample}>Fill Sample</button>
              <button className="rounded border px-3 py-1" onClick={() => { setFormData({ ...formData, days: [{ morning: '', afternoon: '', evening: '', transport: '' }] }); setErrors([]) }}>Reset</button>
            </div>
            <div>
              <label className="block text-sm font-medium">Trip Title</label>
              <input
                value={formData.title}
                onChange={(e) => setFormData((p: any) => ({ ...p, title: e.target.value }))}
                className="mt-1 w-full rounded border px-3 py-2"
                placeholder="e.g., 7-Day European Adventure"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium">Travelers</label>
                <input
                  type="number"
                  value={formData.travelers}
                  onChange={(e) => setFormData((p: any) => ({ ...p, travelers: Number(e.target.value) }))}
                  className="mt-1 w-full rounded border px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">City</label>
                <input
                  value={formData.hotel.city}
                  onChange={(e) => setFormData((p: any) => ({ ...p, hotel: { ...p.hotel, city: e.target.value } }))}
                  className="mt-1 w-full rounded border px-3 py-2"
                  placeholder="Destination city"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium">Start Date</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData((p: any) => ({ ...p, startDate: e.target.value }))}
                  className="mt-1 w-full rounded border px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">End Date</label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData((p: any) => ({ ...p, endDate: e.target.value }))}
                  className="mt-1 w-full rounded border px-3 py-2"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium">Days</div>
                <button className="rounded border px-2 py-1" onClick={addDay}>Add Day</button>
              </div>
              {formData.days.map((day: any, idx: number) => (
                <div key={idx} className="rounded border p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">Day {idx + 1}</div>
                    {formData.days.length > 1 && (
                      <button className="text-red-600" onClick={() => removeDay(idx)}>Remove</button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input className="rounded border px-3 py-2" placeholder="Morning activities" value={day.morning} onChange={(e) => setFormData((p: any) => { const d=[...p.days]; d[idx] = { ...d[idx], morning: e.target.value }; return { ...p, days: d }; })} />
                    <input className="rounded border px-3 py-2" placeholder="Afternoon activities" value={day.afternoon} onChange={(e) => setFormData((p: any) => { const d=[...p.days]; d[idx] = { ...d[idx], afternoon: e.target.value }; return { ...p, days: d }; })} />
                    <input className="rounded border px-3 py-2" placeholder="Evening activities" value={day.evening} onChange={(e) => setFormData((p: any) => { const d=[...p.days]; d[idx] = { ...d[idx], evening: e.target.value }; return { ...p, days: d }; })} />
                    <input className="rounded border px-3 py-2" placeholder="Transport details" value={day.transport} onChange={(e) => setFormData((p: any) => { const d=[...p.days]; d[idx] = { ...d[idx], transport: e.target.value }; return { ...p, days: d }; })} />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <div className="text-sm font-medium">Hotel</div>
              <div className="grid grid-cols-2 gap-2">
                <input className="rounded border px-3 py-2" placeholder="Hotel name" value={formData.hotel.name} onChange={(e) => setFormData((p: any) => ({ ...p, hotel: { ...p.hotel, name: e.target.value } }))} />
                <input className="rounded border px-3 py-2" placeholder="Nights" type="number" value={formData.hotel.nights} onChange={(e) => setFormData((p: any) => ({ ...p, hotel: { ...p.hotel, nights: Number(e.target.value) } }))} />
                <input className="rounded border px-3 py-2" placeholder="Check-in" type="date" value={formData.hotel.checkIn} onChange={(e) => setFormData((p: any) => ({ ...p, hotel: { ...p.hotel, checkIn: e.target.value } }))} />
                <input className="rounded border px-3 py-2" placeholder="Check-out" type="date" value={formData.hotel.checkOut} onChange={(e) => setFormData((p: any) => ({ ...p, hotel: { ...p.hotel, checkOut: e.target.value } }))} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-medium">Payments</div>
              {formData.payments.map((pmt: any, i: number) => (
                <div key={i} className="grid grid-cols-2 gap-2">
                  <input className="rounded border px-3 py-2" placeholder="Amount" value={pmt.amount} onChange={(e) => setFormData((p: any) => { const pm=[...p.payments]; pm[i] = { ...pm[i], amount: e.target.value }; return { ...p, payments: pm }; })} />
                  <input className="rounded border px-3 py-2" type="date" value={pmt.dueDate} onChange={(e) => setFormData((p: any) => { const pm=[...p.payments]; pm[i] = { ...pm[i], dueDate: e.target.value }; return { ...p, payments: pm }; })} />
                </div>
              ))}
              <button className="rounded border px-2 py-1" onClick={() => setFormData((p: any) => ({ ...p, payments: [...p.payments, { amount: '', dueDate: '' }] }))}>Add Installment</button>
            </div>

            <div>
              <label className="block text-sm font-medium">Inclusions</label>
              <textarea className="mt-1 w-full rounded border px-3 py-2" rows={3} value={formData.inclusions} onChange={(e) => setFormData((p: any) => ({ ...p, inclusions: e.target.value }))} />
            </div>
            <div>
              <label className="block text-sm font-medium">Exclusions</label>
              <textarea className="mt-1 w-full rounded border px-3 py-2" rows={3} value={formData.exclusions} onChange={(e) => setFormData((p: any) => ({ ...p, exclusions: e.target.value }))} />
            </div>
          </div>

          {/* Preview */}
          {/* Fixed A4-ish preview width for crisp export (at scale=2, height will paginate) */}
          <div id="export-section" className="rounded border bg-white" style={{ width: 794 }}>
            {/* Header banner */}
            <div className="bg-indigo-600 px-8 py-6 text-white">
              <div className="text-2xl font-semibold">{formData.title || 'Trip Itinerary'}</div>
              <div className="mt-1 text-sm opacity-90">
                {formData.startDate || '—'} – {formData.endDate || '—'} · {formData.travelers} traveler{formData.travelers > 1 ? 's' : ''}
              </div>
              <div className="text-sm opacity-90">Destination: {formData.hotel.city || '—'}</div>
            </div>

            <div className="px-8 py-6 space-y-6">
              {/* Overview */}
              <section>
                <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">Overview</div>
                <div className="mt-2 grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="text-gray-500">Trip Title</div>
                    <div className="font-medium">{formData.title}</div>
                  </div>
                  <div>
                    <div className="text-gray-500">Dates</div>
                    <div className="font-medium">{formData.startDate || '—'} → {formData.endDate || '—'}</div>
                  </div>
                  <div>
                    <div className="text-gray-500">Travelers</div>
                    <div className="font-medium">{formData.travelers}</div>
                  </div>
                </div>
              </section>

              <hr className="border-gray-200" />

              {/* Daily Plan */}
              <section>
                <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">Itinerary</div>
                <div className="mt-3 space-y-3">
                  {formData.days.map((d: any, i: number) => (
                    <div key={i} className="rounded-md border border-gray-200 p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <div className="font-semibold">Day {i + 1}</div>
                        {d.transport && <div className="text-xs text-gray-500">{d.transport}</div>}
                      </div>
                      <div className="grid grid-cols-3 gap-3 text-sm">
                        <div>
                          <div className="text-gray-500">Morning</div>
                          <div className="whitespace-pre-wrap">{d.morning}</div>
                        </div>
                        <div>
                          <div className="text-gray-500">Afternoon</div>
                          <div className="whitespace-pre-wrap">{d.afternoon}</div>
                        </div>
                        <div>
                          <div className="text-gray-500">Evening</div>
                          <div className="whitespace-pre-wrap">{d.evening}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <hr className="border-gray-200" />

              {/* Hotel */}
              <section>
                <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">Accommodation</div>
                <div className="mt-2 rounded-md border border-gray-200 p-4 text-sm">
                  <div className="font-medium">{formData.hotel.name || '—'}</div>
                  <div className="text-gray-600">{formData.hotel.city || '—'}</div>
                  <div className="mt-1">{formData.hotel.checkIn || '—'} → {formData.hotel.checkOut || '—'} ({formData.hotel.nights || 0} nights)</div>
                </div>
              </section>

              <hr className="border-gray-200" />

              {/* Payments */}
              <section>
                <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">Payment Plan</div>
                <div className="mt-2 overflow-hidden rounded-md border border-gray-200">
                  <div className="grid grid-cols-2 bg-gray-50 px-4 py-2 text-sm font-medium">
                    <div>Installment</div>
                    <div className="text-right">Amount & Due</div>
                  </div>
                  <div className="divide-y divide-gray-200">
                    {formData.payments.map((p: any, i: number) => (
                      <div key={i} className="grid grid-cols-2 px-4 py-2 text-sm">
                        <div>Installment {i + 1}</div>
                        <div className="text-right">{p.amount || '—'} {p.dueDate ? `by ${p.dueDate}` : ''}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <hr className="border-gray-200" />

              {/* Inclusions / Exclusions */}
              <section>
                <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">Inclusions & Exclusions</div>
                <div className="mt-2 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="mb-1 font-medium">Inclusions</div>
                    <div className="whitespace-pre-wrap">{formData.inclusions || '—'}</div>
                  </div>
      <div>
                    <div className="mb-1 font-medium">Exclusions</div>
                    <div className="whitespace-pre-wrap">{formData.exclusions || '—'}</div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
      </div>
  )
}

export default App

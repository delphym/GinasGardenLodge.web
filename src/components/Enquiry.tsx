import { useState } from 'react'
import { email } from '../data/contact'
export function Enquiry() {
  const [arrival, setArrival] = useState('')
  const [draft, setDraft] = useState('')
  const today = new Date(Date.now() - 36000000).toISOString().slice(0, 10)
  const next = new Date(Date.parse(arrival || today) + 86400000)
    .toISOString()
    .slice(0, 10)
  return (
    <form
      className="grid gap-5"
      onChange={() => setDraft('')}
      onSubmit={(e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        const body = `Kia orana Queen Manarangi Tutai,\n\nCould you please confirm availability and rates for a stay at Gina’s Garden Lodges?\n\nArrival: ${arrival}\nDeparture: ${data.get('end')}\nAdults: ${data.get('adults')}\nChildren: ${data.get('children')}\n\n${data.get('message')}\n\nThank you,\n${data.get('name')}`
        setDraft(body)
        window.location.href =
          'mailto:' +
          email +
          '?subject=Stay%20enquiry%20' +
          arrival +
          '&body=' +
          encodeURIComponent(body)
      }}
    >
      <h2>Enquire about a stay</h2>
      <p>
        Ask Queen Manarangi Tutai about rates and availability. You’ll review
        and send the enquiry in your email app.
      </p>
      <label>
        Your name
        <input name="name" autoComplete="name" required />
      </label>
      <div className="grid grid-cols-2 gap-4">
        <label>
          Arrival
          <input
            type="date"
            required
            min={today}
            value={arrival}
            onChange={(e) => setArrival(e.target.value)}
          />
        </label>
        <label>
          Departure
          <input type="date" required name="end" min={next} />
        </label>
        <label>
          Adults
          <input
            type="number"
            name="adults"
            min="1"
            defaultValue="2"
            required
          />
        </label>
        <label>
          Children
          <input
            type="number"
            name="children"
            min="0"
            defaultValue="0"
            required
          />
        </label>
      </div>
      <label>
        Message (optional)
        <textarea name="message" rows={2} maxLength={600} />
      </label>
      <button className="btn">Open email draft</button>
      {draft && (
        <label>
          If your email app didn’t open, copy this message
          <textarea
            readOnly
            rows={5}
            value={draft}
            onFocus={(e) => e.target.select()}
          />
        </label>
      )}
      <a className="underline text-center" href={'mailto:' + email}>
        {email}
      </a>
    </form>
  )
}

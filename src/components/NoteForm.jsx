import { useState } from 'react'

const empty = { title: '', text: '' }

// Form dengan controlled components + validasi
function validate({ title, text }) {
  const errors = {}
  if (!title.trim()) errors.title = 'Judul catatan wajib diisi.'
  else if (title.trim().length < 3) errors.title = 'Judul minimal 3 karakter.'
  if (!text.trim()) errors.text = 'Isi catatan wajib diisi.'
  else if (text.trim().length < 10) errors.text = 'Isi catatan minimal 10 karakter.'
  return errors
}

export default function NoteForm({ onSubmit }) {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const change = (e) => {
    const next = { ...values, [e.target.name]: e.target.value }
    setValues(next)
    setErrors(validate(next))
  }
  const blur = (e) => { setTouched((t) => ({ ...t, [e.target.name]: true })); setErrors(validate(values)) }

  const submit = (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs); setTouched({ title: true, text: true })
    if (Object.keys(errs).length) return
    onSubmit({ title: values.title.trim(), text: values.text.trim() })
    setValues(empty); setTouched({}); setErrors({})
  }

  return (
    <form className="note-form" onSubmit={submit} noValidate>
      <label>Judul catatan
        <input name="title" value={values.title} onChange={change} onBlur={blur} aria-invalid={!!(touched.title && errors.title)} />
        {touched.title && errors.title && <small className="field-error">{errors.title}</small>}
      </label>
      <label>Isi catatan
        <textarea name="text" rows="4" value={values.text} onChange={change} onBlur={blur} aria-invalid={!!(touched.text && errors.text)} />
        {touched.text && errors.text && <small className="field-error">{errors.text}</small>}
      </label>
      <button className="btn btn-primary" type="submit">Simpan catatan</button>
    </form>
  )
}

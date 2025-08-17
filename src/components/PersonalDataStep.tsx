import { useFormField } from '../hooks/useForm'
import type { FormState } from '../types/formTypes'

export function PersonalDataStep({
  data,
  updateData,
  nextStep,
}: Readonly<{
  data: FormState['personalData']
  updateData: (data: Partial<FormState['personalData']>) => void
  nextStep: () => void
}>) {
  const firstName = useFormField(data.firstName, [
    value => (!value ? 'Nome é obrigatório' : null),
  ])
  const lastName = useFormField(data.lastName)
  const email = useFormField(data.email, [
    value => (!value ? 'Email é obrigatório' : null),
    value => (!value.includes('@') ? 'Email inválido' : null),
  ])
  const phone = useFormField(data.phone)

  const handleNext = () => {
    const isValid = [firstName, email].every(field => {
      if (field.touched) return field.isValid
      field.onBlur()
      return field.isValid
    })

    if (isValid) {
      updateData({
        firstName: firstName.value,
        lastName: lastName.value,
        email: email.value,
        phone: phone.value,
      })
      nextStep()
    }
  }

  return (
    <div className="form-step">
      <h2>Dados Pessoais</h2>

      <div className="form-group">
        <label htmlFor="firstName">Nome*</label>
        <input
          type="text"
          value={firstName.value}
          onChange={firstName.onChange}
          onBlur={firstName.onBlur}
        />
        {firstName.error && <span className="error">{firstName.error}</span>}

        <label htmlFor="lastName">Sobrenome</label>
        <input
          type="text"
          value={lastName.value}
          onChange={lastName.onChange}
          onBlur={lastName.onBlur}
        />
        {lastName.error && <span className="error">{lastName.error}</span>}

        <label htmlFor="email">Email*</label>
        <input
          type="text"
          value={email.value}
          onChange={email.onChange}
          onBlur={email.onBlur}
        />
        {email.error && <span className="error">{email.error}</span>}

        <label htmlFor="phone">Telefone</label>
        <input
          id="phone"
          type="text"
          value={phone.value}
          onChange={phone.onChange}
          onBlur={phone.onBlur}
        />
        {phone.error && <span className="error">{phone.error}</span>}
      </div>

      <button type="button" onClick={handleNext}>
        Próximo
      </button>
    </div>
  )
}

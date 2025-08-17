import type { FormState } from '../types/formTypes'

export function AddressStep({
  data,
  updateData,
  nextStep,
  prevStep,
}: Readonly<{
  data: FormState['address']
  updateData: (data: Partial<FormState['address']>) => void
  nextStep: () => void
  prevStep: () => void
}>) {
  return (
    <div className="form-step">
      <h2>Endereço</h2>
      <div className="form-group">
        <label htmlFor="street">Rua</label>
        <input
          type="text"
          value={data.street || ''}
          onChange={e => updateData({ street: e.target.value })}
        />
        <label htmlFor="city">Cidade</label>
        <input
          type="text"
          value={data.city || ''}
          onChange={e => updateData({ city: e.target.value })}
        />
        <label htmlFor="state">Estado</label>
        <input
          type="text"
          value={data.state || ''}
          onChange={e => updateData({ state: e.target.value })}
        />
        <label htmlFor="zipCode">CEP</label>
        <input
          type="text"
          value={data.zipCode || ''}
          onChange={e => updateData({ zipCode: e.target.value })}
        />
      </div>
      <button type="button" onClick={prevStep}>
        Voltar
      </button>
      <button type="button" onClick={nextStep}>
        Próximo
      </button>
    </div>
  )
}

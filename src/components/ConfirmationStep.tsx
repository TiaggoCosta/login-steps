import type { FormState } from '../types/formTypes'

export function ConfirmationStep({
  formData,
  prevStep,
  submitForm,
}: Readonly<{
  formData: FormState
  prevStep: () => void
  submitForm: (e: React.FormEvent) => void
}>) {
  return (
    <div className="form-step">
      <h2>Confirmação</h2>

      <div className="confirmation-data">
        <h3>Dados Pessoais</h3>
        <p>
          Nome: {formData.personalData.firstName}{' '}
          {formData.personalData.lastName}
        </p>
        <p>Email: {formData.personalData.email}</p>
        <p>Telefone: {formData.personalData.phone}</p>

        <h3>Endereço</h3>
        <p>Rua: {formData.address.street}</p>
        <p>Cidade: {formData.address.city}</p>
        <p>Estado: {formData.address.state}</p>
        <p>CEP: {formData.address.zipCode}</p>
      </div>

      <div className="form-actions">
        <button type="button" onClick={prevStep}>
          Voltar
        </button>
        <button type="submit" onClick={submitForm}>
          Confirmar Cadastro
        </button>
      </div>
    </div>
  )
}

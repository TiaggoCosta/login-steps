import React, { useReducer } from 'react'
import { formReducer, initialState } from './reducers/formReducer'
import { FormProgress } from './components/FormProgress'
import { PersonalDataStep } from './components/PersonalDataStep'
import { AddressStep } from './components/AddressStep'
import { ConfirmationStep } from './components/ConfirmationStep'
import './App.css'
import type { FormState } from './types/formTypes'

export function App() {
  const [state, dispatch] = useReducer(formReducer, initialState)

  const nextStep = () => dispatch({ type: 'NEXT_STEP' })
  const prevStep = () => dispatch({ type: 'PREV_STEP' })

  const updatePersonalData = (data: Partial<FormState['personalData']>) => {
    dispatch({ type: 'UPDATE_PERSONAL_DATA', payload: data })
  }

  const updateAddress = (data: Partial<FormState['address']>) => {
    dispatch({ type: 'UPDATE_ADDRESS', payload: data })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', state)
    alert('Cadastro realizado com sucesso!')
  }

  return (
    <div className="form-container">
      <FormProgress currentStep={state.step} />

      <form onSubmit={handleSubmit}>
        {state.step === 1 && (
          <PersonalDataStep
            data={state.personalData}
            updateData={updatePersonalData}
            nextStep={nextStep}
          />
        )}

        {state.step === 2 && (
          <AddressStep
            data={state.address}
            updateData={updateAddress}
            nextStep={nextStep}
            prevStep={prevStep}
          />
        )}

        {state.step === 3 && (
          <ConfirmationStep
            formData={state}
            prevStep={prevStep}
            submitForm={handleSubmit}
          />
        )}
      </form>
    </div>
  )
}

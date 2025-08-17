import React from 'react'

type FormProgressProps = {
  currentStep: number
}

export const FormProgress: React.FC<FormProgressProps> = ({ currentStep }) => {
  const steps = ['Dados Pessoais', 'Endereço', 'Confirmação']

  return (
    <div className="form-progress">
      {steps.map((step, index) => (
        <div
          key={step}
          className={`progress-step ${
            index + 1 === currentStep ? 'active' : ''
          } ${index + 1 < currentStep ? 'completed' : ''}`}
        >
          <div className="step-number">{index + 1}</div>
          <div className="step-title">{step}</div>
        </div>
      ))}
    </div>
  )
}

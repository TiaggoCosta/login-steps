import { useState, type ChangeEvent } from 'react'

type Validator = (value: string) => string | null

export function useFormField(
  initialValue: string = '',
  validators: Validator[] = []
) {
  const [value, setValue] = useState(initialValue)
  const [touched, setTouched] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const validate = () => {
    for (const validator of validators) {
      const error = validator(value)
      if (error) {
        setError(error)
        return false
      }
    }
    setError(null)
    return true
  }

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value)
    if (touched) validate()
  }

  const onBlur = () => {
    setTouched(true)
    validate()
  }

  return {
    value,
    onChange,
    onBlur,
    error,
    touched,
    isValid: !error,
    setValue,
    reset: () => {
      setValue(initialValue)
      setTouched(false)
      setError(null)
    },
  }
}

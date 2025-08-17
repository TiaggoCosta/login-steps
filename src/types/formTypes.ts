export interface FormState {
  step: number
  personalData: {
    firstName: string
    lastName: string
    email: string
    phone: string
  }
  address: {
    street: string
    city: string
    state: string
    zipCode: string
  }
}

export type FormAction =
  | { type: 'NEXT_STEP' }
  | { type: 'PREV_STEP' }
  | {
      type: 'UPDATE_PERSONAL_DATA'
      payload: Partial<FormState['personalData']>
    }
  | { type: 'UPDATE_ADDRESS'; payload: Partial<FormState['address']> }

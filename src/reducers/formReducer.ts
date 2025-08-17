import type { FormState, FormAction } from '../types/formTypes'

export const initialState: FormState = {
  step: 1,
  personalData: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  },
  address: {
    street: '',
    city: '',
    state: '',
    zipCode: '',
  },
}

export function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case 'NEXT_STEP':
      return {
        ...state,
        step: state.step + 1,
      }
    case 'PREV_STEP':
      return {
        ...state,
        step: state.step - 1,
      }
    case 'UPDATE_PERSONAL_DATA':
      return {
        ...state,
        personalData: {
          ...state.personalData,
          ...action.payload,
        },
      }
    case 'UPDATE_ADDRESS':
      return {
        ...state,
        address: {
          ...state.address,
          ...action.payload,
        },
      }
    default:
      return state
  }
}

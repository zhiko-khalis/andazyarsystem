export interface Customer {
  id:        string
  name:      string
  phone:     string | null
  email:     string | null
  address:   string | null
  createdAt: string
}

export type CustomerFormData = {
  name:    string
  phone:   string
  email:   string
  address: string
}

export type CustomerFormErrors = Partial<Record<keyof CustomerFormData, string>>

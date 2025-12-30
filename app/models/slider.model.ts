export interface Slider {
  id: string
  title: string
  position: 'home-hero' | 'home-banner' | 'category' | 'product'
  image: string
  imageMobile?: string
  link?: string
  subtitle?: string
  description?: string
  buttonText?: string
  buttonColor?: string
  textColor?: string
  textAlign: 'left' | 'center' | 'right'
  sortOrder: number
  isActive: boolean
  startDate?: string | Date
  endDate?: string | Date
  createdAt: string | Date
  updatedAt: string | Date
}


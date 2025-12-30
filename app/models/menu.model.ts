export interface Menu {
  id: string
  title: string
  location: 'header' | 'footer' | 'mobile' | 'sidebar'
  link?: string
  linkType: 'internal' | 'external' | 'category' | 'product'
  icon?: string
  image?: string
  sortOrder: number
  isActive: boolean
  openInNewTab: boolean
  parentId?: string
  parent?: Menu
  children?: Menu[]
  createdAt: string | Date
  updatedAt: string | Date
}


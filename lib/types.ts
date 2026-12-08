import type {PortableTextBlock} from '@portabletext/react'

export interface SanityImage {
  _type?: 'image'
  _key?: string
  asset?: {_ref: string; _type?: 'reference'}
  hotspot?: {x: number; y: number; height: number; width: number}
  crop?: {top: number; bottom: number; left: number; right: number}
  alt?: string
}

export interface YouTubeBlock {
  _type: 'youtube'
  _key: string
  url?: string
}

export interface BreakBlock {
  _type: 'breakTag'
  _key: string
  style?: 'break'
}

export type RichTextValue = Array<PortableTextBlock | (SanityImage & {_type: 'image'; _key: string}) | YouTubeBlock | BreakBlock>

export interface QAndA {
  _key: string
  question: string
  answer: string
}

export interface CardItem {
  _key: string
  title?: string
  content?: string
  link?: string
  image?: SanityImage
}

export interface RouteChild {
  _id: string
  name: string
  slug: {current: string}
}

export interface Route {
  _id: string
  _createdAt: string
  _updatedAt: string
  name: string
  slug: {current: string}
  keywords?: string
  isChild?: boolean
  children?: RouteChild[] | null
  image?: SanityImage
  header?: RichTextValue
  content?: RichTextValue
  images?: SanityImage[]
  qAndA?: QAndA[]
  cards?: CardItem[]
}

export interface NavRoute {
  _id: string
  name: string
  slug: {current: string}
  isChild?: boolean
  children?: RouteChild[] | null
  _updatedAt: string
}

export interface ContactInfo {
  name: string
  nameEnglish: string
  phone: string
  mobile: string
  email: string
  fax: string
  address: string
  facebook?: string
  linkedin?: string
  image?: SanityImage
  bio?: RichTextValue
}

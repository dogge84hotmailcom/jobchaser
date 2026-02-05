export type Job = {

id: string
  headline: string
  employer?: {
    name?: string
  }
  workplace_address?: {
    city?: string
  }
  application_deadline?: string
  webpage_url?: string
  logo_url?: string
}
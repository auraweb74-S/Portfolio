import { receiveContact } from '@/lib/contact-delivery'

export async function POST(request: Request) {
  return receiveContact(request)
}

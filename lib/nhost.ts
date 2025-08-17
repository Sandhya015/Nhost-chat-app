import { NhostClient } from '@nhost/nextjs'

const backendUrl = process.env.NEXT_PUBLIC_NHOST_BACKEND_URL
if (!backendUrl) throw new Error('NEXT_PUBLIC_NHOST_BACKEND_URL is not defined')

const nhost = new NhostClient({ backendUrl })

export default nhost
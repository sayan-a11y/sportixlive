import Mux from '@mux/mux-node'

const tokenId = process.env.MUX_TOKEN_ID || ''
const tokenSecret = process.env.MUX_TOKEN_SECRET || ''

if (!tokenId || !tokenSecret) {
  console.error('Mux configuration is incomplete!')
}

const mux = new Mux({
  tokenId,
  tokenSecret,
})

export const muxClient = mux.video

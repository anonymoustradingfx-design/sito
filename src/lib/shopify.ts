const DOMAIN = import.meta.env.VITE_SHOPIFY_DOMAIN as string
const TOKEN = import.meta.env.VITE_SHOPIFY_TOKEN as string

async function storefrontFetch<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const res = await fetch(`https://${DOMAIN}/api/2024-01/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  })
  const json = await res.json()
  if (json.errors?.length) throw new Error(json.errors[0].message)
  return json.data
}

export async function getVariantId(handle: string): Promise<string | null> {
  const data = await storefrontFetch<any>(
    `query($handle: String!) {
      product(handle: $handle) {
        variants(first: 1) { edges { node { id } } }
      }
    }`,
    { handle },
  )
  return data?.product?.variants?.edges?.[0]?.node?.id ?? null
}

export interface CartAttribute {
  key: string
  value: string
}

export async function createCheckout(
  variantId: string,
  attributes: CartAttribute[],
): Promise<string> {
  const data = await storefrontFetch<any>(
    `mutation($input: CartInput!) {
      cartCreate(input: $input) {
        cart { checkoutUrl }
        userErrors { field message }
      }
    }`,
    {
      input: {
        lines: [{ merchandiseId: variantId, quantity: 1, attributes }],
      },
    },
  )
  const errors = data?.cartCreate?.userErrors
  if (errors?.length) throw new Error(errors[0].message)
  const url = data?.cartCreate?.cart?.checkoutUrl
  if (!url) throw new Error('Checkout URL non ricevuto da Shopify')
  return url
}

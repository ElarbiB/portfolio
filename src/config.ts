import { getRequestConfig } from "next-intl/server"

export default getRequestConfig(async () => ({
  locale: "fr",
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  messages: (await import("../messages/fr.json")).default as any,
}))

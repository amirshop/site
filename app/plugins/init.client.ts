export default defineNuxtPlugin(async () => {
  const { fetchSettings } = useSettings()
  const { fetchAllMenus } = useMenus()

  // Fetch initial data
  await Promise.all([
    fetchSettings(),
    fetchAllMenus()
  ])
})


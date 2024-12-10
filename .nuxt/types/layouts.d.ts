import type { ComputedRef, MaybeRef } from 'vue'
export type LayoutKey = "backoffice" | "components-default-layout-with-horizontal-nav" | "components-default-layout-with-vertical-nav" | "components-footer" | "components-nav-bar-notifications" | "components-nav-search-bar" | "components-navbar-shortcuts" | "components-navbar-theme-switcher" | "components-user-profile" | "default" | "error"
declare module "../../node_modules/.pnpm/nuxt@3.12.4_@parcel+watcher@2.5.0_@types+node@22.0.0_eslint@8.57.0_idb-keyval@6.2.1_ioredis@5_g45sy5hbyhascfau5nz2em7imu/node_modules/nuxt/dist/pages/runtime/composables" {
  interface PageMeta {
    layout?: MaybeRef<LayoutKey | false> | ComputedRef<LayoutKey | false>
  }
}
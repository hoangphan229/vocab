import { createRootRoute, Outlet } from '@tanstack/react-router'
import { Header } from '../components/Header'

export const rootRoute = createRootRoute({
  component: () => (
    <>
      <Header />
      <Outlet />
    </>
  ),
})

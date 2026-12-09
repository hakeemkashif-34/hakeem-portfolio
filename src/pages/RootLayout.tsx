import { Outlet, ScrollRestoration } from 'react-router'

/** Wraps every route. New pages open at the top; back and forward restore the scroll position. */
function RootLayout() {
  return (
    <>
      <Outlet />
      <ScrollRestoration />
    </>
  )
}

export default RootLayout

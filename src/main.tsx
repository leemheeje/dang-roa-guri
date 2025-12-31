import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {createHashRouter, RouterProvider} from 'react-router-dom'
import {ModalProvider} from '@/contexts/ModalContext'
import {PATHS} from '@/routes/paths'
import {GlobalStyle} from '@/styles'
import Authentication from '@/pages/authentication'
import ItemList from '@/pages/main/ItemList'
import ItemDetail from '@/pages/main/ItemDetail'
import NotFound from '@/404'
import '@/assets/scss/reset.scss'

const router = createHashRouter([
  {
    path: PATHS['AUTHENTICATION'],
    element: <Authentication />
  },
  {
    path: PATHS['MAIN'],
    children: [
      {index: true, element: <ItemList />},
      {path: ':id', element: <ItemDetail />}
    ]
  },
  {
    path: '*',
    element: <NotFound />
  }
])

createRoot(document.getElementById('root')! as HTMLElement).render(
  <ModalProvider>
    <StrictMode>
      <GlobalStyle />
      <RouterProvider router={router} />
    </StrictMode>
  </ModalProvider>
)

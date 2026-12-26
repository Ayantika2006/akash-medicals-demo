import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { CounterQr } from './components/owner/CounterQr'
import { DetailsEditor } from './components/owner/DetailsEditor'
import { OwnerOverview } from './components/owner/OwnerOverview'
import { StockManagement } from './components/owner/StockManagement'
import { UploadHistory } from './components/owner/UploadHistory'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { OwnerPage } from './pages/OwnerPage'
import { PharmacyDetailsPage } from './pages/PharmacyDetailsPage'
import { StockPage } from './pages/StockPage'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/pharmacy-details" element={<PharmacyDetailsPage />} />
          <Route path="/stock" element={<StockPage />} />
          <Route path="/owner" element={<OwnerPage />}>
            <Route index element={<OwnerOverview />} />
            <Route path="stock" element={<StockManagement />} />
            <Route path="details" element={<DetailsEditor />} />
            <Route path="history" element={<UploadHistory />} />
            <Route path="qr" element={<CounterQr />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

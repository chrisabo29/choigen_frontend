import { lazy, Suspense } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import PagePlaceholder from '../components/common/PagePlaceholder.jsx'
import MainLayout from '../layouts/MainLayout.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'
import { companyPages, supportPages } from './informationRoutes.js'

const AuthLayout = lazy(() => import('../layouts/AuthLayout.jsx'))
const AboutPage = lazy(() => import('../pages/information/AboutPage.jsx'))
const InformationPage = lazy(() => import('../pages/information/InformationPage.jsx'))
const LoginPage = lazy(() => import('../pages/auth/LoginPage.jsx'))
const RegisterPage = lazy(() => import('../pages/auth/RegisterPage.jsx'))
const ForgotPasswordPage = lazy(() => import('../pages/auth/ForgotPasswordPage.jsx'))
const ComparePage = lazy(() => import('../pages/comparison/ComparePage.jsx'))
const HistoryPage = lazy(() => import('../pages/history/HistoryPage.jsx'))
const HistoryDetailPage = lazy(() => import('../pages/history/HistoryDetailPage.jsx'))
const HomePage = lazy(() => import('../pages/home/HomePage.jsx'))
const ProductDetailPage = lazy(() => import('../pages/products/ProductDetailPage.jsx'))
const CatalogPage = lazy(() => import('../pages/products/CatalogPage.jsx'))
const ProfilePage = lazy(() => import('../pages/profile/ProfilePage.jsx'))
const DecisionPage = lazy(() => import('../pages/recommendation/DecisionPage.jsx'))

export default function AppRoutes() {
  return (
    <Suspense fallback={<p className="ui-status" role="status">Đang tải trang…</p>}>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="forgot-password" element={<ForgotPasswordPage />} />
        </Route>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          {[...supportPages, ...companyPages].map(({ id, path, label }) => (
            <Route key={id} path={path} element={id === 'about' ? <AboutPage />
              : <InformationPage key={id} page={id} title={label} />} />
          ))}
          <Route path="products" element={<CatalogPage />} />
          <Route path="products/:id" element={<ProductDetailPage />} />
          <Route path="compare/select" element={<CatalogPage />} />
          <Route path="compare" element={<ComparePage />} />
          <Route path="recommendation" element={<DecisionPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="history" element={<HistoryPage />} />
            <Route path="history/:id" element={<HistoryDetailPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
          <Route path="*" element={
            <PagePlaceholder title="Không tìm thấy trang">
              <Link to="/">Về trang chủ</Link>
            </PagePlaceholder>
          } />
        </Route>
      </Routes>
    </Suspense>
  )
}

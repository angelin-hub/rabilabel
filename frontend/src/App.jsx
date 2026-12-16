import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import CartPage from "@/pages/CartPage";
import OrdersPage from "@/pages/OrdersPage";
import HomePage from "@/pages/HomePage";
import ShopPage from "@/pages/ShopPage";
import ProductDetailPage from "@/pages/ProductDetailPage";
import GalleryPage from "@/pages/GalleryPage";
import VideosPage from "@/pages/VideosPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import AdminLoginPage from "@/pages/AdminLoginPage";
import AdminLayout from "@/components/admin/AdminLayout";
import RequireAdmin from "@/components/admin/RequireAdmin";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";
import AdminProductsClient from "@/components/admin/AdminProductsClient";
import ProductNewForm from "@/components/admin/ProductNewForm";
import ProductEditPageClient from "@/components/admin/ProductEditPageClient";
import AdminGalleryClient from "@/components/admin/AdminGalleryClient";
import AdminVideosClient from "@/components/admin/AdminVideosClient";
import AdminOrdersClient from "@/components/admin/AdminOrdersClient";
import AdminEnquiriesClient from "@/components/admin/AdminEnquiriesClient";
import AdminReviewsClient from "@/components/admin/AdminReviewsClient";
import AdminBrandClient from "@/components/admin/AdminBrandClient";
import AdminNotificationsClient from "@/components/admin/AdminNotificationsClient";

function AdminProtected({ children }) {
  return (
    <AdminLayout>
      <RequireAdmin>{children}</RequireAdmin>
    </AdminLayout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <CartProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/shop/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/videos" element={<VideosPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route
            path="/admin/login"
            element={
              <AdminLayout>
                <AdminLoginPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminProtected>
                <AdminDashboardClient />
              </AdminProtected>
            }
          />
          <Route
            path="/admin/products"
            element={
              <AdminProtected>
                <AdminProductsClient />
              </AdminProtected>
            }
          />
          <Route
            path="/admin/products/new"
            element={
              <AdminProtected>
                <div className="max-w-3xl">
                  <h1 className="font-display text-3xl font-bold text-charcoal mb-6">
                    Add New Product
                  </h1>
                  <ProductNewForm />
                </div>
              </AdminProtected>
            }
          />
          <Route
            path="/admin/products/:id"
            element={
              <AdminProtected>
                <ProductEditPageClient />
              </AdminProtected>
            }
          />
          <Route
            path="/admin/gallery"
            element={
              <AdminProtected>
                <AdminGalleryClient />
              </AdminProtected>
            }
          />
          <Route
            path="/admin/videos"
            element={
              <AdminProtected>
                <AdminVideosClient />
              </AdminProtected>
            }
          />
          <Route
            path="/admin/orders"
            element={
              <AdminProtected>
                <AdminOrdersClient />
              </AdminProtected>
            }
          />
          <Route
            path="/admin/enquiries"
            element={
              <AdminProtected>
                <AdminEnquiriesClient />
              </AdminProtected>
            }
          />
          <Route
            path="/admin/reviews"
            element={
              <AdminProtected>
                <AdminReviewsClient />
              </AdminProtected>
            }
          />
          <Route
            path="/admin/brand"
            element={
              <AdminProtected>
                <AdminBrandClient />
              </AdminProtected>
            }
          />
          <Route
            path="/admin/notifications"
            element={
              <AdminProtected>
                <AdminNotificationsClient />
              </AdminProtected>
            }
          />
        </Routes>

        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#fff",
              color: "#2d2d2d",
              borderRadius: "12px",
              border: "1px solid #ffb3cf",
              fontFamily: "Inter, sans-serif",
            },
            success: {
              iconTheme: { primary: "#f9a8c9", secondary: "#fff" },
            },
          }}
        />
        </CartProvider>
      </BrowserRouter>
    </AuthProvider>
  );
}

# from django.urls import include, path
# from rest_framework.routers import DefaultRouter

# from .views import (
#     AboutView,
#     AdminDashboardView,
#     CartViewSet,
#     CategoryViewSet,
#     CheckoutView,
#     HomeContentView,
#     OrderViewSet,
#     ProductViewSet,
#     RegisterView,
#     UserDashboardView,
#     WishlistViewSet,
#     OrderTrackingView, 
#     GoogleLoginView, GoogleLoginCallbackView
# )

# router = DefaultRouter()
# router.register('categories', CategoryViewSet, basename='category')
# router.register('products', ProductViewSet, basename='product')
# router.register('cart', CartViewSet, basename='cart')
# router.register('wishlist', WishlistViewSet, basename='wishlist')
# router.register('orders', OrderViewSet, basename='order')

# urlpatterns = [
#     path('', include(router.urls)),
#     path('home/', HomeContentView.as_view(), name='home-content'),
#     path('about/', AboutView.as_view(), name='about'),
#     path('checkout/', CheckoutView.as_view(), name='checkout'),
#     path('dashboard/user/', UserDashboardView.as_view(), name='user-dashboard'),
#     path('dashboard/admin/', AdminDashboardView.as_view(), name='admin-dashboard'),
#     path('auth/register/', RegisterView.as_view(), name='register'),
#     path('orders/<int:order_id>/track/', OrderTrackingView.as_view()),
#     path("auth/google/", GoogleLoginView.as_view(), name="google-login"),
#     path("auth/google/callback/", GoogleLoginCallbackView.as_view(), name="google-callback"),

#     # existing URLs
#     path('', include(router.urls)),
#     path('home/', HomeContentView.as_view()),
#     path('auth/register/', RegisterView.as_view()),
    
# ]

# from django.urls import include, path
# from rest_framework.routers import DefaultRouter

# from .views import (
#     AboutView,
#     AdminDashboardView,
#     CartViewSet,
#     CategoryViewSet,
#     CheckoutView,
#     HomeContentView,
#     OrderViewSet,
#     ProductViewSet,
#     RegisterView,
#     UserDashboardView,
#     WishlistViewSet,
#     OrderTrackingView, 
#     GoogleLoginView,
#     GoogleLoginCallbackView,
# )

# router = DefaultRouter()
# router.register('categories', CategoryViewSet, basename='category')
# router.register('products', ProductViewSet, basename='product')
# router.register('cart', CartViewSet, basename='cart')
# router.register('wishlist', WishlistViewSet, basename='wishlist')
# router.register('orders', OrderViewSet, basename='order')

# urlpatterns = [
#     # DRF Router URLs
#     path('', include(router.urls)),

#     # Pages
#     path('home/', HomeContentView.as_view(), name='home-content'),
#     path('about/', AboutView.as_view(), name='about'),
#     path('checkout/', CheckoutView.as_view(), name='checkout'),
#     path('dashboard/user/', UserDashboardView.as_view(), name='user-dashboard'),
#     path('dashboard/admin/', AdminDashboardView.as_view(), name='admin-dashboard'),

#     # Auth
#     path('auth/register/', RegisterView.as_view(), name='register'),

#     # Orders
#     path('orders/<int:order_id>/track/', OrderTrackingView.as_view()),

#     # Google Login for React frontend
#     # Google login endpoint
#     path('auth/google-login/', GoogleLoginAPIView.as_view(), name='google-login'),

#     path("auth/google/callback/", GoogleLoginCallbackView.as_view(), name="google-callback"),

# ]

from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    AboutView,
    AdminDashboardView,
    CartViewSet,
    CategoryViewSet,
    CheckoutView,
    HomeContentView,
    OrderViewSet,
    ProductViewSet,
    RegisterView,
    UserDashboardView,
    WishlistViewSet,
    OrderTrackingView,
    GoogleLoginAPIView,
    ProductReviewViewSet
)

router = DefaultRouter()
router.register('categories', CategoryViewSet, basename='category')
router.register('products', ProductViewSet, basename='product')
router.register('cart', CartViewSet, basename='cart')
router.register('wishlist', WishlistViewSet, basename='wishlist')
router.register('orders', OrderViewSet, basename='order')
router.register(r'product-reviews', ProductReviewViewSet, basename='product-review')
urlpatterns = [
    # DRF Router URLs
    path('', include(router.urls)),

    # Pages
    path('home/', HomeContentView.as_view(), name='home-content'),
    path('about/', AboutView.as_view(), name='about'),
    path('checkout/', CheckoutView.as_view(), name='checkout'),
    path('dashboard/user/', UserDashboardView.as_view(), name='user-dashboard'),
    path('dashboard/admin/', AdminDashboardView.as_view(), name='admin-dashboard'),


    # Auth
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('auth/google-login/', GoogleLoginAPIView.as_view(), name='google-login'),

    # Orders
    path('orders/<int:order_id>/track/', OrderTrackingView.as_view(), name='order-tracking'),
]

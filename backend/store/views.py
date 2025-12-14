import uuid
from decimal import Decimal

from django.db.models import Count, Sum
from django.db.models import Avg, Count
from rest_framework import filters, status, viewsets,permissions
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny, IsAdminUser, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from .models import CartItem, Category, Order, OrderItem, Product, WishlistItem,ProductReview
from .permissions import IsAdminOrReadOnly
from .serializers import (
    CartItemSerializer,
    CategorySerializer,
    CheckoutSerializer,
    OrderSerializer,
    ProductSerializer,
    RegisterSerializer,
    UserProfileSerializer,
    WishlistItemSerializer,
    ProductReviewSerializer
)


# class RegisterView(APIView):
#     permission_classes = [AllowAny]

#     def post(self, request):
#         serializer = RegisterSerializer(data=request.data)
#         serializer.is_valid(raise_exception=True)
#         user = serializer.save()
#         return Response(UserProfileSerializer(user).data, status=status.HTTP_201_CREATED)

class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        # ✅ Return access & refresh tokens if you want auto-login
        from rest_framework_simplejwt.tokens import RefreshToken
        refresh = RefreshToken.for_user(user)
        return Response({
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'user': UserProfileSerializer(user).data
        }, status=status.HTTP_201_CREATED)

class CategoryViewSet(viewsets.ModelViewSet):
    serializer_class = CategorySerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'description']
    ordering_fields = ['name', 'created_at']

    def get_queryset(self):
        return Category.objects.annotate(product_count=Count('products')).order_by('name')


# class ProductViewSet(viewsets.ModelViewSet):
#     serializer_class = ProductSerializer
#     permission_classes = [IsAdminOrReadOnly]
#     filter_backends = [
#         filters.SearchFilter,
#         filters.OrderingFilter,
#     ]
#     search_fields = ['name', 'short_description', 'description', 'category__name']
#     ordering_fields = ['name', 'price', 'created_at']

#     def get_queryset(self):
#         if self.request.user and self.request.user.is_staff:
#             queryset = Product.objects.all()
#         else:
#             queryset = Product.objects.filter(is_active=True)
#         queryset = queryset.annotate(
#             average_rating=Avg("reviews__rating"),
#             review_count=Count("reviews")
#         )
#         category_slug = self.request.query_params.get('category')
#         if category_slug:
#             queryset = queryset.filter(category__slug=category_slug)
#         featured = self.request.query_params.get('featured')
#         if featured:
#             queryset = queryset.filter(is_featured=featured.lower() == 'true')
#                 rating = self.request.query_params.get('rating')
#         if rating:
#             queryset = queryset.filter(average_rating__gte=float(rating))

#         return queryset

class ProductViewSet(viewsets.ModelViewSet):
    serializer_class = ProductSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]

    search_fields = ['name', 'short_description', 'description', 'category__name']
    ordering_fields = ['name', 'price', 'created_at']
    def get_queryset(self):
        queryset = Product.objects.all() if self.request.user.is_staff else Product.objects.filter(is_active=True)
        queryset = queryset.annotate(
            average_rating=Avg("reviews__rating"),
            review_count=Count("reviews")
        )
        category_slug = self.request.query_params.get('category')
        if category_slug:
            queryset = queryset.filter(category__slug=category_slug)
        featured = self.request.query_params.get('featured')
        if featured:
            queryset = queryset.filter(is_featured=featured.lower() == 'true')
        rating = self.request.query_params.get('rating')
        if rating:
            queryset = queryset.filter(average_rating__gte=float(rating))
        return queryset
    
class CartViewSet(viewsets.ModelViewSet):
    serializer_class = CartItemSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            CartItem.objects.filter(user=self.request.user)
            .select_related('product', 'product__category')
            .order_by('-created_at')
        )

    def perform_create(self, serializer):
        product = serializer.validated_data['product']
        quantity = serializer.validated_data.get('quantity', 1)
        cart_item, created = CartItem.objects.get_or_create(
            user=self.request.user,
            product=product,
            defaults={'quantity': quantity},
        )
        if not created:
            cart_item.quantity += quantity
            cart_item.save(update_fields=['quantity', 'updated_at'])
        return cart_item

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        cart_item = self.perform_create(serializer)
        output_serializer = self.get_serializer(cart_item)
        return Response(output_serializer.data, status=status.HTTP_201_CREATED)

    @action(detail=False, methods=['post'])
    def clear(self, request):
        self.get_queryset().delete()
        return Response({'detail': 'Cart cleared.'})

    @action(detail=False, methods=['get'])
    def summary(self, request):
        items_qs = self.get_queryset()
        items = list(items_qs)
        total_items = sum(item.quantity for item in items)
        total_amount = sum((item.subtotal for item in items), Decimal('0.00'))
        return Response(
            {
                'items': self.get_serializer(items, many=True).data,
                'total_items': total_items,
                'total_amount': total_amount,
            }
        )

    def update(self, request, *args, **kwargs):
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        updated_instance = serializer.save(user=request.user)
        if updated_instance.quantity == 0:
            updated_instance.delete()
            return Response(status=status.HTTP_204_NO_CONTENT)
        return Response(self.get_serializer(updated_instance).data)

    def partial_update(self, request, *args, **kwargs):
        kwargs['partial'] = True
        return self.update(request, *args, **kwargs)

class WishlistViewSet(viewsets.ModelViewSet):
    serializer_class = WishlistItemSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            WishlistItem.objects.filter(user=self.request.user)
            .select_related('product', 'product__category')
            .order_by('-created_at')
        )

    def perform_create(self, serializer):
        wishlist_item, _ = WishlistItem.objects.get_or_create(
            user=self.request.user,
            product=serializer.validated_data['product'],
        )
        return wishlist_item

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        wishlist_item = self.perform_create(serializer)
        output_serializer = self.get_serializer(wishlist_item)
        return Response(output_serializer.data, status=status.HTTP_201_CREATED)


class OrderViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = (
            Order.objects.select_related('user')
            .prefetch_related('items__product', 'items__product__category')
            .order_by('-created_at')
        )
        if self.request.user.is_staff:
            return queryset
        return queryset.filter(user=self.request.user)


class CheckoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = CheckoutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        cart_items = CartItem.objects.filter(user=request.user).select_related('product')
        if not cart_items.exists():
            return Response({'detail': 'Cart is empty.'}, status=status.HTTP_400_BAD_REQUEST)

        total_amount = sum(item.subtotal for item in cart_items)

        order = Order.objects.create(
            user=request.user,
            total_amount=total_amount,
            payment_method=serializer.validated_data['payment_method'],
            shipping_address=serializer.validated_data.get('shipping_address', ''),
            billing_address=serializer.validated_data.get('billing_address', ''),
            payment_reference=str(uuid.uuid4()),
            status='pending',
        )
         

        order_items = [
            OrderItem(
                order=order,
                product=item.product,
                quantity=item.quantity,
                price=item.product.price,
            )
            for item in cart_items
        ]
        OrderItem.objects.bulk_create(order_items)
        cart_items.delete()

        return Response(OrderSerializer(order, context={'request': request}).data, status=status.HTTP_201_CREATED)


class HomeContentView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        featured_products = Product.objects.filter(is_featured=True, is_active=True)[:8]
        categories = Category.objects.annotate(product_count=Count('products')).order_by('name')[:5]
        # data = {
        #     'logoUrl': 'https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=200&q=80',
        #     'bannerImageUrl': 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1800&q=80',
        #     'headline': 'Glow Naturally with Lumière Cosmetics',
        #     'subtitle': 'Clean, cruelty-free skincare and beauty essentials crafted for every skin tone.',
        #     'ctaText': 'Shop Now',
        #     'ctaLink': '/products',
        #     'searchPlaceholder': 'Search for skin, hair, makeup & more...',
        #     'shortDescription': 'Discover luxurious, eco-friendly beauty inspired by botanicals and backed by science.'
        #     'featuredProducts': ProductSerializer(featured_products, many=True, context={'request': request}).data,
        #     'topCategories': CategorySerializer(categories, many=True).data,
        # }
        # return Response(data)

class HomeContentView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        featured_products = Product.objects.filter(is_featured=True, is_active=True)[:8]
        categories = Category.objects.annotate(product_count=Count('products')).order_by('name')[:5]

        data = {
            'logoUrl': 'https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=200&q=80',
            'bannerImageUrl': 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1800&q=80',
            'headline': 'Glow Naturally with Lumière Cosmetics',
            'subtitle': 'Clean, cruelty-free skincare and beauty essentials crafted for every skin tone.',
            'ctaText': 'Shop Now',
            'ctaLink': '/products',
            'searchPlaceholder': 'Search for skin, hair, makeup & more...',
            'shortDescription': 'Discover luxurious, eco-friendly beauty inspired by botanicals and backed by science.',
            'featuredProducts': ProductSerializer(
                featured_products, many=True, context={'request': request}
            ).data,
            'topCategories': CategorySerializer(categories, many=True).data,
        }

        return Response(data)

class AboutView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        data = {
            'companyHistory': (
                'Founded in 2012, Lumière Cosmetics began with a mission to create inclusive, toxin-free beauty products '
                'that celebrate every individual’s natural glow. From a small artisan lab to a global community, we remain '
                'committed to mindful formulations and ethical sourcing.'
            ),
            'mission': 'To empower every person to feel confident in their own skin through thoughtful, sustainable beauty.',
            'vision': 'To set a new standard for clean cosmetics that blend luxury with responsibility.',
            'values': [
                'Cruelty-free testing',
                'Eco-conscious packaging',
                'Inclusive shade ranges',
                'Dermatologist-tested ingredients',
            ],
        }
        return Response(data)


# class UserDashboardView(APIView):
#     permission_classes = [IsAuthenticated]

#     def get(self, request):
#         orders = request.user.orders.count()
#         recently_ordered = Order.objects.filter(user=request.user).order_by('-created_at')[:5]
#         wishlist_count = request.user.wishlist_items.count()
#         cart_count = request.user.cart_items.count()
#         data = {
#             'profile': UserProfileSerializer(request.user).data,
#             'stats': {
#                 'totalOrders': orders,
#                 'wishlistCount': wishlist_count,
#                 'cartItems': cart_count,
#             },
#             'recentOrders': OrderSerializer(
#                 recently_ordered, many=True, context={'request': request}
#             ).data,
#         }
#         return Response(data)
class UserDashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        orders = request.user.orders.count()
        recently_ordered = (
            Order.objects.filter(user=request.user)
            .prefetch_related('items__product')
            .order_by('-created_at')[:5]
        )
        wishlist_count = request.user.wishlist_items.count()
        cart_count = request.user.cart_items.count()
        data = {
            'profile': UserProfileSerializer(request.user).data,
            'stats': {
                'totalOrders': orders,
                'wishlistCount': wishlist_count,
                'cartItems': cart_count,
            },
            'recentOrders': OrderSerializer(recently_ordered, many=True, context={'request': request}).data,
        }
        return Response(data)

class OrderTrackingView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, order_id):
        try:
            order = Order.objects.prefetch_related('items__product').get(id=order_id, user=request.user)
        except Order.DoesNotExist:
            return Response({'detail': 'Order not found.'}, status=status.HTTP_404_NOT_FOUND)
        return Response(OrderSerializer(order, context={'request': request}).data)

class AdminDashboardView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        total_products = Product.objects.count()
        total_categories = Category.objects.count()
        total_orders = Order.objects.count()
        total_revenue = Order.objects.aggregate(total=Sum('total_amount'))['total'] or Decimal('0.00')
        recent_orders = Order.objects.select_related('user').order_by('-created_at')[:10]
        data = {
            'metrics': {
                'products': total_products,
                'categories': total_categories,
                'orders': total_orders,
                'revenue': total_revenue,
            },
            'recentOrders': OrderSerializer(
                recent_orders, many=True, context={'request': request}
            ).data,
        }
        return Response(data)

# import requests
# from django.conf import settings
# from django.shortcuts import redirect
# from django.contrib.auth import get_user_model
# from rest_framework.views import APIView
# from rest_framework.response import Response
# from rest_framework_simplejwt.tokens import RefreshToken

# User = get_user_model()

# class GoogleLoginView(APIView):
#     def get(self, request):
#         google_auth_url = (
#             "https://accounts.google.com/o/oauth2/v2/auth?"
#             f"client_id={settings.SOCIAL_AUTH_GOOGLE_OAUTH2_KEY}"
#             "&response_type=code"
#             "&redirect_uri=http://localhost:8000/auth/google/callback/"
#             "&scope=profile email"
#         )
#         return redirect(google_auth_url)


# class GoogleLoginCallbackView(APIView):
#     def get(self, request):
#         code = request.GET.get("code")

#         # 1. Exchange code for access token
#         token_url = "https://oauth2.googleapis.com/token"
#         data = {
#             "code": code,
#             "client_id": settings.SOCIAL_AUTH_GOOGLE_OAUTH2_KEY,
#             "client_secret": settings.SOCIAL_AUTH_GOOGLE_OAUTH2_SECRET,
#             "redirect_uri": "http://localhost:8000/auth/google/callback/",
#             "grant_type": "authorization_code",
#         }

#         token_res = requests.post(token_url, data=data).json()
#         access_token = token_res.get("access_token")

#         # 2. Fetch Google profile
#         user_info = requests.get(
#             "https://www.googleapis.com/oauth2/v2/userinfo",
#             headers={"Authorization": f"Bearer {access_token}"}
#         ).json()

#         email = user_info["email"]
#         name = user_info.get("name", "Google User")

#         # 3. Create or get user
#         user, created = User.objects.get_or_create(username=email, defaults={
#             "email": email,
#             "first_name": name,
#         })

#         # 4. Generate JWT tokens
#         refresh = RefreshToken.for_user(user)

#         return Response({
#             "access": str(refresh.access_token),
#             "refresh": str(refresh),
#             "user": {
#                 "username": user.username,
#                 "email": user.email,
#                 "name": name,
#             }
#         })
import requests
from django.contrib.auth import get_user_model
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework_simplejwt.tokens import RefreshToken

User = get_user_model()

class GoogleLoginAPIView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        google_token = request.data.get("token")

        if not google_token:
            return Response({"error": "Token missing"}, status=400)

        # Validate token with Google
        google_api = f"https://oauth2.googleapis.com/tokeninfo?id_token={google_token}"
        google_res = requests.get(google_api).json()

        if "email" not in google_res:
            return Response({"error": "Invalid Google token"}, status=400)

        email = google_res["email"]
        name = google_res.get("name", "Google User")

        # Create or get user
        user, _ = User.objects.get_or_create(
            username=email,
            defaults={"email": email, "first_name": name}
        )

        refresh = RefreshToken.for_user(user)

        return Response({
            "access": str(refresh.access_token),
            "refresh": str(refresh),
            "user": {
                "username": user.username,
                "email": user.email,
                "name": user.first_name
            }
        })



class ProductReviewViewSet(viewsets.ModelViewSet):
    serializer_class = ProductReviewSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        product_id = self.request.query_params.get('product')
        qs = ProductReview.objects.all()
        if product_id:
            qs = qs.filter(product_id=product_id)
        return qs

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

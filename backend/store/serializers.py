# from django.contrib.auth import get_user_model
# from django.contrib.auth.password_validation import validate_password
# from rest_framework import serializers
# from django.db import models

# from .models import CartItem, Category, Order, OrderItem, Product, WishlistItem, ProductReview


# class CategorySerializer(serializers.ModelSerializer):
#     product_count = serializers.IntegerField(read_only=True)

#     class Meta:
#         model = Category
#         fields = ['id', 'name', 'slug', 'description', 'product_count']

# # class ProductSerializer(serializers.ModelSerializer):
# #     category = CategorySerializer(read_only=True)
# #     category_id = serializers.PrimaryKeyRelatedField(
# #         queryset=Category.objects.all(), source='category', write_only=True
# #     )
# #     image = serializers.ImageField(required=False, allow_null=True)

# #     # 👉 ADD THIS
# #     image_url = serializers.SerializerMethodField()

# #     class Meta:
# #         model = Product
# #         fields = [
# #             'id',
# #             'name',
# #             'slug',
# #             'short_description',
# #             'description',
# #             'price',
# #              'discount_percent',
# #             'discount_price',
# #             'stock',
# #             'is_active',
# #             'is_featured',
# #             'image',
# #             'image_url',   # 👈 VERY IMPORTANT
# #             'category',
# #             'category_id',
# #             'created_at',
# #             'updated_at',
# #         ]
# #         read_only_fields = ['slug', 'created_at', 'updated_at']

# #     # 👉 This must be inside the class
# #     def get_image_url(self, obj):
# #         request = self.context.get('request')
# #         if obj.image:
# #             return request.build_absolute_uri(obj.image.url)
# #         return None

# # serializers.py
# class ProductReviewSerializer(serializers.ModelSerializer):
#     user = serializers.StringRelatedField(read_only=True) 
#       product_id = serializers.PrimaryKeyRelatedField(
#         queryset=Product.objects.all(),
#         source='product',
#         write_only=True
#     class Meta:
#         model = ProductReview
#         fields = ['id', 'user', 'rating', 'comment', 'created_at']

# class ProductSerializer(serializers.ModelSerializer):
#     category = CategorySerializer(read_only=True)
#     category_id = serializers.PrimaryKeyRelatedField(queryset=Category.objects.all(), source='category', write_only=True)
#     image_url = serializers.SerializerMethodField()
#     average_rating = serializers.SerializerMethodField()
#     reviews = ProductReviewSerializer(many=True, read_only=True)

#     class Meta:
#         model = Product
#         fields = [
#             'id', 'name', 'slug', 'short_description', 'description', 'price', 'discount_price',
#             'stock', 'is_active', 'is_featured', 'image', 'image_url', 'category', 'category_id',
#             'created_at', 'updated_at', 'average_rating', 'reviews',
#         ]

#     def get_image_url(self, obj):
#         request = self.context.get('request')
#         if obj.image:
#             return request.build_absolute_uri(obj.image.url)
#         return None

#     def get_average_rating(self, obj):
#         return obj.reviews.aggregate(avg=models.Avg('rating'))['avg'] or 0

# class WishlistItemSerializer(serializers.ModelSerializer):
#     product = ProductSerializer(read_only=True)
#     product_id = serializers.PrimaryKeyRelatedField(
#         queryset=Product.objects.all(), source='product', write_only=True
#     )

#     class Meta:
#         model = WishlistItem
#         fields = ['id', 'product', 'product_id', 'created_at']


# class CartItemSerializer(serializers.ModelSerializer):
#     product = ProductSerializer(read_only=True)
#     product_id = serializers.PrimaryKeyRelatedField(
#         queryset=Product.objects.all(), source='product', write_only=True
#     )
#     subtotal = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

#     class Meta:
#         model = CartItem
#         fields = ['id', 'product', 'product_id', 'quantity', 'subtotal', 'created_at']

#     def validate_quantity(self, value):
#         if value < 0:
#             raise serializers.ValidationError('Quantity must be zero or greater.')
#         return value

#     def update(self, instance, validated_data):
#         validated_data.pop('product', None)
#         quantity = validated_data.get('quantity', instance.quantity)
#         instance.quantity = quantity
#         instance.save(update_fields=['quantity', 'updated_at'])
#         return instance


# class OrderItemSerializer(serializers.ModelSerializer):
#     product = ProductSerializer(read_only=True)

#     class Meta:
#         model = OrderItem
#         fields = ['id', 'product', 'quantity', 'price']


# class UserProfileSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = get_user_model()
#         fields = ['id', 'username', 'email', 'first_name', 'last_name', 'date_joined', 'is_staff']


# class OrderSerializer(serializers.ModelSerializer):
#     user = UserProfileSerializer(read_only=True)
#     items = OrderItemSerializer(many=True, read_only=True)

#     class Meta:
#         model = Order
#         fields = [
#             'id',
#             'user',
#             'status',
#             'payment_method',
#             'total_amount',
#             'shipping_address',
#             'billing_address',
#             'payment_reference',
#             'created_at',
#             'items',
#         ]
#         read_only_fields = ['status', 'total_amount', 'payment_reference', 'created_at']


# class CheckoutSerializer(serializers.Serializer):
#     payment_method = serializers.ChoiceField(choices=Order.PAYMENT_METHOD_CHOICES)
#     shipping_address = serializers.CharField(required=False, allow_blank=True)
#     billing_address = serializers.CharField(required=False, allow_blank=True)


# class RegisterSerializer(serializers.ModelSerializer):
#     password = serializers.CharField(write_only=True, style={'input_type': 'password'})

#     class Meta:
#         model = get_user_model()
#         fields = ['id', 'username', 'email', 'password', 'first_name', 'last_name']

#     def validate_password(self, value):
#         validate_password(value)
#         return value

#     def create(self, validated_data):
#         password = validated_data.pop('password')
#         user = get_user_model().objects.create(**validated_data)
#         user.set_password(password)
#         user.save()
#         return user
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers
from django.db import models

from .models import CartItem, Category, Order, OrderItem, Product, WishlistItem, ProductReview


class CategorySerializer(serializers.ModelSerializer):
    product_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'product_count']


class ProductReviewSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)
    product_id = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.all(),
        source='product',
        write_only=True
    )

    class Meta:
        model = ProductReview
        fields = ['id', 'user', 'product_id', 'rating', 'comment', 'created_at']


class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(),
        source='category',
        write_only=True
    )
    image_url = serializers.SerializerMethodField()
    average_rating = serializers.SerializerMethodField()
    review_count = serializers.SerializerMethodField()
    reviews = ProductReviewSerializer(many=True, read_only=True)

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'short_description', 'description',
            'price', 'discount_price', 'stock', 'is_active', 'is_featured',
            'image', 'image_url', 'category', 'category_id',
            'created_at', 'updated_at', 'average_rating', 'reviews', 'review_count'
        ]
    def get_category(self, obj):
        return {"id": obj.category.id, "name": obj.category.name, "slug": obj.category.slug}


    def get_image_url(self, obj):
        request = self.context.get('request')
        if obj.image:
            return request.build_absolute_uri(obj.image.url)
        return None

    def get_average_rating(self, obj):
        avg = obj.reviews.aggregate(avg=models.Avg("rating"))['avg'] or 0
        return min(avg, 4.5)  # ✅ max 4.5 stars

    def get_review_count(self, obj):
        return obj.reviews.count()

class WishlistItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    product_id = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.all(),
        source='product',
        write_only=True
    )

    class Meta:
        model = WishlistItem
        fields = ['id', 'product', 'product_id', 'created_at']


class CartItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    product_id = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.all(),
        source='product',
        write_only=True
    )
    subtotal = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model = CartItem
        fields = ['id', 'product', 'product_id', 'quantity', 'subtotal', 'created_at']

    def validate_quantity(self, value):
        if value < 0:
            raise serializers.ValidationError('Quantity must be zero or greater.')
        return value

    def update(self, instance, validated_data):
        validated_data.pop('product', None)
        quantity = validated_data.get('quantity', instance.quantity)
        instance.quantity = quantity
        instance.save(update_fields=['quantity', 'updated_at'])
        return instance


class OrderItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)

    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'quantity', 'price']


class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = get_user_model()
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'date_joined', 'is_staff']


class OrderSerializer(serializers.ModelSerializer):
    user = UserProfileSerializer(read_only=True)
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            'id',
            'user',
            'status',
            'payment_method',
            'total_amount',
            'shipping_address',
            'billing_address',
            'payment_reference',
            'created_at',
            'items',
        ]
        read_only_fields = ['status', 'total_amount', 'payment_reference', 'created_at']


class CheckoutSerializer(serializers.Serializer):
    payment_method = serializers.ChoiceField(choices=Order.PAYMENT_METHOD_CHOICES)
    shipping_address = serializers.CharField(required=False, allow_blank=True)
    billing_address = serializers.CharField(required=False, allow_blank=True)


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, style={'input_type': 'password'})

    class Meta:
        model = get_user_model()
        fields = ['id', 'username', 'email', 'password', 'first_name', 'last_name']

    def validate_password(self, value):
        validate_password(value)
        return value

    def create(self, validated_data):
        password = validated_data.pop('password')
        user = get_user_model().objects.create(**validated_data)
        user.set_password(password)
        user.save()
        return user


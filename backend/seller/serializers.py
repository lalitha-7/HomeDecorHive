
from rest_framework import serializers
from products.models import Product
from orders.models import OrderItem


class SellerProductSerializer(serializers.ModelSerializer):

    class Meta:
        model = Product
        fields = '__all__'
        read_only_fields = ['seller']


class SellerOrderItemSerializer(serializers.ModelSerializer):

    order_id = serializers.IntegerField(
        source='order.id',
        read_only=True
    )

    customer_name = serializers.CharField(
        source='order.user.username',
        read_only=True
    )

    customer_email = serializers.EmailField(
        source='order.user.email',
        read_only=True
    )

    order_date = serializers.DateTimeField(
        source='order.created_at',
        read_only=True
    )

    address = serializers.CharField(
        source='order.address',
        read_only=True
    )

    payment_method = serializers.CharField(
        source='order.payment_method',
        read_only=True
    )

    assembly = serializers.CharField(
        source='order.assembly',
        read_only=True
    )

    class Meta:
        model = OrderItem
        fields = [
            'id',
            'order_id',
            'customer_name',
            'customer_email',
            'order_date',
            'address',
            'payment_method',
            'assembly',
            'product_title',
            'brand',
            'material',
            'imageUrl',
            'price',
            'quantity',
            'status',
        ]
        read_only_fields = [
            'order_id',
            'customer_name',
            'customer_email',
            'order_date',
            'address',
            'payment_method',
            'assembly',
            'product_title',
            'brand',
            'material',
            'imageUrl',
            'price',
            'quantity',
        ]


class SellerOrderStatusSerializer(serializers.ModelSerializer):

    class Meta:
        model = OrderItem
        fields = ['status']

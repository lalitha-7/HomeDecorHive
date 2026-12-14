
from rest_framework import serializers
from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):

    class Meta:
        model = OrderItem
        fields = [
            'id',
            'product',
            'product_title',
            'brand',
            'material',
            'imageUrl',
            'price',
            'quantity',
            'status',
        ]


class OrderSerializer(serializers.ModelSerializer):

    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            'id',
            'payment_method',
            'assembly',
            'address',
            'total_amount',
            'status',
            'is_paid',
            'created_at',
            'items',
        ]

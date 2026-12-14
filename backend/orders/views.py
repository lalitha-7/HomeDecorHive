from decimal import Decimal

from django.db import transaction
from rest_framework.views import APIView
from rest_framework.generics import ListAPIView, RetrieveAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from rest_framework import serializers

from cart.models import Cart, CartItem
from .models import Order, OrderItem
from .serializers import OrderSerializer


class CheckoutSerializer(serializers.Serializer):

    payment_method = serializers.ChoiceField(
        choices=['COD', 'ONLINE']
    )

    assembly = serializers.ChoiceField(
        choices=['SELF', 'ASSISTED']
    )

    address = serializers.CharField()


class CheckoutView(APIView):

    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request):

        serializer = CheckoutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        cart = Cart.objects.filter(
            user=request.user
        ).first()

        if not cart:
            return Response(
                {'error': 'Your cart is empty.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        cart_items = list(
            CartItem.objects.select_related(
                'product',
                'product__seller'
            ).filter(cart=cart)
        )

        if not cart_items:
            return Response(
                {'error': 'Your cart is empty.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if any(
            not item.product.availability
            for item in cart_items
        ):
            return Response(
                {'error': 'One or more cart products are unavailable.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        total = sum(
            (
                item.product.price * item.quantity
                for item in cart_items
            ),
            Decimal('0.00')
        )

        data = serializer.validated_data

        order = Order.objects.create(
            user=request.user,
            payment_method=data['payment_method'],
            assembly=data['assembly'],
            address=data['address'],
            total_amount=total
        )

        order_items = []

        for item in cart_items:
            product = item.product

            order_items.append(
                OrderItem(
                    order=order,
                    product=product,
                    product_title=product.title,
                    brand=product.brand,
                    material=product.material,
                    imageUrl=product.imageUrl,
                    price=product.price,
                    quantity=item.quantity,
                    seller=product.seller
                )
            )

        OrderItem.objects.bulk_create(order_items)

        cart.items.all().delete()

        return Response(
            OrderSerializer(order).data,
            status=status.HTTP_201_CREATED
        )


class OrderListView(ListAPIView):

    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(
            user=self.request.user
        ).prefetch_related('items').order_by('-created_at')


class OrderDetailView(RetrieveAPIView):

    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(
            user=self.request.user
        ).prefetch_related('items')
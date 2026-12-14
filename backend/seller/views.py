from django.db.models import Count, Sum
from django.db import transaction

from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied

from products.models import Product
from orders.models import Order, OrderItem

from .permissions import IsSeller
from .serializers import (
    SellerProductSerializer,
    SellerOrderItemSerializer,
    SellerOrderStatusSerializer,
)


class SellerProductListCreateView(generics.ListCreateAPIView):

    serializer_class = SellerProductSerializer
    permission_classes = [IsAuthenticated, IsSeller]

    def get_queryset(self):
        return Product.objects.filter(
            seller=self.request.user
        )

    def perform_create(self, serializer):
        serializer.save(seller=self.request.user)


class SellerProductDetailView(generics.RetrieveUpdateDestroyAPIView):

    serializer_class = SellerProductSerializer
    permission_classes = [IsAuthenticated, IsSeller]

    def get_queryset(self):
        return Product.objects.filter(
            seller=self.request.user
        )


class SellerOrderListView(generics.ListAPIView):

    serializer_class = SellerOrderItemSerializer
    permission_classes = [IsAuthenticated, IsSeller]

    def get_queryset(self):
        return OrderItem.objects.filter(
            seller=self.request.user
        ).select_related(
            'order',
            'order__user'
        ).order_by('-order__created_at')


class SellerOrderStatusUpdateView(generics.UpdateAPIView):

    serializer_class = SellerOrderStatusSerializer
    permission_classes = [IsAuthenticated, IsSeller]

    def get_queryset(self):
        return OrderItem.objects.filter(
            seller=self.request.user
        )

    @transaction.atomic
    def perform_update(self, serializer):
        order_item = serializer.save()

        order = order_item.order

        all_statuses = list(
            order.items.values_list('status', flat=True)
        )

        if all(status == 'delivered' for status in all_statuses):
            order.status = 'delivered'

        elif all(status == 'cancelled' for status in all_statuses):
            order.status = 'cancelled'

        elif 'shipped' in all_statuses:
            order.status = 'shipped'

        else:
            order.status = 'placed'

        order.save(update_fields=['status'])


class SellerDashboardView(APIView):

    permission_classes = [IsAuthenticated, IsSeller]

    def get(self, request):

        seller = request.user

        products = Product.objects.filter(seller=seller)

        order_items = OrderItem.objects.filter(seller=seller)

        data = {
            'total_products': products.count(),

            'available_products': products.filter(
                availability=True
            ).count(),

            'total_order_items': order_items.count(),

            'pending_order_items': order_items.filter(
                status='placed'
            ).count(),

            'shipped_order_items': order_items.filter(
                status='shipped'
            ).count(),

            'delivered_order_items': order_items.filter(
                status='delivered'
            ).count(),
        }

        return Response(data)
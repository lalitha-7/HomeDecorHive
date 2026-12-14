
from rest_framework import generics
from rest_framework.permissions import AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter

from .models import Product
from .serializers import ProductSerializer


class ProductListView(generics.ListAPIView):

    serializer_class = ProductSerializer
    permission_classes = [AllowAny]

    filter_backends = [
        DjangoFilterBackend,
        SearchFilter,
        OrderingFilter,
    ]

    filterset_fields = [
        'category',
        'brand',
        'is_limited',
    ]

    search_fields = [
        'title',
        'brand',
    ]

    ordering_fields = [
        'price',
        'rating',
    ]

    ordering = ['id']

    def get_queryset(self):
        queryset = Product.objects.all()

        if not self.request.user.is_authenticated:
            queryset = queryset.filter(is_limited=False)

        return queryset


class ProductDetailView(generics.RetrieveAPIView):

    serializer_class = ProductSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Product.objects.all()

        if not self.request.user.is_authenticated:
            queryset = queryset.filter(is_limited=False)

        return queryset

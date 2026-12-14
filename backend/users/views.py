
from rest_framework import generics
from rest_framework.permissions import AllowAny
from rest_framework_simplejwt.views import (
    TokenBlacklistView,
    TokenObtainPairView,
)

from .serializers import (
    RegisterSerializer,
    CustomTokenObtainPairSerializer,
)


class RegisterView(generics.CreateAPIView):

    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


class CustomLoginView(TokenObtainPairView):

    serializer_class = CustomTokenObtainPairSerializer


class LogoutView(TokenBlacklistView):

    permission_classes = [AllowAny]

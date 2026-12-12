from django.contrib.auth import get_user_model
from rest_framework import viewsets
from .models import Unit, UserUnit, Session, SessionUser
from .serializers import (
    UserSerializer, UnitSerializer, UserUnitSerializer,
    SessionSerializer, SessionUserSerializer,
)


class UserViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = get_user_model().objects.all()
    serializer_class = UserSerializer


class UnitViewSet(viewsets.ModelViewSet):
    queryset = Unit.objects.all()
    serializer_class = UnitSerializer


class UserUnitViewSet(viewsets.ModelViewSet):
    queryset = UserUnit.objects.all()
    serializer_class = UserUnitSerializer


class SessionViewSet(viewsets.ModelViewSet):
    queryset = Session.objects.all()
    serializer_class = SessionSerializer


class SessionUserViewSet(viewsets.ModelViewSet):
    queryset = SessionUser.objects.all()
    serializer_class = SessionUserSerializer

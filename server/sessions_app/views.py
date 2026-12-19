from django.contrib.auth import get_user_model
from rest_framework import mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Unit, UserUnit, Session, SessionUser
from .serializers import (
    MemberSerializer, UserSerializer, UnitSerializer, UserUnitSerializer,
    SessionSerializer, SessionUserSerializer,
)


class UserViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = get_user_model().objects.all()
    serializer_class = UserSerializer


class UnitViewSet(
    mixins.CreateModelMixin,
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    viewsets.GenericViewSet,
):
    serializer_class = UnitSerializer

    def get_queryset(self):
        return Unit.objects.filter(members=self.request.user)

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        name = serializer.validated_data["unit_name"].strip()
        unit = Unit.objects.filter(unit_name__iexact=name).first()
        created = unit is None
        if created:
            unit = Unit.objects.create(unit_name=name)
        UserUnit.objects.get_or_create(user=request.user, unit=unit)
        return Response(
            self.get_serializer(unit).data,
            status=status.HTTP_201_CREATED if created else status.HTTP_200_OK,
        )

    @action(detail=True, methods=["get"])
    def members(self, request, pk=None):
        unit = self.get_object()
        return Response(MemberSerializer(unit.members.all(), many=True).data)

    @action(detail=True, methods=["post"])
    def leave(self, request, pk=None):
        unit = self.get_object()
        UserUnit.objects.filter(user=request.user, unit=unit).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class UserUnitViewSet(viewsets.ReadOnlyModelViewSet):
    # joining and leaving units goes through /units/ and /units/:id/leave/
    queryset = UserUnit.objects.all()
    serializer_class = UserUnitSerializer

    def get_queryset(self):
        return UserUnit.objects.filter(user=self.request.user)


class SessionViewSet(viewsets.ModelViewSet):
    queryset = Session.objects.all()
    serializer_class = SessionSerializer

    def get_queryset(self):
        # only sessions for units the user is in
        return (
            Session.objects.filter(unit__members=self.request.user)
            .distinct()
            .order_by("date", "time")
        )

    def perform_create(self, serializer):
        session = serializer.save()
        SessionUser.objects.create(session=session, user=self.request.user)

    @action(detail=True, methods=["get"])
    def attendees(self, request, pk=None):
        session = self.get_object()
        return Response(MemberSerializer(session.attendees.all(), many=True).data)


class SessionUserViewSet(
    mixins.CreateModelMixin,
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.DestroyModelMixin,
    viewsets.GenericViewSet,
):
    queryset = SessionUser.objects.all()
    serializer_class = SessionUserSerializer

    def get_queryset(self):
        return SessionUser.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

from django.urls import path
from rest_framework.routers import DefaultRouter
from .auth_views import LoginView, LogoutView, MeView, RegisterView
from .views import (
    UserViewSet, UnitViewSet, UserUnitViewSet, SessionViewSet, SessionUserViewSet,
)

router = DefaultRouter()
router.register("users", UserViewSet)
router.register("units", UnitViewSet, basename="unit")
router.register("user-units", UserUnitViewSet)
router.register("sessions", SessionViewSet)
router.register("session-users", SessionUserViewSet)

urlpatterns = [
    path("auth/register/", RegisterView.as_view(), name="auth-register"),
    path("auth/login/", LoginView.as_view(), name="auth-login"),
    path("auth/logout/", LogoutView.as_view(), name="auth-logout"),
    path("auth/me/", MeView.as_view(), name="auth-me"),
] + router.urls

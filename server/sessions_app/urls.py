from rest_framework.routers import DefaultRouter
from .views import (
    UserViewSet, UnitViewSet, UserUnitViewSet, SessionViewSet, SessionUserViewSet,
)

router = DefaultRouter()
router.register("users", UserViewSet)
router.register("units", UnitViewSet)
router.register("user-units", UserUnitViewSet)
router.register("sessions", SessionViewSet)
router.register("session-users", SessionUserViewSet)

urlpatterns = router.urls

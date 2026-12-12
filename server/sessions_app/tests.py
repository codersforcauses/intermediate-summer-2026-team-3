# Create your tests here.
from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.test import APITestCase

from .models import Session, Unit

User = get_user_model()
PASSWORD = "Str0ngPass!234"


class AuthenticatedTestCase(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username="student@uni.edu", email="student@uni.edu", password=PASSWORD
        )
        self.client.force_authenticate(user=self.user)


class UnitAPITests(AuthenticatedTestCase):
    def test_create_unit(self):
        response = self.client.post("/api/units/", {"unit_name": "CITS3200"})
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Unit.objects.count(), 1)


class SessionAPITests(AuthenticatedTestCase):
    def test_create_session_for_unit(self):
        unit = Unit.objects.create(unit_name="CITS3200")
        response = self.client.post(
            "/api/sessions/",
            {"unit": unit.id, "date": "2026-12-15",
                "time": "10:00", "location": "Room 1"},
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Session.objects.count(), 1)


class AuthAPITests(APITestCase):
    def register(self, email="hannah@uni.edu"):
        return self.client.post(
            "/api/auth/register/",
            {"first_name": "Hannah", "email": email, "password": PASSWORD},
        )

    def test_register_returns_token_and_user(self):
        response = self.register()
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn("token", response.data)
        self.assertEqual(response.data["user"]["email"], "hannah@uni.edu")
        self.assertNotIn("password", response.data["user"])

    def test_register_rejects_duplicate_email(self):
        self.register()
        response = self.register(email="HANNAH@uni.edu")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_register_rejects_weak_password(self):
        response = self.client.post(
            "/api/auth/register/",
            {"first_name": "Hannah", "email": "weak@uni.edu", "password": "123"},
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_login_success(self):
        self.register()
        response = self.client.post(
            "/api/auth/login/", {"email": "hannah@uni.edu",
                                 "password": PASSWORD}
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("token", response.data)

    def test_login_wrong_password(self):
        self.register()
        response = self.client.post(
            "/api/auth/login/", {"email": "hannah@uni.edu",
                                 "password": "wrong"}
        )
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_me_requires_authentication(self):
        response = self.client.get("/api/auth/me/")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_me_returns_current_user(self):
        token = self.register().data["token"]
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {token}")
        response = self.client.get("/api/auth/me/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["email"], "hannah@uni.edu")

    def test_logout_deletes_token(self):
        token = self.register().data["token"]
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {token}")
        response = self.client.post("/api/auth/logout/")
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(Token.objects.filter(key=token).exists())

    def test_units_require_authentication(self):
        response = self.client.get("/api/units/")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_users_endpoint_is_read_only(self):
        token = self.register().data["token"]
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {token}")
        response = self.client.post(
            "/api/users/", {"username": "x", "password": PASSWORD}
        )
        self.assertEqual(response.status_code,
                         status.HTTP_405_METHOD_NOT_ALLOWED)

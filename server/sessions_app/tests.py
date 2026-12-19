# Create your tests here.
from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.test import APITestCase

from .models import Session, Unit, UserUnit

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
        UserUnit.objects.create(user=self.user, unit=unit)
        response = self.client.post(
            "/api/sessions/",
            {"unit": unit.id, "date": "2026-12-15",
                "time": "10:00", "location": "Room 1"},
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Session.objects.count(), 1)


class UnitScopingTests(AuthenticatedTestCase):
    def setUp(self):
        super().setUp()
        self.other = User.objects.create_user(
            username="other@uni.edu",
            email="other@uni.edu",
            password=PASSWORD,
            first_name="Sam",
            last_name="Lee",
        )

    def test_list_only_returns_my_units(self):
        mine = Unit.objects.create(unit_name="CITS3200")
        theirs = Unit.objects.create(unit_name="PSYC2010")
        UserUnit.objects.create(user=self.user, unit=mine)
        UserUnit.objects.create(user=self.other, unit=theirs)
        response = self.client.get("/api/units/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual([u["unit_name"] for u in response.data], ["CITS3200"])

    def test_create_unit_joins_creator(self):
        self.client.post("/api/units/", {"unit_name": "CITS3200"})
        self.assertTrue(
            UserUnit.objects.filter(
                user=self.user, unit__unit_name="CITS3200").exists()
        )

    def test_create_existing_unit_joins_instead_of_duplicating(self):
        unit = Unit.objects.create(unit_name="CITS3200")
        UserUnit.objects.create(user=self.other, unit=unit)
        response = self.client.post("/api/units/", {"unit_name": "cits3200"})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(Unit.objects.count(), 1)
        self.assertEqual(UserUnit.objects.filter(unit=unit).count(), 2)

    def test_cannot_retrieve_unit_i_am_not_in(self):
        unit = Unit.objects.create(unit_name="PSYC2010")
        UserUnit.objects.create(user=self.other, unit=unit)
        response = self.client.get(f"/api/units/{unit.id}/")
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_cannot_delete_units(self):
        unit = Unit.objects.create(unit_name="CITS3200")
        UserUnit.objects.create(user=self.user, unit=unit)
        response = self.client.delete(f"/api/units/{unit.id}/")
        self.assertEqual(response.status_code,
                         status.HTTP_405_METHOD_NOT_ALLOWED)
        self.assertTrue(Unit.objects.filter(id=unit.id).exists())

    def test_members_lists_classmates_without_email(self):
        unit = Unit.objects.create(unit_name="CITS3200")
        UserUnit.objects.create(user=self.user, unit=unit)
        UserUnit.objects.create(user=self.other, unit=unit)
        response = self.client.get(f"/api/units/{unit.id}/members/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 2)
        self.assertNotIn("email", response.data[0])
        self.assertIn("last_name", response.data[0])

    def test_leave_unit(self):
        unit = Unit.objects.create(unit_name="CITS3200")
        UserUnit.objects.create(user=self.user, unit=unit)
        response = self.client.post(f"/api/units/{unit.id}/leave/")
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(UserUnit.objects.filter(
            user=self.user, unit=unit).exists())


class AuthAPITests(APITestCase):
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
            {"first_name": "Hannah", "last_name": "Chen",
                "email": "weak@uni.edu", "password": "123"},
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

    def register(self, email="hannah@uni.edu"):
        return self.client.post(
            "/api/auth/register/",
            {
                "first_name": "Hannah",
                "last_name": "Chen",
                "email": email,
                "password": PASSWORD,
            },
        )

    def test_register_returns_full_name(self):
        response = self.register()
        self.assertEqual(response.data["user"]["first_name"], "Hannah")
        self.assertEqual(response.data["user"]["last_name"], "Chen")

    def test_register_requires_first_and_last_name(self):
        for missing in ("first_name", "last_name"):
            payload = {
                "first_name": "Hannah",
                "last_name": "Chen",
                "email": f"{missing}@uni.edu",
                "password": PASSWORD,
            }
            payload.pop(missing)
            response = self.client.post("/api/auth/register/", payload)
            self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

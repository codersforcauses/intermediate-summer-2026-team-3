from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Session, SessionUser, Unit, UserUnit

User = get_user_model()
PASSWORD = "Str0ngPass!234"


def make_user(email, first_name="Test"):
    return User.objects.create_user(
        username=email, email=email, password=PASSWORD,
        first_name=first_name, last_name="Student",
    )


class SessionTestCase(APITestCase):
    def setUp(self):
        self.user = make_user("me@uni.edu", "Celine")
        self.other = make_user("other@uni.edu", "Sam")
        self.my_unit = Unit.objects.create(unit_name="CITS3200")
        self.other_unit = Unit.objects.create(unit_name="PSYC2010")
        UserUnit.objects.create(user=self.user, unit=self.my_unit)
        UserUnit.objects.create(user=self.other, unit=self.my_unit)
        UserUnit.objects.create(user=self.other, unit=self.other_unit)
        self.client.force_authenticate(user=self.user)

    def make_session(self, unit):
        return Session.objects.create(unit=unit, date="2026-12-20", time="10:00")


class SessionScopingTests(SessionTestCase):
    def test_list_only_returns_sessions_for_my_units(self):
        self.make_session(self.my_unit)
        self.make_session(self.other_unit)
        response = self.client.get("/api/sessions/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["unit"], self.my_unit.id)

    def test_cannot_retrieve_session_for_other_unit(self):
        session = self.make_session(self.other_unit)
        response = self.client.get(f"/api/sessions/{session.id}/")
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_cannot_create_session_for_unit_i_am_not_in(self):
        response = self.client.post(
            "/api/sessions/",
            {"unit": self.other_unit.id, "date": "2026-12-20", "time": "10:00"},
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(Session.objects.count(), 0)

    def test_creating_session_adds_me_as_attendee(self):
        response = self.client.post(
            "/api/sessions/",
            {"unit": self.my_unit.id, "date": "2026-12-20", "time": "10:00"},
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        session = Session.objects.get(id=response.data["id"])
        self.assertTrue(SessionUser.objects.filter(session=session, user=self.user).exists())

    def test_attendees_lists_names_without_email(self):
        session = self.make_session(self.my_unit)
        SessionUser.objects.create(session=session, user=self.other)
        response = self.client.get(f"/api/sessions/{session.id}/attendees/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data[0]["first_name"], "Sam")
        self.assertNotIn("email", response.data[0])


class JoinSessionTests(SessionTestCase):
    def test_join_session(self):
        session = self.make_session(self.my_unit)
        response = self.client.post("/api/session-users/", {"session": session.id})
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["user"], self.user.id)

    def test_cannot_join_twice(self):
        session = self.make_session(self.my_unit)
        SessionUser.objects.create(session=session, user=self.user)
        response = self.client.post("/api/session-users/", {"session": session.id})
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_cannot_join_session_for_other_unit(self):
        session = self.make_session(self.other_unit)
        response = self.client.post("/api/session-users/", {"session": session.id})
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_cannot_join_full_session(self):
        session = self.make_session(self.my_unit)
        for i in range(6):
            SessionUser.objects.create(session=session, user=make_user(f"s{i}@uni.edu"))
        response = self.client.post("/api/session-users/", {"session": session.id})
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_cannot_join_as_someone_else(self):
        session = self.make_session(self.my_unit)
        self.client.post("/api/session-users/", {"session": session.id, "user": self.other.id})
        self.assertFalse(SessionUser.objects.filter(session=session, user=self.other).exists())

    def test_list_only_returns_my_attendance(self):
        session = self.make_session(self.my_unit)
        SessionUser.objects.create(session=session, user=self.user)
        SessionUser.objects.create(session=session, user=self.other)
        response = self.client.get("/api/session-users/")
        self.assertEqual(len(response.data), 1)

    def test_leave_session(self):
        session = self.make_session(self.my_unit)
        link = SessionUser.objects.create(session=session, user=self.user)
        response = self.client.delete(f"/api/session-users/{link.id}/")
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)

    def test_cannot_remove_someone_else(self):
        session = self.make_session(self.my_unit)
        link = SessionUser.objects.create(session=session, user=self.other)
        response = self.client.delete(f"/api/session-users/{link.id}/")
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)


class UserUnitTests(SessionTestCase):
    def test_list_only_returns_my_units(self):
        response = self.client.get("/api/user-units/")
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["unit"], self.my_unit.id)

    def test_cannot_add_user_units_directly(self):
        response = self.client.post("/api/user-units/", {"unit": self.other_unit.id})
        self.assertEqual(response.status_code, status.HTTP_405_METHOD_NOT_ALLOWED)

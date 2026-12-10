# Create your tests here.
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Session, Unit


class UnitAPITests(APITestCase):
    def test_create_unit(self):
        response = self.client.post("/api/units/", {"unit_name": "CITS3200"})
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Unit.objects.count(), 1)


class SessionAPITests(APITestCase):
    def test_create_session_for_unit(self):
        unit = Unit.objects.create(unit_name="CITS3200")
        response = self.client.post(
            "/api/sessions/",
            {"unit": unit.id, "date": "2026-12-15", "time": "10:00", "location": "Room 1"},
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Session.objects.count(), 1)

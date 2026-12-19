from io import StringIO

from django.contrib.auth import get_user_model
from django.core.management import call_command
from django.core.management.base import CommandError
from django.test import TestCase, override_settings

from .models import StudentProfile

User = get_user_model()


def seed():
    call_command("seed_students", "--force", stdout=StringIO())


class SeedStudentsCommandTests(TestCase):
    def test_creates_fifty_students(self):
        seed()
        self.assertEqual(User.objects.count(), 50)
        self.assertEqual(StudentProfile.objects.count(), 50)

    def test_running_twice_does_not_duplicate(self):
        seed()
        seed()
        self.assertEqual(User.objects.count(), 50)
        self.assertEqual(StudentProfile.objects.count(), 50)

    def test_student_numbers_are_unique_eight_digits(self):
        seed()
        numbers = list(
            StudentProfile.objects.values_list("student_number", flat=True)
        )
        self.assertEqual(len(set(numbers)), 50)
        self.assertTrue(all(len(n) == 8 and n.isdigit() for n in numbers))

    def test_seeded_students_cannot_log_in(self):
        seed()
        self.assertFalse(any(u.has_usable_password()
                         for u in User.objects.all()))

    def test_refuses_to_run_without_force_when_debug_is_off(self):
        with override_settings(DEBUG=False):
            with self.assertRaises(CommandError):
                call_command("seed_students", stdout=StringIO())
        self.assertEqual(User.objects.count(), 0)

from io import StringIO

from django.contrib.auth import get_user_model
from django.core.management import call_command
from django.test import TestCase

from .models import StudentProfile

User = get_user_model()


class SampleStudentTests(TestCase):
    def test_students_exist_after_migrations(self):
        self.assertEqual(User.objects.count(), 50)
        self.assertEqual(StudentProfile.objects.count(), 50)

    def test_seed_command_does_not_duplicate(self):
        call_command("seed_students", stdout=StringIO())
        self.assertEqual(User.objects.count(), 50)
        self.assertEqual(StudentProfile.objects.count(), 50)

    def test_student_numbers_are_unique_eight_digits(self):
        numbers = list(
            StudentProfile.objects.values_list("student_number", flat=True)
        )
        self.assertEqual(len(set(numbers)), 50)
        self.assertTrue(all(len(n) == 8 and n.isdigit() for n in numbers))

    def test_sample_students_cannot_log_in(self):
        self.assertFalse(any(u.has_usable_password()
                         for u in User.objects.all()))

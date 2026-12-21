from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand
from django.db import transaction

from sessions_app.models import StudentProfile
from sessions_app.seed_data import STUDENTS, build_email, student_number

User = get_user_model()


class Command(BaseCommand):
    help = "Create any missing sample students (also done automatically by migrate)."

    @transaction.atomic
    def handle(self, *args, **options):
        created = 0
        for index, (first, last) in enumerate(STUDENTS):
            email = build_email(first, last)
            user, user_created = User.objects.get_or_create(
                username=email,
                defaults={"email": email,
                          "first_name": first, "last_name": last},
            )
            if user_created:
                user.set_unusable_password()
                user.save()
            _, profile_created = StudentProfile.objects.get_or_create(
                user=user,
                defaults={"student_number": student_number(index)},
            )
            if user_created or profile_created:
                created += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Created {created} missing students ({len(STUDENTS)} in the list)."
            )
        )

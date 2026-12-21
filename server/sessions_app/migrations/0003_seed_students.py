from django.conf import settings
from django.contrib.auth.hashers import make_password
from django.db import migrations

from sessions_app.seed_data import EMAIL_DOMAIN, STUDENTS, build_email, student_number


def add_students(apps, schema_editor):
    User = apps.get_model(settings.AUTH_USER_MODEL)
    StudentProfile = apps.get_model("sessions_app", "StudentProfile")
    for index, (first, last) in enumerate(STUDENTS):
        email = build_email(first, last)
        user, _ = User.objects.get_or_create(
            username=email,
            defaults={
                "email": email,
                "first_name": first,
                "last_name": last,
                "password": make_password(None),
            },
        )
        StudentProfile.objects.get_or_create(
            user=user,
            defaults={"student_number": student_number(index)},
        )


def remove_students(apps, schema_editor):
    User = apps.get_model(settings.AUTH_USER_MODEL)
    User.objects.filter(email__endswith="@" + EMAIL_DOMAIN).delete()


class Migration(migrations.Migration):

    dependencies = [
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
        ("sessions_app", "0002_studentprofile"),
    ]

    operations = [
        migrations.RunPython(add_students, remove_students),
    ]

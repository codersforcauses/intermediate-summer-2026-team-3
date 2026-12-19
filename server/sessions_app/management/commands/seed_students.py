from django.conf import settings
from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction

from sessions_app.models import StudentProfile

User = get_user_model()

EMAIL_DOMAIN = "students.cram.example"

# Exemplar students. Names are made up; emails use a reserved-style fake domain.
STUDENTS = [
    ("Alex", "Smith"), ("Alana", "Mossman"), ("Bree", "Ongley"),
    ("Lucy", "Usher-Clarke"), ("Julyan", "Mangalino"), ("Charles", "Richmond"),
    ("Annabella", "Jaramillo"), ("Emily", "Oliver"), ("Cindy", "Trac"),
    ("Lara", "Tindall"), ("Miranda", "Miney"), ("Emily", "Oliver"),
    ("Mateo", "Garcia"), ("Isla", "Campbell"), ("Arjun", "Patel"),
    ("Chloe", "Dubois"), ("Jack", "Taylor"), ("Leila", "Haddad"),
    ("Samuel", "Lee"), ("Ruby", "Anderson"), ("Kofi", "Mensah"),
    ("Emily", "Wilson"), ("Dev", "Singh"), ("Grace", "Thompson"),
    ("Tom", "Nowak"), ("Yuki", "Sato"), ("Harper", "Martin"),
    ("Omar", "Farouk"), ("Ava", "Murphy"), ("Ben", "Cohen"),
    ("Nadia", "Ivanova"), ("Finn", "Walker"), ("Jasmine", "Tran"),
    ("Callum", "Reid"), ("Elena", "Petrova"), ("Ravi", "Menon"),
    ("Mia", "Scott"), ("Hugo", "Laurent"), ("Tessa", "Nel"),
    ("Wei", "Zhang"), ("Poppy", "Evans"), ("Andre", "Santos"),
    ("Sienna", "Clarke"), ("Kai", "Moana"), ("Lucy", "Hughes"),
    ("Dmitri", "Volkov"), ("Bella", "Fraser"), ("Amarah", "Okafor"),
    ("Anika", "Rao"), ("Max", "Fischer"), ("Shawn", "Hammer")
]


def clean(part):
    return "".join(ch for ch in part.lower() if ch.isalpha())


def build_email(first, last):
    return f"{clean(first)}.{clean(last)}@{EMAIL_DOMAIN}"


class Command(BaseCommand):
    help = "Create 50 fake students (name, email, student number) for development."

    def add_arguments(self, parser):
        parser.add_argument(
            "--force",
            action="store_true",
            help="Run even when DEBUG is off. Only use on a development database.",
        )

    @transaction.atomic
    def handle(self, *args, **options):
        if not settings.DEBUG and not options["force"]:
            raise CommandError(
                "Refusing to seed fake students while DEBUG is off. "
                "Use --force only on a development database."
            )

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
                defaults={"student_number": f"{22000000 + index * 4129:08d}"},
            )
            if user_created or profile_created:
                created += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Seeded {created} new students ({len(STUDENTS)} in the seed list)."
            )
        )

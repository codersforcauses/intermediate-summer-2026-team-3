from django.conf import settings
from django.db import models
from django.core.validators import RegexValidator


class Unit(models.Model):
    unit_name = models.CharField(max_length=255)
    members = models.ManyToManyField(
        settings.AUTH_USER_MODEL, through="UserUnit", related_name="units"
    )

    def __str__(self):
        return self.unit_name


class UserUnit(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL,
                             on_delete=models.CASCADE)
    unit = models.ForeignKey(Unit, on_delete=models.CASCADE)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["user", "unit"], name="unique_user_unit")
        ]

    def __str__(self):
        return f"{self.user} in {self.unit}"


class Session(models.Model):
    unit = models.ForeignKey(
        Unit, on_delete=models.CASCADE, related_name="sessions")
    date = models.DateField()
    time = models.TimeField()
    location = models.CharField(max_length=255, blank=True)
    attendees = models.ManyToManyField(
        settings.AUTH_USER_MODEL, through="SessionUser", related_name="sessions"
    )

    def __str__(self):
        return f"{self.unit} on {self.date} at {self.time}"


class SessionUser(models.Model):
    session = models.ForeignKey(Session, on_delete=models.CASCADE)
    user = models.ForeignKey(settings.AUTH_USER_MODEL,
                             on_delete=models.CASCADE)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["session", "user"], name="unique_session_user")
        ]

    def __str__(self):
        return f"{self.user} attending {self.session}"


class StudentProfile(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="student_profile",
    )
    student_number = models.CharField(
        max_length=8,
        unique=True,
        validators=[RegexValidator(
            r"^\d{8}$", "Student number must be 8 digits.")],
    )

    def __str__(self):
        return f"{self.student_number} ({self.user})"

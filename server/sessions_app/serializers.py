from django.contrib.auth import get_user_model
from rest_framework import serializers
from .models import Unit, UserUnit, Session, SessionUser
from django.contrib.auth import password_validation

User = get_user_model()

MAX_SESSION_SIZE = 6


class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["id", "username", "first_name",
                  "last_name", "email", "password"]

    def create(self, validated_data):
        # hashes the password
        return User.objects.create_user(**validated_data)


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["id", "first_name", "last_name", "email", "password"]
        extra_kwargs = {
            "first_name": {"required": True, "allow_blank": False},
            "last_name": {"required": True, "allow_blank": False},
            "email": {"required": True, "allow_blank": False},
        }

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "An account with this email already exists.")
        return value.lower()

    def validate_password(self, value):
        password_validation.validate_password(value)
        return value

    def create(self, validated_data):
        email = validated_data["email"]
        return User.objects.create_user(
            username=email,
            email=email,
            password=validated_data["password"],
            first_name=validated_data["first_name"],
            last_name=validated_data["last_name"],
        )


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, trim_whitespace=False)


class UnitSerializer(serializers.ModelSerializer):
    class Meta:
        model = Unit
        fields = ["id", "unit_name"]


class MemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "first_name", "last_name"]


class UserUnitSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserUnit
        fields = ["id", "user", "unit"]
        read_only_fields = ["user"]


class SessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Session
        fields = ["id", "unit", "date", "time", "location"]

    def validate_unit(self, unit):
        user = self.context["request"].user
        if not UserUnit.objects.filter(user=user, unit=unit).exists():
            raise serializers.ValidationError(
                "You can only make sessions for units you're in.")
        return unit


class SessionUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = SessionUser
        fields = ["id", "session", "user"]
        read_only_fields = ["user"]

    def validate_session(self, session):
        user = self.context["request"].user
        if not UserUnit.objects.filter(user=user, unit=session.unit).exists():
            raise serializers.ValidationError(
                "You can only join sessions for units you're in.")
        if SessionUser.objects.filter(session=session, user=user).exists():
            raise serializers.ValidationError(
                "You've already joined this session.")
        if SessionUser.objects.filter(session=session).count() >= MAX_SESSION_SIZE:
            raise serializers.ValidationError(
                f"This session is full ({MAX_SESSION_SIZE} people max).")
        return session

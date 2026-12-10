from django.contrib.auth import get_user_model
from rest_framework import serializers
from .models import Unit, UserUnit, Session, SessionUser

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["id", "username", "first_name", "email", "password"]

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)  # hashes the password


class UnitSerializer(serializers.ModelSerializer):
    class Meta:
        model = Unit
        fields = ["id", "unit_name"]


class UserUnitSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserUnit
        fields = ["id", "user", "unit"]


class SessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Session
        fields = ["id", "unit", "date", "time", "location"]


class SessionUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = SessionUser
        fields = ["id", "session", "user"]

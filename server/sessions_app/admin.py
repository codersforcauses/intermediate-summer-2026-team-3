# Register your models here.
from django.contrib import admin
from .models import Unit, UserUnit, Session, SessionUser

admin.site.register(Unit)
admin.site.register(UserUnit)
admin.site.register(Session)
admin.site.register(SessionUser)

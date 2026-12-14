
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):

    list_display = (
        'username',
        'email',
        'first_name',
        'last_name',
        'user_type',
        'is_staff',
    )

    list_filter = UserAdmin.list_filter + ('user_type',)

    fieldsets = UserAdmin.fieldsets + (
        ('HomeDecorHive Role', {
            'fields': ('user_type',)
        }),
    )

    add_fieldsets = UserAdmin.add_fieldsets + (
        ('HomeDecorHive Role', {
            'fields': ('user_type',)
        }),
    )

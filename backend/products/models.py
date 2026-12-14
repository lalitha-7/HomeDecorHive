
from django.db import models
from django.conf import settings


class Product(models.Model):

    CATEGORY_CHOICES = [
        ('Living Room', 'Living Room'),
        ('Bedroom', 'Bedroom'),
        ('Dining', 'Dining'),
        ('Wall Decor & Lighting', 'Wall Decor & Lighting'),
        ('Outdoor & Garden', 'Outdoor & Garden'),
    ]

    title = models.CharField(max_length=200)
    brand = models.CharField(max_length=100)
    material = models.CharField(max_length=100)
    dimensions = models.CharField(max_length=200)

    category = models.CharField(
        max_length=50,
        choices=CATEGORY_CHOICES
    )

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    imageUrl = models.URLField(max_length=500)

    rating = models.DecimalField(
        max_digits=3,
        decimal_places=1,
        default=0
    )

    total_reviews = models.PositiveIntegerField(default=0)

    availability = models.BooleanField(default=True)

    is_limited = models.BooleanField(default=False)

    seller = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='products'
    )

    def __str__(self):
        return self.title
# Create your models here.

from django.db import models
from django.conf import settings


class Order(models.Model):

    STATUS_CHOICES = [
        ('placed', 'Placed'),
        ('shipped', 'Shipped'),
        ('delivered', 'Delivered'),
        ('cancelled', 'Cancelled'),
    ]

    PAYMENT_METHOD_CHOICES = [
        ('COD', 'Cash on Delivery'),
        ('ONLINE', 'Online Payment'),
    ]

    ASSEMBLY_CHOICES = [
        ('SELF', 'Self Assembly'),
        ('ASSISTED', 'Assisted Assembly'),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='orders'
    )

    payment_method = models.CharField(
        max_length=10,
        choices=PAYMENT_METHOD_CHOICES
    )

    assembly = models.CharField(
        max_length=10,
        choices=ASSEMBLY_CHOICES
    )

    address = models.TextField()

    total_amount = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='placed'
    )

    is_paid = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order #{self.id} - {self.user.username}"


class OrderItem(models.Model):

    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE,
        related_name='items'
    )

    product = models.ForeignKey(
        'products.Product',
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    product_title = models.CharField(max_length=200)
    brand = models.CharField(max_length=100)
    material = models.CharField(max_length=100)
    imageUrl = models.URLField(max_length=500)

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    quantity = models.PositiveIntegerField(default=1)

    seller = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name='sold_order_items'
    )
    status = models.CharField(
        max_length=20,
        choices=Order.STATUS_CHOICES,
        default='placed'
)
    def __str__(self):
        return f"{self.product_title} x {self.quantity}"
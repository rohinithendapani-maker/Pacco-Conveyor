
from django.db import models


class Enquiry(models.Model):
    STATUS_CHOICES = [
        ('New', 'New'),
        ('Quoted', 'Quoted'),
        ('Closed', 'Closed'),
    ]

    name = models.CharField(max_length=150)
    company = models.CharField(max_length=200, blank=True)
    phone = models.CharField(max_length=20)
    email = models.EmailField()
    customer_type = models.CharField(max_length=100, blank=True)
    product = models.CharField(max_length=200, blank=True)
    message = models.TextField()
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='New'
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} - {self.product}"

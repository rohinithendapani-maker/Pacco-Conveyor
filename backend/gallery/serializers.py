
from rest_framework import serializers
from .models import Gallery


class GallerySerializer(serializers.ModelSerializer):
    image = serializers.ImageField(required=False)

    class Meta:
        model = Gallery
        fields = '__all__'

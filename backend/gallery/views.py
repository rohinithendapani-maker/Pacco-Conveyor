
from rest_framework import viewsets
from .models import Gallery
from .serializers import GallerySerializer
from products.permissions import IsAdminOrReadOnly


class GalleryViewSet(viewsets.ModelViewSet):
    serializer_class = GallerySerializer
    permission_classes = [IsAdminOrReadOnly]

    def get_queryset(self):
        if self.request.user.is_staff:
            return Gallery.objects.all()

        return Gallery.objects.filter(is_active=True)

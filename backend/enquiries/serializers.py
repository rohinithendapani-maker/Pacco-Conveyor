
from rest_framework import serializers
from .models import Enquiry


class EnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Enquiry
        fields = '__all__'
        read_only_fields = ('created_at',)

    def create(self, validated_data):
        validated_data['status'] = 'New'
        return super().create(validated_data)

from rest_framework import serializers
from .models import Restaurant, Rating, ApiKey


class RestaurantSerializer(serializers.ModelSerializer):
    ratings = serializers.SerializerMethodField()
    averageRating = serializers.SerializerMethodField()

    class Meta:
        model = Restaurant
        fields = ['id', 'name', 'cuisine', 'location', 'ratings', 'averageRating']

    def get_ratings(self, obj):
        return obj.ratings_list

    def get_averageRating(self, obj):
        return obj.average_rating


class RestaurantCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Restaurant
        fields = ['name', 'cuisine', 'location']


class RestaurantUpdateSerializer(serializers.ModelSerializer):
    name = serializers.CharField(required=False)
    cuisine = serializers.CharField(required=False)
    location = serializers.CharField(required=False)

    class Meta:
        model = Restaurant
        fields = ['name', 'cuisine', 'location']


class RatingSerializer(serializers.Serializer):
    rating = serializers.IntegerField(min_value=0, max_value=5)


class ApiKeySerializer(serializers.ModelSerializer):
    createdAt = serializers.DateTimeField(source='created_at', read_only=True)

    class Meta:
        model = ApiKey
        fields = ['id', 'key', 'name', 'createdAt']


class ApiKeyCreateSerializer(serializers.Serializer):
    name = serializers.CharField(required=False, default="Untitled Key", allow_blank=True)

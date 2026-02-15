import secrets
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Restaurant, ApiKey
from .serializers import (
    RestaurantSerializer,
    RestaurantCreateSerializer,
    RestaurantUpdateSerializer,
    RatingSerializer,
    ApiKeySerializer,
    ApiKeyCreateSerializer,
)


# ── Restaurant Views ─────────────────────────────────────────────────────────


@api_view(['GET', 'POST'])
def restaurant_list(request):
    """GET: List all restaurants. POST: Create a new restaurant."""
    if request.method == 'GET':
        restaurants = Restaurant.objects.all()
        serializer = RestaurantSerializer(restaurants, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = RestaurantCreateSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(
                {
                    'error': 'Bad Request',
                    'message': "Fields 'name', 'cuisine', and 'location' are required.",
                },
                status=status.HTTP_400_BAD_REQUEST,
            )
        restaurant = serializer.save()
        return Response(
            RestaurantSerializer(restaurant).data,
            status=status.HTTP_201_CREATED,
        )


@api_view(['GET', 'PUT', 'DELETE'])
def restaurant_detail(request, pk):
    """GET: Single restaurant. PUT: Update. DELETE: Remove."""
    try:
        restaurant = Restaurant.objects.get(pk=pk)
    except Restaurant.DoesNotExist:
        return Response(
            {'error': 'Restaurant not found'}, status=status.HTTP_404_NOT_FOUND
        )

    if request.method == 'GET':
        return Response(RestaurantSerializer(restaurant).data)

    elif request.method == 'PUT':
        serializer = RestaurantUpdateSerializer(
            restaurant, data=request.data, partial=True
        )
        if serializer.is_valid():
            serializer.save()
            restaurant.refresh_from_db()
            return Response(RestaurantSerializer(restaurant).data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        restaurant.delete()
        return Response({'message': 'Restaurant deleted successfully'})


@api_view(['POST'])
def restaurant_rate(request, pk):
    """Submit a rating (0-5) for a restaurant."""
    try:
        restaurant = Restaurant.objects.get(pk=pk)
    except Restaurant.DoesNotExist:
        return Response(
            {'error': 'Restaurant not found'}, status=status.HTTP_404_NOT_FOUND
        )

    serializer = RatingSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(
            {
                'error': 'Bad Request',
                'message': 'Rating must be an integer between 0 and 5.',
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

    restaurant.ratings.create(rating=serializer.validated_data['rating'])
    restaurant.refresh_from_db()
    return Response(RestaurantSerializer(restaurant).data)


# ── API Key Views ────────────────────────────────────────────────────────────


@api_view(['GET', 'POST'])
def apikey_list(request):
    """GET: List all keys. POST: Generate a new key."""
    if request.method == 'GET':
        keys = ApiKey.objects.all()
        serializer = ApiKeySerializer(keys, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = ApiKeyCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        name = serializer.validated_data.get('name', '').strip() or 'Untitled Key'
        key = f'rr_live_{secrets.token_hex(16)}'

        api_key = ApiKey.objects.create(key=key, name=name)
        return Response(
            ApiKeySerializer(api_key).data, status=status.HTTP_201_CREATED
        )


@api_view(['DELETE'])
def apikey_delete(request, pk):
    """Revoke (delete) an API key."""
    try:
        api_key = ApiKey.objects.get(pk=pk)
    except ApiKey.DoesNotExist:
        return Response(
            {'error': 'API key not found'}, status=status.HTTP_404_NOT_FOUND
        )

    api_key.delete()
    return Response({'message': 'API key revoked successfully'})


# ── Health Check ─────────────────────────────────────────────────────────────


@api_view(['GET'])
def health_check(request):
    from django.utils import timezone

    return Response({'status': 'ok', 'timestamp': timezone.now().isoformat()})

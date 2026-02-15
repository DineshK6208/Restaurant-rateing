import secrets
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import AuthToken
from .authSerializers import RegisterSerializer, LoginSerializer, UserSerializer


@api_view(['POST'])
def register_view(request):
    """Register a new user and return an auth token."""
    serializer = RegisterSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    user = User.objects.create_user(
        username=serializer.validated_data['username'],
        email=serializer.validated_data.get('email', ''),
        password=serializer.validated_data['password'],
    )

    token = AuthToken.objects.create(
        user=user,
        token=secrets.token_hex(32),
    )

    return Response(
        {
            'token': token.token,
            'user': UserSerializer(user).data,
        },
        status=status.HTTP_201_CREATED,
    )


@api_view(['POST'])
def login_view(request):
    """Login with username + password, return an auth token."""
    serializer = LoginSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    user = authenticate(
        username=serializer.validated_data['username'],
        password=serializer.validated_data['password'],
    )

    if user is None:
        return Response(
            {'error': 'Invalid credentials', 'message': 'Username or password is incorrect.'},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    # Create a new token for this session
    token = AuthToken.objects.create(
        user=user,
        token=secrets.token_hex(32),
    )

    return Response({
        'token': token.token,
        'user': UserSerializer(user).data,
    })


@api_view(['POST'])
def logout_view(request):
    """Logout by deleting the current auth token."""
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    if auth_header.startswith('Token '):
        token_str = auth_header[6:]
        AuthToken.objects.filter(token=token_str).delete()

    return Response({'message': 'Logged out successfully.'})


@api_view(['GET'])
def profile_view(request):
    """Return current user profile. Requires auth token."""
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    if not auth_header.startswith('Token '):
        return Response(
            {'error': 'Unauthorized', 'message': 'Auth token required.'},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    token_str = auth_header[6:]
    try:
        auth_token = AuthToken.objects.select_related('user').get(token=token_str)
    except AuthToken.DoesNotExist:
        return Response(
            {'error': 'Unauthorized', 'message': 'Invalid auth token.'},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    return Response({
        'user': UserSerializer(auth_token.user).data,
    })

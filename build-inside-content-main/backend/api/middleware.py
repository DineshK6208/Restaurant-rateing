from .models import ApiKey, AuthToken


class ApiKeyAuthMiddleware:
    """
    Middleware that checks for valid authentication on protected endpoints.
    
    Accepts EITHER:
      - Bearer <api_key>  (API key auth)
      - Token <auth_token> (user login auth)
    
    Unprotected paths:
      - /api/auth/*   (register, login)
      - /api/keys/*   (API key management)
      - /api/health/  (health check)
    """

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        # Only protect restaurant endpoints
        if request.path.startswith('/api/restaurants'):
            auth_header = request.META.get('HTTP_AUTHORIZATION', '')

            # Try Token auth (user login)
            if auth_header.startswith('Token '):
                token_str = auth_header[6:]
                if AuthToken.objects.filter(token=token_str).exists():
                    return self.get_response(request)
                else:
                    from django.http import JsonResponse
                    return JsonResponse(
                        {'error': 'Unauthorized', 'message': 'Invalid auth token.'},
                        status=401,
                    )

            # Try Bearer auth (API key)
            if auth_header.startswith('Bearer '):
                token = auth_header[7:]
                if ApiKey.objects.filter(key=token).exists():
                    return self.get_response(request)
                else:
                    from django.http import JsonResponse
                    return JsonResponse(
                        {'error': 'Unauthorized', 'message': 'Invalid API key.'},
                        status=401,
                    )

            # No valid auth header
            from django.http import JsonResponse
            return JsonResponse(
                {
                    'error': 'Unauthorized',
                    'message': 'Missing or malformed Authorization header. Use "Token <auth_token>" or "Bearer <api_key>".',
                },
                status=401,
            )

        return self.get_response(request)

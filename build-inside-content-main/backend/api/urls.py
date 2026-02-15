from django.urls import path
from . import views
from . import authViews

urlpatterns = [
    # Restaurant endpoints (auth required via middleware)
    path('restaurants/', views.restaurant_list, name='restaurant-list'),
    path('restaurants/<str:pk>/', views.restaurant_detail, name='restaurant-detail'),
    path('restaurants/<str:pk>/rate/', views.restaurant_rate, name='restaurant-rate'),

    # API Key endpoints (no auth)
    path('keys/', views.apikey_list, name='apikey-list'),
    path('keys/<str:pk>/', views.apikey_delete, name='apikey-delete'),

    # Auth endpoints (no auth required for register/login)
    path('auth/register/', authViews.register_view, name='auth-register'),
    path('auth/login/', authViews.login_view, name='auth-login'),
    path('auth/logout/', authViews.logout_view, name='auth-logout'),
    path('auth/profile/', authViews.profile_view, name='auth-profile'),

    # Health check
    path('health/', views.health_check, name='health-check'),
]


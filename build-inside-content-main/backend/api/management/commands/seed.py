from django.core.management.base import BaseCommand
from api.models import Restaurant, Rating


class Command(BaseCommand):
    help = 'Seed the database with initial restaurant data'

    def handle(self, *args, **options):
        if Restaurant.objects.exists():
            self.stdout.write(self.style.WARNING('Database already has restaurants. Skipping seed.'))
            return

        seed_data = [
            {
                'name': 'Spice Garden',
                'cuisine': 'Indian',
                'location': 'Downtown',
                'ratings': [4, 5, 4, 3],
            },
            {
                'name': 'Sakura Sushi',
                'cuisine': 'Japanese',
                'location': 'Midtown',
                'ratings': [5, 5, 4],
            },
            {
                'name': 'La Piazza',
                'cuisine': 'Italian',
                'location': 'West End',
                'ratings': [3, 4, 4, 5, 4],
            },
            {
                'name': 'Burger Barn',
                'cuisine': 'American',
                'location': 'East Side',
                'ratings': [3, 2, 4],
            },
        ]

        for data in seed_data:
            restaurant = Restaurant.objects.create(
                name=data['name'],
                cuisine=data['cuisine'],
                location=data['location'],
            )
            for rating_value in data['ratings']:
                Rating.objects.create(restaurant=restaurant, rating=rating_value)

            self.stdout.write(f'  Created: {restaurant.name}')

        self.stdout.write(self.style.SUCCESS('✅ Database seeded with 4 restaurants'))

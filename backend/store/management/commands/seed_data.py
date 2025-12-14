from decimal import Decimal
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import urlopen

from django.conf import settings
from django.core.files.base import ContentFile
from django.core.management.base import BaseCommand
from django.utils.text import slugify

from store.models import Category, Product


class Command(BaseCommand):
    help = 'Seed initial categories and hero products for the Lumiere cosmetics storefront.'

    CATEGORY_DATA = [
        ('Skin', 'Clean, clinical-grade skincare for every skin story.'),
        ('Hair', 'Nourishing oils and styling essentials for glossy, healthy hair.'),
        ('Nail', 'Strengthening care and colour to elevate your manicure.'),
        ('Makeup', 'Weightless pigments that enhance natural beauty.'),
        ('Fragrance', 'Modern fragrances crafted with botanical extracts.'),
    ]

    PRODUCT_DATA = [
        {
            'name': 'Rosewater Glow Toner',
            'category': 'Skin',
            'price': '1299.00',
            'stock': 40,
            'short_description': 'Alcohol-free toner infused with rose petals for instant radiance.',
            'description': (
                'A balancing daily toner featuring Damascus rosewater, licorice root, and hyaluronic acid. '
                'Calms redness, refines texture, and leaves skin cushion-soft.'
            ),
            'is_featured': True,
            'image_url': 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=800&q=80',
        },
        {
            'name': 'Botanical Night Repair Serum',
            'category': 'Skin',
            'price': '1899.00',
            'stock': 30,
            'short_description': 'Vitamin-rich night serum that rejuvenates while you sleep.',
            'description': (
                'Powered by bakuchiol, blue tansy, and coenzyme Q10, this lightweight serum smooths fine lines '
                'and boosts overnight recovery for a rested glow.'
            ),
            'is_featured': True,
            'image_url': 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=800&q=80',
        },
        {
            'name': 'Argan Radiance Hair Oil',
            'category': 'Hair',
            'price': '999.00',
            'stock': 50,
            'short_description': 'Fast-absorbing serum for shine, softness, and heat protection.',
            'description': (
                'A silicone-free finishing oil enriched with argan, marula, and amla oils that tames frizz, '
                'seals split ends, and protects against heat up to 230°C.'
            ),
            'is_featured': True,
            'image_url': 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
        },
        {
            'name': 'Volumising Sea Salt Spray',
            'category': 'Hair',
            'price': '749.00',
            'stock': 60,
            'short_description': 'Texturising mist that delivers effortless beachy waves.',
            'description': (
                'Sea-salt and sugar cane extracts add body and movement while aloe vera keeps strands hydrated.'
            ),
            'is_featured': False,
            'image_url': 'https://images.unsplash.com/photo-1459664018906-085c36f472af?auto=format&fit=crop&w=800&q=80',
        },
        {
            'name': 'Strengthening Nail Elixir',
            'category': 'Nail',
            'price': '599.00',
            'stock': 80,
            'short_description': 'Keratin-enriched treatment that fortifies weak nails.',
            'description': (
                'A weekly treatment featuring bamboo silica, biotin, and vitamin E to reduce peeling and breakage.'
            ),
            'is_featured': False,
            'image_url': 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=800&q=80',
        },
        {
            'name': 'Soft Nude Nail Lacquer',
            'category': 'Nail',
            'price': '449.00',
            'stock': 70,
            'short_description': 'Long-wear polish with a creamy, chip-resistant finish.',
            'description': (
                'A breathable, vegan formula in a universally flattering neutral shade for salon-perfect nails.'
            ),
            'is_featured': False,
            'image_url': 'https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=800&q=80',
        },
        {
            'name': 'Velvet Matte Lipstick',
            'category': 'Makeup',
            'price': '1199.00',
            'stock': 45,
            'short_description': 'Highly pigmented lipstick with a soft-matte, comfortable finish.',
            'description': (
                'Enriched with mango butter and jojoba esters for eight-hour hydration in a saturated berry shade.'
            ),
            'is_featured': True,
            'image_url': 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
        },
        {
            'name': 'Radiant Glow Highlighter Palette',
            'category': 'Makeup',
            'price': '1599.00',
            'stock': 35,
            'short_description': 'Trio of light-catching powders for a customisable glow.',
            'description': (
                'Micro-milled pigments blend seamlessly for a glass-skin finish without emphasising texture.'
            ),
            'is_featured': False,
            'image_url': 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80',
        },
        {
            'name': 'Citrus Bloom Eau de Parfum',
            'category': 'Fragrance',
            'price': '2299.00',
            'stock': 25,
            'short_description': 'An uplifting blend of neroli, bergamot, and soft musk.',
            'description': (
                'Top notes of Italian bergamot and grapefruit blossom dry down to a heart of neroli and jasmine, '
                'resting on a base of sandalwood musk.'
            ),
            'is_featured': True,
            'image_url': 'https://images.unsplash.com/photo-1505576633757-0ac1084af824?auto=format&fit=crop&w=800&q=80',
        },
        {
            'name': 'Sandalwood Mist Body Spray',
            'category': 'Fragrance',
            'price': '899.00',
            'stock': 55,
            'short_description': 'Lightweight body mist with warm sandalwood and vanilla.',
            'description': (
                'A hydrating body mist with aloe vera that layers beautifully with Eau de Parfum favourites.'
            ),
            'is_featured': False,
            'image_url': 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80',
        },
    ]

    def handle(self, *args, **options):
        media_products = Path(settings.MEDIA_ROOT) / 'products'
        media_products.mkdir(parents=True, exist_ok=True)

        categories = self._seed_categories()
        self._seed_products(categories)

        self.stdout.write(self.style.SUCCESS('Seed data loaded successfully.'))

    def _seed_categories(self):
        categories = {}
        for name, description in self.CATEGORY_DATA:
            category, created = Category.objects.get_or_create(
                name=name,
                defaults={'description': description},
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f'Created category: {name}'))
            else:
                category.description = description
                category.save(update_fields=['description', 'updated_at'])
                self.stdout.write(f'Updated category: {name}')
            categories[name] = category
        return categories

    def _seed_products(self, categories):
        for item in self.PRODUCT_DATA:
            category = categories[item['category']]
            defaults = {
                'price': Decimal(item['price']),
                'stock': item['stock'],
                'short_description': item['short_description'],
                'description': item['description'],
                'is_featured': item['is_featured'],
                'is_active': True,
            }
            product, created = Product.objects.update_or_create(
                name=item['name'],
                category=category,
                defaults=defaults,
            )

            if created:
                self.stdout.write(self.style.SUCCESS(f'Added product: {product.name}'))
            else:
                self.stdout.write(f'Updated product: {product.name}')

            if item.get('image_url') and (created or not product.image):
                image_content = self._download_image(item['image_url'])
                if image_content:
                    filename = f"{slugify(product.name)}.jpg"
                    product.image.save(filename, image_content, save=True)

    def _download_image(self, url):
        try:
            with urlopen(url, timeout=20) as response:
                return ContentFile(response.read())
        except (HTTPError, URLError, TimeoutError) as exc:
            self.stderr.write(f'Could not download image from {url}: {exc}')
            return None


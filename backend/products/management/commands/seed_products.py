
from django.core.management.base import BaseCommand, CommandError
from django.contrib.auth import get_user_model
from products.models import Product


class Command(BaseCommand):
    help = 'Add sample HomeDecorHive products to the database'

    def handle(self, *args, **options):
        User = get_user_model()

        seller = User.objects.filter(user_type='seller').first()

        if not seller:
            raise CommandError(
                'No seller account found. Create a seller account first.'
            )

        catalogue = {
            'Living Room': [
                'Luna Velvet Sofa',
                'Nordic Coffee Table',
                'Comfort Lounge Chair',
                'Modern TV Console',
                'Oakwood Side Table',
                'Luxury Sectional Sofa',
                'Minimalist Bookshelf',
                'Round Accent Table',
                'Classic Recliner Chair',
                'Elegant Console Table',
                'Modern Floor Cabinet',
                'Cozy Fabric Ottoman',
            ],
            'Bedroom': [
                'Cloud Comfort Bed',
                'Classic Bedside Table',
                'Elegant Wardrobe',
                'Minimal Dressing Table',
                'Luxury King Bed',
                'Wooden Nightstand',
                'Modern Chest of Drawers',
                'Soft Upholstered Headboard',
                'Bedroom Storage Bench',
                'Contemporary Wardrobe',
                'Compact Study Desk',
                'Premium Bed Frame',
            ],
            'Dining': [
                'Oak Dining Table',
                'Modern Dining Chair',
                'Six Seater Dining Set',
                'Round Marble Table',
                'Wooden Bar Stool',
                'Elegant Dining Cabinet',
                'Compact Dining Table',
                'Luxury Dining Bench',
                'Classic Serving Trolley',
                'Modern Dining Set',
            ],
            'Wall Decor & Lighting': [
                'Abstract Wall Art',
                'Minimal Wall Clock',
                'Golden Pendant Light',
                'Modern Table Lamp',
                'Decorative Wall Mirror',
                'Ceramic Wall Vase',
                'Elegant Floor Lamp',
                'Geometric Wall Decor',
                'Vintage Wall Sconce',
                'Designer Ceiling Light',
            ],
            'Outdoor & Garden': [
                'Garden Lounge Chair',
                'Outdoor Coffee Table',
                'Patio Dining Set',
                'Rattan Garden Sofa',
                'Outdoor Planter Stand',
                'Balcony Bistro Set',
                'Garden Bench',
                'Outdoor Hanging Chair',
                'Wooden Patio Chair',
                'Garden Side Table',
            ],
        }

        details = {
            'Living Room': {
                'brand': 'Casa Living',
                'material': 'Solid Wood and Fabric',
                'dimensions': '180 x 85 x 80 cm',
                'image': 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900',
            },
            'Bedroom': {
                'brand': 'DreamSpace',
                'material': 'Engineered Wood',
                'dimensions': '200 x 180 x 100 cm',
                'image': 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900',
            },
            'Dining': {
                'brand': 'Oak & Co',
                'material': 'Solid Oak Wood',
                'dimensions': '160 x 90 x 75 cm',
                'image': 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900',
            },
            'Wall Decor & Lighting': {
                'brand': 'LumiDecor',
                'material': 'Metal and Glass',
                'dimensions': '60 x 40 x 15 cm',
                'image': 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900',
            },
            'Outdoor & Garden': {
                'brand': 'GreenNest',
                'material': 'Weather Resistant Wood',
                'dimensions': '120 x 80 x 75 cm',
                'image': 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=900',
            },
        }

        product_images = {
            'Luna Velvet Sofa': 'https://plus.unsplash.com/premium_photo-1683133884709-761d2340a2a9?q=80&w=1075&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Nordic Coffee Table': 'https://images.unsplash.com/photo-1777513538143-8525eb3943f6?w=900',
            'Comfort Lounge Chair': 'https://images.unsplash.com/photo-1619596662481-085e45d69762?w=900',
            'Modern TV Console': 'https://plus.unsplash.com/premium_photo-1683141318297-75a3d8e86476?q=80&w=782&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Oakwood Side Table': 'https://plus.unsplash.com/premium_photo-1681345599459-8dac0feb3491?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Luxury Sectional Sofa': 'https://images.unsplash.com/photo-1759722665610-e13e59aa117b?w=900',
            'Minimalist Bookshelf': 'https://images.unsplash.com/photo-1708161885729-63faff807840?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Round Accent Table': 'https://plus.unsplash.com/premium_photo-1771848251492-75d7c4881784?q=80&w=2022&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Classic Recliner Chair': 'https://images.unsplash.com/photo-1617364852223-75f57e78dc96?w=900',
            'Elegant Console Table': 'https://plus.unsplash.com/premium_photo-1681980018817-b36ab8848616?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Modern Floor Cabinet': 'https://images.unsplash.com/photo-1776395159820-922236b5adeb?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=900',
            'Cozy Fabric Ottoman': 'https://images.unsplash.com/photo-1593195150503-8e2a51338ff2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',

            'Cloud Comfort Bed': 'https://plus.unsplash.com/premium_photo-1671269705768-cad27668134c?q=80&w=1021&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Classic Bedside Table': 'https://images.unsplash.com/photo-1652155205433-52179159a15e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Elegant Wardrobe': 'https://plus.unsplash.com/premium_photo-1674773520163-c93eeb8cc2f7?q=80&w=713&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Minimal Dressing Table': 'https://images.unsplash.com/photo-1570974797119-9d44484cd541?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Luxury King Bed': 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Wooden Nightstand': 'https://images.unsplash.com/photo-1633945098489-6ffc53067860?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Modern Chest of Drawers': 'https://images.unsplash.com/photo-1786953835509-950e265ed7c8?w=900',
            'Soft Upholstered Headboard': 'https://images.unsplash.com/photo-1582582621959-48d27397dc69?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Bedroom Storage Bench': 'https://plus.unsplash.com/premium_photo-1683121302515-ca5c018bb3de?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Contemporary Wardrobe': 'https://plus.unsplash.com/premium_photo-1670076515866-73822a3d610d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Compact Study Desk': 'https://plus.unsplash.com/premium_photo-1732730224515-43bd75ebb2b4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Premium Bed Frame': 'https://images.unsplash.com/photo-1688384452844-8364c3e2fc28?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',

            'Oak Dining Table': 'https://images.unsplash.com/photo-1758977404038-8aa1845d6635?q=80&w=754&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Modern Dining Chair': 'https://images.unsplash.com/photo-1705320678447-78c5fe2615a7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Six Seater Dining Set': 'https://images.unsplash.com/photo-1758977403341-0104135995af?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Round Marble Table': 'https://images.unsplash.com/photo-1759264244719-94b45845fb92?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Wooden Bar Stool': 'https://images.unsplash.com/photo-1618520408841-61a1c5ee84d6?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Elegant Dining Cabinet': 'https://images.unsplash.com/photo-1635108197695-05184e426907?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Compact Dining Table': 'https://plus.unsplash.com/premium_photo-1744390858922-9a41b17ce9dc?q=80&w=1327&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Luxury Dining Bench': 'https://plus.unsplash.com/premium_photo-1734549547891-02d562030eb8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Classic Serving Trolley': 'https://images.unsplash.com/photo-1740650800248-2b31dbbb2559?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Modern Dining Set': 'https://plus.unsplash.com/premium_photo-1671269943736-3ffe2ac923f6?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',

            'Abstract Wall Art': 'https://plus.unsplash.com/premium_photo-1706287679114-6a9ca17fe9c5?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Minimal Wall Clock': 'https://images.unsplash.com/photo-1786363368368-fc8dbcc63e75?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Golden Pendant Light': 'https://plus.unsplash.com/premium_photo-1705762309794-0492f3c1fce8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Modern Table Lamp': 'https://plus.unsplash.com/premium_photo-1736194027949-b9ab72b2297b?w=900',
            'Decorative Wall Mirror': 'https://images.unsplash.com/photo-1592048401715-d18c53553bd0?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Ceramic Wall Vase': 'https://images.unsplash.com/photo-1672725063452-5f0115853ea5?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Elegant Floor Lamp': 'https://plus.unsplash.com/premium_photo-1706072613979-e2bddb367f41?w=900',
            'Geometric Wall Decor': 'https://images.unsplash.com/photo-1602145461357-e4aaae77482c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Vintage Wall Sconce': 'https://plus.unsplash.com/premium_photo-1668005190411-1042cd38522e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Designer Ceiling Light': 'https://plus.unsplash.com/premium_photo-1761033811768-ca65b391de85?q=80&w=714&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',

            'Garden Lounge Chair': 'https://plus.unsplash.com/premium_photo-1668073437554-b48d66e9f368?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Outdoor Coffee Table': 'https://plus.unsplash.com/premium_photo-1668472271984-fd54ed105325?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Patio Dining Set': 'https://plus.unsplash.com/premium_photo-1686231456409-30be0e7312e1?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Rattan Garden Sofa': 'https://images.unsplash.com/photo-1760304932568-8dd71389b129?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Outdoor Planter Stand': 'https://images.unsplash.com/photo-1635366936725-acf6c6814f08?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Balcony Bistro Set': 'https://images.unsplash.com/photo-1719266084633-24981ecdc417?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Garden Bench': 'https://images.unsplash.com/photo-1697443130875-954b19aabaef?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Outdoor Hanging Chair': 'https://images.unsplash.com/photo-1590361232060-61b9a025a068?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Wooden Patio Chair': 'https://plus.unsplash.com/premium_photo-1764254006340-cd980332e941?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'Garden Side Table': 'https://images.unsplash.com/photo-1778938383618-4b1e44321b7e?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        }

        all_titles = [
            title
            for titles in catalogue.values()
            for title in titles
        ]

        missing_images = set(all_titles) - set(product_images.keys())

        if missing_images:
            raise CommandError(
                f'Missing image URLs: {", ".join(sorted(missing_images))}'
            )

        invalid_images = [
            title
            for title, url in product_images.items()
            if not url.startswith((
                'https://images.unsplash.com/',
                'https://plus.unsplash.com/',
            ))
        ]

        if invalid_images:
            raise CommandError(
                f'Invalid direct image URLs: {", ".join(invalid_images)}'
            )

        limited_positions = {9, 11, 18, 20, 42, 50}

        position = 0
        created_count = 0
        updated_count = 0

        for category, titles in catalogue.items():
            category_details = details[category]

            for title in titles:
                position += 1

                product, created = Product.objects.update_or_create(
                    title=title,
                    defaults={
                        'brand': category_details['brand'],
                        'material': category_details['material'],
                        'dimensions': category_details['dimensions'],
                        'category': category,
                        'price': 2500 + position * 350,
                        'imageUrl': product_images[title],
                        'rating': 4.0 + (position % 10) / 10,
                        'total_reviews': position * 3,
                        'availability': True,
                        'is_limited': position in limited_positions,
                        'seller': seller,
                    }
                )

                if created:
                    created_count += 1
                else:
                    updated_count += 1

        self.stdout.write(
            self.style.SUCCESS(
                f'Successfully processed {position} products. '
                f'Created: {created_count}, Updated: {updated_count}'
            )
        )

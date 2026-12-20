from pathlib import Path

from django.conf import settings
from django.core.management.base import BaseCommand

from products.models import Product


PRODUCTS = [
    {
        'name': 'Belt Conveyor',
        'slug': 'belt-conveyor',
        'image': '/images/belt-conveyor.png',
        'shortDesc': 'Smooth and continuous horizontal or inclined movement for industrial goods and packaging lines.',
        'overview': 'Our Belt Conveyors are engineered for quiet, continuous, and reliable material transfer across manufacturing, packaging, and warehouse facilities. Built with heavy-duty MS or SS frames and industrial-grade PVC/PU/Rubber belts.',
        'features': [
            'Low-noise, vibration-free continuous operation',
            'Available in flat, inclined, and cleated belt designs',
            'Variable speed control (VFD) for smooth line synchronization',
            'Easy belt tracking and low maintenance design',
        ],
        'specs': {
            'Frame Material': 'Mild Steel (Powder Coated) / Stainless Steel (SS304)',
            'Belt Type': 'PVC / PU / Rubber (2-Ply & 3-Ply)',
            'Belt Width': '300 mm to 1200 mm (Customisable)',
            'Load Capacity': 'Up to 100 kg/m',
            'Drive Motor': '0.5 HP to 5 HP Geared Motor',
        },
    },
    {
        'name': 'Gravity Roller Conveyor',
        'slug': 'gravity-roller-conveyor',
        'image': '/images/Gravity-Roller.png',
        'shortDesc': 'Non-powered, cost-effective roller tracks for effortless manual carton and box movement.',
        'overview': 'Gravity Roller Conveyors use natural downward slope or manual push to move flat-bottomed cartons, totes, and trays without electricity—making them the most economical solution for packing stations and dispatch zones.',
        'features': [
            'Zero power consumption and minimal operating cost',
            'Modular straight and curved sections available',
            'Adjustable leg heights for ergonomic operator workflow',
            'Quick installation and easy relocation',
        ],
        'specs': {
            'Roller Material': 'Galvanized Steel / PVC / Stainless Steel',
            'Roller Diameter': '38 mm, 50 mm, 60 mm',
            'Roller Pitch': '75 mm, 100 mm, 150 mm',
            'Frame Construction': 'C-Channel MS / SS Frame',
            'Load Capacity': 'Up to 150 kg/m',
        },
    },
    {
        'name': 'Powered Roller Conveyor',
        'slug': 'powered-roller-conveyor',
        'image': '/images/Powered-Roller.png',
        'shortDesc': 'Motorized roller systems engineered for controlled, automated transport of heavy loads.',
        'overview': 'Powered Roller Conveyors provide precise, automated movement for heavy boxes, crates, and pallets. Ideal for accumulation zones, automated sorting lines, and heavy-duty assembly operations.',
        'features': [
            'Chain-driven or belt-driven positive roller rotation',
            'Handles heavy cartons, pallets, and totes smoothly',
            'Sensor-based start/stop automation compatibility',
            'Rugged structural steel frame for 24/7 operation',
        ],
        'specs': {
            'Drive Mechanism': 'Chain-to-Chain / Poly-V Belt / Motorized Roller',
            'Roller Diameter': '50 mm to 89 mm Heavy-Duty',
            'Conveying Speed': '5 to 30 meters/min',
            'Load Capacity': 'Up to 500 kg/m',
            'Control Panel': 'DOL / VFD with Emergency Stop',
        },
    },
    {
        'name': 'Slat / Chain Conveyor',
        'slug': 'slat-chain-conveyor',
        'image': '/images/slat-chain.png',
        'shortDesc': 'Heavy-duty steel or polymer slats and chains built for rugged, high-load industrial operations.',
        'overview': 'Slat and Chain Conveyors are built to withstand extreme loads, sharp-edged components, oily environments, and high temperatures where standard belts cannot perform.',
        'features': [
            'High impact and heat resistance for tough environments',
            'Positive drive eliminates slippage under heavy loads',
            'Available in MS, SS, and acetal modular slats',
            'Long service life with replaceable slat plates',
        ],
        'specs': {
            'Slat Material': 'Mild Steel / SS304 / Engineering Polymer',
            'Chain Type': 'Heavy-Duty Hollow Pin / Roller Chain',
            'Pitch Size': '38.1 mm, 50.8 mm, 101.6 mm',
            'Load Capacity': 'Up to 1000 kg/m',
            'Applications': 'Bottling, Automotive, Foundry & Heavy Parts',
        },
    },
    {
        'name': 'Flexible Conveyor',
        'slug': 'flexible-conveyor',
        'image': '/images/Flexible-conveyor.png',
        'shortDesc': 'Bendable, portable conveyor sections designed to adapt around tight factory floor layouts.',
        'overview': 'Flexible Conveyors curve, twist, and adjust to connect multiple machines or workstations without fixed structural modifications. Mounted on lockable castor wheels for instant deployment.',
        'features': [
            'Curves smoothly up to 180 degrees around obstacles',
            'Heavy-duty swivel castors with brakes for mobility',
            'Height-adjustable telescopic legs',
            'Ideal for temporary lines and packaging connections',
        ],
        'specs': {
            'Roller / Skate Wheel': 'Steel Skate Wheels / PVC Rollers',
            'Width Options': '450 mm, 600 mm, 750 mm',
            'Height Range': '650 mm to 1050 mm (Adjustable)',
            'Mobility': 'Heavy-Duty Swivel Castors with Locks',
            'Load Capacity': 'Up to 60 kg/m',
        },
    },
    {
        'name': 'Loading & Unloading Conveyor',
        'slug': 'loading-unloading-conveyor',
        'image': '/images/Loading-Unloading.png',
        'shortDesc': 'Mobile inclined belt systems that speed up truck and container loading with minimal labor.',
        'overview': 'Loading & Unloading Conveyors dramatically cut vehicle turnaround time in warehouses and dispatch bays. Hydraulic height adjustment allows easy reach into trucks and containers.',
        'features': [
            'Reversible belt direction for both loading and unloading',
            'Hydraulic or motorized boom height adjustment',
            'Rough-top grip belt prevents bag or carton slip on inclines',
            'Heavy-duty wheels for easy dock movement',
        ],
        'specs': {
            'Belt Type': 'Rough-Top Non-Slip Rubber / PVC Belt',
            'Boom Length': '6 meters to 15 meters',
            'Height Adjustment': 'Hydraulic Cylinder / Winch Mechanism',
            'Operation': 'Forward & Reverse Switch Control',
            'Load Capacity': 'Up to 75 kg per bag/carton',
        },
    },
    {
        'name': 'Telescopic Conveyor',
        'slug': 'telescopic-conveyor',
        'image': '/images/Telescopic.png',
        'shortDesc': 'Multi-stage extendable boom conveyors built for deep dock-to-truck trailer loading.',
        'overview': 'Telescopic Belt Conveyors extend directly into the full length of 20ft and 40ft containers without requiring floor supports inside the trailer—maximizing dock efficiency and worker ergonomics.',
        'features': [
            '2-stage, 3-stage, or 4-stage cantilevered extension',
            'No support legs required inside the container',
            'Operator-controlled joystick at the front boom tip',
            'Built-in LED work lights and safety sensors',
        ],
        'specs': {
            'Extension Stages': '2 / 3 / 4 Telescopic Stages',
            'Extended Reach': 'Up to 18 meters',
            'Belt Width': '600 mm / 800 mm',
            'Conveying Speed': '10 to 35 meters/min (Variable)',
            'Safety Features': 'Under-boom Safety Trip Bar & E-Stop',
        },
    },
    {
        'name': 'Checkweigher Conveyor',
        'slug': 'checkweigher-conveyor',
        'image': '/images/Check-weigher.png',
        'shortDesc': 'High-precision in-motion weighing conveyors for automated quality control and weight sorting.',
        'overview': 'In-Motion Checkweigher Conveyors verify product weight at high line speeds and automatically reject underweight or overweight packages—ensuring 100% compliance in food, FMCG, and pharma lines.',
        'features': [
            'High-accuracy load cell for real-time dynamic weighing',
            'Automatic pneumatic pusher or air-jet rejector',
            'Touchscreen HMI with batch statistics and memory',
            'Hygienic SS304 washdown construction',
        ],
        'specs': {
            'Weighing Range': '50 g to 50 kg (Model Dependent)',
            'Accuracy': '±0.5 g to ±5 g',
            'Throughput Speed': 'Up to 120 packs/min',
            'Construction': 'Stainless Steel SS304',
            'Rejection System': 'Pneumatic Pusher / Flipper Gate',
        },
    },
    {
        'name': 'Assembly Line Conveyor',
        'slug': 'assembly-line-conveyor',
        'image': '/images/assembly-line.png',
        'shortDesc': 'Synchronized workstation conveyors engineered to streamline multi-stage manufacturing.',
        'overview': 'Our Assembly Line Conveyors integrate worktables, overhead lighting, pneumatic tool rails, and power sockets into a single lean production line—boosting worker output and quality.',
        'features': [
            'Integrated side worktables and component bins',
            'Overhead LED task lighting and tool balancers',
            'Continuous or indexing step-by-step drive modes',
            'Modular design for future line expansion',
        ],
        'specs': {
            'Configuration': 'Single-Side or Double-Side Workstations',
            'Conveyor Type': 'Flat Belt / Pallet Roller / Modular Belt',
            'Accessories': 'LED Light Bar, Air Line, Power Sockets',
            'Speed Control': 'Stepless VFD Speed Controller',
            'Applications': 'Electronics, Appliances, Auto Components',
        },
    },
    {
        'name': 'Expandable Conveyor',
        'slug': 'expandable-conveyor',
        'image': '/images/expandable-conveyor.png',
        'shortDesc': 'Accordion-style retractable roller conveyors for quick warehouse dispatch and compact storage.',
        'overview': 'Expandable Scissor Conveyors stretch out when needed for parcel sorting or truck loading and fold down to a fraction of their length when not in use—saving valuable warehouse floor space.',
        'features': [
            'Expands up to 3x–4x its folded length',
            'Flexible scissor side-frames bend around corners',
            'Available in gravity skate-wheel or motorized roller variants',
            'Compact storage footprint when retracted',
        ],
        'specs': {
            'Expanded Length': '3 meters to 12 meters',
            'Retracted Length': '1.1 meters to 3.5 meters',
            'Roller Options': 'Steel Rollers / Nylon Skate Wheels',
            'Frame Material': 'Zinc-Plated High-Tensile Steel',
            'Load Capacity': 'Up to 80 kg/m',
        },
    },
    {
        'name': 'Printing Conveyor',
        'slug': 'printing-conveyor',
        'image': '/images/printing-conveyor.png',
        'shortDesc': 'Stable, vibration-free belt conveyors designed for batch coding, inkjet printing, and labeling.',
        'overview': 'Printing Conveyors are precision-built to feed pouches, cartons, and bottles smoothly past TIJ/CIJ inkjet printers, laser coders, and labeling heads without smudge or misalignment.',
        'features': [
            'Ultra-smooth belt tracking for crisp batch & MRP printing',
            'Adjustable side guide rails for accurate product alignment',
            'Built-in mounting bracket for printer & sensor heads',
            'Compact tabletop or floor-standing models',
        ],
        'specs': {
            'Belt Material': 'Anti-Static Smooth PVC / PU Belt',
            'Conveyor Length': '1000 mm to 2000 mm',
            'Belt Width': '200 mm to 400 mm',
            'Speed Range': '5 to 45 meters/min (VFD Controlled)',
            'Compatibility': 'TIJ, CIJ, Laser Coders & Labellers',
        },
    },
    {
        'name': 'Stacker Conveyor 360',
        'slug': 'stacker-conveyor-360',
        'image': '/images/stacker-conveyor.png',
        'shortDesc': '360-degree radial stacking conveyors for high-volume bulk material stockpiling and handling.',
        'overview': 'Stacker Conveyor 360 systems feature a rotating radial undercarriage that pivots smoothly in a full arc, enabling high-capacity stockpiling, hopper feeding, and multi-bay distribution.',
        'features': [
            '360-degree radial pivot mobility on heavy-duty wheels',
            'High-angle chevron or troughed belt for bulk transfer',
            'Hydraulic elevation control for variable discharge height',
            'Reduces loader handling and material degradation',
        ],
        'specs': {
            'Rotation Range': 'Up to 360° Radial Pivot',
            'Belt Profile': 'Troughed Plain / Chevron Cleated Belt',
            'Conveyor Length': '8 meters to 20 meters',
            'Throughput': 'Up to 150 Tons/Hour (Material Dependent)',
            'Drive System': 'Heavy-Duty Gear Box + Radial Drive',
        },
    },
]


class Command(BaseCommand):
    help = 'Import the 12 existing React product records into Django'

    def find_media_image(self, react_image_path):
        media_root = Path(settings.MEDIA_ROOT)
        if not react_image_path or not media_root.exists():
            return ''

        basename = Path(react_image_path).name.lower()
        for candidate in media_root.rglob('*'):
            if candidate.is_file() and candidate.name.lower() == basename:
                return candidate.relative_to(media_root).as_posix()

        return ''

    def handle(self, *args, **options):
        created_count = 0
        updated_count = 0

        for product_data in PRODUCTS:
            _, created = Product.objects.update_or_create(
                slug=product_data['slug'],
                defaults={
                    'name': product_data['name'],
                    'image': self.find_media_image(product_data['image']),
                    'short_desc': product_data['shortDesc'],
                    'overview': product_data['overview'],
                    'features': product_data['features'],
                    'specs': product_data['specs'],
                    'is_active': True,
                },
            )

            if created:
                created_count += 1
            else:
                updated_count += 1

        self.stdout.write(
            self.style.SUCCESS(
                f'Imported 12 products: {created_count} created, {updated_count} updated.'
            )
        )

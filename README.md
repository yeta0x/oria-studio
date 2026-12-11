ORIA STUDIO

A Django-based e-commerce platform for handmade products.

ORIA STUDIO is a web-based marketplace project designed to provide a clean and intuitive shopping experience for handmade products. The platform aims to connect independent creators with customers through a simple and accessible online store.

Project Status: Under Development

Overview
The project focuses on building a functional e-commerce platform with product discovery, shopping cart functionality, order processing, and store management.

The application is being developed with Django, alongside standard frontend technologies.

Planned Features

Product Management
Product listings and detail pages
Product images and pricing
Product availability management

Customer Experience
Browse and explore products
Add products to a shopping cart
Submit shipping information
Place orders

Order Management
Receive and manage customer orders
Access customer and shipping information
Update order statuses
Manage order fulfillment

Payment Integration
Online payment gateway integration

Notifications
Seller notifications for new orders
Customer notifications for order status updates

Technology Stack
Backend: Python, Django
Frontend: HTML, CSS, JavaScript
Database: SQLite (development)
Version Control: Git & GitHub

Project Structure
ORIA-STUDIO/
├── config/
├── core/
│   ├── migrations/
│   ├── static/
│   │   └── core/
│   │       ├── css/
│   │       ├── fonts/
│   │       └── js/
│   └── templates/
│       └── core/
├── docs/
├── manage.py
├── .gitignore
└── README.md

Local Development
Clone the repository:
git clone <YOUR_REPOSITORY_URL>
cd ORIA-STUDIO
Create and activate a virtual environment:
python -m venv .venv
Install dependencies:
pip install -r requirements.txt
Run database migrations:
python manage.py migrate
Start the development server:
python manage.py runserver
Open the application at:
http://127.0.0.1:8000/

Development Goals
The project is being developed with an emphasis on:
Clean and maintainable code
Responsive user interfaces
Practical Django development
Reliable order management
A consistent and recognizable visual identity

License
No license has been specified yet.
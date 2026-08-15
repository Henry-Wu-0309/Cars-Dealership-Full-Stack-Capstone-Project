from .models import CarMake, CarModel


def initiate():
    car_make_data = [
        {"name": "NISSAN", "description": "Great cars. Japanese technology", "country": "Japan"},
        {"name": "Mercedes", "description": "Set the standard in luxury", "country": "Germany"},
        {"name": "Audi", "description": "Vorsprung durch Technik", "country": "Germany"},
        {"name": "Kia", "description": "Movement that inspires", "country": "South Korea"},
        {"name": "Toyota", "description": "Reliable and durable vehicles", "country": "Japan"},
        {"name": "Honda", "description": "The Power of Dreams", "country": "Japan"},
        {"name": "Ford", "description": "Built Ford Tough", "country": "USA"},
    ]

    car_make_instances = []
    for data in car_make_data:
        make, created = CarMake.objects.get_or_create(
            name=data["name"],
            defaults={"description": data["description"], "country": data.get("country", "")}
        )
        car_make_instances.append(make)

    car_model_data = [
        {"name": "Pathfinder", "type": "SUV", "year": 2023, "car_make": car_make_instances[0], "dealer_id": 1},
        {"name": "Qashqai", "type": "SUV", "year": 2023, "car_make": car_make_instances[0], "dealer_id": 1},
        {"name": "X-Trail", "type": "SUV", "year": 2023, "car_make": car_make_instances[0], "dealer_id": 1},
        {"name": "Altima", "type": "SEDAN", "year": 2022, "car_make": car_make_instances[0], "dealer_id": 2},
        {"name": "A-Class", "type": "SEDAN", "year": 2023, "car_make": car_make_instances[1], "dealer_id": 2},
        {"name": "C-Class", "type": "SEDAN", "year": 2023, "car_make": car_make_instances[1], "dealer_id": 2},
        {"name": "E-Class", "type": "SEDAN", "year": 2023, "car_make": car_make_instances[1], "dealer_id": 3},
        {"name": "GLC", "type": "SUV", "year": 2023, "car_make": car_make_instances[1], "dealer_id": 3},
        {"name": "A4", "type": "SEDAN", "year": 2023, "car_make": car_make_instances[2], "dealer_id": 3},
        {"name": "A6", "type": "SEDAN", "year": 2023, "car_make": car_make_instances[2], "dealer_id": 4},
        {"name": "Q5", "type": "SUV", "year": 2023, "car_make": car_make_instances[2], "dealer_id": 4},
        {"name": "Sorrento", "type": "SUV", "year": 2023, "car_make": car_make_instances[3], "dealer_id": 4},
        {"name": "Carnival", "type": "SUV", "year": 2023, "car_make": car_make_instances[3], "dealer_id": 5},
        {"name": "Cerato", "type": "SEDAN", "year": 2023, "car_make": car_make_instances[3], "dealer_id": 5},
        {"name": "Corolla", "type": "SEDAN", "year": 2023, "car_make": car_make_instances[4], "dealer_id": 5},
        {"name": "Camry", "type": "SEDAN", "year": 2023, "car_make": car_make_instances[4], "dealer_id": 6},
        {"name": "RAV4", "type": "SUV", "year": 2023, "car_make": car_make_instances[4], "dealer_id": 6},
        {"name": "Civic", "type": "SEDAN", "year": 2023, "car_make": car_make_instances[5], "dealer_id": 7},
        {"name": "Accord", "type": "SEDAN", "year": 2023, "car_make": car_make_instances[5], "dealer_id": 7},
        {"name": "CR-V", "type": "SUV", "year": 2023, "car_make": car_make_instances[5], "dealer_id": 8},
        {"name": "Explorer", "type": "SUV", "year": 2023, "car_make": car_make_instances[6], "dealer_id": 9},
        {"name": "F-150", "type": "TRUCK", "year": 2023, "car_make": car_make_instances[6], "dealer_id": 10},
    ]

    for data in car_model_data:
        CarModel.objects.get_or_create(
            name=data["name"],
            car_make=data["car_make"],
            type=data["type"],
            year=data["year"],
            dealer_id=data.get("dealer_id")
        )
    print("Database populated successfully with CarMake and CarModel records.")

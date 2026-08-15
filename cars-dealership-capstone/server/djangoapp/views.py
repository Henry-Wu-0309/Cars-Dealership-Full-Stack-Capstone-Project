import json
import logging
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from .models import CarMake, CarModel
from .populate import initiate
from .restapis import get_request, analyze_review_sentiments, post_review

logger = logging.getLogger(__name__)


@csrf_exempt
def login_user(request):
    """Handle sign-in requests."""
    if request.method == "POST":
        data = json.loads(request.body)
        username = data.get('userName')
        password = data.get('password')
        user = authenticate(username=username, password=password)
        data = {"userName": username}
        if user is not None:
            login(request, user)
            data = {
                "userName": username,
                "status": "Authenticated",
                "firstName": user.first_name,
                "lastName": user.last_name,
            }
        else:
            data = {"userName": username, "status": "Failed"}
        return JsonResponse(data)
    return JsonResponse({"error": "Invalid request method"}, status=400)


def logout_user(request):
    """Handle sign-out requests."""
    logout(request)
    return JsonResponse({"userName": ""})


@csrf_exempt
def registration(request):
    """Handle sign-up requests."""
    if request.method == "POST":
        data = json.loads(request.body)
        username = data.get('userName')
        password = data.get('password')
        first_name = data.get('firstName', '')
        last_name = data.get('lastName', '')
        email = data.get('email', '')

        username_exist = False
        try:
            User.objects.get(username=username)
            username_exist = True
        except User.DoesNotExist:
            logger.debug("%s is a new user", username)

        if not username_exist:
            user = User.objects.create_user(
                username=username,
                first_name=first_name,
                last_name=last_name,
                password=password,
                email=email
            )
            login(request, user)
            return JsonResponse({
                "userName": username,
                "status": "Authenticated",
                "firstName": first_name,
                "lastName": last_name
            })
        else:
            return JsonResponse({"userName": username, "error": "Already Registered"})
    return JsonResponse({"error": "Invalid request method"}, status=400)


def get_cars(request):
    """Return all car models and makes. Populate initial data if empty."""
    count = CarMake.objects.count()
    if count == 0:
        initiate()

    car_models = CarModel.objects.select_related('car_make')
    cars = []
    for car_model in car_models:
        cars.append({
            "CarModel": car_model.name,
            "CarMake": car_model.car_make.name,
            "Type": car_model.type,
            "Year": car_model.year,
            "DealerId": car_model.dealer_id,
        })
    return JsonResponse({"CarModels": cars})


def get_dealerships(request, state="all"):
    """Get dealerships list or dealerships filtered by state."""
    if state == "all":
        endpoint = "/fetchDealers"
    else:
        endpoint = f"/fetchDealers/{state}"

    dealerships = get_request(endpoint)
    if dealerships is not None:
        return JsonResponse({"status": 200, "dealers": dealerships})
    return JsonResponse({"status": 500, "message": "Failed to fetch dealerships"})


def get_dealer_details(request, dealer_id):
    """Get details for a specific dealership by ID."""
    if dealer_id:
        endpoint = f"/fetchDealer/{dealer_id}"
        dealership = get_request(endpoint)
        if dealership is not None:
            return JsonResponse({"status": 200, "dealer": dealership})
        return JsonResponse({"status": 404, "message": "Dealer not found"})
    return JsonResponse({"status": 400, "message": "Bad Request"})


def get_dealer_reviews(request, dealer_id):
    """Get reviews of a dealer and annotate with sentiment analysis."""
    if dealer_id:
        endpoint = f"/fetchReviews/dealer/{dealer_id}"
        reviews = get_request(endpoint)
        if reviews is not None:
            for review_detail in reviews:
                review_text = review_detail.get('review', '')
                sentiment_response = analyze_review_sentiments(review_text)
                review_detail['sentiment'] = sentiment_response.get('sentiment', 'neutral')
            return JsonResponse({"status": 200, "reviews": reviews})
        return JsonResponse({"status": 200, "reviews": []})
    return JsonResponse({"status": 400, "message": "Bad Request"})


@csrf_exempt
def add_review(request):
    """Submit a new review for a dealership."""
    if request.method == "POST":
        if not request.user.is_anonymous:
            data = json.loads(request.body)
            try:
                post_review(data)
                return JsonResponse({"status": 200})
            except Exception as err:
                logger.error("Error in posting review: %s", err)
                return JsonResponse({"status": 500, "message": "Error in posting review"})
        else:
            # Allow review submission if username is passed in body for tokenless requests
            data = json.loads(request.body)
            try:
                post_review(data)
                return JsonResponse({"status": 200})
            except Exception as err:
                logger.error("Error in posting review: %s", err)
                return JsonResponse({"status": 401, "message": "Unauthorized"})
    return JsonResponse({"status": 400, "message": "Invalid request"})

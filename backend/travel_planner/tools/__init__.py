"""LangChain tools available to the travel agent."""

from .weather import get_weather
from .places import search_attractions, search_restaurants, search_hotels, search_activities
from .calculator import calculator
from .formatting import format_response
from .budget_validator import validate_budget

TOOLS = [
    get_weather,
    search_attractions,
    search_restaurants,
    search_hotels,
    search_activities,
    calculator,
    format_response,
    validate_budget,
]

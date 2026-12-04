# ADDED: tools/types.py is imported by the page's main.py and tools/get_weather.py but never shown.
from typing import TypedDict


class WeatherResult(TypedDict):  # ADDED
    city: str
    temperature: int
    humidity: int
    wind_speed: int
    feels_like: int
    conditions: str


class Flight(TypedDict, total=False):  # ADDED
    airline: str
    flightNumber: str
    origin: str
    destination: str

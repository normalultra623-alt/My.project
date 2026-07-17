from django.shortcuts import render
from .models import Hero, Counter
# Create your views here.

def home(request):
    hero = Hero.objects.first()
    counters = Counter.objects.filter(hero=hero).order_by('order')
    return render(request, 'home.html', {'hero': hero, 'counters': counters})



def contact(request):
    return render(request, 'contact.html')

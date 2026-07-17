from django.shortcuts import redirect, render

# Create your views here.

def login_view(request):
    return render(request,'login.html')


def register_view(request):
    return render(request,'register.html')


def logout_view(request):
    return redirect('user:login')

from django.db import models

# Create your models here.


class Hero(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()
    image = models.ImageField(upload_to="hero/")

    def __str__(self):
        return self.title

class Counter(models.Model):
    hero = models.ForeignKey(Hero, on_delete=models.CASCADE, related_name="counters")
    number = models.CharField(max_length=50)
    title = models.CharField(max_length=100)
    order = models.PositiveIntegerField(default=0)
    def __str__(self):
        return self.title


class Feature(models.Model):
    hero = models.ForeignKey(Hero, on_delete=models.CASCADE, related_name="features")
    icon = models.CharField(max_length=10)
    title = models.CharField(max_length=100)
    text = models.TextField()
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order"]

    def __str__(self):
        return self.title



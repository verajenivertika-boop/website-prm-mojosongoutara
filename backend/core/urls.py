from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    ProfilPRMViewSet,
    PengurusViewSet,
    LayananProgramViewSet,
    BeritaViewSet,
    AgendaViewSet,
    PesanMasyarakatViewSet,
)

router = DefaultRouter()
router.register(r'profil', ProfilPRMViewSet)
router.register(r'pengurus', PengurusViewSet)
router.register(r'layanan', LayananProgramViewSet)
router.register(r'berita', BeritaViewSet)
router.register(r'agenda', AgendaViewSet)
router.register(r'pesan', PesanMasyarakatViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
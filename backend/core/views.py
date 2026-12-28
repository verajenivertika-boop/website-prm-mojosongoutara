from .pagination import BeritaPagination
from rest_framework import viewsets, permissions, mixins, filters
from .models import ProfilPRM, Pengurus, LayananProgram, Berita, Agenda, PesanMasyarakat
from .serializers import (
    ProfilPRMSerializer,
    PengurusSerializer,
    LayananProgramSerializer,
    BeritaSerializer,
    AgendaSerializer,
    PesanMasyarakatSerializer,
)

class IsAdminOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_staff)

class ProfilPRMViewSet(viewsets.ModelViewSet):
    queryset = ProfilPRM.objects.all()
    serializer_class = ProfilPRMSerializer
    permission_classes = [IsAdminOrReadOnly]

class PengurusViewSet(viewsets.ModelViewSet):
    queryset = Pengurus.objects.all()
    serializer_class = PengurusSerializer
    permission_classes = [IsAdminOrReadOnly]

class LayananProgramViewSet(viewsets.ModelViewSet):
    queryset = LayananProgram.objects.all()
    serializer_class = LayananProgramSerializer
    permission_classes = [IsAdminOrReadOnly]

class BeritaViewSet(viewsets.ModelViewSet):
    queryset = Berita.objects.filter(is_published=True)
    serializer_class = BeritaSerializer
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = 'slug'
    pagination_class = BeritaPagination
    filter_backends = [filters.SearchFilter]
    search_fields = ['judul', 'ringkasan', 'konten']

class AgendaViewSet(viewsets.ModelViewSet):
    queryset = Agenda.objects.all()
    serializer_class = AgendaSerializer
    permission_classes = [IsAdminOrReadOnly]

    def get_queryset(self):
        queryset = Agenda.objects.all()
        tanggal = self.request.query_params.get('tanggal')

        if tanggal:
            queryset = queryset.filter(tanggal_mulai__date=tanggal)

        return queryset

class PesanMasyarakatViewSet(mixins.CreateModelMixin, mixins.ListModelMixin, viewsets.GenericViewSet):
    queryset = PesanMasyarakat.objects.all()
    serializer_class = PesanMasyarakatSerializer

    def get_permissions(self):
        if self.action == 'create':
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]
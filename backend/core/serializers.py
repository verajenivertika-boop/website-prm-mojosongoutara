from rest_framework import serializers
from .models import ProfilPRM, Pengurus, LayananProgram, Berita, Agenda, PesanMasyarakat


class SafeImageField(serializers.ImageField):
    def to_representation(self, value):
        if not value:
            return None
        try:
            return value.url
        except Exception:
            return None


class ProfilPRMSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProfilPRM
        fields = '__all__'


class PengurusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pengurus
        fields = '__all__'


class LayananProgramSerializer(serializers.ModelSerializer):
    gambar = SafeImageField(required=False, allow_null=True)

    class Meta:
        model = LayananProgram
        fields = '__all__'


class BeritaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Berita
        fields = '__all__'


class AgendaSerializer(serializers.ModelSerializer):
    gambar = SafeImageField(required=False, allow_null=True)

    class Meta:
        model = Agenda
        fields = '__all__'


class PesanMasyarakatSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanMasyarakat
        fields = '__all__'
        read_only_fields = ('dikirim_pada', 'sudah_dibaca')
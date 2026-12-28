
from rest_framework.test import APITestCase
from rest_framework import status


class APIPublicTest(APITestCase):

    def test_api_berita_dapat_diakses(self):
        response = self.client.get('/api/berita/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_api_agenda_dapat_diakses(self):
        response = self.client.get('/api/agenda/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)

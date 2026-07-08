from django.test import TestCase
from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from apps.users.models import Role

User = get_user_model()


class UserModelTests(TestCase):
    def test_create_user(self):
        """Verify custom User models work with email field."""
        user = User.objects.create_user(
            email='test@aifusion.com',
            password='testpassword123',
            username='test@aifusion.com'
        )
        self.assertEqual(user.email, 'test@aifusion.com')
        self.assertTrue(user.check_password('testpassword123'))


class AuthEndpointTests(APITestCase):
    def setUp(self):
        self.register_url = reverse('register')
        self.login_url = reverse('token_obtain_pair')
        self.user_data = {
            'email': 'user@aifusion.com',
            'password': 'strongpassword123',
            'first_name': 'Test',
            'last_name': 'Subject'
        }

    def test_user_registration_and_login(self):
        """Verify user registration view and subsequent JWT token retrieval."""
        # 1. Register User
        res_register = self.client.post(self.register_url, self.user_data, format='json')
        self.assertEqual(res_register.status_code, status.HTTP_201_CREATED)
        self.assertEqual(res_register.data['user']['email'], 'user@aifusion.com')

        # 2. Login User to get JWT access token
        login_data = {
            'email': 'user@aifusion.com',
            'password': 'strongpassword123'
        }
        res_login = self.client.post(self.login_url, login_data, format='json')
        self.assertEqual(res_login.status_code, status.HTTP_200_OK)
        self.assertIn('access', res_login.data)
        self.assertIn('refresh', res_login.data)

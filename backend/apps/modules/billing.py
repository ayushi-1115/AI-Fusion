import os
import stripe
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

STRIPE_API_KEY = os.getenv('STRIPE_SECRET_KEY', '')
if STRIPE_API_KEY:
    stripe.api_key = STRIPE_API_KEY


class StripeCheckoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        """Create a Stripe checkout session for a subscription plan."""
        plan_type = request.data.get('plan_type', 'pro')  # pro or enterprise
        price_map = {
            'pro': 'price_1TqtTQKHc1nzA3I7ZLr99hPa',
            'enterprise': 'price_1TqtbpKHc1nzA3I7VzYjXJGY'
        }
        
        target_price = price_map.get(plan_type, price_map['pro'])

        if not STRIPE_API_KEY:
            # High-fidelity mock session URL
            return Response({
                "checkout_url": f"https://checkout.stripe.com/pay/mock_session_{plan_type}"
            }, status=status.HTTP_200_OK)

        try:
            # Real Stripe session setup
            checkout_session = stripe.checkout.Session.create(
                line_items=[
                    {
                        'price': target_price,
                        'quantity': 1,
                    },
                ],
                mode='subscription',
                success_url=request.build_absolute_uri('/') + '?session_id={CHECKOUT_SESSION_ID}',
                cancel_url=request.build_absolute_uri('/'),
            )
            return Response({"checkout_url": checkout_session.url}, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def hello_world(request):
    """
    Una vista de API muy simple que devuelve un mensaje de Hola Mundo.
    Sirve para comprobar la conectividad entre el frontend y el backend.
    """
    return Response({"message": "Hola Mundo desde Django!"})

# Funcionalidades de Upload de Imagem para Alertas

## Visão Geral

Este módulo implementa funcionalidades para upload e recuperação de imagens associadas aos alertas do sistema de drones.

## Rotas Implementadas

### 1. Upload de Imagem para Alerta

**Endpoint:** `POST /alerts/upload-image`

**Descrição:** Faz upload de uma imagem base64 para um alerta específico baseado no tempo.

**Body:**
```json
{
  "imageBase64": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD...",
  "time": "2024-01-15T10:30:00.000Z"
}
```

**Resposta de Sucesso:**
```json
{
  "success": true,
  "message": "Imagem salva com sucesso",
  "alertId": "123e4567-e89b-12d3-a456-426614174000",
  "imagePath": "/images/123e4567-e89b-12d3-a456-426614174000.jpg"
}
```

**Possíveis Erros:**
- `404`: Alerta não encontrado para o tempo especificado
- `400`: Formato de imagem inválido
- `500`: Erro ao salvar imagem no sistema de arquivos

### 2. Recuperar Imagem do Alerta

**Endpoint:** `GET /alerts/:id/image`

**Descrição:** Retorna a imagem associada a um alerta específico.

**Parâmetros:**
- `id` (string): ID único do alerta

**Resposta:** Stream da imagem em formato JPEG

**Possíveis Erros:**
- `404`: Alerta não encontrado ou imagem não encontrada

### 3. Obter URL da Imagem do Alerta

**Endpoint:** `GET /alerts/:id/image-url`

**Descrição:** Retorna a URL para acessar a imagem de um alerta específico.

**Parâmetros:**
- `id` (string): ID único do alerta

**Resposta de Sucesso:**
```json
{
  "imageUrl": "/alerts/123e4567-e89b-12d3-a456-426614174000/image",
  "alertId": "123e4567-e89b-12d3-a456-426614174000"
}
```

## Arquitetura

### Componentes Criados

1. **Command:** `UploadAlertImageCommand`
2. **Handler:** `UploadAlertImageHandler`
3. **UseCase:** `UploadAlertImageUseCase`
4. **Controller:** `UploadAlertImageController`
5. **DTO:** `UploadAlertImageDTO`
6. **Query:** `FindAlertByTimeQuery`
7. **Handler:** `FindAlertByTimeHandler`
8. **Controller:** `GetAlertImageController`
9. **DTO:** `GetAlertImageDTO`

### Fluxo de Funcionamento

1. **Upload de Imagem:**
   - Recebe imagem base64 e tempo do alerta
   - Busca o alerta pelo tempo (com tolerância de 5 segundos)
   - Valida formato da imagem
   - Salva imagem na pasta `images/` com nome sendo o ID do alerta
   - Retorna confirmação de sucesso

2. **Recuperação de Imagem:**
   - Verifica se o alerta existe
   - Verifica se a imagem existe no sistema de arquivos
   - Retorna stream da imagem ou URL para acesso

### Estrutura de Arquivos

```
images/
├── {alert-id-1}.jpg
├── {alert-id-2}.jpg
└── ...
```

### Validações

- **Formato de Imagem:** Aceita base64 com ou sem prefixo `data:image/`
- **Tempo do Alerta:** Busca com tolerância de ±5 segundos
- **Existência:** Verifica se alerta e imagem existem antes de processar

## Integração com Frontend

O frontend pode enviar imagens usando o código Python fornecido:

```python
import base64
import cv2

# Converter frame para base64
_, buffer = cv2.imencode('.jpg', frame, [cv2.IMWRITE_JPEG_QUALITY, 80])
image_base64 = base64.b64encode(buffer).decode('utf-8')

# Enviar para API
payload = {
    "imageBase64": image_base64,
    "time": "2024-01-15T10:30:00.000Z"  # ISO string do tempo
}
```

Para recuperar a imagem, use a URL retornada pelo endpoint `/alerts/:id/image-url`.

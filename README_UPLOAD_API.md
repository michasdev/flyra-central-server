# API de Upload de Imagem para Alertas

## Visão Geral

Esta documentação explica como fazer upload de imagens para alertas existentes através da API do sistema central de drones.

## Endpoint de Upload

### POST `/alerts/upload-image`

**Descrição:** Faz upload de uma imagem base64 para um alerta específico baseado no tempo.

### Headers Necessários

```http
Content-Type: application/json
```

### Body da Requisição

```json
{
  "imageBase64": "string",
  "time": "string"
}
```

#### Parâmetros

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `imageBase64` | string | ✅ | Imagem codificada em base64 |
| `time` | string | ✅ | Tempo do alerta no formato ISO 8601 |

### Exemplo de Requisição

```bash
curl -X POST "http://localhost:3000/alerts/upload-image" \
  -H "Content-Type: application/json" \
  -d '{
    "imageBase64": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=",
    "time": "2024-01-15T10:30:00.000Z"
  }'
```

### Respostas

#### Sucesso (200 OK)

```json
{
  "success": true,
  "message": "Imagem salva com sucesso",
  "alertId": "123e4567-e89b-12d3-a456-426614174000",
  "imagePath": "/images/123e4567-e89b-12d3-a456-426614174000.jpg"
}
```

#### Erro - Alerta Não Encontrado (404)

```json
{
  "message": "Alerta não encontrado para o tempo especificado"
}
```

#### Erro - Formato Inválido (400)

```json
{
  "message": "Formato de imagem inválido"
}
```

#### Erro - Sistema de Arquivos (500)

```json
{
  "message": "Erro ao salvar imagem no sistema de arquivos"
}
```

## Como Funciona

### 1. Busca do Alerta
- O sistema busca o alerta pelo campo `time` fornecido
- Utiliza uma tolerância de ±5 segundos para encontrar o alerta correto
- Se não encontrar nenhum alerta no período, retorna erro 404

### 2. Validação da Imagem
- Verifica se o `imageBase64` é um formato válido
- Aceita tanto base64 puro quanto com prefixo `data:image/`
- Remove automaticamente o prefixo se presente

### 3. Salvamento
- Converte o base64 para buffer binário
- Salva o arquivo na pasta `images/` com nome `{alert-id}.jpg`
- Retorna informações de confirmação

## Formato da Imagem

### Base64 Aceito
```javascript
// Com prefixo (recomendado)
"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD..."

// Sem prefixo (também aceito)
"/9j/4AAQSkZJRgABAQAAAQABAAD..."
```

### Formatos Suportados
- **JPEG** (recomendado)
- **PNG**
- **GIF**
- **WebP**

## Considerações Importantes

### ⚠️ Tempo do Alerta
- O campo `time` deve corresponder exatamente ao tempo do alerta existente
- O sistema usa tolerância de ±5 segundos para encontrar o alerta
- Formato obrigatório: ISO 8601 (`YYYY-MM-DDTHH:mm:ss.sssZ`)

### 📏 Tamanho da Imagem
- Não há limite específico de tamanho, mas recomenda-se manter abaixo de 5MB
- Imagens muito grandes podem causar timeout na requisição

### 🔄 Idempotência
- Se uma imagem já existe para o alerta, ela será sobrescrita
- Não há verificação de duplicação

## Exemplo de Implementação

### JavaScript/Node.js
```javascript
const uploadAlertImage = async (imageBase64, alertTime) => {
  const response = await fetch('http://localhost:3000/alerts/upload-image', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      imageBase64: imageBase64,
      time: alertTime.toISOString()
    })
  });
  
  if (!response.ok) {
    throw new Error(`Erro ${response.status}: ${await response.text()}`);
  }
  
  return await response.json();
};
```

### Python
```python
import requests
from datetime import datetime

def upload_alert_image(image_base64, alert_time):
    url = "http://localhost:3000/alerts/upload-image"
    payload = {
        "imageBase64": image_base64,
        "time": alert_time.isoformat() + "Z"
    }
    
    response = requests.post(url, json=payload)
    response.raise_for_status()
    return response.json()
```

## Troubleshooting

### Erro "Alerta não encontrado"
- Verifique se o tempo está no formato correto (ISO 8601)
- Confirme se o alerta existe no sistema
- Considere a tolerância de ±5 segundos

### Erro "Formato de imagem inválido"
- Verifique se o base64 está correto
- Confirme se a imagem não está corrompida
- Teste com uma imagem menor primeiro

### Timeout na Requisição
- Reduza o tamanho da imagem
- Verifique a conexão de rede
- Considere comprimir a imagem antes do upload


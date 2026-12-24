# PaymentsApi

All URIs are relative to *https://api.example.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**createPayment**](PaymentsApi.md#createpayment) | **POST** /payments | Ініціювати платіж |
| [**getPayment**](PaymentsApi.md#getpayment) | **GET** /payments/{paymentId} | Отримати статус платежу |
| [**listPaymentsByOrder**](PaymentsApi.md#listpaymentsbyorder) | **GET** /orders/{orderId}/payments | Отримати всі платежі за замовленням |



## createPayment

> Payment createPayment(paymentInput)

Ініціювати платіж

### Example

```ts
import {
  Configuration,
  PaymentsApi,
} from 'ecommerce-sdk';
import type { CreatePaymentRequest } from 'ecommerce-sdk';

async function example() {
  console.log("🚀 Testing ecommerce-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PaymentsApi(config);

  const body = {
    // PaymentInput
    paymentInput: {"orderId":"ord-a1b2c3d4-0001","amount":208.98,"currency":"USD","method":"card"},
  } satisfies CreatePaymentRequest;

  try {
    const data = await api.createPayment(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **paymentInput** | [PaymentInput](PaymentInput.md) |  | |

### Return type

[**Payment**](Payment.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Платіж створено |  -  |
| **400** | Некоректний запит |  -  |
| **404** | Ресурс не знайдено |  -  |
| **409** | Бізнес-конфлікт (недозволений перехід статусу, дубль платежу) |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getPayment

> Payment getPayment(paymentId)

Отримати статус платежу

### Example

```ts
import {
  Configuration,
  PaymentsApi,
} from 'ecommerce-sdk';
import type { GetPaymentRequest } from 'ecommerce-sdk';

async function example() {
  console.log("🚀 Testing ecommerce-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PaymentsApi(config);

  const body = {
    // string
    paymentId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies GetPaymentRequest;

  try {
    const data = await api.getPayment(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **paymentId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**Payment**](Payment.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Успішно |  -  |
| **404** | Ресурс не знайдено |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listPaymentsByOrder

> ListPaymentsByOrder200Response listPaymentsByOrder(orderId)

Отримати всі платежі за замовленням

### Example

```ts
import {
  Configuration,
  PaymentsApi,
} from 'ecommerce-sdk';
import type { ListPaymentsByOrderRequest } from 'ecommerce-sdk';

async function example() {
  console.log("🚀 Testing ecommerce-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PaymentsApi(config);

  const body = {
    // string
    orderId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ListPaymentsByOrderRequest;

  try {
    const data = await api.listPaymentsByOrder(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **orderId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**ListPaymentsByOrder200Response**](ListPaymentsByOrder200Response.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Успішно |  -  |
| **404** | Ресурс не знайдено |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


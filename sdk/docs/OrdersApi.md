# OrdersApi

All URIs are relative to *https://api.example.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**cancelOrder**](OrdersApi.md#cancelorder) | **DELETE** /orders/{orderId} | Скасувати замовлення (soft-delete) |
| [**createOrder**](OrdersApi.md#createorder) | **POST** /orders | Створити нове замовлення |
| [**getOrder**](OrdersApi.md#getorder) | **GET** /orders/{orderId} | Отримати замовлення за ID |
| [**listOrders**](OrdersApi.md#listorders) | **GET** /orders | Отримати список замовлень |
| [**updateOrderStatus**](OrdersApi.md#updateorderstatusoperation) | **PATCH** /orders/{orderId} | Оновити статус замовлення |



## cancelOrder

> cancelOrder(orderId)

Скасувати замовлення (soft-delete)

### Example

```ts
import {
  Configuration,
  OrdersApi,
} from 'ecommerce-sdk';
import type { CancelOrderRequest } from 'ecommerce-sdk';

async function example() {
  console.log("🚀 Testing ecommerce-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OrdersApi(config);

  const body = {
    // string
    orderId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies CancelOrderRequest;

  try {
    const data = await api.cancelOrder(body);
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

`void` (Empty response body)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **204** | Замовлення скасовано |  -  |
| **401** | Не авторизовано |  -  |
| **404** | Ресурс не знайдено |  -  |
| **409** | Бізнес-конфлікт (недозволений перехід статусу, дубль платежу) |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createOrder

> Order createOrder(orderInput)

Створити нове замовлення

### Example

```ts
import {
  Configuration,
  OrdersApi,
} from 'ecommerce-sdk';
import type { CreateOrderRequest } from 'ecommerce-sdk';

async function example() {
  console.log("🚀 Testing ecommerce-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OrdersApi(config);

  const body = {
    // OrderInput
    orderInput: {"customerId":"c1f2a3b4-1234-5678-9abc-def012345678","items":[{"productId":"prod-001","quantity":2,"unitPrice":29.99},{"productId":"prod-042","quantity":1,"unitPrice":149.0}],"currency":"USD"},
  } satisfies CreateOrderRequest;

  try {
    const data = await api.createOrder(body);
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
| **orderInput** | [OrderInput](OrderInput.md) |  | |

### Return type

[**Order**](Order.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Замовлення створено |  -  |
| **400** | Некоректний запит |  -  |
| **401** | Не авторизовано |  -  |
| **422** | Семантично некоректні дані |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getOrder

> Order getOrder(orderId)

Отримати замовлення за ID

### Example

```ts
import {
  Configuration,
  OrdersApi,
} from 'ecommerce-sdk';
import type { GetOrderRequest } from 'ecommerce-sdk';

async function example() {
  console.log("🚀 Testing ecommerce-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OrdersApi(config);

  const body = {
    // string
    orderId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies GetOrderRequest;

  try {
    const data = await api.getOrder(body);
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

[**Order**](Order.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Успішно |  -  |
| **401** | Не авторизовано |  -  |
| **404** | Ресурс не знайдено |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listOrders

> OrderList listOrders(status, customerId, limit, offset, sort)

Отримати список замовлень

Повертає посторінковий список замовлень з можливістю фільтрації та сортування.

### Example

```ts
import {
  Configuration,
  OrdersApi,
} from 'ecommerce-sdk';
import type { ListOrdersRequest } from 'ecommerce-sdk';

async function example() {
  console.log("🚀 Testing ecommerce-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OrdersApi(config);

  const body = {
    // OrderStatus | Фільтр за статусом замовлення (optional)
    status: ...,
    // string | Фільтр за ID клієнта (optional)
    customerId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number (optional)
    limit: 56,
    // number (optional)
    offset: 56,
    // 'createdAt' | '-createdAt' | 'totalAmount' | '-totalAmount' | Поле для сортування. Префікс \'-\' — за спаданням (optional)
    sort: sort_example,
  } satisfies ListOrdersRequest;

  try {
    const data = await api.listOrders(body);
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
| **status** | `OrderStatus` | Фільтр за статусом замовлення | [Optional] [Defaults to `undefined`] [Enum: pending, paid, shipped, cancelled] |
| **customerId** | `string` | Фільтр за ID клієнта | [Optional] [Defaults to `undefined`] |
| **limit** | `number` |  | [Optional] [Defaults to `20`] |
| **offset** | `number` |  | [Optional] [Defaults to `0`] |
| **sort** | `createdAt`, `-createdAt`, `totalAmount`, `-totalAmount` | Поле для сортування. Префікс \&#39;-\&#39; — за спаданням | [Optional] [Defaults to `&#39;-createdAt&#39;`] [Enum: createdAt, -createdAt, totalAmount, -totalAmount] |

### Return type

[**OrderList**](OrderList.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Успішна відповідь |  -  |
| **400** | Некоректний запит |  -  |
| **401** | Не авторизовано |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateOrderStatus

> Order updateOrderStatus(orderId, updateOrderStatusRequest)

Оновити статус замовлення

### Example

```ts
import {
  Configuration,
  OrdersApi,
} from 'ecommerce-sdk';
import type { UpdateOrderStatusOperationRequest } from 'ecommerce-sdk';

async function example() {
  console.log("🚀 Testing ecommerce-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OrdersApi(config);

  const body = {
    // string
    orderId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // UpdateOrderStatusRequest
    updateOrderStatusRequest: ...,
  } satisfies UpdateOrderStatusOperationRequest;

  try {
    const data = await api.updateOrderStatus(body);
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
| **updateOrderStatusRequest** | [UpdateOrderStatusRequest](UpdateOrderStatusRequest.md) |  | |

### Return type

[**Order**](Order.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Статус оновлено |  -  |
| **400** | Некоректний запит |  -  |
| **401** | Не авторизовано |  -  |
| **404** | Ресурс не знайдено |  -  |
| **409** | Бізнес-конфлікт (недозволений перехід статусу, дубль платежу) |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


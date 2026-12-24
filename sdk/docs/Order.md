
# Order


## Properties

Name | Type
------------ | -------------
`id` | string
`customerId` | string
`status` | [OrderStatus](OrderStatus.md)
`items` | [Array&lt;OrderItem&gt;](OrderItem.md)
`totalAmount` | number
`currency` | string
`createdAt` | Date
`updatedAt` | Date

## Example

```typescript
import type { Order } from 'ecommerce-sdk'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "customerId": null,
  "status": null,
  "items": null,
  "totalAmount": null,
  "currency": null,
  "createdAt": null,
  "updatedAt": null,
} satisfies Order

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Order
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



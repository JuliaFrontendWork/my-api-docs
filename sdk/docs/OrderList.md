
# OrderList


## Properties

Name | Type
------------ | -------------
`data` | [Array&lt;Order&gt;](Order.md)
`pagination` | [OrderListPagination](OrderListPagination.md)

## Example

```typescript
import type { OrderList } from 'ecommerce-sdk'

// TODO: Update the object below with actual values
const example = {
  "data": null,
  "pagination": null,
} satisfies OrderList

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OrderList
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



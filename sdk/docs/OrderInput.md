
# OrderInput


## Properties

Name | Type
------------ | -------------
`customerId` | string
`items` | [Array&lt;OrderItem&gt;](OrderItem.md)
`currency` | string

## Example

```typescript
import type { OrderInput } from 'ecommerce-sdk'

// TODO: Update the object below with actual values
const example = {
  "customerId": null,
  "items": null,
  "currency": null,
} satisfies OrderInput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OrderInput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



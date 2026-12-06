[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelBlobResponseModel

Defined in: models.ts:4

Metadata returned for a model-scoped blob resource.

## Properties

### access\_tier?

> `optional` **access\_tier?**: `string` \| `null`

Defined in: models.ts:32

Storage access tier for the blob or artifact.

***

### application\_id?

> `optional` **application\_id?**: `string`

Defined in: models.ts:10

Application id reported by the API or worker.

***

### blob\_name?

> `optional` **blob\_name?**: `string` \| `null`

Defined in: models.ts:16

Blob name reported by the API or worker.

***

### blob\_version\_id?

> `optional` **blob\_version\_id?**: `string` \| `null`

Defined in: models.ts:22

Blob version id reported by the API or worker.

***

### container\_name?

> `optional` **container\_name?**: `string` \| `null`

Defined in: models.ts:18

Container name reported by the API or worker.

***

### created\_at?

> `optional` **created\_at?**: `string`

Defined in: models.ts:40

Created at reported by the API or worker.

***

### created\_by?

> `optional` **created\_by?**: `string` \| `null`

Defined in: models.ts:38

Created by reported by the API or worker.

***

### deleted\_at?

> `optional` **deleted\_at?**: `string` \| `null`

Defined in: models.ts:50

Deleted at reported by the API or worker.

***

### deleted\_by?

> `optional` **deleted\_by?**: `string` \| `null`

Defined in: models.ts:48

Deleted by reported by the API or worker.

***

### description?

> `optional` **description?**: `string` \| `null`

Defined in: models.ts:14

Human-readable description of the resource.

***

### encryption\_algorithm\_name?

> `optional` **encryption\_algorithm\_name?**: `string` \| `null`

Defined in: models.ts:36

Encryption algorithm name reported by the API or worker.

***

### extension\_type?

> `optional` **extension\_type?**: `string` \| `null`

Defined in: models.ts:30

Extension type reported by the API or worker.

***

### file\_size\_bytes?

> `optional` **file\_size\_bytes?**: `number`

Defined in: models.ts:24

Size of the stored file in bytes.

***

### id?

> `optional` **id?**: `string`

Defined in: models.ts:6

Identifier of the blob.

***

### is\_deleted?

> `optional` **is\_deleted?**: `boolean`

Defined in: models.ts:46

Indicates whether the resource is deleted.

***

### is\_encrypted?

> `optional` **is\_encrypted?**: `boolean` \| `null`

Defined in: models.ts:34

Indicates whether the resource is encrypted.

***

### last\_access\_at?

> `optional` **last\_access\_at?**: `string` \| `null`

Defined in: models.ts:54

Last access at reported by the API or worker.

***

### last\_access\_by?

> `optional` **last\_access\_by?**: `string` \| `null`

Defined in: models.ts:52

Last access by reported by the API or worker.

***

### model\_id?

> `optional` **model\_id?**: `string`

Defined in: models.ts:8

Identifier of the ParallelModel model that owns the resource.

***

### modified\_at?

> `optional` **modified\_at?**: `string`

Defined in: models.ts:44

Modified at reported by the API or worker.

***

### modified\_by?

> `optional` **modified\_by?**: `string` \| `null`

Defined in: models.ts:42

Modified by reported by the API or worker.

***

### name?

> `optional` **name?**: `string` \| `null`

Defined in: models.ts:12

Name of the resource or output artifact.

***

### record\_status?

> `optional` **record\_status?**: `string` \| `null`

Defined in: models.ts:26

Record status reported by the API or worker.

***

### record\_type?

> `optional` **record\_type?**: `string` \| `null`

Defined in: models.ts:28

Storage record classification for the blob or artifact.

***

### storage\_account\_name?

> `optional` **storage\_account\_name?**: `string` \| `null`

Defined in: models.ts:20

Storage account name reported by the API or worker.

***

### tags?

> `optional` **tags?**: `string`[] \| `null`

Defined in: models.ts:56

Metadata tags associated with the resource.

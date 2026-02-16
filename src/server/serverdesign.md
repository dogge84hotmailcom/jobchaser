user -
id
email
applied jobs id:s?

jobs -
id
job title
job employer
user id?

+-----------------+ +------------------+
| User | | Job |
+-----------------+ +------------------+
| id (PK) |<--------- | user_id (FK) |
| email | | id (PK) |
+-----------------+ | title |
| employer |
+------------------+

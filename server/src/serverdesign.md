users -
id
email
password

jobs -
id
job title
job employer
city
user id

+-----------------+ +--------------------+
| users | | jobs |
+-----------------+ +--------------------+
| id (PK) |<-------- | user_id (FK) |
| name | | id (PK) |
| email | | job_title |
| password | | job_employer |
+-----------------+ | city |
+--------------------+

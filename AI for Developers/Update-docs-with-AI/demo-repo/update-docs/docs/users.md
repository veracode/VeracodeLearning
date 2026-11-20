# Create a User

Use this endpoint to create a new user account.

## Endpoint

`POST /users`

## Required fields

- `username`
- `email`

## Validation rules

- The maximum length for `username` is 50 characters.

## Success response

The API returns `201 Created` when it creates the user.

```json
{
  "userId": "12345",
  "status": "created"
}
```

## Example request

```json
{
  "username": "alice",
  "email": "alice@example.com"
}
```

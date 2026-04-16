# Gender Classify API

A single GET endpoint that calls the Genderize API and returns a processed result.

## Endpoint

```
GET /api/classify?name={name}
```

### Success (200)

```json
{
  "status": "success",
  "data": {
    "name": "john",
    "gender": "male",
    "probability": 0.99,
    "sample_size": 1234,
    "is_confident": true,
    "processed_at": "2026-04-16T12:00:00.000Z"
  }
}
```

## Run locally

```bash
git clone https://github.com/e-abbah/genderizeapi
cd genderizeapi
npm install
npm start
```

Test it:

```
http://localhost:3000/api/classify?name=john
```

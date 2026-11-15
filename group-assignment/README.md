# ToolTown Makerspace – BDF Group Assignment
**Name**: Marthala Venkata Tejasri
**Group:** 06  
**Section:** CSE – FSD – 2B (S-23)  
**Project-Title:** ToolTown - Markerspace

## Live Demo: https://bdf-labs-vbwq.onrender.com/

## Group Members
1. M. Venkata Tejasri - 252U1R7062
2. P. Akshara - 252U1R7079
3. N. Shashivadana - 252U1R7066
4. N. Sai Krishna - 252U1R7068
5. N. Yagnesh - 252U1R7065
6. R. Karthik - 252U1R7085

## Project Description
ToolTown Makerspace is a REST API for managing makers, tools and loans using Node.js, Express and SQLite. It supports tool CRUD, search by kind, a joined loans endpoint, validation and a controlled loan status flow.

## Setup
```bash
npm install
npm start
```
Server URL: `http://localhost:3000`



## Endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/makers/` | Get all makers |
| GET | `/makers/:makerId` | Get one maker |
| GET | `/tools/` | Get all tools; optional `?kind=drill` |
| GET | `/tools/:toolId` | Get one tool |
| POST | `/tools/` | Add a tool |
| PUT | `/tools/:toolId` | Update a tool |
| DELETE | `/tools/:toolId` | Delete a tool |
| GET | `/loans/` | Get loans joined with maker and tool names |
| POST | `/loans/` | Create a loan with pending status |
| PATCH | `/loans/:loanId/status` | Advance status one step |


## Example bodies

Add tool:
```json
{"name":"Impact Driver","kind":"drill","description":"Compact powered driver"}
```
Create loan:
```json
{"maker_id":1,"tool_id":1}
```
Advance status:
```json
{"status":"approved"}
```


## Loan status rule

A new loan starts as `pending`. Only `pending → approved` and `approved → done` are accepted. Any other transition returns HTTP 400 with `Invalid status change`.


## Postman

Import `postman/ToolTown-Collection.json`. Start the server before sending requests. For status-flow tests, create a loan first and use the returned `loanId`.



## Screenshots

## Get All Makers

![Get All Makers Route](./screenshots/get-all-makers.png)


## Get Maker By Id

![Get Maker By Id Route](./screenshots/get-maker-by-id.png)


## Get All Tools

![Get All Tools Route](./screenshots/get-all-tools.png)


## Search Tools

![Search Tools Route](./screenshots/search-tools.png)


## Get Tool By Id

![Get Tool By Id Route](./screenshots/get-tool-by-id.png)


## Add Tool

![Add Tool Route](./screenshots/add-tool.png)


## Update Tool

![Update Tool Route](./screenshots/update-tool.png)


## Delete Tool

![Delete Tool Route](./screenshots/delete-tool.png)


## Delete Tool where Tool Id is not present

![Delete Tool which tool id is not present Route](./screenshots/delete-tool-not-having-id.png)


## Create A Loan

![Create Loan Route](./screenshots/create-loan.png)


## Create Loan Where tool Id and MAker id is not present 

![Create Loan where tool and Maker id is not present Route](./screenshots/create-loan-by-not-present-tool&maker.png)


## Get All Loans

![Get All Loans Route](./screenshots/get-all-loans.png)


## Loan Approved

![Loan Approved Route](./screenshots/loan-approved.png)


## Loan Completed

![Loan Completed Route](./screenshots/loan-completed.png)


## Loan Status Change

![Loan Status Change Route](./screenshots/loan-status-change.png)



## Code Screenshots

![server.js](./screenshots/server.js.png)

![schema.sql](./screenshots/schema.sql.png)

![database.js](./screenshots/database.js.png)

![tools.js](./screenshots/tools.js.png)

![makers.js](./screenshots/makers.js.png)

![loans.js](./screenshots/loans.js.png)
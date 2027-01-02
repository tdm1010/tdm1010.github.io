# Portfolio

[My page](https://tdm1010.github.io) · [LinkedIn](https://www.linkedin.com/in/tomas-diaz-mancilla/) · [My GitHub profile](https://github.com/tdm1010)

Fifty-two projects in eight areas. Some I built, and others are architecture designs. The drawings are general: they show how each solution works, with no client data.

- [AI agents](#ai-agents): Multi-Agent Platform on AWS · Lakehouse Analyst Agent · Pipeline Observability Agent · App Testing Agent · Daily Cloud Cost Agent · Agent for Soil Diagnosis · Lost Order Alerts · Proposal Factory with AI Agents · Homeowners’ Assembly Assistant
- [RAG](#rag): Moré AI Bible Assistant · WhatsApp Health Agent · RAG for Complex Documents · Children’s Health Assistant · AI Search Review for Education · Air Waybills to Customs · Tender Reader
- [Architecture](#architecture): Data Architecture for Biopharma · Data Lake Assessment for Energy · ML Platform for Virus Images · Point of Sale that Works Offline · Orderly Platform Shutdown · Stock Referee · Every Channel, One Case
- [Data engineering](#data-engineering): USDM Clinical Study Pipeline · Smart Meter Lakehouse · Global Financial Lakehouse · Contact Center Data Platform · Electricity Market Data Automation · One Version of the Truth
- [Data science](#data-science): Real-Time Credit Scoring · LLM Evaluation for Voice AI · Electricity Market Forecasting · Credit Risk Models for Solar Energy · Audio Transcription on GPU · Collections Score · Activity Sensor for Diabetes
- [Infrastructure](#infrastructure): Analytics Migration to Databricks · MLOps Orchestrator on Databricks · CI/CD for Databricks · Low-Cost Cloud Base for a Store Site
- [Analytics and BI](#analytics-and-bi): FinOps Dashboards on AWS · E-commerce Data Lake · Pharmacy Data Platform · Sales Data Warehouse · Ask Your Dashboard · Sales Counter Copilot
- [Security and governance](#security-and-governance): Encrypted Credit Scoring API · Multi-Account AWS Landing Zone · Data Governance for a Fintech · Agents for a Cybersecurity Company · Complaints Agent for a Regulated Fintech · Investor Funnel by Stages

## AI agents

AI that does whole tasks, with rules in code.

### Multi-Agent Platform on AWS

*Specialists working as one team · 2026*

**The challenge.** A software company wanted AI to help professionals with detailed work on documents and numbers. It had no AI agents yet.

**What I did**

- I designed the platform from scratch, as lead architect and main developer.
- I split the work: a main agent talks with the user, and each specialist does one kind of task.
- I took the math out of the model and wrote it in code.
- I added tests that stop a change if it breaks something that already worked.

**The result.** It runs in production. If something fails, the task waits in line and isn’t lost.

**What I learned.** Protect what already works before adding something new.

Built with: Amazon Bedrock · Kubernetes

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Who asks"]
    direction TB
    n_per["A person asks for the work"]
  end
  subgraph z1["Coordination"]
    direction TB
    n_orq["The main agent hands out tasks<br/>Amazon Bedrock"]
  end
  subgraph z2["Queues"]
    direction TB
    n_fila["No work is lost"]
  end
  subgraph z3["Specialists"]
    direction TB
    n_ia["AI interprets<br/>Amazon Bedrock"]
    n_cod["Code does the math<br/>Python"]
  end
  subgraph z4["The decision"]
    direction TB
    n_ok["A person approves"]
  end
  n_per --> n_orq
  n_orq --> n_fila
  n_fila --> n_ia
  n_fila --> n_cod
  n_ia --> n_ok
  n_cod --> n_ok
  n_ia --> n_cod
```

- **A person asks for the work**: They explain it in their own words, in a conversation.
- **The main agent hands out tasks** (Amazon Bedrock): It understands what is needed, splits it into tasks and gives each one to the right specialist.
- **No work is lost**: Each task waits in a queue until it is finished. If something fails, it stays there and is tried again.
- **AI interprets** (Amazon Bedrock): It reads, classifies and writes. It never does the math.
- **Code does the math** (Python): The same input always gives the same result, and it can be explained.
- **A person approves**: Nothing moves forward without someone reviewing it.

**Why this way.** AI is good at reading and bad at math. That is why it interprets, code calculates and a person has the last word.

</details>

### Lakehouse Analyst Agent

*Ask your company’s data anything · 2026*

**The challenge.** Business teams wait days for a report just to answer one question. And when a chat is connected to the company’s data, a new problem shows up: who can see what?

**What I did**

- I designed and coded all of it: the agent, the channels, the permissions and the infrastructure.
- I separated the agent from the channels. Each channel has an adapter that translates its messages, so WhatsApp came in without touching the agent.
- I put the permissions in the data, by company, by table and by column. If a question needs something you can’t see, the agent says so before writing the query.
- I solved identity for each case: in Teams you use your work account, and in WhatsApp only registered numbers can ask.
- I gave each channel its own format. In Teams you sort a table and turn its pages without calling the AI again.
- I made it remember the conversation, and work in the background so a long query doesn’t get cut off.

**What was decided and why**

- **One adapter per channel**: The agent never knows whether it is being spoken to from Teams or WhatsApp. Adding a channel doesn’t touch it.
- **Permissions by labels**: Three rules replace more than 18, and a new table only needs its label.
- **One database per company**: It is easier to understand and audit than a shared table with a filter.
- **Buttons that don’t call the AI**: Sorting or changing page uses what was already queried. It costs almost nothing.

**What went wrong and how it was solved**

- **The permissions weren’t being applied**: The service comes with an inherited permission that lets everyone through. It was removed from every database and table, and then tested case by case.
- **The AI made up calls to its tools**: They were declared in a way the framework didn’t recognize. The declaration was corrected.
- **Slow queries**: We gave it the valid ways of joining the tables, so it doesn’t have to guess them.

**The result.** It has answered in Teams and in WhatsApp, with sample data from three kinds of company: retail, pharmacy and clinic. It is made to be installed in each company’s own account.

**What I learned.** Permissions belong in the data, not in the instructions you give the AI.

Built with: Amazon Bedrock · Bedrock AgentCore · Amazon Athena · Apache Iceberg · AWS Lake Formation · Azure · Terraform

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Channels"]
    direction TB
    n_teams["Question in Teams<br/>Azure Bot Service"]
    n_wa["Or in WhatsApp<br/>SNS + SQS"]
  end
  subgraph z1["Who you are"]
    direction TB
    n_id["Company sign-in<br/>Entra ID + Cognito"]
    n_cred["Credentials that expire<br/>AWS STS"]
  end
  subgraph z2["Agent"]
    direction TB
    n_ag["Understands and writes SQL<br/>Strands + AgentCore"]
    n_mem["Remembers and pages<br/>DynamoDB"]
  end
  subgraph z3["Permissions"]
    direction TB
    n_lf["Which tables and columns<br/>Lake Formation"]
  end
  subgraph z4["Data"]
    direction TB
    n_ath["Runs the query<br/>Amazon Athena"]
    n_ice["The company’s tables<br/>Iceberg + S3"]
  end
  n_teams --> n_id
  n_wa --> n_id
  n_id --> n_cred
  n_cred --> n_ag
  n_ag --> n_mem
  n_ag --> n_lf
  n_lf --> n_ath
  n_ath --> n_ice
```

- **Question in Teams** (Azure Bot Service): Each channel has its own adapter. If one fails, the other keeps working.
- **Or in WhatsApp** (SNS + SQS): Only registered numbers get in. If something fails, the message waits in a queue.
- **Company sign-in** (Entra ID + Cognito): You sign in once with your work account. AWS, not the agent, decides your company and your role.
- **Credentials that expire** (AWS STS): The agent has no access to the data with its own identity. It uses yours, for a while.
- **Understands and writes SQL** (Strands + AgentCore): It has four tools: list companies, list tables, describe a table and query. It knows how the tables join.
- **Remembers and pages** (DynamoDB): It keeps the last seven turns. Sorting or seeing more rows doesn’t call the model again.
- **Which tables and columns** (Lake Formation): Permissions go by labels. Three rules do the work of more than 18.
- **Runs the query** (Amazon Athena): There is no server to keep on: you pay per query.
- **The company’s tables** (Iceberg + S3): 18 tables with sample data from three industries.

**Why this way.** The permissions are in the data and not in the prompt. If the AI makes a mistake or someone tries to trick it, AWS still says no.

</details>

### Pipeline Observability Agent

*From about 2 hours to minutes · EY*

**The challenge.** A data process can fail in two ways. Sometimes it stops and an alert goes off. Other times everything shows green, but the data is wrong: days or weeks can go by before someone notices. After that, an expert spent about 2 hours going through logs to find the cause.

**What I did**

- I was the technical lead and the architect: I designed the solution and led the work, in three short stages.
- I designed two ways in: a round every hour, which finds silent failures, and an immediate one for when something stops.
- I gave the agent only the tools it needs: four to read clues and one to send the card.
- I defined what it delivers: one card with what failed, how serious it is, the cause and the fix.
- I chose services that are paid only when they run.

**What was decided and why**

- **Two ways in**: If it only started with an error, it would never see a silent failure. That’s why it also does a round every hour.
- **Few tools, and none to fix things**: It can read logs, code, files and warehouse records, and send a card. A person decides on the fix.
- **EMR Serverless, and not an EMR cluster**: A cluster that is always on charges even when nothing runs, and someone has to manage it. This one starts with the job and switches off when it ends.
- **Redshift Serverless, and not a fixed one**: The same reason: you pay for the queries and there is no cluster to look after.
- **Airflow in Docker, and not the managed one**: Amazon’s managed version (MWAA) charges all the time. For a proof of concept, a container was enough.

**What went wrong and how it was solved**

- **There was no data source we could use**: We built a simulated one: a Lambda function behind API Gateway, which answers like a real system. It gives good data or data with a failure on purpose. That way we could test without touching real data.

**The result.** In the proof of concept, a diagnosis went from about 2 hours to minutes. It worked end to end with simulated data, and it was shown catching a change in the files in both ways: the silent one and the one that stops the process. It was presented and approved to move to implementation.

Built with: Amazon Bedrock AgentCore · Strands Agents · AWS Lambda · API Gateway · SNS · S3 · EMR Serverless · Redshift Serverless · Apache Airflow

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The test source"]
    direction TB
    n_src["Creates test data<br/>AWS Lambda"]
    n_api["Hands them over<br/>API Gateway"]
  end
  subgraph z1["The conductor"]
    direction TB
    n_dag["Directs each step<br/>Apache Airflow, in Docker"]
  end
  subgraph z2["The data process"]
    direction TB
    n_s1["Data as it arrives<br/>Amazon S3"]
    n_e1["Fixes the types<br/>EMR Serverless"]
    n_s2["Clean data<br/>Amazon S3"]
    n_e2["Builds the tables<br/>EMR Serverless"]
    n_s3["Finished tables<br/>Amazon S3"]
    n_red["Tables to query<br/>Redshift Serverless"]
    n_log["Logs and code<br/>Amazon S3"]
  end
  subgraph z3["Agent"]
    direction TB
    n_ron["Wakes the agent up<br/>AWS Lambda"]
    n_ag["Reasons about the cause<br/>Bedrock AgentCore + Strands"]
    n_sns["Sends the card<br/>Amazon SNS"]
    n_per["A person decides"]
  end
  n_src --> n_api
  n_api --> n_dag
  n_dag --> n_s1
  n_dag --> n_e1
  n_s1 --> n_e1
  n_e1 --> n_s2
  n_s2 --> n_e2
  n_e2 --> n_s3
  n_s3 --> n_red
  n_e1 --> n_log
  n_e2 --> n_log
  n_dag --> n_ron
  n_ron --> n_ag
  n_log --> n_ag
  n_s1 --> n_ag
  n_red --> n_ag
  n_ag --> n_sns
  n_sns --> n_per
```

- **Creates test data** (AWS Lambda): There was no source we could use, so we built one. This function answers with invented data, good or with a failure on purpose.
- **Hands them over** (API Gateway): The door to that source. The process asks for the data here, the way it would with a real system, and gets it as JSON.
- **Directs each step** (Apache Airflow, in Docker): It asks for the data, saves each table separately and starts each step in its order. It also wakes the agent up.
- **Data as it arrives** (Amazon S3): The first stop. Each table is saved exactly as it came, so you can always go back to the original.
- **Fixes the types** (EMR Serverless): A Spark job turns text into dates and numbers, and does the basic cleaning. It switches off when it finishes.
- **Clean data** (Amazon S3): The second stop: the same data, now with the right types.
- **Builds the tables** (EMR Serverless): Another Spark job updates the final tables with what is new.
- **Finished tables** (Amazon S3): The tables ready to load, kept as files.
- **Tables to query** (Redshift Serverless): It loads the tables with COPY, and people query them here. It also records each load, and the agent reads that.
- **Logs and code** (Amazon S3): The two Spark jobs leave here what they did, their messages and the code that ran. It is the agent’s main clue.
- **Wakes the agent up** (AWS Lambda): It calls the agent with a short order: check the logs and report only if it’s needed. It runs every hour, and also when a step fails.
- **Reasons about the cause** (Bedrock AgentCore + Strands): It knows which columns and files should be there. It chooses which clue to read, compares and explains the cause. It has five tools: four read and one notifies.
- **Sends the card** (Amazon SNS): The incident card reaches the team by email: what failed, how serious it is, why and how to fix it.
- **A person decides**: The agent doesn’t fix anything on its own. Whoever knows the process reads the card and decides.

**Why this way.** A rule only catches what someone already foresaw. The agent joins several clues, explains the cause and leaves the decision to a person.

</details>

### App Testing Agent

*It uses the app like a person would · 2026*

**The challenge.** Before publishing a change, someone reviewed the app one criterion at a time, by hand, and had to repeat it every time.

**What I did**

- I led the project. A developer on the team wrote the code.
- We gave the agent a fixed format: what is being tested, when it passes and how to get there.
- We separated chatting from testing, so it doesn’t open the browser without a reason.
- We made it save screenshots and a record of each step.

**What was decided and why**

- **A fixed format instead of free text**: The same test can be repeated tomorrow and compared.
- **A single sign-in attempt**: So as not to lock a real account by insisting.
- **One adjustment at a time**: If two are changed together, you don’t know which one helped.

**The result.** The proof of concept was delivered and accepted. It runs on the tester’s computer and leaves the evidence of each step, so a person has the last word.

**What I learned.** “Blocked” isn’t the same as “failed”. Mixing them up blames the app for something it didn’t do.

Built with: Strands Agents · Amazon Bedrock · Amazon Nova Act · Playwright

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["What must work"]
    direction TB
    n_con["The acceptance criteria<br/>A fixed format"]
  end
  subgraph z1["Agent"]
    direction TB
    n_ag["Turns them into scenarios<br/>Strands"]
    n_ia["Reasons each step<br/>Claude + Bedrock"]
  end
  subgraph z2["Uses the app"]
    direction TB
    n_nav["A real browser<br/>Nova Act + Playwright"]
  end
  subgraph z3["Evidence"]
    direction TB
    n_ev["Keeps each step<br/>Screenshots and record"]
    n_rep["Four possible results<br/>Report"]
  end
  n_con --> n_ag
  n_ag --> n_ia
  n_ia --> n_nav
  n_nav --> n_ev
  n_ev --> n_rep
```

- **The acceptance criteria** (A fixed format): With a fixed format, the test can be repeated the same way.
- **Turns them into scenarios** (Strands): Priority, previous conditions, steps and when it counts as blocked.
- **Reasons each step** (Claude + Bedrock): It decides what to do on the screen it is seeing.
- **A real browser** (Nova Act + Playwright): It clicks and types like a person. Only one sign-in attempt, so as not to lock accounts.
- **Keeps each step** (Screenshots and record): If someone doubts the result, they can see what happened.
- **Four possible results** (Report): Passed, failed, blocked or not run. Blocked isn’t the same as failed.

**Why this way.** An agent can say “passed” by mistake. That is why it doesn’t only give a result: it also leaves the evidence.

</details>

### Daily Cloud Cost Agent

*The spending arrives by email every day · 2026*

**The challenge.** A network charge kept appearing every day and nobody knew who had created it. I needed a daily notice, without opening the console.

**What I did**

- I wrote the report, the permissions and the operation, on top of an open source agent platform.
- I left the math to code: the model can only run the script.
- I made it compare each day with the previous one and with the week, and estimate the end of the month.
- I gave it read-only access.

**What was decided and why**

- **Report the day from two days ago**: AWS takes 24 to 48 hours to settle the spending. Yesterday’s would come out incomplete.
- **An email and not a dashboard**: The dashboard cost more than the account it watched.
- **Alert only if it really matters**: It has to rise a lot compared to the average and also be more than one dollar. Otherwise, everything is noise.

**What went wrong and how it was solved**

- **The AI model was retired**: And that day there was no report. Now I know how to change it and test it in minutes.
- **New accounts didn’t appear**: With no spending, they weren’t in the bill. Now the list comes from the organization.

**The result.** It works every day. The first charge it brought to light led to a cleanup of resources nobody was using.

**What I learned.** If a task is always the same, a script is enough. The AI adds value when someone asks.

Built with: OpenClaw · Docker · Node.js · AWS Cost Explorer · Amazon SES

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Every day"]
    direction TB
    n_rel["It starts on its own<br/>6 p.m."]
  end
  subgraph z1["Agent"]
    direction TB
    n_ag["Only runs one task<br/>OpenClaw + Docker"]
  end
  subgraph z2["The numbers"]
    direction TB
    n_scr["Code does the math<br/>Node.js"]
    n_ce["The official spending<br/>Cost Explorer"]
  end
  subgraph z3["The alert"]
    direction TB
    n_mail["Email<br/>Amazon SES"]
    n_chat["Chat<br/>Google Chat"]
  end
  n_rel --> n_ag
  n_ag --> n_scr
  n_scr --> n_ce
  n_scr --> n_mail
  n_scr --> n_chat
```

- **It starts on its own** (6 p.m.): It remembers the last day it sent, so it doesn’t repeat it.
- **Only runs one task** (OpenClaw + Docker): The model can only run the script. It isn’t allowed to calculate or write figures.
- **Code does the math** (Node.js): It compares the day with the previous one and with the week, and estimates the end of the month.
- **The official spending** (Cost Explorer): By account, service, project and AI model. With read-only access.
- **Email** (Amazon SES): The full report, account by account.
- **Chat** (Google Chat): The summary, and you can ask it questions.

**Why this way.** A daily email costs less than a dashboard. In the test lab, the dashboard came to cost more than the account it was watching.

</details>

### Agent for Soil Diagnosis

*Technical documents and field data, in one answer · 2025*

**The challenge.** The knowledge was in documents, and the measurements were in a database. A generic chat didn’t know either one.

**What I did**

- I led the project.
- We separated two tools: one for documents and one for data.
- We compared two ways of searching by meaning, in cost and performance.
- We compared the answers with and without the company’s documents.

**What was decided and why**

- **The database they had, with vectors**: It was compared with a separate search engine, in cost and performance.
- **Without training a model of their own**: First you have to find out whether good context is enough.

**The result.** The proof of concept was delivered and accepted, with 41 test cases and a manual of how the agent should behave.

**What I learned.** Before adding another search engine, compare it with the database you already have.

Built with: Strands Agents · Amazon Bedrock AgentCore · Aurora PostgreSQL · MongoDB · DynamoDB

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The question"]
    direction TB
    n_app["The company’s app"]
  end
  subgraph z1["Agent"]
    direction TB
    n_ag["Decides where to look<br/>Strands + AgentCore"]
    n_ia["Reasons and writes<br/>Amazon Bedrock"]
  end
  subgraph z2["Two tools"]
    direction TB
    n_vec["Technical documents<br/>Aurora + pgvector"]
    n_mon["Data from the field<br/>MongoDB"]
    n_mem["History<br/>DynamoDB"]
  end
  n_app --> n_ag
  n_ag --> n_ia
  n_ag --> n_vec
  n_ag --> n_mon
  n_ag --> n_mem
```

- **The company’s app**: It sends the question and receives the answer.
- **Decides where to look** (Strands + AgentCore): It chooses between two tools: documents or data.
- **Reasons and writes** (Amazon Bedrock): With no fine-tuning: good context was enough for this stage.
- **Technical documents** (Aurora + pgvector): We compared it with a separate search engine, in cost and performance.
- **Data from the field** (MongoDB): The database the company already had.
- **History** (DynamoDB): Outside the agent, so it isn’t lost when it restarts.

**Why this way.** Documents and data are different questions. With two separate tools, you know where each answer came from.

</details>

### Lost Order Alerts

*A design: it warns before the customer calls · 2026 · Architecture design*

**The challenge.** Some orders didn’t arrive and others got blocked. They were discovered in manual reviews, when the customer was already waiting.

**What I did**

- I designed the architecture, the plan and the costs, as technical lead.
- I put detection first and left the chat as support.
- I chose simple rules instead of machine learning: the problem is clear and has to be explainable.
- I wrote what the agent does answer and what it doesn’t.

**What was decided and why**

- **Rules and not machine learning**: If it can be explained with a rule, it is safer.
- **Read the changes, without touching the systems**: So as not to slow down the ones that sell.
- **Watch the watcher**: The most important alarm is the one that says the copy stopped.

**What could fail and how the design handles it**

- **The first design revolved around the chat**: In the third version I turned it around: first the alert.

**The result.** A complete architecture, with its plan and its costs. It is designed to check every 15 minutes what was checked by hand twice a day.

**What I learned.** The value is usually in the alert, not in the chat.

Built with: AWS DMS · Apache Iceberg · Amazon Athena · AWS Lambda · Amazon Bedrock · MCP · Microsoft Teams · Terraform

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Two systems"]
    direction TB
    n_app["The sales app<br/>Its database"]
    n_erp["The ERP<br/>Management system"]
  end
  subgraph z1["Only the changes"]
    direction TB
    n_dms["Copies what changed<br/>AWS DMS"]
    n_ice["The complete order<br/>Iceberg + Athena"]
  end
  subgraph z2["It warns by itself"]
    direction TB
    n_det["Reviews every 15 minutes<br/>EventBridge + Lambda"]
    n_ag["Helps to investigate<br/>Bedrock + MCP"]
  end
  subgraph z3["Where they already are"]
    direction TB
    n_tm["Alert in the team’s chat<br/>Microsoft Teams"]
  end
  n_app --> n_dms
  n_erp --> n_dms
  n_dms --> n_ice
  n_ice --> n_det
  n_ice --> n_ag
  n_det --> n_tm
  n_ag --> n_tm
```

- **The sales app** (Its database): Where the order is born.
- **The ERP** (Management system): Where it should arrive. Sometimes it doesn’t, or it gets blocked.
- **Copies what changed** (AWS DMS): It reads the change log, without loading the production systems.
- **The complete order** (Iceberg + Athena): It joins what the app says with what the ERP says.
- **Reviews every 15 minutes** (EventBridge + Lambda): Fixed rules: it didn’t arrive in 20 minutes, or it is blocked. It doesn’t repeat alerts.
- **Helps to investigate** (Bedrock + MCP): It uses fixed queries. The model doesn’t write SQL.
- **Alert in the team’s chat** (Microsoft Teams): If there is nothing to warn about, silence. Each salesperson sees only their own.

**Why this way.** Alerts first and the chat later. If you have to ask, the order is already lost.

</details>

### Proposal Factory with AI Agents

*Some agents write and others check · 2026*

**The challenge.** The mistakes were found late. For example, a total that said one thing in the Word file and another in the Excel.

**What I did**

- I built it from start to finish.
- I gave each agent a single job: qualify, gather what is known, write or review.
- I put two reviews before the delivery: programs for what is exact and an agent for what has to make sense.
- I built the connection that uploads the files to Google Drive.
- I compared two models before choosing one.

**What was decided and why**

- **Office files, and not Google documents**: They give more control over the format, and a proposal has to look right.
- **Two different reviews**: A program checks sums and structure without getting tired. An agent reads for what doesn’t sound right.
- **Find each section by its name, and not by its position**: Templates change. If the program looks for “row 12”, it breaks at the first change.
- **Choose the model by comparing**: I tried two before deciding.

**What went wrong and how it was solved**

- **The parts stopped matching each other**: The templates, the prompts and the reviewers had changed separately. An audit put them back in line.
- **Figures that didn’t match between two files**: They used to be found late. Now a program checks each file and an agent compares one with the other before uploading them.

**The result.** It is used internally and keeps evolving. Every file is checked by a program, and an agent compares one with the other before they are delivered.

**What I learned.** An agent that writes needs another one that doubts.

Built with: Claude Code · MCP · FastMCP · Python · openpyxl · python-docx · Google Drive · Lucid

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The opportunity"]
    direction TB
    n_opo["Notes and documents"]
    n_orq["Decides who is next<br/>Claude Code"]
  end
  subgraph z1["Understand"]
    direction TB
    n_cal["Is it worth it?<br/>Qualifying agent"]
    n_dia["Gathers what is known<br/>Diagnosis"]
  end
  subgraph z2["Write"]
    direction TB
    n_pro["Writes the proposal<br/>Proposal agent"]
    n_off["The Word and the Excel<br/>openpyxl + python-docx"]
  end
  subgraph z3["Doubt"]
    direction TB
    n_val["Checks what is exact<br/>Python"]
    n_sen["Checks that it makes sense<br/>Reviewing agent"]
  end
  subgraph z4["Deliver"]
    direction TB
    n_mcp["Uploads the files<br/>FastMCP + Google Drive"]
    n_equ["The team receives it<br/>Lucid"]
  end
  n_opo --> n_orq
  n_orq --> n_cal
  n_cal --> n_dia
  n_dia --> n_pro
  n_pro --> n_off
  n_off --> n_val
  n_val --> n_sen
  n_sen --> n_mcp
  n_mcp --> n_equ
```

- **Notes and documents**: What is known about the company and what it needs.
- **Decides who is next** (Claude Code): It receives the opportunity and calls the right agent for each stage.
- **Is it worth it?** (Qualifying agent): It evaluates the opportunity and delivers a report, before anyone spends hours on it.
- **Gathers what is known** (Diagnosis): It turns loose notes and files into a single base to write from.
- **Writes the proposal** (Proposal agent): It follows the templates and works on that single base.
- **The Word and the Excel** (openpyxl + python-docx): They come out as Office files, ready to open and edit.
- **Checks what is exact** (Python): Structure, sums and names, in each file.
- **Checks that it makes sense** (Reviewing agent): It compares both files and reads the proposal as a demanding reviewer would.
- **Uploads the files** (FastMCP + Google Drive): A connection of its own takes them to the shared folder.
- **The team receives it** (Lucid): With the diagrams ready for whoever is going to build it.

**Why this way.** A program catches what is exact, like a sum. An agent catches what doesn’t make sense. Neither one is enough on its own.

</details>

### Homeowners’ Assembly Assistant

*A proposal: everyone asks at the same time · 2025 · Architecture design*

**The challenge.** All the work arrives in a few hours, and most of the questions are the same ones.

**What I did**

- The team proposed a queue that receives all the messages and hands them out at a pace the system can handle.
- We separated the simple questions from the ambiguous ones before using AI.
- We added a review before sending: that the answer is complete and doesn’t reveal private data.
- We planned a version for the help desk, which closes the request or passes it to a person.

**What was decided and why**

- **A queue at the entrance**: On the day of the assembly everything arrives together. The queue keeps each message until it can be answered.
- **Rules first and AI after**: A repeated question doesn’t need a model. The AI only comes in when the question is ambiguous.
- **Review before sending, and not after**: Once a message goes out on WhatsApp, it has already been read.

**What could fail and how the design handles it**

- **Everyone writes at once**: The queue absorbs the peak, so no message is lost even if the answer takes a little longer.
- **An answer that shows private data**: A separate step checks the privacy and that nothing is missing before it goes out.

**The result.** An architecture proposal designed for the peak: a queue receives all the messages, rules answer what repeats and a person takes what the AI can’t resolve.

**What I learned.** If most of the questions are repeated, start with rules. The AI is for the rest.

Built with: Twilio · Amazon API Gateway · Amazon SQS · AWS Lambda · Amazon Bedrock · DocumentDB · DynamoDB · Amazon S3

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The neighbor"]
    direction TB
    n_wa["Writes on WhatsApp<br/>WhatsApp + Twilio"]
    n_api["The message comes in<br/>API Gateway + Lambda"]
  end
  subgraph z1["Order"]
    direction TB
    n_fila["A queue for the peak<br/>Amazon SQS"]
    n_cla["Simple or difficult?<br/>AWS Lambda"]
  end
  subgraph z2["Answer"]
    direction TB
    n_bd["Simple ones, directly<br/>DocumentDB"]
    n_ia["Ambiguous ones, with AI<br/>Bedrock Agents"]
  end
  subgraph z3["Last check"]
    direction TB
    n_rev["A last review<br/>A separate step"]
    n_sal["The answer arrives<br/>WhatsApp"]
  end
  n_wa --> n_api
  n_api --> n_fila
  n_fila --> n_cla
  n_cla --> n_bd
  n_cla --> n_ia
  n_bd --> n_rev
  n_ia --> n_rev
  n_rev --> n_sal
```

- **Writes on WhatsApp** (WhatsApp + Twilio): From the same app they already use. There is nothing to install.
- **The message comes in** (API Gateway + Lambda): It receives each message and leaves it in the queue.
- **A queue for the peak** (Amazon SQS): It keeps the messages when everyone writes at once.
- **Simple or difficult?** (AWS Lambda): A classifier with rules decides the path, with no AI.
- **Simple ones, directly** (DocumentDB): It is looked up in the database and answered.
- **Ambiguous ones, with AI** (Bedrock Agents): The agent comes in only when the rules aren’t enough.
- **A last review** (A separate step): It checks the privacy and that the answer is complete.
- **The answer arrives** (WhatsApp): In the same conversation where the neighbor asked.

**Why this way.** The hard part isn’t answering, it is answering everyone in the same hour. The queue takes care of the peak, and the rules leave the AI only what it is needed for.

</details>

## RAG

AI that looks in the right sources before answering.

### Moré AI Bible Assistant

*Quotes checked against the original · 2026*

**The challenge.** I wanted AI answers I could trust when studying the Bible: Scripture first, and quotes that are real.

**What I did**

- I designed and built it, from the first sketch to the app.
- I separated the search in the Bible from the search in the library.
- I made a checker that compares each quote with the original text.
- I review the quality of each book before adding it to the library.

**100%** quotes checked

**The result.** It’s live by invitation, and every quote is checked before you see it.

**What I learned.** The expensive mistake isn’t the AI model, it’s splitting the text badly.

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Where you ask"]
    direction TB
    n_app["Your question<br/>Web, iPhone and Android"]
    n_login["Your own space<br/>Amazon Cognito"]
  end
  subgraph z1["Two separate searches"]
    direction TB
    n_biblia["The Bible, first<br/>By verse"]
    n_libros["A library of hundreds of books<br/>By passage"]
  end
  subgraph z2["How it searches"]
    direction TB
    n_sig["By meaning<br/>Vectors"]
    n_pal["By exact word<br/>Text index"]
    n_sql["By reference<br/>SQL · Turso"]
  end
  subgraph z3["The answer"]
    direction TB
    n_ia["AI writes<br/>Claude"]
    n_rev["Checks each quote<br/>In code"]
  end
  n_app --> n_login
  n_login --> n_biblia
  n_login --> n_libros
  n_biblia --> n_sig
  n_biblia --> n_pal
  n_libros --> n_sig
  n_libros --> n_pal
  n_pal --> n_sql
  n_sig --> n_ia
  n_sql --> n_ia
  n_ia --> n_rev
```

- **Your question** (Web, iPhone and Android): One single web app, packaged for phones with Capacitor.
- **Your own space** (Amazon Cognito): Each person signs in and nobody can read another person’s questions.
- **The Bible, first** (By verse): It searches verse by verse, which is precise, and answers with the whole passage, which gives context.
- **A library of hundreds of books** (By passage): It has its own search, so the number of books never buries Scripture.
- **By meaning** (Vectors): It finds “do not be afraid” when you ask about anxiety, even though the words are different.
- **By exact word** (Text index): It finds a proper name or a phrase exactly as written.
- **By reference** (SQL · Turso): If you ask for an exact verse, it comes from the database, not from similarity.
- **AI writes** (Claude): It writes only with the passages that were found.
- **Checks each quote** (In code): It compares every quote with the original, word by word. If it doesn’t match, you don’t see it as a quote.

**Why this way.** The Bible and the library are searched separately, so the books never bury Scripture. And the quotes are checked by code, not by the AI.

</details>

### WhatsApp Health Agent

*From a question to the nearest pharmacy · 2026*

**The challenge.** A pharmacy chain wanted to guide its customers on WhatsApp without the risk of unsafe advice.

**What I did**

- I built an agent that answers from medical documents, not from memory.
- I connected it to the product catalog and the branches.
- I wrote the safety rules in code, allergies included.
- I prepared 102 test cases that check its answers before every change.

**102** test cases · **21,000** products · **1,000+** medical documents

**What was decided and why**

- **One small model, chosen by testing**: We compared several in our own test. The open model that won got 91% of the points at a fraction of a cent per answer. The others cost 4 to 19 times more and scored lower.
- **Guide first, sell later**: The delicate part goes first: guiding well. Selling and paying were designed as a later stage.
- **Permissions per person, in AWS**: The model can’t mix two people because it can’t read what AWS doesn’t give it.
- **The catalog as a file and not as a database**: People write with typos, and you have to search for what is similar, not what is identical.

**What went wrong and how it was solved**

- **It made up brands**: It had no catalog. We connected it, and now the code blocks any brand that isn’t in it.
- **The right document didn’t show up**: A general summary covered it. It came up in 23% of the test questions. With a second search, only on our own notes, it rose to about 80%.
- **It got alarmed too much**: Some doubts set off an emergency that wasn’t one. We graded the alarms, and the emergency message is now set by the code.
- **A retry lost messages**: They were marked as seen at the start. Now there are two steps: in progress and done.

**The result.** Built and tested internally with 11 people. In the tests, the answers with some unsupported claim went from 30% to 11%.

**What I learned.** Critical rules belong in code. When they were only in the prompt, the model skipped them twice.

Built with: Amazon Bedrock · WhatsApp

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Entry"]
    direction TB
    n_wa["The question<br/>WhatsApp"]
  end
  subgraph z1["Channel"]
    direction TB
    n_cola["A queue, so nothing is lost<br/>Amazon SQS"]
    n_canal["Translates the channel<br/>AWS Lambda"]
  end
  subgraph z2["Who it is"]
    direction TB
    n_acepta["Consent first<br/>DynamoDB"]
    n_ident["Permissions per person<br/>Cognito + KMS"]
  end
  subgraph z3["Agent"]
    direction TB
    n_alarma["Emergencies, in code<br/>Python"]
    n_agente["The agent answers<br/>Strands + AgentCore"]
    n_revisa["Reviews before sending<br/>Rules in code"]
  end
  subgraph z4["What it consults"]
    direction TB
    n_docs["Medical documents<br/>S3 Vectors"]
    n_cat["Product catalog<br/>Amazon S3"]
    n_suc["Nearest branches<br/>Amazon S3"]
  end
  n_wa --> n_cola
  n_cola --> n_canal
  n_canal --> n_acepta
  n_acepta --> n_ident
  n_ident --> n_alarma
  n_alarma --> n_agente
  n_agente --> n_revisa
  n_agente --> n_docs
  n_agente --> n_cat
  n_agente --> n_suc
```

- **The question** (WhatsApp): The person writes the way they talk, with typos and all. AWS receives the message with no server of our own.
- **A queue, so nothing is lost** (Amazon SQS): If something fails, the message is retried. After five attempts it goes to a separate queue and an alarm goes off.
- **Translates the channel** (AWS Lambda): It only knows about WhatsApp: format, duplicates and a daily limit per person. The agent never knows which channel it’s on.
- **Consent first** (DynamoDB): With no acceptance of the privacy notice, the agent isn’t called. The first message waits, encrypted, for up to 30 minutes.
- **Permissions per person** (Cognito + KMS): Each conversation gets temporary credentials that only open that person’s records. The model can’t mix two people.
- **Emergencies, in code** (Python): If there is a risk to life, a fixed message goes out without going through the model.
- **The agent answers** (Strands + AgentCore): It decides what to look up, remembers the last exchanges for two hours and writes the answer from what it found.
- **Reviews before sending** (Rules in code): It checks doses, allergies, pregnancy and brands. If something has no support, it tries again or sends a safe message.
- **Medical documents** (S3 Vectors): More than 1,000 documents from public health sources, searched by meaning. A second search looks only at our own notes.
- **Product catalog** (Amazon S3): The data platform publishes it. The code blocks any brand that isn’t in it.
- **Nearest branches** (Amazon S3): It uses the location the person shares to find the nearest ones. The coordinates aren’t saved.

**Why this way.** The safety rules are in code because the model skipped them twice when they were only in the prompt. What can’t fail isn’t left to the AI.

</details>

### RAG for Complex Documents

*With images, tables and difficult formats · EY*

**The challenge.** The company wanted to use AI with its own documents and to have full control of how they were prepared. In 2024 that was hard: the tables in a Word or a PDF, the images and the slides lost their order or their meaning when they were turned into vectors. It was a new development, with no earlier version.

**What I did**

- I was a developer, in charge of the code and the data architecture.
- I built the pipeline in modules, so each type of document uses the ones it needs.
- I wrote the reading, the cleaning and the vectors to measure, with Python and PySpark.
- I prepared all of the company’s Confluence, with metadata to search faster.
- I tested the precision with questions whose answer was already known.

**What was decided and why**

- **Our own pipeline**: The company wanted to control how each document was read and how precise the search was. With its own code, every step can be seen and changed.
- **Separate modules**: A page of Confluence and a slide don’t need the same steps. Each type of document uses the modules it needs, and a new format doesn’t touch the others.
- **Metadata next to each passage**: They narrow the search before comparing meanings, so it answers faster.

**What went wrong and how it was solved**

- **The tables and images in Word and PDF**: Each one has its own module: one keeps the rows and columns of a table, and another takes the text out of the images with OCR.
- **Text out of order**: The models of that time didn’t understand loose or disordered sentences. The text is put in order before it is split.
- **Confluence came as HTML**: The model could read it, but with too much noise. It is filtered and cleaned first, so only the content remains.

**The result.** The company got its own pipeline to prepare documents, with control over every step. A demo app showed that it worked: someone asked, the search found the passages and the model answered with them.

**What I learned.** To put the text in order before turning it into vectors. When the sentences arrive out of order, the model doesn’t understand what the document says.

Built with: RAG · Databricks Jobs · Unity Catalog · Vector Search · Model endpoints · Databricks Apps · LangChain · Python · PySpark · OCR · Mistral · Llama

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The company’s documents"]
    direction TB
    n_pdf["PDF"]
    n_doc["Word"]
    n_ppt["Slides"]
    n_xls["Excel"]
    n_cnf["Confluence"]
  end
  subgraph z1["Databricks Jobs"]
    direction TB
    n_job["Runs the modules<br/>Databricks Jobs"]
    n_lan["Joins the pieces<br/>LangChain"]
    n_lee["Reads each format<br/>Python · PySpark"]
    n_ima["Text from images<br/>OCR"]
    n_tab["Keeps the tables<br/>Python · PySpark"]
    n_htm["Cleans the HTML<br/>Python · PySpark"]
    n_ord["Puts it in order<br/>Python · PySpark"]
    n_par["Splits and labels<br/>With metadata"]
    n_vec["Makes the vectors<br/>Mistral · Llama"]
  end
  subgraph z2["Unity Catalog"]
    direction TB
    n_cat["Clean passages<br/>With metadata"]
  end
  subgraph z3["Vector Search"]
    direction TB
    n_bus["Finds the passage<br/>By meaning"]
  end
  subgraph z4["Model endpoint"]
    direction TB
    n_ia["Writes the answer<br/>Mistral · Llama"]
  end
  subgraph z5["Databricks Apps"]
    direction TB
    n_app["Asks and reads<br/>Demo"]
  end
  subgraph z6["Precision tests"]
    direction TB
    n_pre["Test questions<br/>With a known answer"]
    n_mid["Measures the precision<br/>Unit tests"]
  end
  n_pdf --> n_lee
  n_doc --> n_lee
  n_ppt --> n_lee
  n_xls --> n_lee
  n_cnf --> n_lee
  n_job --> n_lee
  n_lan --> n_lee
  n_lee --> n_ima
  n_lee --> n_tab
  n_lee --> n_htm
  n_ima --> n_ord
  n_tab --> n_ord
  n_htm --> n_ord
  n_ord --> n_par
  n_par --> n_vec
  n_vec --> n_cat
  n_cat --> n_bus
  n_bus --> n_ia
  n_ia --> n_app
  n_app --> n_bus
  n_pre --> n_mid
  n_mid --> n_bus
```

- **PDF**: Text, images and tables, sometimes on the same page.
- **Word**: Its tables were one of the hardest things to turn into vectors.
- **Slides**: Each text box is separate, so the order has to be rebuilt.
- **Excel**: A number only makes sense with its row and its column.
- **Confluence**: All of the company’s internal documentation. Each page comes as HTML.
- **Runs the modules** (Databricks Jobs): It starts the modules and takes care of their order.
- **Joins the pieces** (LangChain): It is the library that connects everything in the code: the readers, the splitting, the vectors, the search and the model that answers. Each type of document uses the modules it needs.
- **Reads each format** (Python · PySpark): It opens each document with the reader for its format and sends each part to its module.
- **Text from images** (OCR): It takes the text out of the images, so what they say can also be found.
- **Keeps the tables** (Python · PySpark): Each value stays with its row and its column. If not, a table turns into loose words.
- **Cleans the HTML** (Python · PySpark): It filters the menus and labels of each Confluence page and leaves only the content.
- **Puts it in order** (Python · PySpark): It joins the parts in the order in which a person would read them. With disordered sentences, the model doesn’t understand the document.
- **Splits and labels** (With metadata): It splits the text into passages and adds metadata to each one, to search faster.
- **Makes the vectors** (Mistral · Llama): A model turns each passage into a list of numbers that represents its meaning.
- **Clean passages** (With metadata): Each passage is kept with its metadata and its vector. The catalog controls who can read what.
- **Finds the passage** (By meaning): It compares the question with all the passages and returns the ones closest in meaning. Databricks now calls it AI Search.
- **Writes the answer** (Mistral · Llama): It receives the question and the passages that were found, and answers with them.
- **Asks and reads** (Demo): A screen to ask questions and read the answers. It was made to show that the pipeline worked.
- **Test questions** (With a known answer): Questions for which the team already knew the right information.
- **Measures the precision** (Unit tests): It asks each question and checks if the search brings the right information.

**Why this way.** Each type of document goes through its own modules before becoming vectors. If the text arrives in disorder, the search doesn’t find it and the model doesn’t understand it.

</details>

### Children’s Health Assistant

*It guides parents, it doesn’t diagnose · 2025 – 2026*

**The challenge.** Parents ask late at night, and a general chat can answer with anything. The guidance had to come from reviewed content.

**What I did**

- I led both phases. The team wrote the code.
- We tried two paths before choosing: open source models and managed services.
- We connected the assistant to the chat the company already used.
- In the second phase, we caused failures on purpose to check that the alarms went off.

**What was decided and why**

- **Try before choosing**: Open source models and managed services, with the same case.
- **Move the platform without touching the medical part**: That way it isn’t necessary to validate everything again.
- **Its own metrics**: The ones from the service say whether it is on. Ours say whether it is answering.

**The result.** Both phases were delivered and accepted, with manuals and training for the company’s team.

**What I learned.** If the platform and the medical logic are separate, you can change one without touching the other.

Built with: Amazon Bedrock · AgentCore · LangGraph · Aurora PostgreSQL · DynamoDB · Terraform

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Where parents ask"]
    direction TB
    n_chat["The chat they already use<br/>The company’s platform"]
  end
  subgraph z1["Door"]
    direction TB
    n_api["Only authorized systems<br/>With a token"]
  end
  subgraph z2["Agent"]
    direction TB
    n_ag["Understands and guides<br/>LangGraph + AgentCore"]
    n_ia["Writes the answer<br/>Claude + Bedrock"]
  end
  subgraph z3["What it consults"]
    direction TB
    n_pg["Its own medical content<br/>PostgreSQL + pgvector"]
    n_mem["The conversation so far<br/>DynamoDB"]
  end
  n_chat --> n_api
  n_api --> n_ag
  n_ag --> n_ia
  n_ag --> n_pg
  n_ag --> n_mem
```

- **The chat they already use** (The company’s platform): There is no new app: the assistant connects to the existing one.
- **Only authorized systems** (With a token): No one else can use the assistant.
- **Understands and guides** (LangGraph + AgentCore): In the second phase we moved it to a managed platform without touching the clinical logic.
- **Writes the answer** (Claude + Bedrock): With what the agent found, not from memory.
- **Its own medical content** (PostgreSQL + pgvector): The company’s documents, searched by meaning.
- **The conversation so far** (DynamoDB): So parents don’t have to repeat themselves.

**Why this way.** Platform and medical logic are separate. That is why we could change one without having to validate the other again.

</details>

### AI Search Review for Education

*Similar isn’t the same as relevant · 2025*

**The challenge.** Students got answers about something else, and the company doubted whether its database could handle more users.

**What I did**

- I led the review.
- We measured each step of the answer separately.
- We compared three types of database for the search: relational with vectors, a search engine and a graph.
- We proposed joining two searches, by meaning and by exact word, and filtering by course before searching.

**What was decided and why**

- **Two searches instead of one**: By meaning and by exact word, and then a single list.
- **Filter before searching**: By course, so that a similar text from another topic can’t appear.

**What went wrong and how it was solved**

- **The slow part wasn’t where they thought**: Opening a new connection for each question took more time than the search.

**The result.** The database wasn’t the slow part: it answered in less than 80 milliseconds. The delay was in the startup, the model and opening a connection for each question. The company received what to change and why.

**What I learned.** Measure each step before blaming the database.

Built with: Amazon Bedrock · Aurora PostgreSQL · pgvector · AWS Lambda

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The question"]
    direction TB
    n_al["A student asks"]
  end
  subgraph z1["Filter first"]
    direction TB
    n_fil["Only their course<br/>AWS Lambda"]
  end
  subgraph z2["Two searches"]
    direction TB
    n_sig["By meaning<br/>pgvector"]
    n_pal["By exact word<br/>Text index"]
  end
  subgraph z3["Put in order"]
    direction TB
    n_mez["Joins both lists<br/>RRF"]
  end
  subgraph z4["Answer"]
    direction TB
    n_ia["Writes with what it found<br/>Amazon Bedrock"]
  end
  n_al --> n_fil
  n_fil --> n_sig
  n_fil --> n_pal
  n_sig --> n_mez
  n_pal --> n_mez
  n_mez --> n_ia
```

- **A student asks**: About the course they are taking.
- **Only their course** (AWS Lambda): Searching in fewer documents is faster and avoids mixing topics.
- **By meaning** (pgvector): It finds what is similar. But similar isn’t the same as relevant.
- **By exact word** (Text index): We proposed adding it: if you ask about seals, the document has to say seals.
- **Joins both lists** (RRF): What appears high in both goes first.
- **Writes with what it found** (Amazon Bedrock): This is where most of the time went, not in the database.

**Why this way.** Everyone thought the database was slow. By measuring each step we saw it was the startup, the model and opening a connection for each question.

</details>

### Air Waybills to Customs

*A design: from PDF to the Excel they already use · 2026 · Architecture design*

**The challenge.** Each airline uses a different format, and a mistake means corrections or fines.

**What I did**

- I defined the scope, the architecture, the plan and the costs.
- I joined two readers: one that reads the text and an AI that understands what each field is.
- I designed it with no new screen: it arrives by email and leaves in Excel, as they already work.
- I added a short initial stage, to decide with real documents whether it was worth continuing.

**What was decided and why**

- **Text reader plus AI**: The formats change: one reads and the other understands.
- **Empty rather than guessed**: At customs, a made-up figure costs more than a missing one.
- **No new screen**: The team already works with email and Excel.

**What could fail and how the design handles it**

- **The volume was misunderstood**: When we clarified it, the estimated cost doubled. Now I ask for volumes in writing.

**The result.** The architecture, the plan and the costs, with an initial stage to check with real documents which fields can be read. The goal: from about an hour per flight to 10 or 15 minutes.

**What I learned.** Ask for a sample of the documents before drawing anything.

Built with: Amazon Textract · Amazon Bedrock · AWS Step Functions · DynamoDB · AWS CDK

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["It arrives by email"]
    direction TB
    n_mail["Air waybills in PDF<br/>Amazon SES"]
    n_s3["The original is kept<br/>Amazon S3"]
  end
  subgraph z1["Reading"]
    direction TB
    n_ocr["Reads tables and text<br/>Amazon Textract"]
    n_ia["Understands each field<br/>Claude + Bedrock"]
  end
  subgraph z2["Review"]
    direction TB
    n_val["Rules and cross-checks<br/>AWS Lambda"]
    n_db["The status of each one<br/>DynamoDB"]
  end
  subgraph z3["Delivery"]
    direction TB
    n_xls["The Excel they already use"]
    n_per["A person submits it"]
  end
  n_mail --> n_s3
  n_s3 --> n_ocr
  n_ocr --> n_ia
  n_ia --> n_val
  n_val --> n_db
  n_db --> n_xls
  n_xls --> n_per
```

- **Air waybills in PDF** (Amazon SES): The team already works by email. There is no new app to learn.
- **The original is kept** (Amazon S3): Each PDF is linked to its flight.
- **Reads tables and text** (Amazon Textract): It is the most expensive part: about 70% of the estimated cost.
- **Understands each field** (Claude + Bedrock): It answers with a fixed format. If something can’t be read, it leaves it empty.
- **Rules and cross-checks** (AWS Lambda): It compares weights and pieces between the main waybill and its parts, and flags what is doubtful.
- **The status of each one** (DynamoDB): By flight and by waybill.
- **The Excel they already use**: Doubtful cells have a comment. It is also delivered if a document is missing.
- **A person submits it**: The system prepares. The person is responsible to customs.

**Why this way.** Empty is better than guessed: at customs, a made-up figure costs more than a missing one.

</details>

### Tender Reader

*A proposal: from hours of reading to a daily summary · 2026 · Architecture design*

**The challenge.** The reading depended on a technical director, and the deadlines kept running in the meantime.

**What I did**

- I took part as the consultant on the proposal.
- We proposed two readings of the same document, so that one catches the mistakes of the other.
- We decided not to use agents or a document search engine, because the task didn’t need them.
- We left alone the automation that the company already had.

**What was decided and why**

- **Read the same document twice**: One tool pulls out the text and the tables. The AI also sees the image of the first pages and checks that they match.
- **No agents and no document search engine**: The questions are always the same. One well-written request, with its versions saved, is enough and easier to check.
- **Lambda, and not containers with Fargate**: Because of the cost. A tool to coordinate steps would come in only if the volume grew.
- **Don’t touch what already worked**: The company had its own automation, and the system was designed next to it.

**What could fail and how the design handles it**

- **Tables inside other tables**: They are easy to misread. That is one of the mistakes the second reading looks for.
- **A stage fails and nobody notices**: Each stage has a separate queue for what failed, and an alarm.

**The result.** An architecture proposal with a clear goal: from hours to minutes, with a level of accuracy agreed with the company and two readings of each document.

**What I learned.** Not everything needs an agent. If one well-written request is enough, the rest is cost.

Built with: Amazon Textract · Amazon Bedrock · AWS Lambda · Amazon S3 · Amazon EventBridge · Amazon AppFlow · DynamoDB · Aurora PostgreSQL · Amazon SES · AWS CDK

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Search"]
    direction TB
    n_bus["Looks for new tenders<br/>EventBridge + Lambda"]
    n_doc["Brings the documents<br/>AppFlow + SharePoint"]
  end
  subgraph z1["Prepare"]
    direction TB
    n_s3["Keeps the original<br/>Amazon S3"]
    n_pdf["Everything to PDF<br/>AWS Lambda"]
  end
  subgraph z2["Read twice"]
    direction TB
    n_ocr["Pulls out text and tables<br/>Amazon Textract"]
    n_ia["Understands and checks<br/>Claude + Bedrock"]
  end
  subgraph z3["Deliver"]
    direction TB
    n_pg["Saves the key data<br/>Aurora PostgreSQL"]
    n_rep["The summary of the day<br/>Amazon SES + Slack"]
  end
  n_bus --> n_s3
  n_doc --> n_s3
  n_s3 --> n_pdf
  n_pdf --> n_ocr
  n_ocr --> n_ia
  n_ia --> n_pg
  n_pg --> n_rep
```

- **Looks for new tenders** (EventBridge + Lambda): It checks the public source by itself and remembers the ones it already saw.
- **Brings the documents** (AppFlow + SharePoint): From the folder where the company already keeps them.
- **Keeps the original** (Amazon S3): Encrypted and with its versions.
- **Everything to PDF** (AWS Lambda): It separates by type and converts the Word files.
- **Pulls out text and tables** (Amazon Textract): First reading: what the document says, just as it is.
- **Understands and checks** (Claude + Bedrock): Second reading: it also sees the image of the first pages, organizes the data and checks it.
- **Saves the key data** (Aurora PostgreSQL): With a record of each run.
- **The summary of the day** (Amazon SES + Slack): It arrives where the team already is. There is no new screen.

**Why this way.** The questions about a tender are always the same. That is why a fixed path is enough, cheaper and easier to check than an agent.

</details>

## Architecture

Decide how the pieces fit before building.

### Data Architecture for Biopharma

*A team of 6 developers · EY*

**The challenge.** A US biopharma company needs one data architecture that a whole team can build on, from different countries.

**What I did**

- I design the solution and help build it.
- I guide a team of 6 developers.
- I write down each decision and its reason.
- I work with colleagues in the US and India.

**The result.** It’s my current role: one design guides the work of 6 developers.

Built with: Data Architecture · AWS

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The need"]
    direction TB
    n_neg["The business explains what it needs"]
  end
  subgraph z1["The design"]
    direction TB
    n_dis["He designs the solution<br/>Data architecture"]
    n_dec["Each decision, in writing<br/>With its reason"]
  end
  subgraph z2["The team"]
    direction TB
    n_des["6 developers build it"]
    n_pai["Colleagues in the US and India"]
  end
  subgraph z3["The review"]
    direction TB
    n_rev["It follows the design<br/>AWS"]
  end
  n_neg --> n_dis
  n_dis --> n_dec
  n_dec --> n_des
  n_dec --> n_pai
  n_des --> n_rev
  n_pai --> n_rev
```

- **The business explains what it needs**: He starts by understanding what decision or process depends on that data.
- **He designs the solution** (Data architecture): What pieces there are, how they fit and where each piece of data lives.
- **Each decision, in writing** (With its reason): What was chosen, what was ruled out and why. That way nobody has to guess months later.
- **6 developers build it**: He also helps build it, and solves the doubts of the team.
- **Colleagues in the US and India**: With different time zones, what is written down matters even more.
- **It follows the design** (AWS): He reviews what was built before it moves forward. If reality changed, the decision is updated.

**Why this way.** With the reasons in writing, everyone builds the same design, even from different countries.

</details>

### Data Lake Assessment for Energy

*Is the design right before investing more? · 2026*

**The challenge.** An energy company wanted to know if the design of its data lake was right before investing more in it.

**What I did**

- I reviewed 14 areas in 2 weeks, as lead architect: how data comes in, how it is processed, who can see it, how it is monitored and what it costs.
- I recommended keeping the full history in the clean layer, because auditors use it.
- I recommended one tool to transform the data instead of three.
- I worked out the cost of 3 scenarios, according to how much the data grows.
- I turned the recommendations into a 22-week plan, in the order that makes sense.

**14** areas reviewed · **2** weeks · **3** cost scenarios

**What was decided and why**

- **History in the clean layer**: An auditor needs understandable data with all its changes, not the raw file.
- **Pay per query instead of a warehouse**: There were few users. The other option stayed open for when they grow.
- **The one that costs less to maintain**: For documents I first recommended the cheapest option. We ended up with the connector, because it needs less looking after.

**What went wrong and how it was solved**

- **There were no volumes**: Instead of making them up, I left three scenarios that can be edited.
- **The plan didn’t fit**: In 20 weeks the team was over 100% of its capacity. By crossing the plan with the document, it went to 22.
- **Two documents contradicted each other**: I delivered an appendix with each difference and the change it needed.

**The result.** In 2 weeks the company had the design, its cost and a 22-week plan to decide with.

**What I learned.** When every decision cites its source, the gaps come to light.

Built with: AWS · Apache Iceberg · dbt · AWS Lake Formation

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Sources"]
    direction TB
    n_apis["Systems with an API<br/>EventBridge + Lambda"]
    n_cdc["Operational database<br/>AWS DMS"]
    n_saas["Apps with a connector<br/>Amazon AppFlow"]
  end
  subgraph z1["Landing and bronze"]
    direction TB
    n_land["As it arrived<br/>Amazon S3"]
    n_bro["With structure<br/>Apache Iceberg"]
  end
  subgraph z2["Silver"]
    direction TB
    n_sil["Clean and with history<br/>dbt + Fargate"]
  end
  subgraph z3["Gold"]
    direction TB
    n_gol["Ready for each project<br/>Star schema"]
  end
  subgraph z4["Use"]
    direction TB
    n_ath["Queries<br/>Amazon Athena"]
    n_bi["Dashboards<br/>Power BI"]
  end
  n_apis --> n_land
  n_cdc --> n_land
  n_saas --> n_land
  n_land --> n_bro
  n_bro --> n_sil
  n_sil --> n_gol
  n_gol --> n_ath
  n_ath --> n_bi
```

- **Systems with an API** (EventBridge + Lambda): A schedule wakes up a small function that asks for the new data.
- **Operational database** (AWS DMS): It reads the change log, not the tables, so it doesn’t slow down the operation.
- **Apps with a connector** (Amazon AppFlow): For CRM and documents: less code to maintain.
- **As it arrived** (Amazon S3): The original is never touched. After 30 days it goes to cheaper storage.
- **With structure** (Apache Iceberg): It allows simultaneous writes and seeing how the data was on any date.
- **Clean and with history** (dbt + Fargate): One model per domain, with quality tests and history ready for an audit.
- **Ready for each project** (Star schema): Tables designed for the questions of each area.
- **Queries** (Amazon Athena): With few users, paying per query costs less than a warehouse that is always on.
- **Dashboards** (Power BI): They connect to the same tables everyone uses.

**Why this way.** The cheapest option doesn’t always win: the cost of maintaining it counts too. Each decision was written down with what was ruled out and why.

</details>

### ML Platform for Virus Images

*From the microscope to the result · EY*

**The challenge.** To know if a sample had a virus, the lab had to let it incubate for at least 7 days and then a person checked it under the microscope and labeled it by hand. The company already had AI models that could read those photos, but nothing connected them with the software the lab uses every day.

**What I did**

- I led a team of 3 developers for about 8 months, in 2025.
- I designed the architecture and the whole solution, in separate modules.
- I worked with the client to understand the lab’s rules and turn them into steps.
- I reviewed all the code, the deployments and the tests of how it worked.
- I also ran the work plan and the sessions, and removed what was blocking the team.

**What was decided and why**

- **Separate modules**: Receiving photos, processing them and reading results are separate parts. The model can change without touching how the lab sends its photos.
- **A temporary link to upload each photo**: It is the safe way for an outside system to upload and read files in S3 on its own. Each link works for a single photo and we control when it expires.
- **Its own database for the results**: The lab checks results many times. Reading them from a transactional database is more efficient than asking Databricks each time.
- **The manual label next to the model’s**: Keeping both makes it possible to compare them and know how often the model is right.

**What went wrong and how it was solved**

- **The lab’s rules weren’t steps yet**: How many positives make a quadrant positive, and how many quadrants make a plate positive. We defined it with the client and each rule became a step of the process.
- **A photo can fail halfway**: What fails goes to a separate queue (DLQ) and is written down in the database, so it can be reviewed without stopping the rest.

**The result.** The lab can send its photos from the software it already uses and get back which quadrants and which plates are positive. The goal of the whole project was to go from 7 days or more to 4. That reduction comes from the models; my team built what makes it possible to use them from the lab.

**What I learned.** To have the rules well defined before building anything. The lab’s rules changed a lot during the project, and each change meant redoing work.

Built with: AWS · API Gateway · AWS Lambda · Step Functions · EventBridge · Amazon S3 · Amazon RDS · AWS KMS · Terraform · Databricks · Unity Catalog

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Laboratory"]
    direction TB
    n_lab["Lab software<br/>Microscopes and inventory"]
  end
  subgraph z1["API Gateway"]
    direction TB
    n_sub["Lets a photo in<br/>AWS Lambda"]
    n_con["Answers queries<br/>AWS Lambda"]
  end
  subgraph z2["Amazon S3"]
    direction TB
    n_img["Photos of each plate<br/>With the plate ID"]
  end
  subgraph z3["EventBridge"]
    direction TB
    n_evb["A photo arrived<br/>Event"]
  end
  subgraph z4["Step Functions"]
    direction TB
    n_pre["Prepares the question<br/>AWS Lambda"]
    n_lla["Calls the model<br/>AWS Lambda"]
    n_dlq["Sets aside what fails<br/>DLQ"]
    n_reg["Applies the lab’s rules<br/>AWS Lambda"]
  end
  subgraph z5["Databricks"]
    direction TB
    n_mod["Looks for the virus<br/>Model endpoints"]
    n_cat["Organizes the data<br/>Unity Catalog"]
  end
  subgraph z6["Amazon RDS"]
    direction TB
    n_ope["Record of each run<br/>Runs and failures"]
    n_man["Manual label<br/>To compare"]
    n_res["Results<br/>By quadrant and plate"]
  end
  subgraph z7["Network and security"]
    direction TB
    n_vpc["Shared private network<br/>VPC"]
    n_kms["Encrypts the data<br/>AWS KMS"]
  end
  subgraph z8["Deployment"]
    direction TB
    n_ter["Installs everything<br/>Terraform"]
  end
  n_lab --> n_sub
  n_sub --> n_img
  n_lab --> n_img
  n_img --> n_evb
  n_img --> n_cat
  n_cat --> n_mod
  n_evb --> n_pre
  n_pre --> n_lla
  n_lla --> n_mod
  n_mod --> n_reg
  n_lla --> n_dlq
  n_dlq --> n_ope
  n_reg --> n_res
  n_res --> n_con
  n_con --> n_lab
  n_ter --> n_sub
```

- **Lab software** (Microscopes and inventory): It controls the microscopes, takes the photos and keeps the inventory of samples. It sends the photos and reads the results.
- **Lets a photo in** (AWS Lambda): It creates a temporary link to upload one photo. That way the photo goes straight to S3 and doesn’t pass through the API.
- **Answers queries** (AWS Lambda): A second API, made the same way. It returns the results and lets the lab download the photos.
- **Photos of each plate** (With the plate ID): They are microscope photos of plates with tissue samples. The models read them from here.
- **A photo arrived** (Event): When a photo lands in S3, it sends a notice with the ID of the plate. That controls what starts and for which photo.
- **Prepares the question** (AWS Lambda): It gathers what the model needs to know besides the photo: type of microscope, zoom, virus and date. The data science team defined that list.
- **Calls the model** (AWS Lambda): It makes one call for each photo and waits for the answer.
- **Sets aside what fails** (DLQ): A separate queue for what couldn’t be processed. The rest keeps going.
- **Applies the lab’s rules** (AWS Lambda): It counts the positives in each quadrant and decides if the quadrant is positive. Then it does the same with the whole plate, and labels it.
- **Looks for the virus** (Model endpoints): The model divides the sample into quadrants, like a matrix, zooms in on each one and looks for signs of the virus: particles, color changes. The company’s data scientists trained it.
- **Organizes the data** (Unity Catalog): It controls which files and data each model can read.
- **Record of each run** (Runs and failures): What ran, what failed and when. It is used to monitor the platform.
- **Manual label** (To compare): What a person decided about the same sample. It is kept next to the model’s result, to compare them.
- **Results** (By quadrant and plate): The matrix of each sample as a table, with the label of each quadrant and of the whole plate.
- **Shared private network** (VPC): It joins the accounts where the application, Databricks and the lab’s servers live.
- **Encrypts the data** (AWS KMS): It keeps the keys used to encrypt the data.
- **Installs everything** (Terraform): The whole infrastructure is written as code, so it is installed the same way every time.

**Why this way.** Receiving, processing and reading results are separate parts. The model can change without touching how the lab sends its photos.

</details>

### Point of Sale that Works Offline

*A design: the sale never waits for the cloud · 2026 · Architecture design*

**The challenge.** Changing something meant going store by store. And a pharmacy can’t stop selling because the internet went down.

**What I did**

- I wrote the architecture, the research and the migration plan.
- I put a local server in each store, so that two registers don’t sell the same last piece.
- I designed the update in groups: first a test, then a few stores and then all of them.
- I planned a gradual migration, store by store, with both systems working at the same time.

**What was decided and why**

- **A server in each store**: The accepted risk: if it fails, it affects the whole store. It is offset with a battery and continuous backup.
- **The store never changes the main catalogs**: That way there are no conflicts when syncing.
- **Buy the invoicing and the card terminal**: Not everything is worth building.

**The result.** An architecture, a step-by-step migration plan and an estimate. Seven sessions with the people who operate the current system corrected several of my assumptions, and the design changed with them.

**What I learned.** A sync that fails silently is worse than one that stops.

Built with: .NET · SQLite · Litestream · Aurora PostgreSQL · Amazon EventBridge · Apache Iceberg

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["In the store"]
    direction TB
    n_caja["The registers<br/>They sell with no internet"]
    n_loc["A local server<br/>.NET + SQLite"]
  end
  subgraph z1["When there is a connection"]
    direction TB
    n_pen["List of pending sales<br/>In order"]
    n_bak["Continuous backup<br/>Litestream + S3"]
  end
  subgraph z2["Central"]
    direction TB
    n_pg["The central database<br/>Aurora PostgreSQL"]
    n_lago["Reports<br/>Iceberg + dbt"]
  end
  subgraph z3["Hundreds of computers"]
    direction TB
    n_act["Updates in rings<br/>Intune"]
  end
  n_caja --> n_loc
  n_loc --> n_pen
  n_loc --> n_bak
  n_pen --> n_pg
  n_pg --> n_lago
  n_pg --> n_act
```

- **The registers** (They sell with no internet): A sale never waits for the cloud.
- **A local server** (.NET + SQLite): So two registers don’t sell the same last piece.
- **List of pending sales** (In order): Each sale is sent when the connection returns. If something fails, it stops and warns.
- **Continuous backup** (Litestream + S3): If the store’s computer breaks, almost nothing is lost.
- **The central database** (Aurora PostgreSQL): Catalogs and prices are changed only here. That way there are no conflicts.
- **Reports** (Iceberg + dbt): The analysis doesn’t slow down the sale.
- **Updates in rings** (Intune): First a test, then a few stores and then all of them.

**Why this way.** The cloud coordinates, but it doesn’t authorize each sale. A store can’t stop because the internet went down.

</details>

### Orderly Platform Shutdown

*Back up, verify, turn off and then delete · 2026*

**The challenge.** Turning off is easy. The hard part is not losing data, not leaving visitors in front of an error and not leaving something charging.

**What I did**

- I did the inventory, the plan, the backups, the verification and the removal on AWS.
- I moved the data to an open format that can be queried without a server running.
- I counted the rows on both sides, table by table.
- I removed the infrastructure in order, with the same code that created it.

**45 / 45** tables verified

**What was decided and why**

- **Change the address before turning off**: So that no visitor finds an error.
- **Remove with code, not by hand**: By hand, something always stays on.

**What went wrong and how it was solved**

- **We turned off a server and another one appeared**: The system replaced it, as it was designed to do. The number of servers had to be set to zero.
- **Everything depends on something**: The site read data from the database. That forced the order: first the site, then the data and at the end the account.

**The result.** 45 of 45 tables matched. The archive can still be queried and costs a few dollars a month.

**What I learned.** Plan the exit from the start: who owns it, who has access and in what format it is handed over.

Built with: Terraform · Amazon RDS · Amazon S3 · AWS Glue · Amazon Athena

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Take stock"]
    direction TB
    n_inv["What there is and who owns it"]
  end
  subgraph z1["Back up"]
    direction TB
    n_cod["The code<br/>Git"]
    n_dat["The data<br/>RDS → Parquet"]
  end
  subgraph z2["Verify"]
    direction TB
    n_cta["Row by row<br/>Amazon Athena"]
  end
  subgraph z3["Turn off"]
    direction TB
    n_dns["First, the visitors<br/>DNS"]
    n_tf["Then, in order<br/>Terraform"]
  end
  subgraph z4["What remains"]
    direction TB
    n_ok["An archive you can query<br/>S3 + Athena"]
  end
  n_inv --> n_cod
  n_cod --> n_dat
  n_dat --> n_cta
  n_cta --> n_dns
  n_dns --> n_tf
  n_tf --> n_ok
```

- **What there is and who owns it**: Code, cloud, domain, email and messaging.
- **The code** (Git): Full copy of each repository, verified before handing it over.
- **The data** (RDS → Parquet): It moves to an open format that can still be queried without a server running.
- **Row by row** (Amazon Athena): 45 of 45 tables matched between the original and the copy.
- **First, the visitors** (DNS): The address changes before turning off the server, so nobody finds an error.
- **Then, in order** (Terraform): From what depends to what supports. The other way around, it breaks.
- **An archive you can query** (S3 + Athena): It costs a few dollars a month and the data is still there.

**Why this way.** Back up, verify, turn off and only then delete. Every step before the last one can be undone.

</details>

### Stock Referee

*A design: don’t sell the same last box twice · 2026 · Architecture design*

**The challenge.** The store knows what is on the shelf, but the website and WhatsApp find out later. In those seconds, two people can buy the same thing.

**What I did**

- I designed the solution and made the decisions.
- I separated two responsibilities: the store decides what physically exists, and the referee decides what can be promised online.
- I made WhatsApp and the website ask the referee, without touching the database.
- I had the first design reviewed to look for its flaws, and I corrected it.

**What was decided and why**

- **Two authorities, each over something different**: The store has the last word on the shelf, and the referee on what is promised online. A separate copy of the stock for WhatsApp was ruled out, because it broke that guarantee.
- **Reserve the whole cart or nothing**: A half-reserved cart leaves boxes stuck. And since WhatsApp can repeat a message, each request carries a key so it isn’t counted twice.
- **The reservation carries its expiry time**: The database can also delete expired data by itself, but it may take a long time. That is why the time is checked and not the deletion.
- **The order, separate from the agent**: A conversation lasts minutes. An order lasts hours, with retries and changes of store.

**What could fail and how the design handles it**

- **The first design had forgotten the store**: A review looking for flaws found that nobody had defined how the store finds out about an order and answers. It was added to the design.
- **The box isn’t on the shelf**: The physical stock is sometimes wrong. That is why a store’s “no” is part of the normal flow, and the order looks for another one.

**The result.** An architecture with each decision in writing. A review that looked for its flaws made it better: it also defines how the store finds out about an order and how it answers.

**What I learned.** When two systems can promise the same thing, first decide which one has the last word.

Built with: SQLite · DynamoDB · DynamoDB Streams · Amazon EventBridge · AWS Lambda · Amazon Bedrock AgentCore

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The store"]
    direction TB
    n_tie["The shelf has the last word<br/>SQLite"]
    n_avi["Reports each movement<br/>Change capture"]
  end
  subgraph z1["The copy"]
    direction TB
    n_act["Updates the copy<br/>AWS Lambda"]
    n_vis["Answers “is there any?”<br/>DynamoDB"]
  end
  subgraph z2["The referee"]
    direction TB
    n_can["WhatsApp and web ask<br/>AgentCore Gateway"]
    n_arb["Reserves the box<br/>DynamoDB"]
  end
  subgraph z3["The order"]
    direction TB
    n_eve["Announces the reservation<br/>EventBridge"]
    n_ped["Finds which store delivers<br/>Order service"]
  end
  n_tie --> n_avi
  n_avi --> n_act
  n_act --> n_vis
  n_vis --> n_arb
  n_can --> n_arb
  n_arb --> n_eve
  n_eve --> n_ped
```

- **The shelf has the last word** (SQLite): Each store has its own database. What is physically there is decided here.
- **Reports each movement** (Change capture): Each sale and each delivery is sent to the cloud.
- **Updates the copy** (AWS Lambda): The goal was to be less than 10 seconds behind.
- **Answers “is there any?”** (DynamoDB): A view made to answer fast, without asking the store each time.
- **WhatsApp and web ask** (AgentCore Gateway): They can only do two things: check availability and reserve.
- **Reserves the box** (DynamoDB): It takes what the store has, subtracts what is already reserved and leaves a safety margin.
- **Announces the reservation** (EventBridge): The order starts only when the reservation is confirmed.
- **Finds which store delivers** (Order service): It follows each status. If a store says no, it looks for another one.

**Why this way.** Two systems can’t have the last word on the same thing. The store has it on the shelf, and the referee on what is promised online.

</details>

### Every Channel, One Case

*A proposal: the customer doesn’t repeat their story · 2025 · Architecture design*

**The challenge.** Each channel kept its own part of the conversation. To know what had happened with a customer, someone had to look in several places.

**What I did**

- The team proposed one module per channel, all with the same logic behind them.
- We made every contact end up in the same case.
- We kept the calls simple: a menu with the phone keys, without a robot that talks.
- We prepared a simpler version, without the search engine, to lower the cost.

**What was decided and why**

- **One module per channel, with common logic**: Each channel has its own way of talking. What is done with the case is the same for all of them.
- **Calls with a menu of keys**: A robot that talks was left out. The menu is simpler, and the recording is saved.
- **A version without the search engine**: To start with less cost.

**What could fail and how the design handles it**

- **The customer repeats their story**: All the channels write in the same case, so whoever answers sees what came before.
- **The cost of searching documents**: The search engine was planned as a part that can be removed, without losing the channels or the case.

**The result.** An architecture proposal where any contact, from any channel, ends up in the same case. The document search, the most expensive part, can be added later.

**What I learned.** Adding channels is easy. What matters is that they all write in the same place.

Built with: Amazon Connect · Amazon Lex · Amazon Bedrock · Amazon Kendra · Amazon OpenSearch · Amazon SES · Salesforce · DynamoDB

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["How they arrive"]
    direction TB
    n_wa["WhatsApp<br/>Twilio + Amazon Lex"]
    n_voz["Calls<br/>Amazon Connect"]
    n_mail["Email and website<br/>Amazon SES + API Gateway"]
  end
  subgraph z1["One logic"]
    direction TB
    n_log["Decides what to do<br/>AWS Lambda"]
    n_ia["Prepares the answer<br/>Bedrock + search engine"]
  end
  subgraph z2["A single case"]
    direction TB
    n_crm["The complete record<br/>Salesforce"]
    n_est["Where each one is<br/>DynamoDB"]
  end
  subgraph z3["The service"]
    direction TB
    n_per["They see everything"]
  end
  n_wa --> n_log
  n_voz --> n_log
  n_mail --> n_log
  n_log --> n_ia
  n_log --> n_crm
  n_crm --> n_est
  n_crm --> n_per
```

- **WhatsApp** (Twilio + Amazon Lex): It understands what the person wants before passing it on.
- **Calls** (Amazon Connect): A menu with the phone keys. The recording is saved.
- **Email and website** (Amazon SES + API Gateway): Each email or form also opens or continues a case.
- **Decides what to do** (AWS Lambda): The rules are written once, for all the channels.
- **Prepares the answer** (Bedrock + search engine): It looks in the company’s documents before writing.
- **The complete record** (Salesforce): The whole story of the customer, from any channel.
- **Where each one is** (DynamoDB): The status of each conversation.
- **They see everything**: Whoever answers already knows what happened before.

**Why this way.** Each channel has its own door, but there is only one record. That way a new channel is added without splitting the story again.

</details>

## Data engineering

Bring data together, clean it and make it reliable.

### USDM Clinical Study Pipeline

*Clinical studies in one standard model · EY*

**The challenge.** A company with many clinical studies received their data from an external service and kept it in tables of its own. Those tables had no documentation and didn’t follow any industry standard, and part of the information was only in PDFs. Sharing a study meant explaining first how to read it.

**What I did**

- I led the mapping for months, with a person from the business: where each piece of data in the standard comes from and which rule applies to it.
- I designed a simulator that showed the files and tables we would get, before building the final process.
- I designed the data architecture and the new model, based on USDM.
- I built the daily process: it reads, transforms, reviews and delivers each study.
- I took it to production with Jenkins, with its permissions and libraries.

**What was decided and why**

- **A new model, and not a patch on the old one**: The earlier tables weren’t designed around a standard. The new model follows USDM from the start and takes from the old one only the data.
- **Simulate before building**: With a model this large, it’s hard to agree on something nobody can see. The simulator produced sample JSON files and tables in Excel, and we reviewed the rules on those.
- **One builder for each entity**: Each part of the standard has its own rules and its own versions. It can be corrected and tested without touching the others.
- **Process only what’s needed**: A master table says which studies are active. Without it, each run would rebuild or update everything.
- **Two deliveries with the same content**: The JSON file is for sharing with other systems. The tables are for querying.

**What went wrong and how it was solved**

- **The earlier tables had no documentation**: We went field by field, with a person from the business, until we knew what each one meant and where it belonged in the standard.
- **The same idea came written in many ways**: A study can run in a country, a region or the whole world, and each one has its official code. I built lookup tables that translate each value: places, visits, groups, conditions and types of medicine.
- **The rules changed along the way**: The mapping took months and each review moved something. I designed version control for the changes, so we always knew which rule was current.

**The result.** The studies now live in one standard model that updates on its own. They can be shared inside and outside the company, and whoever receives them can understand the full information.

**What I learned.** I would agree on a single way to write the mapping from the first day. Ours started in Excel, moved to Markdown and ended as code with versions. The code should have come earlier.

Built with: CDISC USDM · Apache Airflow · Python · AWS · Amazon EMR · Amazon S3 · Amazon Redshift · Jenkins

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Deployment"]
    direction TB
    n_jen["Installs each version<br/>Jenkins"]
  end
  subgraph z1["External service"]
    direction TB
    n_api["Delivers the studies<br/>API"]
  end
  subgraph z2["Apache Airflow"]
    direction TB
    n_dag["New process<br/>Runs every day"]
    n_ant["Earlier process<br/>It asks the API for data"]
  end
  subgraph z3["Support tables"]
    direction TB
    n_ctl["Control tables<br/>Studies, schedule and runs"]
    n_cod["Official codes<br/>CDISC"]
  end
  subgraph z4["Amazon S3"]
    direction TB
    n_pdf["The study PDFs<br/>Documents"]
    n_jsn["A file to share<br/>USDM JSON"]
  end
  subgraph z5["Amazon EMR"]
    direction TB
    n_ele["Chooses the studies<br/>Python"]
    n_lee["Reads each PDF<br/>Python PDF libraries"]
    n_bld["Builds each entity<br/>One builder per entity"]
    n_cal["Reviews the data<br/>Quality rules"]
    n_ent["Delivers the study<br/>File and tables"]
  end
  subgraph z6["Amazon Redshift"]
    direction TB
    n_leg["Earlier model<br/>Tables without the standard"]
    n_tab["New USDM model<br/>More than 100 tables"]
  end
  n_jen --> n_dag
  n_api --> n_ant
  n_ant --> n_leg
  n_dag --> n_ele
  n_ctl --> n_ele
  n_ele --> n_lee
  n_pdf --> n_lee
  n_lee --> n_bld
  n_leg --> n_bld
  n_cod --> n_bld
  n_bld --> n_cal
  n_cal --> n_ent
  n_ent --> n_jsn
  n_ent --> n_tab
```

- **Installs each version** (Jenkins): It builds each version of the job with its input variables, its libraries and the permissions it needs on S3 and Redshift.
- **Delivers the studies** (API): A service outside the company delivered the data of each study, and its changes, with its own structure.
- **New process** (Runs every day): It starts the job in EMR and takes care of the order: choose, read, build, review and deliver.
- **Earlier process** (It asks the API for data): It asks the external service for the data and fills the earlier tables. The new process reads from there.
- **Control tables** (Studies, schedule and runs): They keep the list of studies, the schedule and the record of each run. That way it doesn’t rebuild everything each time.
- **Official codes** (CDISC): Lookup tables that turn a country, a visit or a type of medicine into its code in the standard.
- **The study PDFs** (Documents): The documents that describe each study for people. Part of the information is only here.
- **A file to share** (USDM JSON): The full study in the standard format, so another system can read it.
- **Chooses the studies** (Python): It checks the control tables to know which studies are due in this run.
- **Reads each PDF** (Python PDF libraries): It finds the section it needs and turns the tables in the document into data.
- **Builds each entity** (One builder per entity): It joins what came from the PDF with the earlier model. Each builder knows where its data comes from, which rules apply and which official code it needs.
- **Reviews the data** (Quality rules): It checks that the data is consistent and follows the business rules. If a value is missing, it stays empty and is reported.
- **Delivers the study** (File and tables): It writes the same study in two places: a file in S3 to share it and the tables of the new model in Redshift to query it.
- **Earlier model** (Tables without the standard): The tables the earlier process fills. They had no documentation and didn’t follow the standard, but the data was there.
- **New USDM model** (More than 100 tables): The new model, based completely on the standard. It is filled from the earlier one and from the PDFs.

**Why this way.** The standard is organized by entities, so the process is too. Each entity has its own builder: if a rule changes, you change one part and not the whole process.

</details>

### Smart Meter Lakehouse

*From a reading every 5 minutes to the consumption of each day · EY*

**The challenge.** Each meter sends a loose value every 5 minutes, and not all of them mean the same: some homes only use energy and others, with solar panels, also give it back to the grid. The existing processes lost information, took too long and added up with rules that weren’t the ones of the business. Without the right totals by hour and by day, the charges couldn’t be calculated well.

**What I did**

- I was part of a team of data engineers, and I designed the complete new pipeline.
- I learned the rules of the business and turned them into aggregations, with Spark SQL and PySpark.
- I organized the data in layers: raw, bronze, silver and gold.
- I replaced slow calculations with window functions, which take advantage of Spark’s parallel processing.
- While the new one was being built, I tracked the lost data of the old one, layer by layer.
- I also took part in the nightly releases with GitLab and in moving data to the new tables.

**What was decided and why**

- **Keep everything first, and clean it later**: The raw layer receives each file without checking if it is repeated. If something doesn’t match later, the original is there to compare.
- **The time of the reading is part of the ID**: The same meter can’t have two readings at the same moment. With the meter, the contract and the time, each reading is unique.
- **Add up in steps**: From 5 to 15 minutes, from 15 minutes to the hour and from the hour to the day. Each layer starts from one that was already checked.

**What went wrong and how it was solved**

- **A table with 3 billion rows**: The raw layer was heavy and hard to maintain. Bronze keeps only the unique readings, so the next layers work with less data.
- **Homes that also produce energy**: Their meters measure in two directions. One of the many rules separates what they take from the grid and what they give back.
- **Changing a pipeline that is being used**: The changes went to production at night with GitLab, and the data was moved to the new tables.

**The result.** The new pipeline ended up in production and the tickets for incorrect data dropped sharply. The business received its totals by hour and by day for its dashboards and to calculate charges. At the end I was named MVP of the project.

**What I learned.** To understand what each reading means before adding it up. If the rule is wrong, the total comes out wrong even if the process is fast.

Built with: Databricks · Auto Loader · Spark SQL · PySpark · Delta Lake · Amazon S3 · GitLab

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Electric grid"]
    direction TB
    n_med["Consumption meters<br/>Every 5 minutes"]
    n_sol["Meters with solar<br/>In two directions"]
  end
  subgraph z1["Amazon S3"]
    direction TB
    n_s3["Files with readings<br/>CSV"]
  end
  subgraph z2["Raw"]
    direction TB
    n_auto["Takes each new file<br/>Auto Loader · every 4 hours"]
    n_raw["Keeps everything<br/>3 billion rows"]
  end
  subgraph z3["Bronze"]
    direction TB
    n_uni["Leaves one per moment<br/>Merge · upsert"]
    n_b5["Unique readings<br/>Every 5 minutes"]
  end
  subgraph z4["Silver"]
    direction TB
    n_q15["Joins every 3 readings<br/>Window functions"]
    n_t15["Consumption<br/>Every 15 minutes"]
  end
  subgraph z5["Gold"]
    direction TB
    n_hyd["Adds by hour and day<br/>Spark SQL · PySpark"]
    n_gol["Final consumption<br/>By hour and by day"]
  end
  subgraph z6["Control"]
    direction TB
    n_job["Runs each layer<br/>Databricks Jobs"]
    n_rev["Finds what doesn’t match<br/>Layer by layer"]
    n_reg["Rules of the business<br/>By type of meter"]
  end
  subgraph z7["GitLab"]
    direction TB
    n_git["Releases the changes<br/>At night"]
  end
  subgraph z8["Business"]
    direction TB
    n_cob["Calculates charges<br/>With real consumption"]
    n_tab["Decides<br/>Dashboards"]
  end
  n_med --> n_s3
  n_sol --> n_s3
  n_s3 --> n_auto
  n_auto --> n_raw
  n_raw --> n_uni
  n_uni --> n_b5
  n_b5 --> n_q15
  n_q15 --> n_t15
  n_t15 --> n_hyd
  n_hyd --> n_gol
  n_gol --> n_cob
  n_gol --> n_tab
  n_job --> n_auto
  n_rev --> n_raw
  n_rev --> n_uni
  n_reg --> n_q15
  n_reg --> n_hyd
  n_git --> n_job
```

- **Consumption meters** (Every 5 minutes): They measure what each home takes from the grid.
- **Meters with solar** (In two directions): They measure what the home takes from the grid and also what its panels give back.
- **Files with readings** (CSV): The company’s own software gathers the readings and leaves them here. It is the landing zone.
- **Takes each new file** (Auto Loader · every 4 hours): It is semi-streaming: every 4 hours it takes only the new files, and keeps control of the ones that were already loaded.
- **Keeps everything** (3 billion rows): Each reading is added as it arrived, without checking if it is repeated.
- **Leaves one per moment** (Merge · upsert): The meter, the contract and the time identify each reading. If it already exists it is updated, and if it is new it is added.
- **Unique readings** (Every 5 minutes): The detail of each meter, with nothing repeated. The totals start from here.
- **Joins every 3 readings** (Window functions): It takes the readings in order of time and turns them into consumption, with the rules of the business.
- **Consumption** (Every 15 minutes): It is also loaded with upsert, so a correction doesn’t duplicate anything.
- **Adds by hour and day** (Spark SQL · PySpark): It goes from 15 minutes to the hour, and from the hour to the day.
- **Final consumption** (By hour and by day): The tables the business uses.
- **Runs each layer** (Databricks Jobs): The jobs start each layer.
- **Finds what doesn’t match** (Layer by layer): When a total doesn’t match, it is compared table by table until the cause is found. The correction is made in raw or in bronze.
- **Rules of the business** (By type of meter): They say what each reading means and how it is added up.
- **Releases the changes** (At night): The code and the jobs go to production from GitLab, at night.
- **Calculates charges** (With real consumption): The charges are calculated with the consumption by hour and by day.
- **Decides** (Dashboards): The dashboards read the gold layer.

**Why this way.** Each layer starts from one that was already checked. If a total doesn’t match, it is possible to go back step by step until the original reading.

</details>

### Global Financial Lakehouse

*A new platform, the same numbers · 2025 – 2026*

**The challenge.** A global consumer goods company was moving the data behind its financial planning to a new platform. Hundreds of processes in several markets had to keep giving the same results.

**What I did**

- I was responsible for the reconciliation from silver to gold, from clean data to data ready for finance.
- I moved processes from Hive Metastore to Unity Catalog, the catalog that controls who uses each table.
- I validated with an A/B comparison: the old and the new process run on the same data until the results are identical.
- I worked with a framework that reads the settings of each market, so one process does the job of many custom ones.
- I covered sales, cost of goods sold and operating expenses.

**The result.** A new platform with identical numbers.

Built with: Azure Databricks · PySpark · Unity Catalog · Azure Data Factory

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Start"]
    direction TB
    n_adf["Each load starts by itself<br/>Azure Data Factory"]
  end
  subgraph z1["Orchestrator"]
    direction TB
    n_orq["One process for every market<br/>Databricks"]
    n_cfg["Each market’s settings<br/>Metadata"]
  end
  subgraph z2["Layers"]
    direction TB
    n_sil["Clean data<br/>Silver · PySpark"]
    n_gol["Ready for finance<br/>Gold · PySpark"]
  end
  subgraph z3["Validation"]
    direction TB
    n_ab["Before and after, compared<br/>A/B validation"]
  end
  subgraph z4["Result"]
    direction TB
    n_ok["Identical numbers"]
  end
  n_adf --> n_orq
  n_cfg --> n_orq
  n_orq --> n_sil
  n_sil --> n_gol
  n_gol --> n_ab
  n_ab --> n_ok
```

- **Each load starts by itself** (Azure Data Factory): It starts the load and passes its settings along.
- **One process for every market** (Databricks): It reads what to run and in what order. One process does the work of many made to measure.
- **Each market’s settings** (Metadata): A new market is a new configuration, not new code.
- **Clean data** (Silver · PySpark): The same names and formats for all markets.
- **Ready for finance** (Gold · PySpark): Sales, cost of sales and operating expenses. The reconciliation from silver to gold was Tomás’s part.
- **Before and after, compared** (A/B validation): The old process and the new one run with the same data, and every difference is explained.
- **Identical numbers**: Only then is the old one turned off.

**Why this way.** One set of steps reads the settings of each market, so there is no custom code per market.

</details>

### Contact Center Data Platform

*Every campaign, with the same numbers · 2026*

**The challenge.** There was no single place for the data, and a previous attempt had been stopped because of its cost.

**What I did**

- I led the project. The code was written by the team.
- We chose services that are paid per use, instead of a warehouse that is always on.
- We copied only what changes in each database, instead of loading everything again.
- We generated the dashboards with code, so that all of them are the same.

**What was decided and why**

- **Twice a day, not in real time**: It was enough to run the operation, and it costs much less.
- **Tables that accept changes**: A call is corrected or deleted at its source, and here too.
- **Move forward only if it finished well**: If a batch fails, it is repeated. Nothing is lost.

**What went wrong and how it was solved**

- **A process said “success” without having written anything**: Now it tells apart “I couldn’t read” from “it was empty”.
- **Two dashboards were left without data**: Because of a security rule that also applied to those who had no label. We went back and changed how the filter is applied.
- **Thousands of tiny files**: Reading them one by one was slow. They were grouped into larger batches.
- **Two definitions of “contacted”**: The business has to define it before the code. It was agreed on and written in a single place.

**The result.** The six milestones were delivered and accepted. Before switching, we compared the numbers cell by cell with the report they already used.

**What I learned.** A process that says “success” may not have written anything. You have to check the data, not only the status.

Built with: AWS DMS · AWS Glue · PySpark · Apache Iceberg · Amazon Athena · Amazon QuickSight · Terraform

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Four sources"]
    direction TB
    n_pg["Calls and campaigns<br/>Aurora PostgreSQL"]
    n_doc["The agents’ activity<br/>DocumentDB"]
  end
  subgraph z1["Only the changes"]
    direction TB
    n_dms["Copies once and then what changes<br/>AWS DMS"]
    n_raw["As it arrived<br/>Amazon S3"]
  end
  subgraph z2["Twice a day"]
    direction TB
    n_glue["Joins without duplicates<br/>Glue + PySpark"]
    n_ice["Reliable tables<br/>Apache Iceberg"]
  end
  subgraph z3["To decide"]
    direction TB
    n_ath["The rules, in one place<br/>Amazon Athena"]
    n_qs["A dashboard per client<br/>QuickSight"]
  end
  n_pg --> n_dms
  n_doc --> n_dms
  n_dms --> n_raw
  n_raw --> n_glue
  n_glue --> n_ice
  n_ice --> n_ath
  n_ath --> n_qs
```

- **Calls and campaigns** (Aurora PostgreSQL): Three databases, with one space for each client.
- **The agents’ activity** (DocumentDB): Minute by minute, in another type of database.
- **Copies once and then what changes** (AWS DMS): It reads the change log, so it doesn’t slow down the calls.
- **As it arrived** (Amazon S3): The original is kept in case something has to be redone.
- **Joins without duplicates** (Glue + PySpark): It moves forward only if everything was written correctly. If it fails, that batch is repeated and nothing is lost.
- **Reliable tables** (Apache Iceberg): They accept additions, changes and deletions.
- **The rules, in one place** (Amazon Athena): What counts as an “answered call” is defined only once.
- **A dashboard per client** (QuickSight): Generated with code, about 100 calculations each. Not by hand.

**Why this way.** A warehouse that was always on had already been cancelled because of its cost. This one is only used when it runs.

</details>

### Electricity Market Data Automation

*Data that collects itself · Bravos Energía*

**The challenge.** The market publishes offers, prices and account statements every day. Downloading them by hand takes time and lends itself to mistakes.

**What I did**

- I built bots that go into the market’s system at set times and download the information.
- I looked after the database where it is stored, with its history.
- I wrote the rules that join the market with the company’s operation.
- I automated reports, documents and billing from that same database.

**What was decided and why**

- **A database of our own, and not only files**: It gives you history, and with history you can report and forecast.

**The result.** Daily, weekly and monthly reports came out of the same place, and that history fed the forecasts.

Built with: Python · SQL

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["On schedule"]
    direction TB
    n_bot["The bots go in<br/>Python"]
    n_sim["The market’s system<br/>Offers and prices"]
  end
  subgraph z1["Order"]
    direction TB
    n_sql["The history is saved<br/>SQL Server"]
    n_tsql["The rules, next to the data<br/>T-SQL"]
  end
  subgraph z2["What comes out by itself"]
    direction TB
    n_rep["Reports<br/>Daily, weekly and monthly"]
    n_doc["Documents and billing"]
    n_mod["Forecasts<br/>Python + R"]
  end
  n_bot --> n_sim
  n_sim --> n_sql
  n_sql --> n_tsql
  n_tsql --> n_rep
  n_tsql --> n_doc
  n_tsql --> n_mod
```

- **The bots go in** (Python): At set times, with no one having to remember.
- **The market’s system** (Offers and prices): Where the information of Mexico’s electricity market is published every day.
- **The history is saved** (SQL Server): The market publishes the day. The database keeps all of them.
- **The rules, next to the data** (T-SQL): They join what comes from the market with the company’s operation.
- **Reports** (Daily, weekly and monthly): For the companies that take part in the market.
- **Documents and billing**: They are filled in with what is already in the database.
- **Forecasts** (Python + R): They learn from the same history.

**Why this way.** With its own history, the same data serves for reports, billing and forecasts. If it were only downloaded, it would be lost the next day.

</details>

### One Version of the Truth

*A proposal: the report and the dashboard agree · 2026 · Architecture design*

**The challenge.** The report and the dashboard came from two different systems, and there were two dates that could be taken as the official one.

**What I did**

- The team looked for the causes before proposing the solution.
- We proposed a single final version of the data for the report and for the dashboard.
- We added quality rules that check the data, and alerts when something doesn’t add up.
- We chose to complete the platform that already existed, without redoing it.

**What was decided and why**

- **A single source for both**: Correcting the report and the dashboard separately would have left the same problem for later.
- **A single official date**: There were two. With different dates, two correct totals don’t match.
- **Complete, and not redo**: The platform already existed. What was missing was added.
- **Don’t promise real time**: For each table it is decided whether to use a saved copy or query directly.

**What could fail and how the design handles it**

- **Each customer has different fields**: If one of them renames a field, the dashboard ends up with gaps. The proposed rules check those joins and warn the team before the customer notices.
- **There was no place to test**: There was no development environment. That is why the plan only adds to the platform, without redoing it, and tries each rule first on a small part of the data.

**The result.** A proposal in 12 milestones for the report and the dashboard to read the same table. The goal: update critical data every 15 minutes, and not once a night.

**What I learned.** If two reports calculate the same thing separately, sooner or later they will disagree.

Built with: AWS Glue · Glue Data Quality · Amazon Athena · AWS Lambda · Amazon API Gateway · Amazon S3 · Amazon QuickSight · Amazon CloudWatch

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The data"]
    direction TB
    n_raw["As they arrive<br/>Amazon S3"]
    n_lim["Cleaned<br/>AWS Glue"]
  end
  subgraph z1["A single source"]
    direction TB
    n_oro["The official version<br/>AWS Glue"]
    n_cal["Checks the quality<br/>Glue Data Quality"]
  end
  subgraph z2["Two outputs"]
    direction TB
    n_rep["The report<br/>API Gateway + Athena"]
    n_tab["The dashboard<br/>QuickSight"]
  end
  subgraph z3["The customer"]
    direction TB
    n_cli["Sees the same number"]
  end
  n_raw --> n_lim
  n_lim --> n_oro
  n_oro --> n_cal
  n_cal --> n_rep
  n_cal --> n_tab
  n_rep --> n_cli
  n_tab --> n_cli
```

- **As they arrive** (Amazon S3): The original is kept, so you can always go back to it.
- **Cleaned** (AWS Glue): Formats are corrected before calculating anything.
- **The official version** (AWS Glue): The totals are calculated here once, with a single official date.
- **Checks the quality** (Glue Data Quality): The rules review the data and leave a record that can be consulted.
- **The report** (API Gateway + Athena): It queries the official version and delivers the file with a temporary link.
- **The dashboard** (QuickSight): It uses the same version and only updates what is new.
- **Sees the same number**: In the file and on the screen.

**Why this way.** Two reports that calculate separately end up disagreeing. If the total is calculated once, there is nothing to reconcile.

</details>

## Data science

Models that estimate, compare and help decide.

### Real-Time Credit Scoring

*For people with no credit history · DataKnow*

**The challenge.** People with no credit history are hard to evaluate for a loan, because there is nothing to look at in the credit bureau.

**What I did**

- We built a credit score that uses only mobile phone and telecom data.
- We made the data arrive, get ready and reach the model in real time.
- We connected the model so it scores each person as their data arrives.
- We added a queue for the requests and monitoring for the whole flow.

**What was decided and why**

- **Data in motion, not by files**: The person is waiting. The limit was 10 minutes.
- **Two separate paths**: One for a single person and another for large lists: they have different times.
- **Charging apart from scoring**: If billing is slow, the answer doesn’t wait.
- **Also keep the original data**: If the model changes, it can be calculated again.

**What went wrong and how it was solved**

- **Computing power almost instantly**: The hard part was having enough within the limit. It was solved with entry by events and machines that grow on their own.
- **Very delicate data**: They are encrypted from the phone and stay encrypted.

**The result.** A score calculated in real time for people with no credit history.

Built with: Amazon Kinesis · AWS Lambda · Amazon SageMaker · AWS Glue

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The person"]
    direction TB
    n_tel["Shares phone data<br/>With permission"]
  end
  subgraph z1["Entry"]
    direction TB
    n_api["Checks who is calling<br/>API manager"]
    n_kin["Receives as it arrives<br/>Amazon Kinesis"]
  end
  subgraph z2["Preparation"]
    direction TB
    n_glue["Turns data into signals<br/>Lambda + AWS Glue"]
    n_s3["Keeps raw and clean data<br/>Amazon S3"]
  end
  subgraph z3["Score and improve"]
    direction TB
    n_sm["The model scores<br/>Amazon SageMaker"]
    n_cola["Billing, separately<br/>Amazon SQS"]
    n_lake["History to improve<br/>Databricks"]
  end
  subgraph z4["Use"]
    direction TB
    n_ins["The institution consults<br/>One or many"]
  end
  n_tel --> n_api
  n_api --> n_kin
  n_kin --> n_glue
  n_glue --> n_s3
  n_s3 --> n_sm
  n_sm --> n_cola
  n_sm --> n_ins
  n_s3 --> n_lake
```

- **Shares phone data** (With permission): The person installs an app and authorizes it. The data leaves the phone already encrypted.
- **Checks who is calling** (API manager): Only registered institutions and apps get in.
- **Receives as it arrives** (Amazon Kinesis): It was designed for hundreds of requests per second, because the person is waiting.
- **Turns data into signals** (Lambda + AWS Glue): A list of apps says nothing. The type of apps does.
- **Keeps raw and clean data** (Amazon S3): With the raw data you can recalculate if the model changes.
- **The model scores** (Amazon SageMaker): It grows by itself when there are more requests.
- **Billing, separately** (Amazon SQS): Charging never delays the answer.
- **History to improve** (Databricks): A copy goes to another account to test the model with past data.
- **The institution consults** (One or many): One person at a time, or a file with many.

**Why this way.** The person is sitting in front of an advisor: the limit was 10 minutes. That is why everything moves as it arrives and not in batches.

</details>

### LLM Evaluation for Voice AI

*Cheaper and almost twice as fast · 2026*

**The challenge.** A voice AI company wanted to spend less on the model that reviews its assistant’s conversations, without losing quality.

**What I did**

- I designed the test and led the team.
- We made a copy of the real engine, to measure what would really happen.
- We turned off the automatic switch to another model when something fails, so each result belongs to the model being measured.
- We tried five models on 40 conversations, and then the two finalists on 700 real ones.
- We also reported what the winner did worse.

**−54%** cost · **7.8 s** instead of 13.9 · **700** real conversations

**What was decided and why**

- **A copy of the real product**: With its code and its prompts. Testing the model on its own says little about how it will do in the product.
- **Two rounds**: 40 conversations for all five and 700 for the finalists: you spend only where there is doubt.
- **Measure hits and misses separately**: A single average hid that the cheaper model detected fewer mistakes.

**What went wrong and how it was solved**

- **The times came out inflated**: The limit on simultaneous requests was applied in the wrong place. It was corrected and measured again.
- **The product changed models without warning**: After three failures it jumped to another one. In the test it was turned off, and we reported it.
- **The first savings figure was too optimistic**: It included the usage of another product. We corrected it before delivering.

**The result.** The winner cost 54% less and took 7.8 seconds instead of 13.9. Since it caught fewer mistakes, we recommended running it in parallel with the current one before switching.

**What I learned.** Small tests hide big differences.

Built with: Amazon Bedrock

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The sample"]
    direction TB
    n_conv["Real conversations<br/>700 at random"]
  end
  subgraph z1["The mirror"]
    direction TB
    n_rep["A copy of the product<br/>Same code, same prompts"]
  end
  subgraph z2["Five models"]
    direction TB
    n_gpt["The current one<br/>GPT-4o mini"]
    n_nova["The candidates<br/>Nova Micro · Lite · Pro"]
    n_son["The quality ceiling<br/>Claude Sonnet"]
  end
  subgraph z3["The measurement"]
    direction TB
    n_juez["Blind reference labels<br/>Without knowing which model"]
    n_f1["Hits and misses, separately<br/>F1 per class"]
  end
  subgraph z4["The decision"]
    direction TB
    n_ok["Cost, speed and quality<br/>Nova Lite"]
  end
  n_conv --> n_rep
  n_rep --> n_gpt
  n_rep --> n_nova
  n_rep --> n_son
  n_gpt --> n_juez
  n_nova --> n_juez
  n_son --> n_f1
  n_juez --> n_f1
  n_f1 --> n_ok
```

- **Real conversations** (700 at random): Taken at random and always the same ones, so the test can be repeated.
- **A copy of the product** (Same code, same prompts): Before comparing models, we checked that the copy scored like the original.
- **The current one** (GPT-4o mini): It is the reference: cost, speed and quality are measured against it.
- **The candidates** (Nova Micro · Lite · Pro): The three sizes, to know what each extra cent buys.
- **The quality ceiling** (Claude Sonnet): To know how much quality you stop buying with a cheaper one.
- **Blind reference labels** (Without knowing which model): Another AI labeled the correct answer without knowing who had answered. It is a limit of the test, and we said so.
- **Hits and misses, separately** (F1 per class): A single average hid that the cheap model caught fewer mistakes.
- **Cost, speed and quality** (Nova Lite): 54% cheaper at list price and almost twice as fast, but it catches fewer mistakes. We recommended testing it in the shadows before switching.

**Why this way.** First 40 conversations for all five models and then 700 for the finalists: money is spent only where there is doubt.

</details>

### Electricity Market Forecasting

*To see a financial risk coming · Bravos Energía*

**The challenge.** In Mexico’s electricity market, each company must keep a financial safety indicator within its limit. If it goes over, it has to act fast.

**What I did**

- I built time series forecasts with regressors, which also use outside data that helps explain the result.
- I built statistical and econometric models for companies in the market.
- I automated the tasks around the market’s information system.
- I looked after the SQL databases that feed the models.

**What was decided and why**

- **Not only the past**: Prices and contracts explain a good part of the movement, so the models look at them too.
- **Several futures instead of one number**: What matters is the risk of going over the limit.

**The result.** The forecasts gave early warning of the financial risk.

Built with: Python · SQL · Time Series Forecasting · Econometrics

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["What is already known"]
    direction TB
    n_mk["The market<br/>Prices and assignments"]
    n_cl["Each company<br/>Contracts and statements"]
  end
  subgraph z1["Database"]
    direction TB
    n_sql["Everything in one place<br/>SQL Server"]
  end
  subgraph z2["Models"]
    direction TB
    n_ts["The past and its causes<br/>Python + R"]
    n_esc["Several futures<br/>Scenarios"]
  end
  subgraph z3["Alert"]
    direction TB
    n_al["A warning with time to act"]
  end
  n_mk --> n_sql
  n_cl --> n_sql
  n_sql --> n_ts
  n_ts --> n_esc
  n_esc --> n_al
```

- **The market** (Prices and assignments): Published every day by the market’s information system.
- **Each company** (Contracts and statements): What is already owed isn’t predicted: it is known.
- **Everything in one place** (SQL Server): With its history, which is what a forecast learns from.
- **The past and its causes** (Python + R): Time series that also look at prices and contracts, not only at their own history.
- **Several futures** (Scenarios): What matters isn’t one exact number but the risk of going over the limit.
- **A warning with time to act**: The company finds out before getting close to its limit of financial obligations.

**Why this way.** It ends in an alert and not in a chart, because the goal was for someone to act in time.

</details>

### Credit Risk Models for Solar Energy

*Four questions, four models, one person who approves · 2025 – 2026*

**The challenge.** There was a prototype, but training it again was a task of notebooks and scripts that only an expert could do.

**What I did**

- I led the first phase and looked after the plan and the client in the second. The team built it.
- We separated the problem into four questions: pre-approve, approve, probability of default and amount.
- We trained the four at the same time, instead of one after another.
- We made it mandatory for a person to review and approve before publishing a model.

**20 min** to train, instead of 60 · **4** models at once

**What was decided and why**

- **Four models and not one**: Each question of the business has its own answer.
- **Uploading a file is the button**: The team doesn’t have to learn a machine learning console.
- **A person approves**: A process that ends well can still give a bad model.

**What went wrong and how it was solved**

- **The model approved too much**: It had learned almost only from good cases. We added about 280 rejected applications and trained it again.
- **Training failed at 7 minutes**: Time ran out installing libraries. We used an image that already has them.
- **The file arrived and nothing happened**: The storage didn’t have permission to notify the function.

**The result.** Training went from about 60 to 20 minutes, and the four models were deployed. Now the company can retrain them by uploading a file.

**What I learned.** The most serious problem wasn’t the algorithm: it was the data that was missing.

Built with: Amazon SageMaker · AutoGluon · AWS Lambda · Amazon S3

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["One file"]
    direction TB
    n_xls["The team uploads an Excel<br/>Amazon S3"]
    n_lam["Starts on its own<br/>AWS Lambda"]
  end
  subgraph z1["Cleaning"]
    direction TB
    n_pre["Prepares the data<br/>SageMaker Processing"]
  end
  subgraph z2["Four questions at once"]
    direction TB
    n_m1["Pre-approve?<br/>AutoGluon"]
    n_m2["Approve?<br/>AutoGluon"]
    n_m3["Will they pay?<br/>AutoGluon"]
    n_m4["How much?<br/>AutoGluon"]
  end
  subgraph z3["A person decides"]
    direction TB
    n_reg["Reviews and approves<br/>Model Registry"]
  end
  subgraph z4["Service"]
    direction TB
    n_ep["The app asks<br/>Endpoint"]
  end
  n_xls --> n_lam
  n_lam --> n_pre
  n_pre --> n_m1
  n_pre --> n_m2
  n_pre --> n_m3
  n_pre --> n_m4
  n_m1 --> n_reg
  n_m2 --> n_reg
  n_m3 --> n_reg
  n_m4 --> n_reg
  n_reg --> n_ep
```

- **The team uploads an Excel** (Amazon S3): They don’t have to touch the machine learning console.
- **Starts on its own** (AWS Lambda): The arrival of the file launches everything.
- **Prepares the data** (SageMaker Processing): The four models learn from the same clean data.
- **Pre-approve?** (AutoGluon): A first filter with little data.
- **Approve?** (AutoGluon): With the complete application.
- **Will they pay?** (AutoGluon): The probability of default.
- **How much?** (AutoGluon): The amount that could be lent.
- **Reviews and approves** (Model Registry): No model is published on its own. Not approving it is also the way to go back.
- **The app asks** (Endpoint): It answers each request with the approved version.

**Why this way.** In credit, a model shouldn’t be approved by itself. And training the four at the same time brought it down from about 60 to 20 minutes.

</details>

### Audio Transcription on GPU

*Two audios at once, on the same card · 2025*

**The challenge.** They wanted to go faster without buying more machines and without running out of memory.

**What I did**

- I led the project.
- We measured each stage: transcribing, aligning words and telling who is speaking.
- We reduced how much each copy of the model takes at a time, so that two would fit.
- We set the limit at two: with three, the memory ran out.

**−34%** time, with 50 audios

**What was decided and why**

- **Two copies and not three**: With three, the memory ran out.
- **To grow, more machines**: And not more copies in the same one.
- **Long audios, on their own**: The memory they use depends on their duration.

**What went wrong and how it was solved**

- **The problem wasn’t the calculation**: Measuring each stage showed that a good part of the time went into reading and loading, with the card waiting. With two copies of the model, that wait gets used.

**The result.** With 10 audios it took 21% less time, and with 50, 34% less, with no memory failures. We also compared the cost, so the company could decide with both facts: that service wasn’t cheaper than the server it already had.

**What I learned.** Each audio took longer, and still the batch finished sooner. You have to measure what matters to the business.

Built with: Amazon SageMaker · Docker · TorchServe · Amazon S3 · Amazon CloudWatch

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The calls"]
    direction TB
    n_s3["The day’s audio files<br/>Amazon S3"]
  end
  subgraph z1["The distribution"]
    direction TB
    n_bt["Hands them out one by one<br/>SageMaker Batch"]
  end
  subgraph z2["A single graphics card"]
    direction TB
    n_w1["First copy<br/>TorchServe"]
    n_w2["Second copy<br/>TorchServe"]
    n_gpu["They share the GPU<br/>NVIDIA T4"]
  end
  subgraph z3["What comes out"]
    direction TB
    n_txt["The text, and who said it<br/>Transcription and speakers"]
    n_cw["Time and memory, measured<br/>CloudWatch"]
  end
  n_s3 --> n_bt
  n_bt --> n_w1
  n_bt --> n_w2
  n_w1 --> n_gpu
  n_w2 --> n_gpu
  n_gpu --> n_txt
  n_txt --> n_cw
```

- **The day’s audio files** (Amazon S3): With a list that says which ones to process.
- **Hands them out one by one** (SageMaker Batch): It turns on for the batch and turns off at the end.
- **First copy** (TorchServe): It has its own copy of the models.
- **Second copy** (TorchServe): It fits because the batch size went down. With a third one, the memory ran out.
- **They share the GPU** (NVIDIA T4): Before, half of the memory was unused.
- **The text, and who said it** (Transcription and speakers): Three steps: write, place each word in time and separate the voices.
- **Time and memory, measured** (CloudWatch): Batch by batch, before and after.

**Why this way.** Each audio takes longer, but two go at the same time and the batch finishes sooner. That is why the batch is measured, not each audio.

</details>

### Collections Score

*Who to call first · DataKnow*

**The challenge.** Someone who is a few days late doesn’t behave like someone who is months late. And the result depends on which institution is asking.

**What I did**

- I integrated the score into the same orchestrator the other models used.
- I built the process by files: it receives, crosses the data, scores and delivers.
- The data science team trained the four models, one for each stage of the delay.
- We rewrote one model so it would run on the platform, and compared it with the original.

**What was decided and why**

- **Four models and not one**: One for each stage of the delay.
- **By files, not calculated in advance**: The result depends on which institution asks.
- **Return the client’s columns**: That way they don’t have to join two files.

**What went wrong and how it was solved**

- **The model didn’t speak the same language as the platform**: It had to be rewritten. We compared the two versions before switching.

**The result.** It was tested in production in 2023. In a sample of 50 cases, the new version matched the original in all of them.

Built with: Databricks · LightGBM · MLflow · Delta Lake · AWS Lambda · Amazon S3

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The file"]
    direction TB
    n_csv["The list of accounts<br/>Secure mailbox"]
    n_s3["A folder for each one<br/>S3 + Lambda"]
  end
  subgraph z1["Context"]
    direction TB
    n_sil["Crosses their accounts<br/>Delta Lake"]
    n_fs["Adds the variables<br/>Feature Store"]
  end
  subgraph z2["Four models"]
    direction TB
    n_reg["Who can be scored?<br/>Rules"]
    n_mod["One for each stage<br/>LightGBM"]
  end
  subgraph z3["Delivery"]
    direction TB
    n_out["Who to call first"]
  end
  n_csv --> n_s3
  n_s3 --> n_sil
  n_sil --> n_fs
  n_fs --> n_reg
  n_reg --> n_mod
  n_mod --> n_out
```

- **The list of accounts** (Secure mailbox): The financial institution leaves its file, and that starts the process.
- **A folder for each one** (S3 + Lambda): The folder says whose file it is.
- **Crosses their accounts** (Delta Lake): How much of the debt is with that institution and how much with others.
- **Adds the variables** (Feature Store): With only the person’s document.
- **Who can be scored?** (Rules): It first separates the ones it shouldn’t score, and says why.
- **One for each stage** (LightGBM): Someone who is a few days late behaves differently from someone who is months late.
- **Who to call first**: Score and group, with the same columns the client sent.

**Why this way.** It wasn’t calculated in advance because the result depends on who is asking. That is why it works with files.

</details>

### Activity Sensor for Diabetes

*A prototype, from circuit to code · Ibero*

**The challenge.** To study people with diabetes, the researchers needed to measure their activity and some signals of the body.

**What I did**

- I designed the circuit and the physical prototype.
- I programmed the microcontroller that reads the sensors.
- I wrote the algorithms: steps, heart rate, temperature and quality of sleep.

**The result.** A working research prototype that measures steps, heart rate, temperature and sleep in a single device.

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["On the body"]
    direction TB
    n_imu["Movement<br/>IMU"]
    n_fc["Heartbeat<br/>Heart rate"]
    n_tmp["Temperature"]
  end
  subgraph z1["The circuit"]
    direction TB
    n_mc["Reads the three signals<br/>Microcontroller"]
  end
  subgraph z2["The algorithms"]
    direction TB
    n_pas["Counts steps"]
    n_sue["Quality of sleep"]
  end
  subgraph z3["Use"]
    direction TB
    n_inv["A study on diabetes"]
  end
  n_imu --> n_mc
  n_fc --> n_mc
  n_tmp --> n_mc
  n_mc --> n_pas
  n_mc --> n_sue
  n_pas --> n_inv
  n_sue --> n_inv
```

- **Movement** (IMU): It feels acceleration and turning.
- **Heartbeat** (Heart rate): Beats per minute.
- **Temperature**: Of the skin, throughout the day.
- **Reads the three signals** (Microcontroller): It decides when to read each sensor. Tomás designed the circuit and its physical shape.
- **Counts steps**: It looks for the pattern of a step within the movement.
- **Quality of sleep**: It joins stillness, heartbeat and temperature.
- **A study on diabetes**: To know how active the people in the study are.

**Why this way.** A single device joins several measurements, so the signals are from the same moment and can be compared.

</details>

## Infrastructure

Where everything runs, ready to grow.

### Analytics Migration to Databricks

*From 4 weeks to 1 day · DataKnow*

**The challenge.** The advanced analytics team ran its analysis in Python, on the company’s own Windows servers. It took four weeks.

**What I did**

- I moved the whole process to Databricks, a cloud data platform.
- I rewrote its steps from Python to PySpark, so many machines work at the same time.
- I covered the full path: loading, statistics, correlations, new categories and classification models.
- I left the process more reliable and robust than it was on the servers.

**What was decided and why**

- **Rewrite and not just move**: The same code in the cloud would still use a single machine.
- **Migrate in stages**: In the order of the analysis: load, one variable at a time, all together and groups.

**The result.** From four weeks to one day.

Built with: Databricks · PySpark

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Before"]
    direction TB
    n_win["One task after another<br/>Company’s own servers"]
  end
  subgraph z1["Load"]
    direction TB
    n_s3["The files, in the cloud<br/>Amazon S3"]
  end
  subgraph z2["In parallel"]
    direction TB
    n_etl["Many machines at once<br/>Databricks + PySpark"]
  end
  subgraph z3["The analysis"]
    direction TB
    n_bi["One variable at a time<br/>Bivariate"]
    n_mu["All against all<br/>Multivariate"]
    n_re["Useful groups<br/>Recategorization"]
  end
  subgraph z4["Result"]
    direction TB
    n_mod["Ready for the models<br/>Classification"]
  end
  n_win --> n_s3
  n_s3 --> n_etl
  n_etl --> n_bi
  n_bi --> n_mu
  n_mu --> n_re
  n_re --> n_mod
```

- **One task after another** (Company’s own servers): Each cycle took about four weeks. If something failed, it had to start over.
- **The files, in the cloud** (Amazon S3): First we chose which history was needed, so as not to move everything.
- **Many machines at once** (Databricks + PySpark): Tomás rewrote the process so the work is shared among several machines. This is what made it fast.
- **One variable at a time** (Bivariate): How much does each piece of data help to predict? It was the longest stage.
- **All against all** (Multivariate): It removes the ones that repeat information.
- **Useful groups** (Recategorization): It joins values that behave the same.
- **Ready for the models** (Classification): With the chosen variables. The full cycle takes one day.

**Why this way.** Moving to the cloud doesn’t speed anything up by itself. What did was rewriting the process so it works in parallel.

</details>

### MLOps Orchestrator on Databricks

*Goal: 2 months instead of 6 to 9 · DataKnow*

**The challenge.** Putting a new credit model into production took 6 to 9 months, because each one had to be built and certified from scratch.

**What I did**

- I took part in the design and development of the orchestrator, an app inside Databricks that coordinates all the steps.
- We made it export the models from one environment to another, always by the same path.
- We made the predictions run on their own when the layers of the lakehouse are updated.
- The idea: certify the app once and reuse it for each new model.

**What was decided and why**

- **Move the model, not train it again**: What was tested is what gets used.
- **Settings instead of code**: Adding a model means declaring its tables and variables.
- **Process only what changed**: There are tens of millions of people: recalculating everyone every time doesn’t make sense.

**What went wrong and how it was solved**

- **Empty values hid changes**: The comparison didn’t treat two empty values as equal. Another way of comparing was used.
- **Libraries that didn’t match**: Between training and use. The model registry warned about it.

**The result.** The goal: a new model in production in 2 months instead of 6 to 9.

Built with: Databricks · MLOps · MLflow · Delta Lake

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Something changes"]
    direction TB
    n_s3["New data arrives<br/>S3 + Lambda"]
  end
  subgraph z1["Orchestrator"]
    direction TB
    n_orq["One app for all the models<br/>Databricks"]
    n_cfg["Each model’s settings<br/>Configuration"]
  end
  subgraph z2["Only what changed"]
    direction TB
    n_fs["Variables ready to use<br/>Feature Store"]
    n_inf["Scores<br/>MLflow + PySpark"]
  end
  subgraph z3["Delivery"]
    direction TB
    n_del["The latest score<br/>Delta Lake"]
    n_api["Online or in a file<br/>API Gateway + DynamoDB"]
  end
  n_s3 --> n_orq
  n_cfg --> n_orq
  n_orq --> n_fs
  n_fs --> n_inf
  n_inf --> n_del
  n_del --> n_api
```

- **New data arrives** (S3 + Lambda): The arrival of the file starts everything.
- **One app for all the models** (Databricks): It is certified only once. A new model is a new configuration.
- **Each model’s settings** (Configuration): Which tables, which keys, which variables and what to run.
- **Variables ready to use** (Feature Store): It compares and updates only the people whose data changed.
- **Scores** (MLflow + PySpark): The model travels with its recipe: to score, the list of people is enough.
- **The latest score** (Delta Lake): One table with the latest one for each person.
- **Online or in a file** (API Gateway + DynamoDB): The same result feeds both.

**Why this way.** What took months wasn’t the model but certifying each application. With a single app, it is certified once.

</details>

### CI/CD for Databricks

*The same steps every time · DataKnow*

**The challenge.** When the infrastructure of a data platform is installed by hand, a forgotten step can break it.

**What I did**

- I designed the pipelines together with the DevSecOps team, which looks after development, security and operations.
- We put the platform’s settings in code.
- We used Jenkins and the Databricks command line, so each change installs itself with the same steps.

**What was decided and why**

- **One branch per environment**: The history says what is in each place.
- **The tool that was already approved**: Jenkins had already been audited. A newer one would have needed to start over.
- **Review by another person**: Before testing and before production.

**What went wrong and how it was solved**

- **Databricks wasn’t connected to the repository**: The first step was done by hand, always in the same way. From there on, everything was automated.
- **It couldn’t see the models**: The deployment user was missing read permission. It is now granted when a model is registered.

**The result.** Every change follows the same path, with no manual steps.

Built with: CI/CD · Jenkins · Databricks

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Development"]
    direction TB
    n_dev["A change is written<br/>Databricks"]
    n_git["It is saved in its branch<br/>Bitbucket"]
  end
  subgraph z1["Review"]
    direction TB
    n_pr["Another person approves<br/>Pull request"]
  end
  subgraph z2["Installation"]
    direction TB
    n_jen["Always the same steps<br/>Jenkins"]
    n_mlf["Brings the tested model<br/>MLflow"]
  end
  subgraph z3["Environments"]
    direction TB
    n_uat["Testing<br/>UAT"]
    n_prod["Production<br/>PROD"]
  end
  n_dev --> n_git
  n_git --> n_pr
  n_pr --> n_jen
  n_jen --> n_mlf
  n_jen --> n_uat
  n_mlf --> n_uat
  n_uat --> n_prod
```

- **A change is written** (Databricks): Each environment lives in its own AWS account.
- **It is saved in its branch** (Bitbucket): Each branch is an environment: the history says what is in each place.
- **Another person approves** (Pull request): Nobody installs anything by hand in testing or production.
- **Always the same steps** (Jenkins): It was the official and already audited tool. It copies the code.
- **Brings the tested model** (MLflow): It isn’t trained again: what was tested is what is used.
- **Testing** (UAT): Here it is compared with a saved example.
- **Production** (PROD): It only gets here with a second approval.

**Why this way.** Jenkins moves the code and MLflow moves the model. With the same steps every time, a deployment stops depending on someone’s memory.

</details>

### Low-Cost Cloud Base for a Store Site

*A single server that rebuilds itself · 2026*

**The challenge.** The first version used managed Kubernetes. For a single server, managing it cost more than the server.

**What I did**

- I prepared the production account and network, and the shared database.
- I set up access to the database without opening it to the internet.
- I made changes get deployed with no stored keys, and stop if they are about to delete something delicate.
- The team moved the site to a lighter Kubernetes, on a single server.

**4 min** to come back on its own

**What was decided and why**

- **A light Kubernetes on a single server**: In exchange, there are a few minutes of downtime if it fails. For a new site, it was accepted.
- **A disposable server**: Everything important lives outside. If it breaks, it isn’t repaired: another one is created.

**What went wrong and how it was solved**

- **Signing in didn’t work without HTTPS**: The session only travels encrypted. It had to wait for the domain and its certificate.
- **Very heavy photos**: The team changed their format, and they went from about 156 to 14 MB in total.

**The result.** The site was published with its catalog and its content. We terminated the server on purpose and it came back on its own in about 4 minutes.

**What I learned.** Do the math before the first deployment, not after the first bill.

Built with: k3s · Amazon EC2 · Amazon RDS · Terraform · GitHub Actions · AWS Secrets Manager

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["What comes in"]
    direction TB
    n_web["The visitors<br/>HTTPS"]
    n_gh["Each change<br/>GitHub Actions"]
  end
  subgraph z1["One small server"]
    direction TB
    n_k3s["Light Kubernetes<br/>k3s + EC2"]
    n_app["The application<br/>Next.js + FastAPI"]
  end
  subgraph z2["Data"]
    direction TB
    n_pg["Shared database<br/>Amazon RDS"]
    n_s3["Images<br/>Amazon S3"]
  end
  n_web --> n_k3s
  n_gh --> n_k3s
  n_k3s --> n_app
  n_app --> n_pg
  n_app --> n_s3
```

- **The visitors** (HTTPS): Catalog, content and sign-up form.
- **Each change** (GitHub Actions): With no stored keys. If the plan deletes something delicate, it stops and a person reviews it.
- **Light Kubernetes** (k3s + EC2): The managed version cost about 73 dollars a month before running anything. For a single server, it didn’t make sense.
- **The application** (Next.js + FastAPI): The browser only talks to the site. The API isn’t exposed.
- **Shared database** (Amazon RDS): One database and one separate space for each application, on a private network.
- **Images** (Amazon S3): Private: they are served by the application.

**Why this way.** With a single server, the expensive part was managing it. Doing the math first changed the design.

</details>

## Analytics and BI

Today’s numbers, in one place, to decide with.

### FinOps Dashboards on AWS

*Goal: see the spending in less than a day · 2026*

**The challenge.** A logistics software company found out what it spent on the cloud 20 to 30 days later, when it was too late to act.

**What I did**

- I led the project: the proposal, the plan and the method.
- We started from AWS’s own open dashboards instead of building them from zero.
- We designed how to bring together the spending of 3 accounts in one place.
- That place was planned as an account of the client, so the solution stays theirs even if they change providers.
- We rehearsed it in our own environment first, permissions and costs included.

**What was decided and why**

- **The official AWS dashboards**: They are maintained by AWS. The effort goes into understanding the spending, not into drawing charts.
- **Rehearse in our own account**: The permission errors came up at home and not in the client’s account.
- **Don’t promise real time**: AWS takes about a day to settle the spending. Promising more would have been false.

**What went wrong and how it was solved**

- **There was no history**: The detail starts on the day it is activated. For the past, there is another source with less detail.
- **The dashboard cost more than what it watched**: In the test account, when the free period ended. We turned it off, and that is where the daily email came from.
- **The deployment got stuck**: A permission was missing for one path. It was added, without giving administrator access.

**The result.** The solution was tested from end to end, with the three official AWS dashboards working. The goal: see the spending in less than 24 hours.

**What I learned.** Rehearse at home before asking the client for access.

Built with: FinOps · AWS Glue · Amazon Athena · Amazon QuickSight

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The accounts"]
    direction TB
    n_cta["Several AWS accounts"]
  end
  subgraph z1["The detail"]
    direction TB
    n_cur["Each charge, every day<br/>AWS Data Exports"]
    n_s3["In one place<br/>Amazon S3"]
  end
  subgraph z2["Order"]
    direction TB
    n_glue["Recognizes the tables<br/>AWS Glue"]
    n_ath["The questions, in SQL<br/>Amazon Athena"]
  end
  subgraph z3["To decide"]
    direction TB
    n_cudos["The technical team<br/>QuickSight"]
    n_dir["Management<br/>Five questions"]
  end
  n_cta --> n_cur
  n_cur --> n_s3
  n_s3 --> n_glue
  n_glue --> n_ath
  n_ath --> n_cudos
  n_ath --> n_dir
```

- **Several AWS accounts**: Each one spends on its own and nobody sees the total until the end of the month.
- **Each charge, every day** (AWS Data Exports): The official billing detail: which resource, how much and with which discount.
- **In one place** (Amazon S3): Only the export service and those accounts can write there.
- **Recognizes the tables** (AWS Glue): Once a day it recognizes what is new.
- **The questions, in SQL** (Amazon Athena): Views from the official AWS framework, instead of inventing them.
- **The technical team** (QuickSight): Which resource went up and why.
- **Management** (Five questions): Spending for the month, savings, before and after taxes, real use and main services.

**Why this way.** We rehearsed in our own account first. That is where the permission errors showed up, and not in the client’s.

</details>

### E-commerce Data Lake

*From handmade reports to one source of truth · 2025 – 2026*

**The challenge.** A B2B e-commerce company had its data in three systems. Reports were put together by hand, and each one told a different story.

**What I did**

- I led the project.
- We connected the app, its database and the CRM, the system where customers are managed.
- We organized the data in three layers: raw, clean and ready to analyze.
- We kept the dashboards the team already used.

**What was decided and why**

- **One tool per source**: A small function for the app, a copy of changes for the database and a connector for the CRM.
- **Pay per query**: There is no cluster to keep on.
- **Separate who creates from who deploys**: The high permissions are used only once. After that, each change goes in with limited ones.

**What went wrong and how it was solved**

- **Columns with coded names**: And they changed. We made a tool that reads the structure and gives them back their readable name.
- **It failed even with the right permissions**: Permission was missing in the second layer, the one for the data. Having one isn’t enough.
- **Schedules out of step**: Because of the scheduler’s time zone. It is now written explicitly.

**The result.** One version of the truth, which loads by itself.

Built with: Amazon S3 · AWS Glue · Athena · Metabase

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Three systems"]
    direction TB
    n_app["The sales app<br/>No-code app"]
    n_db["Its database<br/>MySQL"]
    n_crm["Customer service<br/>CRM"]
  end
  subgraph z1["Each one its own way"]
    direction TB
    n_lam["Asks page by page<br/>AWS Lambda"]
    n_dms["Copies what changed<br/>AWS DMS"]
    n_flow["Built-in connector<br/>Amazon AppFlow"]
  end
  subgraph z2["Clean and join"]
    direction TB
    n_bro["As it arrived<br/>Amazon S3"]
    n_sil["No duplicates<br/>AWS Glue + Iceberg"]
  end
  subgraph z3["One truth"]
    direction TB
    n_gol["One sales model<br/>Iceberg"]
  end
  subgraph z4["Use"]
    direction TB
    n_ath["Queries<br/>Amazon Athena"]
    n_meta["The dashboards they knew<br/>Metabase"]
  end
  n_app --> n_lam
  n_db --> n_dms
  n_crm --> n_flow
  n_lam --> n_bro
  n_dms --> n_bro
  n_flow --> n_bro
  n_bro --> n_sil
  n_sil --> n_gol
  n_gol --> n_ath
  n_ath --> n_meta
```

- **The sales app** (No-code app): Its columns had coded names that changed. A small dictionary turns them back into readable ones.
- **Its database** (MySQL): Where orders and products live.
- **Customer service** (CRM): Contacts, companies and deals.
- **Asks page by page** (AWS Lambda): Twice a day. It controls how many requests go at once, retries and sends an email.
- **Copies what changed** (AWS DMS): First everything, and then only the changes.
- **Built-in connector** (Amazon AppFlow): Once a day, what changed in the last 24 hours.
- **As it arrived** (Amazon S3): The original is kept, so it can be processed again.
- **No duplicates** (AWS Glue + Iceberg): Iceberg lets you update a row and add columns without starting over.
- **One sales model** (Iceberg): The three sources tell the same story.
- **Queries** (Amazon Athena): You pay per query. There is no server to look after.
- **The dashboards they knew** (Metabase): The team didn’t have to learn another tool.

**Why this way.** One tool per source instead of one for everything: each system delivers its data in a different way.

</details>

### Pharmacy Data Platform

*The catalog an AI agent consults · 2026*

**The challenge.** The products were short labels like the ones on a receipt. They didn’t say clearly the substance, the brand or whether they need a prescription, and an AI agent can’t guess that.

**What I did**

- I keep every original file untouched, with a record of where it came from.
- I built three layers with dbt: raw, clean and ready to use. Every row says which file and which run it came from.
- I matched the products with the official drug registry to get the substance, the brand and whether they need a prescription. If the records are tied, it says prescription.
- I wrote a test that fails if a single row is missing between the original file and the first layer.
- I publish the catalog by versions: the agent only moves to a new one when it is complete.
- I added the branch directory, with the location of each one on the map.

**21,000+** products ready to search · **~15,000** official drug registrations matched

**What was decided and why**

- **Export a backup instead of connecting**: No network was opened and no password was used. And it leaves a copy.
- **Pay per query, not for a cluster**: We estimated the data for the next few years, and it was medium-sized: it didn’t justify something always on.
- **Only the catalog at the start**: Sales, customers and prescriptions bring legal obligations. What nobody needs yet doesn’t get copied.

**What went wrong and how it was solved**

- **The export failed and everything looked fine**: We added a check: if it doesn’t finish completely, the deployment fails.
- **The registry contradicted itself**: The same substance appeared with and without a prescription. The majority wins, and if there is a tie, it asks for a prescription.
- **The same brand, written in several ways**: The most registered form is used.

**The result.** More than 21,000 products are ready to search, and they are the catalog of the WhatsApp agent.

Built with: Amazon S3 · AWS Glue · Amazon Athena · dbt · Apache Iceberg · Terraform

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Sources"]
    direction TB
    n_erp["Copy of the operating system<br/>RDS Snapshot Export"]
    n_reg["Official drug registry<br/>Public file"]
    n_suc["Branches<br/>Amazon Location"]
  end
  subgraph z1["As it arrived"]
    direction TB
    n_land["Each batch, untouched<br/>Amazon S3"]
  end
  subgraph z2["Cleaning"]
    direction TB
    n_bro["Bronze: with its history<br/>Iceberg + Athena"]
    n_sil["Silver: a clean product<br/>dbt"]
  end
  subgraph z3["Delivery"]
    direction TB
    n_gol["Gold: only what is served<br/>Iceberg"]
    n_pub["Publishes without surprises<br/>Python"]
  end
  subgraph z4["Use"]
    direction TB
    n_ag["The AI agent<br/>WhatsApp"]
    n_ana["The analysts<br/>Amazon Athena"]
  end
  n_erp --> n_land
  n_reg --> n_land
  n_suc --> n_land
  n_land --> n_bro
  n_bro --> n_sil
  n_sil --> n_gol
  n_gol --> n_pub
  n_pub --> n_ag
  n_gol --> n_ana
```

- **Copy of the operating system** (RDS Snapshot Export): It is exported from a backup: without touching the live database and without using its password.
- **Official drug registry** (Public file): It says what each medicine contains and whether it needs a prescription.
- **Branches** (Amazon Location): Each address is turned into coordinates to find the nearest one.
- **Each batch, untouched** (Amazon S3): With its origin, date and fingerprint. Everything can be processed again.
- **Bronze: with its history** (Iceberg + Athena): All the batches, and where each row came from.
- **Silver: a clean product** (dbt): Substance, brand and prescription. When two sources disagree, the safer option wins.
- **Gold: only what is served** (Iceberg): Active products, with no prices or stock: what isn’t needed doesn’t travel.
- **Publishes without surprises** (Python): It uploads the new batch and only at the end changes the pointer. If something fails, the previous one stays.
- **The AI agent** (WhatsApp): It checks the fingerprint and updates itself in less than an hour.
- **The analysts** (Amazon Athena): With a limit on how much each query can read.

**Why this way.** We started with the data someone needed right away. The catalog was useful from day one, and the agent’s answers with no support went down from about 20% to 11%.

</details>

### Sales Data Warehouse

*From Excel by hand to a report that is already done · DataKnow*

**The challenge.** With the rules in each person’s Excel, two people could give two different numbers. And making each report took a good part of the day.

**What I did**

- I mapped and migrated the data.
- I wrote the rules in SQL, inside the warehouse.
- I joined hundreds of tables into a few, to group customers and salespeople.
- I connected the warehouse to Power BI.

**What was decided and why**

- **The rules inside the warehouse**: And not in the report. That way, any tool sees the same number.
- **Review before loading**: A bad file doesn’t get in.
- **A few wide tables**: Hundreds of tables are hard to use for someone who only wants to answer a question.

**The result.** The reports stopped being made by hand and everyone looks at the same number.

Built with: Amazon Redshift · AWS Step Functions · AWS Lambda · Amazon SQS · Amazon S3 · SQL · Power BI

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Source"]
    direction TB
    n_crm["Sales data<br/>Salesforce"]
  end
  subgraph z1["Entry"]
    direction TB
    n_s3["Files arrive<br/>Amazon S3"]
    n_val["Reviewed before loading<br/>AWS Lambda"]
  end
  subgraph z2["Process"]
    direction TB
    n_cola["They wait their turn<br/>Amazon SQS"]
    n_step["One step after another<br/>Step Functions"]
  end
  subgraph z3["Warehouse"]
    direction TB
    n_rs["Hundreds of tables, in a few<br/>Amazon Redshift"]
  end
  subgraph z4["Use"]
    direction TB
    n_bi["The report is already done<br/>Power BI"]
  end
  n_crm --> n_s3
  n_s3 --> n_val
  n_val --> n_cola
  n_cola --> n_step
  n_step --> n_rs
  n_rs --> n_bi
```

- **Sales data** (Salesforce): Each analyst downloaded files and transformed them by hand in Excel.
- **Files arrive** (Amazon S3): In one place and with their history.
- **Reviewed before loading** (AWS Lambda): A bad file doesn’t get in, and it lets someone know.
- **They wait their turn** (Amazon SQS): The queue keeps track of what is still pending.
- **One step after another** (Step Functions): If one fails, the next one doesn’t start.
- **Hundreds of tables, in a few** (Amazon Redshift): The rules live here, in stored procedures, and not in each person’s Excel.
- **The report is already done** (Power BI): It receives the data ready to use.

**Why this way.** With the rules in a single place, two people asking the same question get the same number.

</details>

### Ask Your Dashboard

*Each customer asks in their own words and sees only their data · 2025 – 2026*

**The challenge.** Without this, each new question ended up as a new dashboard. And with many customers in the same application, none of them should see another’s data.

**What I did**

- I led the project.
- We planned a dictionary with the names, synonyms and context of the business.
- We put the separation between customers in the data, row by row.
- We set the order: first a test application and then the company’s own.

**What was decided and why**

- **The separation, in the data**: Each row says whose it is. That way the limit is the same for the dashboard and for the questions.
- **Teach the vocabulary before asking**: The tool receives names, synonyms and context, because customers don’t talk like a database.
- **First in a test application**: It was planned to try it there before taking it to the company’s application.

**What went wrong and how it was solved**

- **You couldn’t upload an outside file and ask about it**: It was a limit of the tool. That is why the questions work on data already prepared, with the vocabulary of the business.
- **A customer sees another’s data**: Security by row was part of the design from the data itself, and not something added on the screen.

**The result.** The project was formally closed, with the separation between customers in the data itself, row by row.

**What I learned.** For a tool to understand the question, first you have to teach it how the business talks.

Built with: Amazon QuickSight · Amazon Q · AWS IAM

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The data"]
    direction TB
    n_dat["Data already prepared<br/>QuickSight"]
    n_fil["Each customer, their rows<br/>Row-level security"]
  end
  subgraph z1["The language"]
    direction TB
    n_voc["How the business talks<br/>Amazon Q"]
  end
  subgraph z2["The access"]
    direction TB
    n_acc["Opens the right view<br/>AWS IAM + scripts"]
  end
  subgraph z3["The application"]
    direction TB
    n_app["Dashboard and questions<br/>Embedded QuickSight"]
    n_per["The customer asks"]
  end
  n_dat --> n_fil
  n_fil --> n_voc
  n_voc --> n_acc
  n_acc --> n_app
  n_app --> n_per
```

- **Data already prepared** (QuickSight): Clean and organized before anyone asks.
- **Each customer, their rows** (Row-level security): The limit is in the data. It applies to the dashboard and to the questions.
- **How the business talks** (Amazon Q): Names, synonyms and context, to understand a question written by a person.
- **Opens the right view** (AWS IAM + scripts): The scripts create the access of each person and generate their view.
- **Dashboard and questions** (Embedded QuickSight): Inside the company’s own application, without going to another tool.
- **The customer asks**: In their own words, without knowing how the data is stored.

**Why this way.** If the separation were on the screen, a well-asked question could go around it. In the data, the limit is the same whatever is asked.

</details>

### Sales Counter Copilot

*A design: it helps sell and shows how people are served · 2026 · Architecture design*

**The challenge.** Watching people doesn’t sell. And nobody knew what the customer was asking for or whether the sale was closed.

**What I did**

- I designed the solution and made the decisions.
- I changed the focus: instead of watching the cashier, helping them.
- I left the recommendations calculated beforehand, so nobody waits at the counter.
- I linked each interaction to its ticket, to know whether there was a sale.

**What was decided and why**

- **A copilot, and not cameras**: Compliance comes out of the same data the copilot produces when it helps to sell.
- **Recommendations prepared beforehand, and not live**: The goal at the counter was to answer in 1 to 2 seconds. Querying all the history at that moment takes longer.
- **No AI installed in each store**: It was considered and ruled out. The copilot works only with a connection.

**What could fail and how the design handles it**

- **The internet goes down**: The copilot switches off, but never the sale.
- **It depends on another piece**: It needs the company’s own point of sale. That is why the plan places it right after that piece.

**The result.** A finished design, with a plan of 8 milestones. Only four pieces are new: the rest is reused from the company’s own program.

**What I learned.** Before building what they ask for, find out what they need it for.

Built with: Strands Agents · Amazon Bedrock AgentCore · Amazon API Gateway · DynamoDB · dbt · Amazon Athena · Amazon EventBridge · Amazon Data Firehose · Apache Iceberg · Amazon QuickSight

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The counter"]
    direction TB
    n_caj["A panel at the register<br/>Point of sale"]
    n_api["The way in<br/>API Gateway"]
  end
  subgraph z1["The copilot"]
    direction TB
    n_cop["Suggests what to offer<br/>AgentCore + Strands"]
    n_rec["Suggestions already prepared<br/>DynamoDB + dbt"]
  end
  subgraph z2["The record"]
    direction TB
    n_eve["Each interaction is recorded<br/>EventBridge + Firehose"]
    n_ice["It is joined with the ticket<br/>Apache Iceberg"]
  end
  subgraph z3["The supervision"]
    direction TB
    n_tab["How people are served<br/>QuickSight"]
    n_sup["Someone acts"]
  end
  n_caj --> n_api
  n_api --> n_cop
  n_cop --> n_rec
  n_cop --> n_eve
  n_eve --> n_ice
  n_ice --> n_tab
  n_tab --> n_sup
```

- **A panel at the register** (Point of sale): The cashier opens an interaction without changing screens.
- **The way in** (API Gateway): It takes the query to the copilot.
- **Suggests what to offer** (AgentCore + Strands): It identifies the customer if they gave permission, checks the stock and suggests.
- **Suggestions already prepared** (DynamoDB + dbt): They are calculated beforehand, so the answer is immediate.
- **Each interaction is recorded** (EventBridge + Firehose): Without the cashier filling in anything else.
- **It is joined with the ticket** (Apache Iceberg): The ticket carries the number of the interaction. That way you know whether there was a sale.
- **How people are served** (QuickSight): Ratings and alerts by branch.
- **Someone acts**: They see what customers ask for and where a sale is lost.

**Why this way.** A system that watches makes people uncomfortable and doesn’t sell. One that helps gets used, and by being used it leaves the data to supervise.

</details>

## Security and governance

Each person sees only what they should, and there is a record.

### Encrypted Credit Scoring API

*The score is ready before anyone asks for it · DataKnow*

**The challenge.** Credit data is sensitive: it has to be used to calculate a score without leaving it exposed.

**What I did**

- I helped build the service that delivers the scores, together with the team.
- We calculated the scores beforehand in Databricks and kept them ready to look up.
- We stored the data encrypted.
- We delivered each score through a private REST API, only for systems inside the network.

**What was decided and why**

- **Calculate before, not when asked**: The base data doesn’t change every minute. This way, answering is only a quick read.
- **A private API**: It is only used by systems inside the network.
- **Say why there is no score**: If someone can’t be scored, the answer explains the reason instead of returning empty.

**What went wrong and how it was solved**

- **Reaching the company’s systems from the cloud**: It took weeks of network rules in each environment. It is what is most underestimated.
- **Charging what shouldn’t be charged**: An automatic check could generate a charge. Now it is billed only if the one asking is registered.

**The result.** Each customer gets the score of who they ask about, and the data is stored encrypted.

Built with: AWS KMS · AWS Lambda · Amazon API Gateway · REST APIs

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Before anyone asks"]
    direction TB
    n_s3["New data arrives<br/>Amazon S3"]
    n_dbx["Calculates the score<br/>Databricks"]
  end
  subgraph z1["Ready to query"]
    direction TB
    n_glue["Organizes it by person<br/>AWS Glue"]
    n_ddb["Finds it instantly<br/>DynamoDB"]
  end
  subgraph z2["The service"]
    direction TB
    n_lam["Searches and answers<br/>AWS Lambda"]
    n_gw["Private API<br/>API Gateway"]
  end
  subgraph z3["Who uses it"]
    direction TB
    n_ins["Institutions"]
    n_fac["Billing, separately<br/>Asynchronous"]
  end
  n_s3 --> n_dbx
  n_dbx --> n_glue
  n_glue --> n_ddb
  n_ddb --> n_lam
  n_lam --> n_gw
  n_gw --> n_ins
  n_lam --> n_fac
```

- **New data arrives** (Amazon S3): The file itself starts the process.
- **Calculates the score** (Databricks): For everyone, ahead of time. The base data doesn’t change every minute.
- **Organizes it by person** (AWS Glue): It builds the keys used to search.
- **Finds it instantly** (DynamoDB): The search is always by document. The same table works for more countries and more scores.
- **Searches and answers** (AWS Lambda): It gives the score, or the reason there isn’t one.
- **Private API** (API Gateway): It can only be reached from inside the network.
- **Institutions**: One person at a time or a file with many.
- **Billing, separately** (Asynchronous): If billing takes a while, the answer doesn’t get stuck.

**Why this way.** The score is calculated beforehand and the API only looks it up: it is faster and cheaper. If the calculation fails, the API keeps answering with the last one.

</details>

### Multi-Account AWS Landing Zone

*Separate accounts, every setting in code · 2026*

**The challenge.** When each cloud account is set up by hand, each one ends up different. And a resource nobody labeled can cost money for months without anyone knowing whose it is.

**What I did**

- I helped build an AWS organization with separate accounts, where every setting is code.
- We removed the root user’s credentials: new accounts are created without its password or keys.
- Each person enters an account with a temporary role, and only if they are on the list.
- I built the base for test accounts, where new resources of the main services get a label with who created them, within seconds.
- I protected the accounts from deletion, because a change that looked harmless could have replaced a whole one.

**What was decided and why**

- **Temporary keys for deploying**: GitHub asks for access for each change. There is no stored key that can be stolen.
- **A tunnel instead of an open door**: We started with a database limited by address and changed it: same cost, with no exposure.
- **Label after creating, not block**: It doesn’t slow anyone down, and you know who created each thing.

**What went wrong and how it was solved**

- **A change that would have replaced an account**: Changing its email in the code meant creating it again. The protection against deletion stopped it.
- **New accounts with services turned off**: Some take days to activate. We left a guide with what to check.
- **The labeling function triggered itself**: It labeled, that generated an event, and it started again. A filter by identity solved it.

**The result.** Every change is reviewed before it is applied, and in the test accounts it is clear who created each resource. The label system costs less than a dollar a month.

**What I learned.** Protect from deletion what it would hurt to lose.

Built with: AWS Organizations · Terraform · Amazon EventBridge · AWS Lambda

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Who gets in"]
    direction TB
    n_per["People<br/>Role for a limited time"]
    n_git["Automatic deployment<br/>GitHub Actions + OIDC"]
  end
  subgraph z1["Management"]
    direction TB
    n_ges["A central account<br/>AWS Organizations"]
  end
  subgraph z2["Separate accounts"]
    direction TB
    n_dev["Development"]
    n_prod["Production"]
    n_sand["Testing"]
  end
  subgraph z3["Base of each account"]
    direction TB
    n_red["Its own network<br/>VPC"]
    n_tun["Access with no open doors<br/>Session Manager"]
    n_tag["A label with who created it<br/>EventBridge + Lambda"]
  end
  n_per --> n_ges
  n_git --> n_ges
  n_ges --> n_dev
  n_ges --> n_prod
  n_ges --> n_sand
  n_dev --> n_red
  n_prod --> n_red
  n_prod --> n_tun
  n_sand --> n_tag
```

- **People** (Role for a limited time): Each person has their name on it. The access expires on its own.
- **Automatic deployment** (GitHub Actions + OIDC): With no stored keys. Each role accepts only one repository and one branch.
- **A central account** (AWS Organizations): It opens, groups and closes the others, and receives a single bill.
- **Development**: Mistakes here don’t reach what people use.
- **Production**: What people use. Deleting something important requires a person.
- **Testing**: To try things out, with a cost alert.
- **Its own network** (VPC): With ranges that don’t clash and the database with no way in from the internet.
- **Access with no open doors** (Session Manager): To reach the database you open a temporary tunnel. There are no ports or SSH keys.
- **A label with who created it** (EventBridge + Lambda): New resources in eight AWS services are labeled in less than a minute. That way you know whose each cost is.

**Why this way.** Separate accounts keep a mistake or a cost from spreading. And because everything is code, opening and closing one is repeatable: Tomás already did the full cycle.

</details>

### Data Governance for a Fintech

*Loan data that checks its own quality · 2025 – 2026*

**The challenge.** A lending fintech had a data lake, but no automatic way to know if its data was complete and correct.

**What I did**

- I led the project.
- We made a catalog of every table.
- We described the structure of each table every day, so a change can be seen.
- We wrote quality rules that leave a record that can be audited.
- We made it observe without stopping anything: first you learn which rules are useful.
- I designed the next phase, so business teams could find the data on their own.

**What was decided and why**

- **Observe without stopping**: First you learn which rules are good. Stopping a load comes later.
- **Rules with history**: They live in files with versions, so you know who changed what.
- **A written list of critical tables**: The business decides which ones matter, not the system.

**What went wrong and how it was solved**

- **The service asks for one set of rules per table**: We wrote general rules that expand on their own when deploying.
- **Order matters**: A rule can’t be created if its table isn’t in the catalog yet. The sequence was fixed: catalog, rules, evaluation.

**The result.** It was built, tested and delivered: the data is checked, and every check leaves a record that can be audited. The next phase, with a portal to find the data, was left designed.

**What I learned.** Good data isn’t enough if the business can’t find it.

Built with: AWS Glue · Data Quality · Pulumi

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The lake that existed"]
    direction TB
    n_s3["The loan data<br/>Amazon S3"]
  end
  subgraph z1["Catalog"]
    direction TB
    n_craw["Looks at each table<br/>Glue Crawler"]
    n_cat["What there is and its shape<br/>Glue Data Catalog"]
  end
  subgraph z2["Quality"]
    direction TB
    n_reg["The rules, as code<br/>JSON"]
    n_eva["Applies them to each table<br/>Glue Data Quality"]
  end
  subgraph z3["Record"]
    direction TB
    n_log["What was reviewed and what came out<br/>CloudWatch"]
  end
  n_s3 --> n_craw
  n_craw --> n_cat
  n_cat --> n_eva
  n_reg --> n_eva
  n_eva --> n_log
```

- **The loan data** (Amazon S3): It already arrived every day. Nothing is moved or copied: it is reviewed where it is.
- **Looks at each table** (Glue Crawler): One per table. If one fails, the others continue.
- **What there is and its shape** (Glue Data Catalog): If a column changes, you can see it here. It never deletes what was already described.
- **The rules, as code** (JSON): With versions and review. One rule is reused on many tables.
- **Applies them to each table** (Glue Data Quality): To an explicit list of critical tables. The system doesn’t guess which ones matter.
- **What was reviewed and what came out** (CloudWatch): Table, rules, result and error of each run.

**Why this way.** It observes first, without stopping anything. A new rule can be wrong, and stopping the operation for it would cost more than the error it looks for.

</details>

### Agents for a Cybersecurity Company

*Many clients, without mixing their data · 2025*

**The challenge.** The same alert has to be explained in one way to management and in another to a technician, and no client can see anything from another.

**What I did**

- I led the project: architecture and guidance for the client’s team.
- We designed three specialists: alerts, score and compliance. The one for the score worked in the demo.
- We put permissions and tone as settings, outside the prompt.
- We left reusable infrastructure modules, so they could continue on their own.

**What was decided and why**

- **Specialists instead of one that does everything**: Each one is tested and improved separately.
- **Permissions and tone outside the prompt**: They change without touching the agent.

**The result.** The design, the demo and the manual were delivered and accepted. In the demo, with sample data, the agent explained what the risk score means and what to do first.

**What I learned.** Which data can be seen is decided before the AI, never by the AI.

Built with: Strands Agents · Amazon Bedrock AgentCore · Terraform · AWS Lambda

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Who asks"]
    direction TB
    n_emp["Each client company"]
  end
  subgraph z1["Before the AI"]
    direction TB
    n_pol["Which company it is<br/>AWS Lambda"]
    n_ton["How to talk to it<br/>Language and level"]
  end
  subgraph z2["A specialist"]
    direction TB
    n_ale["Alerts<br/>Strands"]
    n_pun["Score<br/>Strands"]
    n_cum["Compliance<br/>Strands"]
  end
  subgraph z3["What it consults"]
    direction TB
    n_dat["Only that company’s data<br/>Separate per client"]
    n_doc["The guides<br/>RAG"]
  end
  n_emp --> n_pol
  n_pol --> n_ton
  n_ton --> n_ale
  n_ton --> n_pun
  n_ton --> n_cum
  n_ale --> n_dat
  n_pun --> n_dat
  n_cum --> n_doc
```

- **Each client company**: They ask about their alerts, their score or their compliance.
- **Which company it is** (AWS Lambda): It is decided here, in code. The model doesn’t choose which data it opens.
- **How to talk to it** (Language and level): Management and technicians need different answers. It is a setting, not text in the prompt.
- **Alerts** (Strands): It explains what happened and how serious it is.
- **Score** (Strands): It explains why it went up or down.
- **Compliance** (Strands): It explains what is missing.
- **Only that company’s data** (Separate per client): They arrive already filtered.
- **The guides** (RAG): To explain with the correct source.

**Why this way.** With many clients in the same system, the serious mistake is mixing them. That is why the identity is resolved before the AI.

</details>

### Complaints Agent for a Regulated Fintech

*A design: security came first · 2026 · Architecture design*

**The challenge.** Complaints from people and from companies arrived mixed, with different rules. A chatbot without controls wasn’t an option.

**What I did**

- I designed the architecture, the security, the plan and the proposal.
- I removed the personal data before the model: what doesn’t get in can’t leak.
- I calculated confidence in code, so the model doesn’t decide whether to believe itself.
- I added a switch that sends everything to people if something goes wrong, and a spending limit.

**What was decided and why**

- **One agent with four tools**: The flow is short. Several agents would have been harder to audit.
- **Higher demands for companies**: There, a mistake costs more, so it passes to a person sooner.
- **Modules that can be removed**: The client adjusts the scope without breaking the base.

**The result.** A complete architecture, with more than 30 threats reviewed, a guide for 12 kinds of incident and the work plan.

**What I learned.** In a regulated sector, security is designed first, with the client’s security team at the table.

Built with: Amazon Bedrock AgentCore · Bedrock Guardrails · Amazon Comprehend · MCP · Terraform

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["Secure entry"]
    direction TB
    n_mesa["A new ticket<br/>Help desk"]
    n_waf["Checks who is calling<br/>WAF + API Gateway"]
  end
  subgraph z1["Before the AI"]
    direction TB
    n_pii["Hides personal data<br/>Amazon Comprehend"]
    n_cola["Queue<br/>Amazon SQS"]
  end
  subgraph z2["Agent"]
    direction TB
    n_ag["Classifies and answers<br/>Strands + AgentCore"]
    n_kb["Searches the official answers<br/>Bedrock Knowledge Base"]
  end
  subgraph z3["How sure is it?"]
    direction TB
    n_conf["Code decides<br/>Confidence in code"]
  end
  subgraph z4["Two ways out"]
    direction TB
    n_resp["Answers<br/>Guardrails"]
    n_per["Passes it to a person"]
  end
  n_mesa --> n_waf
  n_waf --> n_pii
  n_pii --> n_cola
  n_cola --> n_ag
  n_ag --> n_kb
  n_ag --> n_conf
  n_conf --> n_resp
  n_conf --> n_per
```

- **A new ticket** (Help desk): Complaints and requests from people and companies, all mixed together.
- **Checks who is calling** (WAF + API Gateway): It verifies the signature and rejects old messages.
- **Hides personal data** (Amazon Comprehend): Card, ID and phone number are replaced with a mark. What doesn’t go in can’t leak.
- **Queue** (Amazon SQS): If something fails, the ticket isn’t lost.
- **Classifies and answers** (Strands + AgentCore): Four tools: classify, search, answer and escalate.
- **Searches the official answers** (Bedrock Knowledge Base): With a filter, so a person doesn’t get a rule for companies.
- **Code decides** (Confidence in code): The model doesn’t decide whether to believe itself. For companies, the bar is higher.
- **Answers** (Guardrails): The answer is reviewed once more before it goes out.
- **Passes it to a person**: With a summary, so they don’t start from zero.

**Why this way.** In a regulated company, security is designed first and with the security team at the table.

</details>

### Investor Funnel by Stages

*A design in stages: it spends only when the interest is serious · 2026 · Architecture design*

**The challenge.** You have to know soon who is serious, without spending on everyone and without asking for sensitive data before its time.

**What I did**

- I designed the architecture and made the decisions. The website was programmed mainly by another person on the team.
- I ordered the steps by cost: first rules, then AI and at the end the credit bureau.
- I made each rating come with its reasons in writing.
- I left whatever is doubtful, and the closing, to a person.

**What was decided and why**

- **From free to expensive**: The bureau is never consulted for an application that was just sent.
- **An AI that sees the page, and not only a text reader**: Each bank delivers its statements in a different format.
- **Don’t measure an investor as a debtor**: They contribute capital, they don’t ask for credit. That is why the classic credit score was ruled out.
- **An intermediary, and not a direct contract with the bureau**: The company isn’t a financial institution.

**What could fail and how the design handles it**

- **An altered document**: It was proposed to check that the balances add up and to compare them with other sources. Anything doubtful goes to a person.
- **Where high ends and medium begins**: Those limits have to be adjusted with real cases. That is why each rating shows its reasons and a person always closes.

**The result.** The web entry was built, with the account, the application, the privacy notice and the calendar, and it passed its 60 checks in development. Reading documents, checking the bureau and rating are part of the design.

**What I learned.** Ask the cheap questions first. The expensive ones are for those who get that far.

Built with: Amazon Bedrock · AWS Lambda · DynamoDB · Amazon Cognito · AWS KMS · AWS Lake Formation · Amazon QuickSight

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph z0["The entry"]
    direction TB
    n_web["Application and permission<br/>Website + Cognito"]
    n_sol["Saves the application<br/>Lambda + DynamoDB"]
  end
  subgraph z1["Free or almost"]
    direction TB
    n_fil["First filter<br/>Rules"]
    n_mot["Summarizes the motivation<br/>Amazon Bedrock"]
  end
  subgraph z2["If serious"]
    direction TB
    n_est["Reads the bank statement<br/>Claude + Bedrock"]
    n_bur["Checks the bureau<br/>Through an intermediary"]
  end
  subgraph z3["The decision"]
    direction TB
    n_cal["High, medium or low<br/>Rules engine"]
    n_per["A person closes<br/>QuickSight + CRM"]
  end
  n_web --> n_sol
  n_sol --> n_fil
  n_fil --> n_mot
  n_mot --> n_est
  n_est --> n_bur
  n_bur --> n_cal
  n_cal --> n_per
```

- **Application and permission** (Website + Cognito): The person creates their account, reads the privacy notice and sends their details.
- **Saves the application** (Lambda + DynamoDB): With the record of what was authorized.
- **First filter** (Rules): Simple rules, with no cost for each application.
- **Summarizes the motivation** (Amazon Bedrock): So that whoever reviews understands quickly what the person is looking for.
- **Reads the bank statement** (Claude + Bedrock): It says how sure it is of each piece of data. What is doubtful goes to a person.
- **Checks the bureau** (Through an intermediary): It is the last expense, and only with the person’s authorization.
- **High, medium or low** (Rules engine): With the reasons in writing, so it can be explained.
- **A person closes** (QuickSight + CRM): They see the complete case and decide.

**Why this way.** Each step costs more than the previous one, so each step has to earn the next. And a rating without reasons is no use to whoever decides.

</details>

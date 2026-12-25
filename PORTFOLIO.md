# Portfolio

[My page](https://tdm1010.github.io) · [LinkedIn](https://www.linkedin.com/in/tomas-diaz-mancilla/) · [My GitHub profile](https://github.com/tdm1010)

Twenty-four projects in eight areas, three per area. The drawings are general: they show how each solution works, with no client data.

- [AI agents](#ai-agents): Multi-Agent Platform on AWS · Lakehouse Analyst Agent · Pipeline Observability Agent
- [RAG](#rag): Moré AI Bible Assistant · WhatsApp Health Agent · RAG for Complex Documents
- [Architecture](#architecture): Data Architecture for Biopharma · Data Lake Assessment for Energy · ML Platform for Virus Images
- [Data engineering](#data-engineering): USDM Clinical Study Pipeline · Smart Meter Lakehouse · Global Financial Lakehouse
- [Data science](#data-science): Real-Time Credit Scoring · LLM Evaluation for Voice AI · Electricity Market Forecasting
- [Infrastructure](#infrastructure): Analytics Migration to Databricks · MLOps Orchestrator on Databricks · CI/CD for Databricks
- [Analytics and BI](#analytics-and-bi): FinOps Dashboards on AWS · E-commerce Data Lake · Pharmacy Data Platform
- [Security and governance](#security-and-governance): Encrypted Credit Scoring API · Multi-Account AWS Landing Zone · Data Governance for a Fintech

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

**Components**

- **Amazon Bedrock:** The AI models that read, interpret and write.
- **Main agent:** Understands the request and hands out the tasks.
- **Specialist agents:** Each one does a single kind of work.
- **Work queues:** Keep every task until it is finished.
- **Calculation in code:** Does the math, always the same way.
- **Kubernetes:** Runs the agents, and adds more when there is more work.

**The result.** It runs in production. If something fails, the task waits in line and isn’t lost.

**What I learned.** Protect what already works before adding something new.

Built with: Amazon Bedrock · Kubernetes

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["A person asks for the work"]
  p1["The main agent talks and hands out tasks<br/>Amazon Bedrock"]
  p2["Queues, so no work is lost"]
  subgraph p3["Specialists"]
    direction TB
    p3n0["AI interprets"]
    p3n1["Code does the math<br/>Kubernetes"]
  end
  p4["A person approves"]
  p0 --> p1 --> p2 --> p3 --> p4
```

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

**Components**

- **Channel adapters:** One for Teams and one for WhatsApp. They receive, translate and answer.
- **Amazon Bedrock AgentCore:** Runs the agent, which turns the question into SQL and explains the result.
- **Microsoft Entra ID + Amazon Cognito:** Confirm who is asking and what role they have.
- **AWS Lake Formation:** Decides which tables and columns each role can see.
- **Amazon S3 + Apache Iceberg + Athena:** S3 stores the data in Iceberg tables and Athena runs the query, with no server to look after.
- **Amazon DynamoDB:** Remembers the conversation and the last table.
- **Terraform:** Installs everything again in another company’s account, on AWS and Azure.

**The result.** It works end to end in Teams and WhatsApp, with sample data from three kinds of company: retail, pharmacy and clinic. It is made to be installed in each company’s own account.

**What I learned.** Permissions belong in the data, not in the instructions you give the AI.

Built with: Amazon Bedrock · Bedrock AgentCore · Amazon Athena · Apache Iceberg · AWS Lake Formation · Azure · Terraform

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph p0["Where you ask"]
    direction TB
    p0n0["Teams<br/>Azure"]
    p0n1["WhatsApp"]
  end
  p1["Each channel has its own translator<br/>AWS Lambda"]
  p2["It confirms who you are<br/>Entra ID + Cognito"]
  p3["The agent turns the question into SQL<br/>Bedrock AgentCore"]
  p4["What your role lets you see<br/>Lake Formation"]
  p5["The query runs on the data<br/>Athena + Iceberg"]
  p6["The result, in the format of each channel"]
  p0 --> p1 --> p2 --> p3 --> p4 --> p5 --> p6
```

**Why this way.** The agent doesn’t know which channel you ask from, and it can’t show what your role doesn’t allow, because permissions live in the data.

</details>

### Pipeline Observability Agent

*From about 2 hours to minutes · EY*

**The challenge.** When a data process failed, someone had to read through its logs to find out why. It took about 2 hours.

**What I did**

- I led the proof of concept.
- We gave the agent the logs each process leaves when it runs.
- We asked it for two things: the cause, explained, and the recommended fix.

**Components**

- **Process logs:** What each run did, and where it stopped.
- **Amazon Bedrock:** The AI model that reads the logs and reasons about the cause.
- **Diagnosis:** The cause and the recommended fix, in plain words.
- **A person:** Reads the recommendation and decides.

**The result.** In the proof of concept, a diagnosis went from about 2 hours to minutes.

Built with: Amazon Bedrock

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["A data process fails"]
  p1["The agent looks for the cause<br/>Amazon Bedrock"]
  subgraph p2["What it delivers"]
    direction TB
    p2n0["The cause, explained"]
    p2n1["The recommended fix"]
  end
  p0 --> p1 --> p2
```

**Why this way.** The agent explains and recommends, but a person decides.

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

**Components**

- **Claude:** Writes the answer from what was found.
- **Search by meaning:** Finds passages that talk about the topic, even with other words.
- **Search by word:** Finds the exact word or name.
- **Quote checker:** Compares every quote with the original, in code.
- **Web and phone app:** One app for the browser, iPhone and Android.

**The result.** It’s live by invitation, and every quote is checked before you see it.

**What I learned.** The expensive mistake isn’t the AI model, it’s splitting the text badly.

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["Your question"]
  subgraph p1["Two separate searches"]
    direction TB
    p1n0["The Bible, first"]
    p1n1["A library of hundreds of books"]
  end
  p2["AI writes the answer<br/>Claude"]
  p3["A checker compares every quote with the original"]
  p4["The answer, with real quotes<br/>Web and phones"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Why this way.** The Bible and the library are searched separately, so the books never bury Scripture.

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

**Components**

- **WhatsApp:** Where the customer asks.
- **Amazon Bedrock:** The AI model that understands the question and writes the answer.
- **Medical library:** More than 1,000 documents, searched by meaning.
- **Product catalog:** More than 21,000 products to search.
- **Safety rules in code:** Decide what the agent can’t say or recommend.
- **Branches and map:** Send the nearest ones, with a link to get there.

**The result.** It was tested in an internal pilot, with no real patients.

**What I learned.** Critical rules belong in code. When they were only in the prompt, the model skipped them twice.

Built with: Amazon Bedrock · WhatsApp

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["A question<br/>WhatsApp"]
  p1["Safety rules and allergies<br/>Written in code"]
  p2["The agent looks for the answer<br/>Amazon Bedrock"]
  subgraph p3["What it checks"]
    direction TB
    p3n0["1,000+ medical documents"]
    p3n1["21,000 products"]
    p3n2["The nearest branches"]
  end
  p4["Guidance, and a map to get there"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Why this way.** The safety rules are in code because the model skipped them twice when they were only in the prompt. 102 test cases check its answers before every change.

</details>

### RAG for Complex Documents

*With images, tables and difficult formats · EY*

**The challenge.** The documents had images, tables and formats that are hard to turn into vectors. A traditional RAG, made for plain text, lost much of what they said.

**What I did**

- I built the way to read each format, because a slide isn’t read like a spreadsheet.
- I split the content into passages and turned them into vectors: lists of numbers that represent their meaning.
- I joined the search with an AI model that writes the answer from what was found.

**Components**

- **A reader for each format:** For PDFs, slides, spreadsheets and web pages.
- **Databricks:** Processes the documents and keeps them ready.
- **Vector search:** Finds the passages closest in meaning to the question.
- **LangChain:** Joins the search with the AI model.
- **Language model:** Writes the answer from those passages.

**The result.** Answers that come from the company’s own documents, even from the ones a traditional RAG couldn’t read well.

Built with: RAG · Databricks · LangChain

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph p0["Each format is read its own way"]
    direction TB
    p0n0["PDF"]
    p0n1["Slides"]
    p0n2["Spreadsheets"]
    p0n3["Web pages"]
  end
  p1["Split and turned into vectors<br/>Databricks"]
  p2["It finds the right passages<br/>Vector search"]
  p3["AI writes the answer from them<br/>LangChain"]
  p0 --> p1 --> p2 --> p3
```

**Why this way.** A traditional RAG treats everything as plain text. Here each format is read its own way first, because images and tables also say something.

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

**Components**

- **Solution design:** Which pieces there are, and how they fit.
- **Written decisions:** What was chosen, and why.
- **Development team:** 6 people who build with the same design.
- **Review:** Checks that what was built follows the design.
- **AWS:** The cloud where the solution runs.

**The result.** It’s my current role: one design guides the work of 6 developers.

Built with: Data Architecture · AWS

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["The business explains what it needs"]
  p1["I design the solution<br/>Data architecture"]
  p2["Each decision is written down, with its reason"]
  subgraph p3["The team builds"]
    direction TB
    p3n0["6 developers"]
    p3n1["Colleagues in the US and India"]
  end
  p4["I review that it follows the design<br/>AWS"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Why this way.** With the reasons written down, everyone builds the same design, even from different countries.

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

**Components**

- **AWS DMS:** Copies the changes from the source databases.
- **Amazon S3 + Apache Iceberg:** Store the data in layers, with its history.
- **dbt:** The one tool that transforms the data.
- **AWS Step Functions:** Puts the steps in order and retries the ones that fail.
- **AWS Lake Formation:** Decides who sees each table and column.
- **Cost calculator:** Compares 3 scenarios before spending.

**The result.** In 2 weeks the company had the design, its cost and a 22-week plan to decide with.

**What I learned.** When every decision cites its source, the gaps come to light.

Built with: AWS · Apache Iceberg · dbt · AWS Lake Formation

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["The changes in the source databases<br/>AWS DMS"]
  subgraph p1["The data lake, in layers"]
    direction TB
    p1n0["Raw<br/>Amazon S3"]
    p1n1["Clean, with its full history<br/>Apache Iceberg"]
  end
  p2["One tool to transform it, instead of three<br/>dbt"]
  p3["Who can see each table<br/>Lake Formation"]
  subgraph p4["Who uses it"]
    direction TB
    p4n0["Audits"]
    p4n1["Analysis"]
  end
  p0 --> p1 --> p2 --> p3 --> p4
```

**Why this way.** Audits look at the past, so the full history stays in the clean data. And one tool is easier to maintain than three.

</details>

### ML Platform for Virus Images

*A global pharmaceutical company · EY*

**The challenge.** A global pharmaceutical company wanted AI to help it identify viruses in lab images.

**What I did**

- I built the foundation of the platform on AWS.
- I separated it into three parts: training, analysis and results.
- I made each part run on its own, so one can change without stopping the others.

**Components**

- **Training:** The AI learns from lab images, on Databricks.
- **Analysis:** Each new image goes through the model.
- **Results:** Show what the model found.
- **AWS:** Receives the images and joins the three parts.

**The result.** The company has a modular base: it can improve the model without touching the rest.

Built with: AWS · Databricks

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["Lab images"]
  subgraph p1["Three parts, each on its own"]
    direction TB
    p1n0["Train the AI<br/>Databricks"]
    p1n1["Analyze the images<br/>AWS"]
    p1n2["Show the results<br/>AWS"]
  end
  p2["Help to identify a virus"]
  p0 --> p1 --> p2
```

**Why this way.** Each part runs on its own, so one can change without stopping the others.

</details>

## Data engineering

Bring data together, clean it and make it reliable.

### USDM Clinical Study Pipeline

*3 to 6 minutes per study · EY*

**The challenge.** The documents of a clinical study had to be typed again before they could be shared.

**What I did**

- I built the whole process, from the document to the data.
- I used the industry’s official standard as the model.
- I made it work for new studies with no new code.
- If a piece of data is missing, the process says so instead of making it up.

**Components**

- **Apache Airflow:** Runs each step in order, on its own.
- **CDISC USDM:** The industry standard that describes a clinical study as data.
- **Conversion rules:** Put each part of the document in its place in the standard.
- **AWS:** The cloud where the process runs.

**The result.** Each study takes 3 to 6 minutes and is ready to share.

Built with: CDISC USDM · Apache Airflow · AWS

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["Clinical study documents"]
  p1["A process runs by itself, step by step<br/>Apache Airflow"]
  p2["If something is missing, it says so"]
  p3["They become a standard<br/>CDISC USDM"]
  p4["Data ready to share<br/>3 to 6 minutes"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Why this way.** Every document is taken to the same standard, so a new study needs no new code.

</details>

### Smart Meter Lakehouse

*A US power company · EY*

**The challenge.** Smart meters in homes send readings all day. When the files reached the cloud, some business rules didn’t aggregate the data correctly from one layer to the next, and processing took too long.

**What I did**

- I took the data from the moment the flat files landed in Amazon S3 until it was ready for the business, all in Databricks.
- I found the business rules that aggregated wrong between layers, and corrected them.
- I standardized the functions and aggregations with window functions, which calculate over a group of readings without losing the detail.
- I loaded the data with merge and upsert: what exists gets updated and what is new gets added, with no duplicates.
- I designed the jobs, the clusters and their capacity.
- I modeled the fact and dimension tables, and reviewed the data in each layer.

**Components**

- **Amazon S3:** The landing layer, where the flat files arrive.
- **Auto Loader:** Takes each new file into Databricks as it arrives.
- **Aggregation layers:** Go from the raw reading to the number the business uses.
- **Window functions:** One standard way to group readings over time.
- **Merge / upsert:** Updates and adds without duplicating.
- **Jobs and clusters:** Decide what runs, when, and with how much power.
- **Facts and dimensions:** The tables the business analyzes.

**The result.** Processing times went down, the numbers match from one layer to the next, and the processes hold up better against failures and interruptions.

Built with: Databricks · SQL · Delta Lake · AWS

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["The flat files land<br/>Amazon S3"]
  p1["Each new file comes in<br/>Auto Loader"]
  subgraph p2["Layer by layer, in Databricks"]
    direction TB
    p2n0["Update and add, no duplicates<br/>Merge / upsert"]
    p2n1["Business rules and aggregations<br/>Window functions"]
  end
  p3["Fact and dimension tables<br/>SQL"]
  p4["Reviewed data, ready for the business"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Why this way.** Every layer aggregates with the same functions, so a number means the same thing from the first layer to the last.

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

**Components**

- **Azure Data Factory:** Starts each load and passes its settings.
- **Azure Databricks:** Processes the data of every market, in bronze, silver and gold layers.
- **Settings for each market:** Tell the process which steps to run, with no custom code.
- **PySpark:** Transforms the data and compares both results.
- **Unity Catalog:** Keeps the tables in order and decides who can use them.

**The result.** A new platform with identical numbers.

Built with: Azure Databricks · PySpark · Unity Catalog · Azure Data Factory

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["Each load starts by itself<br/>Azure Data Factory"]
  p1["One orchestrator reads each market’s settings<br/>Databricks"]
  subgraph p2["Two layers"]
    direction TB
    p2n0["Clean data<br/>Silver"]
    p2n1["Ready for finance<br/>Gold"]
  end
  p3["Old and new results, compared<br/>A/B validation"]
  p4["Identical numbers"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Why this way.** One set of steps reads the settings of each market, so there is no custom code per market.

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

**Components**

- **Amazon API Gateway + AWS KMS:** The way in for each request, with the data encrypted.
- **Amazon Kinesis:** Receives the data at the moment it is sent.
- **AWS Lambda + AWS Glue:** Prepare the data for the model.
- **Amazon SageMaker:** Runs the model that calculates the score.
- **Amazon SQS:** Keeps each request in line until it is handled.
- **Amazon DynamoDB:** Stores what has to be read fast.
- **Amazon CloudWatch:** Watches that everything keeps running.

**The result.** A score calculated in real time for people with no credit history.

Built with: Amazon Kinesis · AWS Lambda · Amazon SageMaker · AWS Glue

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["Mobile phone data"]
  p1["A way in with encrypted data<br/>API Gateway + KMS"]
  p2["They arrive in real time<br/>Amazon Kinesis"]
  p3["They are prepared<br/>Lambda + Glue"]
  p4["A model scores them<br/>Amazon SageMaker"]
  p5["A credit score"]
  p0 --> p1 --> p2 --> p3 --> p4 --> p5
```

**Why this way.** Everything runs as the data arrives, so the score is ready in real time.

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

**Components**

- **Copy of the engine:** Repeats the real work without touching what is in use.
- **Amazon Bedrock:** Gives access to the five models that were compared.
- **Test conversations:** The same ones for every model, so the comparison is fair.
- **Results table:** Cost, speed and quality, side by side.

**The result.** The winner cost 54% less and took 7.8 seconds instead of 13.9. The trade-off: it caught fewer mistakes, and we told the client.

**What I learned.** Small tests hide big differences.

Built with: Amazon Bedrock

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["Real conversations"]
  p1["A copy of the real engine"]
  subgraph p2["Two rounds"]
    direction TB
    p2n0["Five models, 40 conversations<br/>Amazon Bedrock"]
    p2n1["Two finalists, 700 conversations"]
  end
  p3["Cost, speed and quality, side by side"]
  p4["A decision with numbers<br/>54% cheaper"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Why this way.** The test runs on a copy of the real engine, so what we measure is what would happen in real life.

</details>

### Electricity Market Forecasting

*Models to plan ahead · Bravos Energía*

**The challenge.** Companies in Mexico’s electricity market need to plan ahead, and for that they need to estimate what comes next.

**What I did**

- I built time series forecasts with regressors, which also use outside data that helps explain the result.
- I built statistical and econometric models for companies in the market.
- I automated the tasks around the market’s information system.
- I looked after the SQL databases that feed the models.

**Components**

- **Time series with regressors:** Look for patterns in the past, with help from outside data.
- **Econometric models:** Measure how one thing moves another.
- **Python:** Runs the models and the automatic tasks.
- **SQL databases:** Keep the market’s data in order and ready to use.

**The result.** Companies in the market used the forecasts to plan.

Built with: Python · SQL · Time Series Forecasting · Econometrics

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["The electricity market’s data"]
  p1["Databases keep it in order<br/>SQL"]
  subgraph p2["Two kinds of model"]
    direction TB
    p2n0["Forecasts with outside data<br/>Time series"]
    p2n1["What moves the market<br/>Econometrics"]
  end
  p3["Companies plan ahead"]
  p0 --> p1 --> p2 --> p3
```

**Why this way.** One model estimates what comes next, and the other explains why. To plan, you need both.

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

**Components**

- **Databricks:** The cloud platform where the analysis now runs.
- **PySpark:** Splits the work among many machines.
- **Loading and cleaning:** Gets the data ready before the analysis.
- **Statistics and correlations:** Find what is related to what.
- **Classification models:** Put each record in its group.

**The result.** From four weeks to one day.

Built with: Databricks · PySpark

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["The analysis ran on Windows servers<br/>Python"]
  p1["It moved to the cloud<br/>Databricks"]
  subgraph p2["Many machines at the same time"]
    direction TB
    p2n0["Prepare the data<br/>PySpark"]
    p2n1["Calculate statistics and correlations"]
    p2n2["Run the classification models"]
  end
  p3["The analysis, ready<br/>1 day"]
  p0 --> p1 --> p2 --> p3
```

**Why this way.** One server does the work in line. Many machines share it and do it at the same time.

</details>

### MLOps Orchestrator on Databricks

*Goal: 2 months instead of 6 to 9 · DataKnow*

**The challenge.** Putting a new credit model into production took 6 to 9 months, because each one had to be built and certified from scratch.

**What I did**

- I took part in the design and development of the orchestrator, an app inside Databricks that coordinates all the steps.
- We made it export the models from one environment to another, always by the same path.
- We made the predictions run on their own when the layers of the lakehouse are updated.
- The idea: certify the app once and reuse it for each new model.

**Components**

- **Orchestrator:** Decides what runs, and in what order.
- **MLflow:** Keeps each version of each model.
- **Delta Lake:** Stores the data in layers. When they are updated, the predictions run.
- **Separate environments:** Let you test without touching what is in use.
- **Databricks:** Where the models and the data live.

**The result.** The goal: a new model in production in 2 months instead of 6 to 9.

Built with: Databricks · MLOps · MLflow · Delta Lake

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["The layers of the lakehouse are updated<br/>Delta Lake"]
  p1["An orchestrator takes over<br/>Databricks"]
  subgraph p2["What it does"]
    direction TB
    p2n0["Exports models between environments<br/>MLflow"]
    p2n1["Runs the predictions"]
  end
  p3["A new model in production sooner"]
  p0 --> p1 --> p2 --> p3
```

**Why this way.** The app is certified once and reused, so a new model doesn’t start from scratch.

</details>

### CI/CD for Databricks

*The same steps every time · DataKnow*

**The challenge.** When the infrastructure of a data platform is installed by hand, a forgotten step can break it.

**What I did**

- I designed the pipelines together with the DevSecOps team, which looks after development, security and operations.
- We put the platform’s settings in code.
- We used Jenkins and the Databricks command line, so each change installs itself with the same steps.

**Components**

- **Settings in code:** Shows what changed, and who changed it.
- **Jenkins:** Runs the steps, one after another.
- **Databricks CLI:** Applies each change to the platform.
- **Databricks:** The platform that receives the change.

**The result.** Every change follows the same path, with no manual steps.

Built with: CI/CD · Jenkins · Databricks

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["Someone needs to change the platform"]
  p1["The change is written in code"]
  p2["The same steps run every time<br/>Jenkins"]
  p3["The change is applied<br/>Databricks CLI"]
  p4["The platform, up to date<br/>Databricks"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Why this way.** If nobody installs by hand, nobody forgets a step.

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
- I decided that place should be an account of the client, so the solution stays theirs even if they change providers.
- We tried it in our own test environment first, permissions and costs included.

**Components**

- **AWS Cost and Usage Report:** The detail of what each service spends, resource by resource.
- **Amazon S3:** Gathers the reports from every account.
- **AWS Glue:** Organizes the reports into tables.
- **Amazon Athena:** Lets you ask about the spending with SQL.
- **Amazon QuickSight:** Shows it with the Cloud Intelligence Dashboards.

**The result.** The solution worked in a test environment. The goal: see the spending in less than 24 hours.

**What I learned.** Rehearse at home before asking the client for access.

Built with: FinOps · AWS Glue · Amazon Athena · Amazon QuickSight

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["What each account spends<br/>AWS cost report"]
  p1["Everything goes to one account of the client<br/>Amazon S3"]
  p2["It is ordered into tables<br/>AWS Glue"]
  p3["It can be searched<br/>Amazon Athena"]
  p4["Dashboards to decide<br/>Amazon QuickSight"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Why this way.** The goal was to see the spending in less than a day, while there is still time to do something about it.

</details>

### E-commerce Data Lake

*From handmade reports to one source of truth · 2025 – 2026*

**The challenge.** A B2B e-commerce company had its data in three systems. Reports were put together by hand, and each one told a different story.

**What I did**

- I led the project.
- We connected the app, its database and the CRM, the system where customers are managed.
- We organized the data in three layers: raw, clean and ready to analyze.
- We kept the dashboards the team already used.

**Components**

- **Amazon S3:** Stores the three layers of data.
- **AWS Glue:** Loads and cleans the data automatically.
- **Amazon Athena:** Queries the data without setting up a server.
- **Metabase:** The dashboards the team already knew.

**The result.** One version of the truth, which loads by itself.

Built with: Amazon S3 · AWS Glue · Athena · Metabase

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph p0["Three systems"]
    direction TB
    p0n0["The app"]
    p0n1["Its database"]
    p0n2["The CRM"]
  end
  p1["They load by themselves<br/>AWS Glue"]
  subgraph p2["Three layers"]
    direction TB
    p2n0["Raw"]
    p2n1["Clean"]
    p2n2["Ready"]
  end
  p3["One place to ask<br/>Athena"]
  p4["The dashboards they already used<br/>Metabase"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Why this way.** The team kept its dashboards. What changed was underneath: one version of the truth.

</details>

### Pharmacy Data Platform

*The catalog an AI agent consults · 2026*

**The challenge.** The products were short labels like the ones on a receipt. They didn’t say clearly the substance, the brand or whether they need a prescription, and an AI agent can’t guess that.

**What I did**

- I keep every original file untouched, with a record of where it came from.
- I built three layers with dbt: raw, clean and ready to use. Every row says which file and which run it came from.
- I matched the products with the official drug registry to get the substance, the brand and whether they need a prescription. When in doubt, it says prescription.
- I wrote a test that fails if a single row is missing between the original file and the first layer.
- I publish the catalog by versions: the agent only moves to a new one when it is complete.
- I added the branch directory, with the location of each one on the map.

**21,000+** products ready to search · **~15,000** official drug registrations matched

**Components**

- **Amazon S3:** Keeps the original files and every layer.
- **Official drug registry:** Public source to know what each medicine is.
- **dbt:** Transforms the data layer by layer and runs the tests.
- **Amazon Athena:** Runs the queries without a server that is always on.
- **Apache Iceberg:** Table format that keeps the previous versions.
- **AWS Glue Data Catalog:** Says which tables exist and what they contain.
- **Terraform:** The infrastructure, written as code.

**The result.** More than 21,000 products were ready to search, and the WhatsApp agent used them in its internal pilot.

Built with: Amazon S3 · AWS Glue · Amazon Athena · dbt · Apache Iceberg · Terraform

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  subgraph p0["Two sources"]
    direction TB
    p0n0["The pharmacy’s products"]
    p0n1["The official drug registry"]
  end
  p1["The original, untouched<br/>Amazon S3"]
  subgraph p2["Three layers"]
    direction TB
    p2n0["Raw"]
    p2n1["Clean and matched"]
    p2n2["Ready"]
  end
  p3["Tests before publishing<br/>dbt · Athena"]
  p4["The catalog the agent consults<br/>WhatsApp"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Why this way.** The agent reads a copy of the products that was already checked, and only when it is complete. The pharmacy’s system is left alone.

</details>

## Security and governance

Each person sees only what they should, and there is a record.

### Encrypted Credit Scoring API

*Credit data, encrypted from the moment it arrives · DataKnow*

**The challenge.** Credit data is sensitive: it has to be used to calculate a score without leaving it exposed.

**What I did**

- I helped build the services that take in the data, calculate the score and deliver it.
- We received the data compressed and encrypted, so nobody can read it without the key.
- We joined the preparation of the data and the model in the same flow.
- We delivered each score through a REST API, a door that only opens with permission.

**Components**

- **Amazon S3:** Receives the files.
- **AWS KMS:** Keeps the keys that encrypt the data.
- **AWS Glue + Databricks:** Prepare the data for the model.
- **AWS Lambda:** Runs each step, with no servers to look after.
- **Amazon DynamoDB:** Stores what has to be read fast.
- **Amazon API Gateway:** The door each customer uses to receive theirs.

**The result.** Each customer receives their score, and the data arrives and is stored encrypted.

Built with: AWS KMS · AWS Lambda · Amazon API Gateway · REST APIs

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["Data arrives compressed and encrypted<br/>S3 + KMS"]
  p1["It is prepared<br/>AWS Glue"]
  p2["The score is calculated<br/>AWS Lambda"]
  p3["One door, only with permission<br/>API Gateway"]
  p4["Each customer receives theirs"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Why this way.** Credit data is sensitive, so it arrives and is stored encrypted.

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

**Components**

- **AWS Organizations:** Groups the accounts and keeps them separate from each other.
- **Terraform:** Writes every setting as code that can be reviewed.
- **Temporary roles:** Give access only to the people on the list, and it expires.
- **Amazon EventBridge + AWS Lambda:** Notice each new resource and label it.
- **Queue and alarms:** If the label fails, the case is kept and an alert goes out.

**The result.** Every change is reviewed before it is applied, and in the test accounts it is clear who created each resource. The label system costs less than a dollar a month.

**What I learned.** Protect from deletion what it would hurt to lose.

Built with: AWS Organizations · Terraform · Amazon EventBridge · AWS Lambda

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["Every setting, written in code<br/>Terraform"]
  p1["One organization, separate accounts<br/>AWS Organizations"]
  subgraph p2["How each account is born"]
    direction TB
    p2n0["Root user with no credentials"]
    p2n1["Access that expires"]
    p2n2["Protected from deletion"]
  end
  p3["In test accounts, each new resource gets its label<br/>EventBridge + Lambda"]
  p4["If something fails, an alert goes out"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Why this way.** The label is added when the resource is created. Looking for its owner months later is slower and more expensive.

</details>

### Data Governance for a Fintech

*Loan data that checks its own quality · 2025 – 2026*

**The challenge.** A lending fintech had a data lake, but no automatic way to know if its data was complete and correct.

**What I did**

- I led the project.
- We made a catalog of every table.
- We added automatic detection when the structure of the data changes.
- We wrote quality rules that run on their own and leave a record that can be audited.
- We separated loading, checking and using the data, so a problem stops before it reaches the business.
- I designed the next phase, so business teams could find the data on their own.

**Components**

- **AWS Glue Data Catalog:** Says which tables there are and what each one has.
- **AWS Glue Data Quality:** Runs the quality rules on each load.
- **Change detector:** Warns when a table arrives with a different shape.
- **Audit record:** Keeps what was checked and what came out.
- **Pulumi:** Keeps the infrastructure in code, to build it again the same way.

**The result.** The data is checked on its own, and every check leaves a record that can be audited.

**What I learned.** Good data isn’t enough if the business can’t find it.

Built with: AWS Glue · Data Quality · Pulumi

<details><summary>How it’s built</summary>

```mermaid
flowchart LR
  p0["Loan data comes in<br/>AWS Glue"]
  subgraph p1["Three checks"]
    direction TB
    p1n0["A catalog of every table"]
    p1n1["Changes in structure"]
    p1n2["Quality rules"]
  end
  p2["A record that can be audited"]
  p3["Data ready to use"]
  p0 --> p1 --> p2 --> p3
```

**Why this way.** Loading, checking and using the data are separate steps, so a problem stops before it reaches the business.

</details>

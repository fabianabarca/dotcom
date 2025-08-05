# Fabián Abarca

I am a professor at the **School of Electrical Engineering** at the University of Costa Rica.

## Academic Interests

I conduct research, teaching, and social action in the following areas:

- Intelligent public transportation systems 🚌
- Data analysis and machine learning 📊
- Telecommunications and network systems 📡
- Scientific computing for education 💻
- Systems engineering (lato sensu) 🔧
- Data visualization 📈
- Farmers' markets 🍉
- Active mobility 🚴

I am currently a student in the **Doctoral Program in Engineering** at the University of Costa Rica and the Costa Rica Institute of Technology.

## Research

> I conduct research in intelligent systems and data analysis, with specific application in public transportation and mobility. I work on the design and implementation of technological architectures adapted to Costa Rica and, additionally, on the development of machine learning methods for time series analysis, useful in tasks such as prediction or anomaly detection in public transportation services.

### Intelligent Public Transportation Systems

Public transportation complemented with information and communication technologies (ICT) is an _intelligent public transportation system_. It is capable of providing timely information to users and also facilitates operation, administrative management, planning, and service regulation. This is part of the broader concept of _smart cities_.

Modern public transportation systems are a _high-tech industry_, operating on the basis of telecommunications and network systems, information systems, data analysis, sensors, and other technologies.

#### Subtopics of Interest

- Technological architecture models (such as the [Architecture Reference for Cooperative and Intelligent Transportation](https://www.arc-it.net/) (ARC-IT) from the US Department of Transportation)
- Technologies and data standards (following, for example, the [Mobility Data Interoperability Principles](https://www.interoperablemobility.org/) (MDIP))
- Service information systems (like the pilot plan for the UCR internal bus service information system, which includes GTFS Schedule and Realtime data, information displays, and a communication campaign)
- Real-time data systems (specifically systems for collecting and analyzing open public transportation data GTFS Realtime)
- Time series analysis (with the application of machine learning (ML) and deep learning (DL) methods)
- Geospatial databases (particularly using PostGIS, GeoDjango, and GeoPandas, and to a lesser extent QGIS)
- Digital governance and open data (according to, for example, definitions from the [Economic Commission for Latin America and the Caribbean](https://biblioguias.cepal.org/gobierno-digital/concepto-gobernanza) (ECLAC) and the [Open Government Partnership](https://www.opengovpartnership.org/es/about/approach/) (OGP))

#### Projects

In this research area, I am coordinating or directing the following projects.

**Research Project 322-C3-184 (2023 - 2026) - IN DEVELOPMENT**
_Analysis of open data from intelligent public transportation systems with machine learning tools_

Main results in development:

- A technological architecture proposal for an intelligent public transportation system for Costa Rica
- A platform for collecting real-time open public transportation data
- Real-time (online) and adaptive machine learning (ML) strategies for time series prediction

**Undergraduate thesis seminar project (2022 - 2025) - COMPLETED**
_Design of a reference architecture for an intelligent public transportation system in Costa Rica_

Main results of the project with undergraduate electrical engineering students:

- A concrete proposal for a technological architecture of an intelligent public transportation system in Costa Rica
- Implementation of the pilot plan for an information system on the University of Costa Rica campus

**Research Project C1749 (2021 - 2022) - COMPLETED**
_State-of-the-art research for the application of machine learning in spatio-temporal data analysis_

Main results of the research support project:

- Identification of the problem of spatio-temporal data analysis in public transportation in Costa Rica
- Proposal for a new research project and a graduation thesis

#### Repositories

From these projects and in conjunction with the university community work TC-691 "Technology Tropicalization" and other instances within and outside the university, I am coordinating the development of the following software projects.

**gtfs2series**
A platform for collecting **GTFS Realtime** data for visualization and transformation into multivariate time series and analysis with machine learning.

- Repository: [fabianabarca/gtfs2series](https://github.com/fabianabarca/gtfs2series)
- Technologies: Django | Python | Celery | PostgreSQL | PostGIS

**g2s**
A Python package, complementary to **gtfs2series**, for transforming **GTFS Realtime** data into multivariate time series.

- Repository: [fabianabarca/g2s](https://github.com/fabianabarca/g2s)
- Technologies: Python | Pandas | GeoPandas

**realtime**
A server for collecting real-time data from public transportation vehicles and creating **GTFS Realtime** data feeds.

- Repository: [fabianabarca/realtime](https://github.com/fabianabarca/realtime)
- Technologies: Django | Python | Celery | Web API | PostgreSQL | PostGIS

**datahub**
A server for collecting **GTFS Realtime** data and other complementary data for distribution to information systems.

- Repository: [fabianabarca/datahub](https://github.com/fabianabarca/datahub)
- Technologies: Django | Python | Celery | Web API | PostgreSQL | PostGIS

**screens**
A server for collecting **GTFS Realtime** data and distributing service information to screens at bus stops.

- Repository: [fabianabarca/screens](https://github.com/fabianabarca/screens)
- Technologies: Django | Python | Celery | WebSockets | PostgreSQL | PostGIS

**editor**
A web platform for creating and editing **GTFS Schedule** data feeds, designed for the Costa Rican context.

- Repository: [fabianabarca/editor](https://github.com/fabianabarca/editor)
- Technologies: Django | Python | Celery | Web API | React | Material UI

**editor-stoptimes**
A Python package, complementary to **editor**, with algorithms for estimating arrival times at stops in **GTFS Schedule** for `stop_times.txt`.

- Repository: [fabianabarca/editor-stoptimes](https://github.com/fabianabarca/editor-stoptimes)
- Technologies: Python | Pandas | GeoPandas | SciPy

**gdf2shapes**
A Python package, complementary to **editor**, that transforms GeoDataFrame-type geospatial data into the `shapes.txt` format of **GTFS Schedule**.

- Repository: [fabianabarca/gdf2shapes](https://github.com/fabianabarca/gdf2shapes)
- Technologies: Python | GeoPandas

**databus**
A mobile application operating as a low-cost alternative to telemetry and tracking equipment for public transportation vehicles with limited functionality.

- Repository: [fabianabarca/databus](https://github.com/fabianabarca/databus)
- Technologies: React Native | Material UI

### Active Mobility

I also conduct research, to a lesser extent, on active mobility topics, specifically urban cycling.

According to the [European Commission](https://transport.ec.europa.eu/transport-themes/urban-transport/active-mobility-walking-and-cycling_en?prefLang=es&etrans=es), these are "low-cost, zero-emission forms of mobility such as walking and cycling."

#### Analysis of Environmental Factors in Bicycle Use

In its initial phase, this project aims to explore the hypothesis that certain environmental conditions have a significant effect on people's decision to use bicycles as a means of transportation.

While it is known that road infrastructure (such as bike lanes and others) is the factor that most influences the decision to use bicycles, it is necessary to also explore other causes that may be relevant and that can guide public policy in that direction.

The existing literature is mostly centered on studies conducted in North American and European cities, whose conditions are relatively homogeneous and do not necessarily capture these factors. For example, topography and climate are distinctive factors in a country like Costa Rica.

The Python package in development has already yielded some preliminary results showing a positive correlation between the popularity of bicycle use and how "flat" a city is, applied to more than 90 cities in an area of several square kilometers.

#### Repository

**bikenv**
A Python package for analyzing the effect of environmental factors (for example, topographic and climatic) on bicycle use as a means of transportation in cities, through analysis of the road network and other complementary data.

- Repository: [fabianabarca/bikenv](https://github.com/fabianabarca/bikenv)
- Technologies: Python | GeoPandas | OSMnx

## Teaching

> I am a professor of the introductory course on probability and statistics at the School of Electrical Engineering, where I emphasize the use of computational tools for data analysis. Since 2022, and motivated by virtuality during the pandemic, I have been developing a new presentation system capable of improving the interactive experience during synchronous virtual sessions, designed especially for mathematical and programming content.

### Introductory Course on Probability and Statistics

**IE0405 - Probabilistic Models of Signals and Systems** is an introductory course on probability and statistics and the processing of random signals in electrical engineering.

**Class Material**
PDF presentations with the theory for course IE0405 - Probabilistic Models of Signals and Systems.

- Repository: [Kérwá 10669/83895](https://kerwa.ucr.ac.cr/handle/10669/83895)
- Technologies: LaTeX | Beamer | TikZ/PGF

**python**
Programming tutorials for data analysis in Python, in Jupyter notebook format.

- Repository: [fabianabarca/python](https://github.com/fabianabarca/python)
- Technologies: Python | NumPy | SciPy | Pandas | Matplotlib

### A New Presentation System

This teaching project proposes the development of a pedagogical and technological tool around the MPSS course.

**Teaching Project PD-IE-472-2022 (2022 - 2025) - IN DEVELOPMENT**
_Teaching strategies for interactive virtual sessions with the development of a new web system: an experience in the MPSS course_

Expected main results:

- A web presentation platform, capable of exploiting the versatility of web technologies for data visualization, interactivity, and programming, among other capabilities
- Model classes with course students
- Technical and pedagogical evaluation tools
- Proposals for developing pedagogical tools with the platform

Research on similar presentation platforms, such as Kahoot!, Nearpod, Slidebean, PowerPoint, and others, allowed the identification of desirable characteristics for this system.

The system characteristics include:

1. **Browser-based presentation**: the system is designed to be used in a web browser, not streaming
2. **Multimedia content**: displays text, animations, audio, images, or video
3. **Web content**: includes other types of web content such as forms or embedded pages
4. **Interactive content**: the presentation lives in each participant's browser, where they can interact with the displayed elements
5. **Mathematical content**: displays equations or graphs natively (not as images)
6. **Data visualization**: includes data visualizations such as tables or graphs, static or real-time
7. **Programming content**: it is possible to view but also edit and execute Python code fragments in the browser
8. **Simulation results**: includes results from simulations and other scientific computing exercises in the slides
9. **Remote sessions**: synchronizes the teacher's presentation in each participant's browser
10. **Participant registration**: has a registry of students enrolled in the course(s)
11. **Code-based slide editing**: presentation editing is entirely done in source code files
12. **Free software**: the entire technological stack is made with free software platforms and the project repository is publicly accessible

The platform in development is available as an open source repository.

**presentaciones**
A website developed for making interactive presentations of mathematical and programming content.

- Repository: [fabianabarca/presentaciones](https://github.com/fabianabarca/presentaciones)
- Technologies: Django | RevealJS | PyScript | Python | NumPy | SciPy | Bokeh

### Other Courses

- **IE0209 - Linear Circuits I**: introduction to electrical circuit analysis theory
- **IE0413 - Electronics II**: signal processing with analog electronics
- **IE0513 - Electronics III**: power electronics, including switching power supplies
- **IE0308 - Electrical Laboratory I**: laboratory for analog electronics devices and circuits
- **IE0408 - Electrical Laboratory II**: laboratory for signal processing with analog electronics
- **IE0527 - Communications Engineering**: introduction to information theory and telecommunications systems
- **IE0513 - Electrical Project**: research and design work for the end of the bachelor's degree

### Other Teaching Activities

#### The Electromagnetic Spectrum (Infographic)

I developed an informative _gigantography_ 1 m wide by 22 m high, currently on display in the building of the School of Electrical Engineering at UCR, along its six floors.

**Infographic: technologies in the electromagnetic spectrum**
Information about the electromagnetic spectrum and the radio spectrum, that is, the frequencies of wireless communications. Contains explanations about technologies associated with _frequency ranges_ and also about physical objects associated with _wavelengths_, including the limits of the dimensions of the universe.

- Repository: [Kérwá 10669/85519](https://kerwa.ucr.ac.cr/handle/10669/85519)
- Technologies: Adobe Illustrator | Inkscape

#### ElectrizArte

I was part of the founding teaching team of the **ElectrizArte** project, which combines art with engineering. At the beginning of its trajectory, ElectrizArte participated in the inaugural act of **ExpoUCR 2011**, a show with more than 100 people, where I participated in organizing the event, in building electronic devices for the show, and on stage, as an actor.

## Social Action

> My social action work combines my research interests and other topics of personal interest to participate in addressing community needs. I currently work on two major themes: public transportation and farmers' markets. In both areas, we apply information system development tools to create informative websites along with awareness campaigns on social networks. This is accompanied by opinion studies, interviews, discussions, and other forms of community outreach.

### University Community Work

I have been part of the university community work project "Technology Tropicalization" since 2018.

**Social Action Project TC-691 (2018 - present)**
A university community work project dedicated to applying technological solutions to community problems.

### Farmers' Markets

Starting with the question **where is the market and when is it open?** we began to explore a topic that we found fascinating. From there, the **deferia.cr** project was born. We found an information gap for the general public about the operation of farmers' markets, where it is only possible to find scattered, outdated information in poorly accessible formats.

We promote farmers' markets convinced of the following premises:

1. The best place to buy fresh products by price, variety, and freshness is the farmers' market
2. The best diet for human health is based on fresh products of plant origin
3. Markets directly benefit merchant families dedicated to agricultural production
4. Markets directly benefit consumer families and represent an effective instrument for food and nutritional security
5. Markets are relevant social and cultural spaces for Costa Rica, with a tradition of many decades

**ferias**
A project to promote farmers' markets in Costa Rica with an informative website.

- Website: [deferia.cr](https://deferia.cr/)
- Repository: [fabianabarca/ferias](https://github.com/fabianabarca/ferias)
- Technologies: Django | Python | Web API | PostgreSQL | PostGIS

**Social Media**
A project to promote farmers' markets in Costa Rica with a social media campaign.

- Instagram: [@deferia.cr](https://instagram.com/deferia.cr/)
- Facebook: [deferia.costarica](https://web.facebook.com/deferia.costarica)
- TikTok: [@deferia.cr](https://www.tiktok.com/@deferia.cr)

### Public Transportation Information Systems

From the TCU we have made our contribution to alleviate one of the most evident deficiencies of public transportation systems in Costa Rica: the lack of clear information about their operation.

#### UCR Bus Pilot Plan

In conjunction with research project 322-C3-184 and the undergraduate graduation seminar, the TCU is creating the first comprehensive public transportation service information system in the country, for the internal bus of the University of Costa Rica.

The new logo of the **b**UCR system represents this initiative.

The work in development in the project includes:

- A user satisfaction survey
- **GTFS Schedule** data collection for Google Maps and Moovit
- A signage system proposal
- A real-time bus data collection system
- **GTFS Realtime** publication for applications and screens
- Information screens at stops and selected spaces
- Communication campaign about the system and public transportation

The real-time data system for screens and other information services has a specific structure connecting buses to various information outputs through servers and APIs.

**User Satisfaction Survey Report**
A report of the survey applied to more than 700 people on the Rodrigo Facio campus with an instrument developed to evaluate the internal bus service.

- Repository: [Kérwá 10669/91076](https://kerwa.ucr.ac.cr/handle/10669/91076)
- Technologies: Canva

**bucr**
A website with information about the University of Costa Rica bus service, **b**UCR. First static version.

- Website: [bus.ucr.ac.cr](https://bus.ucr.ac.cr/)
- Repository: [fabianabarca/bucr](https://github.com/fabianabarca/bucr)
- Technologies: HTML | Bootstrap

**senaletica**
Signage system proposal for the University of Costa Rica internal bus information system.

- Website: [fabianabarca.github.io/senaletica/](https://fabianabarca.github.io/senaletica/)
- Repository: [fabianabarca/senaletica](https://github.com/fabianabarca/senaletica)
- Technologies: Inkscape

#### San Gabriel and Acosta Buses

In 2020 we began our first public transportation project, to facilitate service information for buses to the communities of San Gabriel de Aserrí, San Ignacio de Acosta, and surroundings.

> **We continue to be visited!**
> Today this site receives an average of 1000 daily visitors, which confirms its usefulness to the community. It has visitation peaks on weekends and holidays, when schedules are special and people are seeking information.

> **First on Google Maps!**
> This is the first bus service in Costa Rica with a presence on Google Maps, thanks to the use of [standardized GTFS data](https://transportessangabriel.com/gtfs/). And, so far, we remain the only ones.

The site is available as an open source project.

**buses**
A website with information on bus routes San Luis de Acosta - San José, Turrujal - San José, San Gabriel - San José, including: next buses, schedules, fares, maps, and stops.

- Website: [transportessangabriel.com](https://transportessangabriel.com/)
- Repository: [fabianabarca/buses](https://github.com/fabianabarca/buses)
- Technologies: Django | Python | Vue

#### Pavas Buses and Collectives

We are collaborating with the [Center for Urban Sustainability](https://cpsurbana.org/) (CPSU) on their development project for popular transportation in the Pavas area, San José, Costa Rica. This is part of the [Global Research Program on Informal and Shared Mobility](https://vref.se/ism/) (ISM) of the [Volvo Research and Educational Foundations](https://vref.se/) (VREF).

Our specific collaboration is the development of a standardized open data feed for public transportation in Pavas, using [GTFS Schedule](https://gtfs.org/es/schedule/) specifications for the regular Autotransportes Pavas service and [GTFS Flex](https://gtfs.org/es/extensions/flex/) for the popular or informal service, which is frequently and importantly used in the region.

This implementation will facilitate access to service information in an area of socioeconomic vulnerability that depends, to a large extent, on public transportation for the mobilization of its inhabitants, including working people.

### Active Mobility

#### "Pedestrian Supremacy" Campaign

Coming soon on roads

### Other Work

As part of this TCU we decided to solve a need we had with work hour registration, and we leveraged our knowledge in web development to create the following system.

**horas**
A website for registering university community work hours in TC-691 "Technology Tropicalization".

- Website: [tropicalizacion.eie.ucr.ac.cr](https://tropicalizacion.eie.ucr.ac.cr/)
- Repository: [fabianabarca/horas](https://github.com/fabianabarca/horas)
- Technologies: Django | Python

In 2024 the Vice-Rectory of Social Action launched its own hour registration platform, partially inspired by our development.

## Personal Information

### Fabián Abarca Calderón

I am from San Gabriel de Aserrí (San José, Costa Rica) and currently live in João Pessoa (Paraíba, Brazil).

### Education

- **Bachelor's Degree** in Electrical Engineering (UCR)
- **Licentiate** in Electrical Engineering (UCR)
- **Master's Degree** in Electrical and Computer Engineering (Northeastern University | Fulbright Scholar)
- **Doctoral Candidate** (2026) in Engineering (UCR/ITCR)

### Personal Interests

Music enthusiast, classical guitar and drums. I like football and sports. I listen to many podcasts and audiobooks.

## Contact Information

- Email: [fabian.abarca@ucr.ac.cr](mailto:fabian.abarca@ucr.ac.cr)
- GitHub: [fabianabarca](https://github.com/fabianabarca)
- Twitter: [fabianabarca](https://twitter.com/fabianabarca)
- Instagram: [ing.fabianabarca](https://instagram.com/ing.fabianabarca)
- Instagram: [simovilab](https://instagram.com/simovilab)

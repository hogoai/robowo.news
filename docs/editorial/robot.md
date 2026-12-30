# Editorial focus: Robotics (robowo.news)

## What we cover

| Region | Focus | Typical categories |
|---|---|---|
| Europe | Industrial automation and cobots, warehouse robots, garden robots, EU rules (Machinery Regulation, AI Act), anti-dumping cases | `industrial`, `logistics`, `garden`, `policy` |
| US | Humanoid start-ups, warehouse and fulfilment automation, delivery robots, investment | `humanoids`, `logistics`, `deals` |
| China | Robot vacuum and lawn mower makers, restaurant and delivery robots, humanoids, industrial robot makers | `home`, `garden`, `service`, `humanoids`, `industrial` |
| Global | Launches, trade, components and supply chains | kind `launch`, `policy`, robot directory |

**Signature topics**
- **Chinese consumer robot brands in Europe**: robot vacuums and wire-free lawn mowers, their launches, prices and trade disputes.
- **Robots at work**: restaurants, hotels, hospitals and warehouses that actually deploy robots, with numbers.

**Directory**: robots (products), not companies. `company` names the maker; use `pricing` for the price range
(consumer prices in EUR, B2B robots "on request") and `platforms` for where the robot is used. Leave the
open-source and plans fields empty unless they apply (e.g. open-source robot software).

**Overlap with aiwo.news**: aiwo.news covers the AI behind robots (models, embodied-AI research, funding of AI
labs). robowo.news covers robots as products and the companies that build, sell and deploy them. Link across
when a story touches both.

## Directory categories

The 17 categories follow what a robot is used for, as in the classification of the International Federation of
Robotics (IFR, World Robotics: consumer, professional and medical service robots, industrial robots). Where buyers
search by type of machine instead, the type is the category: humanoids, robot dogs, drones, exoskeletons.

- One robot, one category. Type goes first for humanoids, robot dogs, drones and exoskeletons, even if they work in a warehouse or on a farm; use `platforms` ("Used in") for the place.
- If a robot also fits another category, add that id to `alsoIn`: it then appears there under "Also relevant" without being counted twice (a farm drone is in Drones and `alsoIn: ["agricultural-robots"]`).
- An empty category is not shown on the site. Add at least one checked entry to open it; sub-category pages appear once two sub-categories are in use.
- Passenger cars and robotaxis belong on autowo.news; toys without autonomy are not listed.
- Never rename a category id: it is part of the URL.

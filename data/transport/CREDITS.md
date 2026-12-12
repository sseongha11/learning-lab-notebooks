# Data for the transport data track

A small, fixed sample for teaching, covering the city of Leicester. Downloaded on 2026-12-06 by `scripts/transport_data.py`.

| File | What it is | Source | Licence |
|---|---|---|---|
| `wards.geojson` | 21 ward boundaries, simplified to 5 m | ONS Open Geography Portal: Wards (December 2022) Boundaries UK BGC | Open Government Licence v3.0 |
| `ward_people.csv` | Residents and disabled residents per ward | Census 2021, table TS038 Disability, from Nomis | Open Government Licence v3.0 |
| `chargepoints.csv` | 7 EV charging locations | OpenStreetMap, `amenity=charging_station`, data as of 2026-12-06 | Open Database Licence (ODbL) |
| `bus_stops.csv` | 1669 bus stops and stations, as published | NaPTAN (National Public Transport Access Nodes), Department for Transport, area 269 | Open Government Licence v3.0 |
| `ev_devices.csv` | Public charging devices by quarter, ten East Midlands areas | Leicester City Council open data, "Electric Vehicle Charging Points" | Open Government Licence v3.0 |

Source: Office for National Statistics licensed under the Open Government Licence v3.0.
Contains OS data © Crown copyright and database right 2022.
Map data © OpenStreetMap contributors, available under the Open Database Licence: https://www.openstreetmap.org/copyright

OpenStreetMap is mapped by volunteers, so `chargepoints.csv` is far from a complete register: compare it with
`ev_devices.csv`. `bus_stops.csv` still holds inactive stops and a few wrong coordinates. These gaps are left in on
purpose: finding and cleaning them is part of the lessons. Do not use these files for decisions.

## Photos

Twelve street photos from Wikimedia Commons, resized to 640 pixels. `photos/labels.csv` holds one label per photo, given by a person.

| File | Title | Author | Licence |
|---|---|---|---|
| `photos/photo_01.jpg` | [Bus shelter on SW side of London Road outside ^321 - geograph.org.uk - 7197308.jpg](https://commons.wikimedia.org/wiki/File:Bus_shelter_on_SW_side_of_London_Road_outside_%5E321_-_geograph.org.uk_-_7197308.jpg) | Roger Templeman | CC BY-SA 2.0 |
| `photos/photo_02.jpg` | [An electric vehicle charging point at the Colchester Community Stadium - geograph.org.uk - 5553014.jpg](https://commons.wikimedia.org/wiki/File:An_electric_vehicle_charging_point_at_the_Colchester_Community_Stadium_-_geograph.org.uk_-_5553014.jpg) | Steve Daniels | CC BY-SA 2.0 |
| `photos/photo_03.jpg` | [Cars parked on the Poyner Road pavement, Ludlow - geograph.org.uk - 4738672.jpg](https://commons.wikimedia.org/wiki/File:Cars_parked_on_the_Poyner_Road_pavement,_Ludlow_-_geograph.org.uk_-_4738672.jpg) | Jaggery | CC BY-SA 2.0 |
| `photos/photo_04.jpg` | [Rosmead Street 'Living With Water' Paving, Kingston upon Hull Jul23 06.jpg](https://commons.wikimedia.org/wiki/File:Rosmead_Street_%27Living_With_Water%27_Paving,_Kingston_upon_Hull_Jul23_06.jpg) | Hullian111 | CC BY-SA 4.0 |
| `photos/photo_05.jpg` | [Bus stop along the A607 Leicester Road - geograph.org.uk - 1208490.jpg](https://commons.wikimedia.org/wiki/File:Bus_stop_along_the_A607_Leicester_Road_-_geograph.org.uk_-_1208490.jpg) | Mat Fascione | CC BY-SA 2.0 |
| `photos/photo_06.jpg` | [Electric Vehicle Charging Point, Vicar Lane, Bradford - geograph.org.uk - 6768219.jpg](https://commons.wikimedia.org/wiki/File:Electric_Vehicle_Charging_Point,_Vicar_Lane,_Bradford_-_geograph.org.uk_-_6768219.jpg) | Stephen Armstrong | CC BY-SA 2.0 |
| `photos/photo_07.jpg` | [Parked on the pavement - Sandy Lane Chorlton - geograph.org.uk - 2844558.jpg](https://commons.wikimedia.org/wiki/File:Parked_on_the_pavement_-_Sandy_Lane_Chorlton_-_geograph.org.uk_-_2844558.jpg) | Phil Champion | CC BY-SA 2.0 |
| `photos/photo_08.jpg` | [Edgehill Road, Leicester - geograph.org.uk - 472632.jpg](https://commons.wikimedia.org/wiki/File:Edgehill_Road,_Leicester_-_geograph.org.uk_-_472632.jpg) | Mat Fascione | CC BY-SA 2.0 |
| `photos/photo_09.jpg` | [Braunstone Lane in Leicester - geograph.org.uk - 1060845.jpg](https://commons.wikimedia.org/wiki/File:Braunstone_Lane_in_Leicester_-_geograph.org.uk_-_1060845.jpg) | Mat Fascione | CC BY-SA 2.0 |
| `photos/photo_10.jpg` | [Electric charging point outside ASDA in Beeston - geograph.org.uk - 6580556.jpg](https://commons.wikimedia.org/wiki/File:Electric_charging_point_outside_ASDA_in_Beeston_-_geograph.org.uk_-_6580556.jpg) | Stephen Craven | CC BY-SA 2.0 |
| `photos/photo_11.jpg` | [Cars parked on pavement, Ladyshot, Momples Road. Harlow, Essex.jpg](https://commons.wikimedia.org/wiki/File:Cars_parked_on_pavement,_Ladyshot,_Momples_Road._Harlow,_Essex.jpg) | Mutney | CC BY-SA 4.0 |
| `photos/photo_12.jpg` | [Electric vehicle charging point - geograph.org.uk - 6832392.jpg](https://commons.wikimedia.org/wiki/File:Electric_vehicle_charging_point_-_geograph.org.uk_-_6832392.jpg) | Philip Halling | CC BY-SA 2.0 |

## Sample document

`sample_plan.pdf` and `sample_letter.png` were written for these lessons. Northfield Borough Council and the Northfield Access Forum are invented, and every figure in them is made up. Page 3 of the PDF is a picture of a letter with no text layer, to practise reading scans.

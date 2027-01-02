# Sources for Lisbon

The credits for the map, the photos and the models are in `sources` in `place.json`. This page says where the shapes of the models that we made ourselves come from.

## The waves of Rossio

`site/scripts/art/lisbon-rossio.mjs` draws them. The shape of the waves and the colors are from these photos on Wikimedia Commons. Nothing is copied from them. The pictures of stone, cobbles and earth on the models are made in code. Where each stone lies is made up, and so is which walls are lit after dark and how brightly.

- [Gepflastertes Bodenmosaik am Praça de D. Pedro IV 01](https://commons.wikimedia.org/wiki/File:Gepflastertes_Bodenmosaik_am_Pra%C3%A7a_de_D._Pedro_IV_01.jpg), 2026 (CC BY-SA 4.0)
- [Calçada da Praça do Rossio](https://commons.wikimedia.org/wiki/File:Cal%C3%A7ada_da_Pra%C3%A7a_do_Rossio.jpg) (CC BY-SA 3.0)
- [Does this look like waves?](https://commons.wikimedia.org/wiki/File:Does_this_look_like_waves%3F_(14661321185).jpg) (CC BY 2.0)
- The size of the waves is estimated from a person standing on them in another openly licensed photo there

## Igreja São Jorge de Arroios

`buildings/w206020382.json` holds the church. The front, the tower, the cross and the colors are from the photo, and the roof and the foot of the tower from the aerial photo. The tower's height is worked out from the photo, so it is an estimate.

- [Igreja São Jorge de Arroios](https://github.com/ee02217/opencities/blob/pr-pictures/lisbon-sao-jorge-de-arroios-ee02217-cc-by-4.0.jpg) by ee02217 ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), cropped
- [Ortofotos 25 cm, Portugal Continental, 2025](https://dados.gov.pt/pt/datasets/ortofotos-25-cm-portugal-continental-2025/) by the Direção-Geral do Território (CC BY 4.0)
- [Laser scan of Portugal, 2024](https://dados.gov.pt/pt/datasets/dados-lidar-de-portugal-continental/) by the Direção-Geral do Território (CC BY 4.0): the height of the roof, as worked out in [Olá Bus](https://github.com/ee02217/ola-bus/blob/main/docs/heights.md)

## Pink Street

`site/scripts/art/lisbon-pink-street.mjs` draws it. The color, the width and where the pink runs are from these photos on Wikimedia Commons. Nothing is copied from them.

- [Lisbon Pink Street](https://commons.wikimedia.org/wiki/File:Lisbon_Pink_Street.jpg), 2019 (CC BY-SA 4.0): from the bridge, looking east
- [Lisbon Pink Street Rua Cor de Rosa or Rua Nova de Carvalho](https://commons.wikimedia.org/wiki/File:Lisbon_Pink_Street_Rua_Cor_de_Rosa_or_Rua_Nova_de_Carvalho,_former_red_light_disctrict_(50654507622).jpg), 2019 (CC BY 2.0): from the bridge, looking west
- [Lisbon Pink street](https://commons.wikimedia.org/wiki/File:Lisbon_Pink_street_(14310711974).jpg), 2014 (CC BY 2.0): under the arch
- [Lisbon Pink Street](https://commons.wikimedia.org/wiki/File:Lisbon_Pink_Street_(10612352085).jpg), 2013 (CC BY 2.0): the white bands and the stone sidewalk
- [Lisbon - Cais de Sodre](https://commons.wikimedia.org/wiki/File:Lisbon_-_Cais_de_Sodre_(52909498382).jpg), 2023 (public domain): the east end

## Roofs on and around Rua António Pedro

Which roof is pitched clay tile and which is flat and gray comes from the national aerial photo of 2025, and so do the colors. The low buildings inside the blocks are the flat gray ones. The white gables are shaped after the photo of the roofs. The pitch is measured, as the next part says. The street corners that are round in the aerial photo are round here too, where OpenStreetMap has a sharp or cut corner.

- [Ortofotos 25 cm, Portugal Continental, 2025](https://dados.gov.pt/pt/datasets/ortofotos-25-cm-portugal-continental-2025/) by the Direção-Geral do Território ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))
- [Clay roofs in Arroios](https://github.com/ee02217/opencities/blob/pr-pictures/lisbon-clay-roofs-ee02217-cc-by-4.0.jpg) by ee02217 ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), made smaller

## Roofs of Arroios and Penha de França

`site/scripts/art/lisbon-roofs.mjs` puts them on the map, from `lisbon-roofs.json` beside it. It covers the parish of Arroios and the old parish of Penha de França, 4,600 buildings. The files in `buildings/` there have their roofs from the same sources.

- **Shapes and heights** are from the [laser scan of 2024](https://dados.gov.pt/pt/datasets/dados-lidar-de-portugal-continental/) by the Direção-Geral do Território (CC BY 4.0): its surface model minus its bare ground, both with a height every 50 cm. Each roof is the flat, sloping, gabled or hipped sections that fit these heights best, 2 for most buildings. Of the roof area, 79% is within 0.5 m of the scan and 94% within 2 m. Anything smaller than about 6 m², such as most dormers and chimneys, is left out. The dome of the Coliseu dos Recreios is round, with the average height of each of its rings.
- **Colors** are the usual color of each roof in the sunlit parts of the [aerial photo of 2025](https://dados.gov.pt/pt/datasets/ortofotos-25-cm-portugal-continental-2025/) by the Direção-Geral do Território (CC BY 4.0), made brighter for daylight and brought down to 24 colors. A roof is cut in two where clay meets white or gray.
- **Corners** that are round or cut in the scan or the photo are so here, where OpenStreetMap has a sharp one, and fronts along a curved street are smooth.
- **Buildings that OpenStreetMap lacks:** 224, mostly behind the street fronts. Their outlines follow the edges in the laser scan, each was compared with the aerial photo, and they have no name or page. They are under `added` in `lisbon-roofs.json`. Once OpenStreetMap has one, take it out there.
- **Outlines left out:** 33 that OpenStreetMap has, where both the scan and the photo show open ground. Where the photo shows a building newer than the scan, its height stays estimated.

## Trees of Arroios and Penha de França

`site/scripts/art/lisbon-trees.mjs` puts them on the map, from `lisbon-trees.json` beside it. It covers the parish of Arroios and the old parish of Penha de França.

- **Trees in streets, squares and gardens:** the spot, the species and the girth of the trunk are from [Arvoredo](https://services.arcgis.com/1dSrzEWVQn5kHHyK/arcgis/rest/services/Ambiente_DMEVAE/FeatureServer/0), the city's own list, by the Câmara Municipal de Lisboa ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)), read on January 1, 2027. Empty spots, stumps and dead trees are left out.
- **Trees in courtyards and private gardens,** which the list lacks, are treetops in the laser scan below that are also green in the infrared version of the [aerial photo of 2025](https://dados.gov.pt/pt/datasets/ortofotos-25-cm-portugal-continental-2025/) by the Direção-Geral do Território (CC BY 4.0). Their species isn't known. Where one crown is wider than a drawn tree, or a grove has no clear tops, several trees fill the green that the scan and the photo show, so their number there is estimated.
- **Heights** are from the [laser scan of 2024](https://dados.gov.pt/pt/datasets/dados-lidar-de-portugal-continental/) by the Direção-Geral do Território (CC BY 4.0): its surface model minus its bare ground. About one listed tree in six was too small, or not yet there. Its height is estimated from the girth of its trunk, and so is that of a small tree under a large one.

## Ground under Arroios and Penha de França

`site/scripts/art/lisbon-ground.mjs` puts it on the map, from `lisbon-ground.json` beside it. The heights are the bare ground in the same [laser scan of 2024](https://dados.gov.pt/pt/datasets/dados-lidar-de-portugal-continental/) by the Direção-Geral do Território (CC BY 4.0), made smoother for the map's grid of 32 m. The heights of the two viaducts are from its surface model, between the trees and cars that hide them. Around the viaduct of Rua Pascoal de Melo the ground has a height every 2 m, and the street between the houses is from the surface model too, because the bare ground leaves it out. How wide the viaduct's sidewalks are is estimated from the same model, and its walls and railings are typical. The coarse heights of the rest of Lisbon are about 9 m higher on average there, because they include buildings. That broad difference stays, so the edges meet.

## Avenida Almirante Reis

`site/scripts/art/lisbon-streets.mjs` moves the two carriageways apart, by 2.5 m to the west and 2 m to the east between Martim Moniz and Praça do Chile, and draws them 9 m wide instead of 13 m. The shifts were measured on the [aerial photo of 2025](https://dados.gov.pt/pt/datasets/ortofotos-25-cm-portugal-continental-2025/) by the Direção-Geral do Território (CC BY 4.0) in six places, to the nearest half meter, and are the same all along that stretch. Avenida Manuel da Maia is 9 m wide for the same reason.

## Lanes of Arroios and Penha de França

The same script draws 105 lanes 3 to 5.5 m wide instead of 5 or 6 m, because the map gives every small street the same width and these ran into the houses. The widths are the space between the house outlines on the map, which agree with the aerial photo, so they are estimates to the nearest half meter.

## Castelo de São Jorge and the houses around it

`site/scripts/art/lisbon-castle*.mjs` draw them. Most of it is measured, from two open data sets of Direção-Geral do Território (CC BY 4.0), edited by OpenCities:

- **The laser scan of 2024,** as height models of 50 cm ([dados.gov.pt](https://dados.gov.pt/pt/datasets/dados-lidar-de-portugal-continental/)): the ground of the hill, the heights of the castle's towers, walls, walks and bridges, where the trees stand and how high they are, and the heights and slopes of the roofs of the houses. The ground is read through [Mapterhorn](https://mapterhorn.com).
- **The aerial photo of 2025,** 25 cm ([map service](https://geo.dgterritorio.gov.pt/wms/ortos2025)): the corners of the castle, the lawns, paths and terraces, and the colors of the roofs.

The long outer walls and the outlines of the houses are OpenStreetMap's. Which kinds of trees grow on the hill is from [the castle's own site](https://castelodesaojorge.pt/en/?p=4174). Which tree is which is estimated from its height and the shape of its crown. That the houses have pastel walls and terracotta roofs is from [Culture Trip](https://theculturetrip.com/europe/portugal/articles/an-architectural-tour-of-alfama-lisbon). Which house has which color of wall is typical, not recorded.

The stone, the battlements, the slits, the doors and the stairs were checked against these photos on Wikimedia Commons. Nothing is copied from them.

- [Castelo de São Jorge em 2024 - Foto 22](https://commons.wikimedia.org/wiki/File:Castelo_de_S%C3%A3o_Jorge_em_2024_-_Foto_22.jpg), Threeohsix, 2024 (CC BY-SA 4.0)
- [Castelo de São Jorge em 2024 - Foto 25](https://commons.wikimedia.org/wiki/File:Castelo_de_S%C3%A3o_Jorge_em_2024_-_Foto_25.jpg), Threeohsix, 2024 (CC BY-SA 4.0)
- [Castelo de São Jorge em 2024 - Foto 43](https://commons.wikimedia.org/wiki/File:Castelo_de_S%C3%A3o_Jorge_em_2024_-_Foto_43.jpg), Threeohsix, 2024 (CC BY-SA 4.0)
- [Castelo de São Jorge em 2024 - Foto 44](https://commons.wikimedia.org/wiki/File:Castelo_de_S%C3%A3o_Jorge_em_2024_-_Foto_44.jpg), Threeohsix, 2024 (CC BY-SA 4.0)
- [Castelo de São Jorge em 2024 - Foto 47](https://commons.wikimedia.org/wiki/File:Castelo_de_S%C3%A3o_Jorge_em_2024_-_Foto_47.jpg), Threeohsix, 2024 (CC BY-SA 4.0)
- [Castelo de São Jorge, Lisbon, 20250604 1707 9399](https://commons.wikimedia.org/wiki/File:Castelo_de_S%C3%A3o_Jorge,_Lisbon,_20250604_1707_9399.jpg), Jakub Hałun, 2025 (CC BY 4.0)
- [Torre Norte (Castelo de São Jorge) 97](https://commons.wikimedia.org/wiki/File:Torre_Norte_%28Castelo_de_S%C3%A3o_Jorge%29_97.jpg), Kent Wang, 2026 (CC BY 4.0)
- [Caminho de ronda a olhar para Torre de Menagem](https://commons.wikimedia.org/wiki/File:Caminho_de_ronda_a_olhar_para_Torre_de_Menagem.jpg), Threeohsix, 2024 (CC BY-SA 4.0)
- [Lisbon, Castelo de São Jorge, the Torre de Menagem](https://commons.wikimedia.org/wiki/File:Lisbon,_Castelo_de_S%C3%A3o_Jorge,_the_Torre_de_Menagem.JPG), Dguendel, 2017 (CC BY 4.0)
- [Caminho de ronda a olhar para Torre de Ulisses](https://commons.wikimedia.org/wiki/File:Caminho_de_ronda_a_olhar_para_Torre_de_Ulisses.jpg), Threeohsix, 2024 (CC BY-SA 4.0)
- [Torre de Ulisses do Castelo de São Jorge, em 2024, com camera obscura](https://commons.wikimedia.org/wiki/File:Torre_de_Ulisses_do_Castelo_de_S%C3%A3o_Jorge,_em_2024,_com_camera_obscura.jpg), Threeohsix, 2024 (CC BY-SA 4.0)
- [Castle Walls (II) (23877964899)](https://commons.wikimedia.org/wiki/File:Castle_Walls_%28II%29_%2823877964899%29.jpg), Andreas Manessinger, 2015 (CC BY-SA 2.0)
- [Lisbon, Castelo de São Jorge, the Torre do Paço](https://commons.wikimedia.org/wiki/File:Lisbon,_Castelo_de_S%C3%A3o_Jorge,_the_Torre_do_Pa%C3%A7o.JPG), Dguendel, 2017 (CC BY 4.0)
- [Torre do Paço, Castelo de São Jorge, Lisbon, 20250604 1656 9381](https://commons.wikimedia.org/wiki/File:Torre_do_Pa%C3%A7o,_Castelo_de_S%C3%A3o_Jorge,_Lisbon,_20250604_1656_9381.jpg), Jakub Hałun, 2025 (CC BY 4.0)
- [Views of Castelo de São Jorge from the North 855](https://commons.wikimedia.org/wiki/File:Views_of_Castelo_de_S%C3%A3o_Jorge_from_the_North_855.jpg), Kent Wang, 2026 (CC BY 4.0)
- [Views of Castelo de São Jorge](https://commons.wikimedia.org/wiki/File:Views_of_Castelo_de_S%C3%A3o_Jorge.jpg), Yair Haklai, 2022 (CC BY-SA 4.0)
- [Castelo de São Jorge, Lisbon, September 2025 III](https://commons.wikimedia.org/wiki/File:Castelo_de_S%C3%A3o_Jorge,_Lisbon,_September_2025_III.jpg), Mateusz Giełczyński, 2025 (CC BY-SA 4.0)
- [View of Castelo de São Jorge from the West, 2012 (photo by Sergei Gussev)](https://commons.wikimedia.org/wiki/File:View_of_Castelo_de_S%C3%A3o_Jorge_from_the_West,_2012_%28photo_by_Sergei_Gussev%29.jpg), Sergei Gussev, 2012 (CC BY 2.0)
- [View of Castelo de São Jorge from the West, Lisbon](https://commons.wikimedia.org/wiki/File:View_of_Castelo_de_S%C3%A3o_Jorge_from_the_West,_Lisbon.jpg), Uhooep, 2012 (CC BY-SA 4.0)
- [Castelo de São Jorge, Lisbon, 20250604 1705 9396](https://commons.wikimedia.org/wiki/File:Castelo_de_S%C3%A3o_Jorge,_Lisbon,_20250604_1705_9396.jpg), Jakub Hałun, 2025 (CC BY 4.0)
- [Castelo São Jorge Lisboa](https://commons.wikimedia.org/wiki/File:Castelo_S%C3%A3o_Jorge_Lisboa.JPG), LeRoc (CC BY-SA 3.0)
- [Passeio Panorâmico do Castelo de São Jorge, visto da Couraça](https://commons.wikimedia.org/wiki/File:Passeio_Panor%C3%A2mico_do_Castelo_de_S%C3%A3o_Jorge,_visto_da_Coura%C3%A7a.jpg), Threeohsix, 2024 (CC BY-SA 4.0)
- [Torre ocidental com bandeira de Portugal, em 2024](https://commons.wikimedia.org/wiki/File:Torre_ocidental_com_bandeira_de_Portugal,_em_2024.jpg), Threeohsix, 2024 (CC BY-SA 4.0)
- [West towers of Castelejo (Castelo de São Jorge) 99](https://commons.wikimedia.org/wiki/File:West_towers_of_Castelejo_%28Castelo_de_S%C3%A3o_Jorge%29_99.jpg), Kent Wang, 2026 (CC BY 4.0)

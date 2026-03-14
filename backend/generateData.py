import uuid
import random

amenityIds = ["107b0d27-e09c-4875-a0df-20ff88efda33",	"111c724e-1bb2-4c54-88b6-4a13bd0ab3b5",	"246198d0-f49d-40ca-865d-f807e72118b0",	"2ffa7ba9-663c-471b-a315-29f98bd9a56c",	"5977fec6-cb5f-4254-922c-a097e0499621",	"6e9382c8-7293-45ae-b411-cf9aac3febdb",	"76d7436d-3f72-47d8-ba03-577b8be9bb40",	"8359176f-012c-4169-8689-8d47c5906800",	"869219e7-0969-4e47-bd4c-7b555d5c3ce3",	"8d9f99da-4409-458b-9801-0b5e8887fcb2",	"95bbe0cd-1fd4-43bb-95c4-b6b7e5ad52c7",	"b0d82efb-58f4-4c12-a6ab-06d488b5244d",	"b9e09a3f-3513-4eb4-8dd4-2a32eed0025c",	"e9a78752-42a1-44ba-8c39-a9fea6199a50"]
propertyIds = ["0476271b-2201-4271-aad7-76f05803cb5c",	"07910c0f-6f99-4049-a697-9bdcd79db696",	"0b38c6f2-8955-4320-8757-49459de92e24",	"19de7fa3-c9f6-4509-b2d6-124697f9f594",	"2245dd3d-75a7-4bf8-ac89-86a85db3ff73",	"29963147-6736-48a8-a9f0-1b4e1d568cd7",	"e273fb67-3386-4de4-8ff4-ea324a2de415"]
propertyRules = ["No overnight visitors", "Curfew at 10PM", "No cooking", "No loud noises after 10PM", "No flammable materials", "No liquor"]

def generatePropertyRules():
  with open("property_rules.csv", "w") as file:
      file.write("property_id,rules_and_policy\n")
      for element in propertyIds:
        ruleAmount = random.randint(1,3)
        rules = random.sample(propertyRules, ruleAmount)
        rules = ' | '.join(rules)
        print(rules)
        file.write(f"{element},{rules}\n")

  pass

def generatePropertyAmenities():
  with open("property_amenities.csv", "w") as file:
    file.write("property_id,amenity_id\n")
    for element in propertyIds:
      amenityAmount = random.randint(1, len(amenityIds))
      amenities = random.sample(amenityIds, amenityAmount)
      print(amenities)
      for amenityId in amenities:
        file.write(f"{element},{amenityId}\n")
  pass


generatePropertyRules()
generatePropertyAmenities()
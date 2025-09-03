print("game 1")

score = 0

playing = input("do u wanna play?")

if playing != "yes":
    quit()

q1 = input("Who is the vikings qb?")

if q1 == "Kirk Cousins":
    print("correct")
    score += 1

q2 = input("who is the vikings wr1?")

if q2 == "Justin Jefferson":
    print("correct")
    score += 1

print(score)

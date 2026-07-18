import random
import time

import firebase_admin
from firebase_admin import credentials, firestore


# Connect to Firebase
cred = credentials.Certificate("serviceAccountKey.json")
firebase_admin.initialize_app(cred)

db = firestore.client()

GAME_NAME = "Reaction Time Game"


def get_or_create_player(player_name):
    players_ref = db.collection("players")

    existing_players = (
        players_ref
        .where("name", "==", player_name)
        .limit(1)
        .stream()
    )

    existing_players = list(existing_players)

    if len(existing_players) > 0:
        player_doc = existing_players[0]
        player_id = player_doc.id

        players_ref.document(player_id).update({
            "name": player_name,
            "last_seen": firestore.SERVER_TIMESTAMP
        })

        return player_id

    new_player_ref = players_ref.document()
    new_player_ref.set({
        "name": player_name,
        "created_at": firestore.SERVER_TIMESTAMP,
        "last_seen": firestore.SERVER_TIMESTAMP
    })

    return new_player_ref.id


def add_score(player_name, reaction_ms):
    player_id = get_or_create_player(player_name)

    score_ref = db.collection("scores").document()
    score_ref.set({
        "player_id": player_id,
        "player_name": player_name,
        "game_name": GAME_NAME,
        "reaction_ms": reaction_ms,
        "created_at": firestore.SERVER_TIMESTAMP
    })

    print(f"\nAdded score: {player_name} - {reaction_ms} ms")


def get_top_scores():
    scores = (
        db.collection("scores")
        .order_by("reaction_ms")
        .limit(10)
        .stream()
    )

    return list(scores)


def show_leaderboard():
    print("\n=== Leaderboard ===")

    scores = get_top_scores()

    if len(scores) == 0:
        print("No scores found.")
        return

    rank = 1

    for score in scores:
        data = score.to_dict()

        player_name = data.get("player_name", "Unknown")
        reaction_ms = data.get("reaction_ms", "?")

        print(f"{rank}. {player_name} - {reaction_ms} ms")
        rank += 1


def choose_score():
    scores = get_top_scores()

    if len(scores) == 0:
        print("\nNo scores available.")
        return None

    print("\n=== Choose a Score ===")

    for index, score in enumerate(scores, start=1):
        data = score.to_dict()
        player_name = data.get("player_name", "Unknown")
        reaction_ms = data.get("reaction_ms", "?")

        print(f"{index}. {player_name} - {reaction_ms} ms")

    choice = input("\nChoose score number: ")

    if not choice.isdigit():
        print("Invalid choice.")
        return None

    choice = int(choice)

    if choice < 1 or choice > len(scores):
        print("Invalid choice.")
        return None

    return scores[choice - 1]


def update_score_name():
    score = choose_score()

    if score is None:
        return

    new_name = input("Enter new player name: ").strip()

    if new_name == "":
        print("Name cannot be empty.")
        return

    score_data = score.to_dict()
    player_id = score_data.get("player_id")

    db.collection("scores").document(score.id).update({
        "player_name": new_name,
        "updated_at": firestore.SERVER_TIMESTAMP
    })

    if player_id:
        db.collection("players").document(player_id).set({
            "name": new_name,
            "last_seen": firestore.SERVER_TIMESTAMP
        }, merge=True)

    print(f"\nUpdated score name to: {new_name}")


def delete_score():
    score = choose_score()

    if score is None:
        return

    data = score.to_dict()
    player_name = data.get("player_name", "Unknown")
    reaction_ms = data.get("reaction_ms", "?")

    confirm = input(f"Delete {player_name} - {reaction_ms} ms? Type yes: ")

    if confirm.lower() == "yes":
        db.collection("scores").document(score.id).delete()
        print("\nScore deleted.")
    else:
        print("\nDelete canceled.")


def play_game():
    player_name = input("\nEnter player name: ").strip()

    if player_name == "":
        print("Player name cannot be empty.")
        return

    input("Press Enter when you are ready...")

    wait_time = random.uniform(1.5, 4.0)

    print("\nWait for it...")
    time.sleep(wait_time)

    start_time = time.perf_counter()
    input("GO! Press Enter now!")
    end_time = time.perf_counter()

    reaction_ms = int((end_time - start_time) * 1000)

    print(f"\nYour reaction time: {reaction_ms} ms")

    add_score(player_name, reaction_ms)


def add_manual_score():
    player_name = input("\nEnter player name: ").strip()

    if player_name == "":
        print("Player name cannot be empty.")
        return

    reaction_ms = input("Enter reaction time in ms: ").strip()

    if not reaction_ms.isdigit():
        print("Reaction time must be a number.")
        return

    reaction_ms = int(reaction_ms)

    add_score(player_name, reaction_ms)


def main_menu():
    while True:
        print("\n==============================")
        print("Cloud Reaction Time Game")
        print("==============================")
        print("1. Play game and save score")
        print("2. Add manual score")
        print("3. Show leaderboard")
        print("4. Update selected score name")
        print("5. Delete selected score")
        print("6. Exit")

        choice = input("\nChoose an option: ").strip()

        if choice == "1":
            play_game()
        elif choice == "2":
            add_manual_score()
        elif choice == "3":
            show_leaderboard()
        elif choice == "4":
            update_score_name()
        elif choice == "5":
            delete_score()
        elif choice == "6":
            print("Goodbye!")
            break
        else:
            print("Invalid option.")


main_menu()
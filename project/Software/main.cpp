#include <iostream>
#include <vector>
#include <fstream>
#include <string>

using namespace std;

class Task {
private:
    string description;
    bool completed;

public:
    Task(string desc, bool done = false) {
        description = desc;
        completed = done;
    }

    string GetDescription() const {
        return description;
    }

    bool IsCompleted() const {
        return completed;
    }

    void MarkCompleted() {
        completed = true;
    }
};

void AddTask(vector<Task>& tasks) {
    string description;

    cout << "Enter task description: ";
    getline(cin, description);

    if (description.empty()) {
        cout << "Task cannot be empty.\n";
        return;
    }

    tasks.push_back(Task(description));
    cout << "Task added.\n";
}

void ShowTasks(const vector<Task>& tasks) {
    cout << "\nCurrent Tasks:\n";

    if (tasks.empty()) {
        cout << "No tasks found.\n";
        return;
    }

    for (int i = 0; i < tasks.size(); i++) {
        cout << i + 1 << ". ";

        if (tasks[i].IsCompleted()) {
            cout << "[Done] ";
        } else {
            cout << "[Not Done] ";
        }

        cout << tasks[i].GetDescription() << endl;
    }
}

int GetTaskNumber() {
    string input;
    getline(cin, input);

    if (input.empty()) {
        return -1;
    }

    return input[0] - '0';
}

void MarkTaskCompleted(vector<Task>& tasks) {
    ShowTasks(tasks);

    if (tasks.empty()) {
        return;
    }

    cout << "Enter task number to mark completed: ";
    int index = GetTaskNumber();

    if (index >= 1 && index <= tasks.size()) {
        tasks[index - 1].MarkCompleted();
        cout << "Task marked as completed.\n";
    } else {
        cout << "Invalid task number.\n";
    }
}

void RemoveTask(vector<Task>& tasks) {
    ShowTasks(tasks);

    if (tasks.empty()) {
        return;
    }

    cout << "Enter task number to remove: ";
    int index = GetTaskNumber();

    if (index >= 1 && index <= tasks.size()) {
        cout << "Removed task: " << tasks[index - 1].GetDescription() << endl;
        tasks.erase(tasks.begin() + index - 1);
    } else {
        cout << "Invalid task number.\n";
    }
}

void SaveTasks(const vector<Task>& tasks) {
    ofstream file("tasks.txt");

    for (const Task& task : tasks) {
        file << task.IsCompleted() << "|" << task.GetDescription() << endl;
    }

    file.close();
    cout << "Tasks saved to tasks.txt.\n";
}

void LoadTasks(vector<Task>& tasks) {
    ifstream file("tasks.txt");
    string line;

    while (getline(file, line)) {
        size_t separator = line.find("|");

        if (separator != string::npos) {
            bool completed = line.substr(0, separator) == "1";
            string description = line.substr(separator + 1);

            tasks.push_back(Task(description, completed));
        }
    }

    file.close();
}

int main() {
    vector<Task> tasks;
    string choice = "";

    LoadTasks(tasks);

    while (choice != "5") {
        cout << "\nTo-Do List Manager\n";
        cout << "1. Add Task\n";
        cout << "3. Mark Task as Completed\n";
        cout << "4. Remove Task\n";
        cout << "5. Save and Exit\n";
        cout << "Enter your choice: ";

        getline(cin, choice);

        if (choice == "1") {
            AddTask(tasks);
        } else if (choice == "3") {
            MarkTaskCompleted(tasks);
        } else if (choice == "4") {
            RemoveTask(tasks);
        } else if (choice == "5") {
            SaveTasks(tasks);
            cout << "Exiting program.\n";
        } else {
            cout << "Invalid option. Try again.\n";
        }
    }

    return 0;
}
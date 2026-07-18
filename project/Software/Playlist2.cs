// This program allows me to run my NotFiningPlaylist and interact with the application
// Each of your playlists should also have a Program.cs file which will create a new
// Menu class and then call menu.Display() to show the program. menu.Display() should work
// with any of the playlists that you create.

// create the playlist

// pass the playlist to the common Menu class

// call Display on that newly created menu

using System;
using System.Collections.Generic;

public class Playlist2 : IPlaylist
{
    // 노래 저장 linked list와 다음 play할 node
    private LinkedList<Song> songList = new LinkedList<Song>();
    private LinkedListNode<Song>? nextSong = null;

    public void AddSong(Song song)
    {
        LinkedListNode<Song> newNode = songList.AddLast(song);

        // empty playlist이거나 마지막까지 play한 경우
        if (nextSong == null)
        {
            nextSong = newNode;
        }
    }

    public bool RemoveSong(Song song)
    {
        LinkedListNode<Song>? songNode = FindSong(song);

        if (songNode == null)
        {
            return false;
        }

        // 다음 play할 song을 remove하면 그다음 node로 이동
        if (songNode == nextSong)
        {
            nextSong = songNode.Next;
        }

        songList.Remove(songNode);

        if (songList.Count == 0)
        {
            nextSong = null;
        }

        return true;
    }

    public Song? PlayNext()
    {
        if (nextSong == null)
        {
            return null;
        }

        Song songToPlay = nextSong.Value;
        nextSong = nextSong.Next;

        return songToPlay;
    }

    public void Reset()
    {
        nextSong = songList.First;
    }

    public bool MoveSongUp(Song song)
    {
        LinkedListNode<Song>? songNode = FindSong(song);

        if (songNode == null || songNode.Previous == null)
        {
            return false;
        }

        // previous node의 song과 swap
        Song tempSong = songNode.Previous.Value;
        songNode.Previous.Value = songNode.Value;
        songNode.Value = tempSong;

        return true;
    }

    public bool MoveSongDown(Song song)
    {
        LinkedListNode<Song>? songNode = FindSong(song);

        if (songNode == null || songNode.Next == null)
        {
            return false;
        }

        // next node의 song과 swap
        Song tempSong = songNode.Next.Value;
        songNode.Next.Value = songNode.Value;
        songNode.Value = tempSong;

        return true;
    }

    public void ShowPlaylist()
    {
        LinkedListNode<Song>? currentNode = songList.First;
        int number = 1;

        while (currentNode != null)
        {
            Console.WriteLine($"{number}. {currentNode.Value.Title} by {currentNode.Value.Artist}");

            currentNode = currentNode.Next;
            number++;
        }
    }

    public int Length()
    {
        return songList.Count;
    }

    // Title과 Artist가 같은 첫 node 찾기
    private LinkedListNode<Song>? FindSong(Song song)
    {
        LinkedListNode<Song>? currentNode = songList.First;

        while (currentNode != null)
        {
            if (currentNode.Value.Title == song.Title &&
                currentNode.Value.Artist == song.Artist)
            {
                return currentNode;
            }

            currentNode = currentNode.Next;
        }

        return null;
    }
}
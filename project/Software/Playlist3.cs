// This program allows me to run my NotFiningPlaylist and interact with the application
// Each of your playlists should also have a Program.cs file which will create a new
// Menu class and then call menu.Display() to show the program. menu.Display() should work
// with any of the playlists that you create.

// create the playlist

// pass the playlist to the common Menu class

// call Display on that newly created menu

using System;
using System.Collections.Generic;

public class Playlist3 : IPlaylist
{
    // song을 index key와 함께 저장
    private Dictionary<int, Song> songList = new Dictionary<int, Song>();
    private int songCount = 0;
    private int nextSong = 0;

    public void AddSong(Song song)
    {
        songList[songCount] = song;
        songCount++;
    }

    public bool RemoveSong(Song song)
    {
        int songIndex = FindSong(song);

        if (songIndex == -1)
        {
            return false;
        }

        // remove한 자리 뒤의 songs를 한 칸씩 앞으로 이동
        for (int i = songIndex; i < songCount - 1; i++)
        {
            songList[i] = songList[i + 1];
        }

        songList.Remove(songCount - 1);
        songCount--;

        if (nextSong > songIndex)
        {
            nextSong--;
        }

        if (nextSong > songCount)
        {
            nextSong = songCount;
        }

        return true;
    }

    public Song? PlayNext()
    {
        if (nextSong >= songCount)
        {
            return null;
        }

        Song songToPlay = songList[nextSong];
        nextSong++;

        return songToPlay;
    }

    public void Reset()
    {
        nextSong = 0;
    }

    public bool MoveSongUp(Song song)
    {
        int songIndex = FindSong(song);

        if (songIndex <= 0)
        {
            return false;
        }

        // 위에 있는 song과 swap
        Song tempSong = songList[songIndex - 1];
        songList[songIndex - 1] = songList[songIndex];
        songList[songIndex] = tempSong;

        return true;
    }

    public bool MoveSongDown(Song song)
    {
        int songIndex = FindSong(song);

        if (songIndex == -1 || songIndex >= songCount - 1)
        {
            return false;
        }

        // 아래에 있는 song과 swap
        Song tempSong = songList[songIndex + 1];
        songList[songIndex + 1] = songList[songIndex];
        songList[songIndex] = tempSong;

        return true;
    }

    public void ShowPlaylist()
    {
        for (int i = 0; i < songCount; i++)
        {
            Console.WriteLine(
                $"{i + 1}. {songList[i].Title} by {songList[i].Artist}"
            );
        }
    }

    public int Length()
    {
        return songCount;
    }

    // Title과 Artist가 같은 첫 song 찾기
    private int FindSong(Song song)
    {
        for (int i = 0; i < songCount; i++)
        {
            if (songList[i].Title == song.Title &&
                songList[i].Artist == song.Artist)
            {
                return i;
            }
        }

        return -1;
    }
}
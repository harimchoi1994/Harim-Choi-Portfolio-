using System;
using System.Collections.Generic;

public class Playlist1 : IPlaylist
{
    // 노래 저장 list와 다음 play할 위치
    private List<Song> songList = new List<Song>();
    private int nextSong = 0;

    public void AddSong(Song song)
    {
        songList.Add(song);
    }

    public bool RemoveSong(Song song)
    {
        int songIndex = FindSong(song);

        if (songIndex == -1)
        {
            return false;
        }

        songList.RemoveAt(songIndex);

        // 삭제 후 play index 맞추기
        if (nextSong > songIndex)
        {
            nextSong--;
        }

        if (nextSong > songList.Count)
        {
            nextSong = songList.Count;
        }

        return true;
    }

    public Song? PlayNext()
    {
        if (nextSong >= songList.Count)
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

        if (songIndex == -1 || songIndex >= songList.Count - 1)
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
        for (int i = 0; i < songList.Count; i++)
        {
            Console.WriteLine($"{i + 1}. {songList[i].Title} by {songList[i].Artist}");
        }
    }

    public int Length()
    {
        return songList.Count;
    }

    // Title과 Artist가 같은 첫 song 찾기
    private int FindSong(Song song)
    {
        for (int i = 0; i < songList.Count; i++)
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
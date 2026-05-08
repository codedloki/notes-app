import { useState, useEffect } from "react";
import NoteList from "@/components/NoteList";
import AddModal from "@/components/Addnotemodal";

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  ActivityIndicator,
  Alert,
} from "react-native";
import noteService from "@/services/noteservice";

const NotesScreen = () => {
  const [notes, setnotes] = useState([]);

  const [modalvisible, setmodalvisible] = useState(false);

  const [note, setnote] = useState("");

  const [loading, setloading] = useState(false);
  const [error, seterror] = useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    setloading(true);

    try {
      const response = await noteService.getNotes();

      setnotes(response.data || response);
      seterror(null);
    } catch (error) {
      seterror(error.message);
    } finally {
      setloading(false);
    }
  };

  const addNote = async () => {
    if (note.trim() == "") return;
    try {
      const response = await noteService.addNote(note);
      // alert(JSON.stringify(response));
      if (response && response.data) {
        setnotes((prev) => [...prev, response.data]);
      }

      setmodalvisible(false);
    } catch (error) {
      alert(`Error Occured: ${error.message}`);
    }

    setmodalvisible(false);
  };

  const deleteNote = async (id) => {
    Alert.alert("Delete Note", "Are you sure to delete it ?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const response = await noteService.deleteNote(id);
          if (response.error) {
            Alert.alert("Error", response.error);
          } else {
            setnotes((prevNotes) =>
              prevNotes.filter((note) => note.$id !== id),
            );
          }
        },
      },
    ]);
    //
  };
  return (
    <View style={styles.container}>
      {/*Note List */}

      {loading ? (
        <ActivityIndicator size="large" color="#007bff" />
      ) : (
        <>
          {error && <Text style={styles.errortext}>{error}</Text>}
          <NoteList notes={notes} onDelete={deleteNote} />
        </>
      )}

      <TouchableOpacity
        style={styles.addbutton}
        onPress={() => {
          setmodalvisible(true);
        }}
      >
        <Text style={styles.addbuttontext}>Add Note</Text>
      </TouchableOpacity>

      {/*{ Modal }*/}
      <AddModal
        modalvisible={modalvisible}
        setmodalvisible={setmodalvisible}
        addNote={addNote}
        note={note}
        setnote={setnote}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },

  noteItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f5f5f5",
    padding: 15,
    borderRadius: 15,
    marginVertical: 5,
  },
  note: {
    fontSize: 18,
  },
  addbutton: {
    backgroundColor: "#0000FF",
    alignItems: "center",
    padding: 20,
    borderRadius: 20,

    position: "absolute",
    bottom: 30, // Distance from the bottom of the screen
    left: 20,
    right: 20,
  },
  addbuttontext: {
    alignItems: "center",
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  errortext: {
    color: "red",
    textAlign: "center",
    marginBottom: 10,
    fontSize: 16,
  },
});

export default NotesScreen;

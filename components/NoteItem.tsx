import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useState, useRef } from "react";
const NoteItem = ({ note, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedtext, seteditedtext] = useState(note.text);
  const inputRef = useRef(null);
  return (
    <View style={styles.noteItem}>
      <Text style={styles.note}>{note?.text || "No content"}</Text>
      <TouchableOpacity onPress={() => onDelete(note.$id)}>
        <Text style={styles.deleteico}>❌</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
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
  deleteico: {
    color: "red",
    fontSize: 18,
  },
});
export default NoteItem;

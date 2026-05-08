import NoteItem from "@/components/NoteItem";
import { View } from "react-native";
import { FlatList } from "react-native";
const NoteList = ({ notes, onDelete }) => {
  return (
    <View>
      <FlatList
        data={notes}
        keyExtractor={(item) => item?.$id || Math.random().toString()}
        renderItem={({ item }) => <NoteItem note={item} onDelete={onDelete} />}
      />
    </View>
  );
};

export default NoteList;
